import React from "react";
import { AbsoluteFill, useCurrentFrame, spring, useVideoConfig } from "remotion";
import { Scene } from "../../schema/Script";
import GlitchText from "../../components/ReactBits/GlitchText";

export const CTAScene: React.FC<{ scene: Scene }> = ({ scene }) => {
    const bgColor = scene.theme === "light" ? "#ffffff" : scene.theme === "brand" ? "#E35A2D" : "#000000";
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const btnScale = spring({
        frame: Math.max(0, frame - 30),
        fps,
        config: { stiffness: 120, damping: 12 }
    });

    return (
        <AbsoluteFill style={{ backgroundColor: bgColor, justifyContent: "center", alignItems: "center", padding: "100px" }}>
            <div style={{
                fontSize: "85px",
                fontWeight: 900,
                color: scene.theme === "light" ? "#000" : "#FFF",
                fontFamily: "Outfit",
                textAlign: "center",
                marginBottom: "80px"
            }}>
                <GlitchText text={scene.text} frame={frame} glitchSpeed={0.5} glitchIntensity={2} />
            </div>

            {scene.subText && (
                <div style={{
                    padding: "30px 80px",
                    background: scene.theme === "brand" ? "#000" : "#F56B3D",
                    color: scene.theme === "brand" ? "#FFF" : "#000",
                    borderRadius: "100px",
                    fontSize: "55px",
                    fontWeight: 800,
                    fontFamily: "Inter",
                    transform: `scale(${Math.max(0, btnScale)})`,
                    boxShadow: `0 20px 50px ${scene.theme === "brand" ? "rgba(0,0,0,0.4)" : "rgba(245,107,61,0.4)"}`
                }}>
                    {scene.subText}
                </div>
            )}
        </AbsoluteFill>
    );
};
