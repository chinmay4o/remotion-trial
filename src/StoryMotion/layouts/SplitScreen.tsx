/**
 * SPLIT SCREEN LAYOUT
 * ===================
 * Multi-panel layouts for visual variety.
 * Break free from center-aligned positioning.
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";

// ============================================
// TYPES
// ============================================

export type SplitDirection = "horizontal" | "vertical";
export type SplitRatio = "50-50" | "60-40" | "70-30" | "33-33-33";

export interface SplitScreenProps {
    children: React.ReactNode[];
    direction?: SplitDirection;
    ratio?: SplitRatio;
    gap?: number;
    startFrame?: number;
    staggerDelay?: number; // frames between each panel
    animateIn?: boolean;
}

// ============================================
// HELPER FUNCTIONS
// ============================================

const getRatioValues = (ratio: SplitRatio): number[] => {
    switch (ratio) {
        case "50-50": return [50, 50];
        case "60-40": return [60, 40];
        case "70-30": return [70, 30];
        case "33-33-33": return [33.33, 33.33, 33.33];
        default: return [50, 50];
    }
};

// ============================================
// SPLIT PANEL COMPONENT
// ============================================

interface SplitPanelProps {
    children: React.ReactNode;
    index: number;
    direction: SplitDirection;
    size: number;
    gap: number;
    startFrame: number;
    staggerDelay: number;
    animateIn: boolean;
    totalPanels: number;
}

const SplitPanel: React.FC<SplitPanelProps> = ({
    children,
    index,
    direction,
    size,
    gap,
    startFrame,
    staggerDelay,
    animateIn,
    totalPanels,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const panelStartFrame = startFrame + index * staggerDelay;

    // Calculate animation progress
    const progress = animateIn
        ? spring({
            frame: Math.max(0, frame - panelStartFrame),
            fps,
            config: { damping: 15, stiffness: 80 },
        })
        : 1;

    // Calculate transform based on direction and index
    const getInitialOffset = () => {
        if (!animateIn) return 0;
        if (direction === "horizontal") {
            return index === 0 ? -100 : index === totalPanels - 1 ? 100 : 0;
        } else {
            return index === 0 ? -100 : index === totalPanels - 1 ? 100 : 0;
        }
    };

    const offset = getInitialOffset() * (1 - progress);
    const transform = direction === "horizontal"
        ? `translateX(${offset}px)`
        : `translateY(${offset}px)`;

    const style: React.CSSProperties = {
        position: "relative",
        flex: `0 0 calc(${size}% - ${gap}px)`,
        overflow: "hidden",
        transform,
        opacity: progress,
    };

    return <div style={style}>{children}</div>;
};

// ============================================
// MAIN COMPONENT
// ============================================

export const SplitScreen: React.FC<SplitScreenProps> = ({
    children,
    direction = "horizontal",
    ratio = "50-50",
    gap = 0,
    startFrame = 0,
    staggerDelay = 10,
    animateIn = true,
}) => {
    const ratioValues = getRatioValues(ratio);
    const childArray = React.Children.toArray(children);

    // Ensure we have the right number of children for the ratio
    const panelsToRender = childArray.slice(0, ratioValues.length);

    const containerStyle: React.CSSProperties = {
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: direction === "horizontal" ? "row" : "column",
        gap: `${gap}px`,
    };

    return (
        <div style={containerStyle}>
            {panelsToRender.map((child, index) => (
                <SplitPanel
                    key={index}
                    index={index}
                    direction={direction}
                    size={ratioValues[index]}
                    gap={gap}
                    startFrame={startFrame}
                    staggerDelay={staggerDelay}
                    animateIn={animateIn}
                    totalPanels={panelsToRender.length}
                >
                    {child}
                </SplitPanel>
            ))}
        </div>
    );
};

// ============================================
// PRESET LAYOUTS
// ============================================

export const HalfAndHalf: React.FC<{ left: React.ReactNode; right: React.ReactNode; startFrame?: number }> = ({
    left,
    right,
    startFrame = 0,
}) => (
    <SplitScreen direction="horizontal" ratio="50-50" startFrame={startFrame}>
        {left}
        {right}
    </SplitScreen>
);

export const TwoThirdsOneThird: React.FC<{ main: React.ReactNode; side: React.ReactNode; startFrame?: number }> = ({
    main,
    side,
    startFrame = 0,
}) => (
    <SplitScreen direction="horizontal" ratio="70-30" startFrame={startFrame}>
        {main}
        {side}
    </SplitScreen>
);

export const TopAndBottom: React.FC<{ top: React.ReactNode; bottom: React.ReactNode; startFrame?: number }> = ({
    top,
    bottom,
    startFrame = 0,
}) => (
    <SplitScreen direction="vertical" ratio="50-50" startFrame={startFrame}>
        {top}
        {bottom}
    </SplitScreen>
);

export default SplitScreen;
