import React from "react";
import {
    AbsoluteFill,
    interpolate,
    spring,
    useCurrentFrame,
    useVideoConfig,
} from "remotion";

export const Scene5_CTA: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const entrance = spring({
        frame,
        fps,
        config: { damping: 20 },
    });

    const opacity = interpolate(frame, [0, 20], [0, 1]);
    const scale = interpolate(entrance, [0, 1], [0.9, 1]);

    const buttonProgress = spring({ frame: frame - 40, fps });
    const buttonScale = interpolate(buttonProgress, [0, 1], [0.8, 1]);
    const buttonOpacity = interpolate(frame, [40, 50], [0, 1]);

    return (
        <AbsoluteFill style={{
            backgroundColor: "#000000",
            fontFamily: "Inter, system-ui, sans-serif",
            color: "white",
            justifyContent: "center",
            alignItems: "center",
            overflow: "hidden"
        }}>
            {/* Ambient Background Glow */}
            <div style={{
                position: "absolute",
                bottom: -200,
                left: "50%",
                transform: "translateX(-50%)",
                width: 1200,
                height: 600,
                background: "radial-gradient(circle, rgba(255, 94, 58, 0.15) 0%, transparent 70%)",
                pointerEvents: "none"
            }} />

            <div style={{ textAlign: "center", zIndex: 10, opacity, transform: `scale(${scale})` }}>
                <h1 style={{
                    fontSize: 120,
                    fontWeight: 900,
                    letterSpacing: "-0.06em",
                    lineHeight: 0.9,
                    marginBottom: 40
                }}>
                    Launch your first SaaS <br />
                    <span style={{ color: "#FF5E3A" }}>Now.</span>
                </h1>

                <div style={{
                    opacity: buttonOpacity,
                    transform: `scale(${buttonScale})`,
                    display: "inline-block"
                }}>
                    <div style={{
                        backgroundColor: "#FF5E3A",
                        padding: "24px 60px",
                        borderRadius: 24,
                        fontSize: 32,
                        fontWeight: 900,
                        boxShadow: "0 20px 50px rgba(255, 94, 58, 0.3)",
                        cursor: "pointer",
                        letterSpacing: 1
                    }}>
                        Claim Free Account
                    </div>
                </div>

                <div style={{
                    marginTop: 60,
                    fontSize: 18,
                    color: "rgba(255, 255, 255, 0.2)",
                    fontWeight: 700,
                    letterSpacing: 2
                }}>
                    VALIDATESAASIDEA.COM
                </div>
            </div>

            {/* Subtle Grid overlay */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: `linear-gradient(to right, #111111 1px, transparent 1px), linear-gradient(to bottom, #111111 1px, transparent 1px)`,
                    backgroundSize: "80px 80px",
                    opacity: 0.2,
                }}
            />
        </AbsoluteFill>
    );
};
