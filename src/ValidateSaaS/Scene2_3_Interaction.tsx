import React from "react";
import {
    AbsoluteFill,
    interpolate,
    spring,
    useCurrentFrame,
    useVideoConfig,
    Easing,
} from "remotion";
import { Cursor } from "./components/Cursor";

export const Scene2_3_Interaction: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps, width, height } = useVideoConfig();

    // Scene 2: Entrance (start at 0)
    const entranceProgress = spring({
        frame,
        fps,
        config: { damping: 20 },
    });
    const uiOpacity = interpolate(frame, [0, 15], [0, 1]);
    const uiScale = interpolate(entranceProgress, [0, 1], [0.95, 1]);

    // Scene 3: Cursor Movement (starts at frame 100 / 3.3s)
    const cursorStartTime = 100;
    const cursorPath = interpolate(
        frame,
        [cursorStartTime, cursorStartTime + 40],
        [0, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.25, 0.1, 0.25, 1) }
    );

    const startX = width * 0.1;
    const startY = height * 0.9;
    const targetX = width * 0.5;
    const targetY = height * 0.8; // Position of the Search Button

    const cursorX = interpolate(cursorPath, [0, 1], [startX, targetX]);
    const cursorY = interpolate(cursorPath, [0, 1], [startY, targetY]);

    // Hover & Click Logic
    const isHovering = frame >= cursorStartTime + 40;
    const isClicking = frame >= cursorStartTime + 70 && frame <= cursorStartTime + 85;

    const hoverSpring = spring({ frame: frame - (cursorStartTime + 40), fps });
    const cursorScale = isHovering ? interpolate(hoverSpring, [0, 1], [1, 1.4]) : 1;

    const btnClickSpring = spring({ frame: frame - (cursorStartTime + 70), fps });
    const btnScale = isClicking ? interpolate(btnClickSpring, [0, 0.5, 1], [1, 0.96, 1]) : 1;
    const btnGlow = isHovering ? interpolate(hoverSpring, [0, 1], [0, 20]) : 0;

    return (
        <AbsoluteFill style={{ backgroundColor: "#0A0E17", overflow: "hidden" }}>
            {/* Background Grid */}
            <div style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `linear-gradient(to right, #1a1a1a 1px, transparent 1px), linear-gradient(to bottom, #1a1a1a 1px, transparent 1px)`,
                backgroundSize: "60px 60px",
                opacity: 0.2,
            }} />

            {/* Hero Content */}
            <div style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginTop: 200,
                opacity: uiOpacity,
                transform: `scale(${uiScale})`,
            }}>
                {/* Helper Caption (Scene 2) */}
                <div style={{
                    position: "absolute",
                    top: 50,
                    left: 100,
                    color: "rgba(255,255,255,0.4)",
                    fontSize: 24,
                    fontWeight: 500,
                }}>
                    Here’s how it works.
                </div>

                <h1 style={{ fontSize: 110, fontWeight: 900, color: "white", textAlign: "center", letterSpacing: "-0.05em", lineHeight: 1 }}>
                    The Ultimate Tool for <br />
                    <span style={{ color: "#00E5FF" }}>Builders</span>
                </h1>

                {/* Search Bar (The CTA Target) */}
                <div style={{
                    marginTop: 100,
                    width: 900,
                    height: 100,
                    backgroundColor: "#000",
                    borderRadius: 24,
                    border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    padding: "10px",
                    position: "relative"
                }}>
                    <div style={{ flex: 1, paddingLeft: 30, color: "rgba(255,255,255,0.2)", fontSize: 28 }}>
                        What market are you validating today?
                    </div>
                    <div style={{
                        height: "100%",
                        backgroundColor: "#00E5FF",
                        padding: "0 50px",
                        borderRadius: 18,
                        display: "flex",
                        alignItems: "center",
                        color: "black",
                        fontWeight: 800,
                        fontSize: 24,
                        transform: `scale(${btnScale})`,
                        boxShadow: `0 0 ${btnGlow}px rgba(0, 229, 255, 0.5)`
                    }}>
                        Search →
                    </div>

                    {/* Helper Caption (Scene 3) */}
                    {isHovering && (
                        <div style={{
                            position: "absolute",
                            bottom: -60,
                            right: 0,
                            color: "white",
                            fontSize: 20,
                            fontWeight: 600,
                            borderBottom: "2px solid #00E5FF",
                            paddingBottom: 4,
                            opacity: interpolate(hoverSpring, [0, 1], [0, 1])
                        }}>
                            Click here to validate your idea.
                        </div>
                    )}
                </div>
            </div>

            <Cursor
                x={cursorX}
                y={cursorY}
                scale={cursorScale}
                isClicking={isClicking}
            />
        </AbsoluteFill>
    );
};
