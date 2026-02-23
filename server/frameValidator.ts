/**
 * FRAME VALIDATOR
 * ===============
 * Uses Puppeteer to screenshot frames and AI to analyze/fix issues.
 * Runs up to 3 correction iterations per problematic frame.
 */

import puppeteer, { Browser, Page } from "puppeteer";
import * as fs from "fs";
import * as path from "path";
import Anthropic from "@anthropic-ai/sdk";

// Initialize Claude
const claude = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY || "" });

// Frame analysis result
export interface FrameAnalysis {
    frameNumber: number;
    screenshotPath: string;
    issues: FrameIssue[];
    score: number; // 0-100, 100 = perfect
    suggestions: string[];
}

export interface FrameIssue {
    type: "empty" | "layout" | "missing_content" | "text_overflow" | "misaligned" | "low_contrast" | "missing_brand" | "needs_animation" | "needs_visual_element" | "plain_background" | "static_feel";
    severity: "critical" | "major" | "minor";
    description: string;
    location?: string;
}

// Enhancement suggestions for each frame
export interface FrameEnhancement {
    frameNumber: number;
    sceneType: string;
    message: string;
    suggestedMicroAnimations: MicroAnimation[];
    suggestedVisualElements: VisualElement[];
    currentScore: number;
    enhancedScore: number;
}

export interface MicroAnimation {
    type: "fade_in" | "scale_pulse" | "slide_up" | "glow_pulse" | "rotate_subtle" | "bounce" | "shimmer" | "float" | "typewriter" | "counter";
    target: string;
    timing: { delay: number; duration: number };
    description: string;
}

export interface VisualElement {
    type: "icon" | "badge" | "highlight_box" | "arrow" | "underline" | "gradient_accent" | "particle" | "mockup" | "chart" | "stat_card";
    purpose: string;
    placement: string;
    props: Record<string, any>;
}

export interface ValidationResult {
    projectName: string;
    totalFrames: number;
    analyzedFrames: number;
    issues: FrameAnalysis[];
    overallScore: number;
    corrections: CorrectionLog[];
}

export interface CorrectionLog {
    frameNumber: number;
    iteration: number;
    issue: string;
    fix: string;
    success: boolean;
}

// Temp folder for screenshots
const TEMP_FOLDER = path.join(process.cwd(), "temp", "frame-analysis");

// Ensure temp folder exists
function ensureTempFolder(): void {
    if (!fs.existsSync(TEMP_FOLDER)) {
        fs.mkdirSync(TEMP_FOLDER, { recursive: true });
    }
}

// Clean up temp folder
export function cleanupTempFolder(projectName?: string): void {
    if (projectName) {
        const projectFolder = path.join(TEMP_FOLDER, projectName);
        if (fs.existsSync(projectFolder)) {
            fs.rmSync(projectFolder, { recursive: true });
        }
    } else {
        if (fs.existsSync(TEMP_FOLDER)) {
            fs.rmSync(TEMP_FOLDER, { recursive: true });
        }
    }
}

/**
 * Frame Validator Class
 */
export class FrameValidator {
    private browser: Browser | null = null;
    private page: Page | null = null;
    private studioPort: number;
    private projectName: string;
    private screenshotFolder: string;

    constructor(projectName: string, studioPort: number = 3000) {
        this.projectName = projectName;
        this.studioPort = studioPort;
        this.screenshotFolder = path.join(TEMP_FOLDER, projectName);
        ensureTempFolder();
    }

    /**
     * Initialize Puppeteer browser
     */
    async init(): Promise<void> {
        if (!fs.existsSync(this.screenshotFolder)) {
            fs.mkdirSync(this.screenshotFolder, { recursive: true });
        }

        this.browser = await puppeteer.launch({
            headless: true,
            args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
        });
        this.page = await this.browser.newPage();
        await this.page.setViewport({ width: 1920, height: 1080 });

        // Test if Remotion Studio is running
        try {
            await this.page.goto(`http://localhost:${this.studioPort}`, { timeout: 5000 });
            console.log(`   ✅ Connected to Remotion Studio on port ${this.studioPort}`);
        } catch (e) {
            throw new Error(`Remotion Studio not running on port ${this.studioPort}. Start it with: bun run dev`);
        }
    }

    /**
     * Close browser
     */
    async close(): Promise<void> {
        if (this.browser) {
            await this.browser.close();
            this.browser = null;
            this.page = null;
        }
    }

