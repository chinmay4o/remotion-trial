/**
 * CODE GENERATOR
 * ==============
 * Generates video code from scripts using Claude
 * NOTE: This guides Claude but allows creative freedom.
 * When REACT_BITS_ONLY=false, Claude can use any animation approach.
 */

import { BrandData, DurationConfig, VideoScript, VideoCodeValidation } from "./types";
import { claude, gemini } from "./config";
import {
    calculateVideoDuration,
    getFrameByFrameSpec,
    extractCode
} from "./helpers";
import { validateVideoStructure, parseVideoCode } from "./validation";
import { getRemotionSystemPrompt, isReactBitsOnly } from "../systemPrompt";
import { claudeLog, geminiLog, startTimer } from "../logger";

/**
 * Get import statement based on REACT_BITS_ONLY setting
 */
function getImportStatement(): string {
    if (isReactBitsOnly()) {
        return `import { BlurText, RotatingText, CountingText, GradientText } from '../components/ReactBits';`;
    } else {
        return `// Using native Remotion animations (interpolate, spring, etc.)`;
    }
}

/**
 * Get animation guidance based on REACT_BITS_ONLY setting
 */
function getAnimationGuidance(): string {
    if (isReactBitsOnly()) {
        return `ANIMATION APPROACH: Use ReactBits components
- Import { BlurText, RotatingText, CountingText, GradientText } from '../components/ReactBits'
- Use BlurText for text reveals
- Use RotatingText for cycling words
- Use CountingText for numbers`;
    } else {
        return `ANIMATION APPROACH: Use native Remotion animations
- DO NOT import ReactBits components
- Use interpolate() for smooth transitions
- Use spring() for organic, bouncy motion
- Use Easing curves for professional timing
- Create custom text animations with opacity, scale, translateY
- Example: const opacity = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
- Example: const y = spring({ frame, fps: 30, config: { damping: 15 } }) * 50;`;
    }
}

/**
 * Refine a single scene component with Gemini (optional polish)
 */
async function refineSceneWithGemini(
    sceneName: string,
    sceneCode: string,
    brandColors: { primary: string; name: string }
): Promise<string> {
    const scenePrompt = `You are a motion graphics expert. Enhance this scene visually.

## BRAND
- Primary color: ${brandColors.primary}
- Brand name: ${brandColors.name}

## RULES
1. Keep the component name exactly: ${sceneName}
2. Keep all existing animations and timing
3. Enhance: shadows, glows, gradients, depth
4. Add subtle polish without changing structure
5. MUST keep: fontFamily: "Outfit, sans-serif" on ALL text
6. ${isReactBitsOnly() ? 'Keep ReactBits components' : 'DO NOT add ReactBits - use native Remotion animations only'}
7. Return ONLY the refined component code (no imports, no exports)

## SCENE TO REFINE
\`\`\`tsx
${sceneCode}
\`\`\`

Return the refined scene component:`;

    try {
        const response = await gemini.models.generateContent({
            model: "gemini-2.0-flash",
            contents: [scenePrompt],
            config: {
                temperature: 0.4,
                maxOutputTokens: 8192,
            },
        });

        const responseText = response?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        if (!responseText) return sceneCode;

        let refinedScene = extractCode(responseText);
        if (!refinedScene) {
            refinedScene = responseText.trim()
                .replace(/^```(?:tsx?|javascript|jsx)?\s*\n?/, '')
                .replace(/```\s*$/, '')
                .trim();
        }

        if (refinedScene && refinedScene.includes(`const ${sceneName}`)) {
            return refinedScene;
        }

        return sceneCode;
    } catch (error) {
        geminiLog.warn({ sceneName, err: error }, "Gemini failed for scene, keeping original");
        return sceneCode;
    }
}

/**
 * Refine video code scene-by-scene with Gemini (optional)
 */
