/**
 * BENEFITS SCENE - Icon Grid with Text
 * Uses: CenteredLayout (column, centered)
 */

import React from "react";
import { useCurrentFrame } from "remotion";
import { SceneWrapper, CenteredLayout, BrandConfig } from "../components/MotionFoundation";
import { IconGrid } from "../components/Mockups";
import { AnimatedText } from "../components/AnimatedText";
import { Scene } from "../../schema/Script";

const DEFAULT_ICONS = ["⚡", "🚀", "💰", "🎯", "✨", "📊"];

export const BenefitsScene: React.FC<{ scene: Scene }> = ({ scene }) => {
    const frame = useCurrentFrame();

    const brand: BrandConfig = {
        name: scene.brandName || "Brand",
        primaryColor: scene.primaryColor || "#F56B3D",
    };

    const icons = scene.icons || DEFAULT_ICONS;

    return (
        <SceneWrapper
            brand={brand}
            showDepthLayer={true}
            showParticles={true}
            showCornerBadge={true}
            showGlowOrb={true}
            glowOrbPosition={{ x: "70%", y: "30%" }}
        >
            <CenteredLayout gap={60} padding="0 150px">
                {/* Headline */}
                <AnimatedText
                    text={scene.text}
                    frame={frame}
                    animateBy="words"
                    staggerDelay={4}
                    style={{
                        fontSize: 72,
                        fontWeight: 800,
                        color: "#fff",
                        fontFamily: "Outfit, sans-serif",
                        textAlign: "center",
                        justifyContent: "center",
                    }}
                />

                {/* Icon Grid */}
                <IconGrid
                    icons={icons.slice(0, 6)}
                    primaryColor={brand.primaryColor}
                    columns={3}
                    iconSize={90}
                    animationDelay={20}
                />

                {/* Subtext */}
                {scene.subText && (
                    <AnimatedText
                        text={scene.subText}
                        frame={frame - 50}
                        animateBy="words"
                        staggerDelay={3}
                        style={{
                            fontSize: 28,
                            fontWeight: 500,
                            color: "rgba(255,255,255,0.6)",
                            fontFamily: "Outfit, sans-serif",
                            textAlign: "center",
                            justifyContent: "center",
                        }}
                    />
                )}
            </CenteredLayout>
        </SceneWrapper>
    );
};

export default BenefitsScene;
