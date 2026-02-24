/**
 * FRAME ANALYSIS
 * ==============
 * Frame capture and analysis for video quality validation
 */

import puppeteer from "puppeteer";
import * as fs from "fs";
import * as path from "path";
import { BrandData, VideoScript, FrameAnalysis, DurationConfig } from "./types";
import { DURATION_TIERS, claude } from "./config";
import { validateVideoStructure } from "./validation";
import { extractCode } from "./helpers";
import { isReactBitsOnly } from "../systemPrompt";
import { validatorLog, claudeLog, startTimer } from "../logger";

/**
 * Capture frames from Remotion Studio
 */
export async function captureFrames(
    componentName: string,
    totalFrames: number,
    remotionPort: number = 3000
): Promise<string[]> {
    const log = validatorLog.child({ step: "captureFrames", component: componentName });
    const timer = startTimer();

    log.info({ totalFrames, interval: 3 }, "Capturing frames");

    const framesDir = path.join(process.cwd(), "temp", "frames", componentName);
    if (fs.existsSync(framesDir)) {
        fs.rmSync(framesDir, { recursive: true });
    }
    fs.mkdirSync(framesDir, { recursive: true });

    log.debug("Checking if Remotion Studio is running");

    const browser = await puppeteer.launch({
        headless: true,
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });

    // Test connection to Remotion
    try {
        await page.goto(`http://localhost:${remotionPort}`, { timeout: 5000 });
    } catch (e) {
        await browser.close();
        throw new Error(`Remotion Studio not running on port ${remotionPort}. Start it with: bun run dev`);
    }

    const framePaths: string[] = [];
    const interval = 3;

    log.debug("Starting frame capture");

    for (let frame = 0; frame < totalFrames; frame += interval) {
        const url = `http://localhost:${remotionPort}/${componentName}?frame=${frame}`;

        try {
            await page.goto(url, { waitUntil: "networkidle0", timeout: 10000 });
            await new Promise(resolve => setTimeout(resolve, 300));

            const framePath = path.join(framesDir, `frame-${String(frame).padStart(5, "0")}.png`);
            await page.screenshot({ path: framePath });
            framePaths.push(framePath);

            if (frame % 30 === 0) {
                const percent = ((frame / totalFrames) * 100).toFixed(0);
                log.debug({ percent, frame, total: totalFrames }, "Capture progress");
            }
        } catch (error: any) {
            log.warn({ frame, err: error }, "Failed to capture frame");
        }
    }

    await browser.close();

    log.info({ duration: timer(), captured: framePaths.length, dir: framesDir }, "Frame capture complete");

    return framePaths;
}

/**
 * Analyze captured frames against script specifications
 */
export async function analyzeFrames(
    framePaths: string[],
    script: VideoScript
): Promise<FrameAnalysis[]> {
    const log = claudeLog.child({ step: "analyzeFrames" });
    const timer = startTimer();

    log.info({ frames: framePaths.length }, "Analyzing frames");

    const analyses: FrameAnalysis[] = [];

    // Analyze every 10th frame to save API calls
    const sampleIndices = framePaths
        .map((_, i) => i)
        .filter((i) => i % 10 === 0);

    log.debug({ samples: sampleIndices.length }, "Sampling frames for analysis");

    for (let idx = 0; idx < sampleIndices.length; idx++) {
        const frameIdx = sampleIndices[idx];
        const framePath = framePaths[frameIdx];
        const frameNumber = parseInt(framePath.match(/frame-(\d+)/)?.[1] || "0");
        const timestamp = frameNumber / 30;

        // Find expected scene
        const scene = script.frames.find(
            (f) => frameNumber >= f.frameStart && frameNumber < f.frameEnd
        );

        if (!scene) continue;

        // Read frame as base64
        const frameBuffer = fs.readFileSync(framePath);
        const frameBase64 = frameBuffer.toString("base64");

        const percent = (((idx + 1) / sampleIndices.length) * 100).toFixed(0);
        log.debug({ percent, frame: frameNumber, scene: scene.sceneName }, "Analyzing frame");

        try {
            const animationExpectation = isReactBitsOnly()
                ? "Should have motion (text animations via ReactBits components)"
                : "Should have motion (smooth animations with interpolate/spring)";

            const analysisPrompt = `Analyze this video frame. Expected:
- Scene: ${scene.sceneName}
- Text: "${scene.textContent}"
- Background: ${scene.background}
- ${animationExpectation}

Check:
1. Is text visible and readable?
2. Is background color correct?
3. Does it look dynamic (not static)?
4. Are colors matching spec?
5. Are elements centered/properly aligned (not at top/bottom edges)?
6. Do colors look premium (no cheap neon colors on black)?

If frame matches expectations, respond with just: MATCHES
If issues found, list them briefly (max 50 words).`;

            const response = await claude.messages.create({
                model: "claude-sonnet-4-20250514",
                max_tokens: 500,
                messages: [
                    {
                        role: "user",
                        content: [
                            {
                                type: "image",
                                source: {
                                    type: "base64",
                                    media_type: "image/png",
                                    data: frameBase64,
                                },
                            },
                            {
                                type: "text",
                                text: analysisPrompt,
                            },
                        ],
                    },
                ],
            });

            const analysisText = response.content[0].type === "text" ? response.content[0].text : "";
            const matches = analysisText.toUpperCase().includes("MATCHES");

            analyses.push({
                frameNumber,
                timestamp,
                screenshotPath: framePath,
                issues: matches ? [] : [analysisText],
                matchesSpec: matches,
                sceneExpected: scene.sceneName,
            });

            if (!matches) {
                log.debug({ frame: frameNumber, issue: analysisText.slice(0, 100) }, "Frame mismatch");
            }

        } catch (error: any) {
            log.warn({ frame: frameNumber, err: error }, "Frame analysis failed");
            analyses.push({
                frameNumber,
                timestamp,
                screenshotPath: framePath,
                issues: [`Analysis failed: ${error.message}`],
                matchesSpec: false,
                sceneExpected: scene.sceneName,
            });
        }
    }

    const matchCount = analyses.filter((a) => a.matchesSpec).length;
    const matchPercent = ((matchCount / analyses.length) * 100).toFixed(0);

    log.info({
        duration: timer(),
        matching: matchCount,
        total: analyses.length,
        matchPercent,
        issues: analyses.length - matchCount
    }, "Analysis complete");

    return analyses;
}

/**
 * Refine video based on frame analysis
 */
export async function refineVideo(
    brandData: BrandData,
    script: VideoScript,
    currentCode: string,
    analysis: FrameAnalysis[],
    durationConfig?: DurationConfig
): Promise<string> {
    const config = durationConfig || DURATION_TIERS.STANDARD;

    const log = claudeLog.child({ step: "refineVideo", tier: config.tier });
    const timer = startTimer();

    log.info("Refining video");

    // Check structural validation
    const structureValidation = validateVideoStructure(currentCode, config);
    const structureIssues = structureValidation.issues;

    // Check frame analysis issues
    const frameIssues = analysis.filter((a) => !a.matchesSpec);

    if (structureIssues.length === 0 && frameIssues.length === 0) {
        log.info("No issues found, video matches spec");
        return currentCode;
    }

    const frameIssuesList = frameIssues
        .map((a) => `Frame ${a.frameNumber} (${a.timestamp.toFixed(1)}s) - Scene "${a.sceneExpected}": ${a.issues.join(", ")}`)
        .join("\n");

    log.debug({ structureIssues: structureIssues.length, frameIssues: frameIssues.length }, "Calling Claude for refinement");

    const refinePrompt = `Fix these issues in the Remotion video code. Return ONLY the complete fixed code.

## VIDEO TIER: ${config.tier}

## CRITICAL STRUCTURAL ISSUES TO FIX:
${structureIssues.length > 0 ? structureIssues.join("\n") : "None"}

Current video stats:
- Total frames: ${structureValidation.totalFrames} (TARGET: ${config.minDuration}-${config.maxDuration})
- Scene count: ${structureValidation.sceneCount} (TARGET: ${config.minScenes}-${config.maxScenes})
- Longest scene: ${structureValidation.longestScene} frames (MAX: ${config.maxSceneDuration})

## FRAME ANALYSIS ISSUES:
${frameIssuesList || "None"}

## CURRENT CODE
\`\`\`tsx
${currentCode}
\`\`\`

## FIX REQUIREMENTS
1. **TOTAL DURATION MUST BE ${config.minDuration}-${config.maxDuration} FRAMES**
2. **ADD MORE SCENES** if scene count is too low
3. **SPLIT LONG SCENES** if any scene exceeds ${config.maxSceneDuration} frames
4. Ensure EVERY scene has motion ${isReactBitsOnly() ? 'via ReactBits components' : 'via native Remotion animations (interpolate, spring)'}
5. All transitions must be HARD CUTS (no fades)
6. Return the COMPLETE modified code with ALL scenes
7. ${isReactBitsOnly() ? 'Use ReactBits for text animations' : 'DO NOT use ReactBits - use native Remotion animations only'}

\`\`\`tsx
// Complete fixed code here
\`\`\``;

    const response = await claude.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 16000,
        messages: [{ role: "user", content: refinePrompt }]
    });

    const responseText = response.content[0].type === "text" ? response.content[0].text : "";
    if (!responseText) {
        throw new Error("No response from Claude");
    }

    const refinedCode = extractCode(responseText);

    if (!refinedCode) {
        log.warn("Could not extract refined code, keeping original");
        return currentCode;
    }

    // Validate the refined code
    const refinedValidation = validateVideoStructure(refinedCode);
    log.debug({ totalFrames: refinedValidation.totalFrames, sceneCount: refinedValidation.sceneCount }, "Refined code stats");

    if (refinedValidation.issues.length > 0) {
        log.warn({ issues: refinedValidation.issues }, "Refined code still has issues");
    }

    log.info({ duration: timer(), chars: refinedCode.length }, "Video refined");
    return refinedCode;
}