    /**
     * Take screenshot of a specific frame using Remotion's render API
     */
    async screenshotFrame(frameNumber: number): Promise<string> {
        if (!this.page) throw new Error("Browser not initialized");

        // Use Remotion Studio preview URL format
        const url = `http://localhost:${this.studioPort}/preview?composition=${this.projectName}&frame=${frameNumber}`;

        try {
            await this.page.goto(url, { waitUntil: "domcontentloaded", timeout: 15000 });
        } catch (e: any) {
            // Fallback: try direct composition URL
            const fallbackUrl = `http://localhost:${this.studioPort}/#/preview?composition=${this.projectName}&frame=${frameNumber}`;
            await this.page.goto(fallbackUrl, { waitUntil: "domcontentloaded", timeout: 15000 });
        }

        // Wait for frame to render
        await new Promise(resolve => setTimeout(resolve, 500));

        // Wait for Remotion to render (try multiple selectors)
        await this.page.waitForSelector("[data-remotion-canvas], #remotion-canvas, canvas", { timeout: 10000 }).catch(() => {});
        await new Promise(resolve => setTimeout(resolve, 500));

        const screenshotPath = path.join(this.screenshotFolder, `frame_${frameNumber.toString().padStart(5, "0")}.png`);

        // Screenshot just the video canvas area
        const canvas = await this.page.$("[data-remotion-canvas]") || await this.page.$("#remotion-canvas") || await this.page.$("canvas");
        if (canvas) {
            await canvas.screenshot({ path: screenshotPath });
        } else {
            // Fallback: full page screenshot with clip
            await this.page.screenshot({ path: screenshotPath, clip: { x: 270, y: 100, width: 1920, height: 1080 } });
        }

        return screenshotPath;
    }

    /**
     * Analyze a frame screenshot using AI vision
     */
    async analyzeFrame(screenshotPath: string, frameNumber: number): Promise<FrameAnalysis> {
        const imageBuffer = fs.readFileSync(screenshotPath);
        const base64Image = imageBuffer.toString("base64");

        const prompt = `Analyze this video frame screenshot for quality issues. This is frame ${frameNumber} of a PREMIUM motion graphics marketing video.

Check for these issues (BE VERY STRICT):

**CRITICAL ISSUES (MUST FIX):**
1. PLAIN BLACK BACKGROUND: Is the background just solid black (#000, #000000) with NO visual depth?
   - Premium videos NEVER have plain black backgrounds
   - Should have: subtle grid patterns, radial gradients, blur/glow effects, depth layers
   - If you see JUST black with no texture/gradient/grid, this is CRITICAL

2. EMPTY/BLACK FRAME: Is the frame mostly empty with no visible content?

3. STATIC/POWERPOINT FEEL: Does this look like a static slide instead of motion graphics?
   - No visible animation motion blur or dynamic elements
   - Everything looks frozen/static

**MAJOR ISSUES:**
4. LAYOUT ISSUES: Is content misaligned, overlapping, or positioned incorrectly?
5. MISSING CONTENT: Should there be text, images, or UI elements that are missing?
6. TEXT OVERFLOW: Is text cut off, overflowing containers, or too small to read?
7. LOW CONTRAST: Is text hard to read against the background?
8. MISSING BRAND: Are brand elements (logo, colors, assets) missing when they should be present?

**MINOR ISSUES:**
9. MISSING VISUAL DEPTH: No subtle visual elements like glows, gradients, grids in background
10. NO MICRO-ANIMATION EVIDENCE: Scene feels flat without breathing/floating/pulsing elements

Respond in JSON format:
{
    "score": <0-100 quality score>,
    "issues": [
        {
            "type": "<empty|layout|missing_content|text_overflow|misaligned|low_contrast|missing_brand|plain_background|static_feel|needs_animation|needs_visual_element>",
            "severity": "<critical|major|minor>",
            "description": "<what's wrong>",
            "location": "<where in the frame>"
        }
    ],
    "suggestions": ["<specific fix suggestion>"]
}

SCORING GUIDE:
- Score 90+: Premium quality with visual depth, animations, and polish
- Score 70-89: Good but missing some premium elements
- Score 50-69: Needs significant improvement
- Score <50: Critical issues must be fixed

If the background is plain black without any gradients/grids/glows, score should be MAX 60.`;

        try {
            const response = await claude.messages.create({
                model: "claude-sonnet-4-20250514",
                max_tokens: 1000,
                messages: [{
                    role: "user",
                    content: [
                        {
                            type: "image",
                            source: {
                                type: "base64",
                                media_type: "image/png",
                                data: base64Image,
                            },
                        },
                        {
                            type: "text",
                            text: prompt,
                        },
                    ],
                }],
            });

            const responseText = response.content[0].type === "text" ? response.content[0].text : "";
            const jsonMatch = responseText.match(/\{[\s\S]*\}/);

            if (jsonMatch) {
                const analysis = JSON.parse(jsonMatch[0]);
                return {
                    frameNumber,
                    screenshotPath,
                    issues: analysis.issues || [],
                    score: analysis.score || 50,
                    suggestions: analysis.suggestions || [],
                };
            }
        } catch (error: any) {
            console.error(`Failed to analyze frame ${frameNumber}:`, error.message);
        }

        return {
            frameNumber,
            screenshotPath,
            issues: [],
            score: 50,
            suggestions: ["Could not analyze frame"],
        };
    }

