/**
 * MOCKUP COMPONENTS
 * =================
 * Visual elements that add substance to scenes.
 * These prevent "text-only" scenes and create professional visuals.
 *
 * Based on MOTION_GRAPHICS_SPEC.md - Supporting Visual Layer
 */

import React from "react";
import { Img, spring, useCurrentFrame, useVideoConfig } from "remotion";

/**
 * PhoneMockup - Mobile device frame with animated content
 * Use for: Product showcases, app features, mobile-first messaging
 */
export const PhoneMockup: React.FC<{
    primaryColor?: string;
    screenshotUrl?: string;
    showFakeUI?: boolean;
    scale?: number;
    animationDelay?: number;
}> = ({
    primaryColor = "#F56B3D",
    screenshotUrl,
    showFakeUI = true,
    scale = 1,
    animationDelay = 0,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const scaleAnim = spring({
        frame: Math.max(0, frame - animationDelay),
        fps,
        config: { stiffness: 100, damping: 15 },
    });

    const floatOffset = Math.sin(frame * 0.04) * 8;

    return (
        <div
            style={{
                width: 280 * scale,
                height: 560 * scale,
                borderRadius: 40 * scale,
                background: "#1a1a1a",
                border: `4px solid #333`,
                padding: 12 * scale,
                boxShadow: `0 20px 60px ${primaryColor}40, 0 0 100px ${primaryColor}20`,
                transform: `scale(${scaleAnim}) translateY(${floatOffset}px)`,
                overflow: "hidden",
            }}
        >
            {/* Notch */}
            <div
                style={{
                    width: 60 * scale,
                    height: 6 * scale,
                    background: "#333",
                    borderRadius: 3 * scale,
                    margin: `0 auto ${12 * scale}px`,
                }}
            />

            {/* Screen */}
            <div
                style={{
                    background: "#0d0d0d",
                    borderRadius: 28 * scale,
                    height: `calc(100% - ${18 * scale}px)`,
                    padding: 16 * scale,
                    overflow: "hidden",
                }}
            >
                {screenshotUrl ? (
                    <Img
                        src={screenshotUrl}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            borderRadius: 20 * scale,
                        }}
                    />
                ) : showFakeUI ? (
                    <FakeAppUI primaryColor={primaryColor} scale={scale} />
                ) : null}
            </div>
        </div>
    );
};

/**
 * FakeAppUI - Placeholder app interface
 * Used when no screenshot is available
 */
const FakeAppUI: React.FC<{ primaryColor: string; scale: number }> = ({
    primaryColor,
    scale,
}) => {
    const frame = useCurrentFrame();
    const shimmer = (frame % 60) / 60;

    return (
        <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 12 * scale }}>
            {/* Profile circle */}
            <div
                style={{
                    width: 50 * scale,
                    height: 50 * scale,
                    borderRadius: "50%",
                    background: `linear-gradient(135deg, ${primaryColor}, ${primaryColor}80)`,
                    margin: `${20 * scale}px auto`,
                    boxShadow: `0 4px 20px ${primaryColor}50`,
                }}
            />

            {/* Text bars */}
            {[80, 60, 70, 50].map((width, i) => (
                <div
                    key={i}
                    style={{
                        width: `${width}%`,
                        height: 12 * scale,
                        background: `linear-gradient(90deg, #333 ${shimmer * 100 - 20}%, #444 ${shimmer * 100}%, #333 ${shimmer * 100 + 20}%)`,
                        borderRadius: 4 * scale,
                        margin: "0 auto",
                        opacity: 0.8 - i * 0.15,
                    }}
                />
            ))}

            {/* Action button */}
            <div
                style={{
                    width: "70%",
                    height: 40 * scale,
                    background: primaryColor,
                    borderRadius: 20 * scale,
                    margin: "auto auto 20px",
                    boxShadow: `0 4px 20px ${primaryColor}40`,
                }}
            />
        </div>
    );
};

/**
 * BrowserMockup - Desktop browser window frame
 * Use for: SaaS dashboards, web features, desktop-focused messaging
 */
