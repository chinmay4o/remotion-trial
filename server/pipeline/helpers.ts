/**
 * PIPELINE HELPERS
 * ================
 * Utility functions for video generation pipeline
 */

import * as fs from "fs";
import * as path from "path";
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
 * Get text animation instructions (V2: always use native Remotion animations)
 */
export function getTextAnimationInstructions(): string {
    return `**TEXT ANIMATION REQUIREMENTS:**
- Use native Remotion animations (interpolate, spring, Easing)
- Create polished animations with opacity, scale, and position`;
}

/**
 * Calculate the video duration configuration
 * NOTE: All videos now use PREMIUM_VIDEO_STANDARD (1500 frames / 50 seconds / 11 scenes)
 */
export function calculateVideoDuration(brandData: BrandData): DurationConfig {
    const featureCount = brandData.features?.length || 0;
    const hasHeroScreenshot = !!brandData.screenshots?.hero;
    const hasLogo = !!brandData.logo;

    // All videos use STANDARD (which equals PREMIUM_VIDEO_STANDARD)
    const config = DURATION_TIERS.STANDARD;

    console.log(`\n📊 Video Configuration (Premium Standard):`);
    console.log(`   Brand: ${brandData.name}`);
    console.log(`   Features found: ${featureCount}`);
    console.log(`   Assets: hero=${hasHeroScreenshot}, logo=${hasLogo}`);
    console.log(`   → Duration: 50 seconds (1500 frames)`);
    console.log(`   → Scenes: 11 (approximately 136 frames each)\n`);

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