    /**
     * Validate scene frames (end of each scene only - when animations are complete)
     * Uses Puppeteer + Remotion Studio for frame capture
     */
    async validateSceneFrames(
        sceneContexts: SceneContext[],
        onProgress?: (current: number, total: number, analysis?: FrameAnalysis) => void
    ): Promise<FrameAnalysis[]> {
        // Initialize browser for Puppeteer-based screenshots
        await this.init();

        const results: FrameAnalysis[] = [];

        try {
            const framesToAnalyze: Array<{ frame: number; label: string }> = [];

            // Collect only END frames for each scene (when animations are complete)
            for (const scene of sceneContexts) {
                // End frame is 1 before next scene starts (or last frame of scene)
                const endFrame = scene.endFrame - 1;
                if (endFrame >= scene.startFrame) {
                    framesToAnalyze.push({ frame: endFrame, label: `${scene.type} END` });
                }
            }

            // Remove duplicates and sort
            const uniqueFrames = Array.from(
                new Map(framesToAnalyze.map(f => [f.frame, f])).values()
            ).sort((a, b) => a.frame - b.frame);

            const total = uniqueFrames.length;
            let current = 0;
            let consecutiveErrors = 0;
            const MAX_CONSECUTIVE_ERRORS = 3;

            for (const { frame: frameNumber, label } of uniqueFrames) {
                current++;
                if (onProgress) {
                    onProgress(current, total);
                }

                try {
                    // Use Puppeteer + Studio (CLI requires bundling which doesn't work for new compositions)
                    const screenshotPath = await this.screenshotFrame(frameNumber);
                    const analysis = await this.analyzeFrame(screenshotPath, frameNumber);
                    results.push(analysis);
                    consecutiveErrors = 0;

                    if (onProgress) {
                        onProgress(current, total, analysis);
                    }
                    console.log(`   ✓ Frame ${frameNumber} (${label}): Score ${analysis.score}/100`);
                } catch (error: any) {
                    consecutiveErrors++;
                    console.error(`   ✗ Error capturing frame ${frameNumber} (${label}):`, error.message);

                    if (consecutiveErrors >= MAX_CONSECUTIVE_ERRORS) {
                        console.warn(`\n⚠️ Too many consecutive errors. Check that composition "${this.projectName}" exists in Root.tsx\n`);
                        break;
                    }
                }
            }
        } finally {
            // Always cleanup browser resources
            await this.close();
        }

        return results;
    }

    /**
     * Validate all frames or key frames (legacy - uses Puppeteer, requires Studio)
     */
    async validateFrames(
        totalFrames: number,
        sampleRate: number = 30,
        onProgress?: (current: number, total: number, analysis?: FrameAnalysis) => void
    ): Promise<FrameAnalysis[]> {
        const results: FrameAnalysis[] = [];
        const framesToAnalyze: number[] = [];

        // Sample frames at regular intervals + key frames
        for (let i = 0; i < totalFrames; i += sampleRate) {
            framesToAnalyze.push(i);
        }
        // Always include last frame
        if (!framesToAnalyze.includes(totalFrames - 1)) {
            framesToAnalyze.push(totalFrames - 1);
        }

        const total = framesToAnalyze.length;
        let current = 0;
        let consecutiveErrors = 0;
        const MAX_CONSECUTIVE_ERRORS = 3;

        for (const frameNumber of framesToAnalyze) {
            current++;
            if (onProgress) {
                onProgress(current, total);
            }

            try {
                const screenshotPath = await this.screenshotFrame(frameNumber);
                const analysis = await this.analyzeFrame(screenshotPath, frameNumber);
                results.push(analysis);
                consecutiveErrors = 0; // Reset on success

                if (onProgress) {
                    onProgress(current, total, analysis);
                }
            } catch (error: any) {
                consecutiveErrors++;
                console.error(`Error analyzing frame ${frameNumber}:`, error.message);

                // If too many consecutive errors, Remotion Studio probably isn't running properly
                if (consecutiveErrors >= MAX_CONSECUTIVE_ERRORS) {
                    console.warn(`\n⚠️ Too many consecutive errors. Skipping remaining frame validation.`);
                    console.warn(`   Make sure Remotion Studio is running: bun run dev\n`);
                    break;
                }
            }
        }

        return results;
    }

