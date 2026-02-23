/**
 * SOCIAL PROOF SCENE - Metrics and Stats
 * Uses: CenteredLayout + RowLayout for metrics
 */

import React from "react";
import { useCurrentFrame } from "remotion";
import { SceneWrapper, CenteredLayout, RowLayout, BrandConfig } from "../components/MotionFoundation";
import { MetricCard } from "../components/Mockups";
import { AnimatedText } from "../components/AnimatedText";
import { Scene } from "../../schema/Script";

export const SocialProofScene: React.FC<{ scene: Scene }> = ({ scene }) => {
    const frame = useCurrentFrame();

    const brand: BrandConfig = {
        name: scene.brandName || "Brand",
        primaryColor: scene.primaryColor || "#F56B3D",
    };

    const metrics = scene.metrics || [
        { value: "10K+", label: "Users" },
        { value: "4.9", label: "Rating" },
        { value: "99%", label: "Uptime" },
    ];

    return (
        <SceneWrapper
            brand={brand}
            showDepthLayer={true}
            showParticles={true}
            showCornerBadge={true}
            showGlowOrb={true}
            glowOrbPosition={{ x: "50%", y: "60%" }}
        >
            <CenteredLayout gap={60} padding="0 100px">
                {/* Headline */}
                <AnimatedText
                    text={scene.text}
                    frame={frame}
                    animateBy="words"
                    staggerDelay={5}
                    style={{
                        fontSize: 64,
                        fontWeight: 800,
                        color: "#fff",
                        fontFamily: "Outfit, sans-serif",
                        textAlign: "center",
                        justifyContent: "center",
                    }}
                />

                {/* Metrics Row - using RowLayout for explicit row direction */}
                <RowLayout gap={40} justify="center">
                    {metrics.slice(0, 3).map((metric, i) => (
                        <MetricCard
                            key={i}
                            value={metric.value}
                            label={metric.label}
                            primaryColor={brand.primaryColor}
                            animationDelay={20 + i * 10}
                        />
                    ))}
                </RowLayout>

                {/* Subtext */}
                {scene.subText && (
                    <AnimatedText
                        text={scene.subText}
                        frame={frame - 50}
                        animateBy="words"
                        staggerDelay={4}
                        style={{
                            fontSize: 26,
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

export default SocialProofScene;
