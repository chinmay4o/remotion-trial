/**
 * STORYMOTION PRIMITIVES
 * ======================
 * Advanced animation primitives for premium motion graphics.
 * These are the building blocks for storytelling-driven videos.
 */

export {
    KineticText,
    WaveText,
    CascadeText,
    TypewriterText,
    ScatterText,
    GlitchText,
    type KineticMode,
    type KineticTextProps,
} from "./KineticText";

export {
    ClipPathReveal,
    WipeReveal,
    CircleReveal,
    DiagonalReveal,
    BlindsReveal,
    type RevealType,
    type Direction,
    type ClipPathRevealProps,
} from "./ClipPathReveal";

export {
    SVGPathAnimator,
    DrawingUnderline,
    DrawingCheckmark,
    DrawingArrow,
    PATHS,
    type DrawMode,
    type SVGPathAnimatorProps,
} from "./SVGPathAnimator";

export {
    Transform3D,
    CardFlip,
    TiltReveal,
    FloatingCard,
    SpinningElement,
    type Transform3DMode,
    type Transform3DProps,
} from "./Transform3D";

export {
    ColorAnimator,
    GradientBackground,
    GradientText,
    PulsingGlow,
    ShimmerEffect,
    ColorMorph,
    type ColorAnimationMode,
    type ColorAnimatorProps,
} from "./ColorAnimator";