    /**
     * Take screenshot using Remotion CLI (more reliable than Studio)
     */
    async screenshotFrameWithCLI(frameNumber: number): Promise<string> {
        const { execSync } = require('child_process');
        const screenshotPath = path.join(this.screenshotFolder, `frame_${frameNumber.toString().padStart(5, "0")}.png`);

        try {
            // Use Remotion's still rendering
            execSync(`npx remotion still ${this.projectName} ${screenshotPath} --frame=${frameNumber} --props='{}' 2>/dev/null`, {
                cwd: process.cwd(),
                timeout: 30000,
            });
            return screenshotPath;
        } catch (e) {
            throw new Error(`CLI frame capture failed for frame ${frameNumber}`);
        }
    }
}

/**
 * Scene context for intelligent enhancement
 */
export interface SceneContext {
    startFrame: number;
    endFrame: number;
    type: string;
    message: string;
    duration: number;
}

/**
 * Suggest enhancements for a frame based on its scene context
 */
async function suggestEnhancements(
    screenshotPath: string,
    frameNumber: number,
    sceneContext: SceneContext
): Promise<FrameEnhancement> {
    const imageBuffer = fs.readFileSync(screenshotPath);
    const base64Image = imageBuffer.toString("base64");

    const prompt = `You are a motion graphics expert. Analyze this frame and suggest micro-animations and visual elements to enhance it.

SCENE CONTEXT:
- Scene type: ${sceneContext.type}
- Message: "${sceneContext.message}"
- Frame ${frameNumber} in scene (${sceneContext.startFrame}-${sceneContext.endFrame})

Suggest 2-3 micro-animations and 1-2 visual elements that would:
1. Help communicate the message better
2. Add professional motion graphics polish
3. Keep viewers engaged

Respond in JSON format:
{
    "currentScore": <0-100 current visual quality>,
    "enhancedScore": <0-100 estimated score after enhancements>,
    "suggestedMicroAnimations": [
        {
            "type": "<fade_in|scale_pulse|slide_up|glow_pulse|rotate_subtle|bounce|shimmer|float|typewriter|counter>",
            "target": "<what element to animate>",
            "timing": { "delay": <frames>, "duration": <frames> },
            "description": "<why this animation helps>"
        }
    ],
    "suggestedVisualElements": [
        {
            "type": "<icon|badge|highlight_box|arrow|underline|gradient_accent|particle|mockup|chart|stat_card>",
            "purpose": "<why add this>",
            "placement": "<where to put it>",
            "props": {}
        }
    ]
}`;

    try {
        const response = await claude.messages.create({
            model: "claude-sonnet-4-20250514",
            max_tokens: 1000,
            messages: [{
                role: "user",
                content: [
                    {
                        type: "image",
                        source: {
                            type: "base64",
                            media_type: "image/png",
                            data: base64Image,
                        },
                    },
                    {
                        type: "text",
                        text: prompt,
                    },
                ],
            }],
        });

        const responseText = response.content[0].type === "text" ? response.content[0].text : "";
        const jsonMatch = responseText.match(/\{[\s\S]*\}/);

        if (jsonMatch) {
            const enhancement = JSON.parse(jsonMatch[0]);
            return {
                frameNumber,
                sceneType: sceneContext.type,
                message: sceneContext.message,
                suggestedMicroAnimations: enhancement.suggestedMicroAnimations || [],
                suggestedVisualElements: enhancement.suggestedVisualElements || [],
                currentScore: enhancement.currentScore || 50,
                enhancedScore: enhancement.enhancedScore || 70,
            };
        }
    } catch (error: any) {
        console.error(`Failed to suggest enhancements for frame ${frameNumber}:`, error.message);
    }

    return {
        frameNumber,
        sceneType: sceneContext.type,
        message: sceneContext.message,
        suggestedMicroAnimations: [],
        suggestedVisualElements: [],
        currentScore: 50,
        enhancedScore: 50,
    };
}

/**
 * Main validation function - uses CLI-based frame capture (no Studio required)
 */
