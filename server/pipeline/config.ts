/**
 * PIPELINE CONFIGURATION
 * ======================
 * Constants, tier configurations, and API client initialization
 */

import { GoogleGenAI } from "@google/genai";
import Anthropic from "@anthropic-ai/sdk";
import { ContentTier, DurationConfig } from "./types";

// Initialize Gemini AI (for visual refinement after Claude generates initial code)
export const gemini = new GoogleGenAI({
    apiKey: process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY || ""
});

// Initialize Claude (for script generation AND initial code generation)
export const claude = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY || ""
});

// Pipeline feature flags
export const PIPELINE_CONFIG = {
    ENABLE_MUSIC_GENERATION: false,  // Set to true to enable ElevenLabs music generation
};

// Tier configurations - CONTENT-DRIVEN durations
// Videos scale based on actual content, not forced to fixed lengths
export const DURATION_TIERS: Record<ContentTier, DurationConfig> = {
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

// Legacy TARGET_SPECS for backward compatibility
export const TARGET_SPECS = DURATION_TIERS.STANDARD;
