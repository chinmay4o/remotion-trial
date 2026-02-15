/**
 * TRANSFORM 3D
 * ============
 * CSS 3D transforms for premium depth and perspective effects.
 * Card flips, tilts, rotations, and depth compositions.
 *
 * Effects:
 * - tilt: Subtle 3D tilt effect
 * - flip: Card flip animation (X or Y axis)
 * - rotate: Continuous 3D rotation
 * - swing: Pendulum-like swing
 * - float: Floating with subtle rotation
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";

// ============================================
// TYPES
// ============================================

export type Transform3DMode =
    | "tilt"
    | "flip"
    | "flipX"
    | "flipY"
    | "rotate"
    | "rotateY"
    | "swing"
    | "float"
    | "push"
    | "custom";

export interface Transform3DProps {
    children: React.ReactNode;
    startFrame: number;
    exitFrame?: number;

    // Transform mode
    mode?: Transform3DMode;

    // Tilt settings
    tiltX?: number; // degrees
    tiltY?: number; // degrees
    tiltZ?: number; // degrees

    // Perspective
    perspective?: number;
    perspectiveOrigin?: string;

    // Animation
    duration?: number; // frames
    loop?: boolean;
    springConfig?: { damping: number; stiffness: number };

    // Position
    x?: number;
    y?: number;

    // Custom transform function (for mode: "custom")
    customTransform?: (progress: number, frame: number) => string;
}

// ============================================
// TRANSFORM GENERATORS
// ============================================

const generateTiltTransform = (
    progress: number,
    tiltX: number,
    tiltY: number,
    tiltZ: number
): string => {
    return `rotateX(${tiltX * progress}deg) rotateY(${tiltY * progress}deg) rotateZ(${tiltZ * progress}deg)`;
};

const generateFlipTransform = (
    progress: number,
    axis: "X" | "Y"
): string => {
    const rotation = 180 * progress;
    return axis === "X"
        ? `rotateX(${rotation}deg)`
        : `rotateY(${rotation}deg)`;
};

const generateSwingTransform = (
    frame: number,
    startFrame: number,
    amplitude: number = 15
): string => {
    const elapsed = frame - startFrame;
    const decay = Math.exp(-elapsed * 0.02);
    const angle = Math.sin(elapsed * 0.15) * amplitude * decay;
    return `rotateZ(${angle}deg)`;
};

const generateFloatTransform = (
    frame: number,
    startFrame: number
): string => {
    const elapsed = frame - startFrame;
    const y = Math.sin(elapsed * 0.05) * 10;
    const rotateX = Math.sin(elapsed * 0.03) * 3;
    const rotateY = Math.cos(elapsed * 0.04) * 3;
    return `translateY(${y}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
};

const generateRotateTransform = (
    frame: number,
    startFrame: number,
    axis: "Y" | "XYZ" = "Y"
): string => {
    const elapsed = frame - startFrame;
    const angle = (elapsed * 2) % 360;

    if (axis === "Y") {
        return `rotateY(${angle}deg)`;
    }
    return `rotateX(${angle * 0.5}deg) rotateY(${angle}deg) rotateZ(${angle * 0.3}deg)`;
};

const generatePushTransform = (progress: number): string => {
    const scale = 1 - progress * 0.1;
    const translateZ = -50 * progress;
    return `translateZ(${translateZ}px) scale(${scale})`;
};

// ============================================
// MAIN COMPONENT
// ============================================

export const Transform3D: React.FC<Transform3DProps> = ({
    children,
    startFrame,
    exitFrame = Infinity,
    mode = "tilt",
    tiltX = 0,
    tiltY = 15,
    tiltZ = 0,
    perspective = 1000,
    perspectiveOrigin = "center",
    duration = 30,
    loop = false,
    springConfig = { damping: 15, stiffness: 80 },
    x = 0,
    y = 0,
    customTransform,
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

    // Don't render if fully exited
    if (exitProgress >= 1) return null;

    // Calculate progress for looping animations
    const loopProgress = loop
        ? ((frame - startFrame) % duration) / duration
        : enterProgress;

    // Generate transform based on mode
    let transform = "";

    switch (mode) {
        case "tilt":
            transform = generateTiltTransform(enterProgress, tiltX, tiltY, tiltZ);
            break;
        case "flip":
        case "flipY":
            transform = generateFlipTransform(loopProgress, "Y");
            break;
        case "flipX":
            transform = generateFlipTransform(loopProgress, "X");
            break;
        case "rotate":
            transform = generateRotateTransform(frame, startFrame, "XYZ");
            break;
        case "rotateY":
            transform = generateRotateTransform(frame, startFrame, "Y");
            break;
        case "swing":
            transform = generateSwingTransform(frame, startFrame);
            break;
        case "float":
            transform = generateFloatTransform(frame, startFrame);
            break;
        case "push":
            transform = generatePushTransform(enterProgress);
            break;
        case "custom":
            transform = customTransform
                ? customTransform(enterProgress, frame)
                : "";
            break;
    }

    // Apply exit transform
    if (isExiting) {
        const exitScale = 1 - exitProgress * 0.2;
        transform += ` scale(${exitScale})`;
    }

    const opacity = 1 - exitProgress;

    const containerStyle: React.CSSProperties = {
        position: "absolute",
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        transform: `translate(-50%, -50%)`,
        perspective,
        perspectiveOrigin,
    };

    const innerStyle: React.CSSProperties = {
        transform,
        transformStyle: "preserve-3d",
        opacity,
        transition: mode === "swing" || mode === "float" ? "none" : undefined,
    };

    return (
        <div style={containerStyle}>
            <div style={innerStyle}>{children}</div>
        </div>
    );
};

// ============================================
// PRESET COMPONENTS
// ============================================

interface CardFlipProps {
    front: React.ReactNode;
    back: React.ReactNode;
    startFrame: number;
    flipFrame?: number; // when to flip
    x?: number;
    y?: number;
}

export const CardFlip: React.FC<CardFlipProps> = ({
    front,
    back,
    startFrame,
    flipFrame,
    x = 0,
    y = 0,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const actualFlipFrame = flipFrame ?? startFrame + 30;

    // Calculate flip progress
    const flipProgress = spring({
        frame: Math.max(0, frame - actualFlipFrame),
        fps,
        config: { damping: 15, stiffness: 60 },
    });

    const enterProgress = spring({
        frame: Math.max(0, frame - startFrame),
        fps,
        config: { damping: 15, stiffness: 80 },
    });

    if (frame < startFrame) return null;

    const frontRotation = flipProgress * 180;
    const backRotation = 180 - flipProgress * 180;

    const containerStyle: React.CSSProperties = {
        position: "absolute",
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        transform: `translate(-50%, -50%) scale(${0.8 + enterProgress * 0.2})`,
        perspective: 1000,
        opacity: enterProgress,
    };

    const cardStyle: React.CSSProperties = {
        transformStyle: "preserve-3d",
        position: "relative",
    };

    const faceStyle: React.CSSProperties = {
        backfaceVisibility: "hidden",
        position: "absolute",
        top: 0,
        left: 0,
    };

    return (
        <div style={containerStyle}>
            <div style={cardStyle}>
                <div
                    style={{
                        ...faceStyle,
                        transform: `rotateY(${frontRotation}deg)`,
                        zIndex: flipProgress < 0.5 ? 2 : 1,
                    }}
                >
                    {front}
                </div>
                <div
                    style={{
                        ...faceStyle,
                        transform: `rotateY(${backRotation}deg)`,
                        zIndex: flipProgress >= 0.5 ? 2 : 1,
                    }}
                >
                    {back}
                </div>
            </div>
        </div>
    );
};

interface TiltOnHoverProps {
    children: React.ReactNode;
    startFrame: number;
    tiltAmount?: number;
    x?: number;
    y?: number;
}

export const TiltReveal: React.FC<TiltOnHoverProps> = ({
    children,
    startFrame,
    tiltAmount = 20,
    x = 0,
    y = 0,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const progress = spring({
        frame: Math.max(0, frame - startFrame),
        fps,
        config: { damping: 12, stiffness: 60 },
    });

    if (frame < startFrame) return null;

    // Start tilted, animate to flat
    const tiltX = tiltAmount * (1 - progress);
    const tiltY = -tiltAmount * 0.5 * (1 - progress);

    const containerStyle: React.CSSProperties = {
        position: "absolute",
        left: `calc(50% + ${x}px)`,
        top: `calc(50% + ${y}px)`,
        transform: `translate(-50%, -50%)`,
        perspective: 1000,
    };

    const innerStyle: React.CSSProperties = {
        transform: `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`,
        transformStyle: "preserve-3d",
        opacity: progress,
    };

    return (
        <div style={containerStyle}>
            <div style={innerStyle}>{children}</div>
        </div>
    );
};

interface FloatingCardProps {
    children: React.ReactNode;
    startFrame: number;
    x?: number;
    y?: number;
}

export const FloatingCard: React.FC<FloatingCardProps> = ({
    children,
    startFrame,
    x = 0,
    y = 0,
}) => {
    return (
        <Transform3D
            startFrame={startFrame}
            mode="float"
            x={x}
            y={y}
            perspective={800}
        >
            {children}
        </Transform3D>
    );
};

interface SpinningElementProps {
    children: React.ReactNode;
    startFrame: number;
    axis?: "Y" | "XYZ";
    x?: number;
    y?: number;
}

export const SpinningElement: React.FC<SpinningElementProps> = ({
    children,
    startFrame,
    axis = "Y",
    x = 0,
    y = 0,
}) => {
    return (
        <Transform3D
            startFrame={startFrame}
            mode={axis === "Y" ? "rotateY" : "rotate"}
            loop
            x={x}
            y={y}
        >
            {children}
        </Transform3D>
    );
};

export default Transform3D;
