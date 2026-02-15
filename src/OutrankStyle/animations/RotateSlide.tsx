/**
 * ROTATE & SLIDE ANIMATION
 * =========================
 * Text rotates in from an angle while sliding
 * Used for: dramatic entrances, emphasis
 *
 * From Outrank analysis ("INSANELY HARD"):
 * - Duration: 1 second
 * - Starts rotated 30 degrees, moves to 0
 * - Slides from bottom-left to position
 * - Easing: ease-out
 */

import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";

interface RotateSlideProps {
    children: React.ReactNode;
    startFrame: number;
    duration?: number;
    rotateFrom?: number;  // degrees
    xOffset?: number;
    yOffset?: number;
    style?: React.CSSProperties;
}

export const RotateSlide: React.FC<RotateSlideProps> = ({
    children,
    startFrame,
    duration = 30,  // 1 second at 30fps
    rotateFrom = -30,
    xOffset = -100,
    yOffset = 50,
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

    const rotation = interpolate(progress, [0, 1], [rotateFrom, 0]);
    const translateX = interpolate(progress, [0, 1], [xOffset, 0]);
    const translateY = interpolate(progress, [0, 1], [yOffset, 0]);
    const opacity = interpolate(progress, [0, 0.3], [0, 1], { extrapolateRight: "clamp" });

    return (
        <div
            style={{
                opacity,
                transform: `translate(${translateX}px, ${translateY}px) rotate(${rotation}deg)`,
                transformOrigin: "left center",
                ...style,
            }}
        >
            {children}
        </div>
    );
};

export default RotateSlide;
