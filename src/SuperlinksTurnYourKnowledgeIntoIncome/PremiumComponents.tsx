import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig, Easing } from "remotion";

export const COLORS = {
    primary: "rgb(245, 107, 61)", // Orange
    secondary: "rgb(9, 9, 11)",   // Black
    accent: "#14B8A6",            // Teal
    background: "rgb(9, 9, 11)",
    text: "rgb(250, 250, 250)",
    border: "rgba(245, 107, 61, 0.2)",
    glass: "rgba(255, 255, 255, 0.03)",
    purple: "#9B5DE5",
};

export const snappySpring = (frame: number, fps: number) => spring({
    frame,
    fps,
    config: { stiffness: 100, damping: 12 },
});

export const useMotionTiming = () => {
    const frame = useCurrentFrame();

    // Centered Dolly: Steady slow zoom only (no X/Y drift to keep alignment)
    const driftScale = 1 + (frame * 0.0003);

    // Ambient Light Pulse
    const lightIntensity = 0.6 + Math.sin(frame * 0.03) * 0.2;
    const glowPulse = 0.4 + Math.sin(frame * 0.04) * 0.2;

    return { driftScale, lightIntensity, glowPulse };
};

export const AmbientParticles: React.FC<{ count?: number }> = ({ count = 40 }) => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
            {[...Array(count)].map((_, i) => {
                const xBase = (i * 137.5) % 100;
                const yBase = (i * 91.3) % 100;
                const speed = 0.03 + (i % 5) * 0.01;
                const opacity = 0.05 + (i % 3) * 0.05;
                const size = 1 + (i % 3);

                const x = xBase + Math.sin(frame * 0.005 + i) * 5;
                const y = (yBase - frame * speed) % 110;

                return (
                    <div key={i} style={{
                        position: "absolute",
                        left: `${x}%`,
                        top: `${y}%`,
                        width: size,
                        height: size,
                        background: i % 2 === 0 ? COLORS.primary : "#FFFFFF",
                        opacity,
                        borderRadius: "50%",
                        boxShadow: `0 0 ${size * 4}px ${i % 2 === 0 ? COLORS.primary : "#FFFFFF"}`,
                    }} />
                );
            })}
        </AbsoluteFill>
    );
};

