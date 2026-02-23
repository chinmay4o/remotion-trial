/**
 * VIDEO GENERATION PIPELINE - VIDEOENGINE APPROACH
 * =================================================
 * Simplified pipeline using pre-built VideoEngine scenes:
 * 1. Scrape website → Screenshots, videos, brand data
 * 2. Generate Script JSON → Matches VideoEngine Script interface
 * 3. Create wrapper component → Simple wrapper using RemotionVideo
 * 4. Auto-register in Root.tsx
 *
 * NO Gemini code generation - consistent, professional output every time.
 */

// VideoEngine Pipeline - No Gemini needed
import Anthropic from "@anthropic-ai/sdk";
import puppeteer from "puppeteer";
import * as fs from "fs";
import * as path from "path";
import { Script } from "../src/schema/Script";

// Initialize Claude (for script generation)
const claude = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY || "" });

// Gemini not needed for VideoEngine approach

// ============================================
// TYPES
// ============================================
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

export interface PipelineResult {
    success: boolean;
    brandData?: BrandData;
    script?: Script;
    projectName?: string;
    componentPath?: string;
    error?: string;
}

// ============================================
// DURATION CONFIGURATION
// ============================================
export type ContentTier = "MINIMAL" | "STANDARD" | "RICH";

export interface DurationConfig {
    tier: ContentTier;
    targetDurationSeconds: number;
    minScenes: number;
    maxScenes: number;
}

const DURATION_TIERS: Record<ContentTier, DurationConfig> = {
    MINIMAL: {
        tier: "MINIMAL",
        targetDurationSeconds: 35,  // Short punchy video
        minScenes: 5,
        maxScenes: 10,
    },
    STANDARD: {
        tier: "STANDARD",
        targetDurationSeconds: 55,  // Medium length
        minScenes: 10,
        maxScenes: 16,
    },
    RICH: {
        tier: "RICH",
        targetDurationSeconds: 90,  // Full-length
        minScenes: 16,
        maxScenes: 30,
    },
};

export function calculateVideoDuration(brandData: BrandData): DurationConfig {
    const featureCount = brandData.features?.length || 0;
    const benefitCount = brandData.benefits?.length || 0;

    let score = featureCount * 10 + benefitCount * 5;

    if (score < 30) return DURATION_TIERS.MINIMAL;
    if (score < 70) return DURATION_TIERS.STANDARD;
    return DURATION_TIERS.RICH;
}

