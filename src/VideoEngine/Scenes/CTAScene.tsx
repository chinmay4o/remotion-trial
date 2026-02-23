/**
 * CTA SCENE - Call to Action with Glow
 * Uses: CenteredLayout (column, centered)
 */

import React from "react";
import { useCurrentFrame, spring, useVideoConfig } from "remotion";
import { SceneWrapper, CenteredLayout, TextFrame, BrandConfig } from "../components/MotionFoundation";
import { AnimatedText } from "../components/AnimatedText";
import { Scene } from "../../schema/Script";

export const CTAScene: React.FC<{ scene: Scene }> = ({ scene }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const brand: BrandConfig = {
        name: scene.brandName || "Brand",
        primaryColor: scene.primaryColor || "#F56B3D",
    };

    const pulseIntensity = 0.6 + Math.sin(frame * 0.1) * 0.4;
    const buttonScale = spring({
        frame: frame - 40,
        fps,
        config: { stiffness: 100, damping: 12 },
    });

    return (
        <SceneWrapper
            brand={brand}
            showDepthLayer={true}
            showParticles={true}
            showCornerBadge={true}
            showGlowOrb={true}
            glowOrbPosition={{ x: "50%", y: "50%" }}
            depthLayerPosition="center"
        >
            <CenteredLayout gap={50} padding="0 150px">
                {/* Main CTA text in glowing frame */}
                <TextFrame primaryColor={brand.primaryColor} variant="solid">
                    <AnimatedText
                        text={scene.text}
                        frame={frame}
                        animateBy="words"
                        staggerDelay={5}
                        style={{
                            fontSize: 80,
                            fontWeight: 900,
                            color: "#fff",
                            fontFamily: "Outfit, sans-serif",
                            textAlign: "center",
                            lineHeight: 1.1,
                            justifyContent: "center",
                        }}
                    />
                </TextFrame>

                {/* CTA Button/URL */}
                {scene.subText && (
                    <div
                        style={{
                            padding: "20px 60px",
                            background: brand.primaryColor,
                            borderRadius: 50,
                            transform: `scale(${buttonScale})`,
                            boxShadow: `0 0 ${60 * pulseIntensity}px ${brand.primaryColor}70, 0 10px 40px rgba(0,0,0,0.4)`,
                        }}
                    >
                        <span
                            style={{
                                fontSize: 32,
                                fontWeight: 700,
                                fontFamily: "Outfit, sans-serif",
                                color: "#fff",
                            }}
                        >
                            {scene.subText}
                        </span>
                    </div>
                )}
            </CenteredLayout>
        </SceneWrapper>
    );
};

export default CTAScene;
