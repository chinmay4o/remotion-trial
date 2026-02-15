/**
 * ASYMMETRIC LAYOUT
 * =================
 * Break free from centered compositions.
 * Off-center positioning creates visual interest and premium feel.
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";

// ============================================
// TYPES
// ============================================

export type LayoutPosition =
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right"
    | "left-center"
    | "right-center"
    | "top-center"
    | "bottom-center"
    | "golden-left"    // Golden ratio positioning
    | "golden-right"
    | "rule-of-thirds-1" // Top-left intersection
    | "rule-of-thirds-2" // Top-right intersection
    | "rule-of-thirds-3" // Bottom-left intersection
    | "rule-of-thirds-4"; // Bottom-right intersection

export interface AsymmetricLayoutProps {
    children: React.ReactNode;
    position?: LayoutPosition;

    // Custom positioning (overrides position)
    x?: number; // percentage from left
    y?: number; // percentage from top

    // Size constraints
    maxWidth?: number; // percentage
    maxHeight?: number; // percentage

    // Animation
    startFrame?: number;
    animateIn?: boolean;
    slideFrom?: "left" | "right" | "top" | "bottom" | "scale" | "none";

    // Styling
    padding?: number;
}

// ============================================
// POSITION CALCULATIONS
// ============================================

const GOLDEN_RATIO = 0.618;

const getPositionCoordinates = (position: LayoutPosition): { x: number; y: number } => {
    switch (position) {
        // Corner positions
        case "top-left":
            return { x: 10, y: 10 };
        case "top-right":
            return { x: 90, y: 10 };
        case "bottom-left":
            return { x: 10, y: 90 };
        case "bottom-right":
            return { x: 90, y: 90 };

        // Edge centers
        case "left-center":
            return { x: 15, y: 50 };
        case "right-center":
            return { x: 85, y: 50 };
        case "top-center":
            return { x: 50, y: 15 };
        case "bottom-center":
            return { x: 50, y: 85 };

        // Golden ratio
        case "golden-left":
            return { x: (1 - GOLDEN_RATIO) * 100, y: 50 };
        case "golden-right":
            return { x: GOLDEN_RATIO * 100, y: 50 };

        // Rule of thirds
        case "rule-of-thirds-1":
            return { x: 33.33, y: 33.33 };
        case "rule-of-thirds-2":
            return { x: 66.66, y: 33.33 };
        case "rule-of-thirds-3":
            return { x: 33.33, y: 66.66 };
        case "rule-of-thirds-4":
            return { x: 66.66, y: 66.66 };

        default:
            return { x: 50, y: 50 };
    }
};

const getSlideOffset = (slideFrom: string): { x: number; y: number } => {
    switch (slideFrom) {
        case "left":
            return { x: -100, y: 0 };
        case "right":
            return { x: 100, y: 0 };
        case "top":
            return { x: 0, y: -100 };
        case "bottom":
            return { x: 0, y: 100 };
        default:
            return { x: 0, y: 0 };
    }
};

// ============================================
// MAIN COMPONENT
// ============================================

export const AsymmetricLayout: React.FC<AsymmetricLayoutProps> = ({
    children,
    position = "golden-left",
    x,
    y,
    maxWidth = 60,
    maxHeight = 80,
    startFrame = 0,
    animateIn = true,
    slideFrom = "left",
    padding = 40,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Calculate position
    const coords = x !== undefined && y !== undefined
        ? { x, y }
        : getPositionCoordinates(position);

    // Calculate animation progress
    const progress = animateIn
        ? spring({
            frame: Math.max(0, frame - startFrame),
            fps,
            config: { damping: 15, stiffness: 80 },
        })
        : 1;

    // Calculate transform
    let transform = "";
    let opacity = 1;

    if (animateIn && progress < 1) {
        if (slideFrom === "scale") {
            const scale = 0.8 + progress * 0.2;
            transform = `translate(-50%, -50%) scale(${scale})`;
            opacity = progress;
        } else if (slideFrom !== "none") {
            const offset = getSlideOffset(slideFrom);
            const offsetX = offset.x * (1 - progress);
            const offsetY = offset.y * (1 - progress);
            transform = `translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px))`;
            opacity = progress;
        } else {
            transform = "translate(-50%, -50%)";
            opacity = progress;
        }
    } else {
        transform = "translate(-50%, -50%)";
    }

    const containerStyle: React.CSSProperties = {
        position: "absolute",
        left: `${coords.x}%`,
        top: `${coords.y}%`,
        transform,
        opacity,
        maxWidth: `${maxWidth}%`,
        maxHeight: `${maxHeight}%`,
        padding,
    };

    if (frame < startFrame) return null;

    return <div style={containerStyle}>{children}</div>;
};

// ============================================
// PRESET LAYOUTS
// ============================================

interface PresetLayoutProps {
    children: React.ReactNode;
    startFrame?: number;
    animateIn?: boolean;
}

export const GoldenLeftLayout: React.FC<PresetLayoutProps> = ({
    children,
    startFrame = 0,
    animateIn = true,
}) => (
    <AsymmetricLayout
        position="golden-left"
        slideFrom="left"
        startFrame={startFrame}
        animateIn={animateIn}
    >
        {children}
    </AsymmetricLayout>
);

export const GoldenRightLayout: React.FC<PresetLayoutProps> = ({
    children,
    startFrame = 0,
    animateIn = true,
}) => (
    <AsymmetricLayout
        position="golden-right"
        slideFrom="right"
        startFrame={startFrame}
        animateIn={animateIn}
    >
        {children}
    </AsymmetricLayout>
);

export const RuleOfThirdsLayout: React.FC<PresetLayoutProps & { quadrant: 1 | 2 | 3 | 4 }> = ({
    children,
    quadrant,
    startFrame = 0,
    animateIn = true,
}) => {
    const positions: Record<number, LayoutPosition> = {
        1: "rule-of-thirds-1",
        2: "rule-of-thirds-2",
        3: "rule-of-thirds-3",
        4: "rule-of-thirds-4",
    };

    const slideDirections: Record<number, "left" | "right" | "top" | "bottom"> = {
        1: "left",
        2: "right",
        3: "left",
        4: "right",
    };

    return (
        <AsymmetricLayout
            position={positions[quadrant]}
            slideFrom={slideDirections[quadrant]}
            startFrame={startFrame}
            animateIn={animateIn}
        >
            {children}
        </AsymmetricLayout>
    );
};

// ============================================
// DUAL ELEMENT LAYOUT
// ============================================

interface DualElementLayoutProps {
    primary: React.ReactNode;
    secondary: React.ReactNode;
    primaryPosition?: LayoutPosition;
    secondaryPosition?: LayoutPosition;
    startFrame?: number;
    stagger?: number;
}

export const DualElementLayout: React.FC<DualElementLayoutProps> = ({
    primary,
    secondary,
    primaryPosition = "golden-left",
    secondaryPosition = "golden-right",
    startFrame = 0,
    stagger = 15,
}) => {
    return (
        <>
            <AsymmetricLayout
                position={primaryPosition}
                startFrame={startFrame}
                animateIn
                slideFrom="left"
            >
                {primary}
            </AsymmetricLayout>
            <AsymmetricLayout
                position={secondaryPosition}
                startFrame={startFrame + stagger}
                animateIn
                slideFrom="right"
            >
                {secondary}
            </AsymmetricLayout>
        </>
    );
};

export default AsymmetricLayout;
