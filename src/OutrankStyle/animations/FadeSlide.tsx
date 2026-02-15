/**
 * FADE & SLIDE ANIMATION
 * =======================
 * Text fades in while sliding from a direction
 * Used for: introductions, feature reveals
 *
 * From Outrank analysis:
 * - Duration: 0.5 seconds
 * - Easing: ease-out
 * - Slight blur at start, sharpens at end
 */

import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { PATTERNS } from "../designSystem";

type Direction = "left" | "right" | "top" | "bottom";

interface FadeSlideProps {
    children: React.ReactNode;
    startFrame: number;
    direction?: Direction;
    duration?: number;
    yOffset?: number;
    xOffset?: number;
    blur?: boolean;
    style?: React.CSSProperties;
}

export const FadeSlide: React.FC<FadeSlideProps> = ({
    children,
    startFrame,
    direction = "left",
    duration = PATTERNS.fadeSlide.duration,
    yOffset = PATTERNS.fadeSlide.yOffset,
    xOffset = 50,
    blur = true,
    style = {},
}) => {
    const frame = useCurrentFrame();

    const progress = interpolate(
        frame,
        [startFrame, startFrame + duration],
        [0, 1],
        {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
        }
    );

    // Calculate transform based on direction
    let translateX = 0;
    let translateY = 0;

    switch (direction) {
        case "left":
            translateX = interpolate(progress, [0, 1], [-xOffset, 0]);
            break;
        case "right":
            translateX = interpolate(progress, [0, 1], [xOffset, 0]);
            break;
        case "top":
            translateY = interpolate(progress, [0, 1], [-yOffset, 0]);
            break;
        case "bottom":
            translateY = interpolate(progress, [0, 1], [yOffset, 0]);
            break;
    }

    const opacity = interpolate(progress, [0, 1], [0, 1]);
    const blurAmount = blur
        ? interpolate(progress, [0, 1], [PATTERNS.fadeSlide.blur, 0])
        : 0;

    return (
        <div
            style={{
                opacity,
                transform: `translate(${translateX}px, ${translateY}px)`,
                filter: `blur(${blurAmount}px)`,
                ...style,
            }}
        >
            {children}
        </div>
    );
};

// Preset: Fade in from left (most common in Outrank video)
export const FadeFromLeft: React.FC<Omit<FadeSlideProps, "direction">> = (props) => (
    <FadeSlide {...props} direction="left" />
);

// Preset: Fade in from bottom (for emphasis)
export const FadeFromBottom: React.FC<Omit<FadeSlideProps, "direction">> = (props) => (
    <FadeSlide {...props} direction="bottom" />
);

export default FadeSlide;
