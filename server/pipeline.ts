/**
 * VIDEO GENERATION PIPELINE - COMPLETE WORKING VERSION
 * =====================================================
 * Full pipeline that ACTUALLY works:
 * 1. Scrape website → Screenshots, videos, brand data
 * 2. Generate script → Frame-by-frame spec
 * 3. Generate video code → Following frame-by-frame spec
 * 4. Save and wait for Remotion
 * 5. Capture frames → Puppeteer screenshots at 0.1s intervals
 * 6. Analyze frames → Claude Vision vs frame-by-frame spec
 * 7. Iterate → Refine until ALL frames match spec
 */

import { GoogleGenAI } from "@google/genai";
import Anthropic from "@anthropic-ai/sdk";
import puppeteer from "puppeteer";
import * as fs from "fs";
import * as path from "path";
import {
    generateMusicForVideo,
    VideoScene,
} from "./elevenLabsMusic";
import { getRemotionSystemPrompt, GEMINI_VISUAL_REFINEMENT_PROMPT, isReactBitsOnly } from "./systemPrompt";

// Initialize Gemini AI (for visual refinement after Claude generates initial code)
const gemini = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY || "" });

// Initialize Claude (for script generation AND initial code generation)
const claude = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY || "" });

// ============================================
// PIPELINE CONFIGURATION
// ============================================
export const PIPELINE_CONFIG = {
    ENABLE_MUSIC_GENERATION: false,  // Set to true to enable ElevenLabs music generation
};

/**
 * Get text animation instructions based on REACT_BITS_ONLY setting
 */
const getTextAnimationInstructions = (): string => {
    if (isReactBitsOnly()) {
        return `**TEXT ANIMATION REQUIREMENTS:**
- EVERY scene MUST use ReactBits components (BlurText, RotatingText, CountingText)
- NO plain text - all text must be animated with ReactBits
- Use BlurText for headlines, RotatingText for word cycles, CountingText for numbers`;
    } else {
        return `**TEXT ANIMATION REQUIREMENTS:**
- Use whatever text animation approach makes the video look best
- Options: ReactBits components (BlurText, RotatingText), custom interpolate animations, spring physics, or a mix
- Focus on visual impact and smooth motion - choose the right tool for each scene`;
    }
};

/**
 * Get React Bits import statement based on setting
 */
const getReactBitsImport = (): string => {
    if (isReactBitsOnly()) {
        return `import { BlurText, RotatingText, CountingText, GradientText } from '../components/ReactBits';`;
    } else {
        return `// Optional: Import ReactBits if using animated text components
// import { BlurText, RotatingText, CountingText, GradientText } from '../components/ReactBits';`;
    }
};

// Types
export interface BrandData {
    url: string;
    name: string;
    tagline: string;
    headline: string;
    subheadline: string;
    ctaText: string;
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        text: string;
    };
    features: Array<{ title: string; description: string }>;
    benefits: string[];
    screenshots: {
        hero: string;
        fullPage: string;
        additional: string[];
    };
    logo: string;
    videos: string[];
    rawContent: string;
}

export interface FrameSpec {
    frameStart: number;
    frameEnd: number;
    durationFrames: number;
    durationSeconds: number;
    sceneName: string;
    sceneType: "hook" | "problem" | "question" | "solution" | "feature" | "proof" | "cta";
    background: string;
    textContent: string;
    textStyle: {
        fontSize: number;
        fontWeight: number;
        color: string;
        position: "center" | "left" | "right";
    };
    animations: string[];
    continuousAnimations: string[];
}

export interface VideoScript {
    brandName: string;
    totalFrames: number;
    totalDuration: number;
    fps: number;
    frames: FrameSpec[];
}

export interface FrameAnalysis {
    frameNumber: number;
    timestamp: number;
    screenshotPath: string;
    issues: string[];
    matchesSpec: boolean;
    sceneExpected: string;
}

export interface PipelineResult {
    success: boolean;
    brandData?: BrandData;
    script?: VideoScript;
    videoCode?: string;
    frameAnalysis?: FrameAnalysis[];
    iterations: number;
    finalVideoPath?: string;
    musicPath?: string;
    projectName?: string;  // Unique project/component name (for composition registration)
    error?: string;
}

// Read the motion graphics spec (PRIMARY reference for video generation)
function getFrameByFrameSpec(): string {
    // Primary: Motion Graphics Spec (After Effects-style animations)
    const motionSpecPath = path.join(process.cwd(), "analysis", "comparison", "reference", "MOTION_GRAPHICS_SPEC.md");
    if (fs.existsSync(motionSpecPath)) {
        return fs.readFileSync(motionSpecPath, "utf-8");
    }
    // Fallback: Superlinks detailed spec
    const superlinksPath = path.join(process.cwd(), "analysis", "comparison", "reference", "SUPERLINKS_DETAILED_SPEC.md");
    if (fs.existsSync(superlinksPath)) {
        return fs.readFileSync(superlinksPath, "utf-8");
    }
    // Legacy fallback
    const legacyPath = path.join(process.cwd(), "analysis", "comparison", "reference", "FRAME_BY_FRAME_SPEC.md");
    if (fs.existsSync(legacyPath)) {
        return fs.readFileSync(legacyPath, "utf-8");
    }
    return "";
}

// ============================================
// DYNAMIC DURATION SYSTEM
// ============================================
export type ContentTier = "MINIMAL" | "STANDARD" | "RICH";

export interface DurationConfig {
    tier: ContentTier;
    minDuration: number;      // frames
    maxDuration: number;      // frames
    targetDuration: number;   // frames
    minScenes: number;
    maxScenes: number;
    maxSceneDuration: number; // frames per scene
    fps: number;
    description: string;
}

// Tier configurations - CONTENT-DRIVEN durations
// Videos scale based on actual content, not forced to fixed lengths
const DURATION_TIERS: Record<ContentTier, DurationConfig> = {
    MINIMAL: {
        tier: "MINIMAL",
        minDuration: 900,      // 30 seconds - short punchy videos
        maxDuration: 1500,     // 50 seconds
        targetDuration: 1200,  // 40 seconds
        minScenes: 6,
        maxScenes: 12,
        maxSceneDuration: 90,  // 3 seconds max per scene
        fps: 30,
        description: "Short punchy video for simple brands (0-2 features) - 30-50s"
    },
    STANDARD: {
        tier: "STANDARD",
        minDuration: 1200,     // 40 seconds
        maxDuration: 2100,     // 70 seconds
        targetDuration: 1650,  // 55 seconds
        minScenes: 10,
        maxScenes: 18,
        maxSceneDuration: 90,
        fps: 30,
        description: "Balanced video for moderate content (3-5 features) - 40-70s"
    },
    RICH: {
        tier: "RICH",
        minDuration: 1800,     // 60 seconds
        maxDuration: 3600,     // 120 seconds (2 minutes)
        targetDuration: 2700,  // 90 seconds
        minScenes: 15,
        maxScenes: 35,
        maxSceneDuration: 120, // 4 seconds
        fps: 30,
        description: "Full-length video for content-rich brands (6+ features) - 60-120s"
    }
};

/**
 * Calculate the appropriate video duration tier based on scraped content
 * Returns a DurationConfig that should be used for script/video generation
 */
export function calculateVideoDuration(brandData: BrandData): DurationConfig {
    const featureCount = brandData.features?.length || 0;
    const benefitCount = brandData.benefits?.length || 0;
    const contentLength = brandData.rawContent?.length || 0;
    const hasHeroScreenshot = !!brandData.screenshots?.hero;
    const hasFullPageScreenshot = !!brandData.screenshots?.fullPage;
    const hasLogo = !!brandData.logo;
    const hasTagline = !!brandData.tagline && brandData.tagline.length > 10;
    const hasHeadline = !!brandData.headline && brandData.headline.length > 10;

    // Calculate content score (0-120 points)
    let score = 0;

    // Features are the strongest signal (max 60 pts)
    score += Math.min(featureCount * 10, 60);

    // Benefits add secondary value (max 30 pts)
    score += Math.min(benefitCount * 5, 30);

    // Raw content length indicates depth (max 20 pts)
    score += Math.min(contentLength / 100, 20);

    // Visual assets bonus (max 10 pts)
    if (hasHeroScreenshot) score += 3;
    if (hasFullPageScreenshot) score += 3;
    if (hasLogo) score += 2;
    if (hasTagline) score += 1;
    if (hasHeadline) score += 1;

    // Determine tier based on score
    let tier: ContentTier;
    if (score < 30) {
        tier = "MINIMAL";
    } else if (score < 70) {
        tier = "STANDARD";
    } else {
        tier = "RICH";
    }

    const config = DURATION_TIERS[tier];

    console.log(`\n📊 Content Analysis:`);
    console.log(`   Features: ${featureCount}, Benefits: ${benefitCount}`);
    console.log(`   Content length: ${contentLength} chars`);
    console.log(`   Visual assets: hero=${hasHeroScreenshot}, full=${hasFullPageScreenshot}, logo=${hasLogo}`);
    console.log(`   Content score: ${score.toFixed(0)}/120`);
    console.log(`   → Content tier: ${tier}`);
    console.log(`   → Target duration: ${(config.targetDuration / 30).toFixed(0)}-${(config.maxDuration / 30).toFixed(0)}s`);
    console.log(`   → Scene count: ${config.minScenes}-${config.maxScenes}\n`);

    return config;
}

// Legacy TARGET_SPECS for backward compatibility (will be replaced by dynamic calculation)
// This is kept as a fallback and will use STANDARD tier by default
const TARGET_SPECS = DURATION_TIERS.STANDARD;

/**
 * Build tier-specific scene structure guidance for the AI
 */
function buildSceneStructure(config: DurationConfig, brandData: BrandData): string {
    const featureCount = brandData.features?.length || 0;

    if (config.tier === "MINIMAL") {
        return `
## MINIMAL TIER STRUCTURE (8-15 scenes, 30-45 seconds)
Focus on IMPACT over INFORMATION. Use high motion density.

ACT 1: HOOK (frames 0-200, ~7 seconds) - 3-4 scenes
- Scene 1: Grid + gradient background intro (15 frames)
- Scene 2: Bold problem statement with BlurText chars animation (50 frames)
- Scene 3: Amplify with BlurText (45 frames)

ACT 2: SOLUTION REVEAL (frames 200-600, ~13 seconds) - 3-5 scenes
- Scene 4: "Meet ${brandData.name}" with BlurText reveal (60 frames)
- Scene 5: Brand tagline with BlurText shimmer (50 frames)
- Scene 6-7: Key value props with BlurText (50 frames each)

ACT 3: CTA (frames 600-900+, ~10 seconds) - 2-4 scenes
- Scene 8: Call to action with BlurText + pulsing glow (60 frames)
- Scene 9: URL/brand hold with BlurText corner badge (45 frames)

${getTextAnimationInstructions()}
- Continuous animations: grid drift, corner badge, text effects
- Background: grid+gradient OR pure gradient (NO solid colors)`;

    } else if (config.tier === "STANDARD") {
        return `
## STANDARD TIER STRUCTURE (15-25 scenes, 50-75 seconds)
Balance information with visual engagement.

ACT 1: HOOK (frames 0-300, ~10 seconds) - 4-5 scenes
- Scenes 1-2: Problem statement with BlurText/BlurText (100 frames)
- Scenes 3-4: Amplify pain point with BlurText (100 frames)
- Scene 5: Transition to solution (100 frames)

ACT 2: BRAND REVEAL (frames 300-600, ~10 seconds) - 3-4 scenes
- Scene 6: "Meet ${brandData.name}" with BlurText (75 frames)
- Scene 7: Tagline with BlurText sweep (60 frames)
- Scene 8-9: Core value proposition with BlurText (75 frames each)

ACT 3: FEATURES (frames 600-1500, ~30 seconds) - 5-10 scenes
${featureCount > 0 ? `- Feature scenes: ${brandData.features.slice(0, 5).map((f, i) => `\n  * Scene ${10+i}: "${f.title}" with BlurText + BlurText description (60-80 frames)`).join('')}` : '- Use generic benefit statements with BlurText, RotatingText, CountingText'}

ACT 4: CTA (frames 1500-2000+, ~15 seconds) - 3-5 scenes
- Social proof with BlurText or BlurText (90 frames)
- Call to action with BlurText + pulsing glow (75 frames)
- URL hold with BlurText corner badge (60 frames)

${getTextAnimationInstructions()}
- Background: alternating grid+gradient and pure gradient
- Include BrowserFrame for product mockup with hero screenshot
- Continuous corner badge throughout`;

    } else {
        return `
## RICH TIER STRUCTURE (25-35 scenes, 80-100 seconds)
Full narrative with comprehensive feature showcase.

ACT 1: HOOK (frames 0-400, ~13 seconds) - 5-6 scenes
- Grid+gradient intro (20 frames)
- Problem statement with BlurText chars (120 frames)
- Pain amplification with BlurText + BlurText (100 frames)
- Transition with scale animation (80 frames)

ACT 2: BRAND INTRO (frames 400-800, ~13 seconds) - 4-5 scenes
- "Meet ${brandData.name}" reveal with BlurText (100 frames)
- Tagline with BlurText shimmer (80 frames)
- Value proposition with BlurText words (120 frames)

ACT 3: PRODUCT SHOWCASE (frames 800-2000, ~40 seconds) - 12-18 scenes
${brandData.features.map((f, i) => `- Feature ${i+1}: "${f.title}" with BlurText + BlurText (60-90 frames)`).join('\n')}
- Use BrowserFrame with hero screenshot for product reveal
- Use BlurText for feature descriptions
- Alternate layouts with different ReactBits components

ACT 4: SOCIAL PROOF (frames 2000-2500, ~17 seconds) - 4-5 scenes
- Stats/metrics with BlurText bold numbers (120 frames)
- Testimonials with BlurText (100 frames)
- Results with BlurText reveal (80 frames)

ACT 5: CTA (frames 2500-3000, ~17 seconds) - 3-4 scenes
- Final CTA with BlurText + BlurText (100 frames)
- Urgency with BlurText effect (60 frames)
- URL/brand hold with BlurText badge (60 frames)

${getTextAnimationInstructions()}
- Full motion: grid drift, corner badge, background decorative elements
- BrowserFrame for hero screenshot mockup
- Background decorative text at low opacity for depth`;
    }
}

