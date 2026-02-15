/**
 * PROFESSIONAL DECORATIVE ELEMENTS
 * =================================
 * Using Lucide icons and Remotion shapes for meaningful,
 * professional motion graphics elements.
 * Supports flexible enter/exit animations from animation vocabulary.
 */

import React from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import {
    // SEO & Search
    Search,
    Target,
    TrendingUp,
    BarChart3,
    LineChart,
    // Content & Writing
    FileText,
    PenTool,
    Sparkles,
    Type,
    AlignLeft,
    // Publishing & Integration
    Globe,
    Zap,
    Link2,
    Share2,
    Send,
    // Growth & Success
    Rocket,
    ArrowUpRight,
    Trophy,
    Star,
    CheckCircle2,
    // Technology & AI
    Cpu,
    BrainCircuit,
    Workflow,
    Settings,
    Database,
    // Generic
    Circle,
    Square,
    Triangle,
    Hexagon,
    LucideIcon,
} from "lucide-react";
import { COLORS, ANIMATION, DECORATIVE } from "./designSystem";
import {
    EnterAnimation,
    ExitAnimation,
    calculateAnimationState,
    animationStateToStyle,
} from "./animationVocabulary";

// ============================================
// TYPES
// ============================================

interface BaseAnimationProps {
    startFrame: number;
    exitFrame: number;
    enterAnimation?: EnterAnimation;
    exitAnimation?: ExitAnimation;
}

type IconName =
    | "search" | "target" | "trending" | "barChart" | "lineChart"
    | "fileText" | "pen" | "sparkles" | "type" | "alignLeft"
    | "globe" | "zap" | "link" | "share" | "send"
    | "rocket" | "arrowUp" | "trophy" | "star" | "check"
    | "cpu" | "brain" | "workflow" | "settings" | "database"
    | "circle" | "square" | "triangle" | "hexagon";

// Icon mapping
const ICONS: Record<IconName, LucideIcon> = {
    search: Search,
    target: Target,
    trending: TrendingUp,
    barChart: BarChart3,
    lineChart: LineChart,
    fileText: FileText,
    pen: PenTool,
    sparkles: Sparkles,
    type: Type,
    alignLeft: AlignLeft,
    globe: Globe,
    zap: Zap,
    link: Link2,
    share: Share2,
    send: Send,
    rocket: Rocket,
    arrowUp: ArrowUpRight,
    trophy: Trophy,
    star: Star,
    check: CheckCircle2,
    cpu: Cpu,
    brain: BrainCircuit,
    workflow: Workflow,
    settings: Settings,
    database: Database,
    circle: Circle,
    square: Square,
    triangle: Triangle,
    hexagon: Hexagon,
};

// ============================================
// FLOATING ICON - Professional animated icons
// ============================================

interface FloatingIconProps extends BaseAnimationProps {
    icon: IconName;
    x: number;
    y: number;
    size?: number;
    color?: string;
    strokeWidth?: number;
    rotation?: number;
    filled?: boolean;
    pulse?: boolean;
    spin?: boolean;
}

