/**
 * SVG PATH ANIMATOR
 * =================
 * Line drawing and path morphing animations for premium motion graphics.
 * Uses stroke-dasharray and stroke-dashoffset for self-drawing effects.
 *
 * Modes:
 * - draw: Line draws itself from start to end
 * - reverse: Line draws in reverse
 * - trace: Dot traces along the path
 * - fill: Path fills with color after drawing
 * - morph: Path morphs from one shape to another
 */

import React, { useRef, useEffect, useState } from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";

// ============================================
// TYPES
// ============================================

export type DrawMode = "draw" | "reverse" | "trace" | "fill" | "pulse";

export interface SVGPathAnimatorProps {
    // Path definition
    path: string; // SVG path d attribute
    width?: number;
    height?: number;

    // Timing
    startFrame: number;
    exitFrame?: number;
    drawDuration?: number; // frames to complete drawing

    // Animation mode
    mode?: DrawMode;

    // Stroke styling
    strokeColor?: string;
    strokeWidth?: number;
    strokeLinecap?: "butt" | "round" | "square";

    // Fill (for fill mode)
    fillColor?: string;
    fillDelay?: number; // frames after draw completes to start fill

    // Trace mode options
    traceDotSize?: number;
    traceDotColor?: string;

    // Positioning
    x?: number;
    y?: number;

    // Animation config
    springConfig?: { damping: number; stiffness: number };
}

// ============================================
// PREDEFINED PATHS
// ============================================

export const PATHS = {
    // Underline
    underline: (width: number) => `M 0 0 L ${width} 0`,

    // Arrow pointing right
    arrowRight: "M 0 10 L 20 10 M 15 5 L 20 10 L 15 15",

    // Check mark
    checkmark: "M 5 15 L 12 22 L 28 6",

    // Circle
    circle: (r: number) => `M ${r} 0 A ${r} ${r} 0 1 1 ${r} ${r * 2} A ${r} ${r} 0 1 1 ${r} 0`,

    // Star (5 points)
    star: "M 50 0 L 61 35 L 98 35 L 68 57 L 79 91 L 50 70 L 21 91 L 32 57 L 2 35 L 39 35 Z",

    // Simple wave
    wave: (width: number, amplitude: number) =>
        `M 0 ${amplitude} Q ${width * 0.25} 0 ${width * 0.5} ${amplitude} T ${width} ${amplitude}`,

    // Curved underline
    curvedUnderline: (width: number) =>
        `M 0 10 Q ${width * 0.5} 0 ${width} 10`,

    // Bracket
    bracket: (height: number) =>
        `M 10 0 L 0 0 L 0 ${height} L 10 ${height}`,

    // Connection line with curve
    connectionCurve: (x1: number, y1: number, x2: number, y2: number) => {
        const midX = (x1 + x2) / 2;
        return `M ${x1} ${y1} Q ${midX} ${y1} ${midX} ${(y1 + y2) / 2} T ${x2} ${y2}`;
    },
};

// ============================================
// MAIN COMPONENT
// ============================================

