import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig, Img, staticFile } from "remotion";

const BRAND = {
    name: "Instantly.ai - Sales Engagement & Lead Intelligence",
    primary: "rgb(255, 255, 255)",
    url: "https://instantly.ai/",
    font: "Outfit, sans-serif"
};

const GridBackground: React.FC<{frame: number}> = ({ frame }) => (
    <AbsoluteFill>
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, #0a0a0a 0%, rgba(255, 255, 255, 0.08) 100%)` }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '60px 60px', transform: `translate(${frame * 0.2}px, ${frame * 0.2}px)` }} />
    </AbsoluteFill>
);

const CornerBadge: React.FC<{frame: number}> = ({ frame }) => (
    <div style={{ position: 'absolute', bottom: -80, right: -80, width: 200, height: 200, opacity: 0.4 }}>
        <div style={{ fontSize: 12, fontWeight: 800, letterSpacing: 4, fontFamily: BRAND.font }}>
            {BRAND.name}
        </div>
    </div>
);

const DepthLayer: React.FC<{frame: number}> = ({ frame }) => (
    <div style={{ position: 'absolute', top: '20%', left: '-10%', fontSize: 400, fontWeight: 900, opacity: 0.03, color: BRAND.primary, transform: 'rotate(-15deg)', fontFamily: BRAND.font }}>
        {BRAND.name}
    </div>
);

const Scene1_GridIntro: React.FC = () => {
    const frame = useCurrentFrame();

    const gridColor = 'rgba(255, 255, 255, 0.05)';
    const particleColor = 'rgba(255, 255, 255, 0.15)';

    return (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
            <AbsoluteFill style={{
                background: 'linear-gradient(135deg, rgba(10,10,20,0.9) 0%, rgba(30,30,40,0.9) 100%)',
            }} />

            <AbsoluteFill style={{
                opacity: Math.min(1, frame / 30),
            }}>
                {[...Array(20)].map((_, i) => (
                    <AbsoluteFill key={i} style={{
                        top: `${i * 5}%`,
                        height: '1px',
                        background: gridColor,
                        transform: `translateY(${Math.sin(frame / 60 + i) * 2}px)`,
                    }} />
                ))}
                {[...Array(20)].map((_, i) => (
                    <AbsoluteFill key={i + 20} style={{
                        left: `${i * 5}%`,
                        width: '1px',
                        background: gridColor,
                        transform: `translateX(${Math.sin(frame / 60 + i + 10) * 2}px)`,
                    }} />
                ))}
            </AbsoluteFill>

            <AbsoluteFill>
                {[...Array(50)].map((_, i) => {
                    const x = Math.sin(i * 123.456 + frame / 30) * 50 + 50;
                    const y = Math.cos(i * 789.123 + frame / 40) * 50 + 50;
                    const size = (Math.sin(i * 456.789 + frame / 50) + 1) * 1.5;
                    const delay = i * 2;

                    return (
                        <div
                            key={i}
                            style={{
                                position: 'absolute',
                                left: `${x}%`,
                                top: `${y}%`,
                                width: `${size}px`,
                                height: `${size}px`,
                                backgroundColor: particleColor,
                                borderRadius: '50%',
                                opacity: 0.7,
                                transform: `translate(-50%, -50%) scale(${Math.max(0, Math.sin(frame / 40 - delay / 5))})`,
                                transition: 'transform 0.2s ease-in-out, opacity 0.2s ease-in-out',
                                pointerEvents: 'none',
                            }}
                        />
                    );
                })}
            </AbsoluteFill>

            <AbsoluteFill style={{
                opacity: Math.min(1, frame / 45),
                transform: `scale(${1 + frame / 5000})`,
                filter: `blur(${Math.max(0, 3 - frame / 50)}px)`,
                pointerEvents: 'none',
            }}>
                <div style={{
                    position: 'absolute',
                    top: '10%',
                    left: '10%',
                    width: '80%',
                    height: '80%',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    borderRadius: '20px',
                    boxShadow: '0px 0px 20px rgba(0, 0, 0, 0.2)',
                }} />
            </AbsoluteFill>

            <AbsoluteFill style={{
                justifyContent: 'flex-end',
                alignItems: 'flex-end',
                padding: '20px',
                opacity: Math.min(1, frame / 60),
                pointerEvents: 'none',
            }}>
                <div style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    padding: '10px 20px',
                    borderRadius: '8px',
                    fontFamily: "Outfit, sans-serif",
                    fontSize: '14px',
                    color: 'rgb(255, 255, 255)',
                    fontWeight: 500,
                    textShadow: '0px 2px 4px rgba(0, 0, 0, 0.3)',
                    boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
                }}>
                    Instantly.ai - Sales Engagement & Lead Intelligence
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};

