import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Zap, Target, Database } from "lucide-react";

const RedditPost: React.FC<{ delay: number; top: string; left: string; color: string; content: string }> = ({ delay, top, left, color, content }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const entry = spring({ frame: frame - delay, fps, config: { damping: 15 } });

    return (
        <div
            style={{
                position: 'absolute',
                top,
                left,
                transform: `scale(${entry}) translateY(${(1 - entry) * 100}px)`,
                opacity: entry,
                borderLeft: `4px solid ${color}`,
                padding: '1.25rem',
                width: '20rem',
                borderRadius: '1.25rem',
                backgroundColor: 'rgba(15, 15, 17, 0.8)',
                backdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <div style={{ width: '0.75rem', height: '0.75rem', borderRadius: '50%', backgroundColor: color }} />
                <span style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.4)', fontFamily: 'monospace' }}>r/SaaS • 2h ago</span>
            </div>
            <p style={{ fontSize: '0.95rem', color: 'rgba(255, 255, 255, 0.9)', lineHeight: 1.5, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{content}</p>
        </div>
    );
};

export const Scene3_Mining: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const opacity = interpolate(frame, [0, 20, 160, 180], [0, 1, 1, 0]);
    const insightProgress = spring({ frame: frame - 80, fps, config: { stiffness: 60 } });

    return (
        <AbsoluteFill style={{
            opacity,
            backgroundColor: '#0f0f11',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden'
        }}>
            {/* Background Data Stream Effect */}
            <div style={{ position: 'absolute', inset: 0, opacity: 0.05, display: 'flex', flexWrap: 'wrap', gap: '2rem', padding: '2rem' }}>
                {Array.from({ length: 48 }).map((_, i) => (
                    <Database key={i} size={48} style={{ color: '#ff5e3a' }} />
                ))}
            </div>

            <RedditPost delay={10} top="20%" left="15%" color="#ff5e3a" content="I've been trying to solve this for months. Why is there no tool for..." />
            <RedditPost delay={30} top="15%" left="60%" color="#ff5e3a" content="Is anyone else struggling with high churn rates on..." />
            <RedditPost delay={50} top="65%" left="20%" color="#ff5e3a" content="I would pay $50/mo just for a better way to manage..." />
            <RedditPost delay={70} top="60%" left="65%" color="#ff5e3a" content="The biggest problem in my workflow right now is..." />

            <div style={{ zIndex: 10, textAlign: 'center', position: 'relative' }}>
                <div
                    style={{
                        transform: `scale(${insightProgress})`,
                        opacity: insightProgress,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center'
                    }}
                >
                    <div style={{
                        width: '7rem',
                        height: '7rem',
                        backgroundColor: '#ff5e3a',
                        borderRadius: '2rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '2.5rem',
                        boxShadow: '0 0 50px rgba(255, 94, 58, 0.4)'
                    }}>
                        <Zap size={48} style={{ color: 'white', fill: 'white' }} />
                    </div>
                    <h2 style={{
                        fontSize: '5rem',
                        fontWeight: 800,
                        marginBottom: '1.5rem',
                        letterSpacing: '-0.02em',
                        fontStyle: 'italic',
                        background: 'linear-gradient(135deg, #ffffff, #ff5e3a)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        AI PAIN MINER
                    </h2>
                    <p style={{
                        fontSize: '2rem',
                        color: 'rgba(255, 255, 255, 0.6)',
                        fontWeight: 500,
                        maxWidth: '46rem',
                        paddingLeft: '1.5rem',
                        paddingRight: '1.5rem',
                        lineHeight: 1.4
                    }}>
                        We scan millions of Reddit conversations to find the <span style={{ color: '#ff5e3a', fontWeight: 700 }}>real problems</span> founders are willing to pay for.
                    </p>
                </div>
            </div>

            {/* Connecting Lines (Mental Visual) */}
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.1 }}>
                <Target size={1200} style={{ color: '#ff5e3a', margin: 'auto' }} strokeWidth={0.5} />
            </div>
        </AbsoluteFill>
    );
};
