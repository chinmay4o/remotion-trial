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
                    background: `radial-gradient(ellipse, #4F46E5${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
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
                    fontSize: 80,
                    fontWeight: 700,
                    color: "#FFFFFF",
                    textAlign: "center",
                    lineHeight: 1.1,
                }}
            >
                Finding ideal clients is hard.
            </div>
        </AbsoluteFill>
    );
};

const ProblemScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Entry slide from right
    const slideX = interpolate(frame, [0, 20], [100, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.exp),
    });

    // Continuous micro-movement
    const floatY = Math.sin(frame * 0.06) * 2;

    return (
        <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) translateX(${slideX}px) translateY(${floatY}px)`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 70,
                    fontWeight: 700,
                    color: "#000000",
                    textAlign: "center",
                    lineHeight: 1.2,
                }}
            >
                <WordReveal 
                    text="Cold outreach gets ignored. Spam filters block you. Finding warm leads takes forever."
                    startFrame={30}
                />
            </div>
        </AbsoluteFill>
    );
};

const SolutionScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Logo scale pop
    const logoScale = interpolate(frame, [0, 15, 25], [0.3, 1.2, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Logo breathing
    const logoBreathing = frame > 25 ? 1 + Math.sin((frame - 25) * 0.05) * 0.03 : 1;

    // Brand name reveal
    const brandOpacity = interpolate(frame, [35, 50], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Tagline reveal
    const taglineOpacity = interpolate(frame, [65, 80], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Background glow
    const glowOpacity = 0.2 + Math.sin(frame * 0.04) * 0.1;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            {/* Dynamic glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 700,
                    height: 500,
                    background: `radial-gradient(ellipse, #4F46E5${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(80px)",
                }}
            />

            {/* Logo placeholder */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "35%",
                    transform: `translate(-50%, -50%) scale(${logoScale * logoBreathing})`,
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 36,
                    fontWeight: 900,
                    color: "#FFFFFF",
                }}
            >
                AI
            </div>

            {/* Brand name */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 90,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    textAlign: "center",
                    opacity: brandOpacity,
                }}
            >
                Instantly.ai
            </div>

            {/* Tagline */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "65%",
                    transform: "translate(-50%, -50%)",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 48,
                    fontWeight: 600,
                    color: "#A5B4FC",
                    textAlign: "center",
                    opacity: taglineOpacity,
                }}
            >
                Find, Contact & Close Your Ideal Clients
            </div>
        </AbsoluteFill>
    );
};

const FeaturesScene: React.FC = () => {
    const frame = useCurrentFrame();

    const Feature: React.FC<{ title: string; description: string; startFrame: number; yPos: string }> = ({ 
        title, description, startFrame, yPos 
    }) => {
        const slideX = interpolate(frame, [startFrame, startFrame + 20], [-100, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.back(1.5)),
        });

        const opacity = interpolate(frame, [startFrame, startFrame + 10], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
        });

        const float = Math.sin((frame - startFrame) * 0.05) * 2;

        return (
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: yPos,
                    transform: `translate(-50%, -50%) translateX(${slideX}px) translateY(${float}px)`,
                    opacity,
                    textAlign: "center",
                }}
            >
                <div
                    style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 60,
                        fontWeight: 800,
                        color: "#4F46E5",
                        marginBottom: 20,
                    }}
                >
                    {title}
                </div>
                <div
                    style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 40,
                        fontWeight: 500,
                        color: "#374151",
                        lineHeight: 1.3,
                    }}
                >
                    {description}
                </div>
            </div>
        );
    };

    return (
        <AbsoluteFill style={{ backgroundColor: "#FFFFFF" }}>
            <Feature
                title="🎯 Find Warm Leads"
                description="Discover prospects who actually want to hear from you"
                startFrame={20}
                yPos="25%"
            />

            <Feature
                title="📧 Scale Email Campaigns"
                description="Send thousands while maintaining personal touch"
                startFrame={80}
                yPos="50%"
            />

            <Feature
                title="🤖 Engage with AI"
                description="Smart automation that wins more deals"
                startFrame={140}
                yPos="75%"
            />
        </AbsoluteFill>
    );
};

const CTAScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Main CTA scale animation
    const ctaScale = interpolate(frame, [0, 20], [0.5, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(2)),
    });

    // URL reveal
    const urlOpacity = interpolate(frame, [40, 55], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Continuous pulse
    const pulseScale = 1 + Math.sin(frame * 0.08) * 0.02;
    const glowOpacity = 0.3 + Math.sin(frame * 0.06) * 0.15;

    // Floating particles effect
    const particles = Array.from({ length: 5 }, (_, i) => {
        const particleFrame = frame + i * 20;
        const x = 50 + Math.sin(particleFrame * 0.02 + i) * 30;
        const y = 30 + Math.cos(particleFrame * 0.015 + i) * 20;
        const opacity = 0.1 + Math.sin(particleFrame * 0.03 + i) * 0.05;

        return (
            <div
                key={i}
                style={{
                    position: "absolute",
                    left: `${x}%`,
                    top: `${y}%`,
                    width: 4,
                    height: 4,
                    borderRadius: "50%",
                    background: "#4F46E5",
                    opacity,
                }}
            />
        );
    });

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            {particles}

            {/* Main glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 800,
                    height: 600,
                    background: `radial-gradient(ellipse, #4F46E5${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(100px)",
                }}
            />

            {/* Main CTA */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "40%",
                    transform: `translate(-50%, -50%) scale(${ctaScale * pulseScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 85,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    textAlign: "center",
                    lineHeight: 1.1,
                }}
            >
                Start Finding Your
                <br />
                <span style={{ color: "#4F46E5" }}>Ideal Clients Today</span>
            </div>

            {/* URL */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "70%",
                    transform: "translate(-50%, -50%)",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 55,
                    fontWeight: 700,
                    color: "#4F46E5",
                    textAlign: "center",
                    opacity: urlOpacity,
                    textDecoration: "underline",
                }}
            >
                instantly.ai
            </div>

            {/* Sub CTA */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "80%",
                    transform: "translate(-50%, -50%)",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 35,
                    fontWeight: 500,
                    color: "#9CA3AF",
                    textAlign: "center",
                    opacity: urlOpacity,
                }}
            >
                Free trial • No credit card required
            </div>
        </AbsoluteFill>
    );
};

export const Instatlyai: React.FC = () => {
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

export const INSTATLYAI_DURATION = 900; // 30 seconds at 30fps
export default Instatlyai;