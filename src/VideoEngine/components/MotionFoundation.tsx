/**
 * MOTION FOUNDATION COMPONENTS
 * ============================
 * Core components that create depth and visual interest.
 * Use these flexibly based on what fits the video.
 */

import React from "react";
import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from "remotion";

// Brand configuration passed to all components
export interface BrandConfig {
    name: string;
    primaryColor: string;
    secondaryColor?: string;
}

/**
 * GridBackground - Animated grid overlay with drift
 * Creates depth and movement in every scene
 */
export const GridBackground: React.FC<{
    primaryColor?: string;
    gridSize?: number;
    opacity?: number;
}> = ({
    primaryColor = "#F56B3D",
    gridSize = 60,
    opacity = 0.03
}) => {
    const frame = useCurrentFrame();
    const drift = frame * 0.3;

    return (
        <AbsoluteFill>
            {/* Base gradient */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: `linear-gradient(180deg, #000 0%, ${primaryColor}15 100%)`,
                }}
            />
            {/* Moving grid */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: `
                        linear-gradient(rgba(255,255,255,${opacity}) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,${opacity}) 1px, transparent 1px)
                    `,
                    backgroundSize: `${gridSize}px ${gridSize}px`,
                    transform: `translate(${drift}px, ${drift}px)`,
                }}
            />
            {/* Radial vignette for depth */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: `radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.4) 100%)`,
                }}
            />
        </AbsoluteFill>
    );
};

/**
 * DepthLayer - Large faded brand text in background
 * Adds depth and brand presence to every scene
 */
export const DepthLayer: React.FC<{
    brandName: string;
    primaryColor?: string;
    position?: "left" | "right" | "center";
}> = ({
    brandName,
    primaryColor = "#F56B3D",
    position = "left"
}) => {
    const frame = useCurrentFrame();

    const positionStyle: React.CSSProperties = position === "left"
        ? { left: "-10%", top: "15%" }
        : position === "right"
        ? { right: "-10%", top: "20%" }
        : { left: "50%", top: "50%", transform: "translate(-50%, -50%) rotate(-15deg)" };

    return (
        <div
            style={{
                position: "absolute",
                fontSize: 350,
                fontWeight: 900,
                opacity: 0.04,
                color: primaryColor,
                transform: position !== "center" ? "rotate(-15deg)" : undefined,
                fontFamily: "Outfit, sans-serif",
                letterSpacing: "-0.02em",
                whiteSpace: "nowrap",
                ...positionStyle,
            }}
        >
            {brandName.toUpperCase()}
        </div>
    );
};

/**
 * CornerBadge - Rotating circular text badge in corner
 * Runs throughout entire video for premium feel
 */
export const CornerBadge: React.FC<{
    brandName: string;
    primaryColor?: string;
    position?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
}> = ({
    brandName,
    primaryColor = "#F56B3D",
    position = "bottom-right"
}) => {
    const frame = useCurrentFrame();
    const rotation = frame * 0.5; // Slow rotation

    const positionStyles: Record<string, React.CSSProperties> = {
        "bottom-right": { bottom: -70, right: -70 },
        "bottom-left": { bottom: -70, left: -70 },
        "top-right": { top: -70, right: -70 },
        "top-left": { top: -70, left: -70 },
    };

    // Create circular text by placing characters around a circle
    const text = `${brandName.toUpperCase()} ★ PREMIUM ★ `;
    const characters = text.split("");
    const radius = 70;

    return (
        <div
            style={{
                position: "absolute",
                width: 180,
                height: 180,
                opacity: 0.4,
                ...positionStyles[position],
            }}
        >
            <div
                style={{
                    position: "relative",
                    width: "100%",
                    height: "100%",
                    transform: `rotate(${rotation}deg)`,
                }}
            >
                {characters.map((char, i) => {
                    const angle = (i / characters.length) * 360;
                    const radian = (angle * Math.PI) / 180;
                    const x = 90 + radius * Math.cos(radian);
                    const y = 90 + radius * Math.sin(radian);

                    return (
                        <span
                            key={i}
                            style={{
                                position: "absolute",
                                left: x,
                                top: y,
                                fontSize: 11,
                                fontWeight: 800,
                                letterSpacing: 2,
                                color: primaryColor,
                                fontFamily: "Outfit, sans-serif",
                                transform: `translate(-50%, -50%) rotate(${angle + 90}deg)`,
                            }}
                        >
                            {char}
                        </span>
                    );
                })}
            </div>
        </div>
    );
};