// ============================================
// STEP 1: SCRAPE WEBSITE
// ============================================
export async function scrapeWebsite(url: string): Promise<BrandData> {
    console.log(`\n${"=".repeat(60)}`);
    console.log(`🔍 STEP 1: SCRAPING WEBSITE`);
    console.log(`   URL: ${url}`);
    console.log(`${"=".repeat(60)}\n`);

    const browser = await puppeteer.launch({
        headless: true,
        args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    const page = await browser.newPage();
    await page.setViewport({ width: 1920, height: 1080 });
    await page.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36');

    console.log("   Loading page...");
    await page.goto(url, { waitUntil: "networkidle2", timeout: 60000 });

    // Extract domain for file naming
    const domain = new URL(url).hostname.replace("www.", "").split(".")[0];

    // Create screenshots directory
    const screenshotsDir = path.join(process.cwd(), "public", "screenshots");
    if (!fs.existsSync(screenshotsDir)) {
        fs.mkdirSync(screenshotsDir, { recursive: true });
    }

    // Take hero screenshot
    const heroPath = path.join(screenshotsDir, `${domain}-hero.png`);
    await page.screenshot({ path: heroPath, clip: { x: 0, y: 0, width: 1920, height: 1080 } });

    // Take full page screenshot
    const fullPath = path.join(screenshotsDir, `${domain}-full.png`);
    await page.screenshot({ path: fullPath, fullPage: true });

    // Extract brand data
    const data = await page.evaluate(() => {
        const getText = (selector: string) => document.querySelector(selector)?.textContent?.trim() || "";
        const getAttr = (selector: string, attr: string) => document.querySelector(selector)?.getAttribute(attr) || "";

        // Get brand name
        const brandName = getText("title").split(/[-|–]/)[0].trim() ||
            getText("h1") ||
            window.location.hostname.replace("www.", "").split(".")[0];

        // Get headline and tagline
        const headline = getText("h1") || getText("[class*='hero'] h2") || "";
        const subheadline = getText("h2") || getText("[class*='hero'] p") || getText(".tagline") || "";

        // Get CTA text
        const ctaText = getText("a[class*='cta']") || getText("button[class*='primary']") || getText(".cta") || "Get Started";

        // Get colors
        const getColor = (el: Element | null, prop: string) => {
            if (!el) return "";
            return window.getComputedStyle(el).getPropertyValue(prop);
        };
        const primaryColor = getColor(document.querySelector("a[class*='cta'], button[class*='primary']"), "background-color") || "#9B5DE5";
        const secondaryColor = getColor(document.querySelector("a[class*='secondary']"), "background-color") || "#EC4899";

        // Get features
        const featureEls = document.querySelectorAll("[class*='feature'], [class*='benefit'], section h3");
        const features: Array<{title: string; description: string}> = [];
        featureEls.forEach((el) => {
            const title = el.textContent?.trim() || "";
            const desc = el.nextElementSibling?.textContent?.trim() || "";
            if (title && title.length < 100) {
                features.push({ title, description: desc.slice(0, 200) });
            }
        });

        // Get benefits
        const benefitEls = document.querySelectorAll("ul li, [class*='benefit'] p");
        const benefits: string[] = [];
        benefitEls.forEach((el) => {
            const text = el.textContent?.trim() || "";
            if (text && text.length > 10 && text.length < 150) {
                benefits.push(text);
            }
        });

        // Get logo
        const logo = getAttr("link[rel*='icon']", "href") ||
            getAttr("img[class*='logo']", "src") ||
            getAttr("header img", "src") || "";

        // Get raw content for analysis
        const rawContent = document.body.innerText.slice(0, 5000);

        return {
            brandName,
            headline,
            subheadline,
            ctaText,
            primaryColor,
            secondaryColor,
            features: features.slice(0, 8),
            benefits: benefits.slice(0, 12),
            logo,
            rawContent,
        };
    });

    await browser.close();

    // Download logo if external URL
    let localLogoPath = "";
    if (data.logo && data.logo.startsWith("http")) {
        try {
            console.log(`   📸 Downloading logo...`);
            const response = await fetch(data.logo);
            const buffer = await response.arrayBuffer();
            const ext = data.logo.split('.').pop()?.split('?')[0] || 'png';
            const logoFilename = `${domain}-logo.${ext}`;
            const logoPath = path.join(screenshotsDir, logoFilename);
            fs.writeFileSync(logoPath, Buffer.from(buffer));
            localLogoPath = `/screenshots/${logoFilename}`;
        } catch (e) {
            console.warn("   ⚠️ Failed to download logo");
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
            background: "#000000",
            text: "#FFFFFF",
        },
        features: data.features,
        benefits: data.benefits,
        screenshots: {
            hero: `/screenshots/${domain}-hero.png`,
            fullPage: `/screenshots/${domain}-full.png`,
            additional: [],
        },
        logo: localLogoPath,
        videos: [],
        rawContent: data.rawContent,
    };

    console.log(`\n✅ Scraping complete:`);
    console.log(`   Brand: ${brandData.name}`);
    console.log(`   Features: ${brandData.features.length}`);
    console.log(`   Screenshots saved\n`);

    return brandData;
}

// ============================================
// STEP 2: GENERATE VIDEOENGINE SCRIPT
// ============================================
export async function generateVideoEngineScript(
    brandData: BrandData,
    userPrompt: string,
    durationConfig?: DurationConfig
): Promise<Script> {
    const config = durationConfig || calculateVideoDuration(brandData);

    console.log(`\n${"=".repeat(60)}`);
    console.log(`📝 STEP 2: GENERATING VIDEOENGINE SCRIPT`);
    console.log(`   Tier: ${config.tier} | Target: ${config.targetDurationSeconds}s`);
    console.log(`${"=".repeat(60)}\n`);

    const scriptPrompt = `You are creating a video script for "${brandData.name}" using a professional motion graphics system.

## SCENE TYPES AVAILABLE (use these exact values for "type"):
- "hook": Bold statement, attention grabber (kinetic text)
- "intro": Brand reveal with logo (kinetic text)
- "feature": Feature showcase with browser mockup (high visual)
- "product": Product showcase with phone mockup (high visual)
- "benefits": Multiple benefits with icon grid (high visual)
- "proof": Social proof with metrics display (medium visual)
- "cta": Call to action (kinetic text)

## VISUAL DISTRIBUTION (FOLLOW THIS):
- 25% Kinetic Text: hook, intro, cta
- 35% High Visual: feature, product, benefits
- 40% Medium Visual: proof

## BRAND DATA
- Name: ${brandData.name}
- Headline: ${brandData.headline || "Transform your workflow"}
- Tagline: ${brandData.tagline || "Scale your business"}
- CTA: ${brandData.ctaText || "Get Started"}
- Primary Color: ${brandData.colors.primary}
- Features: ${brandData.features.map(f => f.title).join(", ") || "Fast, Easy, Powerful"}
- URL: ${brandData.url}

## BRAND ASSETS
- Logo URL: ${brandData.logo || ""}
- Hero Screenshot: ${brandData.screenshots.hero}

## USER REQUEST
${userPrompt}

## TARGET SPECIFICATIONS
- Duration: ${config.targetDurationSeconds} seconds MAX (shorter is fine if content is complete)
- Scene Count: ${config.minScenes}-${config.maxScenes} scenes
- Each scene: 2-4 seconds

## CRITICAL: GRACEFUL ENDING (MANDATORY)
The video MUST end with these scenes in order:
1. **CTA scene** (3s): Clear call to action
2. **Final CTA scene** (3-4s): URL display + brand name + "Get Started"
This ensures the video never ends abruptly.

## OUTPUT FORMAT - Return ONLY this JSON:

\`\`\`json
{
    "title": "${brandData.name} Video",
    "fps": 30,
    "brand": {
        "name": "${brandData.name}",
        "primaryColor": "${brandData.colors.primary}",
        "secondaryColor": "${brandData.colors.secondary}",
        "logoUrl": "${brandData.logo || ""}",
        "tagline": "${brandData.tagline || ""}"
    },
    "scenes": [
        {
            "type": "hook",
            "durationInSeconds": 2.5,
            "text": "Problem statement here",
            "brandName": "${brandData.name}",
            "primaryColor": "${brandData.colors.primary}"
        },
        {
            "type": "intro",
            "durationInSeconds": 3,
            "text": "${brandData.name}",
            "subText": "${brandData.tagline || "Your tagline"}",
            "logoUrl": "${brandData.logo || ""}",
            "brandName": "${brandData.name}",
            "primaryColor": "${brandData.colors.primary}"
        },
        {
            "type": "feature",
            "durationInSeconds": 3,
            "text": "Feature headline",
            "subText": "Feature description",
            "mediaUrl": "${brandData.screenshots.hero}",
            "brandName": "${brandData.name}",
            "primaryColor": "${brandData.colors.primary}"
        },
        {
            "type": "benefits",
            "durationInSeconds": 3,
            "text": "Everything You Need",
            "icons": ["⚡", "🎯", "💰", "🚀", "✨", "📊"],
            "brandName": "${brandData.name}",
            "primaryColor": "${brandData.colors.primary}"
        },
        {
            "type": "proof",
            "durationInSeconds": 3,
            "text": "Trusted by Thousands",
            "metrics": [
                { "value": "10K+", "label": "Users" },
                { "value": "4.9", "label": "Rating" }
            ],
            "brandName": "${brandData.name}",
            "primaryColor": "${brandData.colors.primary}"
        },
        {
            "type": "cta",
            "durationInSeconds": 3,
            "text": "${brandData.ctaText || "Get Started Today"}",
            "subText": "${new URL(brandData.url).hostname}",
            "brandName": "${brandData.name}",
            "primaryColor": "${brandData.colors.primary}"
        }
    ]
}
\`\`\`

## REQUIREMENTS
1. **GRACEFUL ENDING IS #1 PRIORITY** - Video MUST end with 2 CTA scenes showing the URL
2. Content-driven length - Use only the scenes needed, don't pad to hit a target
3. Start with 1-2 "hook" scenes (problem/pain points)
4. Include 1 "intro" scene (brand reveal)
5. Add feature/product scenes based on actual features available
6. Include benefits scene if there are multiple benefits
7. Add proof scene if metrics/social proof exists
8. **ALWAYS end with 2 "cta" scenes** - one for action, one for URL display
9. For "feature"/"product" scenes, set mediaUrl to "${brandData.screenshots.hero}"
10. For "intro" scene, set logoUrl to "${brandData.logo || ""}"
11. Return ONLY the JSON, no other text
12. **MAX ${config.targetDurationSeconds} seconds** - shorter videos that end well are better than long ones that feel padded`;

    const response = await claude.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 4000,
        messages: [{ role: "user", content: scriptPrompt }],
    });

    const responseText = response.content[0].type === "text" ? response.content[0].text : "";

    // Extract JSON from response
    const jsonMatch = responseText.match(/```json\n?([\s\S]*?)```/) || responseText.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
        throw new Error("Failed to extract JSON from Claude response");
    }

    const jsonStr = jsonMatch[1] || jsonMatch[0];
    const script: Script = JSON.parse(jsonStr);

    // Validate and fix the script
    if (!script.scenes || script.scenes.length === 0) {
        throw new Error("Script has no scenes");
    }

    // Ensure all scenes have required fields
    script.scenes = script.scenes.map(scene => ({
        ...scene,
        brandName: scene.brandName || brandData.name,
        primaryColor: scene.primaryColor || brandData.colors.primary,
    }));

    const totalDuration = script.scenes.reduce((acc, s) => acc + s.durationInSeconds, 0);
    console.log(`\n✅ Script generated:`);
    console.log(`   Scenes: ${script.scenes.length}`);
    console.log(`   Duration: ${totalDuration.toFixed(1)}s\n`);

    return script;
}

