import React from "react";
import {
    AbsoluteFill,
    Sequence,
    useCurrentFrame,
    interpolate,
    Easing,
} from "remotion";

// Word-by-word reveal animation
const WordReveal: React.FC<{ text: string; startFrame?: number }> = ({
    text,
    startFrame = 0,
}) => {
    const frame = useCurrentFrame();
    return (
        <div
            style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "0.3em",
                justifyContent: "center",
            }}
        >
            {text.split(" ").map((word, i) => {
                const wordStart = startFrame + i * 8;
                const opacity = interpolate(
                    frame,
                    [wordStart, wordStart + 6],
                    [0.4, 1],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );
                const scale = interpolate(
                    frame,
                    [wordStart, wordStart + 6],
                    [0.95, 1],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.ease) }
                );
                return (
                    <span key={i} style={{ opacity, transform: `scale(${scale})`, display: "inline-block" }}>
                        {word}
                    </span>
                );
            })}
        </div>
    );
};

// Scene 1: Hook - Pain Point
const HookScene: React.FC = () => {
    const frame = useCurrentFrame();

    const entryScale = interpolate(frame, [0, 15], [0.7, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.8)),
    });

    const breathingScale = frame > 15 ? 1 + Math.sin((frame - 15) * 0.09) * 0.018 : 1;
    const glowPulse = 0.18 + Math.sin(frame * 0.08) * 0.12;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 700,
                    height: 350,
                    background: `radial-gradient(ellipse, rgba(155, 93, 229, ${glowPulse}) 0%, transparent 75%)`,
                    filter: "blur(70px)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) scale(${entryScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 82,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    textAlign: "center",
                    lineHeight: 1.15,
                    textShadow: "0 4px 20px rgba(155, 93, 229, 0.3)",
                }}
            >
                <WordReveal text="Got a SaaS idea?" />
            </div>
        </AbsoluteFill>
    );
};

// Scene 2: Problem Amplification
const ProblemScene: React.FC = () => {
    const frame = useCurrentFrame();

    const entryScale = interpolate(frame, [0, 15], [0.7, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.8)),
    });

    const breathingScale = frame > 15 ? 1 + Math.sin((frame - 15) * 0.09) * 0.018 : 1;
    const glowPulse = 0.18 + Math.sin(frame * 0.08) * 0.12;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 700,
                    height: 350,
                    background: `radial-gradient(ellipse, rgba(236, 72, 153, ${glowPulse}) 0%, transparent 75%)`,
                    filter: "blur(70px)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) scale(${entryScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 72,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    textAlign: "center",
                    lineHeight: 1.25,
                    textShadow: "0 4px 20px rgba(236, 72, 153, 0.3)",
                }}
            >
                <WordReveal text="Not sure if anyone will pay?" />
            </div>
        </AbsoluteFill>
    );
};

// Scene 3: Question
const QuestionScene: React.FC = () => {
    const frame = useCurrentFrame();

    const entryScale = interpolate(frame, [0, 18], [0.6, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(2.2)),
    });

    const breathingScale = frame > 18 ? 1 + Math.sin((frame - 18) * 0.1) * 0.025 : 1;
    const glowPulse = 0.25 + Math.sin(frame * 0.12) * 0.15;
    const textGlow = 0.4 + Math.sin(frame * 0.15) * 0.2;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 800,
                    height: 400,
                    background: `radial-gradient(ellipse, rgba(155, 93, 229, ${glowPulse}) 0%, transparent 70%)`,
                    filter: "blur(80px)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) scale(${entryScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 88,
                    fontWeight: 900,
                    color: "#9B5DE5",
                    textAlign: "center",
                    textShadow: `0 0 40px rgba(155, 93, 229, ${textGlow})`,
                    letterSpacing: "-0.02em",
                }}
            >
                VALIDATE IT FIRST
            </div>
        </AbsoluteFill>
    );
};

