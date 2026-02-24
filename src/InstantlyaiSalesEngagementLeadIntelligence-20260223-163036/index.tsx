import React, { useMemo } from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig, Img, staticFile, Easing } from "remotion";
import { BlurText, RotatingText, CountingText, GradientText } from '../components/ReactBits';

const BRAND = {
    name: "Instantly.ai - Sales Engagement & Lead Intelligence",
    primary: "rgb(255, 255, 255)",
    url: "https://instantly.ai/",
    font: "Outfit, sans-serif",
    logo: "/screenshots/instantly-logo.svg",
    heroScreenshot: "/screenshots/instantly-hero.png",
    fullScreenshot: "/screenshots/instantly-full.png"
};

const GridBackground: React.FC<{frame: number}> = ({ frame }) => (
    <AbsoluteFill>
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, #000 0%, ${BRAND.primary}15 100%)` }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '60px 60px', transform: `translate(${frame * 0.2}px, ${frame * 0.2}px)` }} />
    </AbsoluteFill>
);

const CornerBadge: React.FC<{frame: number}> = ({ frame }) => (
    <div style={{ position: 'absolute', bottom: 40, right: 40, width: 120, height: 120, opacity: 0.4 }}>
        <RotatingText texts={["INSTANTLY", "★", "AI", "★"]} frame={frame} rotationInterval={1800} style={{ fontSize: 12, fontWeight: 800, letterSpacing: 4, fontFamily: BRAND.font }} />
    </div>
);

const DepthLayer: React.FC<{frame: number}> = ({ frame }) => (
    <div style={{ position: 'absolute', top: '20%', left: '-10%', fontSize: 400, fontWeight: 900, opacity: 0.03, color: BRAND.primary, transform: 'rotate(-15deg)', fontFamily: BRAND.font }}>
        INSTANTLY
    </div>
);

const Scene1_GridIntro: React.FC = () => {
    const frame = useCurrentFrame();

    const gridColor1 = 'rgba(255, 255, 255, 0.05)';
    const gridColor2 = 'rgba(255, 255, 255, 0.1)';

    const GridBackground = ({ frame }: { frame: number }) => {
        const scale = interpolate(frame, [0, 30], [0.5, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

        return (
            <AbsoluteFill style={{ overflow: 'hidden', opacity }}>
                <div style={{
                    position: 'absolute',
                    width: '200%',
                    height: '200%',
                    top: '-50%',
                    left: '-50%',
                    background: `radial-gradient(circle, ${gridColor1} 0%, transparent 70%)`,
                    backgroundSize: '50px 50px',
                    transform: `scale(${scale})`,
                    opacity: opacity * 0.7,
                    filter: 'blur(2px)'
                }} />
                <div style={{
                    position: 'absolute',
                    width: '200%',
                    height: '200%',
                    top: '-50%',
                    left: '-50%',
                    background: `radial-gradient(circle, ${gridColor2} 0%, transparent 70%)`,
                    backgroundSize: '100px 100px',
                    transform: `scale(${scale * 0.8})`,
                    opacity: opacity * 0.5,
                    filter: 'blur(3px)'
                }} />
            </AbsoluteFill>
        );
    };

    const DepthLayer = ({ frame }: { frame: number }) => {
        const translateZ = interpolate(frame, [0, 30], [-50, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

        return (
            <AbsoluteFill style={{
                opacity,
                transform: `translateZ(${translateZ}px)`,
                filter: 'blur(5px)'
            }}>
                <div style={{
                    position: 'absolute',
                    top: '10%',
                    left: '10%',
                    width: '80%',
                    height: '80%',
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '20px',
                    boxShadow: '0px 0px 20px rgba(0, 0, 0, 0.2)',
                }} />
            </AbsoluteFill>
        );
    };

    const CornerBadge = ({ frame }: { frame: number }) => {
        const translateX = interpolate(frame, [0, 30], [-100, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

        return (
            <div style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                padding: '10px 20px',
                background: 'rgba(255, 255, 255, 0.1)',
                borderRadius: '5px',
                boxShadow: '0px 2px 5px rgba(0, 0, 0, 0.1)',
                transform: `translateX(${translateX}px)`,
                opacity,
                fontFamily: "Outfit, sans-serif",
                fontSize: '14px',
                color: 'white',
                backdropFilter: 'blur(5px)'
            }}>
                Instantly.ai - Sales Engagement & Lead Intelligence
            </div>
        );
    };

    const Particle: React.FC<{ seed: number }> = ({ seed }) => {
        const frame = useCurrentFrame();
        // Use seed for stable random values
        const baseX = (seed * 17) % 100;
        const baseY = (seed * 23) % 100;
        const size = ((seed * 7) % 30) / 10 + 1;
        const baseOpacity = ((seed * 13) % 50) / 100 + 0.1;

        // Animate position slightly based on frame
        const x = baseX + Math.sin(frame * 0.02 + seed) * 2;
        const y = baseY + Math.cos(frame * 0.02 + seed) * 2;
        const opacity = baseOpacity + Math.sin(frame * 0.05 + seed) * 0.1;

        return (
            <div style={{
                position: 'absolute',
                top: `${y}%`,
                left: `${x}%`,
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: 'rgba(255, 255, 255, 0.7)',
                borderRadius: '50%',
                opacity: opacity,
                pointerEvents: 'none',
                filter: 'blur(1px)'
            }} />
        );
    };

    const ParticleLayer = () => {
        const numParticles = 20;
        return (
            <AbsoluteFill style={{ pointerEvents: 'none' }}>
                {Array.from({ length: numParticles }).map((_, i) => (
                    <Particle key={i} seed={i + 1} />
                ))}
            </AbsoluteFill>
        );
    };

    return (
        <AbsoluteFill style={{
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.9) 50%, rgba(0,0,0,1) 100%)',
        }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <CornerBadge frame={frame} />
            <ParticleLayer />
        </AbsoluteFill>
    );
};
const Scene2_ProblemStatement: React.FC = () => {
    const frame = useCurrentFrame();
    const glow = Math.sin(frame * 0.08) * 0.3 + 0.7;
    const subtleRotation = Math.sin(frame * 0.01) * 2;
    const subtleOffset = Math.sin(frame * 0.02) * 5;

    return (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />

            {/* Subtle Particle Effect */}
            <AbsoluteFill style={{ pointerEvents: 'none' }}>
                {Array.from({ length: 20 }, (_, i) => (
                    <div
                        key={i}
                        style={{
                            position: 'absolute',
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            width: 2,
                            height: 2,
                            backgroundColor: 'rgba(255,255,255,0.3)',
                            borderRadius: '50%',
                            opacity: 0.7,
                            animation: `particle ${Math.random() * 5 + 5}s linear infinite`,
                            animationDelay: `${Math.random() * 5}s`,
                        }}
                    />
                ))}
            </AbsoluteFill>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
                <div style={{
                    padding: '50px 80px',
                    borderRadius: 24,
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: `0 0 ${60 * glow}px rgba(255,255,255,0.3)`,
                    transform: `rotate(${subtleRotation}deg) translate(${subtleOffset}px, ${-subtleOffset}px)`, // Subtle movement
                    transition: 'transform 0.3s ease-in-out',
                }}>
                    <BlurText
                        text="Struggling to scale personalized outreach while maintaining inbox deliverability?"
                        frame={frame}
                        mode="chars"
                        animation="slideUp"
                        stagger={2}
                        style={{
                            fontSize: 72,
                            fontWeight: 800,
                            color: '#fff',
                            fontFamily: "Outfit, sans-serif",
                            textAlign: 'center',
                            textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)', // Text shadow for better readability
                        }}
                    />
                </div>
            </div>
            <CornerBadge frame={frame} />

            <style>
                {`
                    @keyframes particle {
                        0% {
                            transform: translateY(0) translateX(0);
                            opacity: 0.7;
                        }
                        50% {
                            opacity: 0.2;
                        }
                        100% {
                            transform: translateY(${Math.random() * 50 - 25}px) translateX(${Math.random() * 50 - 25}px);
                            opacity: 0;
                        }
                    }
                `}
            </style>
        </AbsoluteFill>
    );
};
const Scene3_PainAmplification: React.FC = () => {
    const frame = useCurrentFrame();
    const icons = ['💔', '📉', '⏰', '❌', '😤', '🚫'];

    const containerStyle: React.CSSProperties = {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.6))', // Subtle gradient
        position: 'relative', // For particle positioning
        overflow: 'hidden', // Hide overflowing particles
    };

    const iconContainerStyle = {
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: 20,
        marginBottom: 40,
    };

    const iconStyle = (iconScale: number) => ({
        width: 80,
        height: 80,
        borderRadius: 16,
        background: `#ff444415`,
        border: '1px solid #ff444430',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 36,
        transform: `scale(${iconScale})`,
        boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.2)', // Subtle shadow
        transition: 'transform 0.2s ease-in-out', // Smooth transition
        cursor: 'pointer',
        ':hover': {
            transform: `scale(${iconScale * 1.1})`,
        }
    });

    const textStyle1: React.CSSProperties = {
        fontSize: 64,
        fontWeight: 700,
        color: '#fff',
        fontFamily: "Outfit, sans-serif",
        textAlign: 'center',
        marginBottom: 20,
        textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)', // Text shadow for depth
    };

    const textStyle2: React.CSSProperties = {
        fontSize: 48,
        fontWeight: 500,
        color: 'rgba(255,255,255,0.7)',
        fontFamily: "Outfit, sans-serif",
        textAlign: 'center',
        textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)', // Text shadow for depth
    };

    const Particle = () => {
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = Math.random() * 4 + 2;
        const opacity = Math.random() * 0.3 + 0.1;
        const animationDelay = Math.random() * 5;

        const particleStyle: React.CSSProperties = {
            position: 'absolute',
            top: `${y}%`,
            left: `${x}%`,
            width: `${size}px`,
            height: `${size}px`,
            backgroundColor: 'rgba(255, 255, 255, 0.5)',
            borderRadius: '50%',
            opacity: opacity,
            animation: `float ${Math.random() * 5 + 5}s infinite alternate`,
            animationDelay: `${animationDelay}s`,
            pointerEvents: 'none',
        };

        return <div style={particleStyle} />;
    };

    const numParticles = 20; // Number of particles

    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={containerStyle}>
                {[...Array(numParticles)].map((_, i) => (
                    <Particle key={i} />
                ))}
                <div style={iconContainerStyle}>
                    {icons.map((icon, i) => {
                        const delay = i * 5;
                        const iconScale = spring({ frame: Math.max(0, frame - delay), fps: 30, config: { stiffness: 200, damping: 15 } });
                        return (
                            <div key={i} style={iconStyle(iconScale)}>
                                {icon}
                            </div>
                        );
                    })}
                </div>
                <BlurText text="Most sales teams waste countless hours on manual outreach" frame={frame} mode="words" animation="slideUp" style={textStyle1} />
                <BlurText text="only to land in spam folders with zero results" frame={frame - 30} mode="words" animation="slideUp" style={textStyle2} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};
