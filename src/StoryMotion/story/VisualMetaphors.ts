/**
 * VISUAL METAPHORS
 * ================
 * Map abstract concepts to concrete visual treatments.
 * This helps translate product benefits and features into
 * compelling visual representations.
 */

// ============================================
// CONCEPT TO VISUAL MAPPING
// ============================================

export interface VisualTreatment {
    name: string;
    description: string;
    components: string[];
    animation: string;
    colorScheme: "warm" | "cool" | "neutral" | "vibrant";
}

export const VISUAL_METAPHORS: Record<string, VisualTreatment[]> = {
    // Speed & Performance
    speed: [
        {
            name: "racing-lines",
            description: "Horizontal lines streaking past",
            components: ["SVGPathAnimator", "KineticText:cascade"],
            animation: "fast-draw",
            colorScheme: "vibrant",
        },
        {
            name: "blur-streak",
            description: "Motion blur trailing effect",
            components: ["Transform3D", "ClipPathReveal:wipe"],
            animation: "rapid-wipe",
            colorScheme: "cool",
        },
        {
            name: "countdown",
            description: "Numbers ticking down fast",
            components: ["KineticText:typewriter"],
            animation: "rapid-sequence",
            colorScheme: "vibrant",
        },
    ],

    // Growth & Scale
    growth: [
        {
            name: "ascending-graph",
            description: "Line graph drawing upward",
            components: ["SVGPathAnimator:draw"],
            animation: "draw-upward",
            colorScheme: "warm",
        },
        {
            name: "expansion-rings",
            description: "Concentric circles expanding outward",
            components: ["ClipPathReveal:circle"],
            animation: "expand-pulse",
            colorScheme: "vibrant",
        },
        {
            name: "stacking-blocks",
            description: "Elements stacking on top of each other",
            components: ["KineticText:cascade"],
            animation: "stack-up",
            colorScheme: "cool",
        },
    ],

    // Problems & Pain
    chaos: [
        {
            name: "scattered-elements",
            description: "Elements in random disarray",
            components: ["KineticText:scatter"],
            animation: "random-scatter",
            colorScheme: "neutral",
        },
        {
            name: "tangled-lines",
            description: "Overlapping, messy lines",
            components: ["SVGPathAnimator"],
            animation: "chaotic-draw",
            colorScheme: "neutral",
        },
        {
            name: "noise-static",
            description: "Visual noise and interference",
            components: ["KineticText:glitch"],
            animation: "glitch-flicker",
            colorScheme: "neutral",
        },
    ],

    struggle: [
        {
            name: "weight-pressing",
            description: "Elements being pushed down",
            components: ["Transform3D"],
            animation: "press-down",
            colorScheme: "neutral",
        },
        {
            name: "maze-pattern",
            description: "Complex, confusing paths",
            components: ["SVGPathAnimator"],
            animation: "maze-trace",
            colorScheme: "neutral",
        },
    ],

    // Solutions & Clarity
    clarity: [
        {
            name: "fog-lifting",
            description: "Blur clearing to sharp focus",
            components: ["ClipPathReveal:circle"],
            animation: "blur-to-sharp",
            colorScheme: "cool",
        },
        {
            name: "path-illuminating",
            description: "Light revealing the way",
            components: ["SVGPathAnimator:trace", "ClipPathReveal:wipe"],
            animation: "light-trace",
            colorScheme: "warm",
        },
        {
            name: "pieces-assembling",
            description: "Scattered elements coming together",
            components: ["KineticText:scatter"],
            animation: "assemble",
            colorScheme: "vibrant",
        },
    ],

    order: [
        {
            name: "grid-forming",
            description: "Elements snapping into grid",
            components: ["Transform3D", "KineticText:bounce"],
            animation: "snap-to-grid",
            colorScheme: "cool",
        },
        {
            name: "sorting-cascade",
            description: "Elements sorting themselves",
            components: ["KineticText:cascade"],
            animation: "sort-animation",
            colorScheme: "cool",
        },
    ],

    // Connection & Integration
    connect: [
        {
            name: "lines-linking",
            description: "Lines drawing between points",
            components: ["SVGPathAnimator:draw"],
            animation: "connect-points",
            colorScheme: "warm",
        },
        {
            name: "puzzle-pieces",
            description: "Pieces fitting together",
            components: ["Transform3D", "ClipPathReveal:polygon"],
            animation: "puzzle-fit",
            colorScheme: "vibrant",
        },
        {
            name: "bridge-forming",
            description: "Bridge building between sides",
            components: ["SVGPathAnimator:draw", "SplitScreen"],
            animation: "bridge-draw",
            colorScheme: "cool",
        },
    ],

    // Success & Achievement
    success: [
        {
            name: "checkmark-draw",
            description: "Checkmark drawing itself",
            components: ["SVGPathAnimator:draw"],
            animation: "check-complete",
            colorScheme: "warm",
        },
        {
            name: "trophy-reveal",
            description: "Trophy appearing with fanfare",
            components: ["ClipPathReveal:circle", "KineticText:bounce"],
            animation: "reveal-celebration",
            colorScheme: "vibrant",
        },
        {
            name: "confetti-burst",
            description: "Celebration particles exploding",
            components: ["KineticText:scatter"],
            animation: "burst-out",
            colorScheme: "vibrant",
        },
    ],

    // Technology & AI
    tech: [
        {
            name: "circuit-trace",
            description: "Circuit board pattern drawing",
            components: ["SVGPathAnimator:trace"],
            animation: "circuit-flow",
            colorScheme: "cool",
        },
        {
            name: "data-stream",
            description: "Data flowing through lines",
            components: ["KineticText:wave", "SVGPathAnimator"],
            animation: "data-pulse",
            colorScheme: "cool",
        },
        {
            name: "neural-network",
            description: "Connected nodes lighting up",
            components: ["SVGPathAnimator:draw"],
            animation: "network-activate",
            colorScheme: "vibrant",
        },
    ],

    // Money & Value
    money: [
        {
            name: "coins-stacking",
            description: "Coins piling up",
            components: ["KineticText:cascade"],
            animation: "stack-coins",
            colorScheme: "warm",
        },
        {
            name: "growth-chart",
            description: "Revenue chart climbing",
            components: ["SVGPathAnimator:draw"],
            animation: "chart-climb",
            colorScheme: "warm",
        },
    ],

    // Time & Efficiency
    time: [
        {
            name: "clock-speedup",
            description: "Clock hands spinning fast",
            components: ["Transform3D"],
            animation: "spin-accelerate",
            colorScheme: "neutral",
        },
        {
            name: "hourglass-flip",
            description: "Hourglass animation",
            components: ["Transform3D", "SVGPathAnimator"],
            animation: "flip-flow",
            colorScheme: "neutral",
        },
    ],
};

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Get visual treatments for a concept
 */
