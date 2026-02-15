/**
 * SCENE COMPONENTS (v2)
 * =====================
 * Based on frame-by-frame analysis:
 * - ONE message per scene
 * - ALWAYS centered
 * - HARD CUTS (no fade transitions)
 */

import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS, SCENE_THEMES, SceneTheme } from "../designSystem";

// ============================================
// BASE SCENE - Full screen with background
// ============================================
interface SceneProps {
    children: React.ReactNode;
    theme?: SceneTheme;
    background?: string;
}

export const Scene: React.FC<SceneProps> = ({
    children,
    theme = "dark",
    background,
}) => {
    const themeColors = SCENE_THEMES[theme];
    const bg = background || themeColors.background;

    return (
        <AbsoluteFill
            style={{
                backgroundColor: bg,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            {children}
        </AbsoluteFill>
    );
};

// ============================================
// DARK SCENE - Black background, white text
// ============================================
export const DarkScene: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <Scene theme="dark">{children}</Scene>
);

// ============================================
// LIGHT SCENE - White background, black text
// ============================================
export const LightScene: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <Scene theme="light">{children}</Scene>
);

// ============================================
// PURPLE SCENE - Purple background, white text
// ============================================
interface PurpleSceneProps {
    children: React.ReactNode;
    showWaves?: boolean;
}

export const PurpleScene: React.FC<PurpleSceneProps> = ({
    children,
    showWaves = false,
}) => {
    return (
        <AbsoluteFill
            style={{
                backgroundColor: COLORS.purple,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                overflow: "hidden",
            }}
        >
            {/* Optional wave decorations */}
            {showWaves && (
                <>
                    <div
                        style={{
                            position: "absolute",
                            left: -100,
                            top: 0,
                            bottom: 0,
                            width: 400,
                            background: `linear-gradient(90deg, ${COLORS.purpleLight}40 0%, transparent 100%)`,
                            transform: "skewX(-15deg)",
                        }}
                    />
                    <div
                        style={{
                            position: "absolute",
                            right: -100,
                            top: 0,
                            bottom: 0,
                            width: 400,
                            background: `linear-gradient(-90deg, ${COLORS.purpleLight}40 0%, transparent 100%)`,
                            transform: "skewX(15deg)",
                        }}
                    />
                </>
            )}
            {children}
        </AbsoluteFill>
    );
};

// ============================================
// SCENE WITH GLOW - For brand reveals
// ============================================
interface GlowSceneProps {
    children: React.ReactNode;
    glowColor?: string;
    glowPosition?: "center" | "right";
}

export const GlowScene: React.FC<GlowSceneProps> = ({
    children,
    glowColor = COLORS.glowPurple,
    glowPosition = "center",
}) => {
    const glowX = glowPosition === "right" ? "70%" : "50%";

    return (
        <AbsoluteFill
            style={{
                backgroundColor: COLORS.black,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            {/* Glow effect */}
            <div
                style={{
                    position: "absolute",
                    left: glowX,
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 600,
                    height: 600,
                    borderRadius: "50%",
                    background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)`,
                    pointerEvents: "none",
                }}
            />
            {children}
        </AbsoluteFill>
    );
};

export default Scene;