const Scene4_Transition: React.FC = () => {
    const frame = useCurrentFrame();
    const scale = 1 + Math.sin(frame * 0.06) * 0.05;
    const particleCount = 30;

    return (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />

            {/* Subtle Particle Effect */}
            {Array.from({ length: particleCount }).map((_, i) => {
                const x = Math.sin(frame * 0.02 + i) * 50 + 50;
                const y = Math.cos(frame * 0.03 + i) * 30 + 50;
                const size = (i % 5) + 1;
                const opacity = 0.3 + Math.sin(frame * 0.05 + i) * 0.2;

                return (
                    <div
                        key={i}
                        style={{
                            position: 'absolute',
                            top: `${y}vh`,
                            left: `${x}vw`,
                            width: `${size}px`,
                            height: `${size}px`,
                            backgroundColor: 'rgba(255, 255, 255, 0.5)',
                            borderRadius: '50%',
                            opacity: opacity,
                            pointerEvents: 'none',
                            zIndex: 1,
                            filter: 'blur(1px)'
                        }}
                    />
                );
            })}

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', zIndex: 2 }}>
                <div style={{ transform: `scale(${scale})`, textAlign: 'center', position: 'relative' }}>
                    <BlurText
                        text="There's a better way..."
                        frame={frame}
                        mode="chars"
                        animation="slideUp"
                        style={{
                            fontSize: 56,
                            fontWeight: 600,
                            color: '#fff',
                            fontFamily: "Outfit, sans-serif",
                            textShadow: '0px 4px 8px rgba(0, 0, 0, 0.3)',
                        }}
                    />
                    {/* Subtle Glow Effect */}
                    <div
                        style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '110%',
                            height: '120%',
                            background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 70%)',
                            zIndex: -1,
                            pointerEvents: 'none',
                        }}
                    />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};
