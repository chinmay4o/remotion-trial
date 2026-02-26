/**
 * SCRIPT GENERATOR
 * =================
 * Generates video scripts from brand data
 * NOTE: This is a GUIDE for Claude, not a rigid template.
 * Claude should think creatively about video structure.
 */

import { BrandData, DurationConfig, VideoScript } from "./types";
import { claude } from "./config";
import { calculateVideoDuration, getTextAnimationInstructions } from "./helpers";
import { isReactBitsOnly } from "../systemPrompt";
import { pipelineLog, startTimer } from "../logger";

/**
 * Synthesize a detailed prompt from brand data
 */
export async function synthesizePrompt(
    brandData: BrandData,
    originalPrompt: string
): Promise<string> {
    const log = pipelineLog.child({ step: "synthesizePrompt", brand: brandData.name });
    const timer = startTimer();

    log.info("Synthesizing detailed prompt");

    const synthesisPrompt = `You are a Product Analyst. Analyze the brand data and create a comprehensive product brief.

## SCRAPED BRAND DATA
- Name: ${brandData.name}
- Headline: ${brandData.headline}
- Tagline: ${brandData.tagline}
- Features: ${brandData.features.map(f => `${f.title}: ${f.description || ''}`).join("\n  ")}
- Primary Color: ${brandData.colors.primary}
- URL: ${brandData.url}
${brandData.rawContent ? `- Page Content: ${brandData.rawContent.substring(0, 2000)}` : ''}

## USER'S ADDITIONAL CONTEXT
"${originalPrompt}"

## YOUR TASK
Create a single, highly dense and professional paragraph (the "Mega Prompt") that will be used to generate a video script.
The paragraph MUST weave together the following elements into a cohesive narrative:
1. **Identity**: The Product Name (${brandData.name}) and its official tagline (${brandData.tagline}).
2. **Definition**: A clear, factual explanation of exactly what the product is and how it works.
3. **Capability**: Integrate all key features (${brandData.features.map(f => f.title).join(", ")}) and briefly explain the value they provide.
4. **Purpose**: Define the core problem being solved and the specific solution ${brandData.name} offers.
5. **Audience**: Identify the typical customers and target market who benefit most from this.

Output ONLY the single paragraph. Do not use bullet points, headers, or multiple paragraphs. Ensure the tone is sleek, energetic, and marketing-focused.`;

    const response = await claude.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 2000,
        messages: [{ role: "user", content: synthesisPrompt }]
    });

    const refinedPrompt = response.content[0].type === "text" ? response.content[0].text : originalPrompt;

    log.info({ duration: timer() }, "Detailed prompt synthesized");

    return refinedPrompt;
}

/**
 * Get animation approach description based on settings
 */
function getAnimationApproach(): string {
    if (isReactBitsOnly()) {
        return `Use ReactBits components for text animations:
- BlurText: Character-by-character blur reveal
- RotatingText: Word cycling animations
- CountingText: Animated number counters
- GradientText: Gradient-filled animated text`;
    } else {
        return `Use ANY animation approach that creates visual impact:
- Remotion interpolate() with custom easing
- Spring physics for organic motion
- Scale, opacity, position animations
- Custom CSS transforms and effects
- Whatever makes the video look premium and professional
- DO NOT import ReactBits components`;
    }
}

/**
 * Generate a frame-by-frame video script
 * This guides Claude but allows creative freedom
 */
