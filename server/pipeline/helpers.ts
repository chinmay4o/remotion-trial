/**
 * PIPELINE HELPERS
 * ================
 * Utility functions for video generation pipeline
 */

import * as fs from "fs";
import * as path from "path";
import { isReactBitsOnly } from "../systemPrompt";
import { BrandData, DurationConfig, ContentTier } from "./types";
import { DURATION_TIERS } from "./config";

/**
 * Read the motion graphics spec (optional reference for video generation)
 */
export function getFrameByFrameSpec(): string {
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

/**
 * Get text animation instructions based on REACT_BITS_ONLY setting
 */
export function getTextAnimationInstructions(): string {
    if (isReactBitsOnly()) {
        return `**TEXT ANIMATION REQUIREMENTS:**
- Use ReactBits components (BlurText, RotatingText, CountingText)
- All text must be animated with ReactBits components`;
    } else {
        return `**TEXT ANIMATION REQUIREMENTS:**
- Use native Remotion animations (interpolate, spring, Easing)
- DO NOT use ReactBits components
- Create polished animations with opacity, scale, and position`;
    }
}

/**
 * Calculate the appropriate video duration tier based on scraped content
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

/**
 * Check if response contains actual code (not just text)
 */
export function isValidCode(text: string): boolean {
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

/**
 * Extract code from Claude response - with strict validation
 */
export function extractCode(response: string): string | null {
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
