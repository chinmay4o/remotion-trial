import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig, Img, staticFile } from "remotion";
import { BlurText } from '../components/ReactBits';

const BRAND = {
    name: "TypeFrames - AI Video Creation",
    primary: "oklab(0.999994 0.0000455678 0.0000200868 / 0.05)",
    secondary: "#4ECDC4",
    accent: "#FF6B6B",
    url: "https://www.typeframes.com/",
    hero: "/screenshots/typeframes-hero.png",
    full: "/screenshots/typeframes-full.png"
};

const GridBackground: React.FC<{ frame: number; background?: string }> = ({ frame, background }) => (
    <AbsoluteFill style={{ background: background || '#000' }}>
        <div style={{ 
            position: 'absolute', 
            inset: 0, 
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)', 
            backgroundSize: '60px 60px', 
            transform: `translate(${frame * 0.4}px, ${frame * 0.4}px)` 
        }} />
        <div style={{ 
            position: 'absolute', 
            inset: 0, 
            background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.4) 100%)' 
        }} />
    </AbsoluteFill>
);

const CornerBadge: React.FC<{ frame: number }> = ({ frame }) => {
    const opacity = interpolate(frame, [0, 20], [0, 0.6], { extrapolateRight: 'clamp' });
    return (
        <div style={{ position: 'absolute', bottom: 40, right: 40, opacity, display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 12, height: 12, borderRadius: '50%', background: BRAND.secondary, boxShadow: `0 0 15px ${BRAND.secondary}` }} />
            <span style={{ color: '#fff', fontSize: 20, fontWeight: 600, letterSpacing: 2 }}>TYPEFRAMES.AI</span>
        </div>
    );
};

const DepthLayer: React.FC<{ frame: number; text: string }> = ({ frame, text }) => (
    <div style={{ 
        position: 'absolute', 
        top: '10%', 
        left: '-5%', 
        fontSize: 300, 
        fontWeight: 900, 
        opacity: 0.02, 
        color: '#fff', 
        whiteSpace: 'nowrap',
        transform: `translateX(${frame * -1}px) rotate(-5deg)` 
    }}>
        {text}
    </div>
);

const BrowserMockup: React.FC<{ frame: number; src: string; scale?: number }> = ({ frame, src, scale = 1 }) => {
    const entry = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
    return (
        <div style={{ 
            width: 900, 
            height: 560, 
            borderRadius: 16, 
            background: '#1a1a1a', 
            border: '1px solid #333', 
            overflow: 'hidden', 
            boxShadow: '0 30px 100px rgba(0,0,0,0.8)',
            transform: `scale(${entry * scale}) translateY(${(1 - entry) * 100}px)`
        }}>
            <div style={{ height: 40, background: '#0d0d0d', display: 'flex', alignItems: 'center', padding: '0 16px', gap: 8 }}>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41' }} />
                <div style={{ flex: 1, height: 24, background: '#222', borderRadius: 4, margin: '0 20px' }} />
            </div>
            <div style={{ height: 'calc(100% - 40px)', background: '#000', position: 'relative' }}>
                <Img src={staticFile(src)} style={{ width: '100%', height: 'auto' }} />
            </div>
        </div>
    );
};

const PhoneMockup: React.FC<{ frame: number; color?: string }> = ({ frame, color = BRAND.secondary }) => {
    const entry = spring({ frame, fps: 30, config: { stiffness: 120, damping: 12 } });
    return (
        <div style={{ 
            width: 300, 
            height: 600, 
            borderRadius: 45, 
            background: '#0a0a0a', 
            border: '8px solid #1a1a1a', 
            padding: 12, 
            boxShadow: `0 0 80px ${color}20`,
            transform: `scale(${entry}) rotate(${interpolate(frame, [0, 60], [5, 0])}deg)`
        }}>
            <div style={{ width: 80, height: 25, background: '#1a1a1a', borderRadius: '0 0 15px 15px', margin: '0 auto', marginBottom: 10 }} />
            <div style={{ background: '#111', borderRadius: 30, height: 'calc(100% - 35px)', overflow: 'hidden', padding: 20 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: color, marginBottom: 20 }} />
                <div style={{ width: '100%', height: 10, background: '#222', borderRadius: 5, marginBottom: 10 }} />
                <div style={{ width: '70%', height: 10, background: '#222', borderRadius: 5, marginBottom: 30 }} />
                <div style={{ width: '100%', height: 150, background: `linear-gradient(45deg, ${color}40, transparent)`, borderRadius: 15 }} />
            </div>
        </div>
    );
};

// --- Scene Components ---

const Scene1_BlackIntro: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    
    // Smooth entrance animation
    const opacity = spring({
        frame,
        fps,
        config: { stiffness: 80, damping: 20 }
    });
    
    // Subtle pulsing effect for brand elements
    const pulse = Math.sin(frame / 30) * 0.1 + 0.9;
    
    // Rotating gradient animation
    const rotation = (frame / 2) % 360;
    
    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
            {/* Animated gradient background */}
            <div 
                style={{
                    position: 'absolute',
                    inset: 0,
                    background: `conic-gradient(from ${rotation}deg at 50% 50%, 
                        rgba(255, 255, 255, 0.05) 0deg, 
                        oklab(0.999994 0.0000455678 0.0000200868 / 0.08) 90deg,
                        rgba(255, 255, 255, 0.02) 180deg,
                        oklab(0.999994 0.0000455678 0.0000200868 / 0.05) 270deg,
                        rgba(255, 255, 255, 0.05) 360deg)`,
                    opacity: opacity * 0.6
                }}
            />
            
            {/* Subtle grid pattern */}
            <div 
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `
                        linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
                    `,
                    backgroundSize: '80px 80px',
                    opacity: opacity * 0.3
                }}
            />
            
            {/* Brand color accent elements */}
            <div 
                style={{
                    position: 'absolute',
                    top: '20%',
                    left: '15%',
                    width: 120,
                    height: 120,
                    borderRadius: '50%',
                    background: `radial-gradient(circle, oklab(0.999994 0.0000455678 0.0000200868 / 0.15) 0%, transparent 70%)`,
                    filter: 'blur(40px)',
                    transform: `scale(${pulse})`,
                    opacity: opacity
                }}
            />
            
            <div 
                style={{
                    position: 'absolute',
                    bottom: '25%',
                    right: '20%',
                    width: 200,
                    height: 200,
                    borderRadius: '50%',
                    background: `radial-gradient(circle, oklab(0.999994 0.0000455678 0.0000200868 / 0.1) 0%, transparent 60%)`,
                    filter: 'blur(60px)',
                    transform: `scale(${pulse * 0.8})`,
                    opacity: opacity * 0.7
                }}
            />
            
            {/* Center focal point */}
            <div 
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: 300,
                    height: 300,
                    transform: `translate(-50%, -50%) scale(${opacity})`,
                    background: `radial-gradient(circle, oklab(0.999994 0.0000455678 0.0000200868 / 0.2) 0%, transparent 50%)`,
                    borderRadius: '50%',
                    filter: 'blur(80px)',
                    boxShadow: `0 0 200px oklab(0.999994 0.0000455678 0.0000200868 / 0.3)`
                }}
            />
            
            {/* Subtle vignette */}
            <div 
                style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'radial-gradient(circle at center, transparent 40%, rgba(10, 10, 10, 0.6) 100%)',
                    opacity: opacity * 0.8
                }}
            />
        </AbsoluteFill>
    );
};

