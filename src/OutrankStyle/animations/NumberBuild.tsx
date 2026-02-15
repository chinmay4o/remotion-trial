/**
 * NUMBER BUILD UP ANIMATION
 * ==========================
 * Number counts up from start to end value
 * Used for: statistics, metrics, impressive numbers
 *
 * From analysis:
 * - Smooth counting animation
 * - Optional progress bar
 * - Format as integer or with suffix (K, M, %)
 */

import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { COLORS, TYPOGRAPHY, PATTERNS } from "../designSystem";

interface NumberBuildProps {
    startValue?: number;
    endValue: number;
    startFrame: number;
    duration?: number;
    prefix?: string;        // e.g., "$"
    suffix?: string;        // e.g., "K", "%", "+"
    decimals?: number;
    fontSize?: number;
    fontWeight?: number;
    color?: string;
    showProgressBar?: boolean;
    progressBarColor?: string;
    style?: React.CSSProperties;
}

export const NumberBuild: React.FC<NumberBuildProps> = ({
    startValue = 0,
    endValue,
    startFrame,
    duration = PATTERNS.numberBuild.duration,
    prefix = "",
    suffix = "",
    decimals = 0,
    fontSize = TYPOGRAPHY.sizes.hero,
    fontWeight = TYPOGRAPHY.weights.black,
    color = COLORS.white,
    showProgressBar = false,
    progressBarColor = COLORS.accent,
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

    const currentValue = interpolate(progress, [0, 1], [startValue, endValue]);
    const displayValue = decimals > 0
        ? currentValue.toFixed(decimals)
        : Math.floor(currentValue).toLocaleString();

    const opacity = interpolate(
        frame,
        [startFrame, startFrame + 10],
        [0, 1],
        { extrapolateRight: "clamp", extrapolateLeft: "clamp" }
    );

    return (
        <div
            style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                opacity,
                ...style,
            }}
        >
            <span
                style={{
                    fontFamily: TYPOGRAPHY.fontFamily,
                    fontSize,
                    fontWeight,
                    color,
                }}
            >
                {prefix}{displayValue}{suffix}
            </span>

            {showProgressBar && (
                <div
                    style={{
                        width: "200px",
                        height: "8px",
                        backgroundColor: "rgba(255,255,255,0.2)",
                        borderRadius: "4px",
                        marginTop: "16px",
                        overflow: "hidden",
                    }}
                >
                    <div
                        style={{
                            width: `${progress * 100}%`,
                            height: "100%",
                            backgroundColor: progressBarColor,
                            borderRadius: "4px",
                            transition: "width 0.1s ease-out",
                        }}
                    />
                </div>
            )}
        </div>
    );
};

// Preset for percentage stats
export const PercentageBuild: React.FC<Omit<NumberBuildProps, "suffix">> = (props) => (
    <NumberBuild {...props} suffix="%" />
);

// Preset for currency stats
export const CurrencyBuild: React.FC<Omit<NumberBuildProps, "prefix">> = (props) => (
    <NumberBuild {...props} prefix="$" />
);

export default NumberBuild;
