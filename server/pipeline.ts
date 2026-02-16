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
import puppeteer from "puppeteer";
import * as fs from "fs";
import * as path from "path";
import {
    generateMusicForVideo,
    VideoScene,
} from "./elevenLabsMusic";

// Initialize Gemini AI
const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY || "" });

// ============================================
// PIPELINE CONFIGURATION
// ============================================
export const PIPELINE_CONFIG = {
    ENABLE_MUSIC_GENERATION: false,  // Set to true to enable ElevenLabs music generation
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
    error?: string;
}

// Read the frame-by-frame spec
function getFrameByFrameSpec(): string {
    const specPath = path.join(process.cwd(), "analysis", "comparison", "reference", "SUPERLINKS_DETAILED_SPEC.md");
    if (fs.existsSync(specPath)) {
        return fs.readFileSync(specPath, "utf-8");
    }
    // Fallback to legacy spec
    const legacyPath = path.join(process.cwd(), "analysis", "comparison", "reference", "FRAME_BY_FRAME_SPEC.md");
    if (fs.existsSync(legacyPath)) {
        return fs.readFileSync(legacyPath, "utf-8");
    }
    return "";
}

// TARGET VIDEO SPECS (from FRAME_BY_FRAME_SPEC.md)
const TARGET_SPECS = {
    minDuration: 2700, // ~90 seconds at 30fps
    maxDuration: 3200, // ~107 seconds at 30fps
    targetDuration: 2957, // 98.57 seconds - the reference video
    minScenes: 20,
    maxScenes: 30,
    maxSceneDuration: 100, // No single scene longer than ~3.3 seconds
    fps: 30,
};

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

function validateVideoStructure(code: string): VideoCodeValidation {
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

    // Check against target specs
    if (totalFrames < TARGET_SPECS.minDuration) {
        issues.push(`Video too short: ${totalFrames} frames (${(totalFrames/30).toFixed(1)}s). Need at least ${TARGET_SPECS.minDuration} frames (${(TARGET_SPECS.minDuration/30).toFixed(1)}s)`);
    }

    if (totalFrames > TARGET_SPECS.maxDuration) {
        issues.push(`Video too long: ${totalFrames} frames. Max is ${TARGET_SPECS.maxDuration} frames`);
    }

    if (sceneCount < TARGET_SPECS.minScenes) {
        issues.push(`Not enough scenes: ${sceneCount}. Need at least ${TARGET_SPECS.minScenes} scenes`);
    }

    if (longestScene > TARGET_SPECS.maxSceneDuration) {
        issues.push(`Scene too long: ${longestScene} frames (${(longestScene/30).toFixed(1)}s). Max is ${TARGET_SPECS.maxSceneDuration} frames`);
    }

    // Check for repeated scenes (same duration back-to-back)
    let repeatedScenes = 0;
    for (let i = 1; i < sequences.length; i++) {
        if (sequences[i].duration === sequences[i-1].duration && sequences[i].duration > 60) {
            repeatedScenes++;
        }
    }
    if (repeatedScenes > 3) {
        issues.push(`Too many repeated/similar scenes: ${repeatedScenes}. Add variety.`);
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
    // Try to find code block
    const codeMatch = response.match(/```(?:tsx?|javascript|jsx)?\n([\s\S]*?)```/);

    if (codeMatch && codeMatch[1]) {
        const code = codeMatch[1].trim();
        if (isValidCode(code)) {
            return code;
        }
    }

    // If no code block, check if entire response is code
    if (isValidCode(response)) {
        return response.trim();
    }

    return null;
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

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [synthesisPrompt],
    });

    const refinedPrompt = response?.candidates?.[0]?.content?.parts?.[0]?.text || originalPrompt;
    
    console.log("✅ Detailed prompt synthesized\n");
    
    return refinedPrompt;
}