const Scene5_BrandReveal: React.FC = () => {
    const frame = useCurrentFrame();
    const logoScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
    const glow = Math.sin(frame * 0.06) * 0.4 + 0.8;
    const textGlow = Math.sin(frame * 0.04) * 0.2 + 0.8;
    const particleOpacity = spring({ frame, fps: 30, from: 0, to: 0.1, config: { stiffness: 50, damping: 10 } });

    return (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />

            {/* Subtle Particles */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                opacity: particleOpacity,
                background: `radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)`
            }}></div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', position: 'relative', zIndex: 1 }}>
                {/* Logo with Enhanced Shadow & Glow */}
                <div style={{
                    transform: `scale(${logoScale})`,
                    marginBottom: 40,
                    filter: `drop-shadow(0 0 ${40 * glow}px ${BRAND.primary})`,
                    transition: 'transform 0.3s ease-in-out',
                    willChange: 'transform'
                }}>
                    <Img
                        src={staticFile(BRAND.logo)}
                        style={{
                            width: 200,
                            height: 200,
                            objectFit: 'contain',
                            boxShadow: `0px 4px 12px rgba(0, 0, 0, 0.3)` // Subtle shadow for depth
                        }}
                    />
                </div>

                {/* Text with Enhanced Glow & Gradient */}
                <BlurText
                    text="Meet Instantly.ai - Sales Engagement & Lead Intelligence"
                    frame={frame - 20}
                    mode="words"
                    animation="slideUp"
                    style={{
                        fontSize: 68,
                        fontWeight: 900,
                        textAlign: 'center',
                        fontFamily: "Outfit, sans-serif",
                        color: '#fff',
                        textShadow: `0 0 ${10 * textGlow}px rgba(255, 255, 255, 0.7)`,
                        background: 'linear-gradient(to bottom, rgba(255,255,255,0.9), rgba(255,255,255,0.7))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}
                />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};
const Scene6_Tagline: React.FC = () => {
    const frame = useCurrentFrame();

    const taglineStyle: React.CSSProperties = {
        fontSize: 48,
        fontWeight: 700,
        color: '#fff',
        fontFamily: "Outfit, sans-serif",
        textAlign: 'center',
        marginBottom: 20,
        textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)', // Subtle shadow
    };

    const subTaglineStyle: React.CSSProperties = {
        fontSize: 36,
        fontWeight: 500,
        color: 'rgba(255,255,255,0.8)',
        fontFamily: "Outfit, sans-serif",
        textAlign: 'center',
        textShadow: '1px 1px 2px rgba(0, 0, 0, 0.2)', // Subtle shadow
    };

    const particleStyle: React.CSSProperties = {
        position: 'absolute',
        width: '4px',
        height: '4px',
        borderRadius: '50%',
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        pointerEvents: 'none',
    };


    const renderParticles = () => {
        const particles = [];
        for (let i = 0; i < 15; i++) {
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const animationDelay = Math.random() * 2;

            particles.push(
                <div
                    key={i}
                    style={{
                        ...particleStyle,
                        left: `${x}vw`,
                        top: `${y}vh`,
                        opacity: interpolate((frame + animationDelay * 30) % 90, [0, 45, 90], [0, 1, 0]),
                        transform: `scale(${interpolate((frame + animationDelay * 30) % 90, [0, 45, 90], [0.5, 1, 0.5])})`,
                    }}
                />
            );
        }
        return particles;
    };


    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <AbsoluteFill style={{overflow: 'hidden'}}>
                {renderParticles()}
            </AbsoluteFill>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', position: 'relative', zIndex: 1 }}>
                <BlurText
                    text="Instantly turns leads into clients with Automated Outreach"
                    frame={frame}
                    mode="words"
                    animation="slideUp"
                    style={taglineStyle}
                />
                <BlurText
                    text="Deliverability Network, Lead Database & CRM"
                    frame={frame - 25}
                    mode="words"
                    animation="slideUp"
                    style={subTaglineStyle}
                />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};
const Scene7_ValueProposition: React.FC = () => {
    const frame = useCurrentFrame();
    const { width, height } = useVideoConfig();
    const glow = Math.sin(frame * 0.08) * 0.3 + 0.7;
    const particleDensity = 0.005; // Adjust for more or fewer particles

    return (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />

            {/* Subtle Particle Effect */}
            {Array.from({ length: Math.floor(particleDensity * width * height) }).map((_, i) => {
                const x = Math.random() * width;
                const y = Math.random() * height;
                const size = Math.random() * 2 + 1;
                const opacity = Math.random() * 0.3 + 0.1;
                const speedX = Math.random() * 0.2 - 0.1;
                const speedY = Math.random() * 0.2 - 0.1;
                const adjustedX = x + Math.sin(frame * 0.02 + i) * speedX * 10;
                const adjustedY = y + Math.cos(frame * 0.02 + i) * speedY * 10;

                return (
                    <div
                        key={i}
                        style={{
                            position: 'absolute',
                            left: adjustedX,
                            top: adjustedY,
                            width: size,
                            height: size,
                            borderRadius: '50%',
                            backgroundColor: 'rgba(255, 255, 255, 0.5)',
                            opacity: opacity,
                            pointerEvents: 'none',
                        }}
                    />
                );
            })}

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
                <div style={{
                    padding: '60px 100px',
                    borderRadius: 28,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    boxShadow: `0 0 ${80 * glow}px rgba(255,255,255,0.25), 0 4px 6px rgba(0, 0, 0, 0.1)`, // Added subtle shadow
                    textAlign: 'center',
                    position: 'relative', // For inner glow
                    overflow: 'hidden', // Clip the inner glow
                }}>
                    {/* Inner Glow Effect */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: `radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)`,
                        zIndex: 0,
                        pointerEvents: 'none',
                    }} />

                    <BlurText
                        text="Find, Contact & Close Your Ideal Clients"
                        frame={frame}
                        mode="words"
                        animation="slideUp"
                        style={{
                            fontSize: 64,
                            fontWeight: 800,
                            color: '#fff',
                            fontFamily: "Outfit, sans-serif",
                            marginBottom: 30,
                            zIndex: 1, // Ensure text is above glow
                            textShadow: '0px 2px 4px rgba(0,0,0,0.3)' // subtle text shadow
                        }}
                    />
                    <BlurText
                        text="The comprehensive platform engineered for sales success"
                        frame={frame - 30}
                        mode="words"
                        animation="slideUp"
                        style={{
                            fontSize: 40,
                            fontWeight: 500,
                            color: 'rgba(255,255,255,0.8)',
                            fontFamily: "Outfit, sans-serif",
                            zIndex: 1, // Ensure text is above glow
                            textShadow: '0px 1px 2px rgba(0,0,0,0.2)' // subtle text shadow
                        }}
                    />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};
const Scene8_Feature1: React.FC = () => {
    const frame = useCurrentFrame();
    const browserScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
    const glowIntensity = interpolate(frame, [0, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 80px' }}>
                <div style={{ flex: '0 0 55%', transform: `scale(${browserScale})` }}>
                    <div style={{ width: 800, height: 500, borderRadius: 12, background: '#1a1a1a', border: '1px solid #333', overflow: 'hidden', position: 'relative', boxShadow: `0 20px 60px rgba(255,255,255,0.2)` }}>
                        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: `radial-gradient(ellipse at center, rgba(255,255,255,${0.1 * glowIntensity}) 0%, rgba(0,0,0,0) 70%)`, pointerEvents: 'none' }} />
                        <div style={{ height: 36, background: '#0d0d0d', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8, zIndex: 1 }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57', boxShadow: '0 0 5px #ff5f57' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e', boxShadow: '0 0 5px #ffbd2e' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41', boxShadow: '0 0 5px #28ca41' }} />
                        </div>
                        <Img src={staticFile(BRAND.heroScreenshot)} style={{ width: '100%', height: 'calc(100% - 36px)', objectFit: 'cover', filter: 'brightness(1.05)' }} />
                        {/* Subtle Particle Overlay */}
                        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                            {Array.from({ length: 15 }, (_, i) => {
                                const x = Math.random() * 100;
                                const y = Math.random() * 100;
                                const size = Math.random() * 2 + 1;
                                const opacity = Math.random() * 0.3 + 0.1;
                                return <div key={i} style={{ position: 'absolute', top: `${y}%`, left: `${x}%`, width: size, height: size, borderRadius: '50%', background: BRAND.primary, opacity, animation: `particle ${Math.random() * 3 + 2}s linear infinite` }} />;
                            })}
                        </div>
                    </div>
                </div>
                <div style={{ flex: '0 0 40%', textAlign: 'left' }}>
                    <BlurText text="Scale Outreach with Unlimited Email Accounts" frame={frame} mode="words" animation="slideUp" style={{ fontSize: 52, fontWeight: 800, color: '#fff', fontFamily: "Outfit, sans-serif", marginBottom: 20, textShadow: '0 4px 8px rgba(0,0,0,0.5)' }} />
                    <BlurText text="Connect unlimited accounts that automatically rotate sending" frame={frame - 20} mode="words" animation="slideUp" style={{ fontSize: 32, color: 'rgba(255,255,255,0.7)', fontFamily: "Outfit, sans-serif", textShadow: '0 2px 4px rgba(0,0,0,0.3)' }} />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};
const Scene9_Feature2: React.FC = () => {
    const frame = useCurrentFrame();
    const browserScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
    const glowIntensity = Math.sin(frame / 30) * 5 + 5; // Subtle pulsing glow

    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 80px' }}>
                <div style={{ flex: '0 0 40%', textAlign: 'right' }}>
                    <BlurText
                        text="Reach Primary Inboxes with Unlimited Deliverability"
                        frame={frame}
                        mode="words"
                        animation="slideUp"
                        style={{
                            fontSize: 52,
                            fontWeight: 800,
                            color: '#fff',
                            fontFamily: "Outfit, sans-serif",
                            marginBottom: 20,
                            textShadow: `0 0 ${glowIntensity}px rgba(255,255,255,0.8)` // Add glow to text
                        }}
                    />
                    <BlurText
                        text="Enterprise-grade network ensures messages reach prospects"
                        frame={frame - 20}
                        mode="words"
                        animation="slideUp"
                        style={{
                            fontSize: 32,
                            color: 'rgba(255,255,255,0.7)',
                            fontFamily: "Outfit, sans-serif",
                        }}
                    />
                </div>
                <div style={{ flex: '0 0 55%', transform: `scale(${browserScale})` }}>
                    <div style={{
                        width: 800,
                        height: 500,
                        borderRadius: 12,
                        background: 'linear-gradient(to bottom, #222, #1a1a1a)', // Gradient background
                        border: '1px solid #333',
                        overflow: 'hidden',
                        boxShadow: `0 20px 60px rgba(255,255,255,0.2)`, // Softened shadow
                        position: 'relative', // For particle positioning
                    }}>
                        {/* Subtle Particles */}
                        {[...Array(5)].map((_, i) => {
                            const particleX = Math.sin(frame * 0.05 + i) * 40 + 40;
                            const particleY = Math.cos(frame * 0.07 + i) * 20 + 50;
                            const particleSize = Math.sin(frame * 0.1 + i) * 2 + 3;

                            return (
                                <div
                                    key={i}
                                    style={{
                                        position: 'absolute',
                                        top: `${particleY}%`,
                                        left: `${particleX}%`,
                                        width: particleSize,
                                        height: particleSize,
                                        borderRadius: '50%',
                                        background: 'rgba(255,255,255,0.15)',
                                        pointerEvents: 'none',
                                    }}
                                />
                            );
                        })}
                        <div style={{ height: 36, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(5px)', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8 }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57', boxShadow: '0 0 5px #ff5f57' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e', boxShadow: '0 0 5px #ffbd2e' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41', boxShadow: '0 0 5px #28ca41' }} />
                        </div>
                        <Img src={staticFile(BRAND.heroScreenshot)} style={{ width: '100%', height: 'calc(100% - 36px)', objectFit: 'cover', filter: 'brightness(1.05)' }} />
                    </div>
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};
const Scene10_Feature3: React.FC = () => {
    const frame = useCurrentFrame();
    const browserScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
    const glowRadius = interpolate(frame, [0, 30, 60], [0, 10, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 80px' }}>
                <div style={{ flex: '0 0 55%', transform: `scale(${browserScale})` }}>
                    <div style={{
                        width: 800, height: 500, borderRadius: 12, background: '#1a1a1a', border: '1px solid #333', overflow: 'hidden',
                        boxShadow: `0 20px 60px rgba(255,255,255,0.2)`,
                        position: 'relative',
                    }}>
                        <div style={{ height: 36, background: '#0d0d0d', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8, zIndex: 1 }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57', boxShadow: '0 0 5px #ff5f57' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e', boxShadow: '0 0 5px #ffbd2e' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41', boxShadow: '0 0 5px #28ca41' }} />
                        </div>
                        <Img src={staticFile(BRAND.heroScreenshot)} style={{ width: '100%', height: 'calc(100% - 36px)', objectFit: 'cover' }} />
                        {/* Subtle Particle Overlay */}
                        <Particles frame={frame} count={50} color="rgba(255,255,255,0.05)" />
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            background: 'radial-gradient(ellipse at center, rgba(255,255,255,0.05) 0%, rgba(0,0,0,0) 70%)',
                            pointerEvents: 'none',
                        }} />
                    </div>
                    {/* Subtle Glow Effect */}
                    <div style={{
                        position: 'absolute',
                        top: -glowRadius,
                        left: -glowRadius,
                        width: 800 + 2 * glowRadius,
                        height: 500 + 2 * glowRadius,
                        borderRadius: 12 + glowRadius,
                        background: `radial-gradient(circle, rgba(255,255,255,0.15), transparent)`,
                        pointerEvents: 'none',
                        zIndex: -1,
                        transform: `translateX(${spring({ frame, fps: 30, config: { stiffness: 50, damping: 10 } })}px) translateY(${spring({ frame, fps: 30, config: { stiffness: 50, damping: 10 } })}px)`
                    }} />
                </div>
                <div style={{ flex: '0 0 40%', textAlign: 'left' }}>
                    <BlurText text="Find Warm Leads with Advanced Filters & Buying Signals" frame={frame} mode="words" animation="slideUp" style={{ fontSize: 52, fontWeight: 800, color: '#fff', fontFamily: "Outfit, sans-serif", marginBottom: 20, textShadow: '0 4px 8px rgba(0,0,0,0.5)' }} />
                    <BlurText text="Identify prospects based on technologies, headcount, and revenue" frame={frame - 20} mode="words" animation="slideUp" style={{ fontSize: 32, color: 'rgba(255,255,255,0.7)', fontFamily: "Outfit, sans-serif", textShadow: '0 2px 4px rgba(0,0,0,0.3)' }} />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Particles: React.FC<{ frame: number; count: number; color: string }> = ({ frame, count, color }) => {
    const particles = useMemo(() => {
        return Array.from({ length: count }).map(() => ({
            x: Math.random() * 800,
            y: Math.random() * 500,
            size: Math.random() * 2,
            speedX: (Math.random() - 0.5) * 0.5,
            speedY: (Math.random() - 0.5) * 0.5,
        }));
    }, [count]);

    return (
        <div style={{ position: 'absolute', top: 36, left: 0, width: '100%', height: 'calc(100% - 36px)', pointerEvents: 'none' }}>
            {particles.map((particle, index) => {
                const animatedX = spring({ frame: frame + index * 10, fps: 30, config: { stiffness: 20, damping: 7 } });
                const animatedY = spring({ frame: frame + index * 10, fps: 30, config: { stiffness: 20, damping: 7 } });

                return (
                    <div
                        key={index}
                        style={{
                            position: 'absolute',
                            left: particle.x + animatedX % 800,
                            top: particle.y + animatedY % 500,
                            width: particle.size,
                            height: particle.size,
                            borderRadius: '50%',
                            background: color,
                            opacity: 0.7,
                        }}
                    />
                );
            })}
        </div>
    );
};
const Scene11_Feature4: React.FC = () => {
    const frame = useCurrentFrame();
    const browserScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
    const glowIntensity = interpolate(frame, [0, 30, 60], [0, 0.5, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 80px' }}>
                <div style={{ flex: '0 0 40%', textAlign: 'right' }}>
                    <BlurText
                        text="Enrich and Personalize Leads with AI Prompts"
                        frame={frame}
                        mode="words"
                        animation="slideUp"
                        style={{
                            fontSize: 52,
                            fontWeight: 800,
                            color: '#fff',
                            fontFamily: 'Outfit, sans-serif',
                            marginBottom: 20,
                            textShadow: '0 4px 8px rgba(0,0,0,0.5)',
                        }}
                    />
                    <BlurText
                        text="Craft personalized messaging and entire sequences for each prospect"
                        frame={frame - 20}
                        mode="words"
                        animation="slideUp"
                        style={{
                            fontSize: 32,
                            color: 'rgba(255,255,255,0.7)',
                            fontFamily: 'Outfit, sans-serif',
                            textShadow: '0 2px 4px rgba(0,0,0,0.3)',
                        }}
                    />
                </div>
                <div style={{ flex: '0 0 55%', transform: `scale(${browserScale})` }}>
                    <div style={{
                        width: 800,
                        height: 500,
                        borderRadius: 12,
                        background: '#1a1a1a',
                        border: '1px solid #333',
                        overflow: 'hidden',
                        boxShadow: `0 20px 60px rgba(0,0,0,0.5)`,
                        position: 'relative',
                    }}>
                        <div style={{
                            height: 36,
                            background: 'linear-gradient(to bottom, #222, #0d0d0d)',
                            display: 'flex',
                            alignItems: 'center',
                            padding: '0 12px',
                            gap: 8,
                            borderBottom: '1px solid #333',
                        }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57', boxShadow: '0 0 5px rgba(255, 95, 87, 0.7)' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e', boxShadow: '0 0 5px rgba(255, 189, 46, 0.7)' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41', boxShadow: '0 0 5px rgba(40, 202, 65, 0.7)' }} />
                        </div>
                        <Img src={staticFile(BRAND.heroScreenshot)} style={{ width: '100%', height: 'calc(100% - 36px)', objectFit: 'cover', filter: 'brightness(1.05)' }} />
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            background: `rgba(255, 255, 255, ${glowIntensity})`,
                            pointerEvents: 'none',
                            mixBlendMode: 'soft-light',
                        }} />
                    </div>
                    <Particles frame={frame} count={50} color={BRAND.primary} />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene12_Feature5: React.FC = () => {
    const frame = useCurrentFrame();
    const browserScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
    const glowIntensity = Math.sin(frame / 30) * 5 + 5; // Subtle pulsating glow

    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 80px' }}>
                <div style={{ flex: '0 0 55%', transform: `scale(${browserScale})` }}>
                    <div style={{ width: 800, height: 500, borderRadius: 12, background: '#1a1a1a', border: '1px solid #333', overflow: 'hidden', 
                                boxShadow: `0 20px 60px rgba(255,255,255,0.2), 0 0 ${glowIntensity}px rgba(255,255,255,0.3)` }}> {/* Added glow */}
                        <div style={{ height: 36, background: 'linear-gradient(to bottom, #1a1a1a, #0d0d0d)', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8 }}> {/* Gradient on browser tab */}
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57', boxShadow: '0 0 5px #ff5f57' }} /> {/* Added shadow */}
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e', boxShadow: '0 0 5px #ffbd2e' }} /> {/* Added shadow */}
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41', boxShadow: '0 0 5px #28ca41' }} /> {/* Added shadow */}
                        </div>
                        <div style={{ position: 'relative', width: '100%', height: 'calc(100% - 36px)', overflow: 'hidden' }}>
                            <Img src={staticFile(BRAND.heroScreenshot)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.02)', filter: 'brightness(1.05)' }} /> {/* Subtle zoom and brightness */}
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to bottom, rgba(0,0,0,0), rgba(0,0,0,0.2))' }} /> {/* Subtle vignette */}
                            {/* Subtle particle effect */}
                            <Particles frame={frame} count={5} color={BRAND.primary} />
                        </div>
                    </div>
                </div>
                <div style={{ flex: '0 0 40%', textAlign: 'left' }}>
                    <BlurText text="Drive More Replies with AI-Powered Optimization" frame={frame} mode="words" animation="slideUp" style={{ fontSize: 52, fontWeight: 800, color: '#fff', fontFamily: "Outfit, sans-serif", marginBottom: 20, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }} /> {/* Added text shadow */}
                    <BlurText text="A/Z testing with unlimited variations to maximize performance" frame={frame - 20} mode="words" animation="slideUp" style={{ fontSize: 32, color: 'rgba(255,255,255,0.7)', fontFamily: "Outfit, sans-serif", textShadow: '0 1px 2px rgba(0,0,0,0.2)' }} /> {/* Added text shadow */}
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene13_Feature6: React.FC = () => {
    const frame = useCurrentFrame();
    const browserScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
    const glowRadius = spring({ frame, fps: 30, from: 0, to: 10, config: { stiffness: 50, damping: 5 } });
    const particleOpacity = interpolate(frame, [0, 30, 60], [0, 0.2, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />

            {/* Subtle Particle Overlay */}
            <AbsoluteFill style={{ pointerEvents: 'none' }}>
                {Array.from({ length: 20 }).map((_, i) => {
                    const x = Math.random() * 100;
                    const y = Math.random() * 100;
                    const size = Math.random() * 3 + 1;
                    const delay = Math.random() * 50;
                    const particleFrame = frame + delay;
                    const opacity = interpolate(particleFrame, [0, 60], [0, 0.15], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

                    return (
                        <div
                            key={i}
                            style={{
                                position: 'absolute',
                                left: `${x}%`,
                                top: `${y}%`,
                                width: size,
                                height: size,
                                borderRadius: '50%',
                                backgroundColor: 'rgba(255, 255, 255, 0.5)',
                                opacity: opacity,
                                filter: `blur(${size / 2}px)`,
                                animation: `particleFade 5s infinite alternate`,
                            }}
                        />
                    );
                })}
            </AbsoluteFill>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 80px' }}>
                <div style={{ flex: '0 0 40%', textAlign: 'right' }}>
                    <BlurText
                        text="Optimize for Revenue with Campaign Pipeline Analytics"
                        frame={frame}
                        mode="words"
                        animation="slideUp"
                        style={{
                            fontSize: 52,
                            fontWeight: 800,
                            color: '#fff',
                            fontFamily: "Outfit, sans-serif",
                            marginBottom: 20,
                            textShadow: `0 0 ${glowRadius}px rgba(255,255,255,0.7)`
                        }}
                    />
                    <BlurText
                        text="Track opportunities, conversions, and actual revenue generated"
                        frame={frame - 20}
                        mode="words"
                        animation="slideUp"
                        style={{ fontSize: 32, color: 'rgba(255,255,255,0.7)', fontFamily: "Outfit, sans-serif", textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}
                    />
                </div>
                <div style={{ flex: '0 0 55%', transform: `scale(${browserScale})` }}>
                    <div style={{
                        width: 800,
                        height: 500,
                        borderRadius: 12,
                        background: '#1a1a1a',
                        border: '1px solid #333',
                        overflow: 'hidden',
                        boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 20px ${BRAND.primary}20`,
                        transition: 'box-shadow 0.3s ease-in-out',
                    }}>
                        <div style={{ height: 36, background: 'linear-gradient(to bottom, #222, #0d0d0d)', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8, borderBottom: '1px solid #333' }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57', boxShadow: '0 0 5px #ff5f57' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e', boxShadow: '0 0 5px #ffbd2e' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41', boxShadow: '0 0 5px #28ca41' }} />
                        </div>
                        <Img src={staticFile(BRAND.heroScreenshot)} style={{ width: '100%', height: 'calc(100% - 36px)', objectFit: 'cover', filter: 'brightness(0.95)' }} />
                    </div>
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};
const Scene14_Feature7: React.FC = () => {
    const frame = useCurrentFrame();
    const browserScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
    const glowOpacity = interpolate(frame, [0, 30], [0, 0.3], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 80px' }}>
                <div style={{ flex: '0 0 55%', transform: `scale(${browserScale})` }}>
                    <div style={{
                        width: 800, height: 500, borderRadius: 12, background: '#1a1a1a', border: '1px solid #333', overflow: 'hidden',
                        boxShadow: `0 20px 60px rgba(0,0,0,0.5)`, // Deeper shadow
                        position: 'relative',
                    }}>
                        {/* Subtle glow effect */}
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            background: `radial-gradient(circle, ${BRAND.primary}20, transparent 70%)`,
                            opacity: glowOpacity,
                            pointerEvents: 'none',
                        }} />
                        <div style={{ height: 36, background: '#0d0d0d', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8, borderBottom: '1px solid #222' }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57', boxShadow: '0 0 5px #ff5f5750' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e', boxShadow: '0 0 5px #ffbd2e50' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41', boxShadow: '0 0 5px #28ca4150' }} />
                        </div>
                        <Img src={staticFile(BRAND.heroScreenshot)} style={{ width: '100%', height: 'calc(100% - 36px)', objectFit: 'cover', transition: 'transform 0.3s ease-in-out', transform: `scale(1.02)` }} />
                    </div>
                </div>
                <div style={{ flex: '0 0 40%', textAlign: 'left' }}>
                    <BlurText text="Eliminate Guesswork with Instantly Sales Accelerator" frame={frame} mode="words" animation="slideUp" style={{ fontSize: 52, fontWeight: 800, color: '#fff', fontFamily: "Outfit, sans-serif", marginBottom: 20, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }} />
                    <BlurText text="50+ SOPs, 600+ templates, and 200+ proven strategies" frame={frame - 20} mode="words" animation="slideUp" style={{ fontSize: 32, color: 'rgba(255,255,255,0.7)', fontFamily: "Outfit, sans-serif", textShadow: '0 1px 2px rgba(0,0,0,0.2)' }} />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};
const Scene15_Feature8: React.FC = () => {
    const frame = useCurrentFrame();
    const phoneScale = spring({ frame, fps: 30, config: { stiffness: 80, damping: 12 } });
    const subtleRotation = spring({ frame, fps: 30, config: { stiffness: 20, damping: 8 } });

    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ transform: `scale(${phoneScale}) rotate(${subtleRotation * 0.2}deg)`, marginBottom: 40, position: 'relative' }}>
                    {/* Subtle Particle Effect */}
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                        {Array.from({ length: 5 }, (_, i) => (
                            <div
                                key={i}
                                style={{
                                    position: 'absolute',
                                    top: `${Math.random() * 100}%`,
                                    left: `${Math.random() * 100}%`,
                                    width: 2,
                                    height: 2,
                                    borderRadius: '50%',
                                    background: BRAND.primary,
                                    opacity: 0.3 + Math.random() * 0.3,
                                    animation: `particle ${2 + Math.random() * 3}s linear infinite`,
                                }}
                            />
                        ))}
                    </div>
                    <style>
                        {`
                            @keyframes particle {
                                0% { transform: translateY(0) translateX(0); }
                                100% { transform: translateY(${Math.random() * 20 - 10}px) translateX(${Math.random() * 20 - 10}px); }
                            }
                        `}
                    </style>
                    <div style={{ width: 280, height: 560, borderRadius: 40, background: '#1a1a1a', border: '4px solid #333', padding: 12, boxShadow: `0 20px 60px rgba(0,0,0,0.5), 0 0 20px ${BRAND.primary}20` }}>
                        <div style={{ width: 60, height: 6, background: '#333', borderRadius: 3, margin: '0 auto 12px', boxShadow: '0 2px 4px rgba(0,0,0,0.3)' }} />
                        <div style={{ background: 'linear-gradient(to bottom, #0d0d0d, #1a1a1a)', borderRadius: 28, height: 'calc(100% - 18px)', padding: 16, overflow: 'hidden', boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.4)' }}>
                            <div style={{ width: 50, height: 50, borderRadius: '50%', background: BRAND.primary, margin: '20px auto', boxShadow: `0 0 10px ${BRAND.primary}70` }} />
                            <div style={{ width: '80%', height: 12, background: '#333', borderRadius: 4, margin: '16px auto', boxShadow: '0 1px 3px rgba(0,0,0,0.3)' }} />
                            <div style={{ width: '60%', height: 8, background: '#222', borderRadius: 4, margin: '8px auto', boxShadow: '0 1px 2px rgba(0,0,0,0.2)' }} />
                            <div style={{ width: '90%', height: 8, background: '#222', borderRadius: 4, margin: '8px auto', boxShadow: '0 1px 2px rgba(0,0,0,0.2)' }} />
                        </div>
                    </div>
                </div>
                <BlurText text="See why thousands of agencies, sellers, freelancers, and teams love Instantly" frame={frame - 15} mode="words" animation="slideUp" style={{ fontSize: 52, fontWeight: 800, color: '#fff', fontFamily: "Outfit, sans-serif", textAlign: 'center', marginBottom: 15, textShadow: '0 2px 4px rgba(0,0,0,0.3)' }} />
                <BlurText text="Join the community of sales professionals winning at scale" frame={frame - 35} mode="words" animation="slideUp" style={{ fontSize: 32, color: 'rgba(255,255,255,0.7)', fontFamily: "Outfit, sans-serif", textAlign: 'center', textShadow: '0 1px 2px rgba(0,0,0,0.2)' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};
const Scene16_SocialProofStats: React.FC = () => {
    const frame = useCurrentFrame();
    const icons = ['👥', '🏆', '💼', '📈', '⭐', '🎯'];

    return (
        <AbsoluteFill style={{
            background: 'linear-gradient(to bottom, #1a1a1a, #000000)',
            overflow: 'hidden',
        }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
            }}>
                {Array.from({ length: 50 }, (_, i) => {
                    const x = Math.random() * 100;
                    const y = Math.random() * 100;
                    const size = Math.random() * 3 + 1;
                    const opacity = Math.random() * 0.3 + 0.1;
                    const animationDelay = Math.random() * 5;

                    const animatedY = interpolate((frame + animationDelay * 30) % 150, [0, 75, 150], [y, y - 5, y]);
                    const animatedOpacity = interpolate((frame + animationDelay * 30) % 150, [0, 75, 150], [opacity, opacity + 0.1, opacity]);
                    return (
                        <div
                            key={i}
                            style={{
                                position: 'absolute',
                                top: `${animatedY}%`,
                                left: `${x}%`,
                                width: `${size}px`,
                                height: `${size}px`,
                                borderRadius: '50%',
                                backgroundColor: BRAND.primary,
                                opacity: animatedOpacity,
                                pointerEvents: 'none',
                            }}
                        />
                    );
                })}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', zIndex: 1 }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 25, marginBottom: 50 }}>
                    {icons.map((icon, i) => {
                        const delay = i * 8;
                        const iconScale = spring({ frame: Math.max(0, frame - delay), fps: 30, config: { stiffness: 180, damping: 15 } });
                        return (
                            <div
                                key={i}
                                style={{
                                    width: 100,
                                    height: 100,
                                    borderRadius: 20,
                                    background: `rgba(255, 255, 255, 0.1)`,
                                    border: `1px solid rgba(255, 255, 255, 0.2)`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: 42,
                                    transform: `scale(${iconScale})`,
                                    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.3)',
                                    backdropFilter: 'blur(5px)',
                                    WebkitBackdropFilter: 'blur(5px)',
                                }}
                            >
                                {icon}
                            </div>
                        );
                    })}
                </div>
                <BlurText
                    text="Thousands of professionals trust Instantly.ai"
                    frame={frame}
                    mode="words"
                    animation="slideUp"
                    style={{
                        fontSize: 56,
                        fontWeight: 800,
                        color: '#fff',
                        fontFamily: "Outfit, sans-serif",
                        textAlign: 'center',
                        marginBottom: 20,
                        textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)',
                    }}
                />
                <BlurText
                    text="to scale their outreach and close more deals"
                    frame={frame - 25}
                    mode="words"
                    animation="slideUp"
                    style={{
                        fontSize: 40,
                        color: 'rgba(255,255,255,0.8)',
                        fontFamily: "Outfit, sans-serif",
                        textAlign: 'center',
                        textShadow: '1px 1px 2px rgba(0, 0, 0, 0.5)',
                    }}
                />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};
const Scene17_Testimonial: React.FC = () => {
    const frame = useCurrentFrame();
    const glow = Math.sin(frame * 0.06) * 0.3 + 0.7;
    const subtleGlow = Math.sin(frame * 0.04) * 1 + 1;
    const particleOpacity = Math.sin(frame * 0.08) * 0.2 + 0.3;

    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            {/* Subtle Particles */}
            <AbsoluteFill style={{ pointerEvents: 'none' }}>
                {Array.from({ length: 20 }).map((_, i) => {
                    const x = Math.sin(frame * 0.02 + i) * 500 + 500;
                    const y = Math.cos(frame * 0.03 + i) * 300 + 300;
                    const size = (i % 5) + 2;
                    return (
                        <div
                            key={i}
                            style={{
                                position: 'absolute',
                                left: x,
                                top: y,
                                width: size,
                                height: size,
                                borderRadius: '50%',
                                background: BRAND.primary,
                                opacity: particleOpacity,
                                filter: 'blur(2px)',
                            }}
                        />
                    );
                })}
            </AbsoluteFill>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '0 100px' }}>
                <div style={{
                    padding: '50px 70px',
                    borderRadius: 25,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    boxShadow: `0 0 ${70 * glow}px ${BRAND.primary}25`,
                    textAlign: 'center',
                    maxWidth: 1000,
                    position: 'relative',
                    overflow: 'hidden', // Clip the gradient
                }}>
                    {/* Subtle Gradient Overlay */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: `radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%)`,
                        zIndex: 0,
                        pointerEvents: 'none',
                    }} />
                    <BlurText
                        text="'Instantly.ai transformed our entire sales process'"
                        frame={frame}
                        mode="words"
                        animation="slideUp"
                        style={{
                            fontSize: 48,
                            fontWeight: 700,
                            color: '#fff',
                            fontFamily: "Outfit, sans-serif",
                            marginBottom: 25,
                            textShadow: `0 0 ${subtleGlow * 2}px ${BRAND.primary}50`,
                            position: 'relative',
                            zIndex: 1,
                        }}
                    />
                    <BlurText
                        text="From manual chaos to automated success"
                        frame={frame - 30}
                        mode="words"
                        animation="slideUp"
                        style={{
                            fontSize: 36,
                            color: 'rgba(255,255,255,0.75)',
                            fontFamily: "Outfit, sans-serif",
                            position: 'relative',
                            zIndex: 1,
                        }}
                    />
                    {/* Subtle Inner Shadow */}
                    <div style={{
                        position: 'absolute',
                        top: 5,
                        left: 5,
                        width: 'calc(100% - 10px)',
                        height: 'calc(100% - 10px)',
                        borderRadius: 20,
                        boxShadow: 'inset 0 0 20px rgba(0,0,0,0.2)',
                        pointerEvents: 'none',
                        zIndex: 0,
                    }} />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};
const Scene18_Results: React.FC = () => {
    const frame = useCurrentFrame();
    const scale = 1 + Math.sin(frame * 0.05) * 0.03;
    const glowIntensity = Math.sin(frame * 0.02) * 5;

    return (
        <AbsoluteFill style={{
            background: 'radial-gradient(ellipse at center, rgba(30,30,40,0.9) 0%, rgba(10,10,20,1) 100%)',
            overflow: 'hidden',
        }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />

            {/* Subtle Particle Effect */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                {Array.from({ length: 20 }).map((_, i) => {
                    const particleX = Math.sin(frame * 0.01 * (i + 1)) * 50 + 50;
                    const particleY = Math.cos(frame * 0.015 * (i + 1)) * 50 + 50;
                    const particleSize = (i % 3) + 1;
                    const particleOpacity = 0.3 + Math.sin(frame * 0.03 * (i + 1)) * 0.2;

                    return (
                        <div
                            key={i}
                            style={{
                                position: 'absolute',
                                top: `${particleY}%`,
                                left: `${particleX}%`,
                                width: `${particleSize}px`,
                                height: `${particleSize}px`,
                                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                                borderRadius: '50%',
                                opacity: particleOpacity,
                                transform: `translate(-50%, -50%)`,
                                filter: 'blur(1px)',
                            }}
                        />
                    );
                })}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', position: 'relative', zIndex: 1 }}>
                <div style={{ transform: `scale(${scale})`, textAlign: 'center', textShadow: `0 0 ${glowIntensity}px rgba(255,255,255,0.5)` }}>
                    <BlurText
                        text="Measurable results, guaranteed deliverability"
                        frame={frame}
                        mode="words"
                        animation="slideUp"
                        style={{
                            fontSize: 52,
                            fontWeight: 700,
                            color: '#fff',
                            fontFamily: "Outfit, sans-serif",
                            marginBottom: 25,
                            textShadow: '0px 4px 6px rgba(0,0,0,0.3)',
                        }}
                    />
                    <BlurText
                        text="Revenue-focused analytics, not vanity metrics"
                        frame={frame - 25}
                        mode="words"
                        animation="slideUp"
                        style={{
                            fontSize: 38,
                            color: 'rgba(255,255,255,0.8)',
                            fontFamily: "Outfit, sans-serif",
                            textShadow: '0px 2px 4px rgba(0,0,0,0.2)',
                        }}
                    />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};
const Scene19_FinalCTA: React.FC = () => {
    const frame = useCurrentFrame();
    const glow = Math.sin(frame * 0.08) * 0.4 + 0.8;
    const particleOpacity = Math.sin(frame * 0.05) * 0.2 + 0.3;

    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />

            {/* Subtle Particle Effect */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
            }}>
                {Array.from({ length: 15 }, (_, i) => (
                    <div
                        key={i}
                        style={{
                            position: 'absolute',
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            width: '4px',
                            height: '4px',
                            borderRadius: '50%',
                            background: BRAND.primary,
                            opacity: particleOpacity,
                            transform: `translate(-50%, -50%) scale(${Math.random() * 0.8 + 0.2})`,
                            animation: `particle ${Math.random() * 3 + 2}s linear infinite`,
                        }}
                    />
                ))}
            </div>

            <style>
                {`
                    @keyframes particle {
                        0% { transform: translate(-50%, -50%) scale(0.2); opacity: 0; }
                        50% { opacity: ${particleOpacity}; }
                        100% { transform: translate(-50%, -50%) scale(1); opacity: 0; }
                    }
                `}
            </style>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
                <div style={{
                    padding: '60px 90px',
                    borderRadius: 30,
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    boxShadow: `0 0 ${90 * glow}px ${BRAND.primary}30, 0 4px 6px rgba(0,0,0,0.1), 0 1px 3px rgba(0,0,0,0.08)`, // Added subtle shadow
                    textAlign: 'center',
                    position: 'relative', // For inner glow
                    overflow: 'hidden', // Hide overflow from inner glow
                }}>
                    {/* Inner Glow Effect */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: `radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)`,
                        zIndex: 0,
                        pointerEvents: 'none',
                    }} />

                    <BlurText
                        text="Ready to turn leads into clients instantly?"
                        frame={frame}
                        mode="words"
                        animation="slideUp"
                        style={{
                            fontSize: 56,
                            fontWeight: 800,
                            color: '#fff',
                            fontFamily: "Outfit, sans-serif",
                            marginBottom: 30,
                            textShadow: '0 2px 4px rgba(0,0,0,0.2)', // Added text shadow
                            zIndex: 1, // Ensure text is above glow
                            position: 'relative'
                        }}
                    />
                    <BlurText
                        text="Join thousands of sales professionals winning with Instantly.ai"
                        frame={frame - 25}
                        mode="words"
                        animation="slideUp"
                        style={{
                            fontSize: 38,
                            color: 'rgba(255,255,255,0.8)',
                            fontFamily: "Outfit, sans-serif",
                            textShadow: '0 1px 2px rgba(0,0,0,0.15)', // Added text shadow
                            zIndex: 1, // Ensure text is above glow
                            position: 'relative'
                        }}
                    />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};
const Scene20_CTAButton: React.FC = () => {
    const frame = useCurrentFrame();
    const buttonScale = 1 + Math.sin(frame * 0.15) * 0.05;
    const glow = Math.sin(frame * 0.1) * 0.5 + 1;
    const particleOpacity = Math.abs(Math.sin(frame * 0.05)) * 0.3;

    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />

            {/* Subtle Particles */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                {Array.from({ length: 15 }).map((_, i) => {
                    const x = Math.sin(frame * 0.02 + i) * 50 + 50;
                    const y = Math.cos(frame * 0.03 + i) * 40 + 50;
                    const size = (i % 5) + 2;
                    return (
                        <div
                            key={i}
                            style={{
                                position: 'absolute',
                                top: `${y}%`,
                                left: `${x}%`,
                                width: size,
                                height: size,
                                borderRadius: '50%',
                                backgroundColor: BRAND.primary,
                                opacity: particleOpacity,
                                transform: `translate(-50%, -50%)`,
                                filter: 'blur(1px)',
                            }}
                        />
                    );
                })}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{
                    transform: `scale(${buttonScale})`,
                    padding: '40px 80px',
                    borderRadius: 25,
                    background: `linear-gradient(135deg, ${BRAND.primary}40, ${BRAND.primary}20)`,
                    border: `2px solid ${BRAND.primary}60`,
                    boxShadow: `0 0 ${50 * glow}px ${BRAND.primary}50, 0 4px 6px rgba(0, 0, 0, 0.2)`, // Added subtle shadow
                    marginBottom: 30,
                    transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out', // Smooth transitions
                    cursor: 'pointer', // Indicate it's clickable
                    willChange: 'transform, box-shadow', // Optimize for animation
                }}>
                    <BlurText
                        text="Get Started"
                        frame={frame}
                        mode="chars"
                        animation="slideUp"
                        style={{
                            fontSize: 64,
                            fontWeight: 900,
                            color: '#fff',
                            fontFamily: "Outfit, sans-serif",
                            textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)', // Added text shadow
                        }}
                    />
                </div>
                <BlurText
                    text="Start your free trial today"
                    frame={frame - 20}
                    mode="words"
                    animation="slideUp"
                    style={{
                        fontSize: 36,
                        color: 'rgba(255,255,255,0.8)',
                        fontFamily: "Outfit, sans-serif",
                        textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)', // Added text shadow
                    }}
                />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};
const Scene21_URLDisplay: React.FC = () => {
    const frame = useCurrentFrame();
    const glow = Math.sin(frame * 0.07) * 0.4 + 0.8;
    const particleCount = 50;

    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />

            {/* Subtle Particle Overlay */}
            <AbsoluteFill style={{ pointerEvents: 'none' }}>
                {Array.from({ length: particleCount }).map((_, i) => {
                    const x = Math.sin(frame * 0.02 + i) * 50 + 50;
                    const y = Math.cos(frame * 0.03 + i) * 30 + 50;
                    const size = (Math.sin(frame * 0.05 + i) + 1) * 2;
                    const opacity = (Math.cos(frame * 0.04 + i) + 1) * 0.2;

                    return (
                        <div
                            key={i}
                            style={{
                                position: 'absolute',
                                top: `${y}vh`,
                                left: `${x}vw`,
                                width: size,
                                height: size,
                                borderRadius: '50%',
                                background: BRAND.primary,
                                opacity: opacity,
                                filter: 'blur(2px)',
                                transform: `translate(-50%, -50%)`,
                            }}
                        />
                    );
                })}
            </AbsoluteFill>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', position: 'relative', zIndex: 2 }}>
                <div style={{
                    padding: '40px 60px',
                    borderRadius: 20,
                    background: 'rgba(255,255,255,0.05)', // Slightly brighter background
                    border: '1px solid rgba(255,255,255,0.15)', // Slightly stronger border
                    boxShadow: `0 4px 12px rgba(0,0,0,0.2), 0 0 ${60 * glow}px rgba(255,255,255,0.2)`, // Enhanced shadow and glow
                    marginBottom: 30,
                    position: 'relative', // For inner glow
                }}>
                    {/* Inner Glow */}
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        borderRadius: 20,
                        boxShadow: `inset 0 0 30px rgba(255,255,255,0.15)`, // Subtle inner glow
                        pointerEvents: 'none',
                    }} />
                    <BlurText text="https://instantly.ai/" frame={frame} mode="chars" animation="slideUp" stagger={3} style={{ fontSize: 72, fontWeight: 800, color: '#fff', fontFamily: "Outfit, sans-serif" }} />
                </div>
                <BlurText text="Visit now to transform your sales process" frame={frame - 35} mode="words" animation="slideUp" style={{ fontSize: 36, color: 'rgba(255,255,255,0.8)', fontFamily: "Outfit, sans-serif", textAlign: 'center', textShadow: '0 2px 4px rgba(0,0,0,0.3)' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};
const Scene22_FinalHold: React.FC = () => {
    const frame = useCurrentFrame();
    const logoScale = 1 + Math.sin(frame * 0.04) * 0.02;
    const glow = Math.sin(frame * 0.06) * 0.3 + 0.9;
    const subtleRotation = Math.sin(frame * 0.01) * 2;
    const particleOpacity = Math.sin(frame * 0.05) * 0.2 + 0.1;

    return (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />

            {/* Subtle Particle Overlay */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                opacity: particleOpacity,
                background: `radial-gradient(circle, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0) 70%)`,
            }} />

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                background: 'linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.3))', // Subtle gradient
            }}>
                {/* Logo with Enhanced Glow and Shadow */}
                <div style={{
                    transform: `scale(${logoScale}) rotate(${subtleRotation}deg)`,
                    marginBottom: 40,
                    filter: `drop-shadow(0 0 ${40 * glow}px ${BRAND.primary})`,
                    transition: 'transform 0.3s ease-in-out',
                }}>
                    <Img
                        src={staticFile(BRAND.logo)}
                        style={{
                            width: 160,
                            height: 160,
                            objectFit: 'contain',
                            boxShadow: `0px 5px 20px rgba(0, 0, 0, 0.5)`, // Added subtle shadow
                            borderRadius: '50%', // Make it circular
                        }}
                    />
                </div>

                {/* Title Text with Subtle Gradient */}
                <BlurText
                    text="Instantly.ai - Sales Engagement & Lead Intelligence"
                    frame={frame}
                    mode="words"
                    animation="slideUp"
                    style={{
                        fontSize: 48,
                        fontWeight: 700,
                        color: '#fff',
                        fontFamily: "Outfit, sans-serif",
                        textAlign: 'center',
                        marginBottom: 20,
                        textShadow: '2px 2px 4px rgba(0, 0, 0, 0.6)', // Added text shadow
                        background: 'linear-gradient(to right, #fff, rgba(255,255,255,0.8))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                    }}
                />

                {/* Subtitle Text with Adjusted Opacity */}
                <BlurText
                    text="https://instantly.ai/"
                    frame={frame - 30}
                    mode="chars"
                    animation="slideUp"
                    stagger={4}
                    style={{
                        fontSize: 42,
                        color: 'rgba(255,255,255,0.9)', // Adjusted opacity
                        fontFamily: "Outfit, sans-serif",
                        textAlign: 'center',
                        textShadow: '1px 1px 2px rgba(0, 0, 0, 0.5)', // Added text shadow
                    }}
                />
            </div>

            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};
export const InstantlyaiSalesEngagementLeadIntelligence: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            <Sequence from={0} durationInFrames={20}><Scene1_GridIntro /></Sequence>
            <Sequence from={20} durationInFrames={120}><Scene2_ProblemStatement /></Sequence>
            <Sequence from={140} durationInFrames={100}><Scene3_PainAmplification /></Sequence>
            <Sequence from={240} durationInFrames={80}><Scene4_Transition /></Sequence>
            <Sequence from={320} durationInFrames={100}><Scene5_BrandReveal /></Sequence>
            <Sequence from={420} durationInFrames={80}><Scene6_Tagline /></Sequence>
            <Sequence from={500} durationInFrames={120}><Scene7_ValueProposition /></Sequence>
            <Sequence from={620} durationInFrames={90}><Scene8_Feature1 /></Sequence>
            <Sequence from={710} durationInFrames={75}><Scene9_Feature2 /></Sequence>
            <Sequence from={785} durationInFrames={105}><Scene10_Feature3 /></Sequence>
            <Sequence from={890} durationInFrames={85}><Scene11_Feature4 /></Sequence>
            <Sequence from={975} durationInFrames={95}><Scene12_Feature5 /></Sequence>
            <Sequence from={1070} durationInFrames={110}><Scene13_Feature6 /></Sequence>
            <Sequence from={1180} durationInFrames={70}><Scene14_Feature7 /></Sequence>
            <Sequence from={1250} durationInFrames={90}><Scene15_Feature8 /></Sequence>
            <Sequence from={1340} durationInFrames={120}><Scene16_SocialProofStats /></Sequence>
            <Sequence from={1460} durationInFrames={65}><Scene17_Testimonial /></Sequence>
            <Sequence from={1525} durationInFrames={115}><Scene18_Results /></Sequence>
            <Sequence from={1640} durationInFrames={100}><Scene19_FinalCTA /></Sequence>
            <Sequence from={1740} durationInFrames={60}><Scene20_CTAButton /></Sequence>
            <Sequence from={1800} durationInFrames={90}><Scene21_URLDisplay /></Sequence>
            <Sequence from={1890} durationInFrames={120}><Scene22_FinalHold /></Sequence>
        </AbsoluteFill>
    );
};

export const INSTANTLYAISALESENGAGEMENTLEADINTELLIGENCE_DURATION = 2010;
export default InstantlyaiSalesEngagementLeadIntelligence;