export const BrowserMockup: React.FC<{
    primaryColor?: string;
    screenshotUrl?: string;
    showFakeUI?: boolean;
    width?: number;
    height?: number;
    animationDelay?: number;
}> = ({
    primaryColor = "#F56B3D",
    screenshotUrl,
    showFakeUI = true,
    width = 800,
    height = 500,
    animationDelay = 0,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const scaleAnim = spring({
        frame: Math.max(0, frame - animationDelay),
        fps,
        config: { stiffness: 80, damping: 14 },
    });

    return (
        <div
            style={{
                width,
                height,
                borderRadius: 12,
                background: "#1a1a1a",
                border: "1px solid #333",
                overflow: "hidden",
                boxShadow: `0 25px 80px ${primaryColor}30, 0 0 120px ${primaryColor}15`,
                transform: `scale(${scaleAnim})`,
            }}
        >
            {/* Browser chrome */}
            <div
                style={{
                    height: 36,
                    background: "#0d0d0d",
                    display: "flex",
                    alignItems: "center",
                    padding: "0 12px",
                    gap: 8,
                    borderBottom: "1px solid #222",
                }}
            >
                {/* Traffic lights */}
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ffbd2e" }} />
                <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28ca41" }} />

                {/* URL bar */}
                <div
                    style={{
                        flex: 1,
                        marginLeft: 20,
                        height: 22,
                        background: "#1a1a1a",
                        borderRadius: 4,
                        display: "flex",
                        alignItems: "center",
                        padding: "0 12px",
                    }}
                >
                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#28ca41", marginRight: 8 }} />
                    <div style={{ width: 120, height: 6, background: "#333", borderRadius: 3 }} />
                </div>
            </div>

            {/* Browser content */}
            <div style={{ padding: 0, background: "#0d0d0d", height: "calc(100% - 36px)" }}>
                {screenshotUrl ? (
                    <Img
                        src={screenshotUrl}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                        }}
                    />
                ) : showFakeUI ? (
                    <FakeDashboardUI primaryColor={primaryColor} />
                ) : null}
            </div>
        </div>
    );
};

/**
 * FakeDashboardUI - Placeholder dashboard interface
 */