export async function generateScript(
    brandData: BrandData,
    userPrompt: string,
    durationConfig?: DurationConfig
): Promise<VideoScript> {
    // Calculate duration if not provided
    const config = durationConfig || calculateVideoDuration(brandData);

    const log = pipelineLog.child({ step: "generateScript", brand: brandData.name, tier: config.tier });
    const timer = startTimer();

    log.info({
        targetSec: `${(config.targetDuration/30).toFixed(0)}-${(config.maxDuration/30).toFixed(0)}`,
        animationMode: isReactBitsOnly() ? 'ReactBits Only' : 'Flexible'
    }, "Generating frame-by-frame script");

    const scriptPrompt = `You are a creative motion graphics director designing a video for "${brandData.name}".

## YOUR CREATIVE BRIEF
${userPrompt}

## BRAND INFORMATION
- Brand Name: ${brandData.name}
- Headline: ${brandData.headline || ""}
- Tagline: ${brandData.tagline || ""}
- Primary Color: ${brandData.colors?.primary || "#9B5DE5"}
- URL: ${brandData.url}
- Features: ${brandData.features?.map(f => f.title).join(", ") || ""}

## AVAILABLE ASSETS
- Logo: ${brandData.logo || "none"}
- Hero Screenshot: ${brandData.screenshots?.hero || "none"}
- Full Page Screenshot: ${brandData.screenshots?.fullPage || "none"}

## VIDEO PARAMETERS
- FPS: 30
- Resolution: 1920x1080
- Max Scene Duration: ${config.maxSceneDuration} frames (~${(config.maxSceneDuration/30).toFixed(1)}s)

## MANDATORY: 11-FRAME RULE
The video script MUST have EXACTLY 11 frames (scenes). No more, no fewer.
- If content has many features, condense them into 11 frames
- If content is sparse, expand and pace it across 11 frames
- This ensures complete narrative arc and proper video pacing
- Total duration will naturally be determined by how you pace the 11 frames

## ANIMATION APPROACH
${getAnimationApproach()}

## HEADLINE FORMATTING (MANDATORY)
1. **Title Case**: All headlines MUST use Title Case (First Letter Of Each Word Capitalized)
   - Correct: "Transform Your Workflow"
   - Wrong: "TRANSFORM YOUR WORKFLOW" or "transform your workflow"

2. **Headline Length**:
   - For messaging frames: 3-5 words (minimum 3, maximum 5)
   - For brand/product reveals: Can be 1-2 words (e.g., just "Imagen" or "Google DeepMind")

3. **Complete Thoughts**: Headlines must be self-explanatory (except brand reveals)
   - Bad: "10x Faster" (incomplete - faster what?)
   - Good: "Generate Images 10x Faster"
   - Bad: "Unlock Unlimited" (incomplete)
   - Good: "Unlock Creative Possibilities"

## CREATIVE GUIDELINES (not rigid rules)
Think like a motion graphics artist, not a template filler:

1. **Flow & Narrative**: Design scenes that tell a story. How do they connect?
2. **Visual Variety**: Each scene should feel distinct - vary colors, layouts, timing
3. **Motion Purpose**: Every animation should serve the story, not just decorate
4. **Transitions**: Use hard cuts, but consider visual continuity between scenes
5. **Pacing**: Vary scene durations naturally based on content importance
6. **Ending**: The video should conclude naturally with brand presence
7. **SVG Animations**: Design CONTEXTUAL animations that visually explain each frame's message - not generic decorative particles

## WHAT TO AVOID
- Cookie-cutter templates (every video looking the same)
- Arbitrary animation timing (same duration for every scene)
- Repetitive visual patterns
- Static "slideshow" feel
- Plain black backgrounds (use gradients, subtle patterns for depth)
- Incomplete headlines that don't make sense alone
- ALL CAPS or all lowercase (use Title Case)

## OUTPUT FORMAT
Return a JSON script with your creative vision:

\`\`\`json
{
    "brandName": "${brandData.name}",
    "totalFrames": <calculated total>,
    "totalDuration": <seconds>,
    "fps": 30,
    "creativeDirection": "<brief description of your visual approach>",
    "frames": [
        {
            "frameStart": 0,
            "frameEnd": <number>,
            "durationFrames": <number>,
            "durationSeconds": <number>,
            "sceneName": "<descriptive name>",
            "sceneType": "<hook|problem|solution|feature|proof|cta|outro>",
            "background": "<CSS gradient or color>",
            "textContent": "<main text>",
            "subText": "<optional secondary text>",
            "visualConcept": "<describe what this scene looks like>",
            "motionConcept": "<describe how elements animate>",
            "textStyle": {
                "fontSize": <number>,
                "fontWeight": <number>,
                "color": "<hex>",
                "position": "<center|left|right>"
            },
            "mediaUrl": "<optional - only if using screenshot/logo>",
            "logoUrl": "<optional>"
        }
    ]
}
\`\`\`

**IMPORTANT**:
- The "frames" array MUST contain EXACTLY 11 frames - this is mandatory
- Design a unique video for this specific brand
- Let your creative instincts guide scene structure
- The "visualConcept" and "motionConcept" fields are for YOUR creative vision
- Vary durations naturally (don't make all scenes the same length)

Return ONLY the JSON, no explanations.`;

    log.debug("Calling Claude API for creative script generation");

    const response = await claude.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 16000,
        messages: [
            {
                role: "user",
                content: scriptPrompt
            }
        ]
    });

    const responseText = response.content[0].type === "text" ? response.content[0].text : "";
    if (!responseText) {
        throw new Error("No response from Claude");
    }

    // Parse JSON from response
    const jsonMatch = responseText.match(/```json\n([\s\S]*?)```/) ||
                      responseText.match(/\{[\s\S]*"frames"[\s\S]*\}/);

    let script: VideoScript;
    if (jsonMatch) {
        const jsonStr = jsonMatch[1] || jsonMatch[0];
        try {
            script = JSON.parse(jsonStr);
        } catch (e) {
            throw new Error(`Failed to parse script JSON: ${e}`);
        }
    } else {
        throw new Error("Could not find JSON in script response");
    }

    // MANDATORY: Validate 11-frame rule
    if (script.frames.length !== 11) {
        log.error({ actualFrames: script.frames.length }, "Script does not have exactly 11 frames - this is a hard requirement");
        throw new Error(`Script must have exactly 11 frames, but got ${script.frames.length}. Please regenerate.`);
    }

    // Validate and fix script (minimal corrections, preserve creativity)
    script.frames = script.frames.map((frame, i) => {
        // Only cap scenes that are excessively long
        if (frame.durationFrames > config.maxSceneDuration) {
            log.warn({ scene: i + 1, sceneName: frame.sceneName, duration: frame.durationFrames, maxDuration: config.maxSceneDuration }, "Scene too long, capping");
            frame.durationFrames = config.maxSceneDuration;
            frame.frameEnd = frame.frameStart + config.maxSceneDuration;
            frame.durationSeconds = config.maxSceneDuration / 30;
        }
        return frame;
    });

    // Recalculate total frames
    const lastFrame = script.frames[script.frames.length - 1];
    script.totalFrames = lastFrame ? lastFrame.frameEnd : 0;
    script.totalDuration = script.totalFrames / 30;

    log.info({
        duration: timer(),
        tier: config.tier,
        scenes: script.frames.length,
        totalFrames: script.totalFrames,
        totalDuration: `${script.totalDuration.toFixed(1)}s`,
        creativeDirection: (script as any).creativeDirection
    }, "Creative script generated");

    return script;
}
