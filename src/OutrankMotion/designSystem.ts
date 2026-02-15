/**
 * OUTRANK MOTION - DESIGN SYSTEM
 * ================================
 * Single source of truth for typography, colors, spacing, and animation timing.
 * All components MUST reference these values for consistency.
 */

// ============================================
// BRAND COLORS
// ============================================
export const COLORS = {
    // Primary brand
    primary: "#570df8",
    primaryLight: "#7c3aed",
    primaryDark: "#4506cb",
    accent: "#a855f7",

    // Neutrals
    black: "#0f0f0f",
    darkGray: "#1a1a2e",
    gray: "#666666",
    lightGray: "#a0a0a0",
    white: "#ffffff",
    offWhite: "#f8f8f8",

    // Semantic
    success: "#22c55e",
    warning: "#f59e0b",
    error: "#ef4444",
} as const;

// ============================================
// TYPOGRAPHY SCALE
// ============================================
// Based on 1920x1080 canvas
// Using a modular scale (1.25 ratio)
export const TYPOGRAPHY = {
    // Display - Hero headlines, main titles
    display: {
        fontSize: 96,
        fontWeight: 800,
        letterSpacing: "-0.03em",
        lineHeight: 1.1,
    },

    // H1 - Section headlines
    h1: {
        fontSize: 72,
        fontWeight: 700,
        letterSpacing: "-0.02em",
        lineHeight: 1.15,
    },

    // H2 - Feature titles, sub-headlines
    h2: {
        fontSize: 56,
        fontWeight: 700,
        letterSpacing: "-0.02em",
        lineHeight: 1.2,
    },

    // H3 - Card titles, smaller headlines
    h3: {
        fontSize: 42,
        fontWeight: 600,
        letterSpacing: "-0.01em",
        lineHeight: 1.25,
    },

    // Body Large - Descriptions, taglines
    bodyLarge: {
        fontSize: 32,
        fontWeight: 500,
        letterSpacing: "-0.01em",
        lineHeight: 1.4,
    },

    // Body - Standard text
    body: {
        fontSize: 24,
        fontWeight: 400,
        letterSpacing: "0",
        lineHeight: 1.5,
    },

    // Label - Tags, categories, small labels
    label: {
        fontSize: 20,
        fontWeight: 600,
        letterSpacing: "0.02em",
        lineHeight: 1.4,
    },

    // Small - Fine print, metadata
    small: {
        fontSize: 16,
        fontWeight: 500,
        letterSpacing: "0.01em",
        lineHeight: 1.4,
    },
} as const;

// ============================================
// SPACING SCALE
// ============================================
// Consistent vertical positioning (relative to center)
export const SPACING = {
    // Vertical positions (Y offset from center)
    positions: {
        top: -200,        // Labels, tags above main content
        aboveCenter: -80, // Secondary headlines
        center: 0,        // Main content
        belowCenter: 80,  // Descriptions
        bottom: 160,      // CTAs, secondary info
    },

    // Gaps between elements
    gap: {
        xs: 12,
        sm: 20,
        md: 32,
        lg: 48,
        xl: 72,
    },

    // Card/component padding
    padding: {
        sm: "12px 20px",
        md: "16px 28px",
        lg: "24px 40px",
    },
} as const;

// ============================================
// ANIMATION TIMING
// ============================================
export const ANIMATION = {
    // Spring configurations
    spring: {
        // Snappy entrance (UI elements, text)
        snappy: { damping: 15, stiffness: 120 },

        // Smooth entrance (larger elements)
        smooth: { damping: 20, stiffness: 80 },

        // Bouncy (emojis, playful elements)
        bouncy: { damping: 10, stiffness: 100 },

        // Quick exit
        exit: { damping: 20, stiffness: 150 },
    },

    // Standard durations (in frames at 30fps)
    duration: {
        // How long an element takes to enter
        enter: 20,

        // How long an element takes to exit
        exit: 15,

        // Buffer between sections (exit completes + buffer before next enter)
        sectionBuffer: 20,

        // Stagger delay between sequential elements
        stagger: 8,
    },
} as const;

