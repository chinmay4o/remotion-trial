import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, Easing } from "remotion";

const WordReveal: React.FC<{ text: string; startFrame?: number }> = ({ text, startFrame = 0 }) => {
    const frame = useCurrentFrame();
    return (
        <div style={{ display: "flex", gap: "0.3em", flexWrap: "wrap", justifyContent: "center" }}>
            {text.split(" ").map((word, i) => {
                const wordStart = startFrame + i * 6;
                const opacity = interpolate(frame, [wordStart, wordStart + 8], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.out(Easing.ease),
                });
                const scale = interpolate(frame, [wordStart, wordStart + 8], [0.8, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.out(Easing.back(1.2)),
                });
                return (
                    <span 
                        key={i} 
                        style={{ 
                            opacity, 
                            transform: `scale(${scale})`,
                            display: 'inline-block'
                        }}
                    >
                        {word}
                    </span>
                );
            })}
        </div>
    );
};

const HookScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Enhanced entry animation with stagger
    const textScale = interpolate(frame, [0, 30], [0.6, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.8)),
    });

    const textOpacity = interpolate(frame, [0, 25], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Continuous breathing after entry
    const breathingScale = frame > 30 ? 1 + Math.sin((frame - 30) * 0.06) * 0.02 : 1;

    // Enhanced background glow with color shift
    const glowOpacity = 0.2 + Math.sin(frame * 0.04) * 0.15;
    const glowScale = 1 + Math.sin(frame * 0.03) * 0.1;

    return (
        <AbsoluteFill style={{ backgroundColor: "#0A0A0A" }}>
            {/* Dynamic background gradient */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: `radial-gradient(circle at 30% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%),
                                radial-gradient(circle at 70% 80%, rgba(139, 92, 246, 0.08) 0%, transparent 50%)`,
                }}
            />

            {/* Enhanced pulsing glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) scale(${glowScale})`,
                    width: 700,
                    height: 450,
                    background: `radial-gradient(ellipse, rgba(59, 130, 246, ${glowOpacity}) 0%, rgba(139, 92, 246, ${glowOpacity * 0.5}) 40%, transparent 70%)`,
                    filter: "blur(80px)",
                }}
            />

            {/* Centered content with enhanced animation */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) scale(${textScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 95,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    textAlign: "center",
                    lineHeight: 1.05,
                    opacity: textOpacity,
                    textShadow: "0 0 30px rgba(59, 130, 246, 0.5)",
                }}
            >
                <WordReveal text="Link in bio pages are boring." startFrame={35} />
            </div>
        </AbsoluteFill>
    );
};

const ProblemScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Enhanced floating animation with rotation
    const floatY = Math.sin(frame * 0.08) * 6;
    const floatX = Math.cos(frame * 0.06) * 2;
    const breathingScale = 1 + Math.sin(frame * 0.05) * 0.025;
    const subtleRotation = Math.sin(frame * 0.04) * 0.5;

    // Enhanced glow with color variation
    const glowIntensity = 0.15 + Math.sin(frame * 0.04) * 0.08;
    const secondaryGlow = 0.08 + Math.cos(frame * 0.05) * 0.04;

    return (
        <AbsoluteFill style={{ backgroundColor: "#FAFAFA" }}>
            {/* Multi-layered background glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 600,
                    height: 350,
                    background: `radial-gradient(ellipse, rgba(239, 68, 68, ${glowIntensity}) 0%, transparent 60%)`,
                    filter: "blur(60px)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 400,
                    height: 200,
                    background: `radial-gradient(ellipse, rgba(251, 146, 60, ${secondaryGlow}) 0%, transparent 70%)`,
                    filter: "blur(40px)",
                }}
            />

            {/* Enhanced content with micro-animations */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) translate(${floatX}px, ${floatY}px) scale(${breathingScale}) rotate(${subtleRotation}deg)`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 68,
                    fontWeight: 700,
                    color: "#1F2937",
                    textAlign: "center",
                    lineHeight: 1.25,
                    textShadow: "0 2px 20px rgba(239, 68, 68, 0.1)",
                }}
            >
                <WordReveal text="Static links that don't convert visitors into customers." startFrame={10} />
            </div>
        </AbsoluteFill>
    );
};

const SolutionScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Enhanced logo reveal with multiple stages
    const logoScale = interpolate(frame, [0, 35], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(2.2)),
    });

    const logoOpacity = interpolate(frame, [0, 20], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Staggered text reveals
    const taglineOpacity = interpolate(frame, [25, 45], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    const taglineScale = interpolate(frame, [25, 40], [0.8, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.5)),
    });

    // Enhanced continuous animations
    const breathingScale = frame > 45 ? 1 + Math.sin((frame - 45) * 0.06) * 0.025 : 1;
    const logoFloat = frame > 45 ? Math.sin((frame - 45) * 0.08) * 2 : 0;

    // Dynamic glow system
    const mainGlow = 0.4 + Math.sin(frame * 0.05) * 0.2;
    const accentGlow = 0.2 + Math.cos(frame * 0.04) * 0.1;

    return (
        <AbsoluteFill style={{ backgroundColor: "#030712" }}>
            {/* Enhanced background system */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: `radial-gradient(circle at 20% 30%, rgba(59, 130, 246, 0.1) 0%, transparent 40%),
                                radial-gradient(circle at 80% 70%, rgba(139, 92, 246, 0.08) 0%, transparent 40%)`,
                }}
            />

            {/* Multi-layered brand glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "45%",
                    transform: "translate(-50%, -50%)",
                    width: 500,
                    height: 500,
                    background: `radial-gradient(circle, rgba(59, 130, 246, ${mainGlow}) 0%, transparent 70%)`,
                    filter: "blur(70px)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "45%",
                    transform: "translate(-50%, -50%)",
                    width: 300,
                    height: 300,
                    background: `radial-gradient(circle, rgba(139, 92, 246, ${accentGlow}) 0%, transparent 60%)`,
                    filter: "blur(40px)",
                }}
            />

            {/* Enhanced logo */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "43%",
                    transform: `translate(-50%, -50%) translateY(${logoFloat}px) scale(${logoScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 130,
                    fontWeight: 900,
                    background: "linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    color: "transparent",
                    textAlign: "center",
                    opacity: logoOpacity,
                    filter: "drop-shadow(0 0 20px rgba(59, 130, 246, 0.5))",
                }}
            >
                Superlinks
            </div>

            {/* Enhanced tagline */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "57%",
                    transform: `translate(-50%, -50%) scale(${taglineScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 52,
                    fontWeight: 600,
                    color: "#E5E7EB",
                    textAlign: "center",
                    opacity: taglineOpacity,
                    textShadow: "0 0 20px rgba(255, 255, 255, 0.1)",
                }}
            >
                Smart link pages that convert
            </div>
        </AbsoluteFill>
    );
};

const FeaturesScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Features data with icons
    const features = [
        { text: "AI-powered personalization", icon: "🧠" },
        { text: "Real-time analytics", icon: "📊" },
        { text: "A/B testing built-in", icon: "⚡" }
    ];

    // Enhanced continuous animations
    const breathingScale = 1 + Math.sin(frame * 0.05) * 0.02;
    const floatY = Math.sin(frame * 0.07) * 4;
    const floatX = Math.cos(frame * 0.06) * 2;

    // Background glow animation
    const backgroundGlow = 0.12 + Math.sin(frame * 0.04) * 0.06;

    return (
        <AbsoluteFill style={{ backgroundColor: "#F8FAFC" }}>
            {/* Enhanced background system */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 800,
                    height: 600,
                    background: `radial-gradient(ellipse, rgba(59, 130, 246, ${backgroundGlow}) 0%, transparent 70%)`,
                    filter: "blur(80px)",
                }}
            />

            {/* Main container with enhanced animations */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) translate(${floatX}px, ${floatY}px) scale(${breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    textAlign: "center",
                }}
            >
                {/* Enhanced title */}
                <div
                    style={{
                        fontSize: 85,
                        fontWeight: 900,
                        color: "#0F172A",
                        marginBottom: 80,
                        textShadow: "0 4px 20px rgba(59, 130, 246, 0.1)",
                    }}
                >
                    <WordReveal text="Why Superlinks?" startFrame={0} />
                </div>

                {/* Enhanced features list */}
                <div style={{ display: "flex", flexDirection: "column", gap: "50px" }}>
                    {features.map((feature, i) => {
                        const featureStart = 50 + i * 25;
                        const featureOpacity = interpolate(frame, [featureStart, featureStart + 20], [0, 1], {
                            extrapolateLeft: "clamp",
                            extrapolateRight: "clamp",
                        });

                        const featureScale = interpolate(frame, [featureStart, featureStart + 15], [0.7, 1], {
                            extrapolateLeft: "clamp",
                            extrapolateRight: "clamp",
                            easing: Easing.out(Easing.back(1.8)),
                        });

                        const individualFloat = Math.sin((frame + i * 30) * 0.08) * 2;
                        const individualBreathing = 1 + Math.sin((frame + i * 20) * 0.06) * 0.015;

                        return (
                            <div
                                key={i}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: "20px",
                                    fontSize: 58,
                                    fontWeight: 700,
                                    color: "#1E40AF",
                                    opacity: featureOpacity,
                                    transform: `scale(${featureScale * individualBreathing}) translateY(${individualFloat}px)`,
                                    textShadow: "0 2px 15px rgba(59, 130, 246, 0.2)",
                                }}
                            >
                                <span style={{ fontSize: 50 }}>{feature.icon}</span>
                                <span>{feature.text}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </AbsoluteFill>
    );
};

const CTAScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Enhanced entry animations with stagger
    const mainTextScale = interpolate(frame, [0, 30], [0.6, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.8)),
    });

    const mainTextOpacity = interpolate(frame, [0, 25], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    const urlOpacity = interpolate(frame, [20, 40], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    const urlScale = interpolate(frame, [20, 35], [0.8, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.5)),
    });

    // Enhanced continuous animations
    const breathingScale = frame > 40 ? 1 + Math.sin((frame - 40) * 0.06) * 0.025 : 1;
    const urlPulse = 1 + Math.sin(frame * 0.1) * 0.08;
    const textFloat = frame > 40 ? Math.sin((frame - 40) * 0.07) * 3 : 0;

    // Enhanced glow effects with color cycling
    const mainGlow = 0.5 + Math.sin(frame * 0.05) * 0.25;
    const urlGlow = 0.4 + Math.sin(frame * 0.08) * 0.2;
    const accentGlow = 0.15 + Math.cos(frame * 0.04) * 0.1;

    return (
        <AbsoluteFill style={{ backgroundColor: "#020617" }}>
            {/* Enhanced background system */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: `radial-gradient(circle at 25% 25%, rgba(59, 130, 246, 0.08) 0%, transparent 40%),
                                radial-gradient(circle at 75% 75%, rgba(139, 92, 246, 0.06) 0%, transparent 40%)`,
                }}
            />

            {/* Multi-layered main content glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "40%",
                    transform: "translate(-50%, -50%)",
                    width: 600,
                    height: 350,
                    background: `radial-gradient(ellipse, rgba(59, 130, 246, ${mainGlow}) 0%, transparent 70%)`,
                    filter: "blur(80px)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "40%",
                    transform: "translate(-50%, -50%)",
                    width: 400,
                    height: 200,
                    background: `radial-gradient(ellipse, rgba(139, 92, 246, ${accentGlow}) 0%, transparent 60%)`,
                    filter: "blur(50px)",
                }}
            />

            {/* Enhanced URL glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "68%",
                    transform: "translate(-50%, -50%)",
                    width: 500,
                    height: 120,
                    background: `radial-gradient(ellipse, rgba(59, 130, 246, ${urlGlow}) 0%, transparent 70%)`,
                    filter: "blur(40px)",
                }}
            />

            {/* Enhanced main CTA text */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "40%",
                    transform: `translate(-50%, -50%) translateY(${textFloat}px) scale(${mainTextScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 95,
                    fontWeight: 900,
                    background: "linear-gradient(135deg, #FFFFFF 0%, #E0E7FF 100%)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    color: "transparent",
                    textAlign: "center",
                    lineHeight: 1.05,
                    opacity: mainTextOpacity,
                    filter: "drop-shadow(0 0 30px rgba(59, 130, 246, 0.3))",
                }}
            >
                Start converting<br />
                more visitors today
            </div>

            {/* Enhanced website URL */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "68%",
                    transform: `translate(-50%, -50%) scale(${urlScale * urlPulse})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 65,
                    fontWeight: 800,
                    background: "linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)",
                    backgroundClip: "text",
                    WebkitBackgroundClip: "text",
                    color: "transparent",
                    textAlign: "center",
                    opacity: urlOpacity,
                    filter: "drop-shadow(0 0 25px rgba(59, 130, 246, 0.6))",
                }}
            >
                Superlinks.ai
            </div>
        </AbsoluteFill>
    );
};

export const Superlinks3: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            {/* Section 1: Hook (0-180 frames, 6 seconds) */}
            <Sequence from={0} durationInFrames={180}>
                <HookScene />
            </Sequence>

            {/* Section 2: Problem (180-360 frames, 6 seconds) */}
            <Sequence from={180} durationInFrames={180}>
                <ProblemScene />
            </Sequence>

            {/* Section 3: Solution (360-540 frames, 6 seconds) */}
            <Sequence from={360} durationInFrames={180}>
                <SolutionScene />
            </Sequence>

            {/* Section 4: Features (540-810 frames, 9 seconds) */}
            <Sequence from={540} durationInFrames={270}>
                <FeaturesScene />
            </Sequence>

            {/* Section 5: CTA (810-990 frames, 6 seconds) */}
            <Sequence from={810} durationInFrames={180}>
                <CTAScene />
            </Sequence>
        </AbsoluteFill>
    );
};

export const SUPERLINKS2_DURATION = 990; // 33 seconds at 30fps
export default Superlinks3;