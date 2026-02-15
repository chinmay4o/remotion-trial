import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { ArrowRight, Sparkles, TrendingUp, Zap } from "lucide-react";

// Outrank.so Brand Colors
const BRAND = {
    primary: "#570df8",
    primaryLight: "#7c3aed",
    accent: "#a855f7",
    dark: "#3f3d56",
    light: "#f2f2f2",
    white: "#ffffff"
};

const GlowingSphere: React.FC = () => {
    const frame = useCurrentFrame();

    const rotation = (frame * 0.008) % (Math.PI * 2);
    const pulse = Math.sin(frame * 0.05) * 0.1 + 1;

    return (
        <group scale={[pulse * 3, pulse * 3, pulse * 3]}>
            <mesh rotation={[rotation, rotation * 0.7, 0]}>
                <icosahedronGeometry args={[1, 2]} />
                <meshStandardMaterial
                    color={BRAND.primary}
                    wireframe
                    emissive={BRAND.primary}
                    emissiveIntensity={0.8}
                    transparent
                    opacity={0.6}
                />
            </mesh>
            <mesh rotation={[-rotation * 0.5, rotation, 0]}>
                <icosahedronGeometry args={[1.2, 1]} />
                <meshStandardMaterial
                    color={BRAND.accent}
                    wireframe
                    emissive={BRAND.accent}
                    emissiveIntensity={0.5}
                    transparent
                    opacity={0.3}
                />
            </mesh>
            <mesh rotation={[rotation * 0.3, -rotation * 0.5, rotation]}>
                <octahedronGeometry args={[1.5, 0]} />
                <meshStandardMaterial
                    color={BRAND.primaryLight}
                    wireframe
                    emissive={BRAND.primaryLight}
                    emissiveIntensity={0.4}
                    transparent
                    opacity={0.2}
                />
            </mesh>
        </group>
    );
};

