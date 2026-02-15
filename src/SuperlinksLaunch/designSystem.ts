/**
 * SUPERLINKS LAUNCH - DESIGN SYSTEM
 * ==================================
 * Brand colors and styling for Superlinks.ai
 * AI platform for creators to build, launch, and monetize digital products
 *
 * Using StoryMotion storytelling-driven approach
 */

// ============================================
// BRAND COLORS - Modern Creator/AI Theme
// ============================================
export const COLORS = {
    // Primary brand - Deep blue with energy
    primary: "#3b82f6",
    primaryLight: "#60a5fa",
    primaryDark: "#2563eb",

    // Accent - Vibrant purple/magenta
    accent: "#8b5cf6",
    accentLight: "#a78bfa",

    // Secondary - Cyan for AI/tech feel
    secondary: "#06b6d4",
    secondaryLight: "#22d3ee",

    // Success - For monetization/income messaging
    success: "#22c55e",
    successLight: "#4ade80",

    // Dark theme (from scraped data)
    background: "#09090b",
    backgroundLight: "#18181b",
    backgroundCard: "#1f1f23",

    // Text
    text: "#fafafa",
    textMuted: "#a1a1aa",
    textDim: "#71717a",

    // Problem/Chaos colors (muted, desaturated)
    chaos: "#52525b",
    chaosBg: "#27272a",

    // Legacy naming for compatibility
    black: "#09090b",
    darkGray: "#18181b",
    gray: "#71717a",
    lightGray: "#a1a1aa",
    white: "#fafafa",

    // Gradient combinations
    gradientPrimary: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
    gradientAccent: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)",
    gradientSuccess: "linear-gradient(135deg, #22c55e 0%, #3b82f6 100%)",
    gradientCool: "linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)",
} as const;

// Alias for compatibility
export const SUPERLINKS_COLORS = COLORS;

// ============================================
// TYPOGRAPHY
// ============================================
export const TYPOGRAPHY = {
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    fontMono: "'JetBrains Mono', monospace",

    // Font sizes
    hero: 120,
    display: 96,
    headline: 72,
    subheadline: 48,
    body: 32,
    caption: 24,
    tag: 18,

    // Font weights
    black: 900,
    bold: 700,
    semibold: 600,
    regular: 400,
};

// ============================================
// SCENE TIMING (StoryMotion narrative arc)
// ============================================
export const TIMING = {
    fps: 30,

    // Narrative arc: empathy → conflict → tension → revelation → transformation → celebration
    scenes: {
        hook: 75,            // 2.5s - Attention grab
        empathy: 90,         // 3s - "We understand your struggle"
        conflict: 120,       // 4s - Show the chaos
        tension: 60,         // 2s - Build anticipation
        revelation: 120,     // 4s - Introduce Superlinks
        transformation: 150, // 5s - Before/after with screenshot
        features: 210,       // 7s - Feature cascade
        celebration: 90,     // 3s - Success metrics
        cta: 135,            // 4.5s - Call to action
    },
};

// Calculate cumulative frame positions
export const getSceneFrames = () => {
    const { scenes } = TIMING;
    let frame = 0;

    return {
        hook: { start: frame, end: (frame += scenes.hook) },
        empathy: { start: frame, end: (frame += scenes.empathy) },
        conflict: { start: frame, end: (frame += scenes.conflict) },
        tension: { start: frame, end: (frame += scenes.tension) },
        revelation: { start: frame, end: (frame += scenes.revelation) },
        transformation: { start: frame, end: (frame += scenes.transformation) },
        features: { start: frame, end: (frame += scenes.features) },
        celebration: { start: frame, end: (frame += scenes.celebration) },
        cta: { start: frame, end: (frame += scenes.cta) },
        total: frame,
    };
};

export const VIDEO_CONFIG = {
    width: 1920,
    height: 1080,
    fps: TIMING.fps,
    durationInFrames: getSceneFrames().total,
};

export default COLORS;
