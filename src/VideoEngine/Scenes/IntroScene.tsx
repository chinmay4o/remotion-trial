/**
 * INTRO SCENE - Brand Reveal
 * Uses: CenteredLayout (column, centered)
 */

import React from "react";
import { useCurrentFrame, Img } from "remotion";
import { SceneWrapper, CenteredLayout, BrandConfig } from "../components/MotionFoundation";
import { AnimatedText } from "../components/AnimatedText";
import { Scene } from "../../schema/Script";

export const IntroScene: React.FC<{ scene: Scene }> = ({ scene }) => {
    const frame = useCurrentFrame();

    const brand: BrandConfig = {
        name: scene.brandName || "Brand",
        primaryColor: scene.primaryColor || "#F56B3D",
    };

    const glowIntensity = Math.min(1, frame / 30) * (0.7 + Math.sin(frame * 0.08) * 0.3);

    return (
        <SceneWrapper
            brand={brand}
            showDepthLayer={false}
            showParticles={true}
            showCornerBadge={true}
            showGlowOrb={true}
            glowOrbPosition={{ x: "50%", y: "50%" }}
        >
            <CenteredLayout gap={30}>
                {/* Logo if available */}
                {scene.logoUrl && (
                    <Img
                        src={scene.logoUrl}
                        style={{
                            width: 120,
                            height: 120,
                            objectFit: "contain",
                            marginBottom: 20,
                            filter: `drop-shadow(0 0 30px ${brand.primaryColor}60)`,
                        }}
                    />
                )}

                {/* Brand name with glow */}
                <div
                    style={{
                        textShadow: `0 0 ${80 * glowIntensity}px ${brand.primaryColor}60`,
                    }}
                >
                    <AnimatedText
                        text={scene.text}
                        frame={frame}
                        animateBy="characters"
                        staggerDelay={3}
                        animationDuration={25}
                        style={{
                            fontSize: 140,
                            fontWeight: 900,
                            color: "#fff",
                            fontFamily: "Outfit, sans-serif",
                            textAlign: "center",
                            letterSpacing: "-0.02em",
                            justifyContent: "center",
                        }}
                    />
                </div>

                {/* Tagline */}
                {scene.subText && (
                    <div
                        style={{
                            fontSize: 36,
                            fontWeight: 500,
                            fontFamily: "Outfit, sans-serif",
                            marginTop: 20,
                            color: "rgba(255,255,255,0.8)",
                            opacity: Math.min(1, (frame - 30) / 20),
                        }}
                    >
                        {scene.subText}
                    </div>
                )}

                {/* Accent line */}
                <div
                    style={{
                        width: 120,
                        height: 4,
                        background: `linear-gradient(90deg, transparent, ${brand.primaryColor}, transparent)`,
                        borderRadius: 2,
                        marginTop: 30,
                        opacity: Math.min(1, (frame - 20) / 20),
                    }}
                />
            </CenteredLayout>
        </SceneWrapper>
    );
};

export default IntroScene;