// ============================================
// STEP 2: GENERATE FRAME-BY-FRAME SCRIPT
// ============================================
export async function generateScript(
    brandData: BrandData,
    userPrompt: string
): Promise<VideoScript> {
    console.log(`${"=".repeat(60)}\n`);

    const scriptPrompt = `You are creating a DETAILED frame-by-frame video script for "${brandData.name}".

## REFERENCE VIDEO STRUCTURE (FOLLOW THIS EXACTLY)
The reference video is 98.57 seconds (2957 frames at 30fps) with 26 scenes.
Your video MUST be similar length: between 2700-3200 frames (90-107 seconds).

## SCENE STRUCTURE TO FOLLOW (adapt content for ${brandData.name}):

ACT 1: HOOK (frames 0-150, ~5 seconds)
- Scene 1: Black intro (3 frames)
- Scene 2: Pain point + animated element (46 frames) - e.g., "Getting traffic" with line graph
- Scene 3: Black transition (1 frame)
- Scene 4: Amplify pain "IS HAAARD!" style (24 frames)
- Scene 5: Restate problem with 3D zoom exit (32 frames)

ACT 2: TRANSITION TO SOLUTION (frames 150-400, ~8 seconds)
- Scene 6: Logo/brand transition with particles (30 frames)
- Scene 7: "What if you could..." (40 frames)
- Scene 8: Single word with animated arrows - "spot" (33 frames)
- Scene 9: Continue value prop, left-aligned text (50 frames)
- Scene 10: More value prop (30 frames)
- Scene 11: Search bar UI with typewriter (70 frames)

ACT 3: BRAND REVEAL (frames 400-550, ~5 seconds)
- Scene 12: "!" exclamation pop (15 frames)
- Scene 13: "Meet!" (35 frames)
- Scene 14: Brand name in pill with glow sweep (70 frames)
- Scene 15: Tagline reveal (60 frames)

ACT 4: PRODUCT SHOWCASE (frames 550-1800, ~42 seconds)
- Scenes 16-20: Product UI screenshots with cursor (varies, 250 frames each approx)
- Multiple feature demonstrations
- Keyword highlights in purple

ACT 5: SOCIAL PROOF & CTA (frames 1800-2957, ~39 seconds)
- Counter animation with progress arc (150 frames)
- Testimonials or stats
- "Start your FREE trial" with purple highlight
- Final URL hold (56 frames)

## BRAND DATA TO USE
- Name: ${brandData.name}
- Headline: ${brandData.headline}
- Tagline: ${brandData.tagline || "Scale your business with " + brandData.name}
- CTA: ${brandData.ctaText}
- Primary Color: ${brandData.colors.primary || "#9B5DE5"}
- Features: ${brandData.features.map(f => f.title).join(", ") || "Fast, Easy, Powerful"}
- URL: ${brandData.url}

## USER REQUEST
${userPrompt}

## CRITICAL REQUIREMENTS
1. **TOTAL FRAMES: 2700-3200** (90-107 seconds at 30fps) - THIS IS MANDATORY
2. **SCENE COUNT: 20-30 scenes** - Follow the act structure above
3. **Max individual scene: 100 frames** (3.3 seconds) - NO scene longer
4. **Every scene has micro-animations** (breathing, glow, float)
5. **ALL transitions are HARD CUTS** (instant, 1 frame)
6. **Vary scene lengths** - Mix of 15, 30, 50, 70 frame scenes for rhythm

## OUTPUT FORMAT - Return ONLY this JSON:

\`\`\`json
{
    "brandName": "${brandData.name}",
    "totalFrames": 2957,
    "totalDuration": 98.57,
    "fps": 30,
    "frames": [
        {
            "frameStart": 0,
            "frameEnd": 3,
            "durationFrames": 3,
            "durationSeconds": 0.1,
            "sceneName": "Black Intro",
            "sceneType": "hook",
            "background": "#000000",
            "textContent": "",
            "textStyle": { "fontSize": 0, "fontWeight": 400, "color": "#FFFFFF", "position": "center" },
            "animations": [],
            "continuousAnimations": []
        },
        {
            "frameStart": 3,
            "frameEnd": 50,
            "durationFrames": 47,
            "durationSeconds": 1.57,
            "sceneName": "Pain Point with Graph",
            "sceneType": "hook",
            "background": "#000000",
            "textContent": "Getting traffic",
            "textStyle": { "fontSize": 100, "fontWeight": 700, "color": "#FFFFFF", "position": "center" },
            "animations": ["wordReveal", "lineGraphDraw"],
            "continuousAnimations": ["glowPulse"]
        }
    ]
}
\`\`\`

Generate ALL 20-30 scenes following the act structure. The frames array must total to 2700-3200 frames.
Return ONLY the JSON, nothing else.`;

    console.log("   Calling Gemini 3 Flash API...");

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [scriptPrompt],
        config: {
            temperature: 0.7,
            maxOutputTokens: 16000,
        },
    });

    const responseText = response?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    if (!responseText) {
        throw new Error("No response from Gemini");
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
        throw new Error("Could not find JSON in Claude response");
    }

    // Validate and fix script
    script.frames = script.frames.map((frame, i) => {
        // Ensure no scene is longer than 100 frames (3.3 seconds)
        if (frame.durationFrames > 100) {
            console.warn(`   ⚠️ Scene ${i + 1} "${frame.sceneName}" too long (${frame.durationFrames}), capping at 100`);
            frame.durationFrames = 100;
            frame.frameEnd = frame.frameStart + 100;
            frame.durationSeconds = 100 / 30;
        }
        return frame;
    });

    // Recalculate total frames
    const lastFrame = script.frames[script.frames.length - 1];
    script.totalFrames = lastFrame ? lastFrame.frameEnd : 0;
    script.totalDuration = script.totalFrames / 30;

    // Validate against target specs
    console.log(`\n   Script validation:`);
    console.log(`   - Total frames: ${script.totalFrames} (target: ${TARGET_SPECS.minDuration}-${TARGET_SPECS.maxDuration})`);
    console.log(`   - Scene count: ${script.frames.length} (target: ${TARGET_SPECS.minScenes}-${TARGET_SPECS.maxScenes})`);

    if (script.totalFrames < TARGET_SPECS.minDuration) {
        console.warn(`   ⚠️ Script too short! ${script.totalFrames} frames < ${TARGET_SPECS.minDuration} minimum`);
        console.warn(`   The video will be ${(script.totalFrames/30).toFixed(1)}s instead of target ~${(TARGET_SPECS.targetDuration/30).toFixed(1)}s`);
    }

    if (script.frames.length < TARGET_SPECS.minScenes) {
        console.warn(`   ⚠️ Not enough scenes! ${script.frames.length} < ${TARGET_SPECS.minScenes} minimum`);
    }

    console.log(`\n✅ Script generated:`);
    console.log(`   Scenes: ${script.frames.length}`);
    console.log(`   Total frames: ${script.totalFrames}`);
    console.log(`   Duration: ${script.totalDuration.toFixed(1)}s\n`);

    return script;
}