export const FloatingIcon: React.FC<FloatingIconProps> = ({
    icon,
    startFrame,
    exitFrame,
    enterAnimation = "popBounce",
    exitAnimation = "shrink",
    x,
    y,
    size = 48,
    color = COLORS.primary,
    strokeWidth = 1.5,
    rotation = 0,
    filled = false,
    pulse = false,
    spin = false,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < startFrame) return null;

    const IconComponent = ICONS[icon];
    if (!IconComponent) return null;

    // Use animation vocabulary
    const animState = calculateAnimationState(
        frame,
        startFrame,
        exitFrame,
        fps,
        enterAnimation,
        exitAnimation
    );

    if (animState.scale <= 0 || animState.opacity <= 0) return null;

    // Pulse effect (subtle scale oscillation)
    const pulseScale = pulse
        ? 1 + Math.sin((frame - startFrame) * 0.1) * 0.05
        : 1;

    // Rotation - can spin slowly or use animation rotation
    const currentRotation = spin
        ? rotation + ((frame - startFrame) * 0.5)
        : rotation + animState.rotation;

    const containerSize = size + (filled ? 24 : 0);

    return (
        <div
            style={{
                position: "absolute",
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: `translate(-50%, -50%) translate(${animState.translateX}px, ${animState.translateY}px) scale(${animState.scale * pulseScale}) rotate(${currentRotation}deg)`,
                opacity: animState.opacity * 0.6,
                filter: animState.blur > 0 ? `blur(${animState.blur}px)` : undefined,
                zIndex: DECORATIVE.zIndex.decorativeBehind,
            }}
        >
            {filled ? (
                <div
                    style={{
                        width: containerSize,
                        height: containerSize,
                        borderRadius: "50%",
                        backgroundColor: `${color}15`,
                        border: `1.5px solid ${color}30`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <IconComponent
                        size={size}
                        color={color}
                        strokeWidth={strokeWidth}
                    />
                </div>
            ) : (
                <IconComponent
                    size={size}
                    color={color}
                    strokeWidth={strokeWidth}
                />
            )}
        </div>
    );
};

// ============================================
// ICON BADGE - Icon with label
// ============================================

interface IconBadgeProps extends BaseAnimationProps {
    icon: IconName;
    label: string;
    x: number;
    y: number;
    iconSize?: number;
    color?: string;
}

export const IconBadge: React.FC<IconBadgeProps> = ({
    icon,
    label,
    startFrame,
    exitFrame,
    enterAnimation = "scaleInSubtle",
    exitAnimation = "shrink",
    x,
    y,
    iconSize = 24,
    color = COLORS.primary,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < startFrame) return null;

    const IconComponent = ICONS[icon];
    if (!IconComponent) return null;

    // Use animation vocabulary
    const animState = calculateAnimationState(
        frame,
        startFrame,
        exitFrame,
        fps,
        enterAnimation,
        exitAnimation
    );

    if (animState.opacity <= 0) return null;

    return (
        <div
            style={{
                position: "absolute",
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: `translate(-50%, -50%) translate(${animState.translateX}px, ${animState.translateY}px) scale(${animState.scale})`,
                opacity: animState.opacity,
                filter: animState.blur > 0 ? `blur(${animState.blur}px)` : undefined,
                display: "flex",
                alignItems: "center",
                gap: 12,
                padding: "14px 24px",
                backgroundColor: COLORS.white,
                border: `2px solid ${color}20`,
                borderRadius: 16,
                boxShadow: `0 8px 32px ${color}15`,
                zIndex: DECORATIVE.zIndex.content,
            }}
        >
            <div
                style={{
                    width: iconSize + 16,
                    height: iconSize + 16,
                    borderRadius: 10,
                    backgroundColor: `${color}10`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                <IconComponent size={iconSize} color={color} strokeWidth={2} />
            </div>
            <span
                style={{
                    fontSize: 20,
                    fontWeight: 600,
                    color: COLORS.black,
                }}
            >
                {label}
            </span>
        </div>
    );
};

// ============================================
// ANIMATED RING - Expanding circle outline
// ============================================

interface AnimatedRingProps extends BaseAnimationProps {
    x: number;
    y: number;
    size?: number;
    color?: string;
    strokeWidth?: number;
}

export const AnimatedRing: React.FC<AnimatedRingProps> = ({
    startFrame,
    exitFrame,
    x,
    y,
    size = 80,
    color = COLORS.primary,
    strokeWidth = 2,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < startFrame) return null;

    const enterProgress = spring({
        frame: frame - startFrame,
        fps,
        config: { damping: 15, stiffness: 80 },
    });

    const exitProgress = spring({
        frame: frame - exitFrame,
        fps,
        config: ANIMATION.spring.exit,
    });

    const isExiting = frame >= exitFrame;
    const scale = isExiting ? 1 + exitProgress * 0.3 : 0.5 + enterProgress * 0.5;
    const opacity = isExiting ? (1 - exitProgress) * 0.2 : enterProgress * 0.2;

    if (opacity <= 0) return null;

    return (
        <div
            style={{
                position: "absolute",
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: `translate(-50%, -50%) scale(${scale})`,
                width: size,
                height: size,
                borderRadius: "50%",
                border: `${strokeWidth}px solid ${color}`,
                opacity,
                zIndex: DECORATIVE.zIndex.background,
            }}
        />
    );
};

// ============================================
// GRADIENT ORB - Soft glowing orb
// ============================================

interface GradientOrbProps extends BaseAnimationProps {
    x: number;
    y: number;
    size?: number;
    color?: string;
    secondaryColor?: string;
}

export const GradientOrb: React.FC<GradientOrbProps> = ({
    startFrame,
    exitFrame,
    x,
    y,
    size = 200,
    color = COLORS.primary,
    secondaryColor = COLORS.accent,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < startFrame) return null;

    const enterProgress = spring({
        frame: frame - startFrame,
        fps,
        config: { damping: 25, stiffness: 50 },
    });

    const exitProgress = spring({
        frame: frame - exitFrame,
        fps,
        config: { damping: 20, stiffness: 60 },
    });

    const isExiting = frame >= exitFrame;

    // Gentle floating motion
    const floatY = Math.sin((frame - startFrame) * 0.03) * 10;
    const floatX = Math.cos((frame - startFrame) * 0.02) * 5;

    const scale = isExiting ? 1 - exitProgress * 0.5 : 0.3 + enterProgress * 0.7;
    const opacity = isExiting ? (1 - exitProgress) * 0.15 : enterProgress * 0.15;

    if (opacity <= 0) return null;

    return (
        <div
            style={{
                position: "absolute",
                left: `calc(50% + ${x + floatX}px)`,
                top: `calc(50% + ${y + floatY}px)`,
                transform: `translate(-50%, -50%) scale(${scale})`,
                width: size,
                height: size,
                borderRadius: "50%",
                background: `radial-gradient(circle at 30% 30%, ${color}40, ${secondaryColor}20 50%, transparent 70%)`,
                filter: "blur(40px)",
                opacity,
                zIndex: DECORATIVE.zIndex.background,
            }}
        />
    );
};

// ============================================
// CONNECTOR LINE - Animated line between points
// ============================================

interface ConnectorLineProps extends BaseAnimationProps {
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    color?: string;
    strokeWidth?: number;
    dashed?: boolean;
}

export const ConnectorLine: React.FC<ConnectorLineProps> = ({
    startFrame,
    exitFrame,
    x1,
    y1,
    x2,
    y2,
    color = COLORS.primary,
    strokeWidth = 2,
    dashed = false,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < startFrame) return null;

    const drawProgress = spring({
        frame: frame - startFrame,
        fps,
        config: { damping: 20, stiffness: 80 },
    });

    const exitProgress = spring({
        frame: frame - exitFrame,
        fps,
        config: ANIMATION.spring.exit,
    });

    const isExiting = frame >= exitFrame;

    // Calculate line length and angle
    const dx = x2 - x1;
    const dy = y2 - y1;
    const length = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx) * (180 / Math.PI);

    const currentLength = isExiting
        ? length * (1 - exitProgress)
        : length * drawProgress;

    const opacity = isExiting ? 1 - exitProgress : 1;

    if (currentLength <= 0 || opacity <= 0) return null;

    return (
        <div
            style={{
                position: "absolute",
                left: `calc(50% + ${x1}px)`,
                top: `calc(50% + ${y1}px)`,
                width: currentLength,
                height: strokeWidth,
                backgroundColor: dashed ? "transparent" : color,
                backgroundImage: dashed
                    ? `repeating-linear-gradient(90deg, ${color}, ${color} 8px, transparent 8px, transparent 16px)`
                    : undefined,
                transform: `rotate(${angle}deg)`,
                transformOrigin: "left center",
                opacity: opacity * 0.4,
                zIndex: DECORATIVE.zIndex.decorativeBehind,
                borderRadius: strokeWidth / 2,
            }}
        />
    );
};

// ============================================
// FEATURE ICONS BY CATEGORY
// ============================================

// Pre-defined icon sets for common use cases
export const ICON_SETS = {
    seo: ["search", "target", "trending", "barChart"] as IconName[],
    content: ["fileText", "pen", "sparkles", "type"] as IconName[],
    publishing: ["globe", "zap", "link", "share"] as IconName[],
    growth: ["rocket", "arrowUp", "trophy", "star"] as IconName[],
    tech: ["cpu", "brain", "workflow", "settings"] as IconName[],
    shapes: ["circle", "square", "triangle", "hexagon"] as IconName[],
};
