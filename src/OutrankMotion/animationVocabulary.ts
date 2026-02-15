/**
 * ANIMATION VOCABULARY
 * ====================
 * Complete animation library for SaaS demo videos.
 * Each animation has enter and exit variants with appropriate spring configs.
 */

import { spring, SpringConfig } from "remotion";

// ============================================
// TYPES
// ============================================

export type EnterAnimation =
    | "scaleIn"
    | "scaleInSubtle"
    | "slideUp"
    | "slideDown"
    | "slideLeft"
    | "slideRight"
    | "fadeIn"
    | "fadeBlur"
    | "popBounce"
    | "expand"
    | "typeReveal";

export type ExitAnimation =
    | "fadeUp"
    | "fadeDown"
    | "shrink"
    | "collapse"
    | "blur"
    | "slideOutLeft"
    | "slideOutRight"
    | "hold";

export interface AnimationState {
    scale: number;
    opacity: number;
    translateX: number;
    translateY: number;
    rotation: number;
    blur: number;
}

export type ContentType =
    | "headline"
    | "body"
    | "tag"
    | "icon"
    | "card"
    | "decorative"
    | "cta";

export type Emotion = "positive" | "negative" | "neutral";

// ============================================
// SPRING CONFIGURATIONS
// ============================================

export const SPRING_CONFIGS: Record<string, Partial<SpringConfig>> = {
    // Enter animations
    bouncy: { damping: 10, stiffness: 100 },
    smooth: { damping: 20, stiffness: 80 },
    snappy: { damping: 15, stiffness: 120 },
    slow: { damping: 25, stiffness: 50 },
    veryBouncy: { damping: 8, stiffness: 120 },

    // Exit animations
    exit: { damping: 20, stiffness: 150 },
    quickExit: { damping: 25, stiffness: 180 },
};

// ============================================
// ENTER ANIMATION FUNCTIONS
// ============================================

const createEnterAnimation = (
    frame: number,
    startFrame: number,
    fps: number,
    config: Partial<SpringConfig>
): number => {
    if (frame < startFrame) return 0;
    return spring({
        frame: frame - startFrame,
        fps,
        config,
    });
};

export const enterAnimations: Record<
    EnterAnimation,
    (frame: number, startFrame: number, fps: number) => AnimationState
> = {
    // Scale 0→1 with bounce - Headlines, primary content
    scaleIn: (frame, startFrame, fps) => {
        const progress = createEnterAnimation(frame, startFrame, fps, SPRING_CONFIGS.bouncy);
        return {
            scale: progress,
            opacity: progress,
            translateX: 0,
            translateY: (1 - progress) * 30,
            rotation: 0,
            blur: 0,
        };
    },

    // Scale 0.9→1 gently - Secondary content, cards
    scaleInSubtle: (frame, startFrame, fps) => {
        const progress = createEnterAnimation(frame, startFrame, fps, SPRING_CONFIGS.smooth);
        return {
            scale: 0.9 + progress * 0.1,
            opacity: progress,
            translateX: 0,
            translateY: (1 - progress) * 15,
            rotation: 0,
            blur: 0,
        };
    },

    // Y: +80→0 - Body text, descriptions
    slideUp: (frame, startFrame, fps) => {
        const progress = createEnterAnimation(frame, startFrame, fps, SPRING_CONFIGS.snappy);
        return {
            scale: 1,
            opacity: progress,
            translateX: 0,
            translateY: (1 - progress) * 80,
            rotation: 0,
            blur: 0,
        };
    },

    // Y: -60→0 - Tags, labels from top
    slideDown: (frame, startFrame, fps) => {
        const progress = createEnterAnimation(frame, startFrame, fps, SPRING_CONFIGS.snappy);
        return {
            scale: 1,
            opacity: progress,
            translateX: 0,
            translateY: (1 - progress) * -60,
            rotation: 0,
            blur: 0,
        };
    },

    // X: +100→0 - List items (alternate)
    slideLeft: (frame, startFrame, fps) => {
        const progress = createEnterAnimation(frame, startFrame, fps, SPRING_CONFIGS.snappy);
        return {
            scale: 1,
            opacity: progress,
            translateX: (1 - progress) * 100,
            translateY: 0,
            rotation: 0,
            blur: 0,
        };
    },

    // X: -100→0 - List items (alternate)
    slideRight: (frame, startFrame, fps) => {
        const progress = createEnterAnimation(frame, startFrame, fps, SPRING_CONFIGS.snappy);
        return {
            scale: 1,
            opacity: progress,
            translateX: (1 - progress) * -100,
            translateY: 0,
            rotation: 0,
            blur: 0,
        };
    },

    // Opacity only - Background elements
    fadeIn: (frame, startFrame, fps) => {
        const progress = createEnterAnimation(frame, startFrame, fps, SPRING_CONFIGS.slow);
        return {
            scale: 1,
            opacity: progress,
            translateX: 0,
            translateY: 0,
            rotation: 0,
            blur: 0,
        };
    },

    // Opacity + blur dissolve - Decorative elements
    fadeBlur: (frame, startFrame, fps) => {
        const progress = createEnterAnimation(frame, startFrame, fps, SPRING_CONFIGS.slow);
        return {
            scale: 1,
            opacity: progress,
            translateX: 0,
            translateY: 0,
            rotation: 0,
            blur: (1 - progress) * 10,
        };
    },

    // Scale with overshoot - Success icons, positive moments
    popBounce: (frame, startFrame, fps) => {
        const progress = createEnterAnimation(frame, startFrame, fps, SPRING_CONFIGS.veryBouncy);
        return {
            scale: progress,
            opacity: Math.min(progress * 1.5, 1),
            translateX: 0,
            translateY: (1 - progress) * 40,
            rotation: (1 - progress) * -15,
            blur: 0,
        };
    },

    // Scale 0.5→1 + spread - Reveals, "aha" moments
    expand: (frame, startFrame, fps) => {
        const progress = createEnterAnimation(frame, startFrame, fps, SPRING_CONFIGS.smooth);
        return {
            scale: 0.5 + progress * 0.5,
            opacity: progress,
            translateX: 0,
            translateY: (1 - progress) * 20,
            rotation: 0,
            blur: 0,
        };
    },

    // Width reveal - Text meant to be read
    // Note: typeReveal uses clipPath instead of transform
    // Components should handle this specially by calling createEnterAnimation directly
    typeReveal: (_frame, _startFrame, _fps) => {
        return {
            scale: 1,
            opacity: 1,
            translateX: 0,
            translateY: 0,
            rotation: 0,
            blur: 0,
        };
    },
};

