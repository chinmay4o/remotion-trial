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
    const textScale = interpolate(frame, [0, 20], [0.7, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.3)),
    });

    // Continuous breathing after entry
    const breathingScale = frame > 20 ? 1 + Math.sin((frame - 20) * 0.08) * 0.02 : 1;

    // Background glow pulse
    const glowOpacity = 0.1 + Math.sin(frame * 0.06) * 0.05;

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
                    background: `radial-gradient(ellipse, #9B5DE5${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(60px)",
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
                    fontSize: 90,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    textAlign: "center",
                    lineHeight: 1.2,
                }}
            >
                Your knowledge is worth money.
            </div>
        </AbsoluteFill>
    );
};

const ProblemScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Floating animation
    const floatY = Math.sin(frame * 0.1) * 4;
    const breathingScale = 1 + Math.sin(frame * 0.07) * 0.015;

    return (
        <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) translateY(${floatY}px) scale(${breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 75,
                    fontWeight: 700,
                    color: "#000000",
                    textAlign: "center",
                    lineHeight: 1.3,
                }}
            >
                <WordReveal text="But turning it into income feels impossible." startFrame={0} />
            </div>
        </AbsoluteFill>
    );
};

const SolutionScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Logo scale animation
    const logoScale = interpolate(frame, [0, 25], [0.3, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.5)),
    });

    // Text reveal
    const textOpacity = interpolate(frame, [30, 45], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Tagline reveal
    const taglineOpacity = interpolate(frame, [60, 75], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Continuous breathing
    const breathingScale = frame > 30 ? 1 + Math.sin((frame - 30) * 0.08) * 0.02 : 1;

    // Background glow
    const glowOpacity = 0.15 + Math.sin(frame * 0.05) * 0.08;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            {/* Background glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 700,
                    height: 500,
                    background: `radial-gradient(ellipse, #9B5DE5${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(80px)",
                }}
            />

            {/* Logo */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "40%",
                    transform: `translate(-50%, -50%) scale(${logoScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 100,
                    fontWeight: 900,
                    color: "#9B5DE5",
                    textAlign: "center",
                }}
            >
                Superlinks.ai
            </div>

            {/* Main text */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "55%",
                    transform: `translate(-50%, -50%) scale(${breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 65,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    textAlign: "center",
                    opacity: textOpacity,
                }}
            >
                Turn Knowledge Into Income
            </div>

            {/* Tagline */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "70%",
                    transform: `translate(-50%, -50%) scale(${breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 45,
                    fontWeight: 500,
                    color: "#CCCCCC",
                    textAlign: "center",
                    opacity: taglineOpacity,
                }}
            >
                No coding required. Just pure creativity.
            </div>
        </AbsoluteFill>
    );
};

const FeaturesScene: React.FC = () => {
    const frame = useCurrentFrame();

    const features = [
        { title: "Create Digital Products", desc: "Courses, PDFs, toolkits with AI" },
        { title: "Link-in-Bio Builder", desc: "Beautiful pages with analytics" },
        { title: "AI Email Campaigns", desc: "Convert followers to customers" },
        { title: "Payment Integration", desc: "Instant payments with Razorpay" },
        { title: "Smart Workflows", desc: "AI-guided product launches" },
    ];

    // Continuous background pulse
    const pulseScale = 1 + Math.sin(frame * 0.06) * 0.02;

    return (
        <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
            {/* Title */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "15%",
                    transform: `translate(-50%, -50%) scale(${pulseScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 70,
                    fontWeight: 900,
                    color: "#000000",
                    textAlign: "center",
                }}
            >
                Everything You Need
            </div>

            {/* Features list */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "55%",
                    transform: "translate(-50%, -50%)",
                    width: "80%",
                    maxWidth: 1000,
                }}
            >
                {features.map((feature, i) => {
                    const featureStart = 30 + i * 25;
                    const opacity = interpolate(frame, [featureStart, featureStart + 15], [0, 1], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                    });

                    const slideX = interpolate(frame, [featureStart, featureStart + 20], [-100, 0], {
                        extrapolateLeft: "clamp",
                        extrapolateRight: "clamp",
                        easing: Easing.out(Easing.quad),
                    });

                    // Continuous float
                    const floatY = Math.sin((frame + i * 20) * 0.08) * 2;

                    return (
                        <div
                            key={i}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                marginBottom: 25,
                                opacity,
                                transform: `translateX(${slideX}px) translateY(${floatY}px)`,
                            }}
                        >
                            {/* Bullet */}
                            <div
                                style={{
                                    width: 20,
                                    height: 20,
                                    borderRadius: "50%",
                                    backgroundColor: "#9B5DE5",
                                    marginRight: 30,
                                    flexShrink: 0,
                                }}
                            />
                            
                            {/* Content */}
                            <div>
                                <div
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        fontSize: 40,
                                        fontWeight: 700,
                                        color: "#000000",
                                        marginBottom: 5,
                                    }}
                                >
                                    {feature.title}
                                </div>
                                <div
                                    style={{
                                        fontFamily: "'Inter', sans-serif",
                                        fontSize: 30,
                                        fontWeight: 500,
                                        color: "#666666",
                                    }}
                                >
                                    {feature.desc}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </AbsoluteFill>
    );
};

const CTAScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Entry animation
    const textScale = interpolate(frame, [0, 30], [0.6, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.4)),
    });

    // URL reveal
    const urlOpacity = interpolate(frame, [40, 55], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Continuous breathing
    const breathingScale = frame > 30 ? 1 + Math.sin((frame - 30) * 0.08) * 0.025 : 1;

    // Background pulse
    const glowOpacity = 0.2 + Math.sin(frame * 0.05) * 0.1;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            {/* Background glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 800,
                    height: 600,
                    background: `radial-gradient(ellipse, #9B5DE5${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(100px)",
                }}
            />

            {/* Main CTA */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "40%",
                    transform: `translate(-50%, -50%) scale(${textScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 85,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    textAlign: "center",
                    lineHeight: 1.2,
                }}
            >
                Start monetizing today
            </div>

            {/* URL */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "60%",
                    transform: `translate(-50%, -50%) scale(${breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 55,
                    fontWeight: 700,
                    color: "#9B5DE5",
                    textAlign: "center",
                    opacity: urlOpacity,
                }}
            >
                superlinks.ai
            </div>

            {/* Subtitle */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "72%",
                    transform: `translate(-50%, -50%) scale(${breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 40,
                    fontWeight: 500,
                    color: "#CCCCCC",
                    textAlign: "center",
                    opacity: urlOpacity,
                }}
            >
                Turn your knowledge into income in minutes
            </div>
        </AbsoluteFill>
    );
};

export const Superlinksai: React.FC = () => {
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

export const SUPERLINKSAI_DURATION = 900; // 30 seconds at 30fps
export default Superlinksai;