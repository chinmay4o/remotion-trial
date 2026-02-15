/**
 * OUTRANK MOTION - REUSABLE COMPONENTS
 * =====================================
 * All animated components using the design system.
 * Components use frame-based timing from the timeline system.
 * Supports flexible enter/exit animations from animation vocabulary.
 */

import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import {
    COLORS,
    TYPOGRAPHY,
    SPACING,
    ANIMATION,
    COMPONENTS,
    DECORATIVE,
} from "./designSystem";
import {
    EnterAnimation,
    ExitAnimation,
    calculateAnimationState,
    animationStateToStyle,
} from "./animationVocabulary";

// ============================================
// TYPES
// ============================================

type TypographyVariant = keyof typeof TYPOGRAPHY;
type FromDirection = "left" | "right" | "top" | "bottom";

interface BaseAnimationProps {
    startFrame: number;
    exitFrame: number;
    enterAnimation?: EnterAnimation;
    exitAnimation?: ExitAnimation;
}

// ============================================
// FLYING TEXT
// ============================================

interface FlyingTextProps extends BaseAnimationProps {
    children: string;
    variant?: TypographyVariant;
    color?: string;
    y?: number;
    x?: number;
    fromDirection?: FromDirection;
    gradient?: boolean;
    pulse?: boolean;  // Subtle pulsing for CTAs
}