// Check if response contains actual code (not just text)
function isValidCode(text: string): boolean {
    // Must have React imports
    if (!text.includes("import") && !text.includes("React")) {
        return false;
    }
    // Must have a component definition
    if (!text.includes("const ") && !text.includes("function ")) {
        return false;
    }
    // Must have JSX
    if (!text.includes("<") && !text.includes("/>")) {
        return false;
    }
    // Should not start with conversational text
    if (text.trim().startsWith("I ") || text.trim().startsWith("Sure") || text.trim().startsWith("Here")) {
        return false;
    }
    return true;
}

// Validate video code structure against spec
interface VideoCodeValidation {
    valid: boolean;
    issues: string[];
    totalFrames: number;
    sceneCount: number;
    longestScene: number;
}

function validateVideoStructure(code: string, config?: DurationConfig): VideoCodeValidation {
    // Use provided config or default to STANDARD tier
    const specs = config || TARGET_SPECS;
    const issues: string[] = [];

    // Extract all Sequence components
    const sequenceRegex = /<Sequence\s+from=\{(\d+)\}\s+durationInFrames=\{(\d+)\}/g;
    const sequences: Array<{from: number, duration: number}> = [];

    let match;
    while ((match = sequenceRegex.exec(code)) !== null) {
        sequences.push({
            from: parseInt(match[1]),
            duration: parseInt(match[2])
        });
    }

    if (sequences.length === 0) {
        issues.push("No Sequence components found in code");
        return { valid: false, issues, totalFrames: 0, sceneCount: 0, longestScene: 0 };
    }

    // Calculate total frames (last sequence end)
    const totalFrames = Math.max(...sequences.map(s => s.from + s.duration));
    const sceneCount = sequences.length;
    const longestScene = Math.max(...sequences.map(s => s.duration));

    // Check against dynamic specs (based on content tier)
    if (totalFrames < specs.minDuration) {
        issues.push(`Video too short: ${totalFrames} frames (${(totalFrames/30).toFixed(1)}s). Need at least ${specs.minDuration} frames (${(specs.minDuration/30).toFixed(1)}s) for ${specs.tier} tier`);
    }

    if (totalFrames > specs.maxDuration) {
        issues.push(`Video too long: ${totalFrames} frames. Max is ${specs.maxDuration} frames for ${specs.tier} tier`);
    }

    if (sceneCount < specs.minScenes) {
        issues.push(`Not enough scenes: ${sceneCount}. Need at least ${specs.minScenes} scenes for ${specs.tier} tier`);
    }

    if (longestScene > specs.maxSceneDuration) {
        issues.push(`Scene too long: ${longestScene} frames (${(longestScene/30).toFixed(1)}s). Max is ${specs.maxSceneDuration} frames`);
    }

    // Check for repeated scenes (3+ consecutive scenes with EXACT same duration)
    // This catches copy-paste patterns, not natural duration similarity
    let consecutiveSame = 1;
    let maxConsecutiveSame = 1;
    let problematicDuration = 0;
    let problematicStartIndex = 0;
    for (let i = 1; i < sequences.length; i++) {
        if (sequences[i].duration === sequences[i-1].duration) {
            consecutiveSame++;
            if (consecutiveSame > maxConsecutiveSame) {
                maxConsecutiveSame = consecutiveSame;
                problematicDuration = sequences[i].duration;
                problematicStartIndex = i - consecutiveSame + 1;
            }
        } else {
            consecutiveSame = 1;
        }
    }
    if (maxConsecutiveSame >= 3) {
        issues.push(
            `${maxConsecutiveSame} consecutive scenes have identical duration (${problematicDuration} frames) starting at scene ${problematicStartIndex + 1}. ` +
            `FIX: Change durations to alternate pattern like ${problematicDuration - 15}, ${problematicDuration + 10}, ${problematicDuration - 5}, ${problematicDuration + 20}. ` +
            `NO two adjacent scenes should have the same durationInFrames.`
        );
    }

    // Check DURATION export matches
    const durationExportMatch = code.match(/DURATION\s*=\s*(\d+)/);
    if (durationExportMatch) {
        const exportedDuration = parseInt(durationExportMatch[1]);
        if (Math.abs(exportedDuration - totalFrames) > 50) {
            issues.push(`Exported DURATION (${exportedDuration}) doesn't match actual (${totalFrames})`);
        }
    }

    return {
        valid: issues.length === 0,
        issues,
        totalFrames,
        sceneCount,
        longestScene
    };
}

// Extract code from Claude response - with strict validation
function extractCode(response: string): string | null {
    // Try multiple patterns for code blocks (handles various AI response formats)
    const codePatterns = [
        /```(?:tsx?|javascript|jsx)?\s*\n([\s\S]*?)```/,  // Standard: ```tsx\n...```
        /```(?:tsx?|javascript|jsx)?\s*\r?\n([\s\S]*?)```/,  // Windows line endings
        /```(?:tsx?|javascript|jsx)?([\s\S]*?)```/,  // No newline after language
    ];

    for (const pattern of codePatterns) {
        const codeMatch = response.match(pattern);
        if (codeMatch && codeMatch[1]) {
            let code = codeMatch[1].trim();
            // Double-check: strip any remaining code fences that might be nested
            code = code.replace(/^```(?:tsx?|javascript|jsx)?\s*\n?/, '').replace(/```\s*$/, '').trim();
            if (isValidCode(code)) {
                return code;
            }
        }
    }

    // If no code block found, check if entire response is code
    // But first strip any code fences if present at start/end
    let cleanedResponse = response.trim();
    cleanedResponse = cleanedResponse.replace(/^```(?:tsx?|javascript|jsx)?\s*\n?/, '').replace(/```\s*$/, '').trim();

    if (isValidCode(cleanedResponse)) {
        return cleanedResponse;
    }

    return null;
}

// ============================================
// SCENE-BY-SCENE CODE PARSING
// ============================================
interface ParsedCode {
    header: string;      // imports, BRAND config, helper components (GridBackground, etc.)
    scenes: Array<{
        name: string;
        code: string;
    }>;
    footer: string;      // main export component with Sequences, DURATION export
}

/**
 * Parse video code into header, individual scenes, and footer
 * This allows Gemini to refine each scene separately without losing structure
 */
function parseVideoCode(code: string): ParsedCode | null {
    try {
        // Find all Scene component definitions
        // Matches multiple naming patterns:
        // - Scene_xxx (Scene_Hook, Scene_Feature)
        // - Scene1_xxx (Scene1_GridIntro, Scene2_ProblemStatement)
        // - SceneXxx (SceneHook, SceneFeature)
        const sceneRegex = /const (Scene\d*_?\w+):\s*React\.FC(?:<[^>]*>)?\s*=\s*(?:\(\)|[^=]*?)\s*=>\s*\{[\s\S]*?\n\};\n/g;
        const scenes: Array<{ name: string; code: string; start: number; end: number }> = [];

        let match;
        while ((match = sceneRegex.exec(code)) !== null) {
            scenes.push({
                name: match[1],
                code: match[0],
                start: match.index,
                end: match.index + match[0].length
            });
        }

        if (scenes.length === 0) {
            console.log("   ⚠️ No Scene components found for parsing");
            return null;
        }

        // Header is everything before first scene
        const header = code.slice(0, scenes[0].start);

        // Footer is everything after last scene
        const footer = code.slice(scenes[scenes.length - 1].end);

        // Verify footer has the main export and Sequences
        if (!footer.includes('<Sequence') || !footer.includes('export')) {
            console.log("   ⚠️ Footer missing Sequences or export");
            return null;
        }

        return {
            header,
            scenes: scenes.map(s => ({ name: s.name, code: s.code })),
            footer
        };
    } catch (error) {
        console.log("   ⚠️ Failed to parse video code:", error);
        return null;
    }
}

/**
 * Refine a single scene component with Gemini
 */