// Scene 4: Brand Reveal
const BrandRevealScene: React.FC = () => {
    const frame = useCurrentFrame();

    const entryScale = interpolate(frame, [0, 20], [0.5, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(2.5)),
    });

    const breathingScale = frame > 20 ? 1 + Math.sin((frame - 20) * 0.1) * 0.025 : 1;
    const glowPulse = 0.25 + Math.sin(frame * 0.08) * 0.15;
    const glowSweepX = interpolate(frame, [0, 50], [-300, 900], {
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.ease),
    });

    const letterSpacing = interpolate(frame, [0, 20], [0.1, -0.02], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            {/* Background glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 900,
                    height: 450,
                    background: `radial-gradient(ellipse, rgba(155, 93, 229, ${glowPulse}) 0%, transparent 70%)`,
                    filter: "blur(90px)",
                }}
            />

            {/* Sweeping glow */}
            <div
                style={{
                    position: "absolute",
                    left: glowSweepX,
                    top: "35%",
                    width: 250,
                    height: 250,
                    background: "radial-gradient(circle, rgba(199, 125, 255, 0.6) 0%, transparent 70%)",
                    filter: "blur(50px)",
                }}
            />

            {/* Brand name */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) scale(${entryScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 128,
                    fontWeight: 900,
                    color: "#FFFFFF",
                    textAlign: "center",
                    letterSpacing: `${letterSpacing}em`,
                    textShadow: "0 8px 30px rgba(155, 93, 229, 0.4)",
                }}
            >
                <span>Validate</span>
                <span style={{ color: "#9B5DE5" }}>My</span>
                <span>SaaS</span>
            </div>
        </AbsoluteFill>
    );
};

// Scene 5: Tagline
const TaglineScene: React.FC = () => {
    const frame = useCurrentFrame();

    const entryOpacity = interpolate(frame, [0, 12], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    const entryY = interpolate(frame, [0, 12], [30, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.5)),
    });

    const breathingScale = frame > 12 ? 1 + Math.sin((frame - 12) * 0.09) * 0.018 : 1;
    const glowPulse = 0.18 + Math.sin(frame * 0.08) * 0.12;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 700,
                    height: 350,
                    background: `radial-gradient(ellipse, rgba(155, 93, 229, ${glowPulse}) 0%, transparent 75%)`,
                    filter: "blur(70px)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, calc(-50% + ${entryY}px)) scale(${breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 62,
                    fontWeight: 600,
                    color: "#FFFFFF",
                    textAlign: "center",
                    opacity: entryOpacity,
                    lineHeight: 1.3,
                    textShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
                }}
            >
                Validate your SaaS idea
                <br />
                <span style={{ color: "#9B5DE5", fontWeight: 700 }}>before you build</span>
            </div>
        </AbsoluteFill>
    );
};

// Scene 6: Feature - Quick Validation
const FeatureQuickScene: React.FC = () => {
    const frame = useCurrentFrame();

    const entryScale = interpolate(frame, [0, 15], [0.7, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.8)),
    });

    const breathingScale = frame > 15 ? 1 + Math.sin((frame - 15) * 0.09) * 0.018 : 1;
    const glowPulse = 0.18 + Math.sin(frame * 0.08) * 0.12;
    const iconBounce = frame > 15 ? Math.sin((frame - 15) * 0.2) * 8 : 0;
    const iconScale = 1 + Math.sin(frame * 0.12) * 0.1;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 600,
                    height: 350,
                    background: `radial-gradient(ellipse, rgba(155, 93, 229, ${glowPulse}) 0%, transparent 75%)`,
                    filter: "blur(70px)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "38%",
                    transform: `translate(-50%, calc(-50% + ${iconBounce}px)) scale(${iconScale})`,
                    fontSize: 90,
                    filter: "drop-shadow(0 4px 15px rgba(155, 93, 229, 0.3))",
                }}
            >
                ⚡
            </div>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "62%",
                    transform: `translate(-50%, -50%) scale(${entryScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 54,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    textAlign: "center",
                    textShadow: "0 4px 20px rgba(155, 93, 229, 0.2)",
                }}
            >
                <span style={{ color: "#9B5DE5" }}>Quick</span> Validation
            </div>
        </AbsoluteFill>
    );
};

// Scene 7: Feature - Market Research
const FeatureMarketScene: React.FC = () => {
    const frame = useCurrentFrame();

    const entryScale = interpolate(frame, [0, 15], [0.7, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.8)),
    });

    const breathingScale = frame > 15 ? 1 + Math.sin((frame - 15) * 0.09) * 0.018 : 1;
    const glowPulse = 0.18 + Math.sin(frame * 0.08) * 0.12;
    const iconRotate = frame > 15 ? Math.sin((frame - 15) * 0.12) * 8 : 0;
    const iconScale = 1 + Math.sin(frame * 0.1) * 0.08;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 600,
                    height: 350,
                    background: `radial-gradient(ellipse, rgba(236, 72, 153, ${glowPulse}) 0%, transparent 75%)`,
                    filter: "blur(70px)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "38%",
                    transform: `translate(-50%, -50%) rotate(${iconRotate}deg) scale(${iconScale})`,
                    fontSize: 90,
                    filter: "drop-shadow(0 4px 15px rgba(236, 72, 153, 0.3))",
                }}
            >
                📊
            </div>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "62%",
                    transform: `translate(-50%, -50%) scale(${entryScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 54,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    textAlign: "center",
                    textShadow: "0 4px 20px rgba(236, 72, 153, 0.2)",
                }}
            >
                <span style={{ color: "#EC4899" }}>Market</span> Research
            </div>
        </AbsoluteFill>
    );
};