const Scene2_Problem: React.FC = () => {
    const frame = useCurrentFrame();
    const fps = 30;
    
    // Animation timings
    const containerScale = spring({
        frame,
        fps,
        config: { stiffness: 120, damping: 18 }
    });
    
    const glowIntensity = interpolate(
        frame,
        [0, 60, 120],
        [0.3, 0.6, 0.3],
        { extrapolateRight: 'clamp' }
    );

    const floatY = interpolate(
        frame % 120,
        [0, 60, 120],
        [0, -8, 0],
        { extrapolateRight: 'clamp' }
    );

    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
            {/* Gradient overlay with brand color */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at 50% 40%, oklab(0.999994 0.0000455678 0.0000200868 / ${glowIntensity * 0.08}) 0%, transparent 70%)`
            }} />
            
            {/* Subtle grid pattern */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
                backgroundSize: '60px 60px',
                opacity: 0.4
            }} />
            
            {/* Animated depth layer */}
            <DepthLayer frame={frame} text="EDITING" />
            
            {/* Main content container */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                padding: '60px'
            }}>
                <div style={{
                    transform: `scale(${containerScale}) translateY(${floatY}px)`,
                    padding: '80px 100px',
                    borderRadius: 40,
                    background: 'rgba(0,0,0,0.7)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(20px)',
                    boxShadow: `
                        0 20px 40px rgba(0,0,0,0.3),
                        0 0 80px oklab(0.999994 0.0000455678 0.0000200868 / ${glowIntensity * 0.3}),
                        inset 0 1px 0 rgba(255,255,255,0.1)
                    `,
                    maxWidth: 1400,
                    width: '100%'
                }}>
                    <BlurText 
                        text="Tired of expensive, time-consuming video editing?" 
                        frame={frame} 
                        animateBy="words" 
                        staggerDelay={4}
                        style={{ 
                            fontSize: 64, 
                            fontWeight: 800, 
                            color: '#ffffff', 
                            textAlign: 'center',
                            lineHeight: 1.2,
                            fontFamily: 'Inter, SF Pro Display, system-ui, sans-serif',
                            textShadow: '0 2px 20px rgba(0,0,0,0.5)'
                        }} 
                    />
                </div>
            </div>
            
            {/* Floating particles */}
            {[...Array(6)].map((_, i) => {
                const particleDelay = i * 20;
                const particleY = interpolate(
                    (frame + particleDelay) % 200,
                    [0, 100, 200],
                    [1080, -100, 1080],
                    { extrapolateRight: 'clamp' }
                );
                
                return (
                    <div
                        key={i}
                        style={{
                            position: 'absolute',
                            left: `${20 + i * 15}%`,
                            top: particleY,
                            width: 2,
                            height: 2,
                            background: `oklab(0.999994 0.0000455678 0.0000200868 / 0.6)`,
                            borderRadius: '50%',
                            boxShadow: `0 0 10px oklab(0.999994 0.0000455678 0.0000200868 / 0.8)`
                        }}
                    />
                );
            })}
        </AbsoluteFill>
    );
};

const Scene3_PainPoint: React.FC = () => {
    const frame = useCurrentFrame();
    const fps = 30;
    
    // Main container animation
    const containerScale = spring({ frame: frame - 10, fps, config: { stiffness: 120, damping: 18 } });
    
    // Floating icons animation
    const floatAnimation1 = Math.sin((frame + 0) * 0.08) * 15;
    const floatAnimation2 = Math.sin((frame + 20) * 0.06) * 20;
    const floatAnimation3 = Math.sin((frame + 40) * 0.07) * 18;
    
    // Icons entrance animation
    const icon1Scale = spring({ frame: frame - 20, fps, config: { stiffness: 150, damping: 15 } });
    const icon2Scale = spring({ frame: frame - 35, fps, config: { stiffness: 150, damping: 15 } });
    const icon3Scale = spring({ frame: frame - 50, fps, config: { stiffness: 150, damping: 15 } });
    
    // Text animation
    const textOpacity = spring({ frame: frame - 70, fps, config: { stiffness: 100, damping: 20 } });
    
    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
            {/* Animated gradient background */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at ${50 + Math.sin(frame * 0.02) * 10}% ${50 + Math.cos(frame * 0.015) * 10}%, oklab(0.999994 0.0000455678 0.0000200868 / 0.15) 0%, oklab(0.999994 0.0000455678 0.0000200868 / 0.05) 40%, transparent 70%)`
            }} />
            
            {/* Subtle animated grid */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                backgroundSize: '80px 80px',
                transform: `translate(${Math.sin(frame * 0.01) * 2}px, ${Math.cos(frame * 0.012) * 2}px)`,
                opacity: 0.6
            }} />
            
            {/* Floating particles */}
            {[...Array(8)].map((_, i) => (
                <div key={i} style={{
                    position: 'absolute',
                    left: `${20 + (i * 10) % 80}%`,
                    top: `${30 + (i * 15) % 50}%`,
                    width: 4,
                    height: 4,
                    borderRadius: '50%',
                    backgroundColor: 'oklab(0.999994 0.0000455678 0.0000200868 / 0.4)',
                    transform: `translate(${Math.sin(frame * 0.02 + i) * 30}px, ${Math.cos(frame * 0.015 + i) * 25}px)`,
                    boxShadow: '0 0 10px oklab(0.999994 0.0000455678 0.0000200868 / 0.6)'
                }} />
            ))}
            
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                width: '100%',
                padding: '80px',
                transform: `scale(${containerScale})`,
                opacity: containerScale
            }}>
                {/* Pain point icons */}
                <div style={{
                    display: 'flex',
                    gap: 60,
                    marginBottom: 80,
                    alignItems: 'center'
                }}>
                    {/* Money icon */}
                    <div style={{
                        width: 140,
                        height: 140,
                        borderRadius: 25,
                        background: 'linear-gradient(135deg, oklab(0.999994 0.0000455678 0.0000200868 / 0.15), oklab(0.999994 0.0000455678 0.0000200868 / 0.08))',
                        border: '2px solid oklab(0.999994 0.0000455678 0.0000200868 / 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 60,
                        transform: `translateY(${floatAnimation1}px) scale(${icon1Scale})`,
                        boxShadow: `0 20px 40px rgba(0,0,0,0.4), 0 0 30px oklab(0.999994 0.0000455678 0.0000200868 / 0.2)`,
                        backdropFilter: 'blur(10px)',
                        opacity: icon1Scale
                    }}>
                        💸
                    </div>
                    
                    {/* Time icon */}
                    <div style={{
                        width: 140,
                        height: 140,
                        borderRadius: 25,
                        background: 'linear-gradient(135deg, oklab(0.999994 0.0000455678 0.0000200868 / 0.15), oklab(0.999994 0.0000455678 0.0000200868 / 0.08))',
                        border: '2px solid oklab(0.999994 0.0000455678 0.0000200868 / 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 60,
                        transform: `translateY(${floatAnimation2}px) scale(${icon2Scale})`,
                        boxShadow: `0 20px 40px rgba(0,0,0,0.4), 0 0 30px oklab(0.999994 0.0000455678 0.0000200868 / 0.2)`,
                        backdropFilter: 'blur(10px)',
                        opacity: icon2Scale
                    }}>
                        ⏳
                    </div>
                    
                    {/* Frustration icon */}
                    <div style={{
                        width: 140,
                        height: 140,
                        borderRadius: 25,
                        background: 'linear-gradient(135deg, oklab(0.999994 0.0000455678 0.0000200868 / 0.15), oklab(0.999994 0.0000455678 0.0000200868 / 0.08))',
                        border: '2px solid oklab(0.999994 0.0000455678 0.0000200868 / 0.3)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 60,
                        transform: `translateY(${floatAnimation3}px) scale(${icon3Scale})`,
                        boxShadow: `0 20px 40px rgba(0,0,0,0.4), 0 0 30px oklab(0.999994 0.0000455678 0.0000200868 / 0.2)`,
                        backdropFilter: 'blur(10px)',
                        opacity: icon3Scale
                    }}>
                        😫
                    </div>
                </div>
                
                {/* Main headline */}
                <div style={{
                    maxWidth: 1300,
                    textAlign: 'center',
                    transform: `translateY(${textOpacity * 10 - 10}px)`,
                    opacity: textOpacity
                }}>
                    <BlurText 
                        text="Studio-grade videos shouldn't require a team" 
                        frame={frame - 70}
                        style={{ 
                            fontSize: 72,
                            fontWeight: 800,
                            color: '#ffffff',
                            lineHeight: 1.1,
                            fontFamily: 'Inter, SF Pro Display, system-ui, sans-serif',
                            textShadow: '0 4px 20px rgba(0,0,0,0.5), 0 0 30px oklab(0.999994 0.0000455678 0.0000200868 / 0.3)'
                        }}
                    />
                </div>
                
                {/* Subtle accent line */}
                <div style={{
                    width: 120,
                    height: 3,
                    background: 'linear-gradient(90deg, transparent, oklab(0.999994 0.0000455678 0.0000200868), transparent)',
                    marginTop: 50,
                    borderRadius: 2,
                    transform: `scaleX(${textOpacity})`,
                    boxShadow: '0 0 20px oklab(0.999994 0.0000455678 0.0000200868 / 0.5)'
                }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene4_Solution: React.FC = () => {
    const frame = useCurrentFrame();
    const fps = 30;
    
    // Animation timings
    const textDelay = 30;
    const glowDelay = 45;
    
    // Text animation
    const textProgress = spring({
        frame: frame - textDelay,
        fps,
        config: { stiffness: 120, damping: 15 }
    });
    
    // Glow animation
    const glowProgress = spring({
        frame: frame - glowDelay,
        fps,
        config: { stiffness: 80, damping: 20 }
    });
    
    // Floating animation
    const float = Math.sin(frame * 0.02) * 2;
    
    return (
        <AbsoluteFill>
            {/* Enhanced background with depth */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #0a0a0a 100%)'
            }} />
            
            {/* Brand color glow overlay */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at 50% 40%, oklab(0.999994 0.0000455678 0.0000200868 / 0.08) 0%, transparent 60%)`
            }} />
            
            {/* Subtle grid pattern */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
                backgroundSize: '80px 80px'
            }} />
            
            {/* Floating particles */}
            <div style={{
                position: 'absolute',
                top: '20%',
                left: '15%',
                width: 4,
                height: 4,
                borderRadius: '50%',
                backgroundColor: 'rgba(255,255,255,0.4)',
                transform: `translateY(${float * 0.5}px)`,
                boxShadow: '0 0 20px rgba(255,255,255,0.3)'
            }} />
            
            <div style={{
                position: 'absolute',
                top: '70%',
                right: '20%',
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: 'rgba(255,255,255,0.3)',
                transform: `translateY(${-float * 0.8}px)`,
                boxShadow: '0 0 15px rgba(255,255,255,0.2)'
            }} />
            
            {/* Main content container */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                padding: '80px',
                transform: `translateY(${float}px)`
            }}>
                <div style={{
                    position: 'relative',
                    maxWidth: 1400,
                    textAlign: 'center'
                }}>
                    {/* Dynamic glow effect */}
                    <div style={{
                        position: 'absolute',
                        inset: -60,
                        background: `radial-gradient(circle, oklab(0.999994 0.0000455678 0.0000200868 / ${0.15 * glowProgress}) 0%, transparent 70%)`,
                        filter: 'blur(60px)',
                        transform: `scale(${0.8 + 0.4 * glowProgress})`
                    }} />
                    
                    {/* Enhanced border glow */}
                    <div style={{
                        position: 'absolute',
                        inset: -30,
                        borderRadius: 20,
                        background: `linear-gradient(135deg, oklab(0.999994 0.0000455678 0.0000200868 / ${0.1 * glowProgress}), transparent)`,
                        filter: 'blur(20px)'
                    }} />
                    
                    {/* Main text with animation */}
                    <div style={{
                        position: 'relative',
                        transform: `scale(${0.9 + 0.1 * textProgress})`,
                        opacity: textProgress
                    }}>
                        <BlurText
                            animateBy="words"
                            text="What if one prompt could change everything?"
                            frame={frame}
                            style={{
                                fontSize: 78,
                                fontWeight: 800,
                                fontFamily: 'Inter',
                                color: '#ffffff',
                                lineHeight: 1.1,
                                textShadow: `0 0 40px oklab(0.999994 0.0000455678 0.0000200868 / 0.4), 0 4px 20px rgba(0,0,0,0.8)`
                            }}
                        />
                    </div>
                    
                    {/* Subtle accent elements */}
                    <div style={{
                        position: 'absolute',
                        bottom: -40,
                        left: '50%',
                        transform: `translateX(-50%) scaleX(${textProgress})`,
                        width: 200,
                        height: 2,
                        background: `linear-gradient(90deg, transparent, oklab(0.999994 0.0000455678 0.0000200868 / 0.6), transparent)`,
                        borderRadius: 1
                    }} />
                </div>
            </div>
            
            {/* Corner accent elements */}
            <div style={{
                position: 'absolute',
                top: 60,
                right: 60,
                width: 80,
                height: 2,
                background: `linear-gradient(90deg, transparent, oklab(0.999994 0.0000455678 0.0000200868 / 0.4))`,
                transform: `scaleX(${textProgress})`,
                transformOrigin: 'left'
            }} />
            
            <div style={{
                position: 'absolute',
                bottom: 60,
                left: 60,
                width: 2,
                height: 80,
                background: `linear-gradient(180deg, transparent, oklab(0.999994 0.0000455678 0.0000200868 / 0.4))`,
                transform: `scaleY(${textProgress})`,
                transformOrigin: 'top'
            }} />
        </AbsoluteFill>
    );
};

const Scene5_BrandReveal: React.FC = () => {
    const frame = useCurrentFrame();
    
    // Animation timings
    const phoneEntry = spring({ 
        frame: Math.max(0, frame - 0), 
        fps: 30, 
        config: { stiffness: 120, damping: 18 } 
    });
    
    const textEntry = spring({ 
        frame: Math.max(0, frame - 15), 
        fps: 30, 
        config: { stiffness: 100, damping: 20 } 
    });
    
    const underlineEntry = spring({ 
        frame: Math.max(0, frame - 30), 
        fps: 30, 
        config: { stiffness: 150, damping: 15 } 
    });

    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
            {/* Dynamic gradient background */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(ellipse at 30% 40%, oklab(0.999994 0.0000455678 0.0000200868 / 0.12) 0%, transparent 60%),
                           radial-gradient(ellipse at 70% 80%, oklab(0.999994 0.0000455678 0.0000200868 / 0.08) 0%, transparent 50%)`,
            }} />
            
            {/* Animated grid overlay */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `linear-gradient(rgba(255,255,255,${0.02 + Math.sin(frame * 0.02) * 0.01}) 1px, transparent 1px), 
                                linear-gradient(90deg, rgba(255,255,255,${0.02 + Math.sin(frame * 0.02) * 0.01}) 1px, transparent 1px)`,
                backgroundSize: '80px 80px',
                opacity: 0.6
            }} />
            
            {/* Floating particles */}
            {[...Array(6)].map((_, i) => (
                <div
                    key={i}
                    style={{
                        position: 'absolute',
                        left: `${20 + i * 15}%`,
                        top: `${10 + Math.sin(frame * 0.03 + i) * 20}%`,
                        width: 3,
                        height: 3,
                        borderRadius: '50%',
                        background: 'oklab(0.999994 0.0000455678 0.0000200868 / 0.4)',
                        boxShadow: `0 0 10px oklab(0.999994 0.0000455678 0.0000200868 / 0.6)`,
                        opacity: 0.5 + Math.sin(frame * 0.05 + i * 2) * 0.3,
                    }}
                />
            ))}
            
            {/* Main content container */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                height: '100%',
                width: '100%',
                maxWidth: 1800,
                margin: '0 auto',
                padding: '60px 80px',
                gap: 120
            }}>
                {/* Phone mockup section */}
                <div style={{
                    transform: `translateX(${(1 - phoneEntry) * -200}px) scale(${0.8 + phoneEntry * 0.2})`,
                    opacity: phoneEntry,
                    filter: `drop-shadow(0 20px 40px rgba(0,0,0,0.4))`
                }}>
                    <PhoneMockup frame={frame} />
                    
                    {/* Glow effect behind phone */}
                    <div style={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        width: 400,
                        height: 600,
                        background: `radial-gradient(ellipse, oklab(0.999994 0.0000455678 0.0000200868 / 0.15) 0%, transparent 70%)`,
                        zIndex: -1,
                        borderRadius: 40
                    }} />
                </div>
                
                {/* Text content section */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    maxWidth: 800,
                    transform: `translateX(${(1 - textEntry) * 200}px)`,
                    opacity: textEntry
                }}>
                    {/* Main headline */}
                    <div style={{
                        position: 'relative',
                        marginBottom: 40
                    }}>
                        <BlurText 
                            text="Meet TypeFrames" 
                            frame={Math.max(0, frame - 15)}
                            style={{ 
                                fontSize: 85, 
                                fontWeight: 900, 
                                color: '#ffffff',
                                fontFamily: 'Inter, -apple-system, sans-serif',
                                lineHeight: 1.1,
                                textShadow: `0 4px 20px oklab(0.999994 0.0000455678 0.0000200868 / 0.3)`
                            }} 
                        />
                        
                        {/* Glowing underline */}
                        <div style={{
                            height: 6,
                            width: underlineEntry * 300,
                            background: `linear-gradient(90deg, 
                                       oklab(0.999994 0.0000455678 0.0000200868 / 1) 0%, 
                                       oklab(0.999994 0.0000455678 0.0000200868 / 0.6) 100%)`,
                            marginTop: 25,
                            borderRadius: 3,
                            boxShadow: `0 0 20px oklab(0.999994 0.0000455678 0.0000200868 / 0.5),
                                      0 0 40px oklab(0.999994 0.0000455678 0.0000200868 / 0.3)`,
                            opacity: underlineEntry
                        }} />
                    </div>
                    
                    {/* Tagline */}
                    <div style={{
                        transform: `translateY(${(1 - spring({ 
                            frame: Math.max(0, frame - 45), 
                            fps: 30, 
                            config: { stiffness: 120, damping: 20 } 
                        })) * 30}px)`,
                        opacity: spring({ 
                            frame: Math.max(0, frame - 45), 
                            fps: 30, 
                            config: { stiffness: 120, damping: 20 } 
                        })
                    }}>
                        <BlurText 
                            text="Professional video creation made simple" 
                            frame={Math.max(0, frame - 45)}
                            style={{ 
                                fontSize: 32, 
                                fontWeight: 500, 
                                color: 'rgba(255, 255, 255, 0.8)',
                                fontFamily: 'Inter, -apple-system, sans-serif',
                                lineHeight: 1.4
                            }} 
                        />
                    </div>
                    
                    {/* Feature badges */}
                    <div style={{
                        display: 'flex',
                        gap: 15,
                        marginTop: 50,
                        transform: `translateY(${(1 - spring({ 
                            frame: Math.max(0, frame - 60), 
                            fps: 30, 
                            config: { stiffness: 100, damping: 25 } 
                        })) * 20}px)`,
                        opacity: spring({ 
                            frame: Math.max(0, frame - 60), 
                            fps: 30, 
                            config: { stiffness: 100, damping: 25 } 
                        })
                    }}>
                        {['Code-Free', 'Professional', 'Fast'].map((badge, i) => (
                            <div
                                key={badge}
                                style={{
                                    padding: '12px 24px',
                                    background: 'rgba(255, 255, 255, 0.1)',
                                    borderRadius: 25,
                                    border: `1px solid oklab(0.999994 0.0000455678 0.0000200868 / 0.3)`,
                                    backdropFilter: 'blur(10px)',
                                    fontSize: 16,
                                    fontWeight: 600,
                                    color: '#ffffff',
                                    fontFamily: 'Inter, -apple-system, sans-serif',
                                    boxShadow: `0 4px 20px rgba(0,0,0,0.2), 
                                              inset 0 1px 0 rgba(255,255,255,0.1)`,
                                    transform: `scale(${spring({ 
                                        frame: Math.max(0, frame - 60 - i * 5), 
                                        fps: 30, 
                                        config: { stiffness: 150, damping: 15 } 
                                    })})`
                                }}
                            >
                                {badge}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene6_Tagline: React.FC = () => {
    const frame = useCurrentFrame();
    
    // Main tagline animation
    const taglineScale = spring({
        frame: frame - 10,
        fps: 30,
        config: { stiffness: 120, damping: 18 }
    });
    
    const taglineOpacity = spring({
        frame: frame - 5,
        fps: 30,
        config: { stiffness: 100, damping: 15 }
    });
    
    // Badge container animation
    const badgeScale = spring({
        frame: frame - 20,
        fps: 30,
        config: { stiffness: 150, damping: 20 }
    });
    
    // Glow animation
    const glowIntensity = interpolate(
        frame % 180,
        [0, 90, 180],
        [0.3, 0.6, 0.3],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
    );
    
    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
            {/* Radial gradient background */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at 50% 50%, oklab(0.999994 0.0000455678 0.0000200868 / 0.08) 0%, transparent 60%)`
            }} />
            
            {/* Animated grid background */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
                backgroundSize: '80px 80px',
                opacity: interpolate(frame, [0, 30], [0, 0.5], { extrapolateRight: 'clamp' })
            }} />
            
            {/* Subtle overlay dots */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `radial-gradient(circle at 25% 25%, oklab(0.999994 0.0000455678 0.0000200868 / 0.1) 1px, transparent 1px),
                                 radial-gradient(circle at 75% 75%, oklab(0.999994 0.0000455678 0.0000200868 / 0.1) 1px, transparent 1px)`,
                backgroundSize: '200px 200px, 300px 300px'
            }} />
            
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                width: '100%',
                padding: '80px'
            }}>
                <div style={{
                    transform: `scale(${badgeScale})`,
                    opacity: badgeScale
                }}>
                    <div style={{
                        border: `2px solid oklab(0.999994 0.0000455678 0.0000200868 / 0.9)`,
                        padding: '50px 80px',
                        borderRadius: 120,
                        position: 'relative',
                        background: 'rgba(0, 0, 0, 0.3)',
                        backdropFilter: 'blur(20px)',
                        boxShadow: `
                            0 0 60px oklab(0.999994 0.0000455678 0.0000200868 / ${glowIntensity}),
                            0 0 120px oklab(0.999994 0.0000455678 0.0000200868 / ${glowIntensity * 0.5}),
                            inset 0 1px 0 rgba(255, 255, 255, 0.1)
                        `,
                        maxWidth: 1400,
                        textAlign: 'center' as const
                    }}>
                        {/* Inner glow effect */}
                        <div style={{
                            position: 'absolute',
                            inset: 2,
                            borderRadius: 118,
                            background: `linear-gradient(135deg, 
                                oklab(0.999994 0.0000455678 0.0000200868 / 0.05) 0%, 
                                transparent 50%, 
                                oklab(0.999994 0.0000455678 0.0000200868 / 0.03) 100%)`,
                            pointerEvents: 'none'
                        }} />
                        
                        <div style={{
                            transform: `scale(${taglineScale})`,
                            opacity: taglineOpacity,
                            position: 'relative',
                            zIndex: 2
                        }}>
                            <BlurText
                                animateBy="words"
                                text="Studio-grade videos from a single prompt"
                                frame={frame - 15}
                                style={{
                                    fontSize: 52,
                                    fontWeight: 700,
                                    color: 'oklab(0.999994 0.0000455678 0.0000200868 / 0.95)',
                                    lineHeight: 1.2,
                                    fontFamily: 'Inter, system-ui, sans-serif',
                                    letterSpacing: '-0.02em',
                                    textShadow: '0 2px 20px rgba(0, 0, 0, 0.3)'
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>
            
            {/* Ambient light particles */}
            <div style={{
                position: 'absolute',
                top: '20%',
                right: '15%',
                width: 4,
                height: 4,
                borderRadius: '50%',
                background: 'oklab(0.999994 0.0000455678 0.0000200868 / 0.6)',
                boxShadow: '0 0 20px oklab(0.999994 0.0000455678 0.0000200868 / 0.4)',
                opacity: interpolate(frame % 120, [0, 60, 120], [0.3, 1, 0.3])
            }} />
            
            <div style={{
                position: 'absolute',
                bottom: '30%',
                left: '20%',
                width: 3,
                height: 3,
                borderRadius: '50%',
                background: 'oklab(0.999994 0.0000455678 0.0000200868 / 0.5)',
                boxShadow: '0 0 15px oklab(0.999994 0.0000455678 0.0000200868 / 0.3)',
                opacity: interpolate((frame + 40) % 100, [0, 50, 100], [0.2, 0.8, 0.2])
            }} />
        </AbsoluteFill>
    );
};

const Scene7_CoreValue: React.FC = () => {
    const frame = useCurrentFrame();
    const fps = 30;
    
    // Animation timings
    const containerSpring = spring({ frame, fps, config: { stiffness: 120, damping: 20 } });
    const cardSpring = spring({ frame: frame - 10, fps, config: { stiffness: 100, damping: 18 } });
    const textSpring = spring({ frame: frame - 20, fps, config: { stiffness: 140, damping: 16 } });
    
    // Floating animation for card
    const floatingY = Math.sin((frame / fps) * 2) * 3;
    
    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
            {/* Brand color gradient overlay */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.08) 0%, transparent 60%)`
            }} />
            
            {/* Subtle grid pattern */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
                backgroundSize: '80px 80px'
            }} />
            
            {/* Animated particles */}
            {[...Array(6)].map((_, i) => {
                const delay = i * 8;
                const particleSpring = spring({ frame: frame - delay, fps, config: { stiffness: 60, damping: 20 } });
                const xPos = 200 + (i * 250);
                const yPos = 150 + Math.sin((frame + i * 30) / 20) * 40;
                
                return (
                    <div
                        key={i}
                        style={{
                            position: 'absolute',
                            left: xPos,
                            top: yPos,
                            width: 4,
                            height: 4,
                            borderRadius: '50%',
                            background: 'rgba(255, 255, 255, 0.15)',
                            opacity: particleSpring,
                            transform: `translateY(${Math.sin((frame + i * 40) / 25) * 20}px)`
                        }}
                    />
                );
            })}
            
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                width: '100%',
                padding: '60px 120px'
            }}>
                {/* Animated feature card */}
                <div style={{
                    width: '100%',
                    maxWidth: 1200,
                    height: 280,
                    background: 'linear-gradient(135deg, rgba(15, 15, 15, 0.95) 0%, rgba(25, 25, 25, 0.8) 100%)',
                    borderRadius: 24,
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    padding: 50,
                    marginBottom: 60,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 24,
                    backdropFilter: 'blur(20px)',
                    boxShadow: `
                        0 25px 50px rgba(0, 0, 0, 0.25),
                        inset 0 1px 0 rgba(255, 255, 255, 0.1),
                        0 0 0 1px rgba(255, 255, 255, 0.05)
                    `,
                    transform: `
                        scale(${containerSpring}) 
                        translateY(${floatingY}px)
                    `,
                    opacity: containerSpring
                }}>
                    
                    {/* Code-like bars with staggered animation */}
                    <div style={{
                        width: '85%',
                        height: 16,
                        background: 'rgba(255, 255, 255, 0.12)',
                        borderRadius: 8,
                        opacity: cardSpring,
                        transform: `translateX(${(1 - cardSpring) * -50}px)`,
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            position: 'absolute',
                            inset: 0,
                            background: 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.1) 50%, transparent 100%)',
                            transform: `translateX(${Math.sin(frame / 20) * 100}%)`
                        }} />
                    </div>
                    
                    <div style={{
                        width: '70%',
                        height: 16,
                        background: 'rgba(255, 255, 255, 0.08)',
                        borderRadius: 8,
                        opacity: spring({ frame: frame - 5, fps, config: { stiffness: 100, damping: 18 } }),
                        transform: `translateX(${(1 - spring({ frame: frame - 5, fps, config: { stiffness: 100, damping: 18 } })) * -50}px)`
                    }} />
                    
                    <div style={{
                        width: '92%',
                        height: 16,
                        background: 'rgba(255, 255, 255, 0.08)',
                        borderRadius: 8,
                        opacity: spring({ frame: frame - 10, fps, config: { stiffness: 100, damping: 18 } }),
                        transform: `translateX(${(1 - spring({ frame: frame - 10, fps, config: { stiffness: 100, damping: 18 } })) * -50}px)`
                    }} />
                    
                    <div style={{
                        width: '65%',
                        height: 16,
                        background: 'rgba(255, 255, 255, 0.06)',
                        borderRadius: 8,
                        opacity: spring({ frame: frame - 15, fps, config: { stiffness: 100, damping: 18 } }),
                        transform: `translateX(${(1 - spring({ frame: frame - 15, fps, config: { stiffness: 100, damping: 18 } })) * -50}px)`
                    }} />
                    
                    {/* Animated cursor */}
                    <div style={{
                        position: 'absolute',
                        right: 50 + Math.sin(frame / 15) * 20,
                        bottom: 60,
                        width: 2,
                        height: 20,
                        background: 'rgba(255, 255, 255, 0.8)',
                        borderRadius: 1,
                        opacity: Math.abs(Math.sin(frame / 10)) * cardSpring
                    }} />
                </div>
                
                {/* Main headline with proper responsive sizing */}
                <div style={{
                    maxWidth: 1400,
                    textAlign: 'center',
                    transform: `translateY(${(1 - textSpring) * 30}px)`,
                    opacity: textSpring
                }}>
                    <BlurText 
                        text="Transform plain-English visions into professional motion graphics" 
                        frame={frame - 20}
                        style={{ 
                            fontSize: 64, 
                            fontWeight: 800, 
                            color: '#ffffff',
                            lineHeight: 1.1,
                            fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
                            textShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
                        }} 
                    />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene8_Speed: React.FC = () => {
    const frame = useCurrentFrame();
    const fps = 30;
    
    // Main animation timing
    const mainAnimation = spring({
        frame,
        fps,
        config: { stiffness: 120, damping: 20 }
    });
    
    // Staggered animations
    const textDelay = 10;
    const textAnimation = spring({
        frame: frame - textDelay,
        fps,
        config: { stiffness: 150, damping: 18 }
    });
    
    const mockupDelay = 20;
    const mockupAnimation = spring({
        frame: frame - mockupDelay,
        fps,
        config: { stiffness: 100, damping: 22 }
    });
    
    // Floating animation for mockup
    const floatOffset = Math.sin(frame * 0.05) * 8;
    
    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
            {/* Dynamic gradient background */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at 30% 40%, oklab(0.999994 0.0000455678 0.0000200868 / 0.08) 0%, transparent 50%), radial-gradient(circle at 70% 60%, oklab(0.999994 0.0000455678 0.0000200868 / 0.05) 0%, transparent 70%)`,
                opacity: mainAnimation
            }} />
            
            {/* Animated grid pattern */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
                backgroundSize: '80px 80px',
                transform: `translate(${frame * 0.2}px, ${frame * 0.1}px)`,
                opacity: 0.6
            }} />
            
            {/* Glowing orbs for depth */}
            <div style={{
                position: 'absolute',
                top: '20%',
                left: '10%',
                width: 300,
                height: 300,
                borderRadius: '50%',
                background: `radial-gradient(circle, oklab(0.999994 0.0000455678 0.0000200868 / 0.15) 0%, transparent 70%)`,
                transform: `scale(${mainAnimation}) translate(${Math.sin(frame * 0.03) * 20}px, ${Math.cos(frame * 0.03) * 15}px)`,
                filter: 'blur(40px)'
            }} />
            
            <div style={{
                position: 'absolute',
                bottom: '15%',
                right: '15%',
                width: 200,
                height: 200,
                borderRadius: '50%',
                background: `radial-gradient(circle, oklab(0.999994 0.0000455678 0.0000200868 / 0.1) 0%, transparent 70%)`,
                transform: `scale(${mainAnimation * 0.8}) translate(${Math.cos(frame * 0.025) * 30}px, ${Math.sin(frame * 0.025) * 20}px)`,
                filter: 'blur(50px)'
            }} />
            
            {/* Main content container */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                width: '100%',
                padding: '60px 80px',
                gap: 80,
                maxWidth: 1800,
                margin: '0 auto'
            }}>
                {/* Left side - Text content */}
                <div style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    transform: `translateX(${-50 + (textAnimation * 50)}px)`,
                    opacity: textAnimation
                }}>
                    {/* Speed badge */}
                    <div style={{
                        padding: '12px 24px',
                        borderRadius: 50,
                        background: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        marginBottom: 40,
                        backdropFilter: 'blur(20px)',
                        boxShadow: `0 8px 32px oklab(0.999994 0.0000455678 0.0000200868 / 0.2)`,
                        transform: `scale(${textAnimation})`
                    }}>
                        <BlurText
                            animateBy="words"
                            text="⚡ Lightning Fast"
                            frame={frame - textDelay}
                            style={{
                                fontSize: 18,
                                fontWeight: 600,
                                color: '#fff',
                                fontFamily: 'Inter'
                            }}
                        />
                    </div>
                    
                    {/* Main headline */}
                    <div style={{ maxWidth: 600, marginBottom: 30 }}>
                        <BlurText
                            animateBy="words"
                            text="Professional animations in seconds"
                            frame={frame - textDelay - 5}
                            style={{
                                fontSize: 64,
                                fontWeight: 800,
                                color: '#fff',
                                lineHeight: 1.1,
                                fontFamily: 'Inter',
                                textShadow: `0 0 40px oklab(0.999994 0.0000455678 0.0000200868 / 0.3)`
                            }}
                        />
                    </div>
                    
                    {/* Supporting text */}
                    <div style={{ maxWidth: 500 }}>
                        <BlurText
                            animateBy="words"
                            text="Create stunning motion graphics without the complexity. Perfect results every time."
                            frame={frame - textDelay - 10}
                            style={{
                                fontSize: 22,
                                fontWeight: 400,
                                color: 'rgba(255, 255, 255, 0.7)',
                                lineHeight: 1.4,
                                fontFamily: 'Inter'
                            }}
                        />
                    </div>
                </div>
                
                {/* Right side - Browser mockup */}
                <div style={{
                    flex: 1.2,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    transform: `translateX(${50 - (mockupAnimation * 50)}px) translateY(${floatOffset}px) scale(${0.7 + (mockupAnimation * 0.3)})`,
                    opacity: mockupAnimation
                }}>
                    <div style={{
                        position: 'relative',
                        filter: `drop-shadow(0 20px 60px oklab(0.999994 0.0000455678 0.0000200868 / 0.3))`
                    }}>
                        {/* Glow effect behind mockup */}
                        <div style={{
                            position: 'absolute',
                            inset: -40,
                            background: `radial-gradient(ellipse, oklab(0.999994 0.0000455678 0.0000200868 / 0.2) 0%, transparent 70%)`,
                            borderRadius: 20,
                            filter: 'blur(30px)',
                            zIndex: 0
                        }} />
                        
                        <BrowserMockup 
                            frame={frame - mockupDelay} 
                            src={BRAND.hero} 
                            scale={0.85}
                        />
                    </div>
                </div>
            </div>
            
            {/* Animated particles */}
            {[...Array(6)].map((_, i) => (
                <div
                    key={i}
                    style={{
                        position: 'absolute',
                        left: `${20 + i * 15}%`,
                        top: `${10 + Math.sin(i) * 20}%`,
                        width: 4,
                        height: 4,
                        borderRadius: '50%',
                        background: 'oklab(0.999994 0.0000455678 0.0000200868 / 0.6)',
                        transform: `translateY(${Math.sin(frame * 0.02 + i) * 30}px) scale(${mainAnimation})`,
                        opacity: mainAnimation * 0.8,
                        filter: 'blur(1px)'
                    }}
                />
            ))}
        </AbsoluteFill>
    );
};

const Scene9_Quality: React.FC = () => {
    const frame = useCurrentFrame();
    const fps = 30;
    
    // Main entrance animation
    const mainScale = spring({
        frame,
        fps,
        config: { stiffness: 120, damping: 18 }
    });
    
    // Staggered text animation
    const textDelay = 15;
    const textScale = spring({
        frame: frame - textDelay,
        fps,
        config: { stiffness: 150, damping: 15 }
    });
    
    // Background pulse animation
    const pulse = Math.sin(frame * 0.03) * 0.1 + 0.9;
    
    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
            {/* Animated gradient background */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at ${50 + Math.sin(frame * 0.02) * 10}% ${50 + Math.cos(frame * 0.015) * 8}%, oklab(0.999994 0.0000455678 0.0000200868 / 0.15) 0%, transparent 70%)`
            }} />
            
            {/* Subtle animated grid */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                backgroundSize: '80px 80px',
                opacity: pulse * 0.5,
                transform: `translate(${Math.sin(frame * 0.01) * 2}px, ${Math.cos(frame * 0.01) * 2}px)`
            }} />
            
            {/* Content container with proper centering */}
            <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                height: '100%',
                padding: '60px',
                gap: 80,
                transform: `scale(${mainScale})`,
                opacity: mainScale
            }}>
                {/* Browser mockup with enhanced animation */}
                <div style={{ 
                    flex: 1.2,
                    transform: `translateX(${(1 - mainScale) * -100}px)`,
                    filter: `drop-shadow(0 20px 40px oklab(0.999994 0.0000455678 0.0000200868 / 0.3))`
                }}>
                    <BrowserMockup 
                        frame={frame} 
                        src={BRAND.hero} 
                        scale={0.85}
                    />
                </div>
                
                {/* Text content with proper constraints */}
                <div style={{ 
                    flex: 1,
                    maxWidth: 600,
                    transform: `translateX(${(1 - textScale) * 100}px)`,
                    opacity: textScale
                }}>
                    {/* Quality badge */}
                    <div style={{
                        backgroundColor: 'oklab(0.999994 0.0000455678 0.0000200868 / 0.1)',
                        border: '1px solid oklab(0.999994 0.0000455678 0.0000200868 / 0.3)',
                        borderRadius: 25,
                        padding: '8px 20px',
                        marginBottom: 30,
                        display: 'inline-block',
                        backdropFilter: 'blur(10px)',
                        boxShadow: '0 8px 32px oklab(0.999994 0.0000455678 0.0000200868 / 0.2)',
                        transform: `scale(${textScale * 0.8 + 0.2})`
                    }}>
                        <BlurText 
                            text="4K QUALITY" 
                            frame={frame - 10}
                            style={{ 
                                fontSize: 16, 
                                fontWeight: 600, 
                                color: 'white',
                                letterSpacing: 1
                            }} 
                        />
                    </div>
                    
                    {/* Main headline with proper sizing */}
                    <div style={{ marginBottom: 25 }}>
                        <BlurText 
                            text="High-fidelity exports" 
                            frame={frame - textDelay}
                            style={{ 
                                fontSize: 58, 
                                fontWeight: 800, 
                                color: 'white',
                                lineHeight: 1.1,
                                textShadow: '0 4px 20px oklab(0.999994 0.0000455678 0.0000200868 / 0.4)'
                            }} 
                        />
                    </div>
                    
                    {/* Supporting text */}
                    <div style={{
                        opacity: textScale * 0.8,
                        transform: `translateY(${(1 - textScale) * 20}px)`
                    }}>
                        <BlurText 
                            text="Crystal clear, professional-grade video output with pixel-perfect precision" 
                            frame={frame - textDelay - 8}
                            style={{ 
                                fontSize: 24, 
                                fontWeight: 400, 
                                color: 'rgba(255,255,255,0.7)',
                                lineHeight: 1.4,
                                maxWidth: 500
                            }} 
                        />
                    </div>
                    
                    {/* Animated accent line */}
                    <div style={{
                        width: `${textScale * 80}px`,
                        height: 3,
                        background: 'linear-gradient(90deg, oklab(0.999994 0.0000455678 0.0000200868 / 1), transparent)',
                        marginTop: 30,
                        borderRadius: 2,
                        boxShadow: '0 0 20px oklab(0.999994 0.0000455678 0.0000200868 / 0.5)'
                    }} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene10_Automation: React.FC = () => {
    const frame = useCurrentFrame();
    const fps = 30;
    
    // Enhanced animations with proper timing
    const browserScale = spring({ 
        frame: frame - 10, 
        fps, 
        config: { stiffness: 120, damping: 18 } 
    });
    
    const textOpacity = spring({ 
        frame: frame - 30, 
        fps, 
        config: { stiffness: 100, damping: 15 } 
    });
    
    const floatAnimation = Math.sin((frame / fps) * 2) * 5;
    
    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
            {/* Animated gradient overlay with brand color */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `
                    radial-gradient(circle at 30% 40%, oklab(0.999994 0.0000455678 0.0000200868 / 0.08) 0%, transparent 50%),
                    radial-gradient(circle at 70% 60%, oklab(0.999994 0.0000455678 0.0000200868 / 0.05) 0%, transparent 60%),
                    linear-gradient(135deg, rgba(15,15,15,1) 0%, rgba(5,5,5,1) 100%)
                `
            }} />
            
            {/* Animated grid pattern */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `
                    linear-gradient(rgba(255,255,255,${0.02 + Math.sin(frame / 60) * 0.01}) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,${0.02 + Math.sin(frame / 60) * 0.01}) 1px, transparent 1px)
                `,
                backgroundSize: '80px 80px',
                transform: `translate(${Math.sin(frame / 120) * 2}px, ${Math.cos(frame / 100) * 1}px)`
            }} />
            
            {/* Floating particles */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `
                    radial-gradient(circle at ${20 + Math.sin(frame / 80) * 10}% ${30 + Math.cos(frame / 90) * 10}%, oklab(0.999994 0.0000455678 0.0000200868 / 0.15) 2px, transparent 2px),
                    radial-gradient(circle at ${80 + Math.sin(frame / 70) * 8}% ${70 + Math.cos(frame / 85) * 8}%, oklab(0.999994 0.0000455678 0.0000200868 / 0.1) 1px, transparent 1px),
                    radial-gradient(circle at ${60 + Math.sin(frame / 95) * 12}% ${20 + Math.cos(frame / 75) * 12}%, oklab(0.999994 0.0000455678 0.0000200868 / 0.08) 1px, transparent 1px)
                `
            }} />
            
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                width: '100%',
                padding: '80px 60px'
            }}>
                {/* Browser mockup with enhanced styling */}
                <div style={{
                    transform: `scale(${browserScale * 0.8}) translateY(${floatAnimation}px)`,
                    opacity: browserScale,
                    filter: `drop-shadow(0 20px 60px oklab(0.999994 0.0000455678 0.0000200868 / 0.3))`,
                    marginBottom: 60
                }}>
                    <BrowserMockup 
                        frame={frame} 
                        src={BRAND.hero} 
                        scale={0.75}
                    />
                </div>
                
                {/* Enhanced text with proper constraints */}
                <div style={{
                    opacity: textOpacity,
                    transform: `translateY(${(1 - textOpacity) * 30}px)`,
                    maxWidth: 1400,
                    textAlign: 'center'
                }}>
                    <BlurText 
                        animateBy="words" 
                        text="Automated scene building and complex transitions" 
                        frame={frame - 30}
                        style={{ 
                            fontSize: 64,
                            fontWeight: 800,
                            fontFamily: 'Inter, SF Pro, system-ui, sans-serif',
                            color: '#ffffff',
                            lineHeight: 1.1,
                            letterSpacing: '-0.02em',
                            textShadow: `0 0 40px oklab(0.999994 0.0000455678 0.0000200868 / 0.4), 0 8px 32px rgba(0,0,0,0.8)`
                        }} 
                    />
                </div>
                
                {/* Subtle accent elements */}
                <div style={{
                    position: 'absolute',
                    bottom: 100,
                    display: 'flex',
                    gap: 8,
                    opacity: textOpacity * 0.6
                }}>
                    {[0, 1, 2].map((i) => (
                        <div key={i} style={{
                            width: 40 + i * 8,
                            height: 3,
                            backgroundColor: 'oklab(0.999994 0.0000455678 0.0000200868 / 0.4)',
                            borderRadius: 2,
                            transform: `scaleX(${spring({ frame: frame - 60 - i * 5, fps, config: { stiffness: 100, damping: 15 } })})`,
                            boxShadow: `0 0 20px oklab(0.999994 0.0000455678 0.0000200868 / 0.5)`
                        }} />
                    ))}
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene11_UseCases: React.FC = () => {
    const frame = useCurrentFrame();
    const fps = 30;
    
    // Enhanced background with brand color integration
    const backgroundOpacity = spring({
        frame,
        fps,
        config: { stiffness: 120, damping: 20 }
    });
    
    // Staggered icon animations
    const icons = [
        { emoji: '📱', label: 'Social Media' },
        { emoji: '💻', label: 'Web Content' },
        { emoji: '🎬', label: 'Video Ads' },
        { emoji: '🎨', label: 'Brand Stories' }
    ];
    
    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
            {/* Animated gradient background with brand color */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `
                    radial-gradient(circle at 30% 20%, oklab(0.999994 0.0000455678 0.0000200868 / 0.08) 0%, transparent 50%),
                    radial-gradient(circle at 70% 80%, oklab(0.999994 0.0000455678 0.0000200868 / 0.05) 0%, transparent 60%),
                    linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%)
                `,
                opacity: backgroundOpacity
            }} />
            
            {/* Subtle animated grid */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `
                    linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)
                `,
                backgroundSize: '80px 80px',
                opacity: 0.6,
                transform: `translate(${Math.sin(frame / 60) * 10}px, ${Math.cos(frame / 80) * 5}px)`
            }} />
            
            {/* Main content container */}
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                width: '100%',
                padding: '80px'
            }}>
                
                {/* Icon grid with enhanced styling */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(2, 1fr)',
                    gap: 40,
                    marginBottom: 80
                }}>
                    {icons.map((icon, i) => {
                        const iconScale = spring({
                            frame: frame - i * 8,
                            fps,
                            config: { stiffness: 150, damping: 18 }
                        });
                        
                        const iconRotate = spring({
                            frame: frame - i * 8 - 10,
                            fps,
                            config: { stiffness: 100, damping: 20 }
                        });
                        
                        return (
                            <div
                                key={i}
                                style={{
                                    width: 140,
                                    height: 140,
                                    borderRadius: 35,
                                    background: `
                                        linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)
                                    `,
                                    border: '2px solid rgba(255,255,255,0.1)',
                                    backdropFilter: 'blur(10px)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: 65,
                                    transform: `
                                        scale(${iconScale}) 
                                        rotate(${iconRotate * 5}deg)
                                    `,
                                    boxShadow: `
                                        0 10px 30px rgba(0,0,0,0.3),
                                        0 0 0 1px rgba(255,255,255,0.05),
                                        inset 0 1px 0 rgba(255,255,255,0.1)
                                    `,
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}
                            >
                                {/* Subtle inner glow */}
                                <div style={{
                                    position: 'absolute',
                                    inset: 0,
                                    borderRadius: 33,
                                    background: `radial-gradient(circle at 50% 30%, oklab(0.999994 0.0000455678 0.0000200868 / 0.1) 0%, transparent 70%)`,
                                    opacity: iconScale
                                }} />
                                
                                <span style={{ position: 'relative', zIndex: 1 }}>
                                    {icon.emoji}
                                </span>
                            </div>
                        );
                    })}
                </div>
                
                {/* Enhanced title with better typography */}
                <div style={{
                    maxWidth: 1200,
                    textAlign: 'center'
                }}>
                    <BlurText
                        animateBy="words"
                        text="Social ads • Product demos • Brand stories"
                        frame={frame - 15}
                        style={{
                            fontSize: 56,
                            fontWeight: 700,
                            fontFamily: 'Inter, SF Pro Display, system-ui, sans-serif',
                            color: '#ffffff',
                            lineHeight: 1.2,
                            textShadow: `
                                0 0 20px oklab(0.999994 0.0000455678 0.0000200868 / 0.3),
                                0 2px 4px rgba(0,0,0,0.5)
                            `,
                            letterSpacing: '-0.02em'
                        }}
                    />
                </div>
                
                {/* Subtle animated accent line */}
                <div style={{
                    width: spring({
                        frame: frame - 25,
                        fps,
                        config: { stiffness: 120, damping: 20 }
                    }) * 300,
                    height: 3,
                    background: `linear-gradient(90deg, 
                        transparent 0%, 
                        oklab(0.999994 0.0000455678 0.0000200868 / 0.6) 50%, 
                        transparent 100%
                    )`,
                    marginTop: 40,
                    borderRadius: 2,
                    boxShadow: `0 0 10px oklab(0.999994 0.0000455678 0.0000200868 / 0.4)`
                }} />
            </div>
            
            {/* Floating particles for extra polish */}
            {[...Array(6)].map((_, i) => {
                const particleX = 200 + i * 250;
                const particleY = 300 + Math.sin(i) * 200;
                const particleDelay = i * 10;
                
                const particleOpacity = spring({
                    frame: frame - particleDelay,
                    fps,
                    config: { stiffness: 80, damping: 25 }
                });
                
                return (
                    <div
                        key={`particle-${i}`}
                        style={{
                            position: 'absolute',
                            left: particleX,
                            top: particleY,
                            width: 4,
                            height: 4,
                            borderRadius: '50%',
                            background: 'oklab(0.999994 0.0000455678 0.0000200868 / 0.4)',
                            opacity: particleOpacity * 0.6,
                            transform: `translateY(${Math.sin((frame + i * 20) / 30) * 20}px)`,
                            boxShadow: `0 0 6px oklab(0.999994 0.0000455678 0.0000200868 / 0.6)`
                        }}
                    />
                );
            })}
        </AbsoluteFill>
    );
};

