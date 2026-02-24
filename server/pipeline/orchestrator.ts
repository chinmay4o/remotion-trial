/**
 * ORCHESTRATOR
 * ============
 * Main pipeline orchestration functions
 */

import * as fs from "fs";
import { BrandData, VideoScript, PipelineResult, VideoCodeValidation } from "./types";
import { DURATION_TIERS, PIPELINE_CONFIG, claude } from "./config";
import { calculateVideoDuration, getFrameByFrameSpec, extractCode, isValidCode } from "./helpers";
import { scrapeWebsite } from "./scraper";
import { synthesizePrompt, generateScript } from "./scriptGenerator";
import { generateVideoCode, reviewAndRefineWithClaude } from "./codeGenerator";
import { validateVideoStructure } from "./validation";
import { saveVideo, registerInRoot, generateUniqueProjectName } from "./persistence";
import { captureFrames, analyzeFrames, refineVideo } from "./frameAnalysis";
import { generateMusicForVideo, VideoScene } from "../elevenLabsMusic";
import { isReactBitsOnly } from "../systemPrompt";
import { pipelineLog, startTimer } from "../logger";

/**
 * Main video generation pipeline
 */
export async function runPipeline(
    input: { url?: string; brandName?: string; prompt: string },
    maxIterations: number = 3
): Promise<PipelineResult> {
    const timer = startTimer();
    const log = pipelineLog.child({ pipeline: "generate", url: input.url, brandName: input.brandName });

    log.info("Starting video generation pipeline");

    const result: PipelineResult = {
        success: false,
        iterations: 0,
    };

    try {
        // ========== STEP 1: SCRAPE ==========
        let brandData: BrandData;

        if (input.url) {
            brandData = await scrapeWebsite(input.url);
        } else if (input.brandName) {
            brandData = {
                url: "",
                name: input.brandName,
                tagline: "",
                headline: "",
                subheadline: "",
                ctaText: "Get Started",
                colors: {
                    primary: "#9B5DE5",
                    secondary: "#EC4899",
                    accent: "#14B8A6",
                    background: "#000000",
                    text: "#FFFFFF",
                },
                features: [],
                benefits: [],
                screenshots: { hero: "", fullPage: "", additional: [] },
                logo: "",
                videos: [],
                rawContent: input.prompt,
            };
        } else {
            throw new Error("Either URL or brandName is required");
        }

        result.brandData = brandData;

        // ========== GENERATE UNIQUE PROJECT NAME ==========
        const projectName = generateUniqueProjectName(brandData.name);
        result.projectName = projectName;
        log.info({ projectName, brand: brandData.name }, "Project initialized");

        // ========== CALCULATE DYNAMIC DURATION ==========
        const durationConfig = calculateVideoDuration(brandData);

        // ========== STEP 1.5: IMPROVISE PROMPT ==========
        const improvisedPrompt = await synthesizePrompt(brandData, input.prompt);

        // ========== STEP 2: GENERATE SCRIPT ==========
        const script = await generateScript(brandData, improvisedPrompt, durationConfig);
        result.script = script;

        // ========== STEP 3: GENERATE VIDEO CODE ==========
        let videoCode = await generateVideoCode(brandData, script, durationConfig, projectName);
        result.videoCode = videoCode;

        // ========== STEP 3.5: CLAUDE CODE REVIEW & REFINEMENT ==========
        videoCode = await reviewAndRefineWithClaude(videoCode, script, brandData, durationConfig);
        result.videoCode = videoCode;

        // ========== STEP 3.6: STRUCTURAL VALIDATION LOOP ==========
        const componentName = projectName;
        let structureValidation = validateVideoStructure(videoCode, durationConfig);
        let structureAttempts = 0;
        const maxStructureAttempts = 3;

        log.info({
            tier: durationConfig.tier,
            totalFrames: structureValidation.totalFrames,
            targetMin: durationConfig.minDuration,
            targetMax: durationConfig.maxDuration,
            sceneCount: structureValidation.sceneCount,
            longestScene: structureValidation.longestScene
        }, "Validating video structure");

        while (!structureValidation.valid && structureAttempts < maxStructureAttempts) {
            structureAttempts++;
            log.warn({ attempt: structureAttempts, maxAttempts: maxStructureAttempts, issues: structureValidation.issues }, "Structure validation failed, refining");

            videoCode = await refineVideo(brandData, script, videoCode, [], durationConfig);
            result.videoCode = videoCode;

            structureValidation = validateVideoStructure(videoCode, durationConfig);
            log.debug({ totalFrames: structureValidation.totalFrames, sceneCount: structureValidation.sceneCount }, "After refinement");
        }

        if (!structureValidation.valid) {
            log.warn({ attempts: maxStructureAttempts }, "Could not fix structure, continuing with best effort");
        } else {
            log.info("Structure validation passed");
        }

        // ========== STEP 4: SAVE ==========
        let videoPath = await saveVideo(brandData, videoCode, script, projectName);
        result.finalVideoPath = videoPath;

        // ========== STEP 4.5: GENERATE MUSIC (if enabled) ==========
        if (PIPELINE_CONFIG.ENABLE_MUSIC_GENERATION) {
            log.info("Generating music with ElevenLabs");

            try {
                const musicScenes: VideoScene[] = script.frames.map((frame, index) => ({
                    index,
                    name: frame.sceneName,
                    description: frame.textContent,
                    startFrame: frame.frameStart,
                    durationInFrames: frame.durationFrames,
                    type: frame.sceneType,
                }));

                log.debug({ scenes: musicScenes.length, durationSec: Math.ceil(script.totalFrames / 30) }, "Music generation params");

                const musicPath = await generateMusicForVideo(
                    componentName,
                    brandData.name,
                    brandData.rawContent || input.prompt,
                    musicScenes,
                    script.totalFrames,
                    30
                );

                result.musicPath = musicPath;
                log.info({ musicPath }, "Music generated successfully");

            } catch (musicError: any) {
                log.warn({ err: musicError }, "Music generation failed, continuing without music");
            }
        }

        // ========== STEPS 5-7: CAPTURE, ANALYZE, REFINE LOOP ==========
        log.info("Starting frame analysis loop");

        let iteration = 0;
        let allFramesMatch = false;

        while (iteration < maxIterations && !allFramesMatch) {
            iteration++;
            result.iterations = iteration;

            log.info({ iteration, maxIterations }, "Frame analysis iteration");

            try {
                const framePaths = await captureFrames(componentName, structureValidation.totalFrames);
                const analysis = await analyzeFrames(framePaths, script);
                result.frameAnalysis = analysis;

                structureValidation = validateVideoStructure(videoCode);

                const matchCount = analysis.filter((a) => a.matchesSpec).length;
                const matchPercent = (matchCount / analysis.length) * 100;

                const structureOk = structureValidation.valid;
                const framesOk = matchPercent >= 90;

                if (structureOk && framesOk) {
                    log.info({ matchPercent: matchPercent.toFixed(0) }, "Structure valid and frames match - success");
                    allFramesMatch = true;
                    break;
                }

                if (iteration < maxIterations) {
                    if (!structureOk) {
                        log.warn({ issues: structureValidation.issues }, "Structure issues detected");
                    }
                    log.info({ matchPercent: matchPercent.toFixed(0) }, "Refining video");
                    videoCode = await refineVideo(brandData, script, videoCode, analysis, durationConfig);
                    result.videoCode = videoCode;

                    videoPath = await saveVideo(brandData, videoCode, script, projectName);
                    result.finalVideoPath = videoPath;
                }

            } catch (error: any) {
                if (error.message.includes("Remotion Studio not running")) {
                    log.warn("Remotion Studio not running, skipping frame analysis");
                    break;
                }
                throw error;
            }
        }

        result.success = true;

        // Final summary
        const frameMatchCount = result.frameAnalysis ? result.frameAnalysis.filter((a) => a.matchesSpec).length : 0;
        const frameMatchTotal = result.frameAnalysis ? result.frameAnalysis.length : 0;

        log.info({
            duration: timer(),
            brand: brandData.name,
            scenes: script.frames.length,
            totalDuration: `${script.totalDuration.toFixed(1)}s`,
            totalFrames: script.totalFrames,
            iterations: result.iterations,
            videoPath,
            musicPath: result.musicPath,
            frameMatch: frameMatchTotal > 0 ? `${frameMatchCount}/${frameMatchTotal}` : "N/A"
        }, "Pipeline complete");

        return result;

    } catch (error: any) {
        log.error({ err: error, duration: timer() }, "Pipeline failed");
        result.error = error.message;
        return result;
    }
}

