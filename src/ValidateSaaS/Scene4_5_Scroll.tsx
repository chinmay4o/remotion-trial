import React from "react";
import {
    AbsoluteFill,
    interpolate,
    spring,
    useCurrentFrame,
    useVideoConfig,
    Easing,
} from "remotion";

export const Scene4_5_Scroll: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Scene 4: Transition entrance (0-60 frames)
    const transitionProgress = spring({
        frame,
        fps,
        config: { damping: 20 },
    });
    const pageOpacity = interpolate(frame, [0, 20], [0, 1]);
    const pageScale = interpolate(transitionProgress, [0, 1], [0.95, 1]);

    // Scene 5: Scroll Logic (starts at frame 60)
    const scrollStartFrame = 60;

    // We define 3 pause points in the scroll
    const scrollY = interpolate(
        frame,
        [scrollStartFrame, scrollStartFrame + 60, scrollStartFrame + 180, scrollStartFrame + 300, scrollStartFrame + 420],
        [0, 400, 400, 800, 1200], // Scroll, Pause, Scroll, Pause, Final scroll
        { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.33, 1, 0.68, 1) }
    );

    // Spotlight effects
    const spotlight1 = interpolate(frame, [scrollStartFrame + 60, scrollStartFrame + 70, scrollStartFrame + 170, scrollStartFrame + 180], [0, 1, 1, 0]);
    const spotlight2 = interpolate(frame, [scrollStartFrame + 240, scrollStartFrame + 250, scrollStartFrame + 350, scrollStartFrame + 360], [0, 1, 1, 0]);

    const renderCard = (title: string, desc: string, y: number, isSpotlit: boolean) => (
        <div style={{
            position: "absolute",
            top: y,
            left: "50%",
            transform: "translateX(-50%)",
            width: 1000,
            backgroundColor: "#111",
            borderRadius: 24,
            padding: 40,
            border: isSpotlit ? "2px solid #00E5FF" : "1px solid rgba(255,255,255,0.05)",
            boxShadow: isSpotlit ? "0 0 40px rgba(0, 229, 255, 0.2)" : "none",
            transition: "all 0.3s ease",
        }}>
            <h3 style={{ fontSize: 32, fontWeight: 800, color: "white", marginBottom: 16 }}>{title}</h3>
            <p style={{ fontSize: 20, color: "rgba(255,255,255,0.4)", lineHeight: 1.5 }}>{desc}</p>
        </div>
    );

    return (
        <AbsoluteFill style={{ backgroundColor: "#0A0E17", opacity: pageOpacity, transform: `scale(${pageScale})` }}>
            <div style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `linear-gradient(to right, #1a1a1a 1px, transparent 1px), linear-gradient(to bottom, #1a1a1a 1px, transparent 1px)`,
                backgroundSize: "60px 60px",
                opacity: 0.1,
            }} />

            {/* Header */}
            <div style={{ position: "relative", zIndex: 10, padding: 60, borderBottom: "1px solid rgba(255,255,255,0.05)", backgroundColor: "#0A0E17" }}>
                <h1 style={{ fontSize: 40, fontWeight: 900, color: "white" }}>Validation Results</h1>
            </div>

            {/* Scrolling Content Container */}
            <div style={{ transform: `translateY(-${scrollY}px)`, position: "relative" }}>
                {renderCard("Section 1: Market Demand", "Analyzing 12,000 threads from r/startups and r/saas...", 150, spotlight1 > 0.5)}
                {renderCard("Section 2: User Pain Points", "Recurring frustration found: 'High cost of simple CRM tools'...", 600, spotlight2 > 0.5)}
                {renderCard("Section 3: Feature Roadmap", "MVP Blueprint: One-click import, Automated lead tagging...", 1050, false)}
            </div>

            {/* Captions (Overlays) */}
            <div style={{ position: "absolute", bottom: 100, width: "100%", textAlign: "center", pointerEvents: "none" }}>
                {spotlight1 > 0 && (
                    <div style={{ fontSize: 32, fontWeight: 700, color: "white", opacity: spotlight1 }}>
                        Instantly analyze real market demand.
                    </div>
                )}
                {spotlight2 > 0 && (
                    <div style={{ fontSize: 32, fontWeight: 700, color: "white", opacity: spotlight2 }}>
                        Discover what real users are asking for.
                    </div>
                )}
                {frame > scrollStartFrame + 380 && (
                    <div style={{ fontSize: 32, fontWeight: 700, color: "white" }}>
                        Stop guessing. Start validating.
                    </div>
                )}
            </div>

            {/* Spotlight Overlay (Darkens other parts) */}
            <div style={{
                position: "absolute",
                inset: 0,
                backgroundColor: "rgba(0,0,0,0.6)",
                opacity: Math.max(spotlight1, spotlight2) * 0.8,
                pointerEvents: "none",
                zIndex: 5
            }} />
        </AbsoluteFill>
    );
};
