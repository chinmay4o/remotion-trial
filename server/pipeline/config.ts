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

// PREMIUM VIDEO STANDARD - Fixed 50 seconds / 1500 frames / 11 scenes
// All videos follow this specification for consistent premium quality
export const PREMIUM_VIDEO_STANDARD = {
    totalFrames: 1500,
    totalDuration: 50,  // seconds
    fps: 30,
    sceneCount: 11,
    framesPerScene: 136,  // ~4.5 seconds per scene
    description: "Premium SaaS launch video - 50 seconds, 11 scenes"
};

// Tier configurations - Now all tiers use PREMIUM_VIDEO_STANDARD
// Kept for backward compatibility but all resolve to same values
export const DURATION_TIERS: Record<ContentTier, DurationConfig> = {
    MINIMAL: {
        tier: "MINIMAL",
        minDuration: 1500,
        maxDuration: 1500,
        targetDuration: 1500,
        minScenes: 11,
        maxScenes: 11,
        maxSceneDuration: 150,  // ~5 seconds max per scene
        fps: 30,
        description: "Premium video - 50 seconds, 11 scenes"
    },
    STANDARD: {
        tier: "STANDARD",
        minDuration: 1500,
        maxDuration: 1500,
        targetDuration: 1500,
        minScenes: 11,
        maxScenes: 11,
        maxSceneDuration: 150,
        fps: 30,
        description: "Premium video - 50 seconds, 11 scenes"
    },
    RICH: {
        tier: "RICH",
        minDuration: 1500,
        maxDuration: 1500,
        targetDuration: 1500,
        minScenes: 11,
        maxScenes: 11,
        maxSceneDuration: 150,
        fps: 30,
        description: "Premium video - 50 seconds, 11 scenes"
    }
};

// Legacy TARGET_SPECS for backward compatibility
export const TARGET_SPECS = DURATION_TIERS.STANDARD;