export const MorphingWigglyStream: React.FC = () => {
    const frame = useCurrentFrame();

    // Total video frames ~3000
    // Stage 1 (0-350): Wavy line coming from left to center
    // Stage 2 (350-550): Morphs into a circle (for Brand Reveal)
    // Stage 3 (550-2500): Becomes a long, sleek stream at the bottom
    // Stage 4 (2500+): Morphs back to a wavy line

    const morphProgress = interpolate(frame, [300, 400, 500, 600, 2400, 2600], [0, 1, 1, 2, 2, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const points = 20;
    const path = [...Array(points)].map((_, i) => {
        const t = i / (points - 1);

        // Base Line Position
        let x = t * 1920;
        let y = 540 + Math.sin(frame * 0.02 + i * 0.5) * 100;

        // Circle Position (MorphProgress = 1)
        if (morphProgress > 0 && morphProgress <= 1) {
            const angle = t * Math.PI * 2;
            const radius = 400 + Math.sin(frame * 0.03) * 20;
            const targetX = 960 + Math.cos(angle) * radius;
            const targetY = 540 + Math.sin(angle) * radius;
            x = interpolate(morphProgress, [0, 1], [x, targetX]);
            y = interpolate(morphProgress, [0, 1], [y, targetY]);
        }

        // Bottom Stream (MorphProgress = 2)
        if (morphProgress > 1) {
            const targetX = t * 1920;
            const targetY = 900 + Math.sin(frame * 0.015 + i * 0.3) * 40;
            x = interpolate(morphProgress, [1, 2], [960 + Math.cos(t * Math.PI * 2) * 400, targetX]);
            y = interpolate(morphProgress, [1, 2], [540 + Math.sin(t * Math.PI * 2) * 400, targetY]);
        }

        return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');

    return (
        <AbsoluteFill style={{ pointerEvents: "none" }}>
            {/* Glow Path */}
            <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ filter: "blur(30px)" }}>
                <path d={path} fill="none" stroke={COLORS.primary} strokeWidth="8" opacity="0.1" strokeLinecap="round" />
            </svg>
            {/* Core Path */}
            <svg width="1920" height="1080" viewBox="0 0 1920 1080">
                <path d={path} fill="none" stroke={COLORS.primary} strokeWidth="2" opacity="0.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </AbsoluteFill>
    );
};

export const GlowBackground: React.FC<{ color?: string; inverted?: boolean }> = ({ color = COLORS.primary, inverted = false }) => {
    const frame = useCurrentFrame();
    const { glowPulse, lightIntensity } = useMotionTiming();

    return (
        <AbsoluteFill style={{ backgroundColor: inverted ? "#FFFFFF" : "transparent" }}>
            {!inverted && (
                <>
                    <div style={{
                        position: "absolute",
                        inset: -100,
                        background: `radial-gradient(circle at ${50 + Math.sin(frame * 0.01) * 20}% ${50 + Math.cos(frame * 0.012) * 20}%, ${color}22 0%, transparent 60%)`,
                        opacity: lightIntensity,
                    }} />
                    <div style={{
                        position: "absolute",
                        inset: 0,
                        background: `radial-gradient(circle at 50% 120%, ${COLORS.accent}11 0%, transparent 50%)`,
                        opacity: glowPulse,
                    }} />
                </>
            )}
            {/* Grain/Noise Overlay */}
            <div style={{
                position: "absolute",
                inset: 0,
                opacity: 0.04,
                pointerEvents: "none",
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            }} />
        </AbsoluteFill>
    );
};

export const GlassCard: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => {
    return (
        <div style={{
            background: "rgba(255, 255, 255, 0.03)",
            backdropFilter: "blur(20px)",
            border: `1px solid rgba(255,255,255,0.1)`,
            borderRadius: "24px",
            boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
            overflow: "hidden",
            fontFamily: "Outfit, sans-serif",
            ...style
        }}>
            {children}
        </div>
    );
};

export const PremiumText: React.FC<{
    text: string;
    style?: React.CSSProperties;
    startFrame?: number;
    delay?: number;
    type?: 'word' | 'char';
    stagger?: number;
}> = ({ text, style, startFrame = 0, delay = 0, type = 'word', stagger }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (type === 'char') {
        const charStagger = stagger ?? 1; // Default to 1 frame for char
        const characters = text.split("");
        return (
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", ...style }}>
                {characters.map((char, i) => {
                    const charDelay = startFrame + delay + (i * charStagger);
                    const progress = spring({
                        frame: frame - charDelay,
                        fps,
                        config: { stiffness: 100, damping: 12 }
                    });
                    return (
                        <span key={i} style={{
                            opacity: progress,
                            transform: `translateY(${interpolate(progress, [0, 1], [10, 0])}px) scale(${interpolate(progress, [0, 1], [0.8, 1])})`,
                            whiteSpace: char === " " ? "pre" : "normal",
                            display: "inline-block"
                        }}>
                            {char}
                        </span>
                    );
                })}
            </div>
        );
    }

    const wordStagger = stagger ?? 6; // Default to 6 frames for words
    const words = text.split(" ");
    return (
        <div style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0.25em",
            fontFamily: "Outfit, sans-serif",
            ...style
        }}>
            {words.map((word, i) => {
                const wordDelay = startFrame + delay + (i * wordStagger);
                const progress = spring({
                    frame: frame - wordDelay,
                    fps,
                    config: { stiffness: 100, damping: 15 }
                });
                return (
                    <span key={i} style={{
                        opacity: progress,
                        transform: `translateY(${interpolate(progress, [0, 1], [20, 0])}px)`,
                        display: "inline-block"
                    }}>
                        {word}
                    </span>
                );
            })}
        </div>
    );
};

