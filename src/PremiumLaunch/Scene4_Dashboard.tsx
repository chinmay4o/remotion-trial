import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TrendingUp, CheckCircle, BarChart3, Users } from "lucide-react";

const ScoreBar: React.FC<{ label: string; value: number; color: string; delay: number }> = ({ label, value, color, delay }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const progress = spring({ frame: frame - delay, fps, config: { damping: 20 } });

    return (
        <div style={{ marginBottom: '2.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span style={{ fontSize: '1.2rem', fontWeight: 600, color: 'rgba(255, 255, 255, 0.4)', textTransform: 'uppercase', letterSpacing: '0.15em' }}>{label}</span>
                <span style={{ fontSize: '1.75rem', fontWeight: 800, color }}>{Math.round(progress * value)}%</span>
            </div>
            <div style={{ height: '1.25rem', width: '100%', backgroundColor: 'rgba(255, 255, 255, 0.05)', borderRadius: '9999px', overflow: 'hidden', border: '1px solid rgba(255, 255, 255, 0.08)' }}>
                <div
                    style={{
                        width: `${progress * value}%`,
                        background: `linear-gradient(to right, ${color}, #ff2a00)`,
                        height: '100%',
                        borderRadius: '9999px',
                        boxShadow: `0 0 20px ${color}44`
                    }}
                />
            </div>
        </div>
    );
};

export const Scene4_Dashboard: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const opacity = interpolate(frame, [0, 20, 160, 180], [0, 1, 1, 0]);
    const entry = spring({ frame, fps, config: { damping: 15 } });

    return (
        <AbsoluteFill style={{ opacity, backgroundColor: '#0f0f11', padding: '6rem' }}>
            <div style={{ display: 'flex', height: '100%', gap: '4rem' }}>
                {/* Dashboard Main View */}
                <div
                    style={{
                        transform: `translateX(${(1 - entry) * -100}px)`,
                        opacity: entry,
                        flex: 1,
                        backgroundColor: 'rgba(255, 255, 255, 0.02)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        borderRadius: '2.5rem',
                        padding: '4rem',
                        position: 'relative',
                        overflow: 'hidden',
                        backdropFilter: 'blur(20px)'
                    }}
                >
                    <div style={{ position: 'absolute', top: 0, right: 0, padding: '3rem', opacity: 0.03 }}>
                        <BarChart3 size={400} style={{ color: '#ff5e3a' }} />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginBottom: '4rem' }}>
                        <div style={{ padding: '0.75rem', backgroundColor: 'rgba(255, 94, 58, 0.1)', borderRadius: '1.25rem', border: '1px solid rgba(255, 94, 58, 0.2)' }}>
                            <TrendingUp style={{ color: '#ff5e3a' }} size={32} />
                        </div>
                        <h3 style={{ fontSize: '2.5rem', fontWeight: 800, letterSpacing: '-0.01em', textTransform: 'uppercase' }}>Validation Dashboard</h3>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <ScoreBar label="Market Demand" value={92} color="#ff5e3a" delay={20} />
                        <ScoreBar label="Competitor Gap" value={78} color="#ff7e5f" delay={40} />
                        <ScoreBar label="Willingness to Pay" value={85} color="#ff4a20" delay={60} />
                    </div>

                    <div style={{ marginTop: '4rem', paddingTop: '4rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)', display: 'flex', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <CheckCircle style={{ color: '#ff5e3a' }} size={24} />
                            <span style={{ color: 'rgba(255, 255, 255, 0.5)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', fontSize: '1rem' }}>Product Blueprint Ready</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontFamily: 'monospace', color: '#ff7e5f', fontWeight: 700 }}>
                            <Users size={20} />
                            <span>1.2k Painpoints Detected</span>
                        </div>
                    </div>
                </div>

                {/* Side Insights */}
                <div
                    style={{ transform: `translateX(${(1 - entry) * 100}px)`, opacity: entry, width: '33.333333%', display: 'flex', flexDirection: 'column', gap: '2rem', justifyContent: 'center' }}
                >
                    <div style={{ backgroundColor: 'rgba(255, 94, 58, 0.05)', border: '1px solid rgba(255, 94, 58, 0.1)', padding: '2.5rem', borderRadius: '2.5rem', backdropFilter: 'blur(4px)' }}>
                        <h4 style={{ color: '#ff5e3a', fontWeight: 700, marginBottom: '1rem', letterSpacing: '0.1em', fontSize: '1rem', textTransform: 'uppercase' }}>Top Competitor Weakness</h4>
                        <p style={{ fontSize: '1.35rem', color: 'rgba(255, 255, 255, 0.8)', fontWeight: 500, lineHeight: 1.5 }}>"Manual research is slow and often misses latent user needs."</p>
                    </div>

                    <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.03)', border: '1px solid rgba(255, 255, 255, 0.1)', padding: '2.5rem', borderRadius: '2.5rem', backdropFilter: 'blur(4px)' }}>
                        <h4 style={{ color: 'rgba(255, 255, 255, 0.4)', fontWeight: 700, marginBottom: '1rem', letterSpacing: '0.1em', fontSize: '1rem', textTransform: 'uppercase' }}>Recommended MVP</h4>
                        <p style={{ fontSize: '1.35rem', color: 'rgba(255, 255, 255, 0.8)', fontWeight: 500, lineHeight: 1.5 }}>AI-powered feedback loops for micro-SaaS founders.</p>
                    </div>
                </div>
            </div>
        </AbsoluteFill>
    );
};
