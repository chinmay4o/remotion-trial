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

export const Scene6_Interaction: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps, width, height } = useVideoConfig();

    // Cursor movement to "Blueprint" button
    const cursorStartTime = 20;
    const cursorPath = interpolate(
        frame,
        [cursorStartTime, cursorStartTime + 40],
        [0, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.25, 0.1, 0.25, 1) }
    );

    const startX = width * 0.8;
    const startY = height * 0.2;
    const targetX = width * 0.25; // Technical Spec Sidebar button pos
    const targetY = height * 0.5;

    const cursorX = interpolate(cursorPath, [0, 1], [startX, targetX]);
    const cursorY = interpolate(cursorPath, [0, 1], [startY, targetY]);

    // Click & Sidebar Logic
    const isHovering = frame >= cursorStartTime + 40;
    const isClicking = frame >= cursorStartTime + 60 && frame <= cursorStartTime + 75;
    const showSidebar = frame > cursorStartTime + 75;

    const sidebarProgress = spring({
        frame: frame - (cursorStartTime + 75),
        fps,
        config: { damping: 20 },
    });

    const sidebarX = interpolate(sidebarProgress, [0, 1], [600, 0]);
    const bgOpacity = interpolate(sidebarProgress, [0, 1], [1, 0.4]);

    return (
        <AbsoluteFill style={{ backgroundColor: "#0A0E17", overflow: "hidden" }}>
            {/* Background (Locked Results UI) */}
            <AbsoluteFill style={{ opacity: bgOpacity, filter: isHovering ? "blur(5px)" : "none" }}>
                <div style={{ padding: 100 }}>
                    <div style={{
                        width: 300,
                        height: 80,
                        backgroundColor: "#00E5FF",
                        borderRadius: 16,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "black",
                        fontWeight: 800,
                        fontSize: 20,
                        border: isHovering ? "2px solid white" : "none",
                        transform: `scale(${isClicking ? 0.96 : 1})`,
                        boxShadow: isHovering ? "0 0 30px rgba(0, 229, 255, 0.6)" : "none"
                    }}>
                        GET BLUEPRINT
                    </div>
                </div>
            </AbsoluteFill>

            {/* Technical Spec Sidebar (Simulated Output) */}
            {showSidebar && (
                <div style={{
                    position: "absolute",
                    top: 0,
                    right: 0,
                    width: 600,
                    height: "100%",
                    backgroundColor: "#0f0f11",
                    borderLeft: "2px solid #00E5FF",
                    transform: `translateX(${sidebarX}px)`,
                    padding: 60,
                    boxShadow: "-40px 0 100px rgba(0,0,0,0.8)"
                }}>
                    <h2 style={{ color: "#00E5FF", fontSize: 12, fontWeight: 900, letterSpacing: 2, marginBottom: 20 }}>TECHNICAL SPEC</h2>
                    <h1 style={{ color: "white", fontSize: 40, fontWeight: 900, marginBottom: 40 }}>TicketLite</h1>
                    <div style={{ backgroundColor: "rgba(255,255,255,0.03)", padding: 30, borderRadius: 20, border: "1px solid rgba(255,255,255,0.05)" }}>
                        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 18, lineHeight: 1.6 }}>
                            Built for scale. Minimal dependencies. <br /><br />
                            <b>Architecture:</b> Node.js + NestJS <br />
                            <b>Primary DB:</b> PostgreSQL <br />
                            <b>Deployment:</b> AWS Lambda
                        </p>
                    </div>
                </div>
            )}

            {/* Caption Overlay */}
            {isHovering && (
                <div style={{ position: "absolute", bottom: 60, width: "100%", textAlign: "center", color: "white", fontSize: 32, fontWeight: 800 }}>
                    Real insights. Not opinions.
                </div>
            )}

            <Cursor
                x={cursorX}
                y={cursorY}
                scale={isHovering ? 1.4 : 1}
                isClicking={isClicking}
            />
        </AbsoluteFill>
    );
};
