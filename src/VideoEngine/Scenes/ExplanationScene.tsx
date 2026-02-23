import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { Scene } from "../../schema/Script";

export const ExplanationScene: React.FC<{ scene: Scene }> = ({ scene }) => {
    const bgColor = scene.theme === "light" ? "#ffffff" : scene.theme === "brand" ? "#F56B3D" : "#09090b";
    const textColor = scene.theme === "light" ? "#18181b" : "#ffffff";
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const progress = spring({
        frame: Math.max(0, frame - 15),
        fps,
        config: { damping: 14 }
    });

    const translateY = interpolate(progress, [0, 1], [40, 0]);
    const opacity = interpolate(progress, [0, 1], [0, 1]);

    return (
        <AbsoluteFill style={{ backgroundColor: bgColor, justifyContent: "center", alignItems: "center", padding: "120px" }}>
            <div style={{
                display: "flex",
                flexDirection: "column",
                gap: "30px",
                transform: `translateY(${translateY}px)`,
                opacity,
                background: scene.theme === "light" ? "rgba(0,0,0,0.02)" : "rgba(255,255,255,0.03)",
                padding: "80px",
                borderRadius: "40px",
                border: `1px solid ${scene.theme === "light" ? "rgba(0,0,0,0.05)" : "rgba(255,255,255,0.05)"}`
            }}>
                <div style={{ fontSize: "70px", fontWeight: 700, color: textColor, textAlign: "left", fontFamily: "Outfit", lineHeight: 1.2 }}>
                    {scene.text}
                </div>
                {scene.subText && (
                    <div style={{ fontSize: "40px", color: scene.theme === "light" ? "#71717a" : "#a1a1aa", textAlign: "left", fontWeight: 400, fontFamily: "Inter" }}>
                        {scene.subText}
                    </div>
                )}
            </div>
        </AbsoluteFill>
    );
};
