import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";

// Outrank.so Brand Colors
const BRAND = {
    primary: "#570df8",
    primaryLight: "#7c3aed",
    primaryDark: "#4c1d95",
    accent: "#a855f7",
    dark: "#3f3d56",
    light: "#f2f2f2",
    white: "#ffffff"
};

const FloatingRing: React.FC<{ position: [number, number, number]; delay: number }> = ({ position, delay }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const scale = spring({
        frame: frame - delay,
        fps,
        config: { damping: 15 },
    });

    const rotation = (frame * 0.008) % (Math.PI * 2);

    return (
        <mesh position={position} rotation={[rotation, rotation * 0.5, 0]} scale={[scale, scale, scale]}>
            <torusGeometry args={[0.8, 0.08, 16, 100]} />
            <meshStandardMaterial
                color={BRAND.primary}
                emissive={BRAND.primary}
                emissiveIntensity={0.8}
                metalness={0.9}
                roughness={0.1}
            />
        </mesh>
    );
};

const DataOrb: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const scale = spring({
        frame,
        fps,
        config: { damping: 12 },
    });

    const rotation = (frame * 0.005) % (Math.PI * 2);

    return (
        <group scale={[scale * 2, scale * 2, scale * 2]}>
            <mesh rotation={[rotation, rotation, 0]}>
                <icosahedronGeometry args={[1, 2]} />
                <meshStandardMaterial
                    color={BRAND.primary}
                    wireframe
                    emissive={BRAND.primary}
                    emissiveIntensity={0.6}
                />
            </mesh>
            <mesh rotation={[-rotation * 0.5, rotation, 0]}>
                <icosahedronGeometry args={[1.3, 1]} />
                <meshStandardMaterial
                    color={BRAND.accent}
                    wireframe
                    transparent
                    opacity={0.3}
                    emissive={BRAND.accent}
                    emissiveIntensity={0.4}
                />
            </mesh>
        </group>
    );
};

export const Scene1_Hero: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps, width, height } = useVideoConfig();

    const opacity = interpolate(frame, [0, 25, 155, 180], [0, 1, 1, 0]);

    const titleSpring = spring({
        frame: frame - 15,
        fps,
        config: { stiffness: 80, damping: 15 },
    });

    const subtitleSpring = spring({
        frame: frame - 35,
        fps,
        config: { stiffness: 80, damping: 15 },
    });

    const taglineSpring = spring({
        frame: frame - 55,
        fps,
        config: { stiffness: 80, damping: 15 },
    });

    return (
        <AbsoluteFill style={{
            opacity,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            backgroundColor: BRAND.white,
            backgroundImage: `
                radial-gradient(circle at 50% 30%, rgba(87, 13, 248, 0.08), transparent 50%),
                radial-gradient(circle at 80% 80%, rgba(168, 85, 247, 0.05), transparent 40%)
            `
        }}>
            {/* Subtle grid background */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `
                    linear-gradient(rgba(87, 13, 248, 0.03) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(87, 13, 248, 0.03) 1px, transparent 1px)
                `,
                backgroundSize: '80px 80px',
                opacity: 0.5
            }} />

            {/* 3D Background */}
            <div style={{ position: 'absolute', inset: 0 }}>
                <ThreeCanvas width={width} height={height}>
                    <ambientLight intensity={0.4} />
                    <pointLight position={[10, 10, 10]} intensity={1.5} color={BRAND.primary} />
                    <pointLight position={[-10, -10, 5]} intensity={0.8} color={BRAND.accent} />
                    <DataOrb />
                    <FloatingRing position={[-3, 1.5, -2]} delay={10} />
                    <FloatingRing position={[3.5, -1, -1]} delay={20} />
                    <FloatingRing position={[0, -2.5, -3]} delay={30} />
                </ThreeCanvas>
            </div>

            {/* Content */}
            <div style={{ zIndex: 10, textAlign: 'center', paddingLeft: '4rem', paddingRight: '4rem' }}>
                {/* Logo/Brand */}
                <div
                    style={{
                        transform: `scale(${titleSpring}) translateY(${(1 - titleSpring) * 60}px)`,
                        opacity: titleSpring,
                        marginBottom: '2rem'
                    }}
                >
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '1rem',
                        padding: '1rem 2.5rem',
                        backgroundColor: 'rgba(87, 13, 248, 0.08)',
                        border: '1px solid rgba(87, 13, 248, 0.2)',
                        borderRadius: '9999px',
                        marginBottom: '2rem'
                    }}>
                        <div style={{
                            width: '12px',
                            height: '12px',
                            backgroundColor: BRAND.primary,
                            borderRadius: '50%',
                            boxShadow: `0 0 20px ${BRAND.primary}`
                        }} />
                        <span style={{
                            fontSize: '1.2rem',
                            fontWeight: 600,
                            letterSpacing: '0.2em',
                            textTransform: 'uppercase',
                            color: BRAND.dark
                        }}>
                            AI-Powered SEO Platform
                        </span>
                    </div>
                </div>

                {/* Main Title */}
                <div
                    style={{
                        transform: `scale(${subtitleSpring}) translateY(${(1 - subtitleSpring) * 50}px)`,
                        opacity: subtitleSpring
                    }}
                >
                    <h1 style={{
                        fontSize: '9rem',
                        fontWeight: 900,
                        letterSpacing: '-0.02em',
                        marginBottom: '1.5rem',
                        lineHeight: 1,
                        background: `linear-gradient(135deg, ${BRAND.dark} 0%, ${BRAND.primary} 50%, ${BRAND.accent} 100%)`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}>
                        Outrank.so
                    </h1>
                </div>

                {/* Tagline */}
                <div
                    style={{
                        transform: `translateY(${(1 - taglineSpring) * 40}px)`,
                        opacity: taglineSpring
                    }}
                >
                    <p style={{
                        fontSize: '2.8rem',
                        color: BRAND.dark,
                        fontWeight: 500,
                        letterSpacing: '0.01em',
                        lineHeight: 1.4
                    }}>
                        Scale organic traffic with{' '}
                        <span style={{
                            background: `linear-gradient(135deg, ${BRAND.primary}, ${BRAND.accent})`,
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            fontWeight: 700
                        }}>AI-powered</span>{' '}
                        content automation
                    </p>
                </div>
            </div>

            {/* Bottom accent line */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: '4px',
                background: `linear-gradient(90deg, transparent, ${BRAND.primary}, ${BRAND.accent}, transparent)`,
                opacity: titleSpring * 0.6
            }} />
        </AbsoluteFill>
    );
};