// ============================================
// DECORATIVE ELEMENTS
// ============================================
export const DECORATIVE = {
    // Emoji sizing (relative to canvas 1920x1080)
    emoji: {
        small: 40,      // Subtle accents
        medium: 56,     // Standard decorative
        large: 72,      // Emphasis
        hero: 96,       // Hero sections only
    },

    /**
     * SAFE ZONES - Where decorative elements CAN be placed
     * Text occupies roughly: X: ±400px, Y: -180 to +180
     *
     * Emojis/shapes must be placed in these safe areas:
     * - LEFT ZONE:   x < -450 (with 10px+ buffer from text edge)
     * - RIGHT ZONE:  x > +450
     * - TOP ZONE:    y < -220 (above all text including tags)
     * - BOTTOM ZONE: y > +200 (below descriptions)
     *
     * CORNERS are safest (combine X and Y extremes)
     */
    safeZones: {
        // Minimum X distance from center (text width buffer + 10px gap)
        minX: 450,
        // Y range where text typically appears
        textYMin: -180,
        textYMax: 180,
        // Safe Y positions (outside text zone)
        safeYTop: -220,
        safeYBottom: 200,
    },

    // Pre-defined safe positions for quick placement
    // Format: [x, y] - use these as starting points
    safePositions: {
        topLeft: [-520, -240],
        topRight: [520, -240],
        bottomLeft: [-520, 260],
        bottomRight: [520, 260],
        farLeft: [-580, 0],
        farRight: [580, 0],
        cornerTL: [-480, -200],
        cornerTR: [480, -200],
        cornerBL: [-480, 220],
        cornerBR: [480, 220],
    },

    // Z-index layers
    zIndex: {
        background: 0,       // Grid, gradients
        decorativeBehind: 1, // Shapes/emojis behind text
        content: 10,         // Text, cards
        decorativeFront: 20, // Emojis/shapes in front (use sparingly)
    },

    // Floating shapes (alternatives to emojis)
    shapes: {
        circle: {
            sizes: [16, 24, 32, 48],
            opacity: 0.15,
        },
        dot: {
            sizes: [8, 12, 16],
            opacity: 0.3,
        },
        ring: {
            sizes: [40, 60, 80],
            strokeWidth: 2,
            opacity: 0.2,
        },
        gradient: {
            blur: 100,
            opacity: 0.1,
        },
    },
} as const;

// ============================================
// COMPONENT STYLES
// ============================================
export const COMPONENTS = {
    // Benefit/Feature cards
    card: {
        backgroundColor: COLORS.white,
        border: `2px solid rgba(87, 13, 248, 0.15)`,
        borderRadius: 16,
        boxShadow: "0 8px 32px rgba(87, 13, 248, 0.1)",
        padding: SPACING.padding.md,
        gap: 16,
        emoji: {
            size: 36,  // Card emojis are smaller
        },
        text: {
            ...TYPOGRAPHY.body,
            color: COLORS.black,
        },
    },

    // Animated underlines
    line: {
        height: 4,
        borderRadius: 2,
        color: COLORS.primary,
    },

    // Tag/pill badges
    tag: {
        padding: "10px 24px",
        backgroundColor: `rgba(87, 13, 248, 0.08)`,
        border: `1.5px solid rgba(87, 13, 248, 0.2)`,
        borderRadius: 9999,
        text: {
            ...TYPOGRAPHY.label,
            color: COLORS.primary,
        },
    },
} as const;

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Get typography style object for React inline styles
 */
export const getTextStyle = (
    variant: keyof typeof TYPOGRAPHY,
    color: string = COLORS.black
): React.CSSProperties => ({
    fontSize: TYPOGRAPHY[variant].fontSize,
    fontWeight: TYPOGRAPHY[variant].fontWeight,
    letterSpacing: TYPOGRAPHY[variant].letterSpacing,
    lineHeight: TYPOGRAPHY[variant].lineHeight,
    color,
});

/**
 * Calculate Y position for consistent vertical layout
 */
export const getYPosition = (
    position: keyof typeof SPACING.positions
): number => SPACING.positions[position];