// Scene 8: Feature - Competitor Analysis
const FeatureCompetitorScene: React.FC = () => {
    const frame = useCurrentFrame();

    const entryScale = interpolate(frame, [0, 15], [0.7, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.8)),
    });

    const breathingScale = frame > 15 ? 1 + Math.sin((frame - 15) * 0.09) * 0.018 : 1;
    const glowPulse = 0.18 + Math.sin(frame * 0.08) * 0.12;
    const iconPulse = 1 + Math.sin(frame * 0.15) * 0.12;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 600,
                    height: 350,
                    background: `radial-gradient(ellipse, rgba(155, 93, 229, ${glowPulse}) 0%, transparent 75%)`,
                    filter: "blur(70px)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "38%",
                    transform: `translate(-50%, -50%) scale(${iconPulse})`,
                    fontSize: 90,
                    filter: "drop-shadow(0 4px 15px rgba(155, 93, 229, 0.3))",
                }}
            >
                🎯
            </div>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "62%",
                    transform: `translate(-50%, -50%) scale(${entryScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 54,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    textAlign: "center",
                    textShadow: "0 4px 20px rgba(155, 93, 229, 0.2)",
                }}
            >
                <span style={{ color: "#9B5DE5" }}>Competitor</span> Analysis
            </div>
        </AbsoluteFill>
    );
};

// Scene 9: Social Proof
const SocialProofScene: React.FC = () => {
    const frame = useCurrentFrame();

    const entryScale = interpolate(frame, [0, 15], [0.7, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.8)),
    });

    const breathingScale = frame > 15 ? 1 + Math.sin((frame - 15) * 0.09) * 0.018 : 1;
    const glowPulse = 0.18 + Math.sin(frame * 0.08) * 0.12;

    // Enhanced counter animation
    const count = Math.round(
        interpolate(frame, [0, 35], [0, 2500], {
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.ease),
        })
    );

    const numberGlow = 0.3 + Math.sin(frame * 0.1) * 0.2;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 600,
                    height: 350,
                    background: `radial-gradient(ellipse, rgba(155, 93, 229, ${glowPulse}) 0%, transparent 75%)`,
                    filter: "blur(70px)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "43%",
                    transform: `translate(-50%, -50%) scale(${entryScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 110,
                    fontWeight: 900,
                    color: "#9B5DE5",
                    textAlign: "center",
                    textShadow: `0 0 40px rgba(155, 93, 229, ${numberGlow})`,
                }}
            >
                {count.toLocaleString()}+
            </div>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "67%",
                    transform: "translate(-50%, -50%)",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 44,
                    fontWeight: 600,
                    color: "#FFFFFF",
                    textAlign: "center",
                    textShadow: "0 2px 10px rgba(0, 0, 0, 0.3)",
                }}
            >
                Ideas Validated
            </div>
        </AbsoluteFill>
    );
};

