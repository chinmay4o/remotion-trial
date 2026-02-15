import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Search, BarChart3, FileText, Sparkles } from "lucide-react";

// Outrank.so Brand Colors
const BRAND = {
    primary: "#570df8",
    primaryLight: "#7c3aed",
    accent: "#a855f7",
    dark: "#3f3d56",
    light: "#f2f2f2",
    white: "#ffffff"
};

interface FeatureProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    metrics: string[];
    delay: number;
    isActive: boolean;
}

const Feature: React.FC<FeatureProps> = ({ icon, title, description, metrics, delay, isActive }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const entry = spring({
        frame: frame - delay,
        fps,
        config: { damping: 15 },
    });

    return (
        <div
            style={{
                transform: `translateX(${(1 - entry) * 60}px)`,
                opacity: entry,
                padding: '2.5rem',
                backgroundColor: isActive ? 'rgba(87, 13, 248, 0.05)' : BRAND.white,
                border: `1px solid ${isActive ? 'rgba(87, 13, 248, 0.3)' : BRAND.light}`,
                borderRadius: '1.5rem',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: isActive ? '0 8px 30px rgba(87, 13, 248, 0.15)' : '0 4px 20px rgba(63, 61, 86, 0.05)'
            }}
        >
            {isActive && (
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '4px',
                    height: '100%',
                    background: `linear-gradient(180deg, ${BRAND.primary}, ${BRAND.accent})`,
                    boxShadow: `0 0 20px ${BRAND.primary}`
                }} />
            )}

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1.5rem' }}>
                <div style={{
                    padding: '1rem',
                    backgroundColor: isActive ? 'rgba(87, 13, 248, 0.15)' : BRAND.light,
                    borderRadius: '1rem',
                    color: isActive ? BRAND.primary : 'rgba(63, 61, 86, 0.5)'
                }}>
                    {icon}
                </div>
                <div style={{ flex: 1 }}>
                    <h3 style={{
                        fontSize: '1.5rem',
                        fontWeight: 700,
                        color: isActive ? BRAND.primary : BRAND.dark,
                        marginBottom: '0.5rem'
                    }}>
                        {title}
                    </h3>
                    <p style={{
                        fontSize: '1.1rem',
                        color: 'rgba(63, 61, 86, 0.6)',
                        lineHeight: 1.5,
                        marginBottom: '1rem'
                    }}>
                        {description}
                    </p>
                    <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                        {metrics.map((metric, i) => (
                            <span
                                key={i}
                                style={{
                                    fontSize: '0.85rem',
                                    padding: '0.4rem 0.8rem',
                                    backgroundColor: isActive ? 'rgba(87, 13, 248, 0.1)' : BRAND.light,
                                    borderRadius: '0.5rem',
                                    color: isActive ? BRAND.primary : 'rgba(63, 61, 86, 0.5)',
                                    fontWeight: 500
                                }}
                            >
                                {metric}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export const Scene3_Features: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const opacity = interpolate(frame, [0, 25, 185, 210], [0, 1, 1, 0]);

    const headerSpring = spring({
        frame: frame - 5,
        fps,
        config: { damping: 15 },
    });

    // Determine which feature is active based on frame
    const activeIndex = Math.floor(interpolate(frame, [50, 180], [0, 4], { extrapolateRight: 'clamp' }));

    const features = [
        {
            icon: <Search size={28} />,
            title: "AI Keyword Research",
            description: "Discover high-impact keywords your competitors missed",
            metrics: ["Search Intent", "Difficulty Score", "Traffic Potential"]
        },
        {
            icon: <BarChart3 size={28} />,
            title: "SERP Analysis",
            description: "Deep competitive intelligence on what's ranking",
            metrics: ["Top 10 Analysis", "Content Gaps", "Ranking Factors"]
        },
        {
            icon: <FileText size={28} />,
            title: "Long-Form Content",
            description: "Generate fully optimized articles matching your brand voice",
            metrics: ["SEO Optimized", "Brand Aligned", "Fact-Checked"]
        },
        {
            icon: <Sparkles size={28} />,
            title: "AI Content Engine",
            description: "Scale content production without sacrificing quality",
            metrics: ["10x Faster", "Consistent Voice", "Auto-Optimized"]
        }
    ];

    return (
        <AbsoluteFill style={{
            opacity,
            backgroundColor: BRAND.white,
            display: 'flex'
        }}>
            {/* Left Side - Header */}
            <div style={{
                width: '40%',
                padding: '5rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                backgroundColor: BRAND.light
            }}>
                <div
                    style={{
                        transform: `translateY(${(1 - headerSpring) * 50}px)`,
                        opacity: headerSpring
                    }}
                >
                    <p style={{
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        letterSpacing: '0.25em',
                        textTransform: 'uppercase',
                        color: BRAND.primary,
                        marginBottom: '1.5rem'
                    }}>
                        Powerful Capabilities
                    </p>
                    <h2 style={{
                        fontSize: '4rem',
                        fontWeight: 800,
                        letterSpacing: '-0.02em',
                        color: BRAND.dark,
                        lineHeight: 1.15,
                        marginBottom: '2rem'
                    }}>
                        Everything you need to{' '}
                        <span style={{
                            background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.accent})`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent'
                        }}>
                            dominate
                        </span>{' '}
                        search
                    </h2>
                    <p style={{
                        fontSize: '1.4rem',
                        color: 'rgba(63, 61, 86, 0.6)',
                        lineHeight: 1.6
                    }}>
                        One platform combining advanced research, intelligent content creation, and seamless publishing.
                    </p>
                </div>

                {/* Stats */}
                <div style={{
                    marginTop: '4rem',
                    display: 'flex',
                    gap: '3rem'
                }}>
                    {[
                        { value: '10x', label: 'Faster Content' },
                        { value: '85%', label: 'Less Research Time' }
                    ].map((stat, i) => {
                        const statSpring = spring({
                            frame: frame - 60 - i * 10,
                            fps,
                            config: { damping: 15 }
                        });
                        return (
                            <div
                                key={i}
                                style={{
                                    opacity: statSpring,
                                    transform: `translateY(${(1 - statSpring) * 20}px)`
                                }}
                            >
                                <div style={{
                                    fontSize: '3.5rem',
                                    fontWeight: 800,
                                    background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.accent})`,
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent'
                                }}>
                                    {stat.value}
                                </div>
                                <div style={{
                                    fontSize: '1rem',
                                    color: 'rgba(63, 61, 86, 0.5)',
                                    fontWeight: 500,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em'
                                }}>
                                    {stat.label}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Right Side - Features */}
            <div style={{
                flex: 1,
                padding: '4rem 5rem 4rem 3rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.25rem',
                justifyContent: 'center'
            }}>
                {features.map((feature, index) => (
                    <Feature
                        key={index}
                        {...feature}
                        delay={25 + index * 15}
                        isActive={index === activeIndex}
                    />
                ))}
            </div>
        </AbsoluteFill>
    );
};
