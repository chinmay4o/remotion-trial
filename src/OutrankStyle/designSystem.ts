/**
 * OUTRANK STYLE - DESIGN SYSTEM (v2)
 * ===================================
 * Based on frame-by-frame video analysis
 * Every value is precise and verified
 */

// ============================================
// COLORS - Exact values from video analysis
// ============================================
export const COLORS = {
    // Primary backgrounds
    black: "#000000",      // Pure black - NOT #0A0A0A
    white: "#FFFFFF",      // Pure white
    purple: "#9B5DE5",     // Primary purple

    // Purple variations
    purpleLight: "#C77DFF",
    purpleDark: "#7B2CBF",

    // Text colors
    textWhite: "#FFFFFF",
    textBlack: "#000000",

    // UI elements
    grayLight: "#F8F8F8",  // UI mockup backgrounds

    // Glow colors (with alpha)
    glowPurple: "rgba(155, 93, 229, 0.6)",

    // Backwards compatibility aliases
    accent: "#9B5DE5",
    bgDark: "#000000",
    textSecondary: "#CCCCCC",
    textMuted: "#888888",
    gradientPurple: "linear-gradient(135deg, #9B5DE5 0%, #C77DFF 100%)",
    gradientDark: "linear-gradient(180deg, #1a1a2e 0%, #000000 100%)",
} as const;

// ============================================
// TYPOGRAPHY - Clean sans-serif
// ============================================
export const TYPOGRAPHY = {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",

    // Sizes (in pixels for 1280x720 canvas)
    sizes: {
        hero: 100,       // Impact statements "IS HAAARD!"
        large: 80,       // Primary messages "Getting traffic"
        headline: 80,    // Backwards compatibility alias
        medium: 60,      // Secondary messages
        body: 50,        // Longer phrases
        small: 36,       // Captions
    },

    weights: {
        regular: 400,
        bold: 700,
        black: 900,
    },
} as const;

// ============================================
// TIMING - At 30fps
// ============================================
export const TIMING = {
    fps: 30,

    // Scene durations (frames)
    scene: {
        short: 30,       // 1 second - quick impact
        medium: 60,      // 2 seconds - standard
        long: 90,        // 3 seconds - with animation
    },

    // Animation durations (frames)
    animation: {
        characterReveal: 2,   // Frames per character
        wordReveal: 6,        // Frames per word
        fadeIn: 8,            // Quick fade
        graphDraw: 45,        // Line graph animation
    },
} as const;

// ============================================
// LAYOUT - Canvas dimensions
// ============================================
export const LAYOUT = {
    width: 1920,
    height: 1080,

    // For 720p source, scale up
    scale: 1.5,  // 1280 * 1.5 = 1920
} as const;

// ============================================
// SCENE TYPES - Background presets
// ============================================
export type SceneTheme = "dark" | "light" | "purple";

export const SCENE_THEMES = {
    dark: {
        background: COLORS.black,
        text: COLORS.textWhite,
        accent: COLORS.purple,
    },
    light: {
        background: COLORS.white,
        text: COLORS.textBlack,
        accent: COLORS.purple,
    },
    purple: {
        background: COLORS.purple,
        text: COLORS.textWhite,
        accent: COLORS.white,
    },
} as const;

// ============================================
// PATTERNS - Backwards compatibility for old animations
// ============================================
export const PATTERNS = {
    fadeSlide: {
        duration: 15,
        yOffset: 20,
        blur: 4,
        easing: "easeOut",
    },
    zoomPop: {
        duration: 23,
        scaleFrom: 0.8,
        overshoot: 1.05,
    },
    typewriter: {
        charsPerFrame: 2,
        cursorBlink: 15,
    },
    numberBuild: {
        duration: 45,
    },
} as const;

export default {
    COLORS,
    TYPOGRAPHY,
    TIMING,
    LAYOUT,
    SCENE_THEMES,
    PATTERNS,
};
