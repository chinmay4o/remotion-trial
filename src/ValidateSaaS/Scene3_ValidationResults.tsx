import React from "react";
import {
    AbsoluteFill,
    interpolate,
    spring,
    useCurrentFrame,
    useVideoConfig,
} from "remotion";

export const Scene3_ValidationResults: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const entrance = spring({
        frame,
        fps,
        config: { damping: 20 },
    });

    const headerOpacity = interpolate(frame, [0, 15], [0, 1]);
    const headerY = interpolate(entrance, [0, 1], [40, 0]);

    const renderSignal = (title: string, content: string, delay: number) => {
        const progress = spring({ frame: frame - delay, fps });
        const opacity = interpolate(frame, [delay, delay + 15], [0, 1]);
        const y = interpolate(progress, [0, 1], [30, 0]);

        return (
            <div style={{
                backgroundColor: "rgba(255, 255, 255, 0.02)",
                padding: 30,
                borderRadius: 24,
                border: "1px solid rgba(255, 255, 255, 0.1)",
                marginBottom: 24,
                opacity,
                transform: `translateY(${y}px)`
            }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 20 }}>
                    <h3 style={{ fontSize: 26, fontWeight: 800, margin: 0, maxWidth: "80%", lineHeight: 1.2 }}>{title}</h3>
                    <div style={{
                        backgroundColor: "rgba(255, 94, 58, 0.1)",
                        color: "#FF5E3A",
                        padding: "6px 14px",
                        borderRadius: 20,
                        fontSize: 12,
                        fontWeight: 900,
                        height: "fit-content",
                        letterSpacing: 1
                    }}>1 MENTIONS</div>
                </div>
                <div style={{
                    backgroundColor: "rgba(255, 255, 255, 0.03)",
                    padding: 20,
                    borderRadius: 16,
                    border: "1px solid rgba(255, 255, 255, 0.05)",
                    fontSize: 16,
                    color: "rgba(255, 255, 255, 0.4)",
                    fontStyle: "italic",
                    lineHeight: 1.5
                }}>
                    " {content} "
                </div>
            </div>
        );
    };

    const renderBlueprint = (name: string, description: string, strategy: string, delay: number) => {
        const progress = spring({ frame: frame - delay, fps });
        const opacity = interpolate(frame, [delay, delay + 15], [0, 1]);
        const y = interpolate(progress, [0, 1], [30, 0]);

        return (
            <div style={{
                backgroundColor: "#0f0f11",
                padding: 32,
                borderRadius: 24,
                border: "1px solid rgba(255, 94, 58, 0.2)",
                marginBottom: 24,
                opacity,
                transform: `translateY(${y}px)`,
                position: "relative",
                boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
            }}>
                <div style={{ fontSize: 11, color: "#FF5E3A", fontWeight: 900, letterSpacing: 2, marginBottom: 12 }}>ULTRA-AFFORDABLE STARTER HELPDESK</div>
                <h3 style={{ fontSize: 42, fontWeight: 900, margin: "0 0 16px 0", letterSpacing: "-0.04em" }}>{name}</h3>
                <p style={{ fontSize: 18, color: "rgba(255, 255, 255, 0.4)", marginBottom: 30, lineHeight: 1.6 }}>" {description} "</p>
                <div style={{ marginBottom: 32 }}>
                    <p style={{ fontSize: 12, color: "rgba(255, 255, 255, 0.2)", fontWeight: 900, margin: "0 0 6px 0", letterSpacing: 1 }}>STRATEGY</p>
                    <p style={{ fontSize: 18, color: "#4ade80", fontWeight: 800, margin: 0 }}>{strategy}</p>
                </div>
                <div style={{
                    backgroundColor: "#FF5E3A",
                    padding: "20px 0",
                    borderRadius: 16,
                    textAlign: "center",
                    fontSize: 16,
                    fontWeight: 900,
                    letterSpacing: 2,
                    boxShadow: "0 10px 20px rgba(255, 94, 58, 0.2)"
                }}>
                    BLUEPRINT
                </div>
            </div>
        );
    };

    return (
        <AbsoluteFill style={{
            backgroundColor: "#000000",
            fontFamily: "Inter, system-ui, sans-serif",
            color: "white",
            padding: "80px 120px"
        }}>
            {/* Grid Pattern */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: `linear-gradient(to right, #111111 1px, transparent 1px), linear-gradient(to bottom, #111111 1px, transparent 1px)`,
                    backgroundSize: "80px 80px",
                    opacity: 0.3,
                }}
            />

            {/* Nav */}
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 80, opacity: headerOpacity, position: "relative", zIndex: 10 }}>
                <div style={{ color: "rgba(255, 255, 255, 0.4)", fontSize: 16, fontWeight: 700 }}>← BACK</div>
                <div style={{ display: "flex", gap: 20 }}>
                    <div style={{ backgroundColor: "rgba(255, 255, 255, 0.05)", padding: "10px 24px", borderRadius: 12, fontSize: 13, border: "1px solid rgba(255, 255, 255, 0.1)", fontWeight: 700 }}>GUEST MODE</div>
                    <div style={{ backgroundColor: "rgba(255, 94, 58, 0.1)", color: "#FF5E3A", padding: "10px 24px", borderRadius: 12, fontSize: 13, border: "1px solid rgba(255, 94, 58, 0.3)", fontWeight: 800 }}>SAVE TO HISTORY →</div>
                </div>
            </div>

            <div style={{ opacity: headerOpacity, transform: `translateY(${headerY}px)`, position: "relative", zIndex: 10 }}>
                <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
                    <div style={{ backgroundColor: "#FF4500", padding: "6px 14px", borderRadius: 24, fontSize: 12, fontWeight: 900 }}>60 Posts Analyzed</div>
                    <div style={{ backgroundColor: "#15803D", padding: "6px 14px", borderRadius: 24, fontSize: 12, fontWeight: 900 }}>Instant Cache</div>
                </div>
                <h1 style={{ fontSize: 72, fontWeight: 900, margin: "0 0 16px 0", letterSpacing: "-0.04em" }}>
                    Validation for <span style={{ color: "#FF5E3A" }}>"best helpdesk software for startups"</span>
                </h1>
                <p style={{ fontSize: 24, color: "rgba(255, 255, 255, 0.4)", marginBottom: 80, fontWeight: 500 }}>AI extracted 5 core themes from current market signals.</p>
            </div>

            <div style={{ display: "flex", gap: 80, position: "relative", zIndex: 10 }}>
                {/* Signals Column */}
                <div style={{ flex: 1.2 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40, opacity: headerOpacity }}>
                        <div style={{ fontSize: 32, color: "#FF5E3A" }}>💬</div>
                        <h2 style={{ fontSize: 32, fontWeight: 900, margin: 0, letterSpacing: "-0.02em" }}>Market Demand Signals</h2>
                    </div>
                    {renderSignal(
                        "High subscription cost makes helpdesk software unaffordable for startups with <10 employees",
                        "looking for honest advice on the best customizable crm software for small teams ... affordable ...",
                        30
                    )}
                    {renderSignal(
                        "Steep learning curve and complex setup discourage adoption of helpdesk tools",
                        "simple setup, customizable, affordable, with email integration, mobile app, and no steep learning cu",
                        45
                    )}
                </div>

                {/* Blueprints Column */}
                <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 40, opacity: headerOpacity }}>
                        <div style={{ fontSize: 32, color: "#FF5E3A" }}>📈</div>
                        <h2 style={{ fontSize: 32, fontWeight: 900, margin: 0, letterSpacing: "-0.02em" }}>Startup Blueprints</h2>
                    </div>
                    {renderBlueprint(
                        "TicketLite",
                        "A $10-per-month flat-rate helpdesk that gets startups up and running in minutes with email, mobile, and zero-code setup.",
                        "$10 per user per month, max $100/mo for 10 users",
                        60
                    )}
                </div>
            </div>
        </AbsoluteFill>
    );
};