async function refineCodeSceneByScene(
    code: string,
    brandData: BrandData,
    maxParallel: number = 3
): Promise<string> {
    geminiLog.debug("Starting Gemini scene-by-scene polish");

    const parsed = parseVideoCode(code);
    if (!parsed) {
        geminiLog.warn("Could not parse code, skipping Gemini refinement");
        return code;
    }

    geminiLog.debug({ scenes: parsed.scenes.length }, "Parsed scenes to polish");

    const brandColors = {
        primary: brandData.colors?.primary || "#9B5DE5",
        name: brandData.name
    };

    const refinedScenes: string[] = [];
    for (let i = 0; i < parsed.scenes.length; i += maxParallel) {
        const batch = parsed.scenes.slice(i, i + maxParallel);
        const batchPromises = batch.map(scene =>
            refineSceneWithGemini(scene.name, scene.code, brandColors)
        );

        const batchResults = await Promise.all(batchPromises);
        refinedScenes.push(...batchResults);

        geminiLog.debug({ batch: `${i + 1}-${Math.min(i + maxParallel, parsed.scenes.length)}/${parsed.scenes.length}` }, "Polished scenes batch");
    }

    const refinedCode = parsed.header + refinedScenes.join('\n') + parsed.footer;

    geminiLog.info({ chars: refinedCode.length }, "Gemini polish complete");

    return refinedCode;
}

/**
 * Generate video code from script
 * Claude has creative freedom within the brand context
 */
export async function generateVideoCode(
    brandData: BrandData,
    script: VideoScript,
    durationConfig?: DurationConfig,
    projectName?: string
): Promise<string> {
    const config = durationConfig || calculateVideoDuration(brandData);
    const frameSpec = getFrameByFrameSpec();

    const log = claudeLog.child({ step: "generateVideoCode", tier: config.tier });
    const timer = startTimer();

    log.info({
        animationMode: isReactBitsOnly() ? 'ReactBits Only' : 'Native Remotion'
    }, "Generating video code");

    const componentName = projectName || brandData.name.replace(/[^a-zA-Z0-9]/g, "");

    const maxAttempts = 3;
    let attempt = 0;
    let code = "";
    let validation: VideoCodeValidation = { valid: false, issues: [], totalFrames: 0, sceneCount: 0, longestScene: 0 };

    while (attempt < maxAttempts) {
        attempt++;
        log.debug({ attempt, maxAttempts }, "Generating code attempt");

        const previousIssues = attempt > 1 ? `\n\n## PREVIOUS ATTEMPT ISSUES - FIX THESE:\n${validation.issues.join("\n")}\n` : "";

        const claudeCodePrompt = `Generate a COMPLETE Remotion video component. Return ONLY code.
${previousIssues}
## VIDEO SPECIFICATIONS
- Component Name: ${componentName}
- Total Duration: ${script.totalFrames} frames (${(script.totalFrames/30).toFixed(1)} seconds)
- Scene Count: ${script.frames.length} scenes
- Max Scene Duration: ${config.maxSceneDuration} frames

## BRAND
- Name: ${brandData.name}
- Primary Color: ${brandData.colors?.primary || "#9B5DE5"}
- URL: ${brandData.url}
- Hero Screenshot: ${brandData.screenshots?.hero || ""}
- Logo: ${brandData.logo || ""}

## ${getAnimationGuidance()}

## CREATIVE SCRIPT TO IMPLEMENT
Each scene has "visualConcept" and "motionConcept" describing the creative vision:

${JSON.stringify(script.frames, null, 2)}

## TECHNICAL REQUIREMENTS
1. Use <Sequence from={frameStart} durationInFrames={duration}> for each scene
2. Total of all Sequences must equal ${script.totalFrames} frames
3. Font: "Outfit, sans-serif" on ALL text elements
4. No plain black backgrounds - use gradients or subtle patterns
5. Each scene should have motion (not static)
6. Use the "visualConcept" and "motionConcept" to guide your implementation

## REFERENCE STYLE (optional inspiration)
${frameSpec.slice(0, 6000)}

## OUTPUT STRUCTURE
\`\`\`tsx
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig, Img, staticFile, Easing } from "remotion";
${getImportStatement()}

const BRAND = {
    name: "${brandData.name}",
    primary: "${brandData.colors?.primary || '#9B5DE5'}",
    url: "${brandData.url}"
};

// Scene components - implement each with its visualConcept and motionConcept
// ...

export const ${componentName}: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
            {/* Sequences for each scene */}
        </AbsoluteFill>
    );
};

export const ${componentName.toUpperCase()}_DURATION = ${script.totalFrames};
export default ${componentName};
\`\`\`

Return ONLY the complete code. Implement YOUR creative vision based on the script's visualConcept and motionConcept for each scene.`;

        log.debug("Calling Claude API for video code generation");

        const claudeResponse = await claude.messages.create({
            model: "claude-sonnet-4-20250514",
            max_tokens: 16000,
            system: getRemotionSystemPrompt(),
            messages: [{ role: "user", content: claudeCodePrompt }]
        });

        const claudeResponseText = claudeResponse.content[0].type === "text" ? claudeResponse.content[0].text : "";
        if (!claudeResponseText) {
            throw new Error("No response from Claude");
        }

        let extractedCode = extractCode(claudeResponseText);

        if (!extractedCode) {
            log.error("Claude did not return valid code");
            if (attempt < maxAttempts) {
                log.debug("Retrying...");
                continue;
            }
            throw new Error("Claude response did not contain valid code after " + maxAttempts + " attempts.");
        }

        log.debug({ chars: extractedCode.length }, "Claude generated code");

        // Optional: Gemini polish (can be skipped)
        try {
            extractedCode = await refineCodeSceneByScene(extractedCode, brandData, 3);
        } catch (geminiError: any) {
            log.warn({ err: geminiError }, "Gemini polish skipped");
        }

        code = extractedCode;

        // Validate structure
        validation = validateVideoStructure(code, config);

        log.debug({ totalFrames: validation.totalFrames, sceneCount: validation.sceneCount }, "Generated code stats");

        if (validation.valid) {
            log.info({ duration: timer(), chars: code.length }, "Video code valid");
            return code;
        }

        log.warn({ attempt, issues: validation.issues }, "Validation issues");

        if (attempt >= maxAttempts) {
            if (validation.sceneCount > 0 && validation.totalFrames > 0) {
                log.warn({ sceneCount: validation.sceneCount, totalFrames: validation.totalFrames }, "Using code with warnings");
                return code;
            }
            throw new Error(`Video code generation failed after ${maxAttempts} attempts.`);
        }
    }

    return code;
}

