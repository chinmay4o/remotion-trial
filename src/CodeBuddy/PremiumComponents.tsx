import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig, Easing } from "remotion";

export const COLORS = {
    primary: "#9B5DE5",
    secondary: "#14B8A6",
    accent: "#EC4899",
    background: "#050505",
    text: "#FFFFFF",
    error: "#FF4D4D",
    success: "#00E676",
    warning: "#FFD600",
    cardBackground: "rgba(255, 255, 255, 0.04)",
    border: "rgba(155, 93, 229, 0.2)",
};

// Global timing utilities
export const useMotionTiming = () => {
    const frame = useCurrentFrame();
    const breathingScale = 1 + Math.sin(frame * 0.05) * 0.015;
    const glowPulse = 0.4 + Math.sin(frame * 0.04) * 0.2;
    const floatY = Math.sin(frame * 0.06) * 10;
    return { breathingScale, glowPulse, floatY };
};

export const snappySpring = (frame: number, fps: number) => spring({
    frame,
    fps,
    config: { stiffness: 100, damping: 12 },
});

export const MotionStage: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = COLORS.primary }) => {
    const { glowPulse } = useMotionTiming();
    const frame = useCurrentFrame();

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.background, overflow: "hidden", fontFamily: "'Outfit', 'Inter', sans-serif" }}>
            {/* Ambient Background Movement */}
            <div style={{
                position: "absolute",
                inset: -100,
                background: `radial-gradient(circle at ${30 + Math.sin(frame * 0.01) * 20}% ${30 + Math.cos(frame * 0.015) * 20}%, ${color}11 0%, transparent 50%),
                            radial-gradient(circle at ${70 + Math.cos(frame * 0.012) * 20}% ${70 + Math.sin(frame * 0.018) * 20}%, ${COLORS.secondary}08 0%, transparent 50%)`,
                filter: "blur(80px)",
            }} />

            {/* Top Accent Line - Consistent across video */}
            <div style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                height: "4px",
                background: `linear-gradient(90deg, transparent, ${color}, ${COLORS.secondary}, transparent)`,
                opacity: glowPulse,
            }} />

            {children}
        </AbsoluteFill>
    );
};

export const PremiumText: React.FC<{
    text: string;
    style?: React.CSSProperties;
    startFrame?: number;
    delay?: number;
}> = ({ text, style, startFrame = 0, delay = 0 }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const { breathingScale } = useMotionTiming();

    const words = text.split(" ");

    return (
        <div style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "0.25em",
            transform: `scale(${breathingScale})`,
            ...style
        }}>
            {words.map((word, i) => {
                const wordDelay = startFrame + delay + (i * 3);
                const progress = spring({
                    frame: frame - wordDelay,
                    fps,
                    config: { stiffness: 100, damping: 10 }
                });

                return (
                    <span key={i} style={{
                        opacity: progress,
                        transform: `translateY(${interpolate(progress, [0, 1], [30, 0])}px)`,
                        display: "inline-block"
                    }}>
                        {word}
                    </span>
                );
            })}
        </div>
    );
};

export const CodeWindow: React.FC<{
    title: string;
    code: string;
    highlights?: number[];
    style?: React.CSSProperties;
}> = ({ title, code, highlights = [], style }) => {
    const { glowPulse } = useMotionTiming();

    return (
        <div style={{
            background: COLORS.cardBackground,
            backdropFilter: "blur(20px)",
            border: `1px solid ${COLORS.border}`,
            borderRadius: "16px",
            boxShadow: `0 20px 50px rgba(0,0,0,0.5), 0 0 ${glowPulse * 30}px ${COLORS.primary}11`,
            width: "1000px",
            overflow: "hidden",
            ...style,
        }}>
            <div style={{
                background: "rgba(255, 255, 255, 0.05)",
                padding: "14px 20px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                borderBottom: `1px solid ${COLORS.border}`
            }}>
                <div style={{ display: "flex", gap: "6px" }}>
                    <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#FF5F56" }} />
                    <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#FFBD2E" }} />
                    <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#27C93F" }} />
                </div>
                <div style={{ flex: 1, textAlign: "center", color: "rgba(255,255,255,0.4)", fontSize: "13px", letterSpacing: "1px", fontWeight: 600 }}>
                    {title.toUpperCase()}
                </div>
            </div>
            <div style={{
                padding: "30px",
                fontFamily: "'Fira Code', monospace",
                fontSize: "20px",
                lineHeight: "1.6",
                color: "#E0E0E0"
            }}>
                {code.split("\n").map((line, i) => (
                    <div key={i} style={{
                        opacity: highlights.length === 0 || highlights.includes(i) ? 1 : 0.2,
                        transition: "opacity 0.3s ease",
                        display: "flex"
                    }}>
                        <span style={{ width: "40px", opacity: 0.3, userSelect: "none", fontSize: "14px" }}>{i + 1}</span>
                        <span>{line}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const FloatingParticle: React.FC<{ x: number; y: number; delay: number }> = ({ x, y, delay }) => {
    const frame = useCurrentFrame();
    const dy = Math.sin((frame + delay) * 0.05) * 20;
    const dx = Math.cos((frame + delay) * 0.04) * 10;
    const op = 0.2 + Math.sin((frame + delay) * 0.03) * 0.1;

    return (
        <div style={{
            position: "absolute",
            left: `${x}%`,
            top: `${y}%`,
            width: "4px",
            height: "4px",
            background: COLORS.primary,
            borderRadius: "50%",
            opacity: op,
            transform: `translate(${dx}px, ${dy}px)`,
            filter: `blur(2px) drop-shadow(0 0 5px ${COLORS.primary})`
        }} />
    );
};
