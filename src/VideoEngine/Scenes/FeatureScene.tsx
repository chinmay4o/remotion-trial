import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Scene } from "../../schema/Script";
import SplitText from "../../components/ReactBits/SplitText";

export const FeatureScene: React.FC<{ scene: Scene }> = ({ scene }) => {
    const bgColor = scene.theme === "light" ? "#f4f4f5" : scene.theme === "brand" ? "#F56B3D" : "#18181b";
    const textColor = scene.theme === "light" ? "#09090b" : "#ffffff";
    const frame = useCurrentFrame();

    return (
        <AbsoluteFill style={{ backgroundColor: bgColor, justifyContent: "center", alignItems: "center", padding: "100px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "40px", alignItems: "center" }}>
                <SplitText
                    text={scene.text}
                    className="text-[90px] font-bold text-center leading-tight font-inter"
                    style={{ color: textColor }}
                    startDelay={10}
                    frame={frame}
                />
                {scene.subText && (
                    <div style={{ fontSize: "50px", color: scene.theme === "light" ? "#52525b" : "#a1a1aa", textAlign: "center", fontWeight: 500, fontFamily: "Inter", marginTop: "40px" }}>
                        {scene.subText}
                    </div>
                )}
            </div>
        </AbsoluteFill>
    );
};