// ============================================
// EXIT ANIMATION FUNCTIONS
// ============================================

const createExitAnimation = (
    frame: number,
    exitFrame: number,
    fps: number,
    config: Partial<SpringConfig>
): number => {
    if (frame < exitFrame) return 0;
    return spring({
        frame: frame - exitFrame,
        fps,
        config,
    });
};

export const exitAnimations: Record<
    ExitAnimation,
    (frame: number, exitFrame: number, fps: number) => AnimationState
> = {
    // Y: 0→-50, opacity out - Standard exit
    fadeUp: (frame, exitFrame, fps) => {
        const progress = createExitAnimation(frame, exitFrame, fps, SPRING_CONFIGS.exit);
        return {
            scale: 1 - progress * 0.1,
            opacity: 1 - progress,
            translateX: 0,
            translateY: -progress * 50,
            rotation: 0,
            blur: 0,
        };
    },

    // Y: 0→+50, opacity out - Dismissed content
    fadeDown: (frame, exitFrame, fps) => {
        const progress = createExitAnimation(frame, exitFrame, fps, SPRING_CONFIGS.exit);
        return {
            scale: 1 - progress * 0.1,
            opacity: 1 - progress,
            translateX: 0,
            translateY: progress * 50,
            rotation: 0,
            blur: 0,
        };
    },

    // Scale 1→0 - Icons, small elements
    shrink: (frame, exitFrame, fps) => {
        const progress = createExitAnimation(frame, exitFrame, fps, SPRING_CONFIGS.quickExit);
        return {
            scale: 1 - progress,
            opacity: 1 - progress,
            translateX: 0,
            translateY: 0,
            rotation: progress * 10,
            blur: 0,
        };
    },

    // Fast scale + opacity - Problem statements
    collapse: (frame, exitFrame, fps) => {
        const progress = createExitAnimation(frame, exitFrame, fps, SPRING_CONFIGS.quickExit);
        return {
            scale: 1 - progress * 0.3,
            opacity: 1 - progress,
            translateX: 0,
            translateY: progress * 30,
            rotation: 0,
            blur: 0,
        };
    },

    // Blur + opacity - Soft transitions
    blur: (frame, exitFrame, fps) => {
        const progress = createExitAnimation(frame, exitFrame, fps, SPRING_CONFIGS.slow);
        return {
            scale: 1,
            opacity: 1 - progress,
            translateX: 0,
            translateY: 0,
            rotation: 0,
            blur: progress * 15,
        };
    },

    // X: 0→-200 - Making room for next
    slideOutLeft: (frame, exitFrame, fps) => {
        const progress = createExitAnimation(frame, exitFrame, fps, SPRING_CONFIGS.exit);
        return {
            scale: 1,
            opacity: 1 - progress,
            translateX: -progress * 200,
            translateY: 0,
            rotation: 0,
            blur: 0,
        };
    },

    // X: 0→+200 - Making room for next
    slideOutRight: (frame, exitFrame, fps) => {
        const progress = createExitAnimation(frame, exitFrame, fps, SPRING_CONFIGS.exit);
        return {
            scale: 1,
            opacity: 1 - progress,
            translateX: progress * 200,
            translateY: 0,
            rotation: 0,
            blur: 0,
        };
    },

    // No animation - Final CTA stays
    hold: () => ({
        scale: 1,
        opacity: 1,
        translateX: 0,
        translateY: 0,
        rotation: 0,
        blur: 0,
    }),
};