const Scene12_Audience: React.FC = () => {
    const frame = useCurrentFrame();
    const fps = 30;
    
    // Main text animation
    const textProgress = spring({
        frame: frame - 10,
        fps,
        config: { stiffness: 120, damping: 18 }
    });
    
    // Avatar animations with staggered entrance
    const avatarDelay = 25;
    const avatarSpring = (index: number) => spring({
        frame: frame - (avatarDelay + index * 8),
        fps,
        config: { stiffness: 150, damping: 12 }
    });
    
    // Floating animation for avatars
    const float = (index: number) => Math.sin((frame + index * 20) / 20) * 3;
    
    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
            {/* Radial gradient overlay */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(circle at 50% 30%, oklab(0.999994 0.0000455678 0.0000200868 / 0.08) 0%, transparent 60%)'
            }} />
            
            {/* Subtle grid pattern */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
                backgroundSize: '80px 80px'
            }} />
            
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                width: '100%',
                padding: '60px'
            }}>
                {/* Main headline */}
                <div style={{
                    maxWidth: 1200,
                    textAlign: 'center',
                    marginBottom: 60,
                    transform: `translateY(${(1 - textProgress) * 30}px)`,
                    opacity: textProgress
                }}>
                    <BlurText
                        text="Perfect for marketers, founders, and creative professionals"
                        frame={frame}
                        style={{
                            fontSize: 58,
                            fontWeight: 800,
                            color: 'oklab(0.999994 0.0000455678 0.0000200868)',
                            lineHeight: 1.2,
                            textShadow: '0 0 30px oklab(0.999994 0.0000455678 0.0000200868 / 0.3)'
                        }}
                    />
                </div>
                
                {/* Avatar row */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: 30,
                    flexWrap: 'wrap'
                }}>
                    {[1, 2, 3, 4, 5].map(i => {
                        const progress = avatarSpring(i);
                        const floatY = float(i);
                        
                        return (
                            <div
                                key={i}
                                style={{
                                    width: 80,
                                    height: 80,
                                    borderRadius: '50%',
                                    background: `linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)`,
                                    border: `3px solid oklab(0.999994 0.0000455678 0.0000200868 / 0.6)`,
                                    boxShadow: `
                                        0 0 20px oklab(0.999994 0.0000455678 0.0000200868 / 0.3),
                                        inset 0 2px 10px rgba(255, 255, 255, 0.1)
                                    `,
                                    transform: `
                                        scale(${progress * 0.9 + 0.1})
                                        translateY(${floatY}px)
                                    `,
                                    opacity: progress,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}
                            >
                                {/* Avatar inner glow */}
                                <div style={{
                                    position: 'absolute',
                                    inset: 4,
                                    borderRadius: '50%',
                                    background: 'radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.15) 0%, transparent 70%)'
                                }} />
                                
                                {/* Avatar icon/placeholder */}
                                <div style={{
                                    width: 30,
                                    height: 30,
                                    backgroundColor: 'oklab(0.999994 0.0000455678 0.0000200868 / 0.4)',
                                    borderRadius: '50%',
                                    position: 'relative',
                                    zIndex: 1
                                }} />
                            </div>
                        );
                    })}
                </div>
                
                {/* Supporting badge */}
                <div style={{
                    marginTop: 50,
                    transform: `translateY(${(1 - textProgress) * 20}px)`,
                    opacity: textProgress * 0.8
                }}>
                    <div style={{
                        padding: '12px 24px',
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        borderRadius: 25,
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)'
                    }}>
                        <BlurText
                            text="Join thousands of satisfied users"
                            frame={frame - 20}
                            style={{
                                fontSize: 16,
                                fontWeight: 500,
                                color: 'rgba(255, 255, 255, 0.7)',
                                letterSpacing: '0.5px'
                            }}
                        />
                    </div>
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene13_Power: React.FC = () => {
    const frame = useCurrentFrame();
    const fps = 30;
    
    // Entrance animations
    const borderScale = spring({ frame, fps, config: { stiffness: 120, damping: 20 } });
    const textDelay = 15;
    const textOpacity = spring({ frame: frame - textDelay, fps, config: { stiffness: 100, damping: 15 } });
    
    // Floating animation for the border
    const floatY = Math.sin(frame * 0.05) * 3;
    
    // Pulsing glow effect
    const glowIntensity = 0.3 + Math.sin(frame * 0.08) * 0.2;
    
    return (
        <AbsoluteFill>
            {/* Enhanced background with depth */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 50%, #0a0a0a 100%)'
            }} />
            
            {/* Brand color radial gradient overlay */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at 50% 50%, oklab(0.999994 0.0000455678 0.0000200868 / 0.15) 0%, transparent 60%)`
            }} />
            
            {/* Subtle grid pattern */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
                backgroundSize: '80px 80px'
            }} />
            
            {/* Animated particles */}
            <div style={{
                position: 'absolute',
                inset: 0,
                overflow: 'hidden'
            }}>
                {[...Array(6)].map((_, i) => {
                    const particleY = ((frame * 0.5 + i * 50) % 1200) - 100;
                    const particleX = 200 + i * 250 + Math.sin(frame * 0.03 + i) * 100;
                    return (
                        <div
                            key={i}
                            style={{
                                position: 'absolute',
                                left: particleX,
                                top: particleY,
                                width: 4,
                                height: 4,
                                background: `oklab(0.999994 0.0000455678 0.0000200868 / ${0.6 * textOpacity})`,
                                borderRadius: '50%',
                                boxShadow: `0 0 20px oklab(0.999994 0.0000455678 0.0000200868 / 0.8)`
                            }}
                        />
                    );
                })}
            </div>
            
            {/* Main content container */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                width: '100%',
                padding: '80px'
            }}>
                <div style={{
                    transform: `scale(${borderScale}) translateY(${floatY}px)`,
                    opacity: borderScale,
                    maxWidth: 1400,
                    textAlign: 'center'
                }}>
                    {/* Glowing border container */}
                    <div style={{
                        position: 'relative',
                        padding: '80px 100px',
                        border: '3px solid rgba(255, 255, 255, 0.3)',
                        borderRadius: 24,
                        background: 'rgba(0, 0, 0, 0.4)',
                        backdropFilter: 'blur(20px)',
                        boxShadow: `
                            0 0 60px oklab(0.999994 0.0000455678 0.0000200868 / ${glowIntensity}),
                            inset 0 1px 0 rgba(255, 255, 255, 0.1),
                            0 20px 40px rgba(0, 0, 0, 0.3)
                        `
                    }}>
                        {/* Inner glow effect */}
                        <div style={{
                            position: 'absolute',
                            inset: 3,
                            borderRadius: 21,
                            background: `linear-gradient(45deg, 
                                oklab(0.999994 0.0000455678 0.0000200868 / 0.05) 0%, 
                                transparent 50%, 
                                oklab(0.999994 0.0000455678 0.0000200868 / 0.05) 100%)`,
                            pointerEvents: 'none'
                        }} />
                        
                        {/* Main text */}
                        <div style={{
                            opacity: textOpacity,
                            transform: `translateY(${(1 - textOpacity) * 20}px)`
                        }}>
                            <BlurText
                                animateBy="words"
                                text="COMMAND THE POWER"
                                frame={frame - textDelay}
                                style={{
                                    fontSize: 72,
                                    fontWeight: 900,
                                    color: '#ffffff',
                                    fontFamily: 'Inter, system-ui, sans-serif',
                                    lineHeight: 1.1,
                                    textShadow: `0 0 40px oklab(0.999994 0.0000455678 0.0000200868 / 0.6)`,
                                    marginBottom: 20
                                }}
                            />
                            <BlurText
                                animateBy="words"
                                text="OF A STUDIO"
                                frame={frame - textDelay - 8}
                                style={{
                                    fontSize: 72,
                                    fontWeight: 900,
                                    color: '#ffffff',
                                    fontFamily: 'Inter, system-ui, sans-serif',
                                    lineHeight: 1.1,
                                    textShadow: `0 0 40px oklab(0.999994 0.0000455678 0.0000200868 / 0.6)`
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene14_Proof: React.FC = () => {
    const frame = useCurrentFrame();
    
    // Smooth animations
    const countScale = spring({ 
        frame, 
        fps: 30, 
        config: { stiffness: 120, damping: 18 },
        delay: 10
    });
    
    const textOpacity = spring({ 
        frame, 
        fps: 30, 
        config: { stiffness: 100, damping: 20 },
        delay: 20
    });
    
    const backgroundPulse = spring({ 
        frame: frame % 180, 
        fps: 30, 
        config: { stiffness: 50, damping: 25 },
        from: 0,
        to: 1
    });
    
    const count = Math.floor(interpolate(frame, [0, 90], [1000, 5000]));
    
    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
            {/* Animated gradient background */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at 50% 40%, rgba(255, 255, 255, ${0.08 + backgroundPulse * 0.04}) 0%, transparent 60%)`
            }} />
            
            {/* Subtle grid pattern */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
                backgroundSize: '80px 80px',
                opacity: 0.4
            }} />
            
            {/* Glowing orb effect */}
            <div style={{
                position: 'absolute',
                top: '30%',
                left: '50%',
                transform: 'translateX(-50%)',
                width: 600,
                height: 600,
                background: `radial-gradient(circle, rgba(255, 255, 255, ${0.03 + backgroundPulse * 0.02}) 0%, transparent 70%)`,
                borderRadius: '50%',
                filter: 'blur(40px)'
            }} />
            
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                width: '100%',
                padding: '80px 60px'
            }}>
                {/* Animated counter with glow */}
                <div style={{
                    transform: `scale(${countScale})`,
                    opacity: countScale,
                    marginBottom: 60
                }}>
                    <div style={{
                        fontSize: 140,
                        fontWeight: 900,
                        color: '#ffffff',
                        fontFamily: 'Inter, sans-serif',
                        textShadow: `0 0 60px rgba(255, 255, 255, ${0.3 + backgroundPulse * 0.2})`,
                        filter: `drop-shadow(0 0 30px rgba(255, 255, 255, 0.4))`,
                        lineHeight: 1
                    }}>
                        {count.toLocaleString()}+
                    </div>
                </div>
                
                {/* Animated description text */}
                <div style={{
                    opacity: textOpacity,
                    transform: `translateY(${(1 - textOpacity) * 30}px)`,
                    maxWidth: 1200,
                    textAlign: 'center'
                }}>
                    <BlurText 
                        text="Join thousands creating professional videos instantly" 
                        frame={frame - 20}
                        style={{ 
                            fontSize: 56, 
                            fontWeight: 700, 
                            color: '#ffffff', 
                            fontFamily: 'Inter, sans-serif',
                            lineHeight: 1.2,
                            textShadow: '0 2px 20px rgba(0, 0, 0, 0.5)'
                        }} 
                    />
                </div>
                
                {/* Floating accent elements */}
                <div style={{
                    position: 'absolute',
                    top: '20%',
                    right: '10%',
                    width: 3,
                    height: 120,
                    background: `linear-gradient(to bottom, rgba(255, 255, 255, ${0.4 + backgroundPulse * 0.3}), transparent)`,
                    transform: `rotate(45deg) scale(${0.8 + backgroundPulse * 0.2})`
                }} />
                
                <div style={{
                    position: 'absolute',
                    bottom: '25%',
                    left: '15%',
                    width: 3,
                    height: 80,
                    background: `linear-gradient(to bottom, rgba(255, 255, 255, ${0.3 + backgroundPulse * 0.2}), transparent)`,
                    transform: `rotate(-30deg) scale(${0.9 + backgroundPulse * 0.1})`
                }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene15_CTA: React.FC = () => {
    const frame = useCurrentFrame();
    const fps = 30;
    
    // Enhanced animations with proper timing
    const btnScale = spring({ 
        frame: frame - 10, 
        fps, 
        config: { stiffness: 120, damping: 18 } 
    });
    
    const btnGlow = interpolate(
        frame,
        [0, 30, 60],
        [0.3, 0.7, 0.3],
        { extrapolateRight: 'clamp' }
    );
    
    const textDelay = 20;
    const textOpacity = spring({ 
        frame: frame - textDelay, 
        fps, 
        config: { stiffness: 100, damping: 15 } 
    });
    
    const backgroundPulse = interpolate(
        frame,
        [0, 60, 120],
        [0.1, 0.2, 0.1],
        { extrapolateRight: 'clamp' }
    );

    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
            {/* Dynamic gradient background */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at 50% 50%, oklab(0.999994 0.0000455678 0.0000200868 / ${backgroundPulse}) 0%, transparent 70%)`
            }} />
            
            {/* Subtle grid overlay */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
                backgroundSize: '80px 80px',
                opacity: 0.4
            }} />
            
            {/* Floating particles for depth */}
            <div style={{
                position: 'absolute',
                top: '20%',
                left: '15%',
                width: 4,
                height: 4,
                backgroundColor: 'oklab(0.999994 0.0000455678 0.0000200868 / 0.6)',
                borderRadius: '50%',
                boxShadow: '0 0 20px oklab(0.999994 0.0000455678 0.0000200868 / 0.8)',
                transform: `translateY(${Math.sin(frame * 0.05) * 20}px)`
            }} />
            
            <div style={{
                position: 'absolute',
                top: '70%',
                right: '20%',
                width: 6,
                height: 6,
                backgroundColor: 'oklab(0.999994 0.0000455678 0.0000200868 / 0.4)',
                borderRadius: '50%',
                boxShadow: '0 0 15px oklab(0.999994 0.0000455678 0.0000200868 / 0.6)',
                transform: `translateY(${Math.sin(frame * 0.03 + 2) * 30}px)`
            }} />
            
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                width: '100%',
                padding: '80px',
                maxWidth: 1400,
                margin: '0 auto'
            }}>
                {/* CTA Button with enhanced styling */}
                <div style={{ 
                    transform: `scale(${btnScale})`,
                    background: `linear-gradient(135deg, oklab(0.999994 0.0000455678 0.0000200868) 0%, oklab(0.999994 0.0000455678 0.0000200868 / 0.9) 100%)`,
                    padding: '25px 70px',
                    borderRadius: 60,
                    boxShadow: `0 0 ${60 * btnGlow}px oklab(0.999994 0.0000455678 0.0000200868 / ${btnGlow}), 
                               0 20px 40px rgba(0,0,0,0.3),
                               inset 0 1px 0 rgba(255,255,255,0.1)`,
                    marginBottom: 50,
                    border: '1px solid oklab(0.999994 0.0000455678 0.0000200868 / 0.2)',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                }}>
                    <span style={{ 
                        fontSize: 52,
                        fontWeight: 800,
                        color: '#000',
                        fontFamily: 'Inter, sans-serif',
                        letterSpacing: '-0.5px',
                        textShadow: '0 1px 2px rgba(0,0,0,0.1)'
                    }}>
                        GENERATE VIDEO
                    </span>
                </div>
                
                {/* Subtitle with proper animation */}
                <div style={{
                    opacity: textOpacity,
                    transform: `translateY(${(1 - textOpacity) * 30}px)`,
                    textAlign: 'center',
                    maxWidth: 900
                }}>
                    <BlurText 
                        animateBy="words" 
                        text="Start creating studio-grade videos today" 
                        frame={frame - textDelay}
                        style={{ 
                            fontSize: 38,
                            fontWeight: 500,
                            color: '#ffffff',
                            fontFamily: 'Inter, sans-serif',
                            lineHeight: 1.3,
                            letterSpacing: '-0.2px',
                            textShadow: '0 2px 8px rgba(0,0,0,0.3)'
                        }} 
                    />
                </div>
                
                {/* Subtle call-to-action indicator */}
                <div style={{
                    marginTop: 40,
                    opacity: textOpacity * 0.7,
                    transform: `translateY(${Math.sin(frame * 0.08) * 8}px)`
                }}>
                    <div style={{
                        width: 2,
                        height: 30,
                        background: `linear-gradient(to bottom, oklab(0.999994 0.0000455678 0.0000200868), transparent)`,
                        borderRadius: 1
                    }} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene16_URL: React.FC = () => {
    const frame = useCurrentFrame();
    
    // Main URL container animation
    const containerScale = spring({ 
        frame: frame - 10, 
        fps: 30, 
        config: { stiffness: 120, damping: 18 } 
    });
    
    const containerOpacity = spring({ 
        frame: frame - 5, 
        fps: 30, 
        config: { stiffness: 100, damping: 15 } 
    });
    
    // Glow pulse animation
    const glowIntensity = 0.3 + Math.sin(frame * 0.1) * 0.15;
    
    // Background particles animation
    const particle1Y = Math.sin(frame * 0.05) * 20;
    const particle2Y = Math.cos(frame * 0.04) * 15;
    const particle3Y = Math.sin(frame * 0.06) * 25;
    
    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
            {/* Animated background gradient */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at ${50 + Math.sin(frame * 0.02) * 10}% ${50 + Math.cos(frame * 0.03) * 10}%, rgba(255,255,255,0.08) 0%, transparent 60%)`
            }} />
            
            {/* Grid pattern */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
                backgroundSize: '80px 80px',
                opacity: 0.5
            }} />
            
            {/* Floating particles */}
            <div style={{
                position: 'absolute',
                top: 200 + particle1Y,
                left: 300,
                width: 4,
                height: 4,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.3)',
                opacity: Math.sin(frame * 0.08) * 0.5 + 0.5
            }} />
            <div style={{
                position: 'absolute',
                top: 600 + particle2Y,
                right: 250,
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.2)',
                opacity: Math.cos(frame * 0.06) * 0.4 + 0.6
            }} />
            <div style={{
                position: 'absolute',
                bottom: 300 + particle3Y,
                left: 150,
                width: 3,
                height: 3,
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.4)',
                opacity: Math.sin(frame * 0.09) * 0.3 + 0.7
            }} />
            
            {/* Main content container */}
            <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                height: '100%',
                width: '100%',
                padding: '60px'
            }}>
                <div style={{ 
                    background: 'rgba(255,255,255,0.08)',
                    backdropFilter: 'blur(20px)',
                    padding: '60px 100px',
                    borderRadius: 24,
                    border: '1px solid rgba(255,255,255,0.15)',
                    transform: `scale(${containerScale})`,
                    opacity: containerOpacity,
                    boxShadow: `
                        0 20px 60px rgba(0,0,0,0.3),
                        0 0 80px rgba(255,255,255,${glowIntensity}),
                        inset 0 1px 0 rgba(255,255,255,0.1)
                    `,
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    {/* Inner glow effect */}
                    <div style={{
                        position: 'absolute',
                        inset: 0,
                        background: `radial-gradient(circle at 50% 0%, rgba(255,255,255,0.05) 0%, transparent 70%)`,
                        pointerEvents: 'none'
                    }} />
                    
                    {/* URL text with enhanced styling */}
                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <BlurText 
                            animateBy="words" 
                            text="www.typeframes.com" 
                            frame={frame} 
                            style={{ 
                                fontSize: 72, 
                                fontWeight: 800, 
                                color: '#ffffff',
                                fontFamily: 'Inter, system-ui, sans-serif',
                                letterSpacing: '-0.5px',
                                textShadow: `
                                    0 0 30px rgba(255,255,255,0.3),
                                    0 4px 8px rgba(0,0,0,0.5)
                                `
                            }} 
                        />
                    </div>
                    
                    {/* Subtle animated border */}
                    <div style={{
                        position: 'absolute',
                        inset: -1,
                        borderRadius: 24,
                        padding: 1,
                        background: `linear-gradient(${frame * 2}deg, rgba(255,255,255,0.2), rgba(255,255,255,0.05), rgba(255,255,255,0.2))`,
                        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                        WebkitMaskComposite: 'xor',
                        opacity: 0.7
                    }} />
                </div>
            </div>
            
            {/* Corner accent elements */}
            <div style={{
                position: 'absolute',
                top: 40,
                left: 40,
                width: 60,
                height: 2,
                background: 'rgba(255,255,255,0.3)',
                transform: `translateX(${Math.sin(frame * 0.03) * 10}px)`
            }} />
            <div style={{
                position: 'absolute',
                top: 40,
                left: 40,
                width: 2,
                height: 60,
                background: 'rgba(255,255,255,0.3)',
                transform: `translateY(${Math.cos(frame * 0.03) * 10}px)`
            }} />
            
            <div style={{
                position: 'absolute',
                bottom: 40,
                right: 40,
                width: 60,
                height: 2,
                background: 'rgba(255,255,255,0.3)',
                transform: `translateX(${Math.sin(frame * 0.03 + Math.PI) * 10}px)`
            }} />
            <div style={{
                position: 'absolute',
                bottom: 40,
                right: 40,
                width: 2,
                height: 60,
                background: 'rgba(255,255,255,0.3)',
                transform: `translateY(${Math.cos(frame * 0.03 + Math.PI) * 10}px)`
            }} />
        </AbsoluteFill>
    );
};