export const Scene6_CTA: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps, width, height } = useVideoConfig();

    const opacity = interpolate(frame, [0, 25], [0, 1]);

    const titleSpring = spring({
        frame: frame - 10,
        fps,
        config: { stiffness: 60, damping: 15 },
    });

    const subtitleSpring = spring({
        frame: frame - 30,
        fps,
        config: { damping: 15 },
    });

    const ctaSpring = spring({
        frame: frame - 50,
        fps,
        config: { damping: 12 },
    });

    const featuresSpring = spring({
        frame: frame - 70,
        fps,
        config: { damping: 15 },
    });

    return (
        <AbsoluteFill style={{
            opacity,
            backgroundColor: BRAND.white,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden'
        }}>
            {/* Radial gradient background */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `
                    radial-gradient(circle at 50% 40%, rgba(87, 13, 248, 0.08), transparent 50%),
                    radial-gradient(circle at 30% 70%, rgba(168, 85, 247, 0.05), transparent 40%),
                    radial-gradient(circle at 70% 60%, rgba(124, 58, 237, 0.05), transparent 40%)
                `
            }} />

            {/* 3D Background */}
            <div style={{ position: 'absolute', inset: 0, opacity: 0.3 }}>
                <ThreeCanvas width={width} height={height}>
                    <ambientLight intensity={0.3} />
                    <pointLight position={[10, 10, 10]} intensity={2} color={BRAND.primary} />
                    <pointLight position={[-10, -5, 5]} intensity={1} color={BRAND.accent} />
                    <GlowingSphere />
                </ThreeCanvas>
            </div>

            {/* Content */}
            <div style={{ zIndex: 10, textAlign: 'center', maxWidth: '1200px', padding: '0 4rem' }}>
                {/* Pre-headline */}
                <div
                    style={{
                        opacity: titleSpring,
                        transform: `translateY(${(1 - titleSpring) * 30}px)`,
                        marginBottom: '2rem'
                    }}
                >
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        padding: '0.75rem 1.5rem',
                        backgroundColor: 'rgba(87, 13, 248, 0.1)',
                        border: `1px solid rgba(87, 13, 248, 0.2)`,
                        borderRadius: '9999px'
                    }}>
                        <Sparkles size={18} style={{ color: BRAND.primary }} />
                        <span style={{ color: BRAND.primary, fontWeight: 600 }}>
                            Start Scaling Today
                        </span>
                    </div>
                </div>

                {/* Main Headline */}
                <div
                    style={{
                        transform: `scale(${titleSpring})`,
                        marginBottom: '1.5rem'
                    }}
                >
                    <h1 style={{
                        fontSize: '7rem',
                        fontWeight: 900,
                        letterSpacing: '-0.03em',
                        lineHeight: 1,
                        color: BRAND.dark
                    }}>
                        Outrank Your
                    </h1>
                    <h1 style={{
                        fontSize: '7rem',
                        fontWeight: 900,
                        letterSpacing: '-0.03em',
                        lineHeight: 1,
                        background: `linear-gradient(135deg, ${BRAND.primary} 0%, ${BRAND.accent} 50%, ${BRAND.primaryLight} 100%)`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        Competition
                    </h1>
                </div>

                {/* Subtitle */}
                <div
                    style={{
                        opacity: subtitleSpring,
                        transform: `translateY(${(1 - subtitleSpring) * 20}px)`,
                        marginBottom: '4rem'
                    }}
                >
                    <p style={{
                        fontSize: '1.8rem',
                        color: 'rgba(63, 61, 86, 0.7)',
                        fontWeight: 400,
                        lineHeight: 1.5
                    }}>
                        AI-powered SEO content that ranks.
                        <br />
                        <span style={{ color: 'rgba(63, 61, 86, 0.5)' }}>
                            Scale organic traffic effortlessly.
                        </span>
                    </p>
                </div>

                {/* CTA Button */}
                <div
                    style={{
                        opacity: ctaSpring,
                        transform: `translateY(${(1 - ctaSpring) * 40}px) scale(${0.9 + ctaSpring * 0.1})`,
                        position: 'relative',
                        display: 'inline-block'
                    }}
                >
                    {/* Glow effect */}
                    <div style={{
                        position: 'absolute',
                        inset: '-4px',
                        background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.accent})`,
                        borderRadius: '1.25rem',
                        filter: 'blur(20px)',
                        opacity: 0.5
                    }} />

                    {/* Button */}
                    <div style={{
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '1.5rem',
                        padding: '2rem 3.5rem',
                        background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.primaryLight})`,
                        borderRadius: '1.25rem',
                        boxShadow: '0 4px 30px rgba(87, 13, 248, 0.3)'
                    }}>
                        <span style={{
                            fontSize: '2.5rem',
                            fontWeight: 700,
                            color: BRAND.white,
                            letterSpacing: '-0.01em'
                        }}>
                            outrank.so
                        </span>
                        <div style={{
                            width: '3.5rem',
                            height: '3.5rem',
                            backgroundColor: 'rgba(255, 255, 255, 0.2)',
                            borderRadius: '0.75rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            <ArrowRight size={28} style={{ color: BRAND.white }} />
                        </div>
                    </div>
                </div>

                {/* Feature highlights */}
                <div
                    style={{
                        opacity: featuresSpring,
                        marginTop: '5rem',
                        display: 'flex',
                        justifyContent: 'center',
                        gap: '4rem'
                    }}
                >
                    {[
                        { icon: <Zap size={18} />, text: "AI Content Generation" },
                        { icon: <TrendingUp size={18} />, text: "SERP Analysis" },
                        { icon: <Sparkles size={18} />, text: "Auto Publishing" }
                    ].map((feature, i) => (
                        <div
                            key={i}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                color: 'rgba(63, 61, 86, 0.5)'
                            }}
                        >
                            <span style={{ color: BRAND.primary }}>{feature.icon}</span>
                            <span style={{ fontSize: '1rem', fontWeight: 500 }}>{feature.text}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom gradient line */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: `linear-gradient(90deg, transparent, ${BRAND.primary}, ${BRAND.accent}, transparent)`,
                opacity: 0.6
            }} />
        </AbsoluteFill>
    );
};
