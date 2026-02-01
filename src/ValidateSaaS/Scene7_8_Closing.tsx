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

export const Scene7_8_Closing: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps, width, height } = useVideoConfig();

    // Scene 7 Timing
    const showSecondText = frame > 60;

    // Scene 8 Logic
    const startScene8 = 150;

    const cursorStartTime = startScene8 + 30;
    const cursorPath = interpolate(
        frame,
        [cursorStartTime, cursorStartTime + 40],
        [0, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.25, 0.1, 0.25, 1) }
    );

    const cursorX = interpolate(cursorPath, [0, 1], [width * 0.1, width * 0.5]);
    const cursorY = interpolate(cursorPath, [0, 1], [height * 0.9, height * 0.8]);

    return (
        <AbsoluteFill style={{ background: "radial-gradient(circle, #161B22 0%, #0A0E17 100%)", justifyContent: "center", alignItems: "center" }}>
            {/* Background Decor */}
            <div style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `linear-gradient(to right, #1a1a1a 1px, transparent 1px), linear-gradient(to bottom, #1a1a1a 1px, transparent 1px)`,
                backgroundSize: "60px 60px",
                opacity: 0.1,
            }} />

            {/* Scene 7: Summary Moment */}
            {frame < startScene8 && (
                <div style={{ textAlign: "center", transform: `scale(${interpolate(frame, [0, 150], [1, 1.02])})` }}>
                    {!showSecondText ? (
                        <h1 style={{ fontSize: 80, fontWeight: 900, color: "white", letterSpacing: "-0.04em" }}>
                            Stop building blindly.
                        </h1>
                    ) : (
                        <h1 style={{ fontSize: 80, fontWeight: 900, color: "white", letterSpacing: "-0.04em" }}>
                            Build what people will <br />
                            <span style={{ color: "#00E5FF", textShadow: "0 0 30px rgba(0, 229, 255, 0.3)" }}>pay for.</span>
                        </h1>
                    )}
                </div>
            )}

            {/* Scene 8: Final CTA */}
            {frame >= startScene8 && (
                <div style={{ textAlign: "center", opacity: interpolate(frame, [startScene8, startScene8 + 15], [0, 1]) }}>
                    <h1 style={{ fontSize: 90, fontWeight: 900, color: "white", marginBottom: 16 }}>
                        Validate before you build.
                    </h1>
                    <p style={{ fontSize: 32, color: "rgba(255,255,255,0.4)", fontWeight: 500, marginBottom: 80 }}>
                        Make smarter product decisions.
                    </p>

                    <div style={{
                        backgroundColor: "#00E5FF",
                        padding: "24px 60px",
                        borderRadius: 20,
                        color: "black",
                        fontWeight: 900,
                        fontSize: 32,
                        display: "inline-block",
                        boxShadow: "0 20px 50px rgba(0, 229, 255, 0.3)",
                        letterSpacing: 1
                    }}>
                        GET STARTED FREE
                    </div>

                    <div style={{ marginTop: 60, fontSize: 18, color: "rgba(255,255,255,0.1)", fontWeight: 900, letterSpacing: 4 }}>
                        VALIDATESAASIDEA.COM
                    </div>

                    <Cursor x={cursorX} y={cursorY} scale={1.2} />
                </div>
            )}
        </AbsoluteFill>
    );
};
