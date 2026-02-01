import React from "react";
import {
    AbsoluteFill,
    interpolate,
    spring,
    useCurrentFrame,
    useVideoConfig,
} from "remotion";

export const Scene2_Hero: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    // Entrance animation
    const entrance = spring({
        frame,
        fps,
        config: { damping: 20 },
    });

    const contentOpacity = interpolate(frame, [0, 15], [0, 1]);
    const contentScale = interpolate(entrance, [0, 1], [0.98, 1]);

    // Typing animation
    const searchText = "best helpdesk software for startups";
    const charsShown = Math.floor(interpolate(frame, [20, 50], [0, searchText.length], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    }));
    const currentSearchText = searchText.slice(0, charsShown);

    // Dropdown interaction (matches your image 1)
    const showDropdown = frame > 60;
    const dropdownProgress = spring({ frame: frame - 60, fps });
    const dropdownOpacity = interpolate(frame, [60, 70], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const dropdownY = interpolate(dropdownProgress, [0, 1], [10, 0]);

    // Search button click
    const searchClick = spring({ frame: frame - 100, fps });
    const searchButtonScale = interpolate(searchClick, [0, 0.5, 1], [1, 1.05, 1]);
    const orangeGlow = interpolate(searchClick, [0, 1], [0, 25]);

    // Final Zoom-in for transition
    const zoomIn = spring({
        frame: frame - 110,
        fps,
        config: { stiffness: 40, damping: 20 }
    });
    const finalScale = interpolate(zoomIn, [0, 1], [1, 3]);
    const finalOpacity = interpolate(frame, [130, 140], [1, 0]);

    return (
        <AbsoluteFill
            style={{
                backgroundColor: "#000000",
                fontFamily: "Inter, system-ui, sans-serif",
                color: "white",
                overflow: "hidden",
                transform: `scale(${finalScale})`,
                opacity: finalOpacity,
            }}
        >
            {/* Grid Pattern */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: `linear-gradient(to right, #111111 1px, transparent 1px), linear-gradient(to bottom, #111111 1px, transparent 1px)`,
                    backgroundSize: "80px 80px",
                    opacity: 0.4,
                }}
            />

            {/* Navbar Recreation (Simplified) */}
            <div style={{
                position: "absolute",
                top: 40,
                left: "50%",
                transform: "translateX(-50%)",
                width: 1000,
                height: 60,
                backgroundColor: "rgba(15, 15, 17, 0.8)",
                borderRadius: 40,
                border: "1px solid rgba(255, 255, 255, 0.1)",
                display: "flex",
                alignItems: "center",
                padding: "0 30px",
                justifyContent: "space-between",
                opacity: contentOpacity
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 30, height: 30, backgroundColor: "#FF5E3A", borderRadius: 8 }} />
                    <span style={{ fontWeight: 800, fontSize: 18 }}>Validate SaaS</span>
                </div>
                <div style={{
                    backgroundColor: "#FF5E3A",
                    padding: "8px 20px",
                    borderRadius: 20,
                    fontSize: 14,
                    fontWeight: 700
                }}>Start Free</div>
            </div>

            <div style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginTop: 240,
                opacity: contentOpacity,
                transform: `scale(${contentScale})`,
                width: "100%",
            }}>
                {/* Rating Badge */}
                <div style={{
                    padding: "6px 16px",
                    backgroundColor: "rgba(255, 255, 255, 0.03)",
                    borderRadius: 20,
                    fontSize: 14,
                    marginBottom: 30,
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    color: "#ffd700"
                }}>
                    ★★★★★ <span style={{ color: "rgba(255, 255, 255, 0.4)", fontWeight: 700 }}>MILLIONS OF SIGNALS ANALYZED</span>
                </div>

                <h1 style={{
                    fontSize: 120,
                    fontWeight: 900,
                    textAlign: "center",
                    maxWidth: 1400,
                    margin: "0 0 20px 0",
                    lineHeight: 0.9,
                    letterSpacing: "-0.06em"
                }}>
                    The Ultimate Tool for <br />
                    <span style={{ color: "#FF5E3A" }}>Builders</span>
                </h1>

                <p style={{
                    fontSize: 32,
                    color: "rgba(255, 255, 255, 0.4)",
                    textAlign: "center",
                    maxWidth: 900,
                    marginBottom: 80,
                    lineHeight: 1.4
                }}>
                    Build products that people <i style={{ color: "white" }}>actually want to pay for.</i> <br />
                    We analyze millions of <b style={{ color: "#FF5E3A" }}>Reddit</b> threads in real-time.
                </p>

                {/* Search Bar Container - matches your code exactly */}
                <div style={{
                    width: 1000,
                    height: 90,
                    backgroundColor: "black",
                    borderRadius: 24,
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    display: "flex",
                    alignItems: "center",
                    padding: "6px",
                    position: "relative",
                    boxShadow: `0 0 ${orangeGlow}px rgba(255, 94, 58, 0.15)`
                }}>
                    <div style={{ padding: "0 20px", color: "rgba(255, 255, 255, 0.2)" }}>🔍</div>
                    <div style={{
                        fontSize: 28,
                        color: charsShown === searchText.length ? "white" : "rgba(255, 255, 255, 0.2)",
                        flex: 1,
                        fontWeight: 500
                    }}>
                        {currentSearchText}
                        {frame % 20 < 10 && <span style={{ opacity: 0.5 }}>|</span>}
                    </div>

                    <div style={{ display: "flex", gap: 8, height: "100%" }}>
                        {/* Mode Button */}
                        <div style={{
                            width: 60,
                            height: "100%",
                            borderRadius: 16,
                            backgroundColor: "rgba(59, 130, 246, 0.1)",
                            border: "1px solid rgba(59, 130, 246, 0.3)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#3b82f6",
                            fontSize: 24
                        }}>
                            ⚡
                        </div>

                        {/* Search Button */}
                        <div style={{
                            backgroundColor: "#FF5E3A",
                            padding: "0 40px",
                            borderRadius: 16,
                            height: "100%",
                            display: "flex",
                            alignItems: "center",
                            fontSize: 24,
                            fontWeight: 800,
                            transform: `scale(${searchButtonScale}) shadow-[0_0_20px_rgba(255,94,58,0.3)]`
                        }}>
                            Search →
                        </div>
                    </div>

                    {/* Mode Dropdown (Image 1 reference) */}
                    {showDropdown && (
                        <div style={{
                            position: "absolute",
                            top: 105,
                            right: 130,
                            width: 320,
                            backgroundColor: "#0f0f11",
                            border: "1px solid rgba(255, 255, 255, 0.1)",
                            borderRadius: 24,
                            padding: 16,
                            opacity: dropdownOpacity,
                            transform: `translateY(${dropdownY}px) scale(${interpolate(dropdownProgress, [0, 1], [0.95, 1])})`,
                            zIndex: 100,
                            boxShadow: "0 20px 50px rgba(0,0,0,0.5)"
                        }}>
                            <div style={{ fontSize: 10, fontWeight: 900, color: "rgba(255,255,255,0.2)", letterSpacing: 2, textAlign: "center", marginBottom: 16 }}>SELECT MODE</div>

                            <div style={{
                                backgroundColor: "rgba(255,255,255,0.05)",
                                border: "1px solid rgba(255,255,255,0.1)",
                                borderRadius: 16,
                                padding: 16,
                                display: "flex",
                                alignItems: "center",
                                gap: 16,
                                marginBottom: 10
                            }}>
                                <div style={{ fontSize: 24, color: "#3b82f6", backgroundColor: "rgba(59,130,246,0.1)", padding: 10, borderRadius: 12 }}>⚡</div>
                                <div>
                                    <div style={{ fontWeight: 800, fontSize: 16 }}>Quick Search</div>
                                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>Surface pain from titles...</div>
                                </div>
                                <div style={{ marginLeft: "auto", color: "#3b82f6" }}>✓</div>
                            </div>

                            <div style={{
                                padding: 16,
                                display: "flex",
                                alignItems: "center",
                                gap: 16,
                                opacity: 0.4
                            }}>
                                <div style={{ fontSize: 24, color: "#FF5E3A", backgroundColor: "rgba(255,94,58,0.1)", padding: 10, borderRadius: 12 }}>🔭</div>
                                <div>
                                    <div style={{ fontWeight: 800, fontSize: 16 }}>Deep Research</div>
                                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>Scan comments for depth...</div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

        </AbsoluteFill>
    );
};
