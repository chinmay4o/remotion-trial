import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TrendingUp, FileText, Target, Zap, CheckCircle } from "lucide-react";

// Outrank.so Brand Colors
const BRAND = {
    primary: "#570df8",
    primaryLight: "#7c3aed",
    accent: "#a855f7",
    dark: "#3f3d56",
    light: "#f2f2f2",
    white: "#ffffff"
};

const MetricCard: React.FC<{ label: string; value: string; change: string; delay: number }> = ({ label, value, change, delay }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const entry = spring({ frame: frame - delay, fps, config: { damping: 15 } });

    return (
        <div
            style={{
                opacity: entry,
                transform: `translateY(${(1 - entry) * 20}px)`,
                backgroundColor: BRAND.white,
                border: `1px solid ${BRAND.light}`,
                borderRadius: '1rem',
                padding: '1.5rem',
                boxShadow: '0 4px 15px rgba(63, 61, 86, 0.05)'
            }}
        >
            <p style={{ fontSize: '0.9rem', color: 'rgba(63, 61, 86, 0.5)', marginBottom: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                {label}
            </p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem' }}>
                <span style={{ fontSize: '2rem', fontWeight: 800, color: BRAND.dark }}>{value}</span>
                <span style={{ fontSize: '0.9rem', color: BRAND.primary, fontWeight: 600 }}>{change}</span>
            </div>
        </div>
    );
};

const ArticleRow: React.FC<{ title: string; score: number; status: string; delay: number }> = ({ title, score, status, delay }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const entry = spring({ frame: frame - delay, fps, config: { damping: 15 } });
    const scoreAnimation = spring({ frame: frame - delay - 10, fps, config: { damping: 20 } });

    return (
        <div
            style={{
                opacity: entry,
                transform: `translateX(${(1 - entry) * 30}px)`,
                display: 'flex',
                alignItems: 'center',
                padding: '1.25rem 1.5rem',
                backgroundColor: BRAND.white,
                border: `1px solid ${BRAND.light}`,
                borderRadius: '0.75rem',
                gap: '1.5rem'
            }}
        >
            <FileText size={20} style={{ color: 'rgba(63, 61, 86, 0.3)' }} />
            <span style={{ flex: 1, fontSize: '1.05rem', color: BRAND.dark }}>{title}</span>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.4rem 0.8rem',
                backgroundColor: 'rgba(87, 13, 248, 0.1)',
                borderRadius: '0.5rem'
            }}>
                <Target size={14} style={{ color: BRAND.primary }} />
                <span style={{ fontSize: '0.9rem', color: BRAND.primary, fontWeight: 600 }}>
                    {Math.round(scoreAnimation * score)}
                </span>
            </div>
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                color: status === 'Published' ? '#22c55e' : '#f59e0b'
            }}>
                <CheckCircle size={16} />
                <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>{status}</span>
            </div>
        </div>
    );
};

export const Scene4_Dashboard: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const opacity = interpolate(frame, [0, 25, 185, 210], [0, 1, 1, 0]);
    const dashboardEntry = spring({ frame: frame - 10, fps, config: { damping: 15 } });

    const articles = [
        { title: "Complete Guide to Technical SEO in 2024", score: 94, status: "Published" },
        { title: "How to Build a Content Strategy That Ranks", score: 91, status: "Published" },
        { title: "Link Building Strategies for SaaS Companies", score: 88, status: "Scheduled" },
        { title: "On-Page SEO Checklist for Beginners", score: 92, status: "Published" }
    ];

    return (
        <AbsoluteFill style={{
            opacity,
            backgroundColor: BRAND.light,
            padding: '4rem 5rem',
            display: 'flex',
            flexDirection: 'column'
        }}>
            {/* Header */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                marginBottom: '3rem'
            }}>
                <div style={{
                    opacity: dashboardEntry,
                    transform: `translateY(${(1 - dashboardEntry) * 30}px)`
                }}>
                    <p style={{
                        fontSize: '1rem',
                        fontWeight: 600,
                        letterSpacing: '0.25em',
                        textTransform: 'uppercase',
                        color: BRAND.primary,
                        marginBottom: '0.75rem'
                    }}>
                        Platform Preview
                    </p>
                    <h2 style={{
                        fontSize: '3.5rem',
                        fontWeight: 800,
                        color: BRAND.dark,
                        letterSpacing: '-0.02em'
                    }}>
                        Your SEO Command Center
                    </h2>
                </div>

                <div style={{
                    opacity: dashboardEntry,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 1.5rem',
                    backgroundColor: 'rgba(87, 13, 248, 0.1)',
                    border: `1px solid rgba(87, 13, 248, 0.2)`,
                    borderRadius: '9999px'
                }}>
                    <Zap size={18} style={{ color: BRAND.primary }} />
                    <span style={{ color: BRAND.primary, fontWeight: 600 }}>Live Dashboard</span>
                </div>
            </div>

            {/* Dashboard Container */}
            <div
                style={{
                    flex: 1,
                    backgroundColor: BRAND.white,
                    border: `1px solid ${BRAND.light}`,
                    borderRadius: '2rem',
                    padding: '2.5rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2rem',
                    opacity: dashboardEntry,
                    transform: `scale(${0.95 + dashboardEntry * 0.05})`,
                    boxShadow: '0 10px 50px rgba(87, 13, 248, 0.08)'
                }}
            >
                {/* Metrics Row */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
                    <MetricCard label="Articles Published" value="156" change="+23 this month" delay={30} />
                    <MetricCard label="Organic Traffic" value="45.2K" change="+127%" delay={40} />
                    <MetricCard label="Keywords Ranking" value="1,247" change="+89 new" delay={50} />
                    <MetricCard label="Avg. Position" value="4.2" change="-2.1 improved" delay={60} />
                </div>

                {/* Recent Articles Section */}
                <div style={{ flex: 1 }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '1.5rem'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <TrendingUp size={20} style={{ color: BRAND.primary }} />
                            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: BRAND.dark }}>
                                Recent Content
                            </h3>
                        </div>
                        <span style={{ fontSize: '0.9rem', color: 'rgba(63, 61, 86, 0.4)' }}>
                            SEO Score
                        </span>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {articles.map((article, index) => (
                            <ArticleRow key={index} {...article} delay={70 + index * 12} />
                        ))}
                    </div>
                </div>

                {/* Bottom Stats */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: '4rem',
                    paddingTop: '1.5rem',
                    borderTop: `1px solid ${BRAND.light}`
                }}>
                    {[
                        { icon: <FileText size={18} />, label: "Auto-Generated", value: "89%" },
                        { icon: <Target size={18} />, label: "Avg SEO Score", value: "91.5" },
                        { icon: <Zap size={18} />, label: "Time Saved", value: "340hrs" }
                    ].map((stat, i) => {
                        const statEntry = spring({ frame: frame - 100 - i * 8, fps, config: { damping: 15 } });
                        return (
                            <div
                                key={i}
                                style={{
                                    opacity: statEntry,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem'
                                }}
                            >
                                <div style={{ color: BRAND.primary }}>{stat.icon}</div>
                                <span style={{ color: 'rgba(63, 61, 86, 0.5)', fontSize: '0.9rem' }}>{stat.label}:</span>
                                <span style={{ color: BRAND.dark, fontWeight: 700 }}>{stat.value}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </AbsoluteFill>
    );
};
