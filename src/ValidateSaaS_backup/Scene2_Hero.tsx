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

    // Entrance animation for the container
    const entrance = spring({
        frame,
        fps,
        config: { damping: 20 },
    });

    const contentOpacity = interpolate(frame, [0, 15], [0, 1]);
    const contentScale = interpolate(entrance, [0, 1], [0.95, 1]);

    // Typing animation
    const searchText = "best helpdesk software for startups";
    const charsShown = Math.floor(interpolate(frame, [20, 50], [0, searchText.length], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    }));
    const currentSearchText = searchText.slice(0, charsShown);

    // Dropdown interaction
    const dropdownOpacity = interpolate(frame, [60, 70], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const dropdownScale = interpolate(spring({ frame: frame - 60, fps }), [0, 1], [0.9, 1]);

    // Search button effect
    const searchButtonProgress = spring({
        frame: frame - 100,
        fps,
    });
    const searchButtonScale = interpolate(searchButtonProgress, [0, 0.5, 1], [1, 1.1, 1]);
    const searchButtonGlow = interpolate(searchButtonProgress, [0, 1], [0, 20]);

    // Final Zoom-in effect
    const zoomIn = spring({
        frame: frame - 110,
        fps,
        config: { stiffness: 40, damping: 20 }
    });
    const finalScale = interpolate(zoomIn, [0, 1], [1, 2.5]);
    const finalOpacity = interpolate(frame, [130, 140], [1, 0]);

    return (
        <AbsoluteFill
            style={{
                backgroundColor: "#0A0A0A",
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
                    backgroundImage: `linear-gradient(to right, #1a1a1a 1px, transparent 1px), linear-gradient(to bottom, #1a1a1a 1px, transparent 1px)`,
                    backgroundSize: "80px 80px",
                    opacity: 0.3,
                }}
            />

            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    marginTop: 150,
                    opacity: contentOpacity,
                    transform: `scale(${contentScale})`,
                    width: "100%",
                }}
            >
                {/* Rating Badge */}
                <div style={{
                    padding: "8px 16px",
                    backgroundColor: "#1A1A1A",
                    borderRadius: 30,
                    fontSize: 20,
                    marginBottom: 40,
                    border: "1px solid #333",
                    display: "flex",
                    alignItems: "center",
                    gap: 10
                }}>
                    <span style={{ color: "#FFD700" }}>★★★★★</span>
                    <span style={{ color: "#888" }}>Millions of signals analyzed</span>
                </div>

                <h1 style={{
                    fontSize: 110,
                    fontWeight: 800,
                    textAlign: "center",
                    maxWidth: 1200,
                    margin: "0 0 20px 0",
                    lineHeight: 1,
                    letterSpacing: "-0.04em"
                }}>
                    The Ultimate Tool for <br />
                    <span style={{ color: "#FF7043" }}>Builders</span>
                </h1>

                <p style={{
                    fontSize: 28,
                    color: "#888",
                    textAlign: "center",
                    maxWidth: 800,
                    marginBottom: 60,
                    lineHeight: 1.5
                }}>
                    Build products that people <i>actually want to pay for</i>.<br />
                    We analyze millions of <b>Reddit</b> threads in real-time.
                </p>

                {/* Search Bar Container */}
                <div style={{
                    width: 900,
                    height: 100,
                    backgroundColor: "#0D0D0D",
                    borderRadius: 16,
                    border: "1px solid #333",
                    display: "flex",
                    alignItems: "center",
                    padding: "0 20px",
                    gap: 20,
                    position: "relative",
                    boxShadow: `0 0 ${searchButtonGlow}px rgba(255, 112, 67, ${searchButtonProgress * 0.3})`
                }}>
                    <div style={{ color: "#555", fontSize: 32 }}>🔍</div>
                    <div style={{
                        fontSize: 28,
                        color: charsShown === searchText.length ? "white" : "#555",
                        flex: 1
                    }}>
                        {currentSearchText}
                        {frame % 20 < 10 && <span style={{ opacity: 0.5 }}>|</span>}
                    </div>

                    {/* Lightning Mode Toggle */}
                    <div style={{
                        width: 50,
                        height: 50,
                        borderRadius: 8,
                        backgroundColor: "#111",
                        border: "1px solid #333",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#3B82F6"
                    }}>
                        ⚡
                    </div>

                    <div style={{
                        backgroundColor: "#FF7043",
                        padding: "16px 40px",
                        borderRadius: 12,
                        fontSize: 24,
                        fontWeight: 700,
                        transform: `scale(${searchButtonScale})`,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: 10
                    }}>
                        Search →
                    </div>

                    {/* Mode Dropdown Menu */}
                    <div style={{
                        position: "absolute",
                        top: 110,
                        right: 170,
                        width: 250,
                        backgroundColor: "#0D0D0D",
                        border: "1px solid #333",
                        borderRadius: 12,
                        padding: 12,
                        opacity: dropdownOpacity,
                        transform: `translateY(${interpolate(dropdownOpacity, [0, 1], [-10, 0])}px) scale(${dropdownScale})`,
                        zIndex: 10,
                        boxShadow: "0 10px 30px rgba(0,0,0,0.5)"
                    }}>
                        <p style={{ fontSize: 12, color: "#555", fontWeight: 700, textAlign: "center", marginBottom: 12, letterSpacing: 1 }}>SELECT MODE</p>

                        <div style={{
                            padding: 12,
                            backgroundColor: "#111",
                            borderRadius: 8,
                            border: "1px solid #333",
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            marginBottom: 8
                        }}>
                            <div style={{ color: "#3B82F6", fontSize: 20 }}>⚡</div>
                            <div>
                                <p style={{ fontSize: 14, fontWeight: 700, margin: 0 }}>Quick Search</p>
                                <p style={{ fontSize: 10, color: "#555", margin: 0 }}>Signal from titles only</p>
                            </div>
                            <div style={{ color: "#3B82F6", marginLeft: "auto" }}>✓</div>
                        </div>

                        <div style={{
                            padding: 12,
                            borderRadius: 8,
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            opacity: 0.6
                        }}>
                            <div style={{ color: "#F59E0B", fontSize: 20 }}>🔭</div>
                            <div>
                                <p style={{ fontSize: 14, fontWeight: 700, margin: 0 }}>Deep Research</p>
                                <p style={{ fontSize: 10, color: "#555", margin: 0 }}>Scan comments for depth</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </AbsoluteFill>
    );
};