// ============================================
// STEP 3: CREATE WRAPPER COMPONENT
// ============================================
export function createWrapperComponent(
    projectName: string,
    script: Script
): string {
    const totalFrames = Math.round(
        script.scenes.reduce((acc, s) => acc + s.durationInSeconds, 0) * script.fps
    );

    const componentCode = `/**
 * ${projectName} Video Component
 * Generated using VideoEngine
 */
import React from "react";
import { RemotionVideo } from "../VideoEngine/RemotionVideo";
import script from "./script.json";
import { Script } from "../schema/Script";

export const DURATION = ${totalFrames};

const ${projectName}: React.FC = () => {
    return <RemotionVideo script={script as Script} />;
};

export default ${projectName};
`;

    return componentCode;
}

// ============================================
// STEP 4: SAVE PROJECT FILES
// ============================================
export async function saveProject(
    projectName: string,
    script: Script,
    componentCode: string
): Promise<string> {
    console.log(`\n${"=".repeat(60)}`);
    console.log(`💾 STEP 4: SAVING PROJECT`);
    console.log(`${"=".repeat(60)}\n`);

    const projectDir = path.join(process.cwd(), "src", projectName);

    // Create project directory
    if (!fs.existsSync(projectDir)) {
        fs.mkdirSync(projectDir, { recursive: true });
    }

    // Save script.json
    const scriptPath = path.join(projectDir, "script.json");
    fs.writeFileSync(scriptPath, JSON.stringify(script, null, 2));
    console.log(`   ✅ Saved: ${scriptPath}`);

    // Save index.tsx
    const componentPath = path.join(projectDir, "index.tsx");
    fs.writeFileSync(componentPath, componentCode);
    console.log(`   ✅ Saved: ${componentPath}`);

    return projectDir;
}