export const FlyingText: React.FC<FlyingTextProps> = ({
    children,
    startFrame,
    exitFrame,
    enterAnimation = "slideUp",
    exitAnimation = "fadeUp",
    variant = "body",
    color = COLORS.black,
    y = 0,
    x = 0,
    fromDirection = "bottom",
    gradient = false,
    pulse = false,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Don't render before start
    if (frame < startFrame) return null;

    // Use animation vocabulary for flexible animations
    const animState = calculateAnimationState(
        frame,
        startFrame,
        exitFrame,
        fps,
        enterAnimation,
        exitAnimation
    );

    // Fully exited
    if (animState.opacity <= 0 && animState.scale <= 0) return null;

    // Pulse effect for CTAs
    const pulseScale = pulse
        ? 1 + Math.sin((frame - startFrame) * 0.08) * 0.02
        : 1;

    const typography = TYPOGRAPHY[variant];
    const animStyle = animationStateToStyle(animState);

    const textStyle: React.CSSProperties = {
        position: "absolute",
        top: `calc(50% + ${y}px)`,
        left: `calc(50% + ${x}px)`,
        transform: `translate(-50%, -50%) ${animStyle.transform || ""} scale(${pulseScale})`,
        opacity: animStyle.opacity,
        filter: animStyle.filter,
        fontSize: typography.fontSize,
        fontWeight: typography.fontWeight,
        letterSpacing: typography.letterSpacing,
        lineHeight: typography.lineHeight,
        color: gradient ? undefined : color,
        whiteSpace: "nowrap",
        textAlign: "center",
        zIndex: DECORATIVE.zIndex.content,
    };

    if (gradient) {
        Object.assign(textStyle, {
            background: `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.accent} 50%, ${COLORS.primaryLight} 100%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
        });
    }

    return <div style={textStyle}>{children}</div>;
};

// ============================================
// FLYING EMOJI
// ============================================

type EmojiSize = "small" | "medium" | "large" | "hero";

interface FlyingEmojiProps extends BaseAnimationProps {
    emoji: string;
    x: number;
    y: number;
    size?: EmojiSize | number;
    rotation?: number;
    behind?: boolean;
}

export const FlyingEmoji: React.FC<FlyingEmojiProps> = ({
    emoji,
    startFrame,
    exitFrame,
    enterAnimation = "popBounce",
    exitAnimation = "shrink",
    x,
    y,
    size = "medium",
    rotation = 0,
    behind = true,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < startFrame) return null;

    // Use animation vocabulary
    const animState = calculateAnimationState(
        frame,
        startFrame,
        exitFrame,
        fps,
        enterAnimation,
        exitAnimation
    );

    if (animState.scale <= 0 || animState.opacity <= 0) return null;

    // Get size from design system or use custom number
    const fontSize = typeof size === "number"
        ? size
        : DECORATIVE.emoji[size];

    // Z-index: behind text by default
    const zIndex = behind
        ? DECORATIVE.zIndex.decorativeBehind
        : DECORATIVE.zIndex.decorativeFront;

    // Add rotation from animation state
    const totalRotation = rotation + animState.rotation;

    return (
        <div
            style={{
                position: "absolute",
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: `translate(-50%, -50%) translate(${animState.translateX}px, ${animState.translateY}px) scale(${animState.scale}) rotate(${totalRotation}deg)`,
                opacity: behind ? animState.opacity * 0.7 : animState.opacity,
                filter: animState.blur > 0 ? `blur(${animState.blur}px)` : undefined,
                fontSize,
                zIndex,
            }}
        >
            {emoji}
        </div>
    );
};

// ============================================
// ANIMATED LINE
// ============================================

interface AnimatedLineProps extends BaseAnimationProps {
    y: number;
    width: number;
    color?: string;
    x?: number;
}

export const AnimatedLine: React.FC<AnimatedLineProps> = ({
    startFrame,
    exitFrame,
    y,
    width,
    color = COLORS.primary,
    x = 0,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < startFrame) return null;

    const drawProgress = spring({
        frame: frame - startFrame,
        fps,
        config: ANIMATION.spring.smooth,
    });

    const exitProgress = spring({
        frame: frame - exitFrame,
        fps,
        config: ANIMATION.spring.exit,
    });

    const isExiting = frame >= exitFrame;
    const currentWidth = isExiting
        ? width * (1 - exitProgress)
        : width * drawProgress;
    const opacity = isExiting ? 1 - exitProgress : 1;

    if (currentWidth <= 0 || opacity <= 0) return null;

    return (
        <div
            style={{
                position: "absolute",
                top: `calc(50% + ${y}px)`,
                left: `calc(50% + ${x}px)`,
                transform: "translateX(-50%)",
                width: currentWidth,
                height: COMPONENTS.line.height,
                backgroundColor: color,
                borderRadius: COMPONENTS.line.borderRadius,
                opacity,
            }}
        />
    );
};

// ============================================
// BENEFIT CARD
// ============================================

interface BenefitCardProps extends BaseAnimationProps {
    emoji: string;
    text: string;
    x: number;
    y: number;
}

export const BenefitCard: React.FC<BenefitCardProps> = ({
    emoji,
    text,
    startFrame,
    exitFrame,
    enterAnimation = "scaleInSubtle",
    exitAnimation = "shrink",
    x,
    y,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < startFrame) return null;

    // Use animation vocabulary
    const animState = calculateAnimationState(
        frame,
        startFrame,
        exitFrame,
        fps,
        enterAnimation,
        exitAnimation
    );

    if (animState.opacity <= 0) return null;

    const animStyle = animationStateToStyle(animState);

    return (
        <div
            style={{
                position: "absolute",
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: `translate(-50%, -50%) ${animStyle.transform || ""}`,
                opacity: animStyle.opacity,
                filter: animStyle.filter,
                display: "flex",
                alignItems: "center",
                gap: COMPONENTS.card.gap,
                padding: COMPONENTS.card.padding,
                backgroundColor: COMPONENTS.card.backgroundColor,
                border: COMPONENTS.card.border,
                borderRadius: COMPONENTS.card.borderRadius,
                boxShadow: COMPONENTS.card.boxShadow,
                zIndex: DECORATIVE.zIndex.content,
            }}
        >
            <span style={{ fontSize: COMPONENTS.card.emoji.size }}>{emoji}</span>
            <span
                style={{
                    fontSize: COMPONENTS.card.text.fontSize,
                    fontWeight: COMPONENTS.card.text.fontWeight,
                    color: COMPONENTS.card.text.color,
                }}
            >
                {text}
            </span>
        </div>
    );
};

// ============================================
// TAG / PILL
// ============================================

interface TagProps extends BaseAnimationProps {
    children: string;
    y?: number;
    x?: number;
}

export const Tag: React.FC<TagProps> = ({
    children,
    startFrame,
    exitFrame,
    enterAnimation = "slideDown",
    exitAnimation = "fadeUp",
    y = SPACING.positions.top,
    x = 0,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < startFrame) return null;

    // Use animation vocabulary
    const animState = calculateAnimationState(
        frame,
        startFrame,
        exitFrame,
        fps,
        enterAnimation,
        exitAnimation
    );

    if (animState.opacity <= 0) return null;

    const animStyle = animationStateToStyle(animState);

    return (
        <div
            style={{
                position: "absolute",
                top: `calc(50% + ${y}px)`,
                left: `calc(50% + ${x}px)`,
                transform: `translate(-50%, -50%) ${animStyle.transform || ""}`,
                opacity: animStyle.opacity,
                filter: animStyle.filter,
                display: "inline-flex",
                alignItems: "center",
                padding: COMPONENTS.tag.padding,
                backgroundColor: COMPONENTS.tag.backgroundColor,
                border: COMPONENTS.tag.border,
                borderRadius: COMPONENTS.tag.borderRadius,
                zIndex: DECORATIVE.zIndex.content,
            }}
        >
            <span
                style={{
                    fontSize: COMPONENTS.tag.text.fontSize,
                    fontWeight: COMPONENTS.tag.text.fontWeight,
                    color: COMPONENTS.tag.text.color,
                    letterSpacing: COMPONENTS.tag.text.letterSpacing,
                }}
            >
                {children}
            </span>
        </div>
    );
};

// ============================================
// MORPHING WORD
// ============================================

interface MorphingWordProps {
    words: string[];
    frameDuration: number;
    startFrame: number;
    endFrame: number;
    y?: number;
    variant?: TypographyVariant;
    color?: string;
}

export const MorphingWord: React.FC<MorphingWordProps> = ({
    words,
    frameDuration,
    startFrame,
    endFrame,
    y = 0,
    variant = "h1",
    color = COLORS.primary,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const localFrame = frame - startFrame;
    if (localFrame < 0 || frame >= endFrame) return null;

    const wordIndex = Math.floor(localFrame / frameDuration) % words.length;
    const wordFrame = localFrame % frameDuration;

    const enterProgress = spring({
        frame: wordFrame,
        fps,
        config: ANIMATION.spring.smooth,
    });

    const exitProgress = spring({
        frame: wordFrame - (frameDuration - 18),
        fps,
        config: ANIMATION.spring.exit,
    });

    const isExiting = wordFrame >= frameDuration - 18;
    const opacity = isExiting ? 1 - exitProgress : enterProgress;
    const translateY = isExiting
        ? exitProgress * -50
        : (1 - enterProgress) * 50;
    const scale = isExiting ? 1 - exitProgress * 0.1 : 0.9 + enterProgress * 0.1;

    const typography = TYPOGRAPHY[variant];

    return (
        <div
            style={{
                position: "absolute",
                top: `calc(50% + ${y}px)`,
                left: "50%",
                transform: `translate(-50%, -50%) translateY(${translateY}px) scale(${scale})`,
                opacity,
                fontSize: typography.fontSize,
                fontWeight: typography.fontWeight,
                letterSpacing: typography.letterSpacing,
                color,
            }}
        >
            {words[wordIndex]}
        </div>
    );
};

// ============================================
// SECTION WRAPPER (for debugging/visual boundaries)
// ============================================

interface SectionProps {
    children: React.ReactNode;
    startFrame: number;
    endFrame: number;
    debug?: boolean;
}

export const Section: React.FC<SectionProps> = ({
    children,
    startFrame,
    endFrame,
    debug = false,
}) => {
    const frame = useCurrentFrame();

    // Only render section content within its frame range
    if (frame < startFrame || frame > endFrame) return null;

    return (
        <>
            {debug && (
                <div
                    style={{
                        position: "absolute",
                        top: 20,
                        left: 20,
                        padding: "8px 16px",
                        backgroundColor: "rgba(0,0,0,0.7)",
                        color: "white",
                        fontSize: 14,
                        fontFamily: "monospace",
                        borderRadius: 4,
                        zIndex: 1000,
                    }}
                >
                    Frame: {frame} | Section: {startFrame}-{endFrame}
                </div>
            )}
            {children}
        </>
    );
};

// ============================================
// FLOATING CIRCLE (decorative shape)
// ============================================

interface FloatingCircleProps extends BaseAnimationProps {
    x: number;
    y: number;
    size?: number;
    color?: string;
    filled?: boolean;  // true = filled, false = ring/outline
}

export const FloatingCircle: React.FC<FloatingCircleProps> = ({
    startFrame,
    exitFrame,
    x,
    y,
    size = 32,
    color = COLORS.primary,
    filled = true,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < startFrame) return null;

    const enterProgress = spring({
        frame: frame - startFrame,
        fps,
        config: ANIMATION.spring.bouncy,
    });

    const exitProgress = spring({
        frame: frame - exitFrame,
        fps,
        config: ANIMATION.spring.exit,
    });

    const isExiting = frame >= exitFrame;
    const scale = isExiting ? 1 - exitProgress : enterProgress;
    const opacity = isExiting
        ? (1 - exitProgress) * DECORATIVE.shapes.circle.opacity
        : enterProgress * DECORATIVE.shapes.circle.opacity;

    if (scale <= 0 || opacity <= 0) return null;

    return (
        <div
            style={{
                position: "absolute",
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: `translate(-50%, -50%) scale(${scale})`,
                width: size,
                height: size,
                borderRadius: "50%",
                backgroundColor: filled ? color : "transparent",
                border: filled ? "none" : `${DECORATIVE.shapes.ring.strokeWidth}px solid ${color}`,
                opacity,
                zIndex: DECORATIVE.zIndex.decorativeBehind,
            }}
        />
    );
};

// ============================================
// FLOATING DOT (small accent)
// ============================================

interface FloatingDotProps extends BaseAnimationProps {
    x: number;
    y: number;
    size?: number;
    color?: string;
}

export const FloatingDot: React.FC<FloatingDotProps> = ({
    startFrame,
    exitFrame,
    x,
    y,
    size = 12,
    color = COLORS.primary,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < startFrame) return null;

    const enterProgress = spring({
        frame: frame - startFrame,
        fps,
        config: { damping: 8, stiffness: 150 },
    });

    const exitProgress = spring({
        frame: frame - exitFrame,
        fps,
        config: ANIMATION.spring.exit,
    });

    const isExiting = frame >= exitFrame;
    const scale = isExiting ? 1 - exitProgress : enterProgress;
    const opacity = isExiting
        ? (1 - exitProgress) * DECORATIVE.shapes.dot.opacity
        : enterProgress * DECORATIVE.shapes.dot.opacity;

    if (scale <= 0 || opacity <= 0) return null;

    return (
        <div
            style={{
                position: "absolute",
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: `translate(-50%, -50%) scale(${scale})`,
                width: size,
                height: size,
                borderRadius: "50%",
                backgroundColor: color,
                opacity,
                zIndex: DECORATIVE.zIndex.decorativeBehind,
            }}
        />
    );
};

// ============================================
// GRADIENT BLOB (soft background accent)
// ============================================

interface GradientBlobProps extends BaseAnimationProps {
    x: number;
    y: number;
    size?: number;
    color?: string;
}

export const GradientBlob: React.FC<GradientBlobProps> = ({
    startFrame,
    exitFrame,
    x,
    y,
    size = 200,
    color = COLORS.primary,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < startFrame) return null;

    const enterProgress = spring({
        frame: frame - startFrame,
        fps,
        config: { damping: 25, stiffness: 60 },
    });

    const exitProgress = spring({
        frame: frame - exitFrame,
        fps,
        config: { damping: 20, stiffness: 80 },
    });

    const isExiting = frame >= exitFrame;
    const scale = isExiting ? 1 - exitProgress * 0.5 : 0.5 + enterProgress * 0.5;
    const opacity = isExiting
        ? (1 - exitProgress) * DECORATIVE.shapes.gradient.opacity
        : enterProgress * DECORATIVE.shapes.gradient.opacity;

    if (opacity <= 0) return null;

    return (
        <div
            style={{
                position: "absolute",
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: `translate(-50%, -50%) scale(${scale})`,
                width: size,
                height: size,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
                filter: `blur(${DECORATIVE.shapes.gradient.blur}px)`,
                opacity,
                zIndex: DECORATIVE.zIndex.background,
            }}
        />
    );
};

// ============================================
// ANIMATED BRACKET (code-style decoration)
// ============================================

interface AnimatedBracketProps extends BaseAnimationProps {
    x: number;
    y: number;
    type?: "curly" | "square" | "angle";
    size?: number;
    color?: string;
}

export const AnimatedBracket: React.FC<AnimatedBracketProps> = ({
    startFrame,
    exitFrame,
    x,
    y,
    type = "curly",
    size = 48,
    color = COLORS.primary,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < startFrame) return null;

    const enterProgress = spring({
        frame: frame - startFrame,
        fps,
        config: ANIMATION.spring.snappy,
    });

    const exitProgress = spring({
        frame: frame - exitFrame,
        fps,
        config: ANIMATION.spring.exit,
    });

    const isExiting = frame >= exitFrame;
    const scale = isExiting ? 1 - exitProgress : enterProgress;
    const opacity = isExiting ? (1 - exitProgress) * 0.25 : enterProgress * 0.25;

    if (scale <= 0 || opacity <= 0) return null;

    const brackets = {
        curly: "{ }",
        square: "[ ]",
        angle: "< >",
    };

    return (
        <div
            style={{
                position: "absolute",
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: `translate(-50%, -50%) scale(${scale})`,
                fontSize: size,
                fontFamily: "monospace",
                fontWeight: 300,
                color,
                opacity,
                zIndex: DECORATIVE.zIndex.decorativeBehind,
                letterSpacing: "0.2em",
            }}
        >
            {brackets[type]}
        </div>
    );
};

// ============================================
// PLUS SIGN (decorative)
// ============================================

interface PlusSignProps extends BaseAnimationProps {
    x: number;
    y: number;
    size?: number;
    color?: string;
    rotation?: number;
}

export const PlusSign: React.FC<PlusSignProps> = ({
    startFrame,
    exitFrame,
    x,
    y,
    size = 24,
    color = COLORS.primary,
    rotation = 0,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < startFrame) return null;

    const enterProgress = spring({
        frame: frame - startFrame,
        fps,
        config: ANIMATION.spring.bouncy,
    });

    const exitProgress = spring({
        frame: frame - exitFrame,
        fps,
        config: ANIMATION.spring.exit,
    });

    const isExiting = frame >= exitFrame;
    const scale = isExiting ? 1 - exitProgress : enterProgress;
    const opacity = isExiting ? (1 - exitProgress) * 0.3 : enterProgress * 0.3;
    const rot = rotation + (isExiting ? exitProgress * 90 : (1 - enterProgress) * -90);

    if (scale <= 0 || opacity <= 0) return null;

    return (
        <div
            style={{
                position: "absolute",
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: `translate(-50%, -50%) scale(${scale}) rotate(${rot}deg)`,
                fontSize: size,
                fontWeight: 300,
                color,
                opacity,
                zIndex: DECORATIVE.zIndex.decorativeBehind,
            }}
        >
            +
        </div>
    );
};
