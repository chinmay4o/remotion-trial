/**
 * MOMENT TYPES
 * ============
 * Defines moments by emotional intent rather than content type.
 * This is the core of storytelling-driven video generation.
 *
 * Unlike "section types" (Intro, Feature, CTA), moments are defined
 * by what the viewer should FEEL, not what content is being shown.
 */

// ============================================
// MOMENT TYPE DEFINITIONS
// ============================================

/**
 * Moment types based on storytelling beats
 */
export type MomentType =
    // Tension builders - create anticipation
    | "tension"      // Build anticipation, unresolved state
    | "conflict"     // Show the struggle, the pain
    | "question"     // Pose a challenge, make viewer think

    // Release moments - resolve tension
    | "revelation"   // The "aha" moment, solution appears
    | "relief"       // Tension resolves, answer is clear
    | "celebration"  // Achievement, success, joy

    // Connection moments - build relationship
    | "empathy"      // "We understand you"
    | "trust"        // Credibility, proof, social validation
    | "belonging"    // "You're one of us"

    // Action moments - drive behavior
    | "urgency"      // Time-sensitive, act now
    | "invitation"   // Welcoming, open door
    | "transformation" // Before/after, change state

    // Pacing moments - control rhythm
    | "pause"        // Breathing room, let it sink in
    | "acceleration" // Speed up, build momentum
    | "impact";      // Single powerful statement

// ============================================
// MOMENT METADATA
// ============================================

export interface MomentMetadata {
    type: MomentType;
    description: string;
    emotion: "positive" | "negative" | "neutral" | "mixed";
    energy: "low" | "medium" | "high";
    suggestedDuration: { min: number; max: number }; // seconds
    visualApproaches: string[];
    colorMood: "dark" | "muted" | "bright" | "vibrant";
}

export const MOMENT_METADATA: Record<MomentType, MomentMetadata> = {
    // Tension builders
    tension: {
        type: "tension",
        description: "Build anticipation, unresolved state",
        emotion: "mixed",
        energy: "medium",
        suggestedDuration: { min: 2, max: 4 },
        visualApproaches: ["slow-reveal", "partial-info", "building-elements", "countdown"],
        colorMood: "muted",
    },
    conflict: {
        type: "conflict",
        description: "Show the struggle, the pain point",
        emotion: "negative",
        energy: "medium",
        suggestedDuration: { min: 3, max: 5 },
        visualApproaches: ["scattered-chaos", "tangled-lines", "weight-pressing", "multiple-pain-points"],
        colorMood: "dark",
    },
    question: {
        type: "question",
        description: "Pose a challenge, make viewer think",
        emotion: "neutral",
        energy: "low",
        suggestedDuration: { min: 2, max: 3 },
        visualApproaches: ["question-mark", "empty-space", "spotlight", "mystery-reveal"],
        colorMood: "muted",
    },

    // Release moments
    revelation: {
        type: "revelation",
        description: "The aha moment, solution appears",
        emotion: "positive",
        energy: "high",
        suggestedDuration: { min: 3, max: 5 },
        visualApproaches: ["lightbulb-flash", "curtain-pull", "fog-clearing", "pieces-assembling", "expansion-burst"],
        colorMood: "bright",
    },
    relief: {
        type: "relief",
        description: "Tension resolves, answer is clear",
        emotion: "positive",
        energy: "medium",
        suggestedDuration: { min: 2, max: 4 },
        visualApproaches: ["breath-out", "settling", "clarity", "simplification"],
        colorMood: "bright",
    },
    celebration: {
        type: "celebration",
        description: "Achievement, success, joy",
        emotion: "positive",
        energy: "high",
        suggestedDuration: { min: 3, max: 5 },
        visualApproaches: ["confetti-burst", "expansion-rings", "trophy-reveal", "color-explosion", "fireworks"],
        colorMood: "vibrant",
    },

    // Connection moments
    empathy: {
        type: "empathy",
        description: "We understand you",
        emotion: "mixed",
        energy: "low",
        suggestedDuration: { min: 3, max: 4 },
        visualApproaches: ["soft-approach", "human-elements", "relatable-icons", "warm-colors"],
        colorMood: "muted",
    },
    trust: {
        type: "trust",
        description: "Credibility, proof, social validation",
        emotion: "positive",
        energy: "medium",
        suggestedDuration: { min: 3, max: 5 },
        visualApproaches: ["testimonial-cards", "logos", "numbers", "checkmarks", "badges"],
        colorMood: "bright",
    },
    belonging: {
        type: "belonging",
        description: "You're one of us",
        emotion: "positive",
        energy: "medium",
        suggestedDuration: { min: 2, max: 4 },
        visualApproaches: ["community-feel", "together-elements", "group-icons", "inclusive-language"],
        colorMood: "bright",
    },

    // Action moments
    urgency: {
        type: "urgency",
        description: "Time-sensitive, act now",
        emotion: "mixed",
        energy: "high",
        suggestedDuration: { min: 2, max: 3 },
        visualApproaches: ["countdown", "pulsing", "bold-cta", "limited-offer", "flashing"],
        colorMood: "vibrant",
    },
    invitation: {
        type: "invitation",
        description: "Welcoming, open door",
        emotion: "positive",
        energy: "medium",
        suggestedDuration: { min: 3, max: 5 },
        visualApproaches: ["open-gesture", "welcoming", "soft-cta", "path-forward", "door-opening"],
        colorMood: "bright",
    },
    transformation: {
        type: "transformation",
        description: "Before/after, change state",
        emotion: "positive",
        energy: "high",
        suggestedDuration: { min: 4, max: 6 },
        visualApproaches: ["split-screen", "morph", "before-after", "evolution", "metamorphosis"],
        colorMood: "bright",
    },

    // Pacing moments
    pause: {
        type: "pause",
        description: "Breathing room, let it sink in",
        emotion: "neutral",
        energy: "low",
        suggestedDuration: { min: 1, max: 2 },
        visualApproaches: ["white-space", "single-element", "slow-motion", "fade-hold"],
        colorMood: "muted",
    },
    acceleration: {
        type: "acceleration",
        description: "Speed up, build momentum",
        emotion: "positive",
        energy: "high",
        suggestedDuration: { min: 2, max: 4 },
        visualApproaches: ["rapid-sequence", "multiple-elements", "building-speed", "cascade"],
        colorMood: "vibrant",
    },
    impact: {
        type: "impact",
        description: "Single powerful statement",
        emotion: "positive",
        energy: "high",
        suggestedDuration: { min: 2, max: 3 },
        visualApproaches: ["bold-text", "screen-shake", "zoom-impact", "stark-contrast", "full-screen-word"],
        colorMood: "vibrant",
    },
};