// ============================================
// ANIMATION SELECTION HELPER
// ============================================

interface AnimationSelection {
    enter: EnterAnimation;
    exit: ExitAnimation;
}

/**
 * Select appropriate animations based on content type and emotion
 */
export function selectAnimation(
    contentType: ContentType,
    emotion: Emotion = "neutral"
): AnimationSelection {
    const selections: Record<ContentType, Record<Emotion, AnimationSelection>> = {
        headline: {
            positive: { enter: "scaleIn", exit: "fadeUp" },
            negative: { enter: "slideUp", exit: "collapse" },
            neutral: { enter: "scaleIn", exit: "fadeUp" },
        },
        body: {
            positive: { enter: "slideUp", exit: "fadeUp" },
            negative: { enter: "slideUp", exit: "fadeDown" },
            neutral: { enter: "slideUp", exit: "fadeUp" },
        },
        tag: {
            positive: { enter: "slideDown", exit: "fadeUp" },
            negative: { enter: "slideDown", exit: "fadeUp" },
            neutral: { enter: "slideDown", exit: "fadeUp" },
        },
        icon: {
            positive: { enter: "popBounce", exit: "shrink" },
            negative: { enter: "fadeIn", exit: "blur" },
            neutral: { enter: "scaleIn", exit: "shrink" },
        },
        card: {
            positive: { enter: "scaleInSubtle", exit: "shrink" },
            negative: { enter: "scaleInSubtle", exit: "collapse" },
            neutral: { enter: "scaleInSubtle", exit: "shrink" },
        },
        decorative: {
            positive: { enter: "fadeBlur", exit: "blur" },
            negative: { enter: "fadeBlur", exit: "blur" },
            neutral: { enter: "fadeBlur", exit: "blur" },
        },
        cta: {
            positive: { enter: "scaleIn", exit: "hold" },
            negative: { enter: "scaleIn", exit: "hold" },
            neutral: { enter: "scaleIn", exit: "hold" },
        },
    };

    return selections[contentType][emotion];
}

// ============================================
// COMBINED ANIMATION CALCULATOR
// ============================================

/**
 * Calculate full animation state for an element
 */
export function calculateAnimationState(
    frame: number,
    startFrame: number,
    exitFrame: number,
    fps: number,
    enterAnimation: EnterAnimation,
    exitAnimation: ExitAnimation
): AnimationState {
    const isExiting = frame >= exitFrame;

    if (frame < startFrame) {
        // Not yet visible
        return {
            scale: 0,
            opacity: 0,
            translateX: 0,
            translateY: 0,
            rotation: 0,
            blur: 0,
        };
    }

    if (isExiting) {
        // Get exit state
        const exitState = exitAnimations[exitAnimation](frame, exitFrame, fps);

        // If fully exited, return invisible
        if (exitState.opacity <= 0 && exitState.scale <= 0) {
            return {
                scale: 0,
                opacity: 0,
                translateX: 0,
                translateY: 0,
                rotation: 0,
                blur: 0,
            };
        }

        return exitState;
    }

    // Get enter state
    return enterAnimations[enterAnimation](frame, startFrame, fps);
}

/**
 * Convert animation state to CSS transform string
 */
export function animationStateToTransform(state: AnimationState): string {
    const transforms: string[] = [];

    if (state.translateX !== 0 || state.translateY !== 0) {
        transforms.push(`translate(${state.translateX}px, ${state.translateY}px)`);
    }

    if (state.scale !== 1) {
        transforms.push(`scale(${state.scale})`);
    }

    if (state.rotation !== 0) {
        transforms.push(`rotate(${state.rotation}deg)`);
    }

    return transforms.length > 0 ? transforms.join(" ") : "none";
}

/**
 * Convert animation state to CSS style object
 */
export function animationStateToStyle(state: AnimationState): React.CSSProperties {
    return {
        transform: animationStateToTransform(state),
        opacity: state.opacity,
        filter: state.blur > 0 ? `blur(${state.blur}px)` : undefined,
    };
}

// ============================================
// STAGGER HELPERS
// ============================================

export const STAGGER = {
    fast: 6,      // Icons, small elements
    normal: 10,   // Standard text elements
    slow: 15,     // Cards, large elements
} as const;

/**
 * Calculate staggered start frame for an element in a sequence
 */
export function getStaggeredFrame(
    baseFrame: number,
    index: number,
    staggerType: keyof typeof STAGGER = "normal"
): number {
    return baseFrame + index * STAGGER[staggerType];
}

// ============================================
// EXPORTS
// ============================================

export {
    SPRING_CONFIGS as springConfigs,
};
