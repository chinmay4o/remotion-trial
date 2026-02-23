/**
 * SCRIPT SCHEMA
 * =============
 * Defines the structure for video scripts.
 * Claude generates the script, Gemini generates the video code.
 *
 * Scene Types:
 * - hook: Attention-grabbing opening (problem statement)
 * - intro: Brand/product introduction
 * - feature: Feature showcase with browser/dashboard
 * - product: Product showcase with phone mockup
 * - benefits: Multiple benefits with icon grid
 * - proof: Social proof with metrics
 * - cta: Call to action
 */

// Scene types following the motion graphics spec
export type SceneType =
    | "hook"      // Bold statement, framed text, kinetic animation
    | "intro"     // Brand reveal, elegant entrance
    | "feature"   // Browser mockup + text (55/40 split)
    | "product"   // Phone mockup centered
    | "benefits"  // Icon grid with headline
    | "proof"     // Metrics/stats display
    | "cta";      // Call to action with glow

// Metric for social proof scenes
export interface Metric {
    value: string;
    label: string;
}

// Individual scene definition
export interface Scene {
    type: SceneType;
    durationInSeconds: number;
    text: string;
    subText?: string;
    mediaUrl?: string;          // Screenshot URL for mockups
    logoUrl?: string;           // Logo URL for intro scenes
    icons?: string[];           // Custom icons for benefits scenes
    metrics?: Metric[];         // Metrics for proof scenes
    brandName?: string;         // Override brand name
    primaryColor?: string;      // Override primary color
}

// Brand configuration (can be at script level or scene level)
export interface BrandConfig {
    name: string;
    primaryColor: string;
    secondaryColor?: string;
    logoUrl?: string;
    tagline?: string;
}

// Complete script definition
export interface Script {
    title: string;
    fps: number;
    brand: BrandConfig;
    bgAudioUrl?: string;
    scenes: Scene[];
}

/**
 * Example script demonstrating the new system
 * This follows the motion graphics spec:
 * - 35% HIGH VISUAL (feature, product, benefits)
 * - 40% MEDIUM VISUAL (proof with metrics)
 * - 25% KINETIC TEXT (hook, intro, cta)
 */
export const exampleScript: Script = {
    title: "Superlinks Demo",
    fps: 30,
    brand: {
        name: "Superlinks",
        primaryColor: "#F56B3D",
        tagline: "Turn Knowledge Into Income",
    },
    scenes: [
        // ACT 1: HOOK (Kinetic Text - 25%)
        {
            type: "hook",
            durationInSeconds: 2.5,
            text: "Struggling to monetize your expertise?",
            brandName: "Superlinks",
            primaryColor: "#F56B3D",
        },
        {
            type: "hook",
            durationInSeconds: 2,
            text: "Hours creating content. Zero revenue.",
            brandName: "Superlinks",
            primaryColor: "#F56B3D",
        },

        // ACT 2: INTRO (Kinetic Text - 25%)
        {
            type: "intro",
            durationInSeconds: 3,
            text: "Superlinks",
            subText: "Turn Knowledge Into Income",
            brandName: "Superlinks",
            primaryColor: "#F56B3D",
        },

        // ACT 3: FEATURES (High Visual - 35%)
        {
            type: "feature",
            durationInSeconds: 3,
            text: "AI-Powered Course Creation",
            subText: "Generate complete courses from your ideas in seconds.",
            brandName: "Superlinks",
            primaryColor: "#F56B3D",
        },
        {
            type: "product",
            durationInSeconds: 2.5,
            text: "Beautiful on Every Device",
            subText: "Mobile-first design",
            brandName: "Superlinks",
            primaryColor: "#F56B3D",
        },
        {
            type: "benefits",
            durationInSeconds: 3,
            text: "Everything You Need",
            icons: ["⚡", "🎯", "💰", "🚀", "✨", "📊"],
            brandName: "Superlinks",
            primaryColor: "#F56B3D",
        },

        // ACT 4: PROOF (Medium Visual - 40%)
        {
            type: "proof",
            durationInSeconds: 3,
            text: "Trusted by Creators",
            metrics: [
                { value: "10K+", label: "Creators" },
                { value: "$2M+", label: "Earned" },
                { value: "4.9", label: "Rating" },
            ],
            brandName: "Superlinks",
            primaryColor: "#F56B3D",
        },

        // ACT 5: CTA (Kinetic Text - 25%)
        {
            type: "cta",
            durationInSeconds: 3,
            text: "Start Monetizing Today",
            subText: "superlinks.ai",
            brandName: "Superlinks",
            primaryColor: "#F56B3D",
        },
    ],
};

/**
 * Helper to calculate total video duration
 */
export function calculateTotalDuration(script: Script): number {
    return script.scenes.reduce((acc, scene) => acc + scene.durationInSeconds, 0);
}

/**
 * Helper to calculate total frames
 */
export function calculateTotalFrames(script: Script): number {
    return Math.round(calculateTotalDuration(script) * script.fps);
}
