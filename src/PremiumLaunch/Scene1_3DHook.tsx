import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";

const Sphere: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const rotation = (frame * 0.01) % (Math.PI * 2);
    const scale = spring({
        frame,
        fps,
        config: {
            damping: 12,
        },
    });

    return (
        <mesh rotation={[rotation, rotation, 0]} scale={[scale * 2.5, scale * 2.5, scale * 2.5]}>
            <icosahedronGeometry args={[1, 15]} />
            <meshStandardMaterial
                color="#ff5e3a"
                wireframe
                emissive="#ff5e3a"
                emissiveIntensity={0.5}
            />
        </mesh>
    );
};

export const Scene1_3DHook: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps, width, height } = useVideoConfig();

    const opacity = interpolate(frame, [0, 20, 130, 150], [0, 1, 1, 0]);
    const textSpring = spring({
        frame: frame - 10,
        fps,
        config: {
            stiffness: 100,
        },
    });

    return (
        <AbsoluteFill style={{
            opacity,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            backgroundColor: '#0f0f11',
            backgroundImage: 'radial-gradient(circle at 50% 0%, rgba(255, 94, 58, 0.05), transparent 70%)'
        }}>
            <div style={{ position: 'absolute', inset: 0 }}>
                <ThreeCanvas width={width} height={height}>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={1.5} />
                    <Sphere />
                </ThreeCanvas>
            </div>

            <div style={{ zIndex: 10, textAlign: 'center', paddingLeft: '2.5rem', paddingRight: '2.5rem' }}>
                <div
                    style={{
                        transform: `scale(${textSpring}) translateY(${(1 - textSpring) * 50}px)`,
                    }}
                >
                    <h1 style={{
                        fontSize: '8.5rem',
                        fontWeight: 800,
                        marginBottom: '1.5rem',
                        letterSpacing: '-0.01em',
                        color: 'white',
                        lineHeight: 1.1
                    }}>
                        Stop Guessing.
                    </h1>
                    <p style={{
                        fontSize: '2.5rem',
                        color: 'rgba(255, 255, 255, 0.7)',
                        fontWeight: 500,
                        letterSpacing: '0.02em'
                    }}>
                        Build what people <span style={{
                            background: 'linear-gradient(135deg, #ff5e3a, #ff2a00)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            fontWeight: 700
                        }}>actually</span> want to pay for.
                    </p>
                </div>
            </div>
        </AbsoluteFill>
    );
};