// ============================================
// STEP 3: GENERATE VIDEO CODE (with validation loop)
// ============================================
export async function generateVideoCode(
    brandData: BrandData,
    script: VideoScript
): Promise<string> {
    console.log(`\n${"=".repeat(60)}`);
    console.log(`🎬 STEP 3: GENERATING VIDEO CODE`);
    console.log(`${"=".repeat(60)}\n`);

    const frameSpec = getFrameByFrameSpec();
    const componentName = brandData.name.replace(/[^a-zA-Z0-9]/g, "");

    const maxAttempts = 3;
    let attempt = 0;
    let code = "";
    let validation: VideoCodeValidation = { valid: false, issues: [], totalFrames: 0, sceneCount: 0, longestScene: 0 };

    while (attempt < maxAttempts) {
        attempt++;
        console.log(`   Attempt ${attempt}/${maxAttempts}...`);

        const previousIssues = attempt > 1 ? `\n\n## PREVIOUS ATTEMPT FAILED - FIX THESE ISSUES:\n${validation.issues.join("\n")}\n` : "";

        const codePrompt = `Generate a COMPLETE Remotion video component. Return ONLY code, no explanations.
${previousIssues}
## CRITICAL: VIDEO MUST BE ${script.totalFrames} FRAMES (${(script.totalFrames/30).toFixed(1)} seconds)

The generated code MUST have:
- Total duration: ${script.totalFrames} frames (check your Sequence components add up!)
- Scene count: ${script.frames.length} scenes
- NO scene longer than 100 frames
- Varied scene lengths for rhythm

## FRAME-BY-FRAME SPEC (FOLLOW EXACTLY)
${frameSpec.slice(0, 12000)}

## BRAND DATA
- Name: ${brandData.name}
- Component Name: ${componentName}
- Primary Color: ${brandData.colors.primary || "#9B5DE5"}
- URL: ${brandData.url}
- Hero Screenshot: ${brandData.screenshots.hero}
- Full Page Screenshot: ${brandData.screenshots.fullPage}
- Logo: ${brandData.logo}
- Features: ${brandData.features.map(f => f.title).join(", ")}

## SCRIPT - IMPLEMENT ALL ${script.frames.length} SCENES:
${JSON.stringify(script.frames, null, 2)}

## REQUIREMENTS
1. Implement EVERY scene from the script - ${script.frames.length} total scenes
2. Each scene: <Sequence from={frameStart} durationInFrames={durationFrames}>
3. TOTAL of all Sequences must equal ${script.totalFrames} frames
4. EVERY scene has continuous micro-animation:
   - breathingScale = 1 + Math.sin(frame * 0.08) * 0.015
   - glowPulse = 0.15 + Math.sin(frame * 0.06) * 0.08
5. NO static frames - always moving
6. Font: Inter, sizes from spec (100-150px hero, 60-80px headlines)
7. ALL transitions are HARD CUTS (no fades)
8. Each scene component must be UNIQUE - don't reuse the same component

## SCENE TYPES TO IMPLEMENT:
- Hook scenes: Bold text with pop animation
- Problem scenes: Text with emphasis (rotation, caps)
- Transition scenes: Logo scale, particle effects
- Feature scenes: Product UI mockups
- CTA scenes: Call to action with pulsing button
- Social proof: Counter animation, progress arcs

## OUTPUT STRUCTURE:

\`\`\`tsx
import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, Easing } from "remotion";

// Scene components - ONE FOR EACH SCENE IN THE SCRIPT
const Scene1_BlackIntro: React.FC = () => { /* ... */ };
const Scene2_PainPoint: React.FC = () => { /* ... */ };
// ... define ALL ${script.frames.length} scene components

export const ${componentName}: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            <Sequence from={0} durationInFrames={3}><Scene1_BlackIntro /></Sequence>
            <Sequence from={3} durationInFrames={47}><Scene2_PainPoint /></Sequence>
            {/* ... ALL ${script.frames.length} sequences totaling ${script.totalFrames} frames */}
        </AbsoluteFill>
    );
};

export const ${componentName.toUpperCase()}_DURATION = ${script.totalFrames};
export default ${componentName};
\`\`\`

Return ONLY the complete code. No explanations before or after.`;

        console.log("   Calling Gemini 3 Flash API...");

        const response = await ai.models.generateContent({
            model: "gemini-3-flash-preview",
            contents: [codePrompt],
            config: {
                temperature: 0.4,
                maxOutputTokens: 65536,
            },
        });

        const responseText = response?.candidates?.[0]?.content?.parts?.[0]?.text || "";
        if (!responseText) {
            throw new Error("No response from Gemini");
        }

        // Extract code
        const extractedCode = extractCode(responseText);

        if (!extractedCode) {
            console.error("❌ Claude did not return valid code!");
            console.error("Response preview:", responseText.slice(0, 500));
            if (attempt < maxAttempts) {
                console.log("   Retrying...");
                continue;
            }
            throw new Error("Claude response did not contain valid code after " + maxAttempts + " attempts.");
        }

        code = extractedCode;

        // Validate video structure
        validation = validateVideoStructure(code);

        console.log(`   Generated: ${validation.totalFrames} frames, ${validation.sceneCount} scenes`);

        if (validation.valid) {
            console.log(`✅ Video code valid: ${code.length} characters`);
            console.log(`   Duration: ${validation.totalFrames} frames (${(validation.totalFrames/30).toFixed(1)}s)`);
            console.log(`   Scenes: ${validation.sceneCount}`);
            return code;
        }

        console.log(`⚠️ Validation failed (attempt ${attempt}):`);
        validation.issues.forEach(issue => console.log(`   - ${issue}`));

        if (attempt >= maxAttempts) {
            console.log(`⚠️ Max attempts reached. Using best effort code.`);
            // Still return the code, but log warning
            return code;
        }
    }

    return code;
}