async function refineSceneWithGemini(
    sceneName: string,
    sceneCode: string,
    brandColors: { primary: string; name: string }
): Promise<string> {
    const scenePrompt = `You are a motion graphics expert. Enhance this single scene component visually.

## BRAND
- Primary color: ${brandColors.primary}
- Brand name: ${brandColors.name}

## RULES
1. Keep the component name exactly: ${sceneName}
2. Keep all existing animations and timing
3. Enhance: shadows, glows, gradients, micro-animations
4. Add: depth layers, subtle particles, polish
5. MUST keep: fontFamily: "Outfit, sans-serif" on ALL text
6. Return ONLY the refined component code (no imports, no exports)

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
                maxOutputTokens: 8192,  // Much smaller - single scene only
            },
        });

        const responseText = response?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        if (!responseText) return sceneCode;

        // Extract code from response
        let refinedScene = extractCode(responseText);
        if (!refinedScene) {
            // Try to use response directly if it looks like code
            refinedScene = responseText.trim()
                .replace(/^```(?:tsx?|javascript|jsx)?\s*\n?/, '')
                .replace(/```\s*$/, '')
                .trim();
        }

        // Validate the refined scene has the same component name
        if (refinedScene && refinedScene.includes(`const ${sceneName}`)) {
            return refinedScene;
        }

        return sceneCode; // Return original if refinement failed
    } catch (error) {
        console.log(`   ⚠️ Gemini failed for ${sceneName}, keeping original`);
        return sceneCode;
    }
}

/**
 * Refine video code scene-by-scene with Gemini
 * This prevents truncation by processing each scene individually
 */
async function refineCodeSceneByScene(
    code: string,
    brandData: BrandData,
    maxParallel: number = 3  // Process 3 scenes at a time
): Promise<string> {
    console.log("   🎨 Phase 2: Gemini scene-by-scene refinement...");

    // Parse code into parts
    const parsed = parseVideoCode(code);
    if (!parsed) {
        console.log("   ⚠️ Could not parse code, skipping Gemini refinement");
        return code;
    }

    console.log(`   📦 Parsed: ${parsed.scenes.length} scenes to refine`);

    const brandColors = {
        primary: brandData.colors?.primary || "#9B5DE5",
        name: brandData.name
    };

    // Refine scenes in batches
    const refinedScenes: string[] = [];
    for (let i = 0; i < parsed.scenes.length; i += maxParallel) {
        const batch = parsed.scenes.slice(i, i + maxParallel);
        const batchPromises = batch.map(scene =>
            refineSceneWithGemini(scene.name, scene.code, brandColors)
        );

        const batchResults = await Promise.all(batchPromises);
        refinedScenes.push(...batchResults);

        console.log(`   ✅ Refined scenes ${i + 1}-${Math.min(i + maxParallel, parsed.scenes.length)}/${parsed.scenes.length}`);
    }

    // Reassemble the code
    const refinedCode = parsed.header + refinedScenes.join('\n') + parsed.footer;

    console.log(`   ✅ Gemini refinement complete: ${refinedCode.length} chars`);

    return refinedCode;
}

// ============================================
// STEP 1: SCRAPE WEBSITE (PROPERLY)
// ============================================
export async function scrapeWebsite(url: string): Promise<BrandData> {
    console.log(`\n${"=".repeat(60)}`);
    console.log(`🔍 STEP 1: SCRAPING WEBSITE`);
    console.log(`   URL: ${url}`);
    console.log(`${"=".repeat(60)}\n`);

    const browser = await puppeteer.launch({
        headless: true,
        args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-web-security"],
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });

    // Set user agent to avoid bot detection
    await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36');

    console.log("   Loading page...");
    await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });
    await page.waitForSelector("body", { timeout: 10000 });

    // Wait for dynamic content
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Create screenshots directory
    const screenshotsDir = path.join(process.cwd(), "temp", "scrape");
    if (!fs.existsSync(screenshotsDir)) {
        fs.mkdirSync(screenshotsDir, { recursive: true });
    }

    const domain = new URL(url).hostname.replace("www.", "").split(".")[0];
    const timestamp = Date.now();

    // Screenshot 1: Hero section (above the fold)
    console.log("   📸 Capturing hero section...");
    const heroFilename = `${domain}-hero-${timestamp}.png`;
    const heroPath = path.join(screenshotsDir, heroFilename);
    const publicHeroPath = path.join(process.cwd(), "public", "screenshots", `${domain}-hero.png`);
    
    await page.screenshot({
        path: heroPath,
        clip: { x: 0, y: 0, width: 1920, height: 1080 }
    });
    
    // Copy to public for Remotion access
    fs.copyFileSync(heroPath, publicHeroPath);

    // Screenshot 2: Full page
    console.log("   📸 Capturing full page...");
    const fullFilename = `${domain}-full-${timestamp}.png`;
    const fullPath = path.join(screenshotsDir, fullFilename);
    const publicFullPath = path.join(process.cwd(), "public", "screenshots", `${domain}-full.png`);
    await page.screenshot({ path: fullPath, fullPage: true });
    fs.copyFileSync(fullPath, publicFullPath);

    // Screenshot 3: Scroll and capture more sections
    const additionalScreenshots: string[] = [];
    console.log("   📸 Capturing additional sections...");

    for (let i = 1; i <= 3; i++) {
        await page.evaluate((scrollY) => {
            window.scrollTo(0, scrollY);
        }, i * 1000);
        await new Promise(resolve => setTimeout(resolve, 500));

        const sectionPath = path.join(screenshotsDir, `${domain}-section${i}-${timestamp}.png`);
        await page.screenshot({ path: sectionPath });
        additionalScreenshots.push(sectionPath);
    }

    // Scroll back to top
    await page.evaluate(() => window.scrollTo(0, 0));

    // Find video elements
    console.log("   🎥 Looking for videos...");
    const videoUrls = await page.evaluate(() => {
        const videos: string[] = [];

        // Find video elements
        document.querySelectorAll("video").forEach((video) => {
            if (video.src) videos.push(video.src);
            video.querySelectorAll("source").forEach((source) => {
                if (source.src) videos.push(source.src);
            });
        });

        // Find iframe embeds (YouTube, Vimeo)
        document.querySelectorAll("iframe").forEach((iframe) => {
            const src = iframe.src;
            if (src && (src.includes("youtube") || src.includes("vimeo") || src.includes("wistia"))) {
                videos.push(src);
            }
        });

        return videos;
    });

    if (videoUrls.length > 0) {
        console.log(`   Found ${videoUrls.length} video(s)`);
    }

    // Extract comprehensive data
    console.log("   📝 Extracting brand data...");
    const data = await page.evaluate(() => {
        const getColor = (el: Element | null, prop: string): string => {
            if (!el) return "";
            return window.getComputedStyle(el).getPropertyValue(prop);
        };

        // Brand name from multiple sources
        const brandName =
            document.querySelector('meta[property="og:site_name"]')?.getAttribute("content") ||
            document.querySelector('meta[name="application-name"]')?.getAttribute("content") ||
            document.querySelector("title")?.textContent?.split("|")[0]?.trim() ||
            document.querySelector("title")?.textContent?.split("-")[0]?.trim() ||
            document.querySelector("title")?.textContent?.split("–")[0]?.trim() || "";

        // Hero section content
        const h1 = document.querySelector("h1");
        const headline = h1?.textContent?.trim() || "";

        // Find hero/header section
        const heroSection = document.querySelector(
            "[class*='hero'], [class*='Hero'], header, [class*='banner'], section:first-of-type"
        );

        const subheadline = heroSection?.querySelector("p, [class*='subtitle'], [class*='description']")?.textContent?.trim() || "";

        // CTA button text
        const ctaSelectors = [
            "[class*='cta']",
            "[class*='CTA']",
            "a[href*='signup']",
            "a[href*='start']",
            "a[href*='trial']",
            "a[href*='demo']",
            "button[class*='primary']",
            ".hero button",
            ".hero a",
        ];

        let ctaText = "Get Started";
        for (const sel of ctaSelectors) {
            const el = document.querySelector(sel);
            if (el?.textContent?.trim()) {
                ctaText = el.textContent.trim();
                break;
            }
        }

        // Extract colors from buttons and prominent elements
        let primaryColor = "";
        let secondaryColor = "";

        const buttons = document.querySelectorAll("button, [class*='btn'], a[class*='button']");
        buttons.forEach((btn) => {
            const bgColor = getColor(btn, "background-color");
            if (bgColor && bgColor !== "rgba(0, 0, 0, 0)" && bgColor !== "transparent") {
                if (!primaryColor) primaryColor = bgColor;
                else if (!secondaryColor && bgColor !== primaryColor) secondaryColor = bgColor;
            }
        });

        // Features
        const features: Array<{ title: string; description: string }> = [];
        const featureSelectors = [
            "[class*='feature']",
            "[class*='Feature']",
            "[class*='benefit']",
            "[class*='card']",
            "[class*='Card']",
        ];

        for (const sel of featureSelectors) {
            document.querySelectorAll(sel).forEach((el) => {
                const title = el.querySelector("h2, h3, h4, strong, [class*='title']")?.textContent?.trim() || "";
                const desc = el.querySelector("p, [class*='desc']")?.textContent?.trim() || "";
                if (title && title.length < 100 && !features.find(f => f.title === title)) {
                    features.push({ title, description: desc });
                }
            });
        }

        // Benefits from lists
        const benefits: string[] = [];
        document.querySelectorAll("li, [class*='benefit']").forEach((el) => {
            const text = el.textContent?.trim();
            if (text && text.length > 10 && text.length < 200 && !benefits.includes(text)) {
                benefits.push(text);
            }
        });

        // Find Logo
        let logo = "";
        const logoSelectors = [
            "img[src*='logo']",
            "img[class*='logo']",
            "img[id*='logo']",
            "header img",
            "nav img",
            "footer img"
        ];
        
        for (const sel of logoSelectors) {
            const el = document.querySelector(sel) as HTMLImageElement;
            if (el && el.src) {
                logo = el.src;
                break;
            }
        }

        // Get page content
        const rawContent = document.body.innerText.slice(0, 8000);

        return {
            brandName,
            headline,
            subheadline,
            ctaText,
            primaryColor,
            secondaryColor,
            bgColor: getColor(document.body, "background-color") || "#ffffff",
            textColor: getColor(document.body, "color") || "#000000",
            features: features.slice(0, 8),
            benefits: benefits.slice(0, 12),
            logo,
            rawContent,
        };
    });

    await browser.close();

    // Handle logo download
    let localLogoPath = "";
    if (data.logo && data.logo.startsWith("http")) {
        try {
            console.log(`   📸 Downloading logo: ${data.logo}`);
            const response = await fetch(data.logo);
            const buffer = await response.arrayBuffer();
            const ext = data.logo.split('.').pop()?.split('?')[0] || 'png';
            const logoFilename = `${domain}-logo.${ext}`;
            const logoPath = path.join(process.cwd(), "public", "screenshots", logoFilename);
            fs.writeFileSync(logoPath, Buffer.from(buffer));
            localLogoPath = `/screenshots/${logoFilename}`;
        } catch (e) {
            console.warn("   ⚠️ Failed to download logo:", e);
        }
    }

    const brandData: BrandData = {
        url,
        name: data.brandName || domain.charAt(0).toUpperCase() + domain.slice(1),
        tagline: data.subheadline,
        headline: data.headline,
        subheadline: data.subheadline,
        ctaText: data.ctaText,
        colors: {
            primary: data.primaryColor || "#9B5DE5",
            secondary: data.secondaryColor || "#EC4899",
            accent: "#14B8A6",
            background: data.bgColor,
            text: data.textColor,
        },
        features: data.features,
        benefits: data.benefits,
        screenshots: {
            hero: `/screenshots/${domain}-hero.png`,
            fullPage: `/screenshots/${domain}-full.png`,
            additional: additionalScreenshots.map((_, i) => `/screenshots/${domain}-section${i+1}.png`),
        },
        logo: localLogoPath,
        videos: videoUrls,
        rawContent: data.rawContent,
    };

    // Save brand data
    const dataPath = path.join(screenshotsDir, `${domain}-data-${timestamp}.json`);
    fs.writeFileSync(dataPath, JSON.stringify(brandData, null, 2));

    console.log(`\n✅ Scraping complete:`);
    console.log(`   Brand: ${brandData.name}`);
    console.log(`   Headline: ${brandData.headline.slice(0, 50)}...`);
    console.log(`   Features: ${brandData.features.length}`);
    console.log(`   Screenshots: ${2 + additionalScreenshots.length}`);
    console.log(`   Videos: ${videoUrls.length}`);
    console.log(`   Data saved: ${dataPath}\n`);

    return brandData;
}

// ============================================
// STEP 1.5: SYNTHESIZE DETAILED PROMPT
// ============================================
export async function synthesizePrompt(
    brandData: BrandData,
    originalPrompt: string
): Promise<string> {
    console.log(`\n${"=".repeat(60)}`);
    console.log(`🧠 STEP 1.5: SYNTHESIZING DETAILED PROMPT`);
    console.log(`${"=".repeat(60)}\n`);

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
    
    console.log("✅ Detailed prompt synthesized\n");
    
    return refinedPrompt;
}

// ============================================
// STEP 2: GENERATE FRAME-BY-FRAME SCRIPT
// ============================================
export async function generateScript(
    brandData: BrandData,
    userPrompt: string,
    durationConfig?: DurationConfig
): Promise<VideoScript> {
    // Calculate duration if not provided
    const config = durationConfig || calculateVideoDuration(brandData);

    console.log(`\n${"=".repeat(60)}`);
    console.log(`📝 STEP 2: GENERATING FRAME-BY-FRAME SCRIPT`);
    console.log(`   Tier: ${config.tier} | Target: ${(config.targetDuration/30).toFixed(0)}-${(config.maxDuration/30).toFixed(0)}s`);
    console.log(`${"=".repeat(60)}\n`);

    // Build tier-specific scene structure
    const sceneStructure = buildSceneStructure(config, brandData);

    const scriptPrompt = `You are creating a DETAILED frame-by-frame video script for "${brandData.name}".

## VIDEO TIER: ${config.tier}
${config.description}

## TARGET SPECIFICATIONS
- **Ideal Duration:** ${(config.targetDuration/30).toFixed(0)} seconds (can be shorter if content is complete)
- **Maximum:** ${(config.maxDuration/30).toFixed(0)} seconds - NEVER exceed this
- **Scene Count:** ${config.minScenes}-${config.maxScenes} scenes
- **CRITICAL: Video MUST end gracefully** - Always include proper closing sequence

## MANDATORY ENDING STRUCTURE (ALWAYS INCLUDE THESE LAST 3 SCENES):
1. **CTA Scene** (60-90 frames): Clear call to action with button visual
2. **URL Display** (60-90 frames): Show the website URL prominently
3. **Final Hold** (90-120 frames): Brand name + URL + badge, hold for viewer to absorb

## SCENE STRUCTURE FOR ${config.tier} TIER:
${sceneStructure}

## BRAND DATA TO USE
- Name: ${brandData.name}
- Headline: ${brandData.headline || "Transform your workflow"}
- Tagline: ${brandData.tagline || "Scale your business with " + brandData.name}
- CTA: ${brandData.ctaText || "Get Started"}
- Primary Color: ${brandData.colors?.primary || "#9B5DE5"}
- Features: ${brandData.features?.map(f => f.title).join(", ") || "Fast, Easy, Powerful"}
- URL: ${brandData.url}

## BRAND ASSETS (STRATEGIC USE)
- Logo URL: ${brandData.logo || ""}
- Hero Screenshot: ${brandData.screenshots?.hero || ""} (USE SPARINGLY - only for brand reveal)
- Full Page Screenshot: ${brandData.screenshots?.fullPage || ""}

**IMPORTANT ASSET RULES:**
1. **Logo**: Use ONLY in intro/brand reveal scene and final hold scene (logoUrl field)
2. **Hero Screenshot**: Use in EXACTLY ONE scene - the brand reveal/intro scene ONLY (mediaUrl field)
3. **Feature scenes MUST NOT use mediaUrl** - Instead, they should use:
   - Custom animated backgrounds (grid patterns, radial gradients, blur patterns)
   - Dynamic typography animations (BlurText, RotatingText)
   - Abstract visual elements (glowing orbs, animated shapes, floating particles)
4. **NO scene should repeat the same asset** - Each scene must be visually unique
5. **Backgrounds must have visual depth** - Use layered gradients, subtle grids, or blur patterns

**BACKGROUND OPTIONS FOR SCENES (NEVER plain black):**
- Subtle grid: "backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)'"
- Radial gradient: "radial-gradient(circle at 50% 50%, ${brandData.colors?.primary || '#9B5DE5'}15 0%, transparent 70%)"
- Blur pattern: "radial-gradient(ellipse at 30% 40%, ${brandData.colors?.primary || '#9B5DE5'}10 0%, transparent 50%)"
- Depth layer: Large faded brand text in background at 3% opacity

## USER REQUEST
${userPrompt}

## CRITICAL REQUIREMENTS
1. **GRACEFUL ENDING IS MANDATORY** - Video MUST end with CTA → URL → Final Hold sequence
2. **Content-driven length** - Use only as many scenes as needed for the content, don't pad
3. **Max individual scene: ${config.maxSceneDuration} frames** - NO scene longer
4. **Every scene MUST have motion** - ${isReactBitsOnly() ? 'Use ReactBits components (BlurText, RotatingText, CountingText)' : 'Use animated text (ReactBits, interpolate, spring - whatever looks best)'}
5. **ALL transitions are HARD CUTS** (instant, 1 frame)
6. **Motion-first approach** - Video must feel like After Effects motion graphics, NOT PowerPoint slides
7. **Text animations** - ${isReactBitsOnly() ? 'ALL text must use ReactBits components (BlurText, RotatingText, CountingText)' : 'Make text look polished with your choice of animation approach'}
8. **DO NOT exceed ${(config.maxDuration/30).toFixed(0)} seconds** - Shorter is better than longer
9. **HERO SCREENSHOT ONLY ONCE** - The mediaUrl with hero screenshot should appear in EXACTLY ONE scene (brand reveal). All other scenes must NOT have mediaUrl.
10. **NO BLACK BACKGROUNDS** - Every scene background MUST be a gradient, grid pattern, or blur pattern. NEVER use "#000000" or "black".
11. **CONTINUOUS MICRO-ANIMATIONS** - Every scene MUST have at least 2 continuousAnimations (e.g., breathingScale, floatY, glowPulse, gridDrift, particles)
12. **VISUAL VARIETY** - Each scene must have a different visual style (background pattern, color temperature, element positioning)

## ⚠️ DURATION VARIETY - THIS IS A HARD VALIDATION RULE
**NO TWO ADJACENT SCENES CAN HAVE THE SAME durationFrames VALUE - VALIDATION WILL FAIL**

❌ BAD (will FAIL validation - 3+ same durations in a row):
Scene 8: durationFrames: 90, Scene 9: durationFrames: 90, Scene 10: durationFrames: 90

✓ GOOD (will PASS validation - each scene different from neighbors):
Scene 8: durationFrames: 85, Scene 9: durationFrames: 105, Scene 10: durationFrames: 75, Scene 11: durationFrames: 95

**For feature scenes**: Use alternating pattern like 85, 105, 75, 95, 110, 80 (NEVER repeat adjacent)
**General rule**: short(60-80) → medium(85-100) → long(105-120) → vary, but NEVER same as previous scene

## OUTPUT FORMAT - Return ONLY this JSON:

\`\`\`json
{
    "brandName": "${brandData.name}",
    "totalFrames": ${config.targetDuration},
    "totalDuration": ${(config.targetDuration/30).toFixed(2)},
    "fps": 30,
    "logoUrl": "${brandData.logo || ""}",
    "heroScreenshotUrl": "${brandData.screenshots?.hero || ""}",
    "frames": [
        {
            "frameStart": 0,
            "frameEnd": 3,
            "durationFrames": 3,
            "durationSeconds": 0.1,
            "sceneName": "Black Intro",
            "sceneType": "hook",
            "background": "#0a0a0a",
            "backgroundPattern": "subtleGrid",
            "textContent": "",
            "textStyle": { "fontSize": 0, "fontWeight": 400, "color": "#FFFFFF", "position": "center" },
            "animations": [],
            "continuousAnimations": ["ambientParticles", "backgroundGrid"]
        },
        {
            "frameStart": 3,
            "frameEnd": 90,
            "durationFrames": 87,
            "durationSeconds": 2.9,
            "sceneName": "Brand Reveal",
            "sceneType": "intro",
            "background": "radial-gradient(ellipse at 50% 50%, ${brandData.colors?.primary || '#9B5DE5'}20 0%, #0a0a0a 70%)",
            "textContent": "${brandData.name}",
            "subText": "${brandData.tagline || ""}",
            "logoUrl": "${brandData.logo || ""}",
            "mediaUrl": "${brandData.screenshots?.hero || ""}",
            "textStyle": { "fontSize": 140, "fontWeight": 900, "color": "#FFFFFF", "position": "center" },
            "animations": ["BlurText"],
            "continuousAnimations": ["glowPulse", "particles", "breathingScale"]
        },
        {
            "frameStart": 90,
            "frameEnd": 180,
            "durationFrames": 90,
            "durationSeconds": 3.0,
            "sceneName": "Feature Showcase",
            "sceneType": "feature",
            "background": "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%)",
            "backgroundPattern": "subtleGrid",
            "textContent": "Feature headline",
            "subText": "Feature description",
            "textStyle": { "fontSize": 60, "fontWeight": 800, "color": "#FFFFFF", "position": "center" },
            "animations": ["BlurText", "BlurText"],
            "continuousAnimations": ["gridDrift", "floatingParticles", "glowPulse"]
        }
    ]
}
\`\`\`

Generate ALL ${config.minScenes}-${config.maxScenes} scenes. The frames array must total to ${config.minDuration}-${config.maxDuration} frames.
Return ONLY the JSON, nothing else.`;

    console.log("   Calling Claude API for detailed script generation...");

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

    // Validate and fix script
    script.frames = script.frames.map((frame, i) => {
        // Ensure no scene is longer than the tier's max
        if (frame.durationFrames > config.maxSceneDuration) {
            console.warn(`   ⚠️ Scene ${i + 1} "${frame.sceneName}" too long (${frame.durationFrames}), capping at ${config.maxSceneDuration}`);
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

    // Validate against dynamic config (not hardcoded TARGET_SPECS)
    console.log(`\n   Script validation (${config.tier} tier):`);
    console.log(`   - Total frames: ${script.totalFrames} (target: ${config.minDuration}-${config.maxDuration})`);
    console.log(`   - Scene count: ${script.frames.length} (target: ${config.minScenes}-${config.maxScenes})`);

    if (script.totalFrames < config.minDuration) {
        console.warn(`   ⚠️ Script too short! ${script.totalFrames} frames < ${config.minDuration} minimum`);
        console.warn(`   The video will be ${(script.totalFrames/30).toFixed(1)}s instead of target ~${(config.targetDuration/30).toFixed(1)}s`);
    }

    if (script.totalFrames > config.maxDuration) {
        console.warn(`   ⚠️ Script too long! ${script.totalFrames} frames > ${config.maxDuration} maximum`);
    }

    if (script.frames.length < config.minScenes) {
        console.warn(`   ⚠️ Not enough scenes! ${script.frames.length} < ${config.minScenes} minimum`);
    }

    console.log(`\n✅ Script generated (${config.tier} tier):`);
    console.log(`   Scenes: ${script.frames.length}`);
    console.log(`   Total frames: ${script.totalFrames}`);
    console.log(`   Duration: ${script.totalDuration.toFixed(1)}s\n`);

    return script;
}

// ============================================
// STEP 3: GENERATE VIDEO CODE
// Phase 1: Claude generates initial code with systemPrompt
// Phase 2: Gemini refines for visual appeal
// ============================================
export async function generateVideoCode(
    brandData: BrandData,
    script: VideoScript,
    durationConfig?: DurationConfig,
    projectName?: string  // Unique project name for this generation
): Promise<string> {
    // Use provided config or calculate from brand data
    const config = durationConfig || calculateVideoDuration(brandData);

    // Get frame-by-frame spec for detailed visual guidance
    const frameSpec = getFrameByFrameSpec();

    console.log(`\n${"=".repeat(60)}`);
    console.log(`🎬 STEP 3: GENERATING VIDEO CODE (${config.tier} tier)`);
    console.log(`   Phase 1: Claude SDK generates initial code`);
    console.log(`   Phase 2: Gemini refines for visual appeal`);
    console.log(`${"=".repeat(60)}\n`);

    // Use unique project name if provided, otherwise derive from brand name
    const componentName = projectName || brandData.name.replace(/[^a-zA-Z0-9]/g, "");

    const maxAttempts = 3;
    let attempt = 0;
    let code = "";
    let validation: VideoCodeValidation = { valid: false, issues: [], totalFrames: 0, sceneCount: 0, longestScene: 0 };

    while (attempt < maxAttempts) {
        attempt++;
        console.log(`   Attempt ${attempt}/${maxAttempts}...`);

        const previousIssues = attempt > 1 ? `\n\n## PREVIOUS ATTEMPT FAILED - FIX THESE ISSUES:\n${validation.issues.join("\n")}\n` : "";

        // ============================================
        // PHASE 1: CLAUDE GENERATES INITIAL CODE
        // ============================================
        const claudeCodePrompt = `Generate a COMPLETE Remotion video component. Return ONLY code, no explanations.
${previousIssues}
## VIDEO TIER: ${config.tier}
## CRITICAL: VIDEO MUST BE ${script.totalFrames} FRAMES (${(script.totalFrames/30).toFixed(1)} seconds)

The generated code MUST have:
- Total duration: ${script.totalFrames} frames (check your Sequence components add up!)
- Scene count: ${script.frames.length} scenes
- NO scene longer than ${config.maxSceneDuration} frames

## CRITICAL: DURATION VARIETY (DO NOT SKIP)
- **NO TWO ADJACENT SCENES can have the same durationInFrames**
- Max 2 scenes in a row with same duration (e.g., 90, 90, 85 is OK but 90, 90, 90 is NOT)
- Feature scenes MUST alternate: e.g., 85, 100, 75, 95, 110, 80 (NOT 90, 90, 90, 90)
- Use this variety pattern: short(60-80), medium(85-100), long(105-120), medium, short...
- Good video rhythm needs unpredictable pacing - it feels dynamic, not robotic

## FRAME-BY-FRAME SPEC (FOLLOW EXACTLY)
${frameSpec.slice(0, 12000)}

## BRAND DATA
- Name: ${brandData.name}
- Component Name: ${componentName}
- Primary Color: ${brandData.colors?.primary || "#9B5DE5"}
- URL: ${brandData.url}
- Hero Screenshot: ${brandData.screenshots?.hero || ""}
- Full Page Screenshot: ${brandData.screenshots?.fullPage || ""}
- Logo: ${brandData.logo || ""}
- Features: ${brandData.features?.map(f => f.title).join(", ") || ""}

## SCRIPT - IMPLEMENT ALL ${script.frames.length} SCENES:
${JSON.stringify(script.frames, null, 2)}

## REQUIREMENTS
1. Implement EVERY scene from the script - ${script.frames.length} total scenes
2. Each scene: <Sequence from={frameStart} durationInFrames={VARIED_DURATION}>
3. TOTAL of all Sequences must equal ${script.totalFrames} frames
4. **OVERRIDE SCRIPT DURATIONS**: If the script has consecutive scenes with same durationFrames, YOU MUST vary them!
   - The script durations are SUGGESTIONS, not requirements
   - Validation FAILS if 3+ adjacent scenes have identical durationInFrames
   - Add/subtract 10-25 frames from each scene to create variety while keeping the total correct
4. EVERY scene has continuous motion:
   - Grid background drift: transform: translate(frame * 0.2, frame * 0.2)
   - ReactBits text animations (BlurText, RotatingText, CountingText)
   - Spring animations for UI elements entering
   - NO breathing scale or zoom pulsing - it looks cheap
5. NO static frames - always moving
6. Font: Outfit (or Inter fallback), sizes from spec (100-150px hero, 60-80px headlines)
7. ALL transitions are HARD CUTS (no fades)
8. Each scene component must be UNIQUE - don't reuse the same component
9. ${isReactBitsOnly() ? 'Import and use ReactBits components: BlurText, RotatingText, CountingText' : 'Use animated text (ReactBits, interpolate, spring - your choice)'}
10. USE BRAND ASSETS: Include logo in intro, hero screenshot in product/feature scenes

## IMPORTS:
\`\`\`tsx
${getReactBitsImport()}
import { Img } from 'remotion';
\`\`\`

## BRAND ASSETS - YOU MUST USE THESE:
${brandData.logo ? `- Logo: Use <Img src="${brandData.logo}" /> in intro/brand reveal scenes` : ""}
${brandData.screenshots?.hero ? `- Hero Screenshot: Use <Img src="${brandData.screenshots.hero}" /> inside BrowserMockup/PhoneMockup for product showcases` : ""}

**CRITICAL: Every feature/product scene MUST show the actual product screenshot, not placeholder UI.**

## VISUAL INTENT FRAMEWORK (CRITICAL - NO SLIDESHOWS)

There are NO plain text scenes. Every scene needs intentional visual design.
**0% plain text on plain background** - This is slideshow territory. NEVER acceptable.

### Visual Density Levels (must follow):
- **HIGH VISUAL (35% of scenes)**: Device mockups, UI screens, icon grids
- **MEDIUM VISUAL (40% of scenes)**: Animated shapes, visual metaphors, depth elements
- **KINETIC TEXT (25% of scenes)**: Text as art with layering, frames, effects

### Every Scene Must Score 3+ on Visual Intent:
□ Animated background (grid/gradient) = 1 point
□ Supporting visual RELATING to message = 1 point
□ Polished text animation = 1 point
□ Depth layer (blurred shapes, faded text) = 1 point
□ Accents (corner badge, glow, particles) = 1 point

**Score 2 or below = SLIDESHOW = UNACCEPTABLE**

### Scene Type → Required Visual (MUST INCLUDE):
| Scene Type | Visual Element (cannot skip) |
|------------|------------------------------|
| Feature ("AI-Powered", etc.) | Browser/dashboard mockup showing the feature |
| Product reveal | Phone mockup with UI inside |
| Benefit/Value prop | Icon grid (2x3 or 3x3) |
| Audience ("For Coaches") | Visual metaphor: growth chart, tools, progress |
| Social proof | Avatar grid, counter animation, ratings |
| Hook/Impact | Framed text container + depth elements |
| CTA | Button mockup + arrow/pathway visual |

### Kinetic Text Scenes (still need design - NOT plain):
Even text-focused scenes MUST have:
- Gradient border/container around text
- Background depth (large faded shapes or text at 0.03 opacity)
- Animated accent (underline, glow pulse, or highlight)
- NEVER just centered text on plain gradient

## INLINE VISUAL PATTERNS (Create these in scene code):

**Phone Mockup:**
\`\`\`tsx
<div style={{ width: 280, height: 560, borderRadius: 40, background: '#1a1a1a', border: '4px solid #333', padding: 12, boxShadow: \`0 20px 60px \${BRAND.primary}40\` }}>
  <div style={{ width: 60, height: 6, background: '#333', borderRadius: 3, margin: '0 auto 12px' }} />
  <div style={{ background: '#0d0d0d', borderRadius: 28, height: 'calc(100% - 18px)', padding: 16 }}>
    {/* App UI content */}
  </div>
</div>
\`\`\`

**Browser Window:**
\`\`\`tsx
<div style={{ width: 800, height: 500, borderRadius: 12, background: '#1a1a1a', border: '1px solid #333', overflow: 'hidden' }}>
  <div style={{ height: 36, background: '#0d0d0d', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8 }}>
    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
    <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41' }} />
  </div>
  <div style={{ padding: 20 }}>{/* Dashboard content */}</div>
</div>
\`\`\`

**Icon Grid:**
\`\`\`tsx
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
  {['📊', '💰', '🚀', '⚡', '🎯', '✨'].map((icon, i) => (
    <div key={i} style={{ width: 80, height: 80, borderRadius: 16, background: \`\${BRAND.primary}15\`, border: \`1px solid \${BRAND.primary}30\`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36 }}>{icon}</div>
  ))}
</div>
\`\`\`

**Kinetic Text Frame (for text-focused scenes):**
\`\`\`tsx
<div style={{ padding: '32px 64px', borderRadius: 20, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: \`0 0 60px \${BRAND.primary}20\` }}>
  <BlurText text="Your headline" frame={frame} ... />
</div>
\`\`\`

## TEXT ANIMATION (ReactBits):
- Hook scenes: BlurText (chars) or BlurText for impact
- Feature scenes: BlurText title + BlurText description
- CTA scenes: BlurText with glow
- Background decoration: BlurText at low opacity (0.02-0.04)
- Corner element: BlurText badge in bottom-right (runs entire video)

## BACKGROUND REQUIREMENTS (Layer 1):
1. Grid + Gradient: Moving grid overlay on gradient background
2. OR Pure Gradient: Radial/linear gradient from black to brand color
3. NEVER solid color backgrounds
4. ALWAYS: Large faded element for depth (shapes or BlurText at 0.03 opacity)

## OUTPUT STRUCTURE (FOLLOW THESE SCENE PATTERNS):

\`\`\`tsx
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig, Img, staticFile } from "remotion";
${getReactBitsImport()}

const BRAND = {
    name: "${brandData.name}",
    primary: "${brandData.colors?.primary || '#9B5DE5'}",
    url: "${brandData.url}"
};

// Grid + Gradient Background component
const GridBackground: React.FC<{frame: number}> = ({ frame }) => (
    <AbsoluteFill>
        <div style={{ position: 'absolute', inset: 0, background: \`linear-gradient(180deg, #000 0%, \${BRAND.primary}15 100%)\` }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '60px 60px', transform: \`translate(\${frame * 0.2}px, \${frame * 0.2}px)\` }} />
    </AbsoluteFill>
);

// Corner rotating text badge
const CornerBadge: React.FC<{frame: number}> = ({ frame }) => (
    <div style={{ position: 'absolute', bottom: -80, right: -80, width: 200, height: 200, opacity: 0.4 }}>
        <BlurText texts={[BRAND.name, "★", "PREMIUM", "★"]} frame={frame} rotationInterval={1800} style={{ fontSize: 12, fontWeight: 800, letterSpacing: 4 }} />
    </div>
);

// Depth layer - large faded brand text
const DepthLayer: React.FC<{frame: number}> = ({ frame }) => (
    <div style={{ position: 'absolute', top: '20%', left: '-10%', fontSize: 400, fontWeight: 900, opacity: 0.03, color: BRAND.primary, transform: 'rotate(-15deg)' }}>
        <BlurText text={BRAND.name} frame={frame} amplitude={5} frequency={0.3} />
    </div>
);

// ============ HIGH VISUAL SCENE (35% of scenes) - Feature with Browser Mockup ============
const Scene_FeatureWithBrowser: React.FC = () => {
    const frame = useCurrentFrame();
    const browserScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 80px' }}>
                {/* LEFT: Browser mockup with dashboard UI */}
                <div style={{ flex: '0 0 55%', transform: \`scale(\${browserScale})\` }}>
                    <div style={{ width: '100%', borderRadius: 12, background: '#1a1a1a', border: '1px solid #333', overflow: 'hidden', boxShadow: \`0 20px 60px \${BRAND.primary}30\` }}>
                        <div style={{ height: 36, background: '#0d0d0d', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8 }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41' }} />
                        </div>
                        <div style={{ padding: 20, background: '#0d0d0d' }}>
                            {/* Fake dashboard content */}
                            <div style={{ display: 'flex', gap: 16 }}>
                                <div style={{ width: 200, height: 300, background: '#1a1a1a', borderRadius: 8, padding: 16 }}>
                                    <div style={{ width: '80%', height: 12, background: BRAND.primary, borderRadius: 4, marginBottom: 12 }} />
                                    <div style={{ width: '60%', height: 8, background: '#333', borderRadius: 4, marginBottom: 8 }} />
                                    <div style={{ width: '90%', height: 8, background: '#333', borderRadius: 4 }} />
                                </div>
                                <div style={{ flex: 1, background: '#1a1a1a', borderRadius: 8, padding: 16 }}>
                                    <div style={{ width: '100%', height: 150, background: \`linear-gradient(135deg, \${BRAND.primary}40, #1a1a1a)\`, borderRadius: 8 }} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* RIGHT: Text */}
                <div style={{ flex: '0 0 40%', textAlign: 'left' }}>
                    <BlurText text="Feature Name" frame={frame} mode="chars" animation="slideUp" style={{ fontSize: 60, fontWeight: 800, color: '#fff' }} />
                    <BlurText text="Brief description of what this feature does for the user." frame={frame - 20} typeSpeed={2} style={{ fontSize: 24, color: 'rgba(255,255,255,0.7)', marginTop: 20 }} />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

// ============ HIGH VISUAL SCENE - Product with Phone Mockup ============
const Scene_ProductWithPhone: React.FC = () => {
    const frame = useCurrentFrame();
    const phoneScale = spring({ frame, fps: 30, config: { stiffness: 80, damping: 12 } });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                {/* Phone mockup */}
                <div style={{ transform: \`scale(\${phoneScale})\`, marginBottom: 40 }}>
                    <div style={{ width: 280, height: 560, borderRadius: 40, background: '#1a1a1a', border: '4px solid #333', padding: 12, boxShadow: \`0 20px 60px \${BRAND.primary}40\` }}>
                        <div style={{ width: 60, height: 6, background: '#333', borderRadius: 3, margin: '0 auto 12px' }} />
                        <div style={{ background: '#0d0d0d', borderRadius: 28, height: 'calc(100% - 18px)', padding: 16, overflow: 'hidden' }}>
                            {/* Fake app UI */}
                            <div style={{ width: 50, height: 50, borderRadius: '50%', background: BRAND.primary, margin: '20px auto' }} />
                            <div style={{ width: '80%', height: 12, background: '#333', borderRadius: 4, margin: '16px auto' }} />
                            <div style={{ width: '60%', height: 8, background: '#222', borderRadius: 4, margin: '8px auto' }} />
                        </div>
                    </div>
                </div>
                {/* Text below */}
                <BlurText text="Product Name" frame={frame - 15} animateBy="words" style={{ fontSize: 48, fontWeight: 700, color: '#fff' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

// ============ HIGH VISUAL SCENE - Benefits with Icon Grid ============
const Scene_BenefitsWithIcons: React.FC = () => {
    const frame = useCurrentFrame();
    const icons = ['⚡', '🚀', '💰', '🎯', '✨', '📊'];
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                {/* Icon grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 40 }}>
                    {icons.map((icon, i) => {
                        const delay = i * 5;
                        const iconScale = spring({ frame: Math.max(0, frame - delay), fps: 30, config: { stiffness: 200, damping: 15 } });
                        return (
                            <div key={i} style={{ width: 80, height: 80, borderRadius: 16, background: \`\${BRAND.primary}15\`, border: \`1px solid \${BRAND.primary}30\`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, transform: \`scale(\${iconScale})\` }}>
                                {icon}
                            </div>
                        );
                    })}
                </div>
                {/* Text */}
                <BlurText text="Everything You Need" frame={frame - 30} mode="words" animation="slideUp" style={{ fontSize: 56, fontWeight: 800, color: '#fff' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

// ============ KINETIC TEXT SCENE (25% of scenes) - Framed, NOT plain ============
const Scene_KineticText: React.FC = () => {
    const frame = useCurrentFrame();
    const glowPulse = Math.sin(frame * 0.1) * 0.3 + 0.7;
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                {/* Framed text container - NOT plain text */}
                <div style={{ padding: '40px 80px', borderRadius: 24, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: \`0 0 \${60 * glowPulse}px \${BRAND.primary}30\` }}>
                    <BlurText text="Bold Statement Here" frame={frame} mode="chars" animation="slideUp" stagger={2} style={{ fontSize: 72, fontWeight: 800, color: '#fff' }} />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

// ============ MAIN COMPONENT ============
export const ${componentName}: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            {/* MIX scene types: 35% HIGH VISUAL (browser/phone/icons), 40% MEDIUM, 25% KINETIC TEXT */}
            <Sequence from={0} durationInFrames={60}><Scene_KineticText /></Sequence>
            <Sequence from={60} durationInFrames={90}><Scene_FeatureWithBrowser /></Sequence>
            <Sequence from={150} durationInFrames={75}><Scene_ProductWithPhone /></Sequence>
            <Sequence from={225} durationInFrames={80}><Scene_BenefitsWithIcons /></Sequence>
            {/* Continue with ${script.frames.length} total scenes, alternating visual types */}
        </AbsoluteFill>
    );
};

export const ${componentName.toUpperCase()}_DURATION = ${script.totalFrames};
export default ${componentName};
\`\`\`

Return ONLY the complete code. No explanations before or after.`;

        // ============================================
        // PHASE 1: CLAUDE GENERATES INITIAL CODE
        // ============================================
        console.log("   📝 Phase 1: Calling Claude SDK for initial code...");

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

        // Extract code from Claude's response
        let extractedCode = extractCode(claudeResponseText);

        if (!extractedCode) {
            console.error("❌ Claude did not return valid code!");
            console.error("Response preview:", claudeResponseText.slice(0, 500));
            if (attempt < maxAttempts) {
                console.log("   Retrying...");
                continue;
            }
            throw new Error("Claude response did not contain valid code after " + maxAttempts + " attempts.");
        }

        console.log(`   ✅ Claude generated ${extractedCode.length} chars of initial code`);

        // ============================================
        // PHASE 2: GEMINI REFINES SCENE-BY-SCENE
        // This prevents truncation by processing each scene individually
        // Structure (imports, Sequences, exports) is NEVER touched
        // ============================================
        try {
            extractedCode = await refineCodeSceneByScene(extractedCode, brandData, 3);
        } catch (geminiError: any) {
            console.log(`   ⚠️ Gemini refinement failed: ${geminiError.message}`);
            console.log("   Continuing with Claude's code...");
        }

        code = extractedCode;

        // Validate video structure against the dynamic config
        validation = validateVideoStructure(code, config);

        console.log(`   Generated: ${validation.totalFrames} frames, ${validation.sceneCount} scenes (${config.tier} tier)`);

        if (validation.valid) {
            console.log(`✅ Video code valid: ${code.length} characters`);
            console.log(`   Duration: ${validation.totalFrames} frames (${(validation.totalFrames/30).toFixed(1)}s)`);
            console.log(`   Scenes: ${validation.sceneCount}`);
            return code;
        }

        console.log(`⚠️ Validation failed (attempt ${attempt}):`);
        validation.issues.forEach(issue => console.log(`   - ${issue}`));

        if (attempt >= maxAttempts) {
            // Check if we have at least SOME valid structure
            if (validation.sceneCount > 0 && validation.totalFrames > 0) {
                console.log(`⚠️ Max attempts reached. Code has ${validation.sceneCount} scenes, ${validation.totalFrames} frames - using with warnings.`);
                return code;
            } else {
                // Code is truly broken - no Sequences found
                throw new Error(`Video code generation failed after ${maxAttempts} attempts. No valid Sequence components found. This may be due to code truncation.`);
            }
        }
    }

    return code;
}

// ============================================
// STEP 3.5: CLAUDE CODE REVIEW & REFINEMENT
// ============================================
/**
 * Claude reviews the Gemini-generated code and ensures it follows:
 * - Frame-by-frame guidelines from the script
 * - ReactBits component usage standards
 * - Motion graphics quality standards
 * - Proper timing and transitions
 */
export async function reviewAndRefineWithClaude(
    code: string,
    script: VideoScript,
    brandData: BrandData,
    durationConfig: DurationConfig
): Promise<string> {
    console.log(`\n${"=".repeat(60)}`);
    console.log(`🔍 STEP 3.5: CLAUDE CODE REVIEW & REFINEMENT`);
    console.log(`${"=".repeat(60)}\n`);

    const frameSpec = getFrameByFrameSpec();

    const reviewPrompt = `You are a senior Remotion video developer reviewing and refining code generated by another AI.

## YOUR ROLE
Review the Gemini-generated video code and refine it to EXACTLY match the frame-by-frame script.
Ensure it follows motion graphics standards and best practices for polished text animations.

## FRAME-BY-FRAME SCRIPT (MUST FOLLOW EXACTLY)
${JSON.stringify(script.frames, null, 2)}

## MOTION GRAPHICS SPEC (REFERENCE)
${frameSpec.slice(0, 8000)}

## VIDEO REQUIREMENTS
- Total Duration: ${script.totalFrames} frames (${script.totalDuration.toFixed(1)}s)
- Scene Count: ${script.frames.length} scenes
- Max Scene Duration: ${durationConfig.maxSceneDuration} frames
- Brand: ${brandData.name}
- Primary Color: ${brandData.colors?.primary || "#9B5DE5"}

## CURRENT CODE TO REVIEW
\`\`\`tsx
${code}
\`\`\`

## REVIEW CHECKLIST
1. **Frame Accuracy**: Does each Sequence match the script's frameStart and durationFrames?
2. **Text Content**: Does each scene display the correct textContent from the script?
3. **ReactBits Usage**: Is every text using ReactBits components?
4. **Background**: Grid+gradient OR pure gradient - no solid colors
5. **Corner Badge**: BlurText badge present throughout the video
6. **No Breathing Scale**: NO zoom in/out pulsing animations
7. **Brand Colors**: Primary color used correctly throughout

## VISUAL INTENT AUDIT (CRITICAL - NO SLIDESHOWS)

**Score each scene on Visual Intent. Every scene MUST score 3+:**
□ Animated background (grid/gradient) = 1 point
□ Supporting visual RELATING to message = 1 point
□ Polished text animation = 1 point
□ Depth layer (blurred shapes, faded text) = 1 point
□ Accents (corner badge, glow, particles) = 1 point

**If ANY scene scores below 3, you MUST fix it:**

### Scene Type → Required Visual (add if missing):
| Scene Type | Visual to Add |
|------------|---------------|
| Feature | Browser/dashboard mockup with fake UI |
| Product | Phone mockup with app UI inside |
| Benefit | Icon grid (2x3 or 3x3 with relevant icons) |
| Audience ("For X") | Visual metaphor (growth chart, tools, progress) |
| Hook/CTA | Framed text container with border + glow |

### Kinetic Text Scenes (text-focused but NOT plain):
Must have:
- Gradient border/container around text
- Background depth element (large faded shapes or text at 0.03 opacity)
- Some visual accent (glow, underline animation)

**REJECT/FIX any scene that is plain text on gradient. Add visual layers.**

### Visual Density Target:
- 35% of scenes: HIGH visual (mockups, icons, UI)
- 40% of scenes: MEDIUM visual (shapes, metaphors, depth)
- 25% of scenes: Kinetic text (framed, layered, NOT plain)

## YOUR TASK
1. Review the code against the checklist
2. **Score each scene on Visual Intent** - if below 3, ADD missing elements
3. Fix ANY scene that is plain text on gradient (add mockup, icons, or frame)
4. Return the COMPLETE refined code with visual enhancements

Return ONLY the code, no explanations.

\`\`\`tsx
// Complete refined Remotion component code
\`\`\``;

    console.log("   Claude reviewing and refining code...");

    const response = await claude.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 65536,
        messages: [
            {
                role: "user",
                content: reviewPrompt
            }
        ]
    });

    const responseText = response.content[0].type === "text" ? response.content[0].text : "";
    if (!responseText) {
        console.warn("   ⚠️ No response from Claude, keeping original code");
        return code;
    }

    // Extract code from response
    const refinedCode = extractCode(responseText);

    if (!refinedCode) {
        console.warn("   ⚠️ Could not extract code from Claude response, keeping original");
        return code;
    }

    // Validate the refined code
    const validation = validateVideoStructure(refinedCode, durationConfig);

    console.log(`   Claude refinement complete:`);
    console.log(`   - Total frames: ${validation.totalFrames}`);
    console.log(`   - Scene count: ${validation.sceneCount}`);
    console.log(`   - Valid: ${validation.valid}`);

    if (!validation.valid) {
        console.log(`   ⚠️ Validation issues after Claude review:`);
        validation.issues.forEach(issue => console.log(`      - ${issue}`));
    }

    console.log(`\n✅ Code refined by Claude: ${refinedCode.length} characters\n`);

    return refinedCode;
}

// ============================================
// UNIQUE PROJECT NAME GENERATOR
// ============================================
/**
 * Generate a unique project/component name for new video generations.
 * Format: BrandName_YYYYMMDD_HHMMSS (e.g., Superlinks_20240215_143052)
 *
 * @param brandName - The brand name from scraped data
 * @param existingProjectName - If provided, use this instead (for edits)
 * @returns Unique component name safe for file system and JS
 */
export function generateUniqueProjectName(brandName: string, existingProjectName?: string): string {
    if (existingProjectName) {
        // For edits, keep the existing name
        return existingProjectName;
    }

    // Extract just the brand name (first word, or domain-style name)
    // "Instantly.ai - Sales Engagement" → "Instantly"
    // "My Brand Name" → "MyBrand"
    let shortName = brandName
        .split(/[-–—|:]/)[0]  // Take first part before separators
        .trim()
        .split(/\s+/)          // Split by whitespace
        .slice(0, 2)           // Take first 2 words max
        .join("")              // Join without spaces
        .replace(/[^a-zA-Z0-9]/g, "");  // Clean non-alphanumeric

    // Limit to 15 chars for readability
    if (shortName.length > 15) {
        shortName = shortName.slice(0, 15);
    }

    // Generate 5-character nano ID (alphanumeric)
    const chars = "abcdefghijklmnopqrstuvwxyz0123456789";
    let nanoId = "";
    for (let i = 0; i < 5; i++) {
        nanoId += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    return `${shortName}-${nanoId}`;
}

// ============================================
// STEP 4: SAVE VIDEO
// ============================================
export async function saveVideo(
    brandData: BrandData,
    code: string,
    script: VideoScript,
    projectName?: string  // Optional: use specific project name (for unique naming)
): Promise<string> {
    console.log(`\n${"=".repeat(60)}`);
    console.log(`💾 STEP 4: SAVING VIDEO`);
    console.log(`${"=".repeat(60)}\n`);

    // Use provided project name or generate from brand name (legacy behavior)
    const componentName = projectName || brandData.name.replace(/[^a-zA-Z0-9]/g, "");
    const dirPath = path.join(process.cwd(), "src", componentName);
    const filePath = path.join(dirPath, "index.tsx");

    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }

    // Final validation - don't save if it's not code
    if (!isValidCode(code)) {
        throw new Error("Attempted to save non-code content to file. Aborting.");
    }

    fs.writeFileSync(filePath, code, "utf-8");
    console.log(`   Project: ${componentName}`);
    console.log(`   Video saved: ${filePath}`);

    // Save script for reference
    const scriptPath = path.join(dirPath, "script.json");
    fs.writeFileSync(scriptPath, JSON.stringify(script, null, 2), "utf-8");
    console.log(`   Script saved: ${scriptPath}`);

    // Save brand data
    const brandPath = path.join(dirPath, "brand.json");
    fs.writeFileSync(brandPath, JSON.stringify(brandData, null, 2), "utf-8");
    console.log(`   Brand data saved: ${brandPath}\n`);

    return filePath;
}

// ============================================
// STEP 4.5: REGISTER IN ROOT.TSX
// ============================================
/**
 * Automatically registers a new video component in Root.tsx
 * This adds the import and Composition entry so it appears in Remotion Studio
 */
export function registerInRoot(
    projectName: string,
    durationInFrames: number = 900,
    fps: number = 30
): boolean {
    console.log(`\n${"=".repeat(60)}`);
    console.log(`📝 REGISTERING IN ROOT.TSX`);
    console.log(`${"=".repeat(60)}\n`);

    const rootPath = path.join(process.cwd(), "src", "Root.tsx");

    if (!fs.existsSync(rootPath)) {
        console.log(`   ❌ Root.tsx not found at ${rootPath}`);
        return false;
    }

    let rootContent = fs.readFileSync(rootPath, "utf-8");

    // Check if already registered
    if (rootContent.includes(`from "./${projectName}"`)) {
        console.log(`   ⚠️ ${projectName} already registered in Root.tsx`);
        return true;
    }

    // Duration constant name (uppercase with underscores)
    const durationConstName = `${projectName.toUpperCase().replace(/[^A-Z0-9]/g, "_")}_DURATION`;

    // 1. Add import statement - use default import for component, named for duration
    const importStatement = `import ${projectName}, { ${durationConstName} } from "./${projectName}";\n`;

    // Find where to insert - after the CodeBuddy import (or last import before loadFont)
    const codeBuddyImport = rootContent.indexOf('import { CodeBuddy');
    const loadFontImport = rootContent.indexOf('import { loadFont');

    let insertPoint: number;
    if (codeBuddyImport !== -1) {
        insertPoint = rootContent.indexOf("\n", codeBuddyImport) + 1;
    } else if (loadFontImport !== -1) {
        insertPoint = loadFontImport;
    } else {
        // Fallback: insert before "export const RemotionRoot"
        insertPoint = rootContent.indexOf("export const RemotionRoot");
    }

    rootContent = rootContent.slice(0, insertPoint) + importStatement + rootContent.slice(insertPoint);

    // 2. Add Composition entry before the closing </>
    const compositionEntry = `      <Composition
        id="${projectName}"
        component={${projectName}}
        durationInFrames={${durationConstName}}
        fps={30}
        width={1920}
        height={1080}
      />\n`;

    // Find the closing </> tag
    const closingTag = rootContent.lastIndexOf("</>");
    if (closingTag !== -1) {
        rootContent = rootContent.slice(0, closingTag) + compositionEntry + "    " + rootContent.slice(closingTag);
    }

    // Write updated Root.tsx
    fs.writeFileSync(rootPath, rootContent, "utf-8");
    console.log(`   ✅ Added ${projectName} to Root.tsx`);
    console.log(`   📁 Import: ${projectName}, ${durationConstName}`);
    console.log(`   🎬 Composition ID: ${projectName}\n`);

    return true;
}

// ============================================
// STEP 5: CAPTURE FRAMES
// ============================================
export async function captureFrames(
    componentName: string,
    totalFrames: number,
    remotionPort: number = 3000
): Promise<string[]> {
    console.log(`\n${"=".repeat(60)}`);
    console.log(`📸 STEP 5: CAPTURING FRAMES`);
    console.log(`   Component: ${componentName}`);
    console.log(`   Total frames: ${totalFrames}`);
    console.log(`   Interval: every 3 frames (0.1s)`);
    console.log(`${"=".repeat(60)}\n`);

    const framesDir = path.join(process.cwd(), "temp", "frames", componentName);
    if (fs.existsSync(framesDir)) {
        fs.rmSync(framesDir, { recursive: true });
    }
    fs.mkdirSync(framesDir, { recursive: true });

    // Check if Remotion is running
    console.log("   Checking if Remotion Studio is running...");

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
    const interval = 3; // Every 3 frames = 0.1 seconds at 30fps

    console.log("   Starting frame capture...\n");

    for (let frame = 0; frame < totalFrames; frame += interval) {
        // Remotion Studio URL format for specific frame
        const url = `http://localhost:${remotionPort}/${componentName}?frame=${frame}`;

        try {
            await page.goto(url, { waitUntil: "networkidle0", timeout: 10000 });
            await new Promise(resolve => setTimeout(resolve, 300)); // Wait for render

            const framePath = path.join(framesDir, `frame-${String(frame).padStart(5, "0")}.png`);
            await page.screenshot({ path: framePath });
            framePaths.push(framePath);

            if (frame % 30 === 0) {
                const percent = ((frame / totalFrames) * 100).toFixed(0);
                console.log(`   [${percent}%] Captured frame ${frame}/${totalFrames}`);
            }
        } catch (error: any) {
            console.warn(`   ⚠️ Failed to capture frame ${frame}: ${error.message}`);
        }
    }

    await browser.close();

    console.log(`\n✅ Captured ${framePaths.length} frames`);
    console.log(`   Saved to: ${framesDir}\n`);

    return framePaths;
}

// ============================================
// STEP 6: ANALYZE FRAMES
// ============================================
export async function analyzeFrames(
    framePaths: string[],
    script: VideoScript
): Promise<FrameAnalysis[]> {
    console.log(`\n${"=".repeat(60)}`);
    console.log(`🔍 STEP 6: ANALYZING FRAMES`);
    console.log(`   Frames to analyze: ${framePaths.length}`);
    console.log(`${"=".repeat(60)}\n`);

    const analyses: FrameAnalysis[] = [];

    // Analyze every 10th frame to save API calls (still thorough)
    const sampleIndices = framePaths
        .map((_, i) => i)
        .filter((i) => i % 10 === 0);

    console.log(`   Sampling ${sampleIndices.length} frames for analysis...\n`);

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
        process.stdout.write(`   [${percent}%] Analyzing frame ${frameNumber}...`);

        try {
            const analysisPrompt = `Analyze this video frame. Expected:
- Scene: ${scene.sceneName}
- Text: "${scene.textContent}"
- Background: ${scene.background}
- Should have motion (grid drift, text animations via ReactBits)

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

            console.log(matches ? " ✅" : " ⚠️");

        } catch (error: any) {
            console.log(` ❌ Error: ${error.message}`);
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

    console.log(`\n✅ Analysis complete:`);
    console.log(`   Matching: ${matchCount}/${analyses.length} (${matchPercent}%)`);
    console.log(`   Issues: ${analyses.length - matchCount}\n`);

    return analyses;
}

// ============================================
// STEP 7: REFINE VIDEO
// ============================================
export async function refineVideo(
    brandData: BrandData,
    script: VideoScript,
    currentCode: string,
    analysis: FrameAnalysis[],
    durationConfig?: DurationConfig
): Promise<string> {
    // Use provided config or fall back to STANDARD tier
    const config = durationConfig || DURATION_TIERS.STANDARD;

    console.log(`\n${"=".repeat(60)}`);
    console.log(`🔧 STEP 7: REFINING VIDEO (${config.tier} tier)`);
    console.log(`${"=".repeat(60)}\n`);

    // First check structural validation with the correct config
    const structureValidation = validateVideoStructure(currentCode, config);
    const structureIssues = structureValidation.issues;

    // Then check frame analysis issues
    const frameIssues = analysis.filter((a) => !a.matchesSpec);

    if (structureIssues.length === 0 && frameIssues.length === 0) {
        console.log("✅ No issues found, video matches spec!\n");
        return currentCode;
    }

    const frameIssuesList = frameIssues
        .map((a) => `Frame ${a.frameNumber} (${a.timestamp.toFixed(1)}s) - Scene "${a.sceneExpected}": ${a.issues.join(", ")}`)
        .join("\n");

    console.log(`   Structure issues: ${structureIssues.length}`);
    console.log(`   Frame issues: ${frameIssues.length}`);
    console.log("   Calling Claude for refinement...\n");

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
1. **TOTAL DURATION MUST BE ${config.minDuration}-${config.maxDuration} FRAMES** (${(config.minDuration/30).toFixed(0)}-${(config.maxDuration/30).toFixed(0)} seconds)
2. **ADD MORE SCENES** if scene count is too low
3. **SPLIT LONG SCENES** if any scene exceeds ${config.maxSceneDuration} frames
4. Ensure EVERY scene has motion via ReactBits components (BlurText, RotatingText, CountingText, etc.)
   - Grid background with drift: transform: translate(frame * 0.2, frame * 0.2)
   - NO breathing scale or zoom pulsing
5. All transitions must be HARD CUTS (no fades)
6. Return the COMPLETE modified code with ALL scenes

If video is too short, ADD these scene types:
- More feature demonstrations (30-50 frames each)
- Product UI mockups with cursor animation (60-90 frames each)
- Testimonial scenes (40-60 frames each)
- Statistics/counter animations (50-70 frames each)
- Additional CTA variations

\`\`\`tsx
// Complete fixed code here - must have ${config.minScenes}+ scenes totaling ${config.minDuration}+ frames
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
        console.warn("⚠️ Could not extract refined code, keeping original");
        return currentCode;
    }

    // Validate the refined code
    const refinedValidation = validateVideoStructure(refinedCode);
    console.log(`   Refined: ${refinedValidation.totalFrames} frames, ${refinedValidation.sceneCount} scenes`);

    if (refinedValidation.issues.length > 0) {
        console.log(`   Still has issues: ${refinedValidation.issues.join("; ")}`);
    }

    console.log(`✅ Video refined: ${refinedCode.length} characters\n`);
    return refinedCode;
}

// ============================================
// EDIT VIDEO PIPELINE (for editing existing videos)
// ============================================
export async function editVideoPipeline(
    compositionId: string,
    existingCode: string,
    editPrompt: string,
    filePath: string
): Promise<PipelineResult> {
    console.log("\n" + "█".repeat(60));
    console.log("█  EDIT VIDEO PIPELINE - FULL EXECUTION");
    console.log(`█  Composition: ${compositionId}`);
    console.log("█".repeat(60) + "\n");

    const result: PipelineResult = {
        success: false,
        iterations: 0,
    };

    try {
        const frameSpec = getFrameByFrameSpec();

        // Create brand data from composition name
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
        console.log(`\n${"=".repeat(60)}`);
        console.log(`📝 STEP 1: ANALYZING EXISTING VIDEO & PLANNING EDIT`);
        console.log(`${"=".repeat(60)}\n`);

        // Validate existing code structure first
        const existingValidation = validateVideoStructure(existingCode);
        console.log(`   Existing video:`);
        console.log(`   - Frames: ${existingValidation.totalFrames}`);
        console.log(`   - Scenes: ${existingValidation.sceneCount}`);
        console.log(`   - Valid: ${existingValidation.valid}`);

        // Generate edit with full context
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
5. ${isReactBitsOnly() ? 'Every scene must use ReactBits text components (BlurText, RotatingText, CountingText)' : 'Every scene should have polished text animations (ReactBits, interpolate, or spring)'}
   - Grid background with drift animation
   - NO breathing scale or zoom pulsing
6. Return the COMPLETE modified code

\`\`\`tsx
// Complete modified code with ${TARGET_SPECS.minScenes}+ scenes totaling ${TARGET_SPECS.minDuration}+ frames
\`\`\``;

        console.log("   Calling Claude API for edit...");

        let videoCode = "";
        let editAttempts = 0;
        const maxEditAttempts = 3;
        let validation: VideoCodeValidation = { valid: false, issues: [], totalFrames: 0, sceneCount: 0, longestScene: 0 };

        while (editAttempts < maxEditAttempts) {
            editAttempts++;
            console.log(`\n   Edit attempt ${editAttempts}/${maxEditAttempts}...`);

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

            // Extract code
            const extractedCode = extractCode(responseText);
            if (!extractedCode) {
                console.log("   ❌ No valid code in response");
                if (editAttempts >= maxEditAttempts) {
                    throw new Error("Could not extract valid code after " + maxEditAttempts + " attempts");
                }
                continue;
            }

            videoCode = extractedCode;

            // Validate structure
            validation = validateVideoStructure(videoCode);
            console.log(`   Generated: ${validation.totalFrames} frames, ${validation.sceneCount} scenes`);

            if (validation.valid) {
                console.log(`   ✅ Structure validation passed!`);
                break;
            }

            console.log(`   ⚠️ Structure validation failed:`);
            validation.issues.forEach(issue => console.log(`      - ${issue}`));
        }

        result.videoCode = videoCode;

        // ========== STEP 2: SAVE VIDEO ==========
        console.log(`\n${"=".repeat(60)}`);
        console.log(`💾 STEP 2: SAVING VIDEO`);
        console.log(`${"=".repeat(60)}\n`);

        // Final check before saving
        if (!isValidCode(videoCode)) {
            throw new Error("Attempted to save non-code content");
        }

        fs.writeFileSync(filePath, videoCode, "utf-8");
        console.log(`   Video saved: ${filePath}`);
        result.finalVideoPath = filePath;

        // Create a minimal script for frame analysis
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
            console.log(`\n${"=".repeat(60)}`);
            console.log(`🎵 STEP 2.5: GENERATING MUSIC WITH ELEVENLABS`);
            console.log(`${"=".repeat(60)}\n`);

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

                console.log(`   Scenes: ${musicScenes.length}`);
                console.log(`   Duration: ${Math.ceil(validation.totalFrames / 30)}s`);

                const musicPath = await generateMusicForVideo(
                    compositionId,
                    compositionId,
                    editPrompt,
                    musicScenes,
                    validation.totalFrames,
                    30
                );

                result.musicPath = musicPath;
                console.log(`\n✅ Music generated: ${musicPath}\n`);

            } catch (musicError: any) {
                console.warn(`\n⚠️ Music generation failed: ${musicError.message}`);
                console.warn(`   Continuing without music...\n`);
            }
        }

        // ========== STEP 3: FRAME CAPTURE & ANALYSIS LOOP ==========
        console.log("\n" + "─".repeat(60));
        console.log("STARTING FRAME CAPTURE & ANALYSIS");
        console.log("─".repeat(60) + "\n");

        let iteration = 0;
        const maxIterations = 3;
        let videoValid = validation.valid;

        while (iteration < maxIterations && !videoValid) {
            iteration++;
            result.iterations = iteration;
            console.log(`\n>>> ITERATION ${iteration}/${maxIterations} <<<\n`);

            try {
                // Capture frames
                const framePaths = await captureFrames(compositionId, validation.totalFrames);

                // Analyze frames
                const analysis = await analyzeFrames(framePaths, script);
                result.frameAnalysis = analysis;

                // Check results
                const matchCount = analysis.filter(a => a.matchesSpec).length;
                const matchPercent = (matchCount / analysis.length) * 100;

                // Re-check structure
                validation = validateVideoStructure(videoCode);

                if (validation.valid && matchPercent >= 85) {
                    console.log(`\n✅ Video valid! Structure OK + ${matchPercent.toFixed(0)}% frames match\n`);
                    videoValid = true;
                    break;
                }

                // Refine if needed
                if (iteration < maxIterations) {
                    console.log(`\n⚠️ Need refinement: Structure ${validation.valid ? 'OK' : 'FAIL'}, ${matchPercent.toFixed(0)}% frames match`);

                    videoCode = await refineVideo(brandData, script, videoCode, analysis);
                    result.videoCode = videoCode;

                    // Save refined code
                    fs.writeFileSync(filePath, videoCode, "utf-8");
                    result.finalVideoPath = filePath;

                    validation = validateVideoStructure(videoCode);
                }

            } catch (error: any) {
                if (error.message.includes("Remotion Studio not running")) {
                    console.log("\n⚠️ " + error.message);
                    console.log("   Video saved but frame analysis skipped.\n");
                    console.log("   Start Remotion with: bun run dev");
                    break;
                }
                throw error;
            }
        }

        result.success = true;

        // Final summary
        console.log("\n" + "█".repeat(60));
        console.log("█  EDIT PIPELINE COMPLETE");
        console.log("█".repeat(60));
        console.log(`   Composition: ${compositionId}`);
        console.log(`   Total frames: ${validation.totalFrames} (${(validation.totalFrames/30).toFixed(1)}s)`);
        console.log(`   Scenes: ${validation.sceneCount}`);
        console.log(`   Iterations: ${result.iterations}`);
        console.log(`   Structure valid: ${validation.valid}`);
        console.log(`   File: ${filePath}`);
        if (result.musicPath) {
            console.log(`   Music: ${result.musicPath}`);
        }
        console.log("█".repeat(60) + "\n");

        return result;

    } catch (error: any) {
        console.error("\n❌ EDIT PIPELINE FAILED:", error.message);
        result.error = error.message;
        return result;
    }
}