export async function validateAndFixVideo(
    projectName: string,
    totalFrames: number,
    componentPath: string,
    sceneContexts: SceneContext[],
    onProgress?: (message: string) => void
): Promise<ValidationResult> {
    const validator = new FrameValidator(projectName);
    const corrections: CorrectionLog[] = [];

    try {
        // No need to init Puppeteer - using CLI-based rendering
        if (onProgress) onProgress("📸 Capturing scene frames (end of each scene)...");
        if (onProgress) onProgress(`   Using Puppeteer + Remotion Studio for frame capture`);
        if (onProgress) onProgress(`   Scenes to validate: ${sceneContexts.length}`);

        // Analyze start and end frames of each scene
        const analyses = await validator.validateSceneFrames(
            sceneContexts,
            (current, total, analysis) => {
                if (onProgress && !analysis) {
                    onProgress(`   Capturing frame ${current}/${total}...`);
                }
            }
        );

        // Find problematic frames
        const problematicFrames = analyses.filter(a => a.score < 70);

        if (onProgress) {
            onProgress(`\n🔍 Found ${problematicFrames.length} problematic frames`);
        }

        // Get enhancement suggestions for problematic frames (single pass, retry only on failure)
        const MAX_RETRIES = 3;

        for (const analysis of problematicFrames) {
            const frameNumber = analysis.frameNumber;

            // Find scene context
            const sceneContext = sceneContexts.find(
                sc => frameNumber >= sc.startFrame && frameNumber < sc.endFrame
            ) || {
                startFrame: frameNumber,
                endFrame: frameNumber + 30,
                type: "unknown",
                message: "",
                duration: 30,
            };

            if (onProgress) {
                onProgress(`\n🔧 Analyzing frame ${frameNumber} (${sceneContext.type})...`);
            }

            // Try to get enhancement suggestions - retry only on failure
            let enhancement = null;
            let lastError = "";

            for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
                try {
                    enhancement = await suggestEnhancements(
                        analysis.screenshotPath,
                        frameNumber,
                        sceneContext
                    );

                    // Success - check if we got valid suggestions
                    if (enhancement.suggestedMicroAnimations.length > 0 || enhancement.suggestedVisualElements.length > 0) {
                        if (onProgress) {
                            onProgress(`   + ${enhancement.suggestedMicroAnimations.length} micro-animations suggested`);
                            onProgress(`   + ${enhancement.suggestedVisualElements.length} visual elements suggested`);
                        }

                        corrections.push({
                            frameNumber,
                            iteration: attempt,
                            issue: analysis.issues[0]?.description || "Low quality",
                            fix: `Suggested: ${enhancement.suggestedMicroAnimations.length} animations, ${enhancement.suggestedVisualElements.length} visual elements`,
                            success: true,
                        });

                        break; // Success, no need to retry
                    } else if (attempt < MAX_RETRIES) {
                        if (onProgress) {
                            onProgress(`   ⚠️ No suggestions received, retrying (${attempt}/${MAX_RETRIES})...`);
                        }
                    }
                } catch (error: any) {
                    lastError = error.message;
                    if (attempt < MAX_RETRIES) {
                        if (onProgress) {
                            onProgress(`   ⚠️ Analysis failed, retrying (${attempt}/${MAX_RETRIES})...`);
                        }
                    }
                }
            }

            // If all retries failed, log the failure
            if (!enhancement || (enhancement.suggestedMicroAnimations.length === 0 && enhancement.suggestedVisualElements.length === 0)) {
                corrections.push({
                    frameNumber,
                    iteration: MAX_RETRIES,
                    issue: analysis.issues[0]?.description || "Low quality",
                    fix: `Failed to get suggestions: ${lastError || "No suggestions returned"}`,
                    success: false,
                });
            }
        }

        // Calculate overall score
        const overallScore = analyses.length > 0
            ? Math.round(analyses.reduce((sum, a) => sum + a.score, 0) / analyses.length)
            : 0;

        if (onProgress) {
            onProgress(`\n📊 Validation complete: ${analyses.length} frames analyzed`);
            onProgress(`   Overall score: ${overallScore}/100`);
            onProgress(`   Problematic frames: ${problematicFrames.length}`);
        }

        return {
            projectName,
            totalFrames,
            analyzedFrames: analyses.length,
            issues: problematicFrames,
            overallScore,
            corrections,
        };

    } catch (error: any) {
        throw error;
    }
}

export default { validateAndFixVideo, cleanupTempFolder, FrameValidator };