// Scene 10: CTA
const CTAScene: React.FC = () => {
    const frame = useCurrentFrame();

    const entryScale = interpolate(frame, [0, 18], [0.7, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(2.0)),
    });

    const breathingScale = frame > 18 ? 1 + Math.sin((frame - 18) * 0.09) * 0.025 : 1;
    const glowPulse = 0.25 + Math.sin(frame * 0.08) * 0.15;
    const buttonPulse = 1 + Math.sin(frame * 0.15) * 0.05;
    const buttonGlow = 0.6 + Math.sin(frame * 0.12) * 0.3;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 800,
                    height: 450,
                    background: `radial-gradient(ellipse, rgba(155, 93, 229, ${glowPulse}) 0%, transparent 70%)`,
                    filter: "blur(90px)",
                }}
            />

            {/* Headline */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "32%",
                    transform: `translate(-50%, -50%) scale(${entryScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 64,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    textAlign: "center",
                    lineHeight: 1.2,
                    textShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
                }}
            >
                Stop guessing.
                <br />
                <span style={{ color: "#9B5DE5", fontWeight: 900 }}>Start validating.</span>
            </div>

            {/* CTA Button */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "68%",
                    transform: `translate(-50%, -50%) scale(${buttonPulse})`,
                    padding: "24px 70px",
                    background: "linear-gradient(135deg, #9B5DE5 0%, #EC4899 100%)",
                    borderRadius: 60,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 36,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    boxShadow: `0 8px 40px rgba(155, 93, 229, ${buttonGlow})`,
                    border: "2px solid rgba(255, 255, 255, 0.1)",
                }}
            >
                Validate My Idea →
            </div>

            {/* URL */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    bottom: 60,
                    transform: "translate(-50%, 0)",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 26,
                    fontWeight: 600,
                    color: "#9B5DE5",
                    textShadow: "0 2px 10px rgba(155, 93, 229, 0.3)",
                }}
            >
                validatemysaas.com
            </div>
        </AbsoluteFill>
    );
};

// Scene 11: Feature Highlight - AI Powered
const FeatureAIScene: React.FC = () => {
    const frame = useCurrentFrame();

    const entryScale = interpolate(frame, [0, 15], [0.7, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.8)),
    });

    const breathingScale = frame > 15 ? 1 + Math.sin((frame - 15) * 0.09) * 0.018 : 1;
    const glowPulse = 0.18 + Math.sin(frame * 0.08) * 0.12;
    const iconFloat = frame > 15 ? Math.sin((frame - 15) * 0.1) * 6 : 0;
    const iconGlow = 1 + Math.sin(frame * 0.12) * 0.15;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 600,
                    height: 350,
                    background: `radial-gradient(ellipse, rgba(155, 93, 229, ${glowPulse}) 0%, transparent 75%)`,
                    filter: "blur(70px)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "38%",
                    transform: `translate(-50%, calc(-50% + ${iconFloat}px)) scale(${iconGlow})`,
                    fontSize: 90,
                    filter: "drop-shadow(0 4px 15px rgba(155, 93, 229, 0.4))",
                }}
            >
                🤖
            </div>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "62%",
                    transform: `translate(-50%, -50%) scale(${entryScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 54,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    textAlign: "center",
                    textShadow: "0 4px 20px rgba(155, 93, 229, 0.2)",
                }}
            >
                <span style={{ color: "#9B5DE5" }}>AI-Powered</span> Insights
            </div>
        </AbsoluteFill>
    );
};

