/**
 * PRODUCT SCENE - Phone Mockup Centered
 * Uses: CenteredLayout (column, centered)
 */

import React from "react";
import { useCurrentFrame } from "remotion";
import { SceneWrapper, CenteredLayout, StackLayout, BrandConfig } from "../components/MotionFoundation";
import { PhoneMockup } from "../components/Mockups";
import { AnimatedText } from "../components/AnimatedText";
import { Scene } from "../../schema/Script";

export const ProductScene: React.FC<{ scene: Scene }> = ({ scene }) => {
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
            glowOrbPosition={{ x: "50%", y: "30%" }}
            depthLayerPosition="center"
        >
            <CenteredLayout gap={50}>
                {/* Phone mockup */}
                <PhoneMockup
                    primaryColor={brand.primaryColor}
                    screenshotUrl={scene.mediaUrl}
                    showFakeUI={!scene.mediaUrl}
                    scale={0.9}
                    animationDelay={0}
                />

                {/* Text below */}
                <StackLayout gap={16} align="center">
                    <AnimatedText
                        text={scene.text}
                        frame={frame - 20}
                        animateBy="words"
                        staggerDelay={5}
                        style={{
                            fontSize: 56,
                            fontWeight: 800,
                            color: "#fff",
                            fontFamily: "Outfit, sans-serif",
                            textAlign: "center",
                            justifyContent: "center",
                        }}
                    />

                    {scene.subText && (
                        <div
                            style={{
                                fontSize: 28,
                                fontWeight: 500,
                                fontFamily: "Outfit, sans-serif",
                                color: "rgba(255,255,255,0.7)",
                                opacity: Math.min(1, (frame - 40) / 20),
                            }}
                        >
                            {scene.subText}
                        </div>
                    )}
                </StackLayout>
            </CenteredLayout>
        </SceneWrapper>
    );
};

export default ProductScene;
