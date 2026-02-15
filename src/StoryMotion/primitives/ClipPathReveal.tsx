/**
 * CLIP PATH REVEAL
 * ================
 * Mask-based reveal transitions for premium motion graphics.
 * Content clips in through animated masks for dramatic reveals.
 *
 * Types:
 * - wipe: Content slides in from a direction
 * - circle: Circular reveal expanding from center or custom point
 * - polygon: Custom polygon shape reveal
 * - diagonal: Diagonal wipe effect
 * - blinds: Horizontal/vertical blinds effect
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";

// ============================================
// TYPES
// ============================================

export type RevealType = "wipe" | "circle" | "polygon" | "diagonal" | "blinds";
export type Direction = "left" | "right" | "up" | "down";

export interface ClipPathRevealProps {
    children: React.ReactNode;
    startFrame: number;
    exitFrame?: number;
    duration?: number; // frames for the reveal

    // Reveal options
    type?: RevealType;
    direction?: Direction;

    // Circle reveal options
    circleOrigin?: { x: number; y: number }; // percentage (0-100)
    maxRadius?: number; // percentage

    // Blinds options
    blindsCount?: number;
    blindsDirection?: "horizontal" | "vertical";

    // Animation
    springConfig?: { damping: number; stiffness: number };

    // Exit
    exitReverse?: boolean; // reverse the reveal on exit
}

// ============================================
// CLIP PATH GENERATORS
// ============================================

const generateWipeClipPath = (progress: number, direction: Direction): string => {
    switch (direction) {
        case "left":
            return `inset(0 ${100 - progress * 100}% 0 0)`;
        case "right":
            return `inset(0 0 0 ${100 - progress * 100}%)`;
        case "up":
            return `inset(${100 - progress * 100}% 0 0 0)`;
        case "down":
            return `inset(0 0 ${100 - progress * 100}% 0)`;
        default:
            return `inset(0 ${100 - progress * 100}% 0 0)`;
    }
};

const generateCircleClipPath = (
    progress: number,
    origin: { x: number; y: number },
    maxRadius: number
): string => {
    const radius = progress * maxRadius;
    return `circle(${radius}% at ${origin.x}% ${origin.y}%)`;
};

const generateDiagonalClipPath = (progress: number, direction: Direction): string => {
    const p = progress * 150; // overshoot to ensure full coverage
    switch (direction) {
        case "left":
            return `polygon(0 0, ${p}% 0, ${p - 50}% 100%, 0 100%)`;
        case "right":
            return `polygon(${100 - p}% 0, 100% 0, 100% 100%, ${150 - p}% 100%)`;
        case "up":
            return `polygon(0 0, 100% 0, 100% ${p}%, 0 ${p - 50}%)`;
        case "down":
            return `polygon(0 ${100 - p}%, 100% ${150 - p}%, 100% 100%, 0 100%)`;
        default:
            return `polygon(0 0, ${p}% 0, ${p - 50}% 100%, 0 100%)`;
    }
};

// ============================================
// MAIN COMPONENT
// ============================================

export const ClipPathReveal: React.FC<ClipPathRevealProps> = ({
    children,
    startFrame,
    exitFrame = Infinity,
    duration = 20,
    type = "wipe",
    direction = "left",
    circleOrigin = { x: 50, y: 50 },
    maxRadius = 150,
    blindsCount = 5,
    blindsDirection = "horizontal",
    springConfig = { damping: 15, stiffness: 80 },
    exitReverse = true,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Don't render before start
    if (frame < startFrame) return null;

    // Calculate enter progress
    const enterProgress = spring({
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

    // Calculate final progress
    let progress = enterProgress;
    if (isExiting && exitReverse) {
        progress = 1 - exitProgress;
    }

    // Don't render if fully hidden
    if (progress <= 0) return null;

    // Generate clip path based on type
    let clipPath: string;
    switch (type) {
        case "wipe":
            clipPath = generateWipeClipPath(progress, direction);
            break;
        case "circle":
            clipPath = generateCircleClipPath(progress, circleOrigin, maxRadius);
            break;
        case "diagonal":
            clipPath = generateDiagonalClipPath(progress, direction);
            break;
        case "blinds":
            // Blinds use a different approach - multiple insets
            clipPath = generateWipeClipPath(progress, direction); // fallback
            break;
        default:
            clipPath = generateWipeClipPath(progress, direction);
    }

    // For blinds, we use a different rendering approach
    if (type === "blinds") {
        const blindElements: React.ReactNode[] = [];
        const blindHeight = 100 / blindsCount;

        for (let i = 0; i < blindsCount; i++) {
            const blindDelay = i * 2; // stagger frames
            const blindProgress = spring({
                frame: Math.max(0, frame - startFrame - blindDelay),
                fps,
                config: springConfig,
            });

            const exitBlindProgress = isExiting
                ? spring({
                    frame: Math.max(0, frame - exitFrame - (blindsCount - i - 1) * 2),
                    fps,
                    config: { damping: 20, stiffness: 100 },
                })
                : 0;

            const finalBlindProgress = exitReverse && isExiting
                ? 1 - exitBlindProgress
                : blindProgress;

            if (finalBlindProgress <= 0) continue;

            const blindStyle: React.CSSProperties = blindsDirection === "horizontal"
                ? {
                    position: "absolute",
                    top: `${i * blindHeight}%`,
                    left: 0,
                    right: 0,
                    height: `${blindHeight}%`,
                    clipPath: `inset(0 ${100 - finalBlindProgress * 100}% 0 0)`,
                    overflow: "hidden",
                }
                : {
                    position: "absolute",
                    left: `${i * blindHeight}%`,
                    top: 0,
                    bottom: 0,
                    width: `${blindHeight}%`,
                    clipPath: `inset(0 0 ${100 - finalBlindProgress * 100}% 0)`,
                    overflow: "hidden",
                };

            blindElements.push(
                <div key={i} style={blindStyle}>
                    <div
                        style={{
                            position: "absolute",
                            top: blindsDirection === "horizontal" ? `-${i * blindHeight}%` : 0,
                            left: blindsDirection === "vertical" ? `-${i * blindHeight}%` : 0,
                            width: blindsDirection === "horizontal" ? "100%" : `${blindsCount * 100}%`,
                            height: blindsDirection === "vertical" ? "100%" : `${blindsCount * 100}%`,
                        }}
                    >
                        {children}
                    </div>
                </div>
            );
        }

        return (
            <div style={{ position: "relative", width: "100%", height: "100%" }}>
                {blindElements}
            </div>
        );
    }

    // Standard clip path rendering
    const style: React.CSSProperties = {
        clipPath,
        WebkitClipPath: clipPath,
    };

    // Add fade for exit if not using reverse
    if (isExiting && !exitReverse) {
        style.opacity = 1 - exitProgress;
    }

    return <div style={style}>{children}</div>;
};

// ============================================
// PRESET REVEALS
// ============================================

export const WipeReveal: React.FC<Omit<ClipPathRevealProps, "type">> = (props) => (
    <ClipPathReveal {...props} type="wipe" />
);

export const CircleReveal: React.FC<Omit<ClipPathRevealProps, "type">> = (props) => (
    <ClipPathReveal {...props} type="circle" />
);

export const DiagonalReveal: React.FC<Omit<ClipPathRevealProps, "type">> = (props) => (
    <ClipPathReveal {...props} type="diagonal" />
);

export const BlindsReveal: React.FC<Omit<ClipPathRevealProps, "type">> = (props) => (
    <ClipPathReveal {...props} type="blinds" />
);

export default ClipPathReveal;