// ============================================
// VALIDATION HELPERS (for server/index.ts)
// ============================================
import { execSync } from "child_process";

export interface ValidationResult {
    valid: boolean;
    errors: Array<{ line: number; message: string }>;
    warnings: Array<{ line: number; message: string }>;
}

/**
 * Run TypeScript compiler on a file to catch runtime errors at build time
 * This catches errors like: undefined variables, wrong function signatures, missing imports
 */
export async function runTypeScriptValidation(filePath: string): Promise<{ errors: Array<{ line: number; message: string }>; warnings: Array<{ line: number; message: string }> }> {
    const errors: Array<{ line: number; message: string }> = [];
    const warnings: Array<{ line: number; message: string }> = [];

    try {
        const projectRoot = path.resolve(__dirname, "..");
        const relativePath = path.relative(projectRoot, filePath);

        // Run tsc on the specific file with skipLibCheck to avoid node_modules errors
        const result = execSync(
            `npx tsc --noEmit --skipLibCheck "${relativePath}" 2>&1`,
            {
                cwd: projectRoot,
                encoding: 'utf-8',
                timeout: 30000 // 30 second timeout
            }
        );

        // If we get here with output, check for errors
        if (result && result.trim()) {
            const lines = result.split('\n');
            for (const line of lines) {
                // Parse TypeScript error format: file.tsx(line,col): error TS####: message
                const match = line.match(/\((\d+),\d+\):\s*(error|warning)\s*TS\d+:\s*(.+)/);
                if (match) {
                    const lineNum = parseInt(match[1], 10);
                    const type = match[2];
                    const message = match[3];

                    // Focus on critical runtime errors
                    const isCritical =
                        message.includes("Cannot find name") ||
                        message.includes("is not defined") ||
                        message.includes("Expected") ||
                        message.includes("has no exported member") ||
                        message.includes("Property") && message.includes("does not exist");

                    if (type === 'error' && isCritical) {
                        errors.push({ line: lineNum, message });
                    } else if (type === 'warning' || !isCritical) {
                        warnings.push({ line: lineNum, message });
                    }
                }
            }
        }
    } catch (error: any) {
        // tsc exits with non-zero when there are errors, so we need to parse stdout/stderr
        const output = error.stdout || error.stderr || error.message || '';
        const lines = output.split('\n');

        for (const line of lines) {
            const match = line.match(/\((\d+),\d+\):\s*error\s*TS(\d+):\s*(.+)/);
            if (match) {
                const lineNum = parseInt(match[1], 10);
                const errorCode = match[2];
                const message = match[3];

                // Critical errors that will crash at runtime
                const criticalCodes = ['2304', '2552', '2554', '2339', '2345', '2322'];
                if (criticalCodes.includes(errorCode) ||
                    message.includes("Cannot find name") ||
                    message.includes("Expected")) {
                    errors.push({ line: lineNum, message: `TS${errorCode}: ${message}` });
                } else {
                    warnings.push({ line: lineNum, message: `TS${errorCode}: ${message}` });
                }
            }
        }
    }

    return { errors, warnings };
}