// ============================================
// STEP 5: AUTO-REGISTER IN ROOT.TSX
// ============================================
export async function registerInRoot(projectName: string): Promise<void> {
    console.log(`\n${"=".repeat(60)}`);
    console.log(`📝 STEP 5: REGISTERING IN ROOT.TSX`);
    console.log(`${"=".repeat(60)}\n`);

    const rootPath = path.join(process.cwd(), "src", "Root.tsx");
    let rootContent = fs.readFileSync(rootPath, "utf-8");

    // Check if already registered
    if (rootContent.includes(`id="${projectName}"`)) {
        console.log(`   ⚠️ Already registered: ${projectName}`);
        return;
    }

    // Add import
    const importStatement = `import ${projectName}, { DURATION as ${projectName.toUpperCase()}_DURATION } from "./${projectName}";\n`;
    const lastImportMatch = rootContent.match(/import .+ from .+;\n(?!import)/);
    if (lastImportMatch) {
        const insertPos = lastImportMatch.index! + lastImportMatch[0].length;
        rootContent = rootContent.slice(0, insertPos) + importStatement + rootContent.slice(insertPos);
    }

    // Add composition before the closing </>
    const compositionCode = `
      <Composition
        id="${projectName}"
        component={${projectName}}
        durationInFrames={${projectName.toUpperCase()}_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />`;

    rootContent = rootContent.replace(
        /(\s*<\/>[\s\n]*\);[\s\n]*\};)/,
        `${compositionCode}$1`
    );

    fs.writeFileSync(rootPath, rootContent);
    console.log(`   ✅ Registered: ${projectName}`);
}

