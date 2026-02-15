import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Search, Clock, FileX, Zap } from "lucide-react";

// Outrank.so Brand Colors
const BRAND = {
    primary: "#570df8",
    primaryLight: "#7c3aed",
    accent: "#a855f7",
    dark: "#3f3d56",
    light: "#f2f2f2",
    white: "#ffffff",
    error: "#ef4444"
};

interface ProblemCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    delay: number;
    index: number;
}

const ProblemCard: React.FC<ProblemCardProps> = ({ icon, title, description, delay, index }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const entry = spring({
        frame: frame - delay,
        fps,
        config: { damping: 15 },
    });

    const strikethrough = spring({
        frame: frame - delay - 40,
        fps,
        config: { damping: 20 },
    });

    return (
        <div
            style={{
                transform: `translateY(${(1 - entry) * 80}px)`,
                opacity: entry,
                backgroundColor: BRAND.white,
                border: `1px solid ${BRAND.light}`,
                borderRadius: '1.5rem',
                padding: '2.5rem',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 4px 20px rgba(63, 61, 86, 0.08)'
            }}
        >
            {/* Strikethrough overlay */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(239, 68, 68, 0.05)',
                opacity: strikethrough,
            }} />

            <div style={{
                position: 'absolute',
                top: '50%',
                left: '-10%',
                right: '-10%',
                height: '4px',
                backgroundColor: BRAND.error,
                transform: `scaleX(${strikethrough}) rotate(-2deg)`,
                transformOrigin: 'left center',
                boxShadow: '0 0 20px rgba(239, 68, 68, 0.5)'
            }} />

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
                <div style={{
                    padding: '1rem',
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    borderRadius: '1rem',
                    color: BRAND.error,
                    opacity: 1 - strikethrough * 0.5
                }}>
                    {icon}
                </div>
                <div style={{ opacity: 1 - strikethrough * 0.3 }}>
                    <h3 style={{
                        fontSize: '1.6rem',
                        fontWeight: 700,
                        color: BRAND.dark,
                        marginBottom: '0.75rem'
                    }}>
                        {title}
                    </h3>
                    <p style={{
                        fontSize: '1.15rem',
                        color: 'rgba(63, 61, 86, 0.6)',
                        lineHeight: 1.5
                    }}>
                        {description}
                    </p>
                </div>
            </div>
        </div>
    );
};

export const Scene2_Problem: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const opacity = interpolate(frame, [0, 25, 155, 180], [0, 1, 1, 0]);

    const headerSpring = spring({
        frame: frame - 5,
        fps,
        config: { damping: 15 },
    });

    const solutionReveal = spring({
        frame: frame - 120,
        fps,
        config: { damping: 12 },
    });

    const problems = [
        {
            icon: <Search size={28} />,
            title: "Manual Keyword Research",
            description: "Hours spent analyzing competitors and finding opportunities"
        },
        {
            icon: <Clock size={28} />,
            title: "Slow Content Production",
            description: "Weeks to create one optimized article that ranks"
        },
        {
            icon: <FileX size={28} />,
            title: "Inconsistent Quality",
            description: "Content doesn't match brand voice or SEO requirements"
        },
        {
            icon: <Zap size={28} />,
            title: "Publishing Friction",
            description: "Manual copy-paste workflows across platforms"
        }
    ];

    return (
        <AbsoluteFill style={{
            opacity,
            backgroundColor: BRAND.light,
            padding: '5rem 6rem',
            display: 'flex',
            flexDirection: 'column'
        }}>
            {/* Header */}
            <div
                style={{
                    transform: `translateY(${(1 - headerSpring) * 50}px)`,
                    opacity: headerSpring,
                    marginBottom: '4rem'
                }}
            >
                <p style={{
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    color: BRAND.error,
                    marginBottom: '1rem'
                }}>
                    The Problem
                </p>
                <h2 style={{
                    fontSize: '4.5rem',
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    color: BRAND.dark,
                    lineHeight: 1.1
                }}>
                    SEO at scale is{' '}
                    <span style={{ color: BRAND.error }}>broken</span>
                </h2>
            </div>

            {/* Problem Cards Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '2rem',
                flex: 1
            }}>
                {problems.map((problem, index) => (
                    <ProblemCard
                        key={index}
                        {...problem}
                        delay={20 + index * 15}
                        index={index}
                    />
                ))}
            </div>

            {/* Solution Teaser */}
            <div
                style={{
                    position: 'absolute',
                    bottom: '4rem',
                    left: '50%',
                    transform: `translateX(-50%) translateY(${(1 - solutionReveal) * 30}px)`,
                    opacity: solutionReveal,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '1.25rem 2.5rem',
                    backgroundColor: 'rgba(87, 13, 248, 0.1)',
                    border: `1px solid rgba(87, 13, 248, 0.3)`,
                    borderRadius: '9999px'
                }}
            >
                <div style={{
                    width: '10px',
                    height: '10px',
                    backgroundColor: BRAND.primary,
                    borderRadius: '50%'
                }} />
                <span style={{
                    fontSize: '1.3rem',
                    fontWeight: 600,
                    color: BRAND.primary
                }}>
                    There's a better way
                </span>
            </div>
        </AbsoluteFill>
    );
};