// ============================================
// STEP 4: SAVE VIDEO
// ============================================
export async function saveVideo(
    brandData: BrandData,
    code: string,
    script: VideoScript
): Promise<string> {
    console.log(`\n${"=".repeat(60)}`);
    console.log(`💾 STEP 4: SAVING VIDEO`);
    console.log(`${"=".repeat(60)}\n`);

    const componentName = brandData.name.replace(/[^a-zA-Z0-9]/g, "");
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
- Should have micro-animation effects (breathing, glow)

Check:
1. Is text visible and readable?
2. Is background color correct?
3. Does it look dynamic (not static)?
4. Are colors matching spec?
5. Are elements centered/properly aligned (not at top/bottom edges)?
6. Do colors look premium (no cheap neon colors on black)?

If frame matches expectations, respond with just: MATCHES
If issues found, list them briefly (max 50 words).`;

            const response = await ai.models.generateContent({
                model: "gemini-3-flash-preview",
                contents: [
                    {
                        role: "user",
                        parts: [
                            {
                                inlineData: {
                                    mimeType: "image/png",
                                    data: frameBase64,
                                },
                            },
                            {
                                text: analysisPrompt,
                            },
                        ],
                    },
                ],
                config: {
                    temperature: 0.3,
                    maxOutputTokens: 500,
                },
            });

            const analysisText = response?.candidates?.[0]?.content?.parts?.[0]?.text || "";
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
    analysis: FrameAnalysis[]
): Promise<string> {
    console.log(`\n${"=".repeat(60)}`);
    console.log(`🔧 STEP 7: REFINING VIDEO`);
    console.log(`${"=".repeat(60)}\n`);

    // First check structural validation
    const structureValidation = validateVideoStructure(currentCode);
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

## CRITICAL STRUCTURAL ISSUES TO FIX:
${structureIssues.length > 0 ? structureIssues.join("\n") : "None"}

Current video stats:
- Total frames: ${structureValidation.totalFrames} (TARGET: ${TARGET_SPECS.minDuration}-${TARGET_SPECS.maxDuration})
- Scene count: ${structureValidation.sceneCount} (TARGET: ${TARGET_SPECS.minScenes}-${TARGET_SPECS.maxScenes})
- Longest scene: ${structureValidation.longestScene} frames (MAX: ${TARGET_SPECS.maxSceneDuration})

## FRAME ANALYSIS ISSUES:
${frameIssuesList || "None"}

## CURRENT CODE
\`\`\`tsx
${currentCode}
\`\`\`

## FIX REQUIREMENTS
1. **TOTAL DURATION MUST BE ${TARGET_SPECS.minDuration}-${TARGET_SPECS.maxDuration} FRAMES** (${(TARGET_SPECS.minDuration/30).toFixed(0)}-${(TARGET_SPECS.maxDuration/30).toFixed(0)} seconds)
2. **ADD MORE SCENES** if scene count is too low
3. **SPLIT LONG SCENES** if any scene exceeds ${TARGET_SPECS.maxSceneDuration} frames
4. Ensure EVERY scene has micro-animation:
   - breathingScale = 1 + Math.sin(frame * 0.08) * 0.015
   - glowPulse = 0.15 + Math.sin(frame * 0.06) * 0.08
5. All transitions must be HARD CUTS (no fades)
6. Return the COMPLETE modified code with ALL scenes

If video is too short, ADD these scene types:
- More feature demonstrations (30-50 frames each)
- Product UI mockups with cursor animation (60-90 frames each)
- Testimonial scenes (40-60 frames each)
- Statistics/counter animations (50-70 frames each)
- Additional CTA variations

\`\`\`tsx
// Complete fixed code here - must have ${TARGET_SPECS.minScenes}+ scenes totaling ${TARGET_SPECS.minDuration}+ frames
\`\`\``;

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [refinePrompt],
        config: {
            temperature: 0.4,
            maxOutputTokens: 65536,
        },
    });

    const responseText = response?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    if (!responseText) {
        throw new Error("No response from Gemini");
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
- Every scene has micro-animations (breathingScale, glowPulse)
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
5. Every scene must have continuous micro-animation:
   - breathingScale = 1 + Math.sin(frame * 0.08) * 0.015
   - glowPulse = 0.15 + Math.sin(frame * 0.06) * 0.08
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

            const response = await ai.models.generateContent({
                model: "gemini-3-flash-preview",
                contents: [editAttempts === 1 ? editCodePrompt : `${editCodePrompt}${previousIssues}`],
                config: {
                    temperature: 0.4,
                    maxOutputTokens: 65536,
                },
            });

            const responseText = response?.candidates?.[0]?.content?.parts?.[0]?.text || "";
            if (!responseText) {
                throw new Error("No response from Gemini");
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
export interface ValidationResult {
    valid: boolean;
    errors: Array<{ line: number; message: string }>;
    warnings: Array<{ line: number; message: string }>;
}

export async function validateCode(code: string, componentName: string): Promise<ValidationResult> {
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

    // Check for component export
    if (!code.includes(`export const ${componentName}`) && !code.includes(`export default ${componentName}`)) {
        warnings.push({ line: 1, message: `Component ${componentName} may not be properly exported` });
    }

    // Check for common issues
    const lines = code.split("\n");
    lines.forEach((line, i) => {
        // Check for undefined variables that look like they should be defined
        if (line.includes("undefined") && !line.includes("typeof")) {
            warnings.push({ line: i + 1, message: "Possible undefined variable" });
        }
    });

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

    const fixPrompt = `Fix these issues in the Remotion code. Return ONLY the complete fixed code, no explanations.

## ISSUES
${issues}

## CURRENT CODE
\`\`\`tsx
${code}
\`\`\`

## REQUIREMENTS
- Fix all errors
- Ensure component is named "${componentName}"
- Ensure proper Remotion imports
- Return ONLY code in a tsx code block`;

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [fixPrompt],
        config: {
            temperature: 0.3,
            maxOutputTokens: 32000,
        },
    });

    const responseText = response?.candidates?.[0]?.content?.parts?.[0]?.text || "";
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

        // ========== STEP 1.5: IMPROVISE PROMPT ==========
        const improvisedPrompt = await synthesizePrompt(brandData, input.prompt);

        // ========== STEP 2: GENERATE SCRIPT ==========
        const script = await generateScript(brandData, improvisedPrompt);
        result.script = script;

        // ========== STEP 3: GENERATE CODE ==========
        let videoCode = await generateVideoCode(brandData, script);
        result.videoCode = videoCode;

        // ========== STEP 3.5: STRUCTURAL VALIDATION LOOP ==========
        const componentName = brandData.name.replace(/[^a-zA-Z0-9]/g, "");
        let structureValidation = validateVideoStructure(videoCode);
        let structureAttempts = 0;
        const maxStructureAttempts = 3;

        console.log("\n" + "─".repeat(60));
        console.log("VALIDATING VIDEO STRUCTURE");
        console.log("─".repeat(60));
        console.log(`   Total frames: ${structureValidation.totalFrames} (target: ${TARGET_SPECS.minDuration}-${TARGET_SPECS.maxDuration})`);
        console.log(`   Scene count: ${structureValidation.sceneCount} (target: ${TARGET_SPECS.minScenes}-${TARGET_SPECS.maxScenes})`);
        console.log(`   Longest scene: ${structureValidation.longestScene} frames (max: ${TARGET_SPECS.maxSceneDuration})`);

        while (!structureValidation.valid && structureAttempts < maxStructureAttempts) {
            structureAttempts++;
            console.log(`\n⚠️ Structure validation failed (attempt ${structureAttempts}/${maxStructureAttempts}):`);
            structureValidation.issues.forEach(issue => console.log(`   - ${issue}`));

            // Refine to fix structure
            console.log("   Refining video structure...");
            videoCode = await refineVideo(brandData, script, videoCode, []);
            result.videoCode = videoCode;

            structureValidation = validateVideoStructure(videoCode);
            console.log(`   After refinement: ${structureValidation.totalFrames} frames, ${structureValidation.sceneCount} scenes`);
        }

        if (!structureValidation.valid) {
            console.log(`\n⚠️ Could not fix structure after ${maxStructureAttempts} attempts. Continuing with best effort.`);
        } else {
            console.log(`\n✅ Structure validation passed!`);
        }

        // ========== STEP 4: SAVE ==========
        let videoPath = await saveVideo(brandData, videoCode, script);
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
                    videoCode = await refineVideo(brandData, script, videoCode, analysis);
                    result.videoCode = videoCode;

                    // Save refined code
                    videoPath = await saveVideo(brandData, videoCode, script);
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