export function getTreatmentsForConcept(concept: string): VisualTreatment[] {
    return VISUAL_METAPHORS[concept] || [];
}

/**
 * Get all available concepts
 */
export function getAvailableConcepts(): string[] {
    return Object.keys(VISUAL_METAPHORS);
}

/**
 * Suggest a treatment based on concept and mood
 */
export function suggestTreatment(
    concept: string,
    preferredMood: "warm" | "cool" | "neutral" | "vibrant"
): VisualTreatment | null {
    const treatments = VISUAL_METAPHORS[concept];
    if (!treatments || treatments.length === 0) return null;

    // Try to find matching mood
    const matching = treatments.find((t) => t.colorScheme === preferredMood);
    return matching || treatments[0];
}

/**
 * Map product features to visual concepts
 */
export function mapFeatureToConCept(featureKeywords: string[]): string[] {
    const conceptMapping: Record<string, string[]> = {
        fast: ["speed"],
        quick: ["speed"],
        instant: ["speed"],
        grow: ["growth"],
        scale: ["growth"],
        expand: ["growth"],
        easy: ["clarity"],
        simple: ["clarity", "order"],
        organize: ["order"],
        connect: ["connect"],
        integrate: ["connect"],
        sync: ["connect"],
        ai: ["tech"],
        automate: ["tech"],
        smart: ["tech"],
        save: ["time", "money"],
        earn: ["money", "success"],
        revenue: ["money", "growth"],
        success: ["success"],
        achieve: ["success"],
    };

    const concepts: Set<string> = new Set();
    featureKeywords.forEach((keyword) => {
        const lower = keyword.toLowerCase();
        Object.entries(conceptMapping).forEach(([key, values]) => {
            if (lower.includes(key)) {
                values.forEach((v) => concepts.add(v));
            }
        });
    });

    return Array.from(concepts);
}