/**
 * AmbientParticles - Floating particles for premium feel
 * Subtle, always-moving background element
 */
export const AmbientParticles: React.FC<{
    count?: number;
    primaryColor?: string;
    opacity?: number;
}> = ({
    count = 40,
    primaryColor = "#F56B3D",
    opacity = 0.06
}) => {
    const frame = useCurrentFrame();

    // Generate deterministic particle positions
    const particles = React.useMemo(() => {
        return Array.from({ length: count }, (_, i) => ({
            x: (i * 47) % 100,
            y: (i * 31) % 100,
            size: 2 + (i % 4),
            speed: 0.3 + (i % 5) * 0.1,
            delay: i * 7,
        }));
    }, [count]);

    return (
        <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
            {particles.map((p, i) => {
                const yOffset = ((frame * p.speed + p.delay) % 120) - 10;
                const xWobble = Math.sin((frame + p.delay) * 0.02) * 20;

                return (
                    <div
                        key={i}
                        style={{
                            position: "absolute",
                            left: `${p.x}%`,
                            bottom: `${-10 + yOffset}%`,
                            width: p.size,
                            height: p.size,
                            borderRadius: "50%",
                            backgroundColor: primaryColor,
                            opacity: opacity * (0.5 + Math.sin((frame + p.delay) * 0.05) * 0.5),
                            transform: `translateX(${xWobble}px)`,
                            boxShadow: `0 0 ${p.size * 2}px ${primaryColor}`,
                        }}
                    />
                );
            })}
        </AbsoluteFill>
    );
};

/**
 * GlowOrb - Animated glowing orb for accent
 * Use 1-2 per scene for visual interest
 */
export const GlowOrb: React.FC<{
    primaryColor?: string;
    size?: number;
    position?: { x: string; y: string };
    pulseSpeed?: number;
}> = ({
    primaryColor = "#F56B3D",
    size = 400,
    position = { x: "80%", y: "20%" },
    pulseSpeed = 0.03
}) => {
    const frame = useCurrentFrame();
    const pulse = 1 + Math.sin(frame * pulseSpeed) * 0.15;

    return (
        <div
            style={{
                position: "absolute",
                left: position.x,
                top: position.y,
                width: size * pulse,
                height: size * pulse,
                borderRadius: "50%",
                background: `radial-gradient(circle, ${primaryColor}30 0%, transparent 70%)`,
                filter: "blur(60px)",
                transform: "translate(-50%, -50%)",
            }}
        />
    );
};

/**
 * SceneWrapper - The complete 4-layer foundation for every scene
 * ALWAYS use this as the base for any scene component
 */
export const SceneWrapper: React.FC<{
    children: React.ReactNode;
    brand: BrandConfig;
    showDepthLayer?: boolean;
    showParticles?: boolean;
    showCornerBadge?: boolean;
    showGlowOrb?: boolean;
    glowOrbPosition?: { x: string; y: string };
    depthLayerPosition?: "left" | "right" | "center";
}> = ({
    children,
    brand,
    showDepthLayer = true,
    showParticles = true,
    showCornerBadge = true,
    showGlowOrb = true,
    glowOrbPosition = { x: "80%", y: "30%" },
    depthLayerPosition = "left",
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Subtle dolly zoom effect
    const driftScale = 1 + (frame * 0.00015);

    return (
        <AbsoluteFill
            style={{
                backgroundColor: "#09090b",
                transform: `scale(${driftScale})`,
                fontFamily: "Outfit, sans-serif",
            }}
        >
            {/* Layer 1: Background + Depth */}
            <GridBackground primaryColor={brand.primaryColor} />
            {showDepthLayer && (
                <DepthLayer
                    brandName={brand.name}
                    primaryColor={brand.primaryColor}
                    position={depthLayerPosition}
                />
            )}

            {/* Layer 2: Ambient Effects */}
            {showParticles && (
                <AmbientParticles primaryColor={brand.primaryColor} />
            )}
            {showGlowOrb && (
                <GlowOrb
                    primaryColor={brand.primaryColor}
                    position={glowOrbPosition}
                />
            )}

            {/* Layer 3: Main Content (children) */}
            <AbsoluteFill style={{ zIndex: 10 }}>
                {children}
            </AbsoluteFill>

            {/* Layer 4: Accents */}
            {showCornerBadge && (
                <CornerBadge
                    brandName={brand.name}
                    primaryColor={brand.primaryColor}
                />
            )}
        </AbsoluteFill>
    );
};

// ============================================
// LAYOUT COMPONENTS - USE THESE FOR ALL SCENES
// ============================================
// These ensure correct flex behavior across all generated videos

/**
 * CenteredLayout - Vertically stacked, horizontally centered
 * USE FOR: Hooks, CTAs, Intros, any centered content
 */
export const CenteredLayout: React.FC<{
    children: React.ReactNode;
    gap?: number;
    padding?: string;
}> = ({ children, gap = 40, padding = "0 150px" }) => (
    <AbsoluteFill
        style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap,
            padding,
        }}
    >
        {children}
    </AbsoluteFill>
);

