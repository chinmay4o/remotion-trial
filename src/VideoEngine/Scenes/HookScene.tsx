import React from "react";
import { AbsoluteFill, Img, useCurrentFrame } from "remotion";
import { Scene } from "../../schema/Script";
import BlurText from "../../components/ReactBits/BlurText";

export const HookScene: React.FC<{ scene: Scene }> = ({ scene }) => {
    const bgColor = scene.theme === "light" ? "#ffffff" : scene.theme === "brand" ? "#F56B3D" : "#09090b";
    const textColor = scene.theme === "light" ? "#000000" : "#ffffff";
    const frame = useCurrentFrame();

    return (
        <AbsoluteFill style={{ backgroundColor: bgColor, justifyContent: "center", alignItems: "center", padding: "80px" }}>
            {scene.mediaUrl && (
                <Img
                    src={scene.mediaUrl}
                    style={{ width: "100%", height: "100%", position: "absolute", objectFit: "cover", opacity: 0.3 }}
                />
            )}
            <BlurText
                text={scene.text}
                startDelay={10}
                animateBy="words"
                direction="top"
                className="text-[120px] font-black leading-[1.1] text-center tracking-tight font-outfit"
                style={{ color: textColor, zIndex: 10, textShadow: "0 10px 30px rgba(0,0,0,0.5)" }}
                frame={frame}
            />
        </AbsoluteFill>
    );
};