/**
 * Claude reviews and refines the generated code (optional step)
 */
export async function reviewAndRefineWithClaude(
    code: string,
    script: VideoScript,
    brandData: BrandData,
    durationConfig: DurationConfig
): Promise<string> {
    const log = claudeLog.child({ step: "reviewAndRefine" });
    const timer = startTimer();

    log.info("Starting Claude code review");

    const reviewPrompt = `You are a senior Remotion developer reviewing video code.

## YOUR TASK
Review this code and fix any issues. Preserve the creative vision but ensure technical correctness.

## SCRIPT REFERENCE
${JSON.stringify(script.frames.slice(0, 10), null, 2)}
... (${script.frames.length} scenes total)

## VIDEO REQUIREMENTS
- Total Duration: ${script.totalFrames} frames (${script.totalDuration.toFixed(1)}s)
- Scene Count: ${script.frames.length} scenes
- Brand: ${brandData.name}
- Primary Color: ${brandData.colors?.primary || "#9B5DE5"}

## ANIMATION MODE
${isReactBitsOnly() ? 'ReactBits components are required' : 'Native Remotion animations only - NO ReactBits imports'}

## CURRENT CODE
\`\`\`tsx
${code}
\`\`\`

## REVIEW CHECKLIST
1. Does total duration match ${script.totalFrames} frames?
2. Are all ${script.frames.length} scenes implemented?
3. Does every text have fontFamily: "Outfit, sans-serif"?
4. Are backgrounds using gradients (not plain black)?
5. ${isReactBitsOnly() ? 'Are ReactBits components used correctly?' : 'Is code free of ReactBits imports?'}

Return ONLY the refined code, no explanations.`;

    log.debug("Calling Claude API for code review");

    const response = await claude.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 65536,
        messages: [{ role: "user", content: reviewPrompt }]
    });

    const responseText = response.content[0].type === "text" ? response.content[0].text : "";
    if (!responseText) {
        log.warn("No response from Claude, keeping original code");
        return code;
    }

    const refinedCode = extractCode(responseText);

    if (!refinedCode) {
        log.warn("Could not extract code from Claude response, keeping original");
        return code;
    }

    const validation = validateVideoStructure(refinedCode, durationConfig);

    log.debug({ totalFrames: validation.totalFrames, sceneCount: validation.sceneCount }, "Review complete");

    if (!validation.valid) {
        log.warn({ issues: validation.issues }, "Issues remain after review");
    }

    log.info({ duration: timer(), chars: refinedCode.length }, "Code reviewed");

    return refinedCode;
}
