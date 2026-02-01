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

    const sidebarX = interpolate(sidebarProgress, [0, 1], [800, 0]);
    const backgroundBlur = interpolate(sidebarProgress, [0, 1], [0, 15]);
    const backgroundOpacity = interpolate(sidebarProgress, [0, 1], [1, 0.4]);

    const renderSpecSection = (title: string, content: string, delay: number) => {
        const progress = spring({ frame: frame - delay, fps });
        const opacity = interpolate(frame, [delay, delay + 15], [0, 1]);
        const y = interpolate(progress, [0, 1], [20, 0]);

        return (
            <div style={{ marginBottom: 48, opacity, transform: `translateY(${y}px)` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 20 }}>
                    <div style={{ fontSize: 11, color: "rgba(255, 255, 255, 0.2)", fontWeight: 900, letterSpacing: 2 }}>{title}</div>
                    <div style={{ flex: 1, height: 1, backgroundColor: "rgba(255, 255, 255, 0.05)" }} />
                </div>
                <div style={{
                    backgroundColor: "rgba(255, 255, 255, 0.03)",
                    padding: 30,
                    borderRadius: 24,
                    border: "1px solid rgba(255, 255, 255, 0.05)",
                    fontSize: 15,
                    color: "rgba(255, 255, 255, 0.5)",
                    lineHeight: 1.7,
                    fontWeight: 500
                }}>
                    {content}
                </div>
            </div>
        );
    };

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            {/* Background (Scene 3) */}
            <AbsoluteFill style={{ filter: `blur(${backgroundBlur}px)`, opacity: backgroundOpacity }}>
                <Scene3_ValidationResults />
            </AbsoluteFill>

            {/* Sidebar - matches Image 3/4 precisely */}
            <div style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                right: 0,
                width: 750,
                backgroundColor: "#0d0d0d",
                borderLeft: "1px solid rgba(255, 255, 255, 0.1)",
                padding: "60px",
                transform: `translateX(${sidebarX}px)`,
                boxShadow: "-40px 0 100px rgba(0,0,0,0.8)",
                overflow: "hidden"
            }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 48 }}>
                    <div style={{ backgroundColor: "#FF5E3A", padding: "6px 16px", borderRadius: 24, fontSize: 12, fontWeight: 900, color: "white", letterSpacing: 1 }}>TECHNICAL SPEC</div>
                    <div style={{ color: "rgba(255, 255, 255, 0.2)", fontSize: 32, fontWeight: 300 }}>✕</div>
                </div>

                <h2 style={{ fontSize: 56, fontWeight: 900, margin: "0 0 48px 0", letterSpacing: "-0.04em" }}>TicketLite</h2>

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
                    "Backend: Node.js 20 with NestJS for modularity, hosted on AWS Fargate. Dashboard: Next.js 14 with TailwindCSS and Shadcn UI. Mobile: React Native with Expo.",
                    60
                )}
            </div>
        </AbsoluteFill>
    );
};