export async function validateCode(code: string, componentName: string, filePath?: string): Promise<ValidationResult> {
    const errors: Array<{ line: number; message: string }> = [];
    const warnings: Array<{ line: number; message: string }> = [];

    // Check if it's actual code
    if (!isValidCode(code)) {
        errors.push({ line: 1, message: "Response is not valid code (may be conversational text)" });
        return { valid: false, errors, warnings };
    }

    // Check for required imports
    if (!code.includes("import") || !code.includes("remotion")) {
        errors.push({ line: 1, message: "Missing Remotion imports" });
    }

    // Check for required exports - CRITICAL for Root.tsx imports
    const hasDefaultExport = code.includes(`export default ${componentName}`) ||
                             code.includes(`export default function ${componentName}`) ||
                             code.includes(`export { ${componentName} as default }`);

    if (!hasDefaultExport) {
        errors.push({ line: 1, message: `Missing default export: Must have 'export default ${componentName}'` });
    }

    // Check for duration constant export (required for Root.tsx)
    const durationConstName = componentName.toUpperCase().replace(/-/g, "_") + "_DURATION";
    const hasDurationExport = code.includes(`export const ${durationConstName}`) ||
                              code.includes(`export { ${durationConstName}`);

    if (!hasDurationExport) {
        errors.push({ line: 1, message: `Missing duration export: Must have 'export const ${durationConstName} = <number>'` });
    }

    // Check for common issues that cause runtime errors
    const lines = code.split("\n");
    lines.forEach((line, i) => {
        // Check for framer-motion usage (not compatible with Remotion)
        if (line.includes("motion.") || line.includes("<motion.")) {
            errors.push({ line: i + 1, message: "Using motion.* (framer-motion) - not compatible with Remotion. Use regular div with interpolate." });
        }
        // Check for animated.* (react-spring)
        if (line.includes("animated.") || line.includes("<animated.")) {
            errors.push({ line: i + 1, message: "Using animated.* (react-spring) - not compatible with Remotion. Use regular div with interpolate." });
        }
        // Check for Extrapolate (old Remotion API)
        if (line.includes("Extrapolate.")) {
            errors.push({ line: i + 1, message: "Using Extrapolate.CLAMP - use string 'clamp' instead" });
        }
        // Check for wrong interpolate syntax
        if (line.includes("interpolate([") && !line.includes("interpolate([frame]")) {
            warnings.push({ line: i + 1, message: "Possible wrong interpolate syntax - first arg should be a number, not array" });
        }
        // Check for spring without fps
        if (line.includes("spring({") && !line.includes("fps:") && !line.includes("fps :")) {
            errors.push({ line: i + 1, message: "spring() call missing fps parameter" });
        }
    });

    // If filePath is provided, run TypeScript validation
    if (filePath && fs.existsSync(filePath)) {
        console.log("🔍 Running TypeScript validation...");
        const tsResult = await runTypeScriptValidation(filePath);
        errors.push(...tsResult.errors);
        warnings.push(...tsResult.warnings);

        if (tsResult.errors.length > 0) {
            console.log(`❌ TypeScript found ${tsResult.errors.length} critical errors`);
            tsResult.errors.forEach(e => console.log(`   Line ${e.line}: ${e.message}`));
        } else {
            console.log("✅ TypeScript validation passed");
        }
    }

    return {
        valid: errors.length === 0,
        errors,
        warnings,
    };
}

