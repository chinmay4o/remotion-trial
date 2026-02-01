import React from "react";
import {
    AbsoluteFill,
    interpolate,
    spring,
    useCurrentFrame,
    useVideoConfig,
} from "remotion";
import { Scene3_ValidationResults } from "./Scene3_ValidationResults";

export const Scene4_TechnicalSpec: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const sidebarProgress = spring({
        frame,
        fps,
        config: { damping: 20 },
    });

    const sidebarX = interpolate(sidebarProgress, [0, 1], [600, 0]);
    const backgroundBlur = interpolate(sidebarProgress, [0, 1], [0, 8]);
    const backgroundOpacity = interpolate(sidebarProgress, [0, 1], [1, 0.4]);

    const renderSpecSection = (title: string, content: string, delay: number) => {
        const progress = spring({ frame: frame - delay, fps });
        const opacity = interpolate(frame, [delay, delay + 15], [0, 1]);
        const y = interpolate(progress, [0, 1], [20, 0]);

        return (
            <div style={{ marginBottom: 40, opacity, transform: `translateY(${y}px)` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                    <div style={{ fontSize: 10, color: "#555", fontWeight: 700, letterSpacing: 1 }}>{title}</div>
                    <div style={{ flex: 1, height: 1, backgroundColor: "#222" }} />
                </div>
                <div style={{
                    backgroundColor: "#111",
                    padding: 24,
                    borderRadius: 16,
                    border: "1px solid #222",
                    fontSize: 14,
                    color: "#A1A1AA",
                    lineHeight: 1.6
                }}>
                    {content}
                </div>
            </div>
        );
    };

    return (
        <AbsoluteFill style={{ backgroundColor: "#0A0A0A" }}>
            {/* Background (Scene 3) */}
            <AbsoluteFill style={{ filter: `blur(${backgroundBlur}px)`, opacity: backgroundOpacity }}>
                <Scene3_ValidationResults />
            </AbsoluteFill>

            {/* Sidebar */}
            <div style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                right: 0,
                width: 600,
                backgroundColor: "#0D0D0D",
                borderLeft: "1px solid #333",
                padding: "40px",
                transform: `translateX(${sidebarX}px)`,
                boxShadow: "-20px 0 50px rgba(0,0,0,0.5)",
                overflow: "hidden"
            }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
                    <div style={{ backgroundColor: "#FF7043", padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 700 }}>TECHNICAL SPEC</div>
                    <div style={{ color: "#555", fontSize: 24 }}>✕</div>
                </div>

                <h2 style={{ fontSize: 40, fontWeight: 800, margin: "0 0 40px 0" }}>TicketLite</h2>

                {renderSpecSection(
                    "DEEP PROBLEM ANALYSIS",
                    "Start-ups spend $100-$200/mo on legacy helpdesks or cobble together Gmail + spreadsheets. Reddit threads (r/startups, r/entrepreneur) repeatedly lament hidden fees, steep per-seat pricing, and the time sink of onboarding. The core pain is a *speed-to-support* deficit: founders need tickets created from email instantly, a mobile-first view, and a zero-code workflow to triage without hiring a dedicated ops person.",
                    20
                )}

                {renderSpecSection(
                    "THE STRATEGIC EDGE",
                    "TicketLite wins on three axes: (1) flat-rate $10/mo for up to 10 users eliminates surprise costs; (2) one-click email-to-ticket + native mobile SDKs provide instant omnichannel capture; (3) a drag-and-drop workflow engine built on a rules-engine library (e.g., json-logic) lets non-technical founders create routing, SLA, and escalation templates in seconds.",
                    40
                )}

                {renderSpecSection(
                    "MVP ARCHITECTURE",
                    "Backend: Node.js 20 with NestJS for modularity, hosted on AWS Fargate. Dashboard: Next.js 14 with TailwindCSS and Shadcn UI for speed of development. Mobile: React Native with Expo to target iOS and Android simultaneously.",
                    60
                )}
            </div>
        </AbsoluteFill>
    );
};
