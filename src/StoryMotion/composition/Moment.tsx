/**
 * MOMENT COMPONENT
 * ================
 * Wraps content with moment-appropriate styling and animation.
 * Based on emotional intent from the storytelling framework.
 *
 * This is the bridge between narrative intent and visual execution.
 */

import React from "react";
import { useCurrentFrame, useVideoConfig, spring } from "remotion";
import { type MomentType, MOMENT_METADATA } from "../story/MomentTypes";

// ============================================
// TYPES
// ============================================

export interface MomentProps {
    children: React.ReactNode;
    type: MomentType;
    startFrame: number;
    duration?: number; // uses suggested duration if not provided
    exitFrame?: number;

    // Visual overrides
    colorOverride?: string;
    intensityMultiplier?: number; // 0.5 = subtle, 1 = normal, 2 = intense

    // Layout
    fullScreen?: boolean;
    position?: "center" | "top" | "bottom" | "left" | "right";
}

// ============================================
// MOMENT VISUAL STYLES
// ============================================

interface MomentVisualStyle {
    backgroundColor: string;
    backgroundGradient?: string;
    textColor: string;
    accentColor: string;
    enterAnimation: string;
    exitAnimation: string;
    screenShake?: boolean;
    pulse?: boolean;
    glow?: boolean;
}

const getMomentVisualStyle = (type: MomentType): MomentVisualStyle => {
    const metadata = MOMENT_METADATA[type];

    // Base styles by color mood
    const moodStyles: Record<string, Partial<MomentVisualStyle>> = {
        dark: {
            backgroundColor: "#0a0a0a",
            backgroundGradient: "linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 100%)",
            textColor: "#ffffff",
            accentColor: "#666666",
        },
        muted: {
            backgroundColor: "#1a1a2e",
            backgroundGradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
            textColor: "#e0e0e0",
            accentColor: "#4a5568",
        },
        bright: {
            backgroundColor: "#ffffff",
            backgroundGradient: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
            textColor: "#1a202c",
            accentColor: "#3182ce",
        },
        vibrant: {
            backgroundColor: "#0f0f23",
            backgroundGradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            textColor: "#ffffff",
            accentColor: "#f6e05e",
        },
    };

    // Animation styles by energy level
    const energyAnimations: Record<string, { enter: string; exit: string }> = {
        low: {
            enter: "fade-slow",
            exit: "fade-slow",
        },
        medium: {
            enter: "slide-up",
            exit: "slide-down",
        },
        high: {
            enter: "burst",
            exit: "burst-out",
        },
    };

    const moodStyle = moodStyles[metadata.colorMood] || moodStyles.muted;
    const energyAnim = energyAnimations[metadata.energy] || energyAnimations.medium;

    // Special effects by moment type
    const specialEffects: Partial<MomentVisualStyle> = {};

    switch (type) {
        case "impact":
            specialEffects.screenShake = true;
            break;
        case "celebration":
        case "revelation":
            specialEffects.pulse = true;
            specialEffects.glow = true;
            break;
        case "urgency":
            specialEffects.pulse = true;
            break;
    }

    return {
        backgroundColor: moodStyle.backgroundColor || "#0a0a0a",
        backgroundGradient: moodStyle.backgroundGradient,
        textColor: moodStyle.textColor || "#ffffff",
        accentColor: moodStyle.accentColor || "#3182ce",
        enterAnimation: energyAnim.enter,
        exitAnimation: energyAnim.exit,
        ...specialEffects,
    };
};

// ============================================
// MAIN COMPONENT
// ============================================