// ============================================
// NARRATIVE ARCS
// ============================================

/**
 * Pre-defined story arcs (guides, not prescriptions)
 * These suggest moment sequences but should be adapted per product
 */
export const NARRATIVE_ARCS = {
    // Classic problem-solution journey
    "hero-journey": ["empathy", "conflict", "tension", "revelation", "transformation", "celebration"] as MomentType[],

    // Direct value proposition
    "value-first": ["impact", "revelation", "trust", "invitation"] as MomentType[],

    // Curiosity-driven
    "mystery": ["question", "tension", "tension", "revelation", "relief"] as MomentType[],

    // Social proof heavy
    "testimonial": ["empathy", "trust", "trust", "belonging", "invitation"] as MomentType[],

    // Urgency-driven
    "limited-time": ["impact", "urgency", "revelation", "urgency", "invitation"] as MomentType[],

    // Feature showcase
    "capability": ["revelation", "acceleration", "acceleration", "trust", "celebration"] as MomentType[],

    // Transformation story
    "before-after": ["empathy", "conflict", "transformation", "celebration", "invitation"] as MomentType[],

    // Quick promo
    "quick-hit": ["impact", "revelation", "invitation"] as MomentType[],
};

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Get metadata for a moment type
 */
export function getMomentMetadata(type: MomentType): MomentMetadata {
    return MOMENT_METADATA[type];
}

/**
 * Get suggested visual approaches for a moment
 */
export function getVisualApproaches(type: MomentType): string[] {
    return MOMENT_METADATA[type].visualApproaches;
}

/**
 * Get a narrative arc by name
 */
export function getNarrativeArc(name: keyof typeof NARRATIVE_ARCS): MomentType[] {
    return NARRATIVE_ARCS[name];
}

/**
 * Calculate total duration for an arc
 */
export function calculateArcDuration(arc: MomentType[]): { min: number; max: number } {
    return arc.reduce(
        (total, moment) => {
            const metadata = MOMENT_METADATA[moment];
            return {
                min: total.min + metadata.suggestedDuration.min,
                max: total.max + metadata.suggestedDuration.max,
            };
        },
        { min: 0, max: 0 }
    );
}

/**
 * Suggest an arc based on video duration and purpose
 */
export function suggestArc(
    durationSeconds: number,
    purpose: "launch" | "feature" | "testimonial" | "promo" | "tutorial"
): keyof typeof NARRATIVE_ARCS {
    if (durationSeconds < 20) return "quick-hit";
    if (purpose === "testimonial") return "testimonial";
    if (purpose === "feature") return "capability";
    if (durationSeconds > 45) return "hero-journey";
    return "value-first";
}