const FakeDashboardUI: React.FC<{ primaryColor: string }> = ({ primaryColor }) => {
    const frame = useCurrentFrame();

    return (
        <div style={{ display: "flex", height: "100%", padding: 16, gap: 16 }}>
            {/* Sidebar */}
            <div
                style={{
                    width: 180,
                    background: "#1a1a1a",
                    borderRadius: 8,
                    padding: 16,
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                }}
            >
                <div
                    style={{
                        width: "80%",
                        height: 12,
                        background: primaryColor,
                        borderRadius: 4,
                    }}
                />
                {[60, 70, 50, 65].map((width, i) => (
                    <div
                        key={i}
                        style={{
                            width: `${width}%`,
                            height: 8,
                            background: "#333",
                            borderRadius: 4,
                            opacity: 0.7 - i * 0.1,
                        }}
                    />
                ))}
            </div>

            {/* Main content */}
            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 16 }}>
                {/* Hero card */}
                <div
                    style={{
                        height: 150,
                        background: `linear-gradient(135deg, ${primaryColor}40, #1a1a1a)`,
                        borderRadius: 8,
                        padding: 20,
                    }}
                >
                    <div style={{ width: 200, height: 16, background: "#fff", borderRadius: 4, opacity: 0.9 }} />
                    <div style={{ width: 140, height: 10, background: "#fff", borderRadius: 4, opacity: 0.5, marginTop: 12 }} />
                </div>

                {/* Stats row */}
                <div style={{ display: "flex", gap: 12 }}>
                    {[1, 2, 3].map((_, i) => (
                        <div
                            key={i}
                            style={{
                                flex: 1,
                                height: 80,
                                background: "#1a1a1a",
                                borderRadius: 8,
                                padding: 16,
                                border: i === 0 ? `1px solid ${primaryColor}40` : "1px solid #222",
                            }}
                        >
                            <div style={{ width: 60, height: 20, background: i === 0 ? primaryColor : "#333", borderRadius: 4 }} />
                            <div style={{ width: 40, height: 8, background: "#444", borderRadius: 4, marginTop: 12 }} />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

/**
 * IconGrid - Grid of icons for benefits/features
 * Use for: Listing benefits, feature overviews, capability showcases
 */
export const IconGrid: React.FC<{
    icons?: string[];
    primaryColor?: string;
    columns?: number;
    iconSize?: number;
    animationDelay?: number;
}> = ({
    icons = ["⚡", "🚀", "💰", "🎯", "✨", "📊"],
    primaryColor = "#F56B3D",
    columns = 3,
    iconSize = 80,
    animationDelay = 0,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: `repeat(${columns}, 1fr)`,
                gap: 20,
            }}
        >
            {icons.map((icon, i) => {
                const delay = animationDelay + i * 5;
                const scale = spring({
                    frame: Math.max(0, frame - delay),
                    fps,
                    config: { stiffness: 200, damping: 12 },
                });

                const float = Math.sin((frame + i * 10) * 0.05) * 3;

                return (
                    <div
                        key={i}
                        style={{
                            width: iconSize,
                            height: iconSize,
                            borderRadius: 16,
                            background: `${primaryColor}15`,
                            border: `1px solid ${primaryColor}30`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: iconSize * 0.45,
                            transform: `scale(${scale}) translateY(${float}px)`,
                            boxShadow: `0 8px 30px ${primaryColor}20`,
                        }}
                    >
                        {icon}
                    </div>
                );
            })}
        </div>
    );
};

/**
 * MetricCard - Animated stat/metric display
 * Use for: Social proof, statistics, achievements
 */
export const MetricCard: React.FC<{
    value: string;
    label: string;
    primaryColor?: string;
    animationDelay?: number;
}> = ({
    value,
    label,
    primaryColor = "#F56B3D",
    animationDelay = 0,
}) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const scale = spring({
        frame: Math.max(0, frame - animationDelay),
        fps,
        config: { stiffness: 120, damping: 14 },
    });

    const glow = 0.5 + Math.sin(frame * 0.06) * 0.3;

    return (
        <div
            style={{
                padding: "30px 50px",
                background: `${primaryColor}10`,
                borderRadius: 20,
                border: `1px solid ${primaryColor}30`,
                boxShadow: `0 0 ${40 * glow}px ${primaryColor}20`,
                transform: `scale(${scale})`,
                textAlign: "center",
            }}
        >
            <div
                style={{
                    fontSize: 64,
                    fontWeight: 900,
                    color: primaryColor,
                    fontFamily: "Outfit, sans-serif",
                    lineHeight: 1,
                }}
            >
                {value}
            </div>
            <div
                style={{
                    fontSize: 20,
                    color: "rgba(255,255,255,0.6)",
                    fontFamily: "Outfit, sans-serif",
                    marginTop: 8,
                    textTransform: "uppercase",
                    letterSpacing: 2,
                }}
            >
                {label}
            </div>
        </div>
    );
};

/**
 * FloatingCards - Multiple cards floating with parallax
 * Use for: Features overview, multiple benefits, visual interest
 */
export const FloatingCards: React.FC<{
    items: string[];
    primaryColor?: string;
}> = ({
    items,
    primaryColor = "#F56B3D",
}) => {
    const frame = useCurrentFrame();

    return (
        <div style={{ position: "relative", width: 500, height: 400 }}>
            {items.slice(0, 4).map((item, i) => {
                const baseX = [0, 250, 50, 200][i] || 0;
                const baseY = [0, 50, 150, 200][i] || 0;
                const floatX = Math.sin((frame + i * 30) * 0.03) * 15;
                const floatY = Math.cos((frame + i * 20) * 0.04) * 10;
                const rotation = Math.sin((frame + i * 25) * 0.02) * 3;

                return (
                    <div
                        key={i}
                        style={{
                            position: "absolute",
                            left: baseX + floatX,
                            top: baseY + floatY,
                            padding: "20px 30px",
                            background: i === 0 ? primaryColor : "rgba(255,255,255,0.05)",
                            borderRadius: 12,
                            border: `1px solid ${i === 0 ? primaryColor : "rgba(255,255,255,0.1)"}`,
                            color: i === 0 ? "#000" : "#fff",
                            fontFamily: "Outfit, sans-serif",
                            fontSize: 18,
                            fontWeight: 600,
                            transform: `rotate(${rotation}deg)`,
                            boxShadow: i === 0 ? `0 10px 40px ${primaryColor}40` : "0 10px 30px rgba(0,0,0,0.3)",
                            zIndex: 4 - i,
                        }}
                    >
                        {item}
                    </div>
                );
            })}
        </div>
    );
};
