import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Ghost, XCircle, Search, Lightbulb } from "lucide-react";

export const Scene2_Problem: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const opacity = interpolate(frame, [0, 20, 160, 180], [0, 1, 1, 0]);

    const entry1 = spring({ frame: frame - 10, fps, config: { damping: 12 } });
    const entry2 = spring({ frame: frame - 25, fps, config: { damping: 12 } });
    const entry3 = spring({ frame: frame - 40, fps, config: { damping: 12 } });

    const cardStyle: React.CSSProperties = {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.5rem',
        padding: '2.5rem',
        borderRadius: '2rem',
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        border: '1px solid rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(4px)',
        flex: 1
    };

    return (
        <AbsoluteFill style={{
            opacity,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#0f0f11'
        }}>
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0.1, pointerEvents: 'none', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '25%', left: '25%', color: '#ff5e3a' }}>
                    <XCircle size={400} />
                </div>
            </div>

            <div style={{ zIndex: 10, textAlign: 'center', maxWidth: '60rem' }}>
                <h2 style={{
                    fontSize: '4rem',
                    fontWeight: 800,
                    marginBottom: '4rem',
                    letterSpacing: '-0.01em',
                    lineHeight: 1.2
                }}>
                    90% of SaaS Startups <span style={{ color: '#ff5e3a', textDecorationLine: 'underline', textDecorationThickness: '4px', textUnderlineOffset: '12px' }}>Fail</span>.
                </h2>

                <div style={{ display: 'flex', gap: '2.5rem', width: '100%' }}>
                    <div style={{ ...cardStyle, transform: `scale(${entry1})`, opacity: entry1 }}>
                        <Ghost size={64} style={{ color: 'rgba(255, 255, 255, 0.4)' }} />
                        <p style={{ fontSize: '1.25rem', fontWeight: 600, color: 'rgba(255, 255, 255, 0.7)', letterSpacing: '0.01em' }}>Building in the dark</p>
                    </div>
                    <div style={{ ...cardStyle, transform: `scale(${entry2})`, opacity: entry2 }}>
                        <Search size={64} style={{ color: 'rgba(255, 255, 255, 0.4)' }} />
                        <p style={{ fontSize: '1.25rem', fontWeight: 600, color: 'rgba(255, 255, 255, 0.7)', letterSpacing: '0.01em' }}>Searching for pain</p>
                    </div>
                    <div style={{
                        ...cardStyle,
                        transform: `scale(${entry3})`,
                        opacity: entry3,
                        borderColor: 'rgba(255, 94, 58, 0.3)',
                        boxShadow: '0 0 30px rgba(255, 94, 58, 0.1)'
                    }}>
                        <Lightbulb size={64} style={{ color: '#ff5e3a' }} />
                        <p style={{ fontSize: '1.25rem', fontWeight: 700, color: 'white', letterSpacing: '0.01em' }}>Validating with Data</p>
                    </div>
                </div>

                <p style={{ marginTop: '5rem', fontSize: '2rem', color: 'rgba(255, 255, 255, 0.5)', fontWeight: 500, letterSpacing: '0.01em' }}>
                    Most founders waste <span style={{ color: 'white', fontStyle: 'italic' }}>months</span> on ideas no one wants.
                </p>
            </div>
        </AbsoluteFill>
    );
};