/**
 * SplitLayout - Side-by-side layout (visual LEFT, text RIGHT)
 * USE FOR: Features with browser/phone mockups
 */
export const SplitLayout: React.FC<{
    children: React.ReactNode;
    leftContent: React.ReactNode;
    leftWidth?: string;
    rightWidth?: string;
    gap?: number;
    padding?: string;
}> = ({
    children,
    leftContent,
    leftWidth = "55%",
    rightWidth = "40%",
    gap = 60,
    padding = "0 80px",
}) => (
    <AbsoluteFill
        style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            gap,
            padding,
        }}
    >
        {/* Left side - visual content */}
        <div
            style={{
                width: leftWidth,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            {leftContent}
        </div>
        {/* Right side - text content */}
        <div
            style={{
                width: rightWidth,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 24,
            }}
        >
            {children}
        </div>
    </AbsoluteFill>
);

/**
 * RowLayout - Horizontal row of items
 * USE FOR: Metrics, cards, icon grids in a row
 */
export const RowLayout: React.FC<{
    children: React.ReactNode;
    gap?: number;
    justify?: "center" | "space-between" | "space-around" | "flex-start" | "flex-end";
}> = ({ children, gap = 40, justify = "center" }) => (
    <div
        style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: justify,
            gap,
            width: "100%",
        }}
    >
        {children}
    </div>
);

/**
 * StackLayout - Vertical stack of items (explicit column)
 * USE FOR: Any vertical stacking within a scene
 */
export const StackLayout: React.FC<{
    children: React.ReactNode;
    gap?: number;
    align?: "center" | "flex-start" | "flex-end";
}> = ({ children, gap = 24, align = "center" }) => (
    <div
        style={{
            display: "flex",
            flexDirection: "column",
            alignItems: align,
            gap,
        }}
    >
        {children}
    </div>
);

// ============================================
// TEXT & VISUAL CONTAINERS
// ============================================

/**
 * TextFrame - Container for kinetic text (never plain text!)
 * Adds depth, glow, and border to text-focused scenes
 */
export const TextFrame: React.FC<{
    children: React.ReactNode;
    primaryColor?: string;
    variant?: "subtle" | "glow" | "solid";
}> = ({
    children,
    primaryColor = "#F56B3D",
    variant = "glow"
}) => {
    const frame = useCurrentFrame();
    const glowIntensity = variant === "glow"
        ? 0.7 + Math.sin(frame * 0.08) * 0.3
        : 0.5;

    const styles: Record<string, React.CSSProperties> = {
        subtle: {
            padding: "40px 80px",
            borderRadius: 24,
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.08)",
        },
        glow: {
            padding: "50px 100px",
            borderRadius: 28,
            background: "rgba(255,255,255,0.03)",
            border: `1px solid ${primaryColor}30`,
            boxShadow: `0 0 ${60 * glowIntensity}px ${primaryColor}25, inset 0 0 30px rgba(255,255,255,0.02)`,
        },
        solid: {
            padding: "50px 100px",
            borderRadius: 28,
            background: `${primaryColor}15`,
            border: `2px solid ${primaryColor}40`,
            boxShadow: `0 0 80px ${primaryColor}30`,
        },
    };

    return (
        <div style={styles[variant]}>
            {children}
        </div>
    );
};