// ============================================
// MAIN PIPELINE
// ============================================
export async function runVideoEnginePipeline(
    url: string,
    userPrompt: string = ""
): Promise<PipelineResult> {
    console.log(`\n${"=".repeat(60)}`);
    console.log(`🎬 VIDEOENGINE PIPELINE`);
    console.log(`${"=".repeat(60)}\n`);

    try {
        // Step 1: Scrape website
        const brandData = await scrapeWebsite(url);

        // Generate unique project name
        const domain = new URL(url).hostname.replace("www.", "").split(".")[0];
        const projectName = domain.charAt(0).toUpperCase() + domain.slice(1) + "_" + Date.now().toString(36);

        // Calculate duration tier
        const durationConfig = calculateVideoDuration(brandData);

        // Step 2: Generate VideoEngine script
        const script = await generateVideoEngineScript(brandData, userPrompt, durationConfig);

        // Step 3: Create wrapper component
        const componentCode = createWrapperComponent(projectName, script);

        // Step 4: Save project files
        const projectDir = await saveProject(projectName, script, componentCode);

        // Step 5: Register in Root.tsx
        await registerInRoot(projectName);

        console.log(`\n${"=".repeat(60)}`);
        console.log(`✅ PIPELINE COMPLETE`);
        console.log(`   Project: ${projectName}`);
        console.log(`   Path: ${projectDir}`);
        console.log(`${"=".repeat(60)}\n`);

        return {
            success: true,
            brandData,
            script,
            projectName,
            componentPath: path.join(projectDir, "index.tsx"),
        };

    } catch (error) {
        console.error("\n❌ Pipeline failed:", error);
        return {
            success: false,
            error: error instanceof Error ? error.message : String(error),
        };
    }
}

export default runVideoEnginePipeline;