export const Moment: React.FC<MomentProps> = ({
    children,
    type,
    startFrame,
    duration,
    exitFrame,
    colorOverride,
    intensityMultiplier = 1,
    fullScreen = true,
    position = "center",
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const metadata = MOMENT_METADATA[type];
    const visualStyle = getMomentVisualStyle(type);

    // Calculate duration
    const actualDuration = duration
        ? duration
        : metadata.suggestedDuration.max * fps;

    const actualExitFrame = exitFrame ?? startFrame + actualDuration;

    // Don't render before start
    if (frame < startFrame) return null;

    // Calculate progress
    const enterProgress = spring({
        frame: frame - startFrame,
        fps,
        config: {
            damping: metadata.energy === "high" ? 12 : 18,
            stiffness: metadata.energy === "high" ? 100 : 60,
        },
    });

    const exitProgress = frame >= actualExitFrame
        ? spring({
            frame: frame - actualExitFrame,
            fps,
            config: { damping: 20, stiffness: 100 },
        })
        : 0;

    // Don't render after full exit
    if (exitProgress >= 1) return null;

    // Calculate transforms
    let transform = "";
    let opacity = enterProgress * (1 - exitProgress);

    // Enter animations
    switch (visualStyle.enterAnimation) {
        case "fade-slow":
            opacity = enterProgress * (1 - exitProgress);
            break;
        case "slide-up":
            const slideOffset = 50 * (1 - enterProgress) * intensityMultiplier;
            transform = `translateY(${slideOffset}px)`;
            break;
        case "burst":
            const burstScale = 0.8 + enterProgress * 0.2;
            transform = `scale(${burstScale})`;
            break;
    }

    // Screen shake effect
    if (visualStyle.screenShake && frame < startFrame + 10) {
        const shakeIntensity = 5 * intensityMultiplier * (1 - (frame - startFrame) / 10);
        const shakeX = Math.sin(frame * 50) * shakeIntensity;
        const shakeY = Math.cos(frame * 50) * shakeIntensity;
        transform += ` translate(${shakeX}px, ${shakeY}px)`;
    }

    // Pulse effect
    let pulseScale = 1;
    if (visualStyle.pulse) {
        const pulseFreq = metadata.energy === "high" ? 0.2 : 0.1;
        pulseScale = 1 + Math.sin((frame - startFrame) * pulseFreq) * 0.02 * intensityMultiplier;
    }

    // Glow effect
    let boxShadow = "";
    if (visualStyle.glow) {
        const glowIntensity = 20 * intensityMultiplier * enterProgress;
        boxShadow = `0 0 ${glowIntensity}px ${visualStyle.accentColor}40`;
    }

    // Position styles
    const getPositionStyle = (): React.CSSProperties => {
        const base: React.CSSProperties = {
            position: "absolute",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
        };

        if (fullScreen) {
            return { ...base, inset: 0 };
        }

        switch (position) {
            case "top":
                return { ...base, top: 0, left: 0, right: 0, height: "50%" };
            case "bottom":
                return { ...base, bottom: 0, left: 0, right: 0, height: "50%" };
            case "left":
                return { ...base, top: 0, bottom: 0, left: 0, width: "50%" };
            case "right":
                return { ...base, top: 0, bottom: 0, right: 0, width: "50%" };
            default:
                return { ...base, inset: 0 };
        }
    };

    const containerStyle: React.CSSProperties = {
        ...getPositionStyle(),
        backgroundColor: colorOverride || visualStyle.backgroundColor,
        background: colorOverride ? undefined : visualStyle.backgroundGradient,
        color: visualStyle.textColor,
        transform: `${transform} scale(${pulseScale})`,
        opacity,
        boxShadow,
        overflow: "hidden",
    };

    return (
        <div style={containerStyle} data-moment-type={type}>
            {children}
        </div>
    );
};

// ============================================
// PRESET MOMENTS
// ============================================

interface QuickMomentProps {
    children: React.ReactNode;
    startFrame: number;
    exitFrame?: number;
}

export const ImpactMoment: React.FC<QuickMomentProps> = (props) => (
    <Moment {...props} type="impact" intensityMultiplier={1.5} />
);

export const RevelationMoment: React.FC<QuickMomentProps> = (props) => (
    <Moment {...props} type="revelation" />
);

export const CelebrationMoment: React.FC<QuickMomentProps> = (props) => (
    <Moment {...props} type="celebration" intensityMultiplier={1.3} />
);

export const TensionMoment: React.FC<QuickMomentProps> = (props) => (
    <Moment {...props} type="tension" />
);

export const UrgencyMoment: React.FC<QuickMomentProps> = (props) => (
    <Moment {...props} type="urgency" intensityMultiplier={1.2} />
);

export default Moment;