const Scene17_Final: React.FC = () => {
    const frame = useCurrentFrame();
    const fps = 30;
    
    // Enhanced animations with staggered timing
    const logoScale = spring({
        frame: frame - 10,
        fps,
        config: { stiffness: 120, damping: 18 }
    });
    
    const titleScale = spring({
        frame: frame - 25,
        fps,
        config: { stiffness: 140, damping: 20 }
    });
    
    const urlOpacity = spring({
        frame: frame - 45,
        fps,
        config: { stiffness: 100, damping: 15 }
    });
    
    const glowIntensity = Math.sin(frame * 0.1) * 0.3 + 0.7;
    
    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0a' }}>
            {/* Animated radial gradient background */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at 50% 40%, oklab(0.999994 0.0000455678 0.0000200868 / ${0.08 * glowIntensity}) 0%, transparent 60%)`
            }} />
            
            {/* Dynamic grid overlay */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(oklab(0.999994 0.0000455678 0.0000200868 / 0.02) 1px, transparent 1px), linear-gradient(90deg, oklab(0.999994 0.0000455678 0.0000200868 / 0.02) 1px, transparent 1px)',
                backgroundSize: '80px 80px',
                opacity: 0.4 + Math.sin(frame * 0.05) * 0.2
            }} />
            
            {/* Subtle noise texture for depth */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)" opacity="0.02"/%3E%3C/svg%3E")',
                mixBlendMode: 'overlay'
            }} />
            
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                width: '100%',
                padding: '80px'
            }}>
                {/* Enhanced logo with premium styling */}
                <div style={{
                    width: 180,
                    height: 180,
                    background: 'linear-gradient(135deg, oklab(0.999994 0.0000455678 0.0000200868 / 0.9), oklab(0.999994 0.0000455678 0.0000200868 / 0.7))',
                    borderRadius: 35,
                    marginBottom: 60,
                    transform: `scale(${logoScale})`,
                    opacity: logoScale,
                    boxShadow: `
                        0 0 80px oklab(0.999994 0.0000455678 0.0000200868 / ${0.4 * glowIntensity}),
                        0 20px 60px rgba(0,0,0,0.3),
                        inset 0 1px 0 rgba(255,255,255,0.2)
                    `,
                    border: '1px solid oklab(0.999994 0.0000455678 0.0000200868 / 0.3)',
                    position: 'relative',
                    overflow: 'hidden'
                }}>
                    {/* Inner glow effect */}
                    <div style={{
                        position: 'absolute',
                        inset: 4,
                        borderRadius: 31,
                        background: 'linear-gradient(135deg, transparent 0%, oklab(0.999994 0.0000455678 0.0000200868 / 0.1) 50%, transparent 100%)',
                    }} />
                </div>
                
                {/* Brand title with enhanced styling */}
                <div style={{
                    transform: `scale(${titleScale})`,
                    opacity: titleScale,
                    maxWidth: 1400,
                    textAlign: 'center',
                    marginBottom: 30
                }}>
                    <BlurText 
                        text="TypeFrames" 
                        frame={frame - 25}
                        style={{ 
                            fontSize: 88,
                            fontWeight: 900,
                            color: '#ffffff',
                            letterSpacing: '-2px',
                            textShadow: `
                                0 0 40px oklab(0.999994 0.0000455678 0.0000200868 / 0.5),
                                0 4px 20px rgba(0,0,0,0.4)
                            `
                        }} 
                    />
                </div>
                
                {/* URL with subtle animation and professional styling */}
                <div style={{
                    transform: `translateY(${(1 - urlOpacity) * 20}px)`,
                    opacity: urlOpacity * 0.8,
                    padding: '16px 32px',
                    borderRadius: 50,
                    background: 'rgba(255,255,255,0.03)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.06)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.2)'
                }}>
                    <BlurText 
                        animateBy="words"
                        text="www.typeframes.com" 
                        frame={frame - 45}
                        style={{ 
                            fontSize: 32,
                            fontWeight: 500,
                            color: 'oklab(0.999994 0.0000455678 0.0000200868 / 0.9)',
                            letterSpacing: '1px',
                            textTransform: 'lowercase'
                        }} 
                    />
                </div>
                
                {/* Subtle floating elements for extra polish */}
                <div style={{
                    position: 'absolute',
                    top: '20%',
                    left: '15%',
                    width: 4,
                    height: 4,
                    borderRadius: '50%',
                    background: 'oklab(0.999994 0.0000455678 0.0000200868 / 0.3)',
                    transform: `translateY(${Math.sin(frame * 0.08) * 10}px)`,
                    opacity: 0.6
                }} />
                
                <div style={{
                    position: 'absolute',
                    bottom: '25%',
                    right: '20%',
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: 'oklab(0.999994 0.0000455678 0.0000200868 / 0.2)',
                    transform: `translateY(${Math.sin(frame * 0.06 + Math.PI) * 15}px)`,
                    opacity: 0.4
                }} />
            </div>
        </AbsoluteFill>
    );
};

export const TypeFramesAIVideoCreation: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: "#000" }}>
            <Sequence from={0} durationInFrames={3}><Scene1_BlackIntro /></Sequence>
            <Sequence from={3} durationInFrames={90}><Scene2_Problem /></Sequence>
            <Sequence from={93} durationInFrames={72}><Scene3_PainPoint /></Sequence>
            <Sequence from={165} durationInFrames={78}><Scene4_Solution /></Sequence>
            <Sequence from={243} durationInFrames={65}><Scene5_BrandReveal /></Sequence>
            <Sequence from={308} durationInFrames={60}><Scene6_Tagline /></Sequence>
            <Sequence from={368} durationInFrames={82}><Scene7_CoreValue /></Sequence>
            <Sequence from={450} durationInFrames={75}><Scene8_Speed /></Sequence>
            <Sequence from={525} durationInFrames={68}><Scene9_Quality /></Sequence>
            <Sequence from={593} durationInFrames={85}><Scene10_Automation /></Sequence>
            <Sequence from={678} durationInFrames={70}><Scene11_UseCases /></Sequence>
            <Sequence from={748} durationInFrames={80}><Scene12_Audience /></Sequence>
            <Sequence from={828} durationInFrames={75}><Scene13_Power /></Sequence>
            <Sequence from={903} durationInFrames={90}><Scene14_Proof /></Sequence>
            <Sequence from={993} durationInFrames={75}><Scene15_CTA /></Sequence>
            <Sequence from={1068} durationInFrames={90}><Scene16_URL /></Sequence>
            <Sequence from={1158} durationInFrames={90}><Scene17_Final /></Sequence>
            <CornerBadge frame={useCurrentFrame()} />
        </AbsoluteFill>
    );
};

export default TypeFramesAIVideoCreation;