/**
 * ANIMATED LINE GRAPH
 * ===================
 * Purple line graph that draws itself
 * Used in: "Getting traffic" scene background
 *
 * From analysis:
 * - Purple stroke with glow
 * - White dots at inflection points
 * - Line draws from left to right
 * - Upward trending with dips
 */

import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { COLORS } from "../designSystem";

interface LineGraphProps {
    startFrame?: number;
    duration?: number;
    width?: number;
    height?: number;
}

export const LineGraph: React.FC<LineGraphProps> = ({
    startFrame = 0,
    duration = 45,
    width = 1200,
    height = 500,
}) => {
    const frame = useCurrentFrame();

    // Progress of the animation (0 to 1)
    const progress = interpolate(
        frame,
        [startFrame, startFrame + duration],
        [0, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
    );

    // Define the path points (normalized 0-1)
    const points = [
        { x: 0.05, y: 0.9 },   // Start low left
        { x: 0.15, y: 0.7 },   // Up
        { x: 0.25, y: 0.75 },  // Small dip
        { x: 0.35, y: 0.55 },  // Up
        { x: 0.45, y: 0.6 },   // Small dip
        { x: 0.55, y: 0.4 },   // Up
        { x: 0.65, y: 0.45 },  // Small dip
        { x: 0.75, y: 0.25 },  // Up
        { x: 0.85, y: 0.3 },   // Small dip
        { x: 0.95, y: 0.1 },   // End high right
    ];

    // Convert to actual coordinates
    const scaledPoints = points.map(p => ({
        x: p.x * width,
        y: p.y * height,
    }));

    // Create SVG path
    const pathD = scaledPoints.reduce((acc, point, index) => {
        if (index === 0) return `M ${point.x} ${point.y}`;
        return `${acc} L ${point.x} ${point.y}`;
    }, "");

    // Calculate total path length for animation
    const pathLength = 2000; // Approximate

    // Dash offset for drawing animation
    const dashOffset = pathLength * (1 - progress);

    return (
        <div
            style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                width,
                height,
                pointerEvents: "none",
            }}
        >
            <svg
                width={width}
                height={height}
                viewBox={`0 0 ${width} ${height}`}
                style={{ overflow: "visible" }}
            >
                {/* Glow/shadow layer */}
                <path
                    d={pathD}
                    fill="none"
                    stroke={COLORS.purple}
                    strokeWidth={30}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity={0.3}
                    filter="blur(20px)"
                    strokeDasharray={pathLength}
                    strokeDashoffset={dashOffset}
                />

                {/* Main line */}
                <path
                    d={pathD}
                    fill="none"
                    stroke={COLORS.purple}
                    strokeWidth={4}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={pathLength}
                    strokeDashoffset={dashOffset}
                />

                {/* Dots at inflection points */}
                {scaledPoints.map((point, index) => {
                    // Calculate when this dot should appear
                    const dotProgress = index / (scaledPoints.length - 1);
                    const isVisible = progress >= dotProgress;

                    const dotOpacity = interpolate(
                        progress,
                        [dotProgress, dotProgress + 0.05],
                        [0, 1],
                        { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                    );

                    return (
                        <circle
                            key={index}
                            cx={point.x}
                            cy={point.y}
                            r={8}
                            fill={COLORS.white}
                            opacity={isVisible ? dotOpacity : 0}
                        />
                    );
                })}
            </svg>
        </div>
    );
};

export default LineGraph;
