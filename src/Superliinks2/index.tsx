import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, Easing } from "remotion";

const WordReveal: React.FC<{ text: string; startFrame?: number }> = ({ text, startFrame = 0 }) => {
    const frame = useCurrentFrame();
    return (
        <div style={{ display: "flex", gap: "0.3em", flexWrap: "wrap", justifyContent: "center" }}>
            {text.split(" ").map((word, i) => {
                const wordStart = startFrame + i * 8;
                const opacity = interpolate(frame, [wordStart, wordStart + 5], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                });
                return <span key={i} style={{ opacity }}>{word}</span>;
            })}
        </div>
    );
};

const HookScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Entry animation
    const textScale = interpolate(frame, [0, 15], [0.8, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.5)),
    });

    // Continuous breathing after entry
    const breathingScale = frame > 15 ? 1 + Math.sin((frame - 15) * 0.08) * 0.015 : 1;

    // Background glow pulse
    const glowOpacity = 0.15 + Math.sin(frame * 0.05) * 0.08;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            {/* Pulsing glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 600,
                    height: 400,
                    background: `radial-gradient(ellipse, #FF4A17${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(50px)",
                }}
            />

            {/* Centered content */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) scale(${textScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 80,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    textAlign: "center",
                }}
            >
                Finding quality leads<br />
                takes forever
            </div>
        </AbsoluteFill>
    );
};

const ProblemScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Continuous floating animation
    const floatY = Math.sin(frame * 0.1) * 3;
    const breathingScale = 1 + Math.sin(frame * 0.08) * 0.02;

    // Text reveal staggered
    const line1Opacity = interpolate(frame, [0, 15], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    const line2Opacity = interpolate(frame, [20, 35], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    const line3Opacity = interpolate(frame, [40, 55], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    return (
        <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) translateY(${floatY}px) scale(${breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    color: "#000000",
                    textAlign: "center",
                    lineHeight: 1.2,
                }}
            >
                <div style={{ fontSize: 72, fontWeight: 800, marginBottom: 40, opacity: line1Opacity }}>
                    Manual prospecting
                </div>
                <div style={{ fontSize: 64, fontWeight: 600, marginBottom: 30, opacity: line2Opacity }}>
                    Low email deliverability
                </div>
                <div style={{ fontSize: 64, fontWeight: 600, opacity: line3Opacity }}>
                    Cold responses everywhere
                </div>
            </div>
        </AbsoluteFill>
    );
};

const SolutionScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Logo reveal animation
    const logoScale = interpolate(frame, [0, 20], [0.3, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(2)),
    });

    // Text reveal after logo
    const textOpacity = interpolate(frame, [25, 40], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Continuous glow pulse
    const glowIntensity = 0.3 + Math.sin(frame * 0.06) * 0.15;
    const breathingScale = frame > 20 ? 1 + Math.sin((frame - 20) * 0.07) * 0.02 : 1;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            {/* Brand glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "45%",
                    transform: "translate(-50%, -50%)",
                    width: 500,
                    height: 200,
                    background: `radial-gradient(ellipse, #FF4A17${Math.round(glowIntensity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(40px)",
                }}
            />

            {/* Logo/Brand name */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "40%",
                    transform: `translate(-50%, -50%) scale(${logoScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 120,
                    fontWeight: 900,
                    color: "#FF4A17",
                    textAlign: "center",
                }}
            >
                instantly.ai
            </div>

            {/* Tagline */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "60%",
                    transform: "translate(-50%, -50%)",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 48,
                    fontWeight: 600,
                    color: "#FFFFFF",
                    textAlign: "center",
                    opacity: textOpacity,
                }}
            >
                Find, Contact & Close Your Ideal Clients
            </div>
        </AbsoluteFill>
    );
};

const FeaturesScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Feature items reveal with stagger
    const feature1Start = 0;
    const feature2Start = 40;
    const feature3Start = 80;
    const feature4Start = 120;

    const getFeatureStyle = (startFrame: number) => {
        const scale = interpolate(frame, [startFrame, startFrame + 15], [0.8, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.back(1.5)),
        });
        
        const opacity = interpolate(frame, [startFrame, startFrame + 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
        });

        const breathe = frame > startFrame + 15 ? 1 + Math.sin((frame - startFrame - 15) * 0.09) * 0.015 : 1;

        return {
            transform: `scale(${scale * breathe})`,
            opacity,
        };
    };

    return (
        <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
            {/* Background subtle glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 800,
                    height: 600,
                    background: `radial-gradient(ellipse, #FF4A1710 0%, transparent 70%)`,
                    filter: "blur(80px)",
                }}
            />

            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: "80%",
                    maxWidth: 1000,
                }}
            >
                {/* Feature 1 */}
                <div
                    style={{
                        ...getFeatureStyle(feature1Start),
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 64,
                        fontWeight: 700,
                        color: "#000000",
                        textAlign: "center",
                        marginBottom: 50,
                    }}
                >
                    🎯 Find warm leads with AI
                </div>

                {/* Feature 2 */}
                <div
                    style={{
                        ...getFeatureStyle(feature2Start),
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 64,
                        fontWeight: 700,
                        color: "#000000",
                        textAlign: "center",
                        marginBottom: 50,
                    }}
                >
                    📧 Scale email campaigns
                </div>

                {/* Feature 3 */}
                <div
                    style={{
                        ...getFeatureStyle(feature3Start),
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 64,
                        fontWeight: 700,
                        color: "#000000",
                        textAlign: "center",
                        marginBottom: 50,
                    }}
                >
                    📥 Reach primary inboxes
                </div>

                {/* Feature 4 */}
                <div
                    style={{
                        ...getFeatureStyle(feature4Start),
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 64,
                        fontWeight: 700,
                        color: "#FF4A17",
                        textAlign: "center",
                    }}
                >
                    🚀 Win more with AI
                </div>
            </div>
        </AbsoluteFill>
    );
};

const CTAScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Main text animation
    const textScale = interpolate(frame, [0, 20], [0.7, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.8)),
    });

    // URL reveal
    const urlOpacity = interpolate(frame, [30, 45], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Continuous effects
    const breathingScale = frame > 20 ? 1 + Math.sin((frame - 20) * 0.08) * 0.02 : 1;
    const glowPulse = 0.4 + Math.sin(frame * 0.08) * 0.2;
    const floatY = Math.sin(frame * 0.12) * 5;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            {/* Intense glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 700,
                    height: 400,
                    background: `radial-gradient(ellipse, #FF4A17${Math.round(glowPulse * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(60px)",
                }}
            />

            {/* Main CTA text */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "45%",
                    transform: `translate(-50%, -50%) translateY(${floatY}px) scale(${textScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 96,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    textAlign: "center",
                    lineHeight: 1.1,
                }}
            >
                Start closing more<br />
                deals today
            </div>

            {/* URL */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "65%",
                    transform: "translate(-50%, -50%)",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 72,
                    fontWeight: 800,
                    color: "#FF4A17",
                    textAlign: "center",
                    opacity: urlOpacity,
                }}
            >
                instantly.ai
            </div>
        </AbsoluteFill>
    );
};

export const Superliinks2: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            {/* Section 1: Hook (0-150 frames, 5 seconds) */}
            <Sequence from={0} durationInFrames={150}>
                <HookScene />
            </Sequence>

            {/* Section 2: Problem (150-300 frames) */}
            <Sequence from={150} durationInFrames={150}>
                <ProblemScene />
            </Sequence>

            {/* Section 3: Solution (300-450 frames) */}
            <Sequence from={300} durationInFrames={150}>
                <SolutionScene />
            </Sequence>

            {/* Section 4: Features (450-750 frames) */}
            <Sequence from={450} durationInFrames={300}>
                <FeaturesScene />
            </Sequence>

            {/* Section 5: CTA (750-900 frames) */}
            <Sequence from={750} durationInFrames={150}>
                <CTAScene />
            </Sequence>
        </AbsoluteFill>
    );
};

export const SUPERLIINKS2_DURATION = 900; // 30 seconds at 30fps
export default Superliinks2;