export async function autoFixCode(
    code: string,
    validation: ValidationResult,
    componentName: string
): Promise<string> {
    if (validation.valid) return code;

    const issues = [
        ...validation.errors.map(e => `ERROR Line ${e.line}: ${e.message}`),
        ...validation.warnings.map(w => `WARNING Line ${w.line}: ${w.message}`),
    ].join("\n");

    // Generate the required constant names
    const durationConstName = componentName.toUpperCase().replace(/-/g, "_") + "_DURATION";

    const fixPrompt = `Fix these issues in the Remotion code. Return ONLY the complete fixed code, no explanations.

## ISSUES
${issues}

## CURRENT CODE
\`\`\`tsx
${code}
\`\`\`

## CRITICAL REQUIREMENTS (MUST FOLLOW EXACTLY)

### 1. EXPORTS (MANDATORY - Root.tsx will fail without these)
The file MUST have BOTH of these exports at the end:

\`\`\`tsx
// Duration constant - BEFORE the default export
export const ${durationConstName} = <totalFrames>;

// Main component - Default export
const ${componentName}: React.FC = () => {
    return (
        <AbsoluteFill>
            {/* ... scenes ... */}
        </AbsoluteFill>
    );
};

export default ${componentName};
\`\`\`

### 2. IMPORTS (MANDATORY)
\`\`\`tsx
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig, Img, staticFile } from "remotion";
\`\`\`

### 3. Fix all TypeScript errors
- No undefined variables
- No missing imports
- Proper types for all components

Return ONLY the complete fixed code in a tsx code block. No explanations.`;

    const response = await claude.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 16000,
        messages: [{ role: "user", content: fixPrompt }]
    });

    const responseText = response.content[0].type === "text" ? response.content[0].text : "";
    if (!responseText) {
        return code;
    }

    const fixedCode = extractCode(responseText);
    return fixedCode || code;
}