const Scene2_ProblemStatement: React.FC = () => {
    const frame = useCurrentFrame();
    const glowPulse = Math.sin(frame * 0.1) * 0.3 + 0.7;
    const subtleMovementX = Math.sin(frame * 0.02) * 5;
    const subtleMovementY = Math.cos(frame * 0.02) * 3;

    return (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />

            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                {Array.from({ length: 20 }).map((_, i) => {
                    const x = Math.sin(frame * 0.05 + i) * 50 + 50;
                    const y = Math.cos(frame * 0.07 + i) * 30 + 50;
                    const size = (i % 3) + 1;
                    const opacity = (i % 5) * 0.1 + 0.1;

                    return (
                        <div
                            key={i}
                            style={{
                                position: 'absolute',
                                top: `${y}%`,
                                left: `${x}%`,
                                width: `${size}px`,
                                height: `${size}px`,
                                backgroundColor: BRAND.primary,
                                borderRadius: '50%',
                                opacity: opacity,
                                filter: 'blur(1px)',
                                transform: `translate(-50%, -50%)`,
                            }}
                        />
                    );
                })}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{
                    padding: '40px 80px',
                    borderRadius: 24,
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    boxShadow: `0 4px 6px rgba(0,0,0,0.1), 0 0 ${60 * glowPulse}px rgba(255,255,255,0.2)`,
                    transform: `translate(${subtleMovementX}px, ${subtleMovementY}px)`,
                    transition: 'transform 0.3s ease-in-out',
                }}>
                    <div style={{
                        fontSize: 72,
                        fontWeight: 800,
                        color: '#fff',
                        fontFamily: "Outfit, sans-serif",
                        textAlign: 'center',
                        textShadow: '0 2px 4px rgba(0,0,0,0.2)',
                    }}>
                        Tired of outreach campaigns that end up in spam folders?
                    </div>
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene3_PainAmplification: React.FC = () => {
    const frame = useCurrentFrame();
    const textFadeIn = interpolate(frame, [0, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const subtitleFadeIn = interpolate(frame, [30, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ backgroundColor: 'rgba(0,0,0,0.1)' }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />

            <Particles frame={frame} />

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                gap: 20,
                opacity: textFadeIn,
                transform: `translateY(${interpolate(frame, [0, 30], [50, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}px)`
            }}>
                <div style={{
                    fontSize: 68,
                    fontWeight: 700,
                    color: '#fff',
                    fontFamily: "Outfit, sans-serif",
                    textAlign: 'center',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
                    letterSpacing: '-1px',
                }}>
                    Low-converting campaigns
                </div>
                <div style={{
                    fontSize: 48,
                    fontWeight: 500,
                    color: 'rgba(255,255,255,0.8)',
                    fontFamily: "Outfit, sans-serif",
                    textAlign: 'center',
                    opacity: subtitleFadeIn,
                    textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
                }}>
                    Poor deliverability killing your results
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Particles: React.FC<{ frame: number }> = ({ frame }) => {
    const numberOfParticles = 50;
    const particles = Array.from({ length: numberOfParticles }, (_, i) => {
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = Math.random() * 3 + 1;
        const speed = Math.random() * 0.5 + 0.2;
        const opacity = Math.random() * 0.3 + 0.1;

        return {
            x,
            y,
            size,
            speed,
            opacity,
            delay: Math.random() * 100,
        };
    });

    return (
        <AbsoluteFill style={{ pointerEvents: 'none' }}>
            {particles.map((particle, index) => {
                const animatedY = (particle.y + frame * particle.speed) % 100;
                return (
                    <div
                        key={index}
                        style={{
                            position: 'absolute',
                            top: `${animatedY}vh`,
                            left: `${particle.x}vw`,
                            width: `${particle.size}px`,
                            height: `${particle.size}px`,
                            backgroundColor: 'rgba(255, 255, 255, 0.5)',
                            borderRadius: '50%',
                            opacity: particle.opacity,
                            filter: 'blur(1px)',
                            animationDelay: `-${particle.delay}ms`,
                        }}
                    />
                );
            })}
        </AbsoluteFill>
    );
};

const Scene4_TransitionScale: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const scale = spring({ frame, fps, config: { stiffness: 100, damping: 15 } });
    const opacity = interpolate(scale, [0, 1], [0, 1]);

    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <AbsoluteFill style={{
                background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 70%)',
            }}/>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{
                    transform: `scale(${scale})`,
                    opacity: opacity,
                    filter: `drop-shadow(0px 4px 12px rgba(0,0,0,0.35))`,
                    position: 'relative',
                }}>
                    <div style={{
                        fontSize: 56,
                        fontWeight: 600,
                        color: '#fff',
                        fontFamily: "Outfit, sans-serif",
                        textAlign: 'center',
                        textShadow: '0px 2px 4px rgba(0, 0, 0, 0.4)',
                    }}>
                        There's a better way...
                    </div>
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: '100%',
                        height: '100%',
                        pointerEvents: 'none',
                    }}>
                        {Array.from({ length: 7 }, (_, i) => {
                            const particleOffset = Math.random() * 20 - 10;
                            const particleSize = Math.random() * 3 + 1;
                            const particleOpacity = interpolate(frame, [0, 60], [0, Math.random() * 0.7]);

                            return (
                                <div
                                    key={i}
                                    style={{
                                        position: 'absolute',
                                        top: `${Math.random() * 100}%`,
                                        left: `${Math.random() * 100}%`,
                                        width: particleSize,
                                        height: particleSize,
                                        backgroundColor: 'rgba(255, 255, 255, 0.6)',
                                        borderRadius: '50%',
                                        opacity: particleOpacity,
                                        transform: `translate(${particleOffset}px, ${particleOffset}px)`,
                                    }}
                                />
                            );
                        })}
                    </div>
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene5_BrandReveal: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const logoScale = spring({ frame: frame - 20, fps, config: { stiffness: 80, damping: 12 } });
    const textFadeIn = spring({ frame: frame - 60, fps, config: { stiffness: 100, damping: 15 } });

    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <AbsoluteFill style={{
                background: 'radial-gradient(ellipse at center, rgba(30,30,30,0.2) 0%, rgba(10,10,10,0.8) 70%, rgba(0,0,0,1) 100%)',
            }} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 40, position: 'relative', overflow: 'hidden' }}>

                <Particles frame={frame} />

                <div style={{ transform: `scale(${logoScale})`, zIndex: 2 }}>
                    <Img
                        src={staticFile("/screenshots/instantly-logo.svg")}
                        style={{
                            width: 200,
                            height: 80,
                            objectFit: 'contain',
                            filter: `drop-shadow(0 0 60px ${BRAND.primary})`,
                            transition: 'filter 0.3s ease-in-out',
                        }}
                    />
                </div>
                <div style={{
                    width: 900,
                    borderRadius: 12,
                    overflow: 'hidden',
                    boxShadow: '0 40px 100px rgba(0,0,0,0.5)',
                    transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
                    zIndex: 2
                }}>
                    <div style={{ height: 40, background: '#1a1a1a', display: 'flex', alignItems: 'center', padding: '0 15px', gap: 8 }}>
                        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57', boxShadow: '0 0 5px #ff5f57' }} />
                        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e', boxShadow: '0 0 5px #ffbd2e' }} />
                        <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41', boxShadow: '0 0 5px #28ca41' }} />
                    </div>
                    <Img src={staticFile("/screenshots/instantly-hero.png")} style={{ width: '100%', display: 'block' }} />
                </div>
                <div style={{
                    fontSize: 84,
                    fontWeight: 900,
                    color: '#fff',
                    fontFamily: "Outfit, sans-serif",
                    textAlign: 'center',
                    opacity: textFadeIn,
                    textShadow: '0 0 20px rgba(0,0,0,0.8)',
                    zIndex: 2
                }}>
                    {BRAND.name}
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene6_TaglineShimmer: React.FC = () => {
    const frame = useCurrentFrame();
    const maskWidth = 200;
    const xOffset = interpolate(frame, [0, 60], [-maskWidth, 1000], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const textOpacity = interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{
                    fontSize: 64,
                    fontWeight: 700,
                    fontFamily: BRAND.font,
                    textAlign: 'center',
                    position: 'relative',
                    color: BRAND.primary,
                    opacity: textOpacity,
                    textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
                }}>
                    <span style={{ position: 'relative', zIndex: 1 }}>Find, Contact & Close Your Ideal Clients</span>
                    <div style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        overflow: 'hidden',
                        pointerEvents: 'none',
                    }}>
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            left: xOffset,
                            width: maskWidth,
                            height: '100%',
                            background: 'linear-gradient(90deg, transparent, white, transparent)',
                            zIndex: 2,
                        }} />
                    </div>
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene7_ValueProposition: React.FC = () => {
    const frame = useCurrentFrame();
    const mainTextEntrance = Math.min(1, frame / 60);
    const subTextEntrance = Math.min(1, (frame - 40) / 60);

    return (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />

            <Particles frame={frame} />

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                gap: 30,
                opacity: mainTextEntrance,
                transform: `translateY(${50 * (1 - mainTextEntrance)}px)`,
                transition: 'opacity 0.8s ease, transform 0.8s ease',
            }}>
                <div style={{
                    fontSize: 72,
                    fontWeight: 800,
                    color: '#fff',
                    fontFamily: "Outfit, sans-serif",
                    textAlign: 'center',
                    textShadow: '0px 4px 12px rgba(0, 0, 0, 0.3)',
                    filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.2))',
                }}>
                    Instantly turns leads into clients
                </div>

                <div style={{
                    fontSize: 48,
                    fontWeight: 500,
                    color: 'rgba(255,255,255,0.8)',
                    fontFamily: "Outfit, sans-serif",
                    textAlign: 'center',
                    textShadow: '0px 2px 6px rgba(0, 0, 0, 0.2)',
                    opacity: subTextEntrance,
                    transform: `translateY(${20 * (1 - subTextEntrance)}px)`,
                    transition: 'opacity 0.8s ease, transform 0.8s ease',
                }}>
                    with Automated Outreach, Deliverability Network, Lead Database & CRM
                </div>
            </div>

            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene8_Feature1: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const browserScale = spring({ frame, fps, config: { stiffness: 100, damping: 15 } });

    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 80px' }}>
                <div style={{ flex: '0 0 55%', transform: `scale(${browserScale})` }}>
                    <div style={{ width: 800, height: 500, borderRadius: 12, background: '#1a1a1a', border: '1px solid #333', overflow: 'hidden', boxShadow: `0 20px 60px rgba(255,255,255,0.2)`, position: 'relative' }}>
                        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                            {Array.from({ length: 15 }).map((_, i) => {
                                const x = Math.random() * 100;
                                const y = Math.random() * 100;
                                const size = Math.random() * 2;
                                const opacity = Math.random() * 0.3;
                                return <div key={i} style={{ position: 'absolute', top: `${y}%`, left: `${x}%`, width: size, height: size, borderRadius: '50%', background: BRAND.primary, opacity: opacity, filter: 'blur(1px)' }} />;
                            })}
                        </div>
                        <div style={{ height: 36, background: '#0d0d0d', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8, boxShadow: '0 1px 3px rgba(0,0,0,0.3)' }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57', boxShadow: '0 0 5px rgba(255,95,87,0.5)' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e', boxShadow: '0 0 5px rgba(255,189,46,0.5)' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41', boxShadow: '0 0 5px rgba(40,202,65,0.5)' }} />
                        </div>
                        <div style={{ padding: 20, background: '#0d0d0d' }}>
                            <div style={{ display: 'flex', gap: 16 }}>
                                <div style={{ width: 200, background: '#1a1a1a', borderRadius: 8, padding: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.4)' }}>
                                    <div style={{ width: '80%', height: 12, background: BRAND.primary, borderRadius: 4, marginBottom: 12, filter: 'blur(0.5px)' }} />
                                    <div style={{ width: '60%', height: 8, background: '#333', borderRadius: 4, marginBottom: 8, filter: 'blur(0.5px)' }} />
                                    <div style={{ width: '90%', height: 8, background: '#333', borderRadius: 4, filter: 'blur(0.5px)' }} />
                                </div>
                                <div style={{ flex: 1, background: '#1a1a1a', borderRadius: 8, padding: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.4)' }}>
                                    <div style={{ width: '100%', height: 150, background: `linear-gradient(135deg, rgba(255,255,255,0.4), #1a1a1a)`, borderRadius: 8, position: 'relative', overflow: 'hidden' }} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div style={{ flex: '0 0 40%' }}>
                    <div style={{ fontSize: 58, fontWeight: 800, color: '#fff', fontFamily: 'Outfit, sans-serif', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
                        Scale Outreach with Unlimited Email Accounts
                    </div>
                    <div style={{ fontSize: 32, color: 'rgba(255,255,255,0.7)', marginTop: 20, fontFamily: 'Outfit, sans-serif', textShadow: '1px 1px 2px rgba(0,0,0,0.2)' }}>
                        Automatically rotate sending across multiple addresses
                    </div>
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene9_Feature2: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const phoneScale = spring({ frame, fps, config: { stiffness: 80, damping: 12 } });
    const glowIntensity = Math.sin(frame / 20) * 5 + 5;

    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 80 }}>
                <div style={{ flex: '0 0 40%' }}>
                    <div style={{ fontSize: 56, fontWeight: 700, color: '#fff', fontFamily: "Outfit, sans-serif", textShadow: '0 4px 8px rgba(0,0,0,0.5)' }}>
                        Reach Primary Inboxes with Unlimited Deliverability
                    </div>
                    <div style={{ fontSize: 30, color: 'rgba(255,255,255,0.7)', marginTop: 20, fontFamily: "Outfit, sans-serif", textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                        Enterprise-grade tools that boost sender reputation
                    </div>
                </div>
                <div style={{ transform: `scale(${phoneScale})` }}>
                    <div style={{ width: 280, height: 560, borderRadius: 40, background: '#1a1a1a', border: '4px solid #333', padding: 12,
                        boxShadow: `0 20px 60px rgba(255,255,255,0.2), 0 0 ${glowIntensity}px ${BRAND.primary}`,
                        position: 'relative',
                        overflow: 'hidden',
                    }}>
                        {[...Array(5)].map((_, i) => {
                            const particleOffset = Math.sin(frame / (10 + i * 2)) * 10;
                            const particleSize = 2 + i;
                            return (
                                <div
                                    key={i}
                                    style={{
                                        position: 'absolute',
                                        top: `${20 + i * 10}%`,
                                        left: `${20 + particleOffset + i * 5}%`,
                                        width: particleSize,
                                        height: particleSize,
                                        borderRadius: '50%',
                                        background: 'rgba(255,255,255,0.1)',
                                        pointerEvents: 'none',
                                    }}
                                />
                            );
                        })}
                        <div style={{ width: 60, height: 6, background: '#333', borderRadius: 3, margin: '0 auto 12px', boxShadow: '0 1px 2px rgba(0,0,0,0.4)' }} />
                        <div style={{ background: 'linear-gradient(to bottom, #0d0d0d, #1a1a1a)', borderRadius: 28, height: 'calc(100% - 18px)', padding: 16, overflow: 'hidden' }}>
                            <div style={{ width: 50, height: 50, borderRadius: '50%', background: BRAND.primary, margin: '20px auto', boxShadow: `0 0 10px ${BRAND.primary}` }} />
                            <div style={{ width: '80%', height: 12, background: '#333', borderRadius: 4, margin: '16px auto', boxShadow: '0 1px 2px rgba(0,0,0,0.4)' }} />
                            <div style={{ width: '60%', height: 8, background: '#222', borderRadius: 4, margin: '8px auto', boxShadow: '0 1px 2px rgba(0,0,0,0.4)' }} />
                            <div style={{ width: '90%', height: 8, background: '#222', borderRadius: 4, margin: '8px auto', boxShadow: '0 1px 2px rgba(0,0,0,0.4)' }} />
                        </div>
                    </div>
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene10_Feature3: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const icons = ['🔍', '📊', '🎯', '💰', '📈', '⚡'];
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 40 }}>
                <div style={{ fontSize: 54, fontWeight: 800, color: '#fff', fontFamily: "Outfit, sans-serif", textAlign: 'center', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
                    Find Warm Leads with Advanced Filters & Buying Signals
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
                    {icons.map((icon, i) => {
                        const delay = i * 5;
                        const iconScale = spring({ frame: Math.max(0, frame - delay - 20), fps, config: { stiffness: 200, damping: 15 } });
                        return (
                            <div key={i} style={{
                                width: 80, height: 80, borderRadius: 16,
                                background: `linear-gradient(145deg, rgba(255,255,255,0.1), rgba(255,255,255,0.2))`,
                                border: `1px solid rgba(255,255,255,0.3)`,
                                boxShadow: '3px 3px 6px rgba(0,0,0,0.15), -3px -3px 6px rgba(255,255,255,0.05)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36,
                                transform: `scale(${iconScale})`,
                                transition: 'all 0.2s ease-in-out',
                                cursor: 'pointer',
                            }}>
                                {icon}
                            </div>
                        );
                    })}
                </div>
                <div style={{ fontSize: 28, color: 'rgba(255,255,255,0.7)', fontFamily: "Outfit, sans-serif", textAlign: 'center', textShadow: '1px 1px 2px rgba(0,0,0,0.2)' }}>
                    Target prospects based on technologies, headcount, and revenue data
                </div>
            </div>
            <CornerBadge frame={frame} />
            <Particles frame={frame} />
        </AbsoluteFill>
    );
};

const Scene11_Feature4: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const browserScale = spring({ frame, fps, config: { stiffness: 100, damping: 15 } });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 80px' }}>
                <div style={{ flex: '0 0 40%', zIndex: 2 }}>
                    <div style={{ fontSize: 58, fontWeight: 700, color: '#fff', fontFamily: "Outfit, sans-serif", textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)' }}>
                        Enrich and Personalize Leads with AI Prompts
                    </div>
                    <div style={{ fontSize: 30, color: 'rgba(255,255,255,0.7)', marginTop: 20, fontFamily: "Outfit, sans-serif", textShadow: '1px 1px 2px rgba(0, 0, 0, 0.3)' }}>
                        Craft custom variables and entire sequences automatically
                    </div>
                </div>
                <div style={{ flex: '0 0 55%', transform: `scale(${browserScale})`, position: 'relative' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                        {Array.from({ length: 10 }).map((_, i) => {
                            const x = Math.random() * 100;
                            const y = Math.random() * 100;
                            const size = Math.random() * 2 + 1;
                            const opacity = Math.random() * 0.3 + 0.1;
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
                                        background: 'rgba(255, 255, 255, 0.5)',
                                        opacity: opacity,
                                    }}
                                />
                            );
                        })}
                    </div>
                    <div style={{ width: 800, height: 500, borderRadius: 12, background: '#1a1a1a', border: '1px solid #333', overflow: 'hidden', boxShadow: `0 20px 60px rgba(0, 0, 0, 0.5)`, position: 'relative' }}>
                        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: `radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%)`, pointerEvents: 'none' }} />
                        <div style={{ height: 36, background: 'linear-gradient(to bottom, #1a1a1a, #0d0d0d)', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8, borderBottom: '1px solid #333' }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57', boxShadow: '0 0 5px #ff5f57' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e', boxShadow: '0 0 5px #ffbd2e' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41', boxShadow: '0 0 5px #28ca41' }} />
                        </div>
                        <div style={{ padding: 20, background: '#0d0d0d' }}>
                            <div style={{ background: '#1a1a1a', borderRadius: 12, padding: 20, marginBottom: 16, boxShadow: '0 4px 12px rgba(0, 0, 0, 0.4)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
                                    <div style={{ width: 40, height: 40, borderRadius: '50%', background: `rgba(255,255,255,0.6)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, textShadow: '1px 1px 2px rgba(0, 0, 0, 0.5)' }}>🤖</div>
                                    <div>
                                        <div style={{ width: 120, height: 8, background: BRAND.primary, borderRadius: 4, marginBottom: 4, boxShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }} />
                                        <div style={{ width: 80, height: 6, background: '#666', borderRadius: 3, boxShadow: '0 1px 2px rgba(0, 0, 0, 0.3)' }} />
                                    </div>
                                </div>
                                <div style={{ width: '100%', height: 100, background: `linear-gradient(135deg, rgba(255,255,255,0.2), #0d0d0d)`, borderRadius: 8, border: `1px solid rgba(255,255,255,0.3)`, boxShadow: 'inset 0 2px 6px rgba(0, 0, 0, 0.3)' }} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene12_Feature5: React.FC = () => {
    const frame = useCurrentFrame();
    const glowPulse = Math.sin(frame * 0.1) * 0.3 + 0.7;
    const subtleMovementX = Math.sin(frame * 0.05) * 5;
    const subtleMovementY = Math.cos(frame * 0.05) * 3;

    return (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />

            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
                {Array.from({ length: 20 }).map((_, i) => {
                    const x = Math.sin(frame * 0.02 + i) * 50 + 50;
                    const y = Math.cos(frame * 0.03 + i) * 30 + 50;
                    const size = (i % 5) + 2;
                    const opacity = (i % 10) * 0.05 + 0.05;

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
                                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                                opacity: opacity,
                                transform: `translate(-50%, -50%)`,
                                filter: 'blur(1px)',
                            }}
                        />
                    );
                })}
            </div>

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                gap: 40,
                transform: `translate(${subtleMovementX}px, ${subtleMovementY}px)`,
            }}>
                <div style={{
                    padding: '40px 80px',
                    borderRadius: 24,
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    boxShadow: `0 0 ${30 * glowPulse}px rgba(255,255,255,0.4), 0 4px 6px rgba(0, 0, 0, 0.1)`,
                    transition: 'box-shadow 0.3s ease-in-out',
                }}>
                    <div style={{
                        fontSize: 56,
                        fontWeight: 800,
                        color: '#fff',
                        fontFamily: 'Outfit, sans-serif',
                        textAlign: 'center',
                        textShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                    }}>
                        Drive More Replies with AI-Powered Optimization
                    </div>
                </div>
                <div style={{
                    fontSize: 32,
                    color: 'rgba(255,255,255,0.7)',
                    fontFamily: 'Outfit, sans-serif',
                    textAlign: 'center',
                    textShadow: '0 1px 2px rgba(0, 0, 0, 0.1)',
                }}>
                    AI Inbox manager, Content Writer, and Spam checker
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene13_Feature6: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const chartScale = spring({ frame, fps, config: { stiffness: 120, damping: 15 } });
    const glowRadius = interpolate(frame, [0, 60], [0, 10], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 80 }}>
                <div style={{ flex: '0 0 45%' }}>
                    <div style={{ fontSize: 54, fontWeight: 700, color: '#fff', fontFamily: "Outfit, sans-serif", textShadow: '0px 4px 8px rgba(0,0,0,0.3)' }}>
                        Optimize for Revenue with Campaign Pipeline Analytics
                    </div>
                    <div style={{ fontSize: 28, color: 'rgba(255,255,255,0.7)', marginTop: 20, fontFamily: "Outfit, sans-serif", textShadow: '0px 2px 4px rgba(0,0,0,0.2)' }}>
                        Track opportunities, pipeline, conversions, and revenue
                    </div>
                </div>
                <div style={{ transform: `scale(${chartScale})` }}>
                    <div style={{ width: 400, height: 300, background: '#1a1a1a', borderRadius: 16, padding: 24, border: '1px solid #333', boxShadow: '0px 8px 24px rgba(0,0,0,0.5)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
                            {[60, 85, 70, 95, 80].map((height, i) => (
                                <div key={i} style={{ width: 40, height: height * 2, background: `linear-gradient(to top, ${BRAND.primary}, rgba(255,255,255,0.6))`, borderRadius: 4, alignSelf: 'flex-end', boxShadow: '0px 4px 8px rgba(0,0,0,0.3)' }} />
                            ))}
                        </div>
                        <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
                            <div style={{ flex: 1 }}>
                                <div style={{ width: '100%', height: 8, background: '#333', borderRadius: 4, marginBottom: 8, boxShadow: '0px 2px 4px rgba(0,0,0,0.2)' }} />
                                <div style={{ width: '70%', height: 6, background: '#666', borderRadius: 3, boxShadow: '0px 1px 2px rgba(0,0,0,0.2)' }} />
                            </div>
                            <div style={{ fontSize: 36, fontWeight: 900, color: BRAND.primary, fontFamily: "Outfit, sans-serif", textShadow: '0px 2px 4px rgba(0,0,0,0.3)', filter: `drop-shadow(0 0 ${glowRadius}px rgba(255,255,255,0.8))` }}>
                                127
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <CornerBadge frame={frame} />
            <Particles frame={frame} />
        </AbsoluteFill>
    );
};

const Scene14_Feature7: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const resourceIcons = ['📚', '📝', '🎯', '📊'];
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 40 }}>
                <div style={{ fontSize: 56, fontWeight: 800, color: '#fff', fontFamily: "Outfit, sans-serif", textAlign: 'center', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
                    Eliminate Guesswork with Instantly Sales Accelerator
                </div>
                <div style={{ display: 'flex', gap: 30, alignItems: 'center' }}>
                    {resourceIcons.map((icon, i) => {
                        const delay = i * 8;
                        const iconScale = spring({ frame: Math.max(0, frame - delay - 25), fps, config: { stiffness: 180, damping: 15 } });
                        const glowIntensity = interpolate(iconScale, [0, 1], [0, 10]);
                        return (
                            <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
                                <div style={{
                                    width: 100,
                                    height: 100,
                                    borderRadius: 20,
                                    background: `rgba(255,255,255,0.05)`,
                                    border: `1px solid rgba(255,255,255,0.15)`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: 48,
                                    transform: `scale(${iconScale})`,
                                    boxShadow: `0px 4px 12px rgba(0,0,0,0.2), 0 0 ${glowIntensity}px rgba(255,255,255,0.5)`
                                }}>
                                    {icon}
                                </div>
                                <div style={{ fontSize: 16, color: 'rgba(255,255,255,0.7)', fontWeight: 600, fontFamily: "Outfit, sans-serif", textShadow: '1px 1px 2px rgba(0,0,0,0.2)' }}>
                                    {i === 0 ? '50+ Docs' : i === 1 ? '600+ Templates' : i === 2 ? '200+ Strategies' : 'Guides'}
                                </div>
                            </div>
                        );
                    })}
                </div>
                <div style={{ fontSize: 30, color: 'rgba(255,255,255,0.7)', fontFamily: "Outfit, sans-serif", textAlign: 'center', textShadow: '1px 1px 2px rgba(0,0,0,0.2)' }}>
                    50+ docs, 600+ templates, 200+ proven strategies
                </div>
            </div>
            <CornerBadge frame={frame} />
            <Particles frame={frame} />
        </AbsoluteFill>
    );
};

