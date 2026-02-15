/**
 * KEYWORD POP ANIMATION
 * ======================
 * Highlights specific keyword with scale + glow
 * Used for: emphasizing key terms, drawing attention
 *
 * From analysis:
 * - Scale up and back down
 * - Glow effect
 * - Color accent optional
 */

import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { COLORS, PATTERNS } from "../designSystem";

interface KeywordPopProps {
    children: React.ReactNode;
    startFrame: number;
    duration?: number;
    scaleFactor?: number;
    glowColor?: string;
    glowIntensity?: number;
    style?: React.CSSProperties;
}

export const KeywordPop: React.FC<KeywordPopProps> = ({
    children,
    startFrame,
    duration = PATTERNS.keywordPop.duration,
    scaleFactor = PATTERNS.keywordPop.scaleFactor,
    glowColor = COLORS.accent,
    glowIntensity = PATTERNS.keywordPop.glowIntensity,
    style = {},
}) => {
    const frame = useCurrentFrame();

    // Two-phase animation: scale up then scale down
    const halfDuration = duration / 2;

    const progress = interpolate(
        frame,
        [startFrame, startFrame + duration],
        [0, 1],
        {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
        }
    );

    // Scale: 1 -> scaleFactor -> 1
    const scale = frame < startFrame + halfDuration
        ? interpolate(
            frame,
            [startFrame, startFrame + halfDuration],
            [1, scaleFactor],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }
        )
        : interpolate(
            frame,
            [startFrame + halfDuration, startFrame + duration],
            [scaleFactor, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.in(Easing.cubic) }
        );

    // Glow: 0 -> max -> 0
    const glow = interpolate(
        progress,
        [0, 0.5, 1],
        [0, glowIntensity, 0]
    );

    return (
        <span
            style={{
                display: "inline-block",
                transform: `scale(${scale})`,
                textShadow: `0 0 ${glow}px ${glowColor}, 0 0 ${glow * 2}px ${glowColor}`,
                ...style,
            }}
        >
            {children}
        </span>
    );
};

export default KeywordPop;
