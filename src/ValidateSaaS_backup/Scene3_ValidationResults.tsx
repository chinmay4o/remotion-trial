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
                backgroundColor: "#0D0D0D",
                padding: 24,
                borderRadius: 16,
                border: "1px solid #333",
                marginBottom: 20,
                opacity,
                transform: `translateY(${y}px)`
            }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
                    <h3 style={{ fontSize: 24, fontWeight: 700, margin: 0, maxWidth: "80%" }}>{title}</h3>
                    <div style={{
                        backgroundColor: "rgba(255, 112, 67, 0.1)",
                        color: "#FF7043",
                        padding: "4px 12px",
                        borderRadius: 20,
                        fontSize: 12,
                        fontWeight: 700,
                        height: "fit-content"
                    }}>1 MENTIONS</div>
                </div>
                <div style={{
                    backgroundColor: "#111",
                    padding: 16,
                    borderRadius: 8,
                    border: "1px solid #222",
                    fontSize: 14,
                    color: "#888",
                    fontStyle: "italic"
                }}>
                    "{content}"
                </div>
            </div>
        );
    };

    const renderBlueprint = (name: string, description: string, strategy: string, price: string, delay: number) => {
        const progress = spring({ frame: frame - delay, fps });
        const opacity = interpolate(frame, [delay, delay + 15], [0, 1]);
        const y = interpolate(progress, [0, 1], [30, 0]);

        return (
            <div style={{
                backgroundColor: "#0D0D0D",
                padding: 24,
                borderRadius: 16,
                border: "1px solid #333",
                marginBottom: 20,
                opacity,
                transform: `translateY(${y}px)`,
                position: "relative",
                overflow: "hidden"
            }}>
                <div style={{ fontSize: 10, color: "#FF7043", fontWeight: 700, letterSpacing: 1, marginBottom: 8 }}>ULTRA-AFFORDABLE STARTER HELPDESK</div>
                <h3 style={{ fontSize: 32, fontWeight: 800, margin: "0 0 12px 0" }}>{name}</h3>
                <p style={{ fontSize: 16, color: "#888", marginBottom: 20, lineHeight: 1.5 }}>"{description}"</p>
                <div style={{ marginBottom: 24 }}>
                    <p style={{ fontSize: 12, color: "#555", fontWeight: 700, margin: "0 0 4px 0" }}>STRATEGY</p>
                    <p style={{ fontSize: 16, color: "#4ADE80", fontWeight: 700, margin: 0 }}>{strategy}</p>
                </div>
                <div style={{
                    backgroundColor: "#FF7043",
                    padding: "16px 0",
                    borderRadius: 12,
                    textAlign: "center",
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: 1
                }}>
                    BLUEPRINT
                </div>
            </div>
        );
    };

    return (
        <AbsoluteFill style={{
            backgroundColor: "#0A0A0A",
            fontFamily: "Inter, system-ui, sans-serif",
            color: "white",
            padding: "60px 100px"
        }}>
            {/* Nav */}
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 60, opacity: headerOpacity }}>
                <div style={{ color: "#888", fontSize: 14 }}>← BACK</div>
                <div style={{ display: "flex", gap: 20 }}>
                    <div style={{ backgroundColor: "#111", padding: "8px 16px", borderRadius: 8, fontSize: 12, border: "1px solid #333" }}>GUEST MODE</div>
                    <div style={{ backgroundColor: "rgba(255,112,67,0.1)", color: "#FF7043", padding: "8px 16px", borderRadius: 8, fontSize: 12, border: "1px solid rgba(255,112,67,0.3)" }}>SAVE TO HISTORY →</div>
                </div>
            </div>

            <div style={{ opacity: headerOpacity, transform: `translateY(${headerY}px)` }}>
                <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                    <div style={{ backgroundColor: "#FF4500", padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>60 Posts Analyzed</div>
                    <div style={{ backgroundColor: "#15803D", padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>Instant Cache</div>
                </div>
                <h1 style={{ fontSize: 60, fontWeight: 800, margin: "0 0 12px 0" }}>
                    Validation for <span style={{ color: "#FF7043" }}>"best helpdesk software for startups"</span>
                </h1>
                <p style={{ fontSize: 20, color: "#888", marginBottom: 60 }}>AI extracted 5 core themes from current market signals.</p>
            </div>

            <div style={{ display: "flex", gap: 60 }}>
                {/* Signals Column */}
                <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 30, opacity: headerOpacity }}>
                        <div style={{ fontSize: 24, color: "#FF7043" }}>💬</div>
                        <h2 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>Market Demand Signals</h2>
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
                    <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 30, opacity: headerOpacity }}>
                        <div style={{ fontSize: 24, color: "#FF7043" }}>📈</div>
                        <h2 style={{ fontSize: 24, fontWeight: 700, margin: 0 }}>Startup Blueprints</h2>
                    </div>
                    {renderBlueprint(
                        "TicketLite",
                        "A $10-per-month flat-rate helpdesk that gets startups up and running in minutes with email, mobile, and zero-code setup.",
                        "$10 per user per month, max $100/mo for 10 users",
                        "",
                        60
                    )}
                </div>
            </div>
        </AbsoluteFill>
    );
};