// ============================================
// MAIN PIPELINE
// ============================================
export async function runPipeline(
    input: { url?: string; brandName?: string; prompt: string },
    maxIterations: number = 3
): Promise<PipelineResult> {
    console.log("\n" + "█".repeat(60));
    console.log("█  VIDEO GENERATION PIPELINE - FULL EXECUTION");
    console.log("█".repeat(60) + "\n");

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
        // Each new generation gets a unique name (Brand_YYYYMMDD_HHMMSS)
        const projectName = generateUniqueProjectName(brandData.name);
        result.projectName = projectName;  // Store for composition registration
        console.log(`\n📁 Project: ${projectName}`);

        // ========== CALCULATE DYNAMIC DURATION ==========
        const durationConfig = calculateVideoDuration(brandData);

        // ========== STEP 1.5: IMPROVISE PROMPT ==========
        const improvisedPrompt = await synthesizePrompt(brandData, input.prompt);

        // ========== STEP 2: GENERATE SCRIPT ==========
        const script = await generateScript(brandData, improvisedPrompt, durationConfig);
        result.script = script;

        // ========== STEP 3: GENERATE VIDEO CODE (Gemini - UI/Design focused) ==========
        // Gemini is good at UI design, so it creates the first draft
        let videoCode = await generateVideoCode(brandData, script, durationConfig, projectName);
        result.videoCode = videoCode;

        // ========== STEP 3.5: CLAUDE CODE REVIEW & REFINEMENT ==========
        // Claude reviews and refines to ensure code follows frame guidelines
        videoCode = await reviewAndRefineWithClaude(videoCode, script, brandData, durationConfig);
        result.videoCode = videoCode;

        // ========== STEP 3.6: STRUCTURAL VALIDATION LOOP ==========
        const componentName = projectName; // Use unique project name
        let structureValidation = validateVideoStructure(videoCode, durationConfig);
        let structureAttempts = 0;
        const maxStructureAttempts = 3;

        console.log("\n" + "─".repeat(60));
        console.log(`VALIDATING VIDEO STRUCTURE (${durationConfig.tier} tier)`);
        console.log("─".repeat(60));
        console.log(`   Total frames: ${structureValidation.totalFrames} (target: ${durationConfig.minDuration}-${durationConfig.maxDuration})`);
        console.log(`   Scene count: ${structureValidation.sceneCount} (target: ${durationConfig.minScenes}-${durationConfig.maxScenes})`);
        console.log(`   Longest scene: ${structureValidation.longestScene} frames (max: ${durationConfig.maxSceneDuration})`);

        while (!structureValidation.valid && structureAttempts < maxStructureAttempts) {
            structureAttempts++;
            console.log(`\n⚠️ Structure validation failed (attempt ${structureAttempts}/${maxStructureAttempts}):`);
            structureValidation.issues.forEach(issue => console.log(`   - ${issue}`));

            // Refine to fix structure
            console.log("   Refining video structure...");
            videoCode = await refineVideo(brandData, script, videoCode, [], durationConfig);
            result.videoCode = videoCode;

            structureValidation = validateVideoStructure(videoCode, durationConfig);
            console.log(`   After refinement: ${structureValidation.totalFrames} frames, ${structureValidation.sceneCount} scenes`);
        }

        if (!structureValidation.valid) {
            console.log(`\n⚠️ Could not fix structure after ${maxStructureAttempts} attempts. Continuing with best effort.`);
        } else {
            console.log(`\n✅ Structure validation passed!`);
        }

        // ========== STEP 4: SAVE ==========
        let videoPath = await saveVideo(brandData, videoCode, script, projectName);
        result.finalVideoPath = videoPath;

        // ========== STEP 4.5: GENERATE MUSIC (if enabled) ==========
        if (PIPELINE_CONFIG.ENABLE_MUSIC_GENERATION) {
            console.log(`\n${"=".repeat(60)}`);
            console.log(`🎵 STEP 4.5: GENERATING MUSIC WITH ELEVENLABS`);
            console.log(`${"=".repeat(60)}\n`);

            try {
                // Parse script for music generation
                const musicScenes: VideoScene[] = script.frames.map((frame, index) => ({
                    index,
                    name: frame.sceneName,
                    description: frame.textContent,
                    startFrame: frame.frameStart,
                    durationInFrames: frame.durationFrames,
                    type: frame.sceneType,
                }));

                console.log(`   Scenes: ${musicScenes.length}`);
                console.log(`   Duration: ${Math.ceil(script.totalFrames / 30)}s`);

                const musicPath = await generateMusicForVideo(
                    componentName,
                    brandData.name,
                    brandData.rawContent || input.prompt,
                    musicScenes,
                    script.totalFrames,
                    30
                );

                result.musicPath = musicPath;
                console.log(`\n✅ Music generated: ${musicPath}\n`);

            } catch (musicError: any) {
                console.warn(`\n⚠️ Music generation failed: ${musicError.message}`);
                console.warn(`   Continuing without music...\n`);
            }
        }

        // ========== STEPS 5-7: CAPTURE, ANALYZE, REFINE LOOP ==========
        console.log("\n" + "─".repeat(60));
        console.log("STARTING FRAME ANALYSIS LOOP");
        console.log("─".repeat(60) + "\n");

        let iteration = 0;
        let allFramesMatch = false;

        while (iteration < maxIterations && !allFramesMatch) {
            iteration++;
            result.iterations = iteration;

            console.log(`\n>>> ITERATION ${iteration}/${maxIterations} <<<\n`);

            try {
                // Step 5: Capture frames
                const framePaths = await captureFrames(componentName, structureValidation.totalFrames);

                // Step 6: Analyze frames
                const analysis = await analyzeFrames(framePaths, script);
                result.frameAnalysis = analysis;

                // Check structural validation again
                structureValidation = validateVideoStructure(videoCode);

                // Check if all frames match
                const matchCount = analysis.filter((a) => a.matchesSpec).length;
                const matchPercent = (matchCount / analysis.length) * 100;

                // Both structure AND frames need to pass
                const structureOk = structureValidation.valid;
                const framesOk = matchPercent >= 90;

                if (structureOk && framesOk) {
                    console.log(`\n✅ Structure valid + ${matchPercent.toFixed(0)}% frames match - GOOD ENOUGH!\n`);
                    allFramesMatch = true;
                    break;
                }

                // Step 7: Refine if needed
                if (iteration < maxIterations) {
                    if (!structureOk) {
                        console.log(`\n⚠️ Structure issues: ${structureValidation.issues.join("; ")}`);
                    }
                    console.log(`\n⚠️ ${matchPercent.toFixed(0)}% frames match - refining...\n`);
                    videoCode = await refineVideo(brandData, script, videoCode, analysis, durationConfig);
                    result.videoCode = videoCode;

                    // Save refined code to same project folder
                    videoPath = await saveVideo(brandData, videoCode, script, projectName);
                    result.finalVideoPath = videoPath;
                }

            } catch (error: any) {
                if (error.message.includes("Remotion Studio not running")) {
                    console.log("\n⚠️ " + error.message);
                    console.log("   Skipping frame analysis. Video saved but not validated.\n");
                    break;
                }
                throw error;
            }
        }

        result.success = true;

        // Final summary
        console.log("\n" + "█".repeat(60));
        console.log("█  PIPELINE COMPLETE");
        console.log("█".repeat(60));
        console.log(`   Brand: ${brandData.name}`);
        console.log(`   Scenes: ${script.frames.length}`);
        console.log(`   Duration: ${script.totalDuration.toFixed(1)}s (${script.totalFrames} frames)`);
        console.log(`   Iterations: ${result.iterations}`);
        console.log(`   Video: ${videoPath}`);
        if (result.musicPath) {
            console.log(`   Music: ${result.musicPath}`);
        }
        if (result.frameAnalysis) {
            const matchCount = result.frameAnalysis.filter((a) => a.matchesSpec).length;
            console.log(`   Frame match: ${matchCount}/${result.frameAnalysis.length}`);
        }
        console.log("█".repeat(60) + "\n");

        return result;

    } catch (error: any) {
        console.error("\n❌ PIPELINE FAILED:", error.message);
        result.error = error.message;
        return result;
    }
}