export const SVGPathAnimator: React.FC<SVGPathAnimatorProps> = ({
    path,
    width = 200,
    height = 50,
    startFrame,
    exitFrame = Infinity,
    drawDuration = 30,
    mode = "draw",
    strokeColor = "#3b82f6",
    strokeWidth = 3,
    strokeLinecap = "round",
    fillColor = "none",
    fillDelay = 10,
    traceDotSize = 8,
    traceDotColor,
    x = 0,
    y = 0,
    springConfig = { damping: 15, stiffness: 60 },
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const pathRef = useRef<SVGPathElement>(null);
    const [pathLength, setPathLength] = useState(0);

    // Calculate path length on mount
    useEffect(() => {
        if (pathRef.current) {
            setPathLength(pathRef.current.getTotalLength());
        }
    }, [path]);

    // Don't render before start
    if (frame < startFrame) return null;

    // Calculate draw progress
    const drawProgress = spring({
        frame: frame - startFrame,
        fps,
        config: springConfig,
    });

    // Calculate exit progress
    const isExiting = frame >= exitFrame;
    const exitProgress = isExiting
        ? spring({
            frame: frame - exitFrame,
            fps,
            config: { damping: 20, stiffness: 100 },
        })
        : 0;

    // Don't render if fully exited
    if (exitProgress >= 1) return null;

    // Calculate stroke dash values
    const dashOffset = pathLength * (1 - drawProgress);
    const reverseDashOffset = pathLength * drawProgress - pathLength;

    // Calculate fill opacity (only for fill mode)
    const fillProgress = mode === "fill"
        ? Math.max(0, (frame - startFrame - drawDuration - fillDelay) / 15)
        : 0;
    const currentFillColor = mode === "fill" && fillProgress > 0
        ? fillColor
        : "none";
    const fillOpacity = Math.min(1, fillProgress);

    // Calculate trace position
    let tracePosition = { x: 0, y: 0 };
    if (mode === "trace" && pathRef.current && pathLength > 0) {
        const point = pathRef.current.getPointAtLength(pathLength * drawProgress);
        tracePosition = { x: point.x, y: point.y };
    }

    // Pulse effect
    const pulseScale = mode === "pulse"
        ? 1 + Math.sin((frame - startFrame) * 0.1) * 0.1
        : 1;

    // Exit opacity
    const opacity = 1 - exitProgress;

    const containerStyle: React.CSSProperties = {
        position: "absolute",
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        transform: `translate(-50%, -50%) scale(${pulseScale})`,
        opacity,
        width,
        height,
    };

    const strokeDasharray = pathLength;
    const strokeDashoffset = mode === "reverse" ? reverseDashOffset : dashOffset;

    return (
        <div style={containerStyle}>
            <svg
                width={width}
                height={height}
                viewBox={`0 0 ${width} ${height}`}
                style={{ overflow: "visible" }}
            >
                {/* Main path */}
                <path
                    ref={pathRef}
                    d={path}
                    fill={currentFillColor}
                    fillOpacity={fillOpacity}
                    stroke={strokeColor}
                    strokeWidth={strokeWidth}
                    strokeLinecap={strokeLinecap}
                    strokeDasharray={strokeDasharray}
                    strokeDashoffset={strokeDashoffset}
                />

                {/* Trace dot (for trace mode) */}
                {mode === "trace" && drawProgress > 0 && drawProgress < 1 && (
                    <circle
                        cx={tracePosition.x}
                        cy={tracePosition.y}
                        r={traceDotSize / 2}
                        fill={traceDotColor || strokeColor}
                    />
                )}
            </svg>
        </div>
    );
};

// ============================================
// PRESET COMPONENTS
// ============================================

interface DrawingUnderlineProps {
    width?: number;
    curved?: boolean;
    startFrame: number;
    exitFrame?: number;
    x?: number;
    y?: number;
    color?: string;
    strokeWidth?: number;
}

export const DrawingUnderline: React.FC<DrawingUnderlineProps> = ({
    width = 200,
    curved = false,
    startFrame,
    exitFrame,
    x = 0,
    y = 0,
    color = "#3b82f6",
    strokeWidth = 3,
}) => {
    const path = curved ? PATHS.curvedUnderline(width) : PATHS.underline(width);
    return (
        <SVGPathAnimator
            path={path}
            width={width}
            height={curved ? 20 : 10}
            startFrame={startFrame}
            exitFrame={exitFrame}
            strokeColor={color}
            strokeWidth={strokeWidth}
            x={x}
            y={y}
        />
    );
};

interface DrawingCheckmarkProps {
    size?: number;
    startFrame: number;
    exitFrame?: number;
    x?: number;
    y?: number;
    color?: string;
    strokeWidth?: number;
}

export const DrawingCheckmark: React.FC<DrawingCheckmarkProps> = ({
    size = 40,
    startFrame,
    exitFrame,
    x = 0,
    y = 0,
    color = "#22c55e",
    strokeWidth = 4,
}) => {
    return (
        <SVGPathAnimator
            path={PATHS.checkmark}
            width={size}
            height={size}
            startFrame={startFrame}
            exitFrame={exitFrame}
            strokeColor={color}
            strokeWidth={strokeWidth}
            x={x}
            y={y}
        />
    );
};

interface DrawingArrowProps {
    startFrame: number;
    exitFrame?: number;
    x?: number;
    y?: number;
    color?: string;
    strokeWidth?: number;
}

export const DrawingArrow: React.FC<DrawingArrowProps> = ({
    startFrame,
    exitFrame,
    x = 0,
    y = 0,
    color = "#3b82f6",
    strokeWidth = 2,
}) => {
    return (
        <SVGPathAnimator
            path={PATHS.arrowRight}
            width={30}
            height={20}
            startFrame={startFrame}
            exitFrame={exitFrame}
            strokeColor={color}
            strokeWidth={strokeWidth}
            x={x}
            y={y}
        />
    );
};

export default SVGPathAnimator;
