import React from "react";
import {
    AbsoluteFill,
    interpolate,
    spring,
    useCurrentFrame,
    useVideoConfig,
} from "remotion";

export const Scene1_Hook: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const titleProgress = spring({
        frame,
        fps,
        config: {
            damping: 12,
        },
    });

    const subtitleProgress = spring({
        frame: frame - 25,
        fps,
        config: {
            damping: 12,
        },
    });

    const titleOpacity = interpolate(frame, [0, 10], [0, 1]);
    const titleScale = interpolate(titleProgress, [0, 1], [0.8, 1]);

    const subtitleOpacity = interpolate(frame, [25, 35], [0, 1]);
    const subtitleY = interpolate(subtitleProgress, [0, 1], [20, 0]);

    return (
        <AbsoluteFill
            style={{
                backgroundColor: "#000000",
                justifyContent: "center",
                alignItems: "center",
                color: "white",
                fontFamily: "Inter, system-ui, sans-serif",
            }}
        >
            {/* Grid Pattern based on website */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: `linear-gradient(to right, #1a1a1a 1px, transparent 1px), linear-gradient(to bottom, #1a1a1a 1px, transparent 1px)`,
                    backgroundSize: "60px 60px",
                    opacity: 0.2,
                }}
            />

            <div
                style={{
                    textAlign: "center",
                    zIndex: 1,
                }}
            >
                <h1
                    style={{
                        fontSize: 100,
                        fontWeight: 800,
                        marginBottom: 20,
                        opacity: titleOpacity,
                        transform: `scale(${titleScale})`,
                        letterSpacing: "-0.04em",
                    }}
                >
                    Stop <span style={{ color: "#FF5E3A" }}>Guessing</span>.
                </h1>
                <p
                    style={{
                        fontSize: 48,
                        fontWeight: 500,
                        opacity: subtitleOpacity,
                        transform: `translateY(${subtitleY}px)`,
                        color: "rgba(255, 255, 255, 0.4)", // Matches text-white/40
                        letterSpacing: "-0.02em",
                    }}
                >
                    Build what users want to pay for 💰
                </p>
            </div>
        </AbsoluteFill>
    );
};
