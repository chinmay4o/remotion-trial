/**
 * ZOOM & POP ANIMATION
 * =====================
 * Text zooms in with bounce/overshoot for emphasis
 * Used for: punchy statements, key messages
 *
 * From Outrank analysis ("IS HAAARD!"):
 * - Duration: 0.75 seconds
 * - Easing: ease-out with slight overshoot/bounce
 * - Scale: from slightly smaller to 100%
 * - Slight blur at start
 */

import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { PATTERNS } from "../designSystem";

interface ZoomPopProps {
    children: React.ReactNode;
    startFrame: number;
    duration?: number;
    scaleFrom?: number;
    overshoot?: number;
    blur?: boolean;
    style?: React.CSSProperties;
}

// Custom easing with overshoot (like easeOutBack)
const easeOutBack = (t: number): number => {
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

export const ZoomPop: React.FC<ZoomPopProps> = ({
    children,
    startFrame,
    duration = PATTERNS.zoomPop.duration,
    scaleFrom = PATTERNS.zoomPop.scaleFrom,
    overshoot = PATTERNS.zoomPop.overshoot,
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
        }
    );

    // Apply custom easing
    const easedProgress = easeOutBack(progress);

    // Scale with overshoot
    const scale = interpolate(easedProgress, [0, 1], [scaleFrom, 1]);

    // Opacity
    const opacity = interpolate(
        progress,
        [0, 0.3],
        [0, 1],
        {
            extrapolateRight: "clamp",
        }
    );

    // Blur effect
    const blurAmount = blur
        ? interpolate(progress, [0, 0.5], [4, 0], { extrapolateRight: "clamp" })
        : 0;

    return (
        <div
            style={{
                opacity,
                transform: `scale(${scale})`,
                filter: `blur(${blurAmount}px)`,
                transformOrigin: "center center",
                ...style,
            }}
        >
            {children}
        </div>
    );
};

// Preset: Aggressive zoom for impact statements
export const ImpactZoom: React.FC<Omit<ZoomPopProps, "scaleFrom" | "overshoot">> = (props) => (
    <ZoomPop {...props} scaleFrom={0.6} overshoot={1.1} />
);

export default ZoomPop;
