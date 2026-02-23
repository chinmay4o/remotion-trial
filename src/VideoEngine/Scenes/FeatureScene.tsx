/**
 * FEATURE SCENE - Browser/Dashboard Mockup with Text
 * Uses: SplitLayout (row, mockup left, text right)
 */

import React from "react";
import { useCurrentFrame } from "remotion";
import { SceneWrapper, SplitLayout, StackLayout, BrandConfig } from "../components/MotionFoundation";
import { BrowserMockup } from "../components/Mockups";
import { AnimatedText } from "../components/AnimatedText";
import { Scene } from "../../schema/Script";

export const FeatureScene: React.FC<{ scene: Scene }> = ({ scene }) => {
    const frame = useCurrentFrame();

    const brand: BrandConfig = {
        name: scene.brandName || "Brand",
        primaryColor: scene.primaryColor || "#F56B3D",
    };

    return (
        <SceneWrapper
            brand={brand}
            showDepthLayer={true}
            showParticles={true}
            showCornerBadge={true}
            showGlowOrb={true}
            glowOrbPosition={{ x: "25%", y: "40%" }}
            depthLayerPosition="right"
        >
            <SplitLayout
                leftWidth="55%"
                rightWidth="40%"
                gap={60}
                leftContent={
                    <BrowserMockup
                        primaryColor={brand.primaryColor}
                        screenshotUrl={scene.mediaUrl}
                        showFakeUI={!scene.mediaUrl}
                        width={650}
                        height={420}
                        animationDelay={0}
                    />
                }
            >
                <AnimatedText
                    text={scene.text}
                    frame={frame - 10}
                    animateBy="words"
                    staggerDelay={4}
                    style={{
                        fontSize: 56,
                        fontWeight: 800,
                        color: "#fff",
                        fontFamily: "Outfit, sans-serif",
                        lineHeight: 1.2,
                    }}
                />

                {scene.subText && (
                    <AnimatedText
                        text={scene.subText}
                        frame={frame - 25}
                        animateBy="words"
                        staggerDelay={3}
                        style={{
                            fontSize: 24,
                            color: "rgba(255,255,255,0.65)",
                            fontFamily: "Outfit, sans-serif",
                            lineHeight: 1.5,
                        }}
                    />
                )}

                {/* Feature highlight bar */}
                <div
                    style={{
                        width: 80,
                        height: 4,
                        background: brand.primaryColor,
                        borderRadius: 2,
                        marginTop: 8,
                        boxShadow: `0 0 20px ${brand.primaryColor}60`,
                    }}
                />
            </SplitLayout>
        </SceneWrapper>
    );
};

export default FeatureScene;
