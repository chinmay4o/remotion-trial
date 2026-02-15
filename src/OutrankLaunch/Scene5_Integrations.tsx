import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Link, CheckCircle, ArrowRight } from "lucide-react";

// Outrank.so Brand Colors
const BRAND = {
    primary: "#570df8",
    primaryLight: "#7c3aed",
    accent: "#a855f7",
    dark: "#3f3d56",
    light: "#f2f2f2",
    white: "#ffffff"
};

interface IntegrationCardProps {
    name: string;
    description: string;
    color: string;
    delay: number;
}

const IntegrationCard: React.FC<IntegrationCardProps> = ({ name, description, color, delay }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const entry = spring({
        frame: frame - delay,
        fps,
        config: { damping: 15 },
    });

    const checkEntry = spring({
        frame: frame - delay - 20,
        fps,
        config: { damping: 12 },
    });

    return (
        <div
            style={{
                opacity: entry,
                transform: `scale(${0.9 + entry * 0.1}) translateY(${(1 - entry) * 30}px)`,
                backgroundColor: BRAND.white,
                border: `1px solid ${BRAND.light}`,
                borderRadius: '2rem',
                padding: '3rem',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 8px 30px rgba(63, 61, 86, 0.08)'
            }}
        >
            {/* Glow effect */}
            <div style={{
                position: 'absolute',
                top: '-50%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '200px',
                height: '200px',
                background: `radial-gradient(circle, ${color}15, transparent 70%)`,
                opacity: entry
            }} />

            {/* Logo placeholder */}
            <div
                style={{
                    width: '100px',
                    height: '100px',
                    borderRadius: '1.5rem',
                    backgroundColor: BRAND.light,
                    border: `2px solid ${color}40`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: '2rem',
                    fontSize: '2.5rem',
                    fontWeight: 800,
                    color: color
                }}
            >
                {name.charAt(0)}
            </div>

            <h3 style={{
                fontSize: '2rem',
                fontWeight: 700,
                color: BRAND.dark,
                marginBottom: '1rem'
            }}>
                {name}
            </h3>

            <p style={{
                fontSize: '1.1rem',
                color: 'rgba(63, 61, 86, 0.6)',
                lineHeight: 1.5,
                marginBottom: '2rem'
            }}>
                {description}
            </p>

            {/* Connection status */}
            <div
                style={{
                    opacity: checkEntry,
                    transform: `scale(${checkEntry})`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 1.5rem',
                    backgroundColor: 'rgba(87, 13, 248, 0.1)',
                    border: `1px solid rgba(87, 13, 248, 0.3)`,
                    borderRadius: '9999px',
                    color: BRAND.primary
                }}
            >
                <CheckCircle size={18} />
                <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>One-Click Publish</span>
            </div>
        </div>
    );
};

export const Scene5_Integrations: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const opacity = interpolate(frame, [0, 25, 125, 150], [0, 1, 1, 0]);

    const headerSpring = spring({
        frame: frame - 5,
        fps,
        config: { damping: 15 },
    });

    const flowAnimation = interpolate(frame, [0, 150], [0, 1]);

    const integrations = [
        {
            name: "WordPress",
            description: "Publish directly to your WordPress site with full SEO metadata",
            color: "#21759b"
        },
        {
            name: "Webflow",
            description: "Seamlessly sync content to your Webflow CMS collections",
            color: "#4353ff"
        }
    ];

    return (
        <AbsoluteFill style={{
            opacity,
            backgroundColor: BRAND.light,
            padding: '5rem 6rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            {/* Header */}
            <div
                style={{
                    textAlign: 'center',
                    marginBottom: '4rem',
                    transform: `translateY(${(1 - headerSpring) * 40}px)`,
                    opacity: headerSpring
                }}
            >
                <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 1.5rem',
                    backgroundColor: 'rgba(87, 13, 248, 0.1)',
                    border: `1px solid rgba(87, 13, 248, 0.2)`,
                    borderRadius: '9999px',
                    marginBottom: '2rem'
                }}>
                    <Link size={18} style={{ color: BRAND.primary }} />
                    <span style={{ color: BRAND.primary, fontWeight: 600, fontSize: '1rem' }}>
                        Seamless Integrations
                    </span>
                </div>

                <h2 style={{
                    fontSize: '4rem',
                    fontWeight: 800,
                    color: BRAND.dark,
                    letterSpacing: '-0.02em',
                    marginBottom: '1.5rem'
                }}>
                    Publish Everywhere,{' '}
                    <span style={{
                        background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.accent})`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        Instantly
                    </span>
                </h2>

                <p style={{
                    fontSize: '1.5rem',
                    color: 'rgba(63, 61, 86, 0.6)',
                    maxWidth: '700px',
                    margin: '0 auto'
                }}>
                    Connect your favorite platforms and publish optimized content with a single click
                </p>
            </div>

            {/* Flow visualization */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '3rem',
                marginBottom: '2rem'
            }}>
                {/* Outrank Source */}
                <div
                    style={{
                        opacity: headerSpring,
                        padding: '2rem 3rem',
                        backgroundColor: 'rgba(87, 13, 248, 0.08)',
                        border: `1px solid rgba(87, 13, 248, 0.2)`,
                        borderRadius: '1.5rem',
                        textAlign: 'center'
                    }}
                >
                    <div style={{
                        fontSize: '2rem',
                        fontWeight: 800,
                        background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.accent})`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginBottom: '0.5rem'
                    }}>
                        Outrank.so
                    </div>
                    <div style={{ color: 'rgba(63, 61, 86, 0.5)', fontSize: '0.95rem' }}>
                        AI Content Engine
                    </div>
                </div>

                {/* Arrow */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                }}>
                    {[0, 1, 2].map((i) => (
                        <div
                            key={i}
                            style={{
                                width: '12px',
                                height: '12px',
                                borderRadius: '50%',
                                backgroundColor: BRAND.primary,
                                opacity: interpolate(
                                    (flowAnimation * 3 + i) % 3,
                                    [0, 1, 2, 3],
                                    [0.2, 1, 0.2, 0.2]
                                )
                            }}
                        />
                    ))}
                    <ArrowRight size={32} style={{ color: BRAND.primary, marginLeft: '0.5rem' }} />
                </div>

                {/* Integration Cards */}
                <div style={{ display: 'flex', gap: '2rem' }}>
                    {integrations.map((integration, index) => (
                        <IntegrationCard
                            key={index}
                            {...integration}
                            delay={30 + index * 20}
                        />
                    ))}
                </div>
            </div>

            {/* More integrations hint */}
            <div
                style={{
                    opacity: spring({ frame: frame - 80, fps, config: { damping: 15 } }),
                    color: 'rgba(63, 61, 86, 0.4)',
                    fontSize: '1rem',
                    marginTop: '2rem'
                }}
            >
                + Shopify, Ghost, Notion, and more coming soon
            </div>
        </AbsoluteFill>
    );
};