const Scene15_Feature8: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const avatars = ['👨‍💼', '👩‍💼', '👨‍💻', '👩‍💻', '👨‍🚀', '👩‍🚀'];
    const numberOfParticles = 20;

    return (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />

            {Array.from({ length: numberOfParticles }).map((_, i) => {
                const particleDelay = i * 3;
                const particleX = interpolate(Math.sin(i * 0.5 + frame * 0.05), [-1, 1], [-100, 1100], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const particleY = interpolate(Math.cos(i * 0.7 + frame * 0.03), [-1, 1], [-100, 700], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const particleSize = interpolate(Math.sin(i * 0.9 + frame * 0.07), [-1, 1], [2, 6], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const particleOpacity = spring({ frame: Math.max(0, frame - particleDelay - 20), fps, config: { stiffness: 50, damping: 10 } });

                return (
                    <div
                        key={`particle-${i}`}
                        style={{
                            position: 'absolute',
                            top: particleY,
                            left: particleX,
                            width: particleSize,
                            height: particleSize,
                            borderRadius: '50%',
                            background: BRAND.primary,
                            opacity: particleOpacity * 0.15,
                            filter: 'blur(2px)',
                            pointerEvents: 'none',
                        }}
                    />
                );
            })}

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 50, zIndex: 1 }}>
                <div style={{
                    fontSize: 58,
                    fontWeight: 700,
                    color: '#fff',
                    fontFamily: "Outfit, sans-serif",
                    textAlign: 'center',
                    maxWidth: 1000,
                    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.3)',
                }}>
                    See why thousands of agencies, sellers, freelancers, and teams love Instantly
                </div>
                <div style={{ display: 'flex', gap: 20 }}>
                    {avatars.map((avatar, i) => {
                        const delay = i * 6;
                        const avatarScale = spring({ frame: Math.max(0, frame - delay - 40), fps, config: { stiffness: 150, damping: 15 } });
                        const avatarShadow = `0px 4px 12px rgba(0, 0, 0, ${avatarScale * 0.2})`;

                        return (
                            <div
                                key={i}
                                style={{
                                    width: 80,
                                    height: 80,
                                    borderRadius: '50%',
                                    background: `rgba(255, 255, 255, 0.1)`,
                                    border: `2px solid rgba(255, 255, 255, 0.2)`,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: 36,
                                    transform: `scale(${avatarScale})`,
                                    boxShadow: avatarShadow,
                                    transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
                                    willChange: 'transform, box-shadow',
                                }}
                            >
                                {avatar}
                            </div>
                        );
                    })}
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene16_SocialProofStats: React.FC = () => {
    const frame = useCurrentFrame();
    const glowIntensity = Math.sin(frame / 30) * 5 + 5;

    return (
        <AbsoluteFill style={{
            background: 'radial-gradient(ellipse at center, rgba(30,30,40,1) 0%, rgba(10,10,20,1) 100%)',
            overflow: 'hidden',
        }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <AbsoluteFill style={{
                pointerEvents: 'none',
                zIndex: 1,
            }}>
                {Array.from({ length: 20 }, (_, i) => (
                    <Particle key={i} frame={frame} index={i} />
                ))}
            </AbsoluteFill>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 30, zIndex: 2 }}>
                <div style={{
                    fontSize: 120,
                    fontWeight: 900,
                    color: BRAND.primary,
                    fontFamily: "Outfit, sans-serif",
                    textShadow: `0 0 ${glowIntensity}px rgba(255, 255, 255, 0.8)`,
                }}>
                    10000+
                </div>
                <div style={{
                    fontSize: 64,
                    fontWeight: 900,
                    color: '#fff',
                    fontFamily: "Outfit, sans-serif",
                    textAlign: 'center',
                    textShadow: '0px 4px 6px rgba(0, 0, 0, 0.3)',
                }}>
                    Thousands of users
                </div>
                <div style={{
                    fontSize: 36,
                    color: 'rgba(255,255,255,0.7)',
                    fontFamily: "Outfit, sans-serif",
                    textAlign: 'center',
                    textShadow: '0px 2px 4px rgba(0, 0, 0, 0.2)',
                }}>
                    Proven results across agencies and teams worldwide
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Particle: React.FC<{ frame: number; index: number }> = ({ frame, index }) => {
    const xOffset = Math.sin(index * 10 + frame / 20) * 100;
    const yOffset = Math.cos(index * 15 + frame / 25) * 50;
    const size = 2 + Math.sin(index * 5) * 2;
    const opacity = 0.1 + Math.sin(frame / 30 + index) * 0.1;

    return (
        <div
            style={{
                position: 'absolute',
                top: `${50 + yOffset}%`,
                left: `${50 + xOffset}%`,
                width: size,
                height: size,
                borderRadius: '50%',
                background: BRAND.primary,
                opacity: opacity,
                filter: 'blur(1px)',
                transform: 'translate(-50%, -50%)',
            }}
        />
    );
};

const Scene17_TestimonialPower: React.FC = () => {
    const frame = useCurrentFrame();
    const textOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const subtitleOpacity = interpolate(frame, [30, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <Particles frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 30 }}>
                <div style={{ fontSize: 60, fontWeight: 800, color: '#fff', fontFamily: 'Outfit, sans-serif', textAlign: 'center', opacity: textOpacity, textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
                    Revolutionizing email marketing
                </div>
                <div style={{ fontSize: 36, color: 'rgba(255,255,255,0.7)', fontFamily: 'Outfit, sans-serif', textAlign: 'center', opacity: subtitleOpacity, textShadow: '1px 1px 2px rgba(0,0,0,0.2)' }}>
                    Comprehensive solution for scalable outreach
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene18_ResultsReveal: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const scale = spring({ frame, fps, config: { stiffness: 100, damping: 15 } });

    return (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <Particles frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 30, transform: `scale(${scale})` }}>
                <div style={{ fontSize: 62, fontWeight: 700, color: '#fff', fontFamily: 'Outfit, sans-serif', textAlign: 'center', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
                    Consistent, scalable results
                </div>
                <div style={{ fontSize: 36, color: 'rgba(255,255,255,0.7)', fontFamily: 'Outfit, sans-serif', textAlign: 'center', textShadow: '1px 1px 2px rgba(0,0,0,0.2)' }}>
                    From your email campaigns
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene19_FinalCTA: React.FC = () => {
    const frame = useCurrentFrame();
    const glowPulse = Math.sin(frame * 0.1) * 0.3 + 0.7;
    const breathingScale = 1 + Math.sin(frame * 0.08) * 0.015;

    return (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <Particles frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 40, transform: `scale(${breathingScale})` }}>
                <div style={{
                    padding: '50px 100px',
                    borderRadius: 24,
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    boxShadow: `0 0 ${60 * glowPulse}px rgba(255,255,255,0.3)`,
                }}>
                    <div style={{ fontSize: 66, fontWeight: 900, color: '#fff', fontFamily: 'Outfit, sans-serif', textAlign: 'center', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
                        Ready to transform your outreach?
                    </div>
                </div>
                <div style={{ fontSize: 40, color: 'rgba(255,255,255,0.8)', fontFamily: 'Outfit, sans-serif', textAlign: 'center', textShadow: '1px 1px 2px rgba(0,0,0,0.2)' }}>
                    Get started with Instantly.ai today
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene20_CTAButton: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const buttonScale = spring({ frame, fps, config: { stiffness: 120, damping: 12 } });
    const glowPulse = Math.sin(frame * 0.15) * 0.4 + 0.6;

    return (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{
                    transform: `scale(${buttonScale})`,
                    padding: '30px 80px',
                    borderRadius: 16,
                    background: `linear-gradient(135deg, ${BRAND.primary}, rgba(255,255,255,0.8))`,
                    boxShadow: `0 0 ${40 * glowPulse}px ${BRAND.primary}, 0 10px 40px rgba(0,0,0,0.3)`,
                }}>
                    <div style={{ fontSize: 48, fontWeight: 800, color: '#000', fontFamily: 'Outfit, sans-serif', textShadow: '1px 1px 2px rgba(255,255,255,0.3)' }}>
                        Get Started
                    </div>
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene21_URLDisplay: React.FC = () => {
    const frame = useCurrentFrame();
    const url = "https://instantly.ai/";
    const visibleChars = Math.min(Math.floor(frame * 0.8), url.length);
    const displayUrl = url.slice(0, visibleChars);
    const glowPulse = Math.sin(frame * 0.08) * 0.3 + 0.7;

    return (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <Particles frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{
                    fontSize: 52,
                    fontWeight: 700,
                    color: BRAND.primary,
                    fontFamily: 'Outfit, sans-serif',
                    textShadow: `0 0 ${20 * glowPulse}px ${BRAND.primary}`,
                    letterSpacing: 2,
                }}>
                    {displayUrl}
                    <span style={{ opacity: frame % 30 < 15 ? 1 : 0 }}>|</span>
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene22_FinalHold: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const logoScale = spring({ frame, fps, config: { stiffness: 80, damping: 15 } });
    const breathingScale = 1 + Math.sin(frame * 0.06) * 0.01;
    const glowPulse = Math.sin(frame * 0.08) * 0.3 + 0.7;

    return (
        <AbsoluteFill style={{ overflow: 'hidden' }}>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <Particles frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 40, transform: `scale(${breathingScale})` }}>
                <div style={{ transform: `scale(${logoScale})` }}>
                    <Img
                        src={staticFile("/screenshots/instantly-logo.svg")}
                        style={{
                            width: 180,
                            height: 70,
                            objectFit: 'contain',
                            filter: `drop-shadow(0 0 ${40 * glowPulse}px ${BRAND.primary})`,
                        }}
                    />
                </div>
                <div style={{ fontSize: 48, fontWeight: 800, color: '#fff', fontFamily: 'Outfit, sans-serif', textAlign: 'center', textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
                    {BRAND.name}
                </div>
                <div style={{ fontSize: 36, color: BRAND.primary, fontFamily: 'Outfit, sans-serif', textShadow: `0 0 ${15 * glowPulse}px ${BRAND.primary}` }}>
                    {BRAND.url}
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

// Main composition
export const INSTANTLYAISALESENGAGEMENTLEADINTELLIGENCE_20260223_211353_DURATION = 2005;

const InstantlyaiSalesEngagementLeadIntelligence: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
            <Sequence from={0} durationInFrames={20}><Scene1_GridIntro /></Sequence>
            <Sequence from={20} durationInFrames={120}><Scene2_ProblemStatement /></Sequence>
            <Sequence from={140} durationInFrames={100}><Scene3_PainAmplification /></Sequence>
            <Sequence from={240} durationInFrames={80}><Scene4_TransitionScale /></Sequence>
            <Sequence from={320} durationInFrames={100}><Scene5_BrandReveal /></Sequence>
            <Sequence from={420} durationInFrames={80}><Scene6_TaglineShimmer /></Sequence>
            <Sequence from={500} durationInFrames={120}><Scene7_ValueProposition /></Sequence>
            <Sequence from={620} durationInFrames={85}><Scene8_Feature1 /></Sequence>
            <Sequence from={705} durationInFrames={105}><Scene9_Feature2 /></Sequence>
            <Sequence from={810} durationInFrames={75}><Scene10_Feature3 /></Sequence>
            <Sequence from={885} durationInFrames={95}><Scene11_Feature4 /></Sequence>
            <Sequence from={980} durationInFrames={110}><Scene12_Feature5 /></Sequence>
            <Sequence from={1090} durationInFrames={80}><Scene13_Feature6 /></Sequence>
            <Sequence from={1170} durationInFrames={95}><Scene14_Feature7 /></Sequence>
            <Sequence from={1265} durationInFrames={110}><Scene15_Feature8 /></Sequence>
            <Sequence from={1375} durationInFrames={80}><Scene16_SocialProofStats /></Sequence>
            <Sequence from={1455} durationInFrames={100}><Scene17_TestimonialPower /></Sequence>
            <Sequence from={1555} durationInFrames={80}><Scene18_ResultsReveal /></Sequence>
            <Sequence from={1635} durationInFrames={100}><Scene19_FinalCTA /></Sequence>
            <Sequence from={1735} durationInFrames={60}><Scene20_CTAButton /></Sequence>
            <Sequence from={1795} durationInFrames={90}><Scene21_URLDisplay /></Sequence>
            <Sequence from={1885} durationInFrames={120}><Scene22_FinalHold /></Sequence>
        </AbsoluteFill>
    );
};

export default InstantlyaiSalesEngagementLeadIntelligence;