/**
 * Edit existing video pipeline
 */
export async function editVideoPipeline(
    compositionId: string,
    existingCode: string,
    editPrompt: string,
    filePath: string
): Promise<PipelineResult> {
    const timer = startTimer();
    const log = pipelineLog.child({ pipeline: "edit", compositionId });

    log.info({ editPrompt: editPrompt.slice(0, 100) }, "Starting edit video pipeline");

    const result: PipelineResult = {
        success: false,
        iterations: 0,
    };

    try {
        const frameSpec = getFrameByFrameSpec();
        const TARGET_SPECS = DURATION_TIERS.STANDARD;

        const brandData: BrandData = {
            url: "",
            name: compositionId,
            tagline: "",
            headline: "",
            subheadline: "",
            ctaText: "Get Started",
            colors: {
                primary: "#9B5DE5",
                secondary: "#EC4899",
                accent: "#14B8A6",
                background: "#000000",
                text: "#FFFFFF",
            },
            features: [],
            benefits: [],
            screenshots: { hero: "", fullPage: "", additional: [] },
            logo: "",
            videos: [],
            rawContent: editPrompt,
        };

        result.brandData = brandData;

        // ========== STEP 1: ANALYZE EXISTING VIDEO & GENERATE EDIT SCRIPT ==========
        log.info("Analyzing existing video and planning edit");

        const existingValidation = validateVideoStructure(existingCode);
        log.debug({
            frames: existingValidation.totalFrames,
            scenes: existingValidation.sceneCount,
            valid: existingValidation.valid
        }, "Existing video analysis");

        const editCodePrompt = `You are editing a Remotion video component. Make the requested changes while STRICTLY following the frame-by-frame specification.

## FRAME-BY-FRAME SPEC (FOLLOW EXACTLY)
${frameSpec.slice(0, 15000)}

## TARGET VIDEO REQUIREMENTS
- **TOTAL DURATION: ${TARGET_SPECS.minDuration}-${TARGET_SPECS.maxDuration} frames** (${(TARGET_SPECS.minDuration/30).toFixed(0)}-${(TARGET_SPECS.maxDuration/30).toFixed(0)} seconds)
- **SCENE COUNT: ${TARGET_SPECS.minScenes}-${TARGET_SPECS.maxScenes} scenes**
- **MAX SCENE LENGTH: ${TARGET_SPECS.maxSceneDuration} frames** (${(TARGET_SPECS.maxSceneDuration/30).toFixed(1)}s)
- ${isReactBitsOnly() ? 'Every scene uses ReactBits components for text animation' : 'Every scene has polished text animations'}
- ALL transitions are HARD CUTS

## CURRENT VIDEO CODE
\`\`\`tsx
${existingCode}
\`\`\`

## EDIT REQUEST
${editPrompt}

## REQUIREMENTS
1. Apply the requested edits
2. Ensure total frames are between ${TARGET_SPECS.minDuration}-${TARGET_SPECS.maxDuration}
3. Ensure scene count is between ${TARGET_SPECS.minScenes}-${TARGET_SPECS.maxScenes}
4. No scene longer than ${TARGET_SPECS.maxSceneDuration} frames
5. ${isReactBitsOnly() ? 'Every scene must use ReactBits text components' : 'Every scene should have polished text animations'}
6. Return the COMPLETE modified code

\`\`\`tsx
// Complete modified code
\`\`\``;

        log.info("Calling Claude API for edit");

        let videoCode = "";
        let editAttempts = 0;
        const maxEditAttempts = 3;
        let validation: VideoCodeValidation = { valid: false, issues: [], totalFrames: 0, sceneCount: 0, longestScene: 0 };

        while (editAttempts < maxEditAttempts) {
            editAttempts++;
            log.debug({ attempt: editAttempts, maxAttempts: maxEditAttempts }, "Edit attempt");

            const previousIssues = editAttempts > 1
                ? `\n\n## PREVIOUS ATTEMPT FAILED - FIX THESE ISSUES:\n${validation.issues.join("\n")}\n`
                : "";

            const response = await claude.messages.create({
                model: "claude-sonnet-4-20250514",
                max_tokens: 16000,
                messages: [{ role: "user", content: editAttempts === 1 ? editCodePrompt : `${editCodePrompt}${previousIssues}` }]
            });

            const responseText = response.content[0].type === "text" ? response.content[0].text : "";
            if (!responseText) {
                throw new Error("No response from Claude");
            }

            const extractedCode = extractCode(responseText);
            if (!extractedCode) {
                log.warn("No valid code in response");
                if (editAttempts >= maxEditAttempts) {
                    throw new Error("Could not extract valid code after " + maxEditAttempts + " attempts");
                }
                continue;
            }

            videoCode = extractedCode;
            validation = validateVideoStructure(videoCode);
            log.debug({ totalFrames: validation.totalFrames, sceneCount: validation.sceneCount }, "Generated code");

            if (validation.valid) {
                log.info("Structure validation passed");
                break;
            }

            log.warn({ issues: validation.issues }, "Structure validation failed");
        }

        result.videoCode = videoCode;

        // ========== STEP 2: SAVE VIDEO ==========
        log.info("Saving video");

        if (!isValidCode(videoCode)) {
            throw new Error("Attempted to save non-code content");
        }

        fs.writeFileSync(filePath, videoCode, "utf-8");
        log.info({ filePath }, "Video saved");
        result.finalVideoPath = filePath;

        const script: VideoScript = {
            brandName: compositionId,
            totalFrames: validation.totalFrames,
            totalDuration: validation.totalFrames / 30,
            fps: 30,
            frames: [],
        };
        result.script = script;

        // ========== STEP 2.5: GENERATE MUSIC (if enabled) ==========
        if (PIPELINE_CONFIG.ENABLE_MUSIC_GENERATION) {
            log.info("Generating music with ElevenLabs");

            try {
                const musicScenes: VideoScene[] = [];
                const sceneDuration = 100;
                const numScenes = Math.ceil(validation.totalFrames / sceneDuration);

                for (let i = 0; i < numScenes; i++) {
                    musicScenes.push({
                        index: i,
                        name: `Scene ${i + 1}`,
                        startFrame: i * sceneDuration,
                        durationInFrames: Math.min(sceneDuration, validation.totalFrames - i * sceneDuration),
                    });
                }

                log.debug({ scenes: musicScenes.length, durationSec: Math.ceil(validation.totalFrames / 30) }, "Music generation params");

                const musicPath = await generateMusicForVideo(
                    compositionId,
                    compositionId,
                    editPrompt,
                    musicScenes,
                    validation.totalFrames,
                    30
                );

                result.musicPath = musicPath;
                log.info({ musicPath }, "Music generated successfully");

            } catch (musicError: any) {
                log.warn({ err: musicError }, "Music generation failed, continuing without music");
            }
        }

        // ========== STEP 3: FRAME CAPTURE & ANALYSIS LOOP ==========
        log.info("Starting frame capture and analysis");

        let iteration = 0;
        const maxIterations = 3;
        let videoValid = validation.valid;

        while (iteration < maxIterations && !videoValid) {
            iteration++;
            result.iterations = iteration;
            log.info({ iteration, maxIterations }, "Frame analysis iteration");

            try {
                const framePaths = await captureFrames(compositionId, validation.totalFrames);
                const analysis = await analyzeFrames(framePaths, script);
                result.frameAnalysis = analysis;

                const matchCount = analysis.filter(a => a.matchesSpec).length;
                const matchPercent = (matchCount / analysis.length) * 100;

                validation = validateVideoStructure(videoCode);

                if (validation.valid && matchPercent >= 85) {
                    log.info({ matchPercent: matchPercent.toFixed(0) }, "Video valid - structure OK and frames match");
                    videoValid = true;
                    break;
                }

                if (iteration < maxIterations) {
                    log.info({ structureValid: validation.valid, matchPercent: matchPercent.toFixed(0) }, "Need refinement");

                    videoCode = await refineVideo(brandData, script, videoCode, analysis);
                    result.videoCode = videoCode;

                    fs.writeFileSync(filePath, videoCode, "utf-8");
                    result.finalVideoPath = filePath;

                    validation = validateVideoStructure(videoCode);
                }

            } catch (error: any) {
                if (error.message.includes("Remotion Studio not running")) {
                    log.warn("Remotion Studio not running, skipping frame analysis. Start with: bun run dev");
                    break;
                }
                throw error;
            }
        }

        result.success = true;

        // Final summary
        log.info({
            duration: timer(),
            compositionId,
            totalFrames: validation.totalFrames,
            durationSec: (validation.totalFrames/30).toFixed(1),
            sceneCount: validation.sceneCount,
            iterations: result.iterations,
            structureValid: validation.valid,
            filePath,
            musicPath: result.musicPath
        }, "Edit pipeline complete");

        return result;

    } catch (error: any) {
        log.error({ err: error, duration: timer() }, "Edit pipeline failed");
        result.error = error.message;
        return result;
    }
}
