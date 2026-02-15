/**
 * COLOR ANIMATOR
 * ==============
 * Dynamic color and gradient animations for premium visual effects.
 * Gradient shifts, color morphing, and animated color palettes.
 *
 * Effects:
 * - gradient: Animated gradient backgrounds
 * - morph: Smooth color transitions between palettes
 * - pulse: Pulsing color intensity
 * - rainbow: Continuous hue rotation
 * - spotlight: Moving gradient spotlight effect
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";

// ============================================
// TYPES
// ============================================

export type ColorAnimationMode =
    | "gradient"
    | "morph"
    | "pulse"
    | "rainbow"
    | "spotlight"
    | "shimmer"
    | "breathe";

export interface ColorAnimatorProps {
    children?: React.ReactNode;
    startFrame: number;
    exitFrame?: number;

    // Animation mode
    mode?: ColorAnimationMode;

    // Colors
    colors?: string[];
    fromColor?: string;
    toColor?: string;

    // Gradient settings
    gradientType?: "linear" | "radial" | "conic";
    gradientAngle?: number; // degrees, for linear
    gradientPosition?: { x: number; y: number }; // percentage, for radial/spotlight

    // Animation settings
    speed?: number; // multiplier
    loop?: boolean;
    duration?: number; // frames for one cycle

    // Dimensions (for standalone use)
    width?: number | string;
    height?: number | string;
    borderRadius?: number;

    // Apply as
    applyAs?: "background" | "text" | "border" | "shadow";
}

// ============================================
// COLOR UTILITIES
// ============================================

const hexToRgb = (hex: string): { r: number; g: number; b: number } | null => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
        ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16),
        }
        : null;
};

const rgbToHex = (r: number, g: number, b: number): string => {
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
};

const interpolateColor = (color1: string, color2: string, progress: number): string => {
    const rgb1 = hexToRgb(color1);
    const rgb2 = hexToRgb(color2);

    if (!rgb1 || !rgb2) return color1;

    const r = Math.round(rgb1.r + (rgb2.r - rgb1.r) * progress);
    const g = Math.round(rgb1.g + (rgb2.g - rgb1.g) * progress);
    const b = Math.round(rgb1.b + (rgb2.b - rgb1.b) * progress);

    return rgbToHex(r, g, b);
};

const hslToHex = (h: number, s: number, l: number): string => {
    s /= 100;
    l /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => {
        const k = (n + h / 30) % 12;
        const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
        return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
};

// ============================================
// GRADIENT GENERATORS
// ============================================

const generateAnimatedGradient = (
    colors: string[],
    progress: number,
    type: "linear" | "radial" | "conic",
    angle: number,
    position: { x: number; y: number }
): string => {
    // Shift colors based on progress
    const shiftedColors = colors.map((color, index) => {
        const offset = ((index / colors.length) * 100 + progress * 100) % 100;
        return `${color} ${offset}%`;
    });

    // Add first color at end for seamless loop
    shiftedColors.push(`${colors[0]} 100%`);

    switch (type) {
        case "radial":
            return `radial-gradient(circle at ${position.x}% ${position.y}%, ${shiftedColors.join(", ")})`;
        case "conic":
            return `conic-gradient(from ${angle + progress * 360}deg at ${position.x}% ${position.y}%, ${shiftedColors.join(", ")})`;
        case "linear":
        default:
            return `linear-gradient(${angle + progress * 360}deg, ${shiftedColors.join(", ")})`;
    }
};

const generateSpotlightGradient = (
    baseColor: string,
    spotlightColor: string,
    position: { x: number; y: number },
    size: number
): string => {
    return `radial-gradient(circle ${size}px at ${position.x}% ${position.y}%, ${spotlightColor}, ${baseColor})`;
};

const generateShimmerGradient = (
    baseColor: string,
    shimmerColor: string,
    progress: number
): string => {
    const position = -50 + progress * 200;
    return `linear-gradient(90deg, ${baseColor} 0%, ${baseColor} ${position - 20}%, ${shimmerColor} ${position}%, ${baseColor} ${position + 20}%, ${baseColor} 100%)`;
};

// ============================================
// MAIN COMPONENT
// ============================================

export const ColorAnimator: React.FC<ColorAnimatorProps> = ({
    children,
    startFrame,
    exitFrame = Infinity,
    mode = "gradient",
    colors = ["#3b82f6", "#8b5cf6", "#ec4899"],
    fromColor = "#3b82f6",
    toColor = "#8b5cf6",
    gradientType = "linear",
    gradientAngle = 45,
    gradientPosition = { x: 50, y: 50 },
    speed = 1,
    loop = true,
    duration = 60,
    width = "100%",
    height = "100%",
    borderRadius = 0,
    applyAs = "background",
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Don't render before start
    if (frame < startFrame) return null;

    // Calculate progress
    const elapsed = frame - startFrame;
    const loopProgress = loop
        ? (elapsed * speed) % duration / duration
        : Math.min(elapsed * speed / duration, 1);

    const enterProgress = spring({
        frame: elapsed,
        fps,
        config: { damping: 15, stiffness: 80 },
    });

    // Calculate exit
    const isExiting = frame >= exitFrame;
    const exitProgress = isExiting
        ? spring({
            frame: frame - exitFrame,
            fps,
            config: { damping: 20, stiffness: 100 },
        })
        : 0;

    if (exitProgress >= 1) return null;

    // Generate color/gradient based on mode
    let colorValue = "";

    switch (mode) {
        case "gradient":
            colorValue = generateAnimatedGradient(
                colors,
                loopProgress,
                gradientType,
                gradientAngle,
                gradientPosition
            );
            break;

        case "morph":
            colorValue = interpolateColor(fromColor, toColor, loopProgress);
            break;

        case "pulse": {
            const pulseIntensity = 0.7 + Math.sin(loopProgress * Math.PI * 2) * 0.3;
            const rgb = hexToRgb(colors[0]);
            if (rgb) {
                colorValue = `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${pulseIntensity})`;
            }
            break;
        }

        case "rainbow": {
            const hue = (loopProgress * 360) % 360;
            colorValue = hslToHex(hue, 70, 50);
            break;
        }

        case "spotlight": {
            const spotX = 50 + Math.sin(loopProgress * Math.PI * 2) * 30;
            const spotY = 50 + Math.cos(loopProgress * Math.PI * 2) * 30;
            colorValue = generateSpotlightGradient(
                colors[0],
                colors[1] || "#ffffff",
                { x: spotX, y: spotY },
                200
            );
            break;
        }

        case "shimmer":
            colorValue = generateShimmerGradient(
                colors[0],
                colors[1] || "#ffffff",
                loopProgress
            );
            break;

        case "breathe": {
            const breatheScale = 0.8 + Math.sin(loopProgress * Math.PI * 2) * 0.2;
            const rgb = hexToRgb(colors[0]);
            if (rgb) {
                const r = Math.min(255, Math.round(rgb.r * breatheScale));
                const g = Math.min(255, Math.round(rgb.g * breatheScale));
                const b = Math.min(255, Math.round(rgb.b * breatheScale));
                colorValue = rgbToHex(r, g, b);
            }
            break;
        }
    }

    // Build style based on applyAs
    const style: React.CSSProperties = {
        position: children ? "relative" : "absolute",
        width,
        height,
        borderRadius,
        opacity: enterProgress * (1 - exitProgress),
    };

    if (!children) {
        style.inset = 0;
        style.position = "absolute";
    }

    switch (applyAs) {
        case "background":
            style.background = colorValue;
            break;
        case "text":
            style.background = colorValue;
            style.WebkitBackgroundClip = "text";
            style.WebkitTextFillColor = "transparent";
            style.backgroundClip = "text";
            break;
        case "border":
            style.border = `2px solid ${colorValue}`;
            break;
        case "shadow":
            style.boxShadow = `0 0 40px ${colorValue}`;
            break;
    }

    return <div style={style}>{children}</div>;
};

// ============================================
// PRESET COMPONENTS
// ============================================

interface GradientBackgroundProps {
    colors: string[];
    startFrame: number;
    type?: "linear" | "radial" | "conic";
    speed?: number;
}

export const GradientBackground: React.FC<GradientBackgroundProps> = ({
    colors,
    startFrame,
    type = "linear",
    speed = 0.5,
}) => {
    return (
        <ColorAnimator
            startFrame={startFrame}
            mode="gradient"
            colors={colors}
            gradientType={type}
            speed={speed}
            loop
        />
    );
};

interface GradientTextProps {
    children: React.ReactNode;
    colors: string[];
    startFrame: number;
    speed?: number;
}

export const GradientText: React.FC<GradientTextProps> = ({
    children,
    colors,
    startFrame,
    speed = 1,
}) => {
    return (
        <ColorAnimator
            startFrame={startFrame}
            mode="gradient"
            colors={colors}
            applyAs="text"
            speed={speed}
            loop
        >
            {children}
        </ColorAnimator>
    );
};

interface PulsingGlowProps {
    children: React.ReactNode;
    color: string;
    startFrame: number;
    speed?: number;
}

export const PulsingGlow: React.FC<PulsingGlowProps> = ({
    children,
    color,
    startFrame,
    speed = 1,
}) => {
    return (
        <ColorAnimator
            startFrame={startFrame}
            mode="pulse"
            colors={[color]}
            applyAs="shadow"
            speed={speed}
            loop
        >
            {children}
        </ColorAnimator>
    );
};

interface ShimmerEffectProps {
    children: React.ReactNode;
    baseColor: string;
    shimmerColor?: string;
    startFrame: number;
    duration?: number;
}

export const ShimmerEffect: React.FC<ShimmerEffectProps> = ({
    children,
    baseColor,
    shimmerColor = "#ffffff",
    startFrame,
    duration = 45,
}) => {
    return (
        <ColorAnimator
            startFrame={startFrame}
            mode="shimmer"
            colors={[baseColor, shimmerColor]}
            duration={duration}
            loop
        >
            {children}
        </ColorAnimator>
    );
};

interface ColorMorphProps {
    children: React.ReactNode;
    fromColor: string;
    toColor: string;
    startFrame: number;
    duration?: number;
    applyAs?: "background" | "text" | "border";
}

export const ColorMorph: React.FC<ColorMorphProps> = ({
    children,
    fromColor,
    toColor,
    startFrame,
    duration = 30,
    applyAs = "background",
}) => {
    return (
        <ColorAnimator
            startFrame={startFrame}
            mode="morph"
            fromColor={fromColor}
            toColor={toColor}
            duration={duration}
            loop={false}
            applyAs={applyAs}
        >
            {children}
        </ColorAnimator>
    );
};

export default ColorAnimator;