export const GrowthGraph: React.FC<{ style?: React.CSSProperties }> = ({ style }) => {
    const frame = useCurrentFrame();
    const draw = interpolate(frame, [0, 25], [1000, 0], { extrapolateRight: 'clamp', easing: Easing.bezier(0.4, 0, 0.2, 1) });

    return (
        <div style={{ position: "absolute", bottom: "10%", left: "5%", width: "90%", height: "40%", ...style }}>
            <svg width="100%" height="100%" viewBox="0 0 1000 400" preserveAspectRatio="none">
                {/* Ghost lines for motion blur effect */}
                {[0.1, 0.2, 0.3].map((op, i) => (
                    <path
                        key={i}
                        d="M 0 350 L 100 320 L 250 340 L 400 280 L 550 310 L 700 220 L 850 250 L 1000 120"
                        fill="none"
                        stroke={COLORS.primary}
                        strokeWidth="4"
                        strokeDasharray="1000"
                        strokeDashoffset={draw + (i * 5)}
                        opacity={op}
                    />
                ))}
                <path
                    d="M 0 350 L 100 320 L 250 340 L 400 280 L 550 310 L 700 220 L 850 250 L 1000 120"
                    fill="none"
                    stroke={COLORS.primary}
                    strokeWidth="8"
                    strokeDasharray="1000"
                    strokeDashoffset={draw}
                    strokeLinecap="round"
                />
                <circle cx="1000" cy="120" r="12" fill="white" opacity={interpolate(frame, [23, 25], [0, 1])} />
            </svg>
        </div>
    );
};

export const ThreeDStage: React.FC<{ children: React.ReactNode; zoomOutAt?: number }> = ({ children, zoomOutAt = 0 }) => {
    const frame = useCurrentFrame();

    const zoomProgress = interpolate(frame, [zoomOutAt, zoomOutAt + 20], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.in(Easing.quad)
    });

    const rotateY = interpolate(zoomProgress, [0, 1], [0, 50]);
    const scale = interpolate(zoomProgress, [0, 1], [1, 0.3]);
    const translateZ = interpolate(zoomProgress, [0, 1], [0, -600]);
    const opacity = interpolate(zoomProgress, [0, 0.7, 1], [1, 1, 0]);

    return (
        <div style={{
            perspective: "1000px",
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
        }}>
            <div style={{
                transform: `rotateY(${rotateY}deg) scale(${scale}) translateZ(${translateZ}px)`,
                opacity,
                width: "100%",
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column"
            }}>
                {children}
            </div>
        </div>
    );
};

export const PhoneFrame: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => {
    return (
        <div style={{
            width: "320px",
            height: "640px",
            backgroundColor: "#000",
            border: "12px solid #1a1a1a",
            borderRadius: "48px",
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 50px 100px rgba(0,0,0,0.5)",
            fontFamily: "Outfit, sans-serif",
            ...style
        }}>
            <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "120px", height: "25px", backgroundColor: "#1a1a1a", borderRadius: "0 0 16px 16px", zIndex: 10 }} />
            {children}
        </div>
    );
};

export const BrowserFrame: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; title?: string }> = ({ children, style, title = "superlinks.ai" }) => {
    return (
        <div style={{
            background: "rgba(255, 255, 255, 0.03)",
            backdropFilter: "blur(20px)",
            border: `1px solid rgba(255,255,255,0.1)`,
            borderRadius: "24px",
            boxShadow: "0 20px 50px rgba(0,0,0,0.3)",
            overflow: "hidden",
            width: "1000px",
            height: "600px",
            fontFamily: "Outfit, sans-serif",
            ...style
        }}>
            <div style={{
                height: "40px",
                background: "rgba(255,255,255,0.05)",
                display: "flex",
                alignItems: "center",
                padding: "0 20px",
                gap: "10px",
                borderBottom: "1px solid rgba(255,255,255,0.1)"
            }}>
                <div style={{ display: "flex", gap: "6px" }}>
                    <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#ff5f56" }} />
                    <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#ffbd2e" }} />
                    <div style={{ width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#27c93f" }} />
                </div>
                <div style={{ flex: 1, textAlign: "center", fontSize: "14px", color: "rgba(255,255,255,0.3)", fontFamily: "Outfit, sans-serif", letterSpacing: "1px", fontWeight: 500 }}>{title}</div>
            </div>
            <div style={{ height: "calc(100% - 40px)", padding: "40px" }}>
                {children}
            </div>
        </div>
    );
};
