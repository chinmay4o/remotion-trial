import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { ArrowRight } from "lucide-react";

const SpinningDiamond: React.FC = () => {
    const frame = useCurrentFrame();
    const rotation = (frame * 0.015) % (Math.PI * 2);

    return (
        <mesh rotation={[rotation, rotation * 0.5, 0]}>
            <octahedronGeometry args={[1, 0]} />
            <meshStandardMaterial
                color="#ff5e3a"
                wireframe
                emissive="#ff5e3a"
                emissiveIntensity={1}
            />
        </mesh>
    );
};

export const Scene5_FinalCTA: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps, width, height } = useVideoConfig();

    const opacity = interpolate(frame, [0, 20], [0, 1]);
    const scale = spring({ frame, fps, config: { stiffness: 40 } });

    // Glowing reveal for URL
    const urlReveal = spring({ frame: frame - 40, fps, config: { damping: 12 } });

    return (
        <AbsoluteFill style={{
            opacity,
            backgroundColor: '#0f0f11',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            {/* Background 3D Accent */}
            <div style={{ position: 'absolute', inset: 0, opacity: 0.2 }}>
                <ThreeCanvas width={width} height={height}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[5, 5, 5]} intensity={2} />
                    <group scale={[2.5, 2.5, 2.5]} position={[0, 0, 0]}>
                        <SpinningDiamond />
                    </group>
                </ThreeCanvas>
            </div>

            <div style={{ zIndex: 10, textAlign: 'center' }}>
                <div style={{ transform: `scale(${scale})`, marginBottom: '4rem' }}>
                    <h2 style={{
                        fontSize: '8rem',
                        fontWeight: 800,
                        letterSpacing: '-0.01em',
                        marginBottom: '1rem',
                        color: 'white',
                        lineHeight: 1
                    }}>
                        START BUILDING.
                    </h2>
                    <h2 style={{
                        fontSize: '3.5rem',
                        fontWeight: 500,
                        letterSpacing: '0.15em',
                        color: 'rgba(255, 255, 255, 0.4)',
                        textTransform: 'uppercase'
                    }}>
                        KNOWLEDGE IS POWER.
                    </h2>
                </div>

                <div
                    style={{
                        opacity: urlReveal,
                        transform: `translateY(${(1 - urlReveal) * 50}px)`,
                        marginTop: '6rem',
                        position: 'relative'
                    }}
                >
                    <div style={{
                        position: 'absolute',
                        inset: '-0.25rem',
                        background: 'linear-gradient(to right, #ff5e3a, #ff2a00)',
                        borderRadius: '1.5rem',
                        filter: 'blur(20px)',
                        opacity: 0.4
                    }}></div>
                    <div style={{
                        position: 'relative',
                        padding: '2.5rem 4rem',
                        backgroundColor: '#0f0f11',
                        borderRadius: '1.5rem',
                        border: '1px solid rgba(255, 94, 58, 0.5)',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '2rem'
                    }}>
                        <span style={{
                            fontSize: '3.5rem',
                            fontWeight: 700,
                            letterSpacing: '0.01em',
                            color: 'white'
                        }}>
                            validatesaasidea.com
                        </span>
                        <div style={{
                            width: '4rem',
                            height: '4rem',
                            backgroundColor: '#ff5e3a',
                            borderRadius: '1rem',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            boxShadow: '0 0 20px rgba(255, 94, 58, 0.5)'
                        }}>
                            <ArrowRight size={40} />
                        </div>
                    </div>
                </div>
            </div>

            <div style={{
                position: 'absolute',
                bottom: '4rem',
                color: 'rgba(255, 255, 255, 0.3)',
                fontFamily: 'monospace',
                fontSize: '0.9rem',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
            }}>
                <span>Precision Data Mining</span>
                <span style={{ width: '0.25rem', height: '0.25rem', backgroundColor: 'rgba(255, 255, 255, 0.15)', borderRadius: '50%', margin: '0 0.75rem' }} />
                <span>AI Driven Insights</span>
                <span style={{ width: '0.25rem', height: '0.25rem', backgroundColor: 'rgba(255, 255, 255, 0.15)', borderRadius: '50%', margin: '0 0.75rem' }} />
                <span>Market Fit Confirmed</span>
            </div>
        </AbsoluteFill>
    );
};
