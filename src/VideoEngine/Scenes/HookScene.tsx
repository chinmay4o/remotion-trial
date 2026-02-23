/**
 * HOOK SCENE - Kinetic Text with Frame
 * Uses: CenteredLayout (column, centered)
 */

import React from "react";
import { useCurrentFrame } from "remotion";
import { SceneWrapper, CenteredLayout, TextFrame, BrandConfig } from "../components/MotionFoundation";
import BlurText from "../../components/ReactBits/BlurText";
import { Scene } from "../../schema/Script";

export const HookScene: React.FC<{ scene: Scene }> = ({ scene }) => {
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
            glowOrbPosition={{ x: "50%", y: "50%" }}
        >
            <CenteredLayout gap={40} padding="0 150px">
                <TextFrame primaryColor={brand.primaryColor} variant="glow">
                    <BlurText
                        text={scene.text}
                        frame={frame}
                        animateBy="words"
                        staggerDelay={4}
                        style={{
                            fontSize: 90,
                            fontWeight: 900,
                            color: "#fff",
                            textAlign: "center",
                            fontFamily: "Outfit, sans-serif",
                            lineHeight: 1.1,
                        }}
                    />
                </TextFrame>

                {scene.subText && (
                    <BlurText
                        text={scene.subText}
                        frame={frame - 30}
                        animateBy="words"
                        staggerDelay={4}
                        style={{
                            fontSize: 32,
                            color: "rgba(255,255,255,0.6)",
                            fontFamily: "Outfit, sans-serif",
                            textAlign: "center",
                        }}
                    />
                )}
            </CenteredLayout>
        </SceneWrapper>
    );
};

export default HookScene;