// Scene 12: How it works
const HowItWorksScene: React.FC = () => {
    const frame = useCurrentFrame();

    const breathingScale = 1 + Math.sin(frame * 0.09) * 0.018;
    const glowPulse = 0.18 + Math.sin(frame * 0.08) * 0.12;

    const step1Opacity = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.ease) });
    const step2Opacity = interpolate(frame, [10, 20], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.ease) });
    const step3Opacity = interpolate(frame, [20, 30], [0, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.ease) });

    const step1Y = interpolate(frame, [0, 10], [20, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.ease) });
    const step2Y = interpolate(frame, [10, 20], [20, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.ease) });
    const step3Y = interpolate(frame, [20, 30], [20, 0], { extrapolateRight: "clamp", easing: Easing.out(Easing.ease) });

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 700,
                    height: 450,
                    background: `radial-gradient(ellipse, rgba(155, 93, 229, ${glowPulse}) 0%, transparent 75%)`,
                    filter: "blur(80px)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "18%",
                    transform: `translate(-50%, -50%) scale(${breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 54,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    textShadow: "0 4px 20px rgba(155, 93, 229, 0.2)",
                }}
            >
                How it works
            </div>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "42%",
                    transform: `translate(-50%, calc(-50% + ${step1Y}px))`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 38,
                    fontWeight: 600,
                    color: "#FFFFFF",
                    opacity: step1Opacity,
                    textShadow: "0 2px 10px rgba(0, 0, 0, 0.3)",
                }}
            >
                1. <span style={{ color: "#9B5DE5", fontWeight: 800 }}>Describe</span> your idea
            </div>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "56%",
                    transform: `translate(-50%, calc(-50% + ${step2Y}px))`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 38,
                    fontWeight: 600,
                    color: "#FFFFFF",
                    opacity: step2Opacity,
                    textShadow: "0 2px 10px rgba(0, 0, 0, 0.3)",
                }}
            >
                2. <span style={{ color: "#EC4899", fontWeight: 800 }}>Get</span> instant analysis
            </div>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "70%",
                    transform: `translate(-50%, calc(-50% + ${step3Y}px))`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 38,
                    fontWeight: 600,
                    color: "#FFFFFF",
                    opacity: step3Opacity,
                    textShadow: "0 2px 10px rgba(0, 0, 0, 0.3)",
                }}
            >
                3. <span style={{ color: "#9B5DE5", fontWeight: 800 }}>Build</span> with confidence
            </div>
        </AbsoluteFill>
    );
};

// Scene 13: Testimonial
const TestimonialScene: React.FC = () => {
    const frame = useCurrentFrame();

    const entryScale = interpolate(frame, [0, 15], [0.8, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.5)),
    });

    const breathingScale = frame > 15 ? 1 + Math.sin((frame - 15) * 0.08) * 0.015 : 1;
    const glowPulse = 0.12 + Math.sin(frame * 0.08) * 0.08;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 600,
                    height: 350,
                    background: `radial-gradient(ellipse, rgba(155, 93, 229, ${glowPulse}) 0%, transparent 75%)`,
                    filter: "blur(70px)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "40%",
                    transform: `translate(-50%, -50%) scale(${entryScale * breathingScale})`,
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 36,
                    fontWeight: 500,
                    fontStyle: "italic",
                    color: "#FFFFFF",
                    textAlign: "center",
                    maxWidth: 850,
                    lineHeight: 1.4,
                    textShadow: "0 2px 15px rgba(0, 0, 0, 0.3)",
                }}
            >
                "Saved me 3 months of building
                <br />
                the <span style={{ color: "#9B5DE5", fontWeight: 700 }}>wrong product</span>."
            </div>
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "68%",
                    transform: "translate(-50%, -50%)",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 26,
                    fontWeight: 700,
                    color: "#9B5DE5",
                    textShadow: "0 2px 10px rgba(155, 93, 229, 0.3)",
                }}
            >
                — Indie Maker
            </div>
        </AbsoluteFill>
    );
};

// Main Video Component
export const Validatemysaas: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            {/* ACT 1: HOOK (0-90 frames, 3 seconds) */}
            <Sequence from={0} durationInFrames={30}>
                <HookScene />
            </Sequence>
            <Sequence from={30} durationInFrames={30}>
                <ProblemScene />
            </Sequence>
            <Sequence from={60} durationInFrames={30}>
                <QuestionScene />
            </Sequence>

            {/* ACT 2: BRAND REVEAL (90-165 frames, 2.5 seconds) */}
            <Sequence from={90} durationInFrames={36}>
                <BrandRevealScene />
            </Sequence>
            <Sequence from={126} durationInFrames={36}>
                <TaglineScene />
            </Sequence>

            {/* ACT 3: FEATURES (162-294 frames, 4.4 seconds) */}
            <Sequence from={162} durationInFrames={33}>
                <FeatureQuickScene />
            </Sequence>
            <Sequence from={195} durationInFrames={33}>
                <FeatureMarketScene />
            </Sequence>
            <Sequence from={228} durationInFrames={33}>
                <FeatureCompetitorScene />
            </Sequence>
            <Sequence from={261} durationInFrames={33}>
                <FeatureAIScene />
            </Sequence>

            {/* ACT 4: HOW IT WORKS (294-330 frames, 1.2 seconds) */}
            <Sequence from={294} durationInFrames={36}>
                <HowItWorksScene />
            </Sequence>

            {/* ACT 5: SOCIAL PROOF (330-396 frames, 2.2 seconds) */}
            <Sequence from={330} durationInFrames={33}>
                <SocialProofScene />
            </Sequence>
            <Sequence from={363} durationInFrames={33}>
                <TestimonialScene />
            </Sequence>

            {/* ACT 6: CTA (396-450 frames, 1.8 seconds) */}
            <Sequence from={396} durationInFrames={54}>
                <CTAScene />
            </Sequence>
        </AbsoluteFill>
    );
};

export const VALIDATEMYSAAS_DURATION = 450;
export default Validatemysaas;