import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate, spring, Easing } from "remotion";

// Typography: DM Sans - Premium font for modern SaaS
const BRAND = {
    name: "Superlinks",
    primary: "#F56B3D",
    secondary: "#FFB84D",
    dark: "#0a0a0f",
    accent: "#F56B3D",
    url: "https://superlinks.ai",
    fontHeading: "'DM Sans', sans-serif",
    fontBody: "'DM Sans', sans-serif",
    tagline: "Turn Your Knowledge Into Income"
};

// ============================================================================
// TIMING CONFIGURATION - Continuous flow with morph zones
// ============================================================================
const SCENE_DURATION = 136;
const MORPH_DURATION = 35; // Frames dedicated to morphing between scenes

// Scene boundaries (content peaks in middle, morphs at edges)
const getSceneInfo = (sceneIndex: number) => {
    const start = sceneIndex * SCENE_DURATION;
    const end = start + SCENE_DURATION;
    const morphInEnd = start + MORPH_DURATION; // Morph-in zone
    const morphOutStart = end - MORPH_DURATION; // Morph-out zone
    return { start, end, morphInEnd, morphOutStart };
};

// Helper: Get scene progress with morph phases
const getScenePhase = (frame: number, sceneIndex: number) => {
    const { start, end, morphInEnd, morphOutStart } = getSceneInfo(sceneIndex);
    const localFrame = frame - start;

    // Progress through entire scene (0 to 1)
    const sceneProgress = interpolate(frame, [start, end], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    // Morph-in: 0 at start, 1 when morph complete
    const morphInProgress = interpolate(frame, [start, morphInEnd], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    // Morph-out: 1 at start of morph, 0 at scene end
    const morphOutProgress = interpolate(frame, [morphOutStart, end], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    // Content visibility (full during middle, fading at edges)
    const contentVisibility = Math.min(morphInProgress, morphOutProgress);

    // Is this frame within this scene's range?
    const isActive = frame >= start && frame < end;

    // Is this frame in a morph zone?
    const isMorphingIn = frame >= start && frame < morphInEnd;
    const isMorphingOut = frame >= morphOutStart && frame < end;

    return {
        localFrame,
        sceneProgress,
        morphInProgress,
        morphOutProgress,
        contentVisibility,
        isActive,
        isMorphingIn,
        isMorphingOut
    };
};

// ============================================================================
// CONTINUOUS FLOWING BACKGROUND
// ============================================================================
const ContinuousBackground: React.FC<{ frame: number }> = ({ frame }) => {
    const progress = frame / 1500;

    // Flowing energy stream that persists throughout
    const streamY = 540 + Math.sin(frame * 0.008) * 50;
    const streamPhase = frame * 0.02;

    // Color evolution based on overall progress
    const hue = 15 + progress * 25; // Orange to gold shift

    return (
        <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
            {/* Base gradient */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `linear-gradient(135deg,
                    #0a0a12 0%,
                    #0d0d18 50%,
                    #0a0a12 100%)`
            }} />

            {/* Central energy glow that moves */}
            <div style={{
                position: 'absolute',
                left: 960 + Math.sin(frame * 0.006) * 150 - 400,
                top: streamY - 300,
                width: 800,
                height: 600,
                background: `radial-gradient(ellipse,
                    hsla(${hue}, 85%, 55%, 0.12) 0%,
                    hsla(${hue}, 85%, 55%, 0.04) 40%,
                    transparent 70%)`,
                filter: 'blur(40px)',
                pointerEvents: 'none'
            }} />

            {/* Continuous flowing particles - these NEVER stop */}
            <svg width="1920" height="1080" viewBox="0 0 1920 1080"
                 style={{ position: 'absolute', inset: 0 }}>
                <defs>
                    <linearGradient id="flow-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={BRAND.primary} stopOpacity="0" />
                        <stop offset="50%" stopColor={BRAND.primary} stopOpacity="0.6" />
                        <stop offset="100%" stopColor={BRAND.primary} stopOpacity="0" />
                    </linearGradient>
                </defs>

                {/* Main flowing energy stream */}
                <path
                    d={`M -100 ${streamY}
                        Q 480 ${streamY + Math.sin(streamPhase) * 80} 960 ${streamY}
                        Q 1440 ${streamY - Math.sin(streamPhase) * 80} 2020 ${streamY}`}
                    fill="none"
                    stroke="url(#flow-gradient)"
                    strokeWidth="3"
                    opacity={0.4}
                />

                {/* Flowing particles along the stream */}
                {Array.from({ length: 20 }, (_, i) => {
                    const t = ((frame * 0.008 + i * 0.05) % 1);
                    const x = t * 2020 - 100;
                    const waveOffset = Math.sin(t * Math.PI * 2 + streamPhase) * 80;
                    const y = streamY + waveOffset * (t < 0.5 ? 1 : -1);
                    const size = 2 + Math.sin(i) * 1;
                    const opacity = 0.3 + Math.sin(t * Math.PI) * 0.4;

                    return (
                        <circle
                            key={i}
                            cx={x}
                            cy={y}
                            r={size}
                            fill={i % 3 === 0 ? BRAND.primary : BRAND.secondary}
                            opacity={opacity}
                        />
                    );
                })}

                {/* Ambient floating particles */}
                {Array.from({ length: 30 }, (_, i) => {
                    const baseX = (i * 137 + 50) % 1920;
                    const baseY = (i * 89 + 30) % 1080;
                    const x = baseX + Math.sin(frame * 0.01 + i * 0.5) * 30;
                    const y = baseY + Math.cos(frame * 0.008 + i * 0.3) * 25;
                    const size = 1 + (i % 3);
                    const opacity = 0.05 + (i % 5) * 0.02;

                    return (
                        <circle
                            key={`ambient-${i}`}
                            cx={x}
                            cy={y}
                            r={size}
                            fill={i % 4 === 0 ? BRAND.primary : '#ffffff'}
                            opacity={opacity}
                        />
                    );
                })}
            </svg>
        </div>
    );
};

// ============================================================================
// MORPH TRANSITION COMPONENTS
// ============================================================================

// Morphing particles that transform between shapes
interface MorphParticle {
    fromX: number;
    fromY: number;
    toX: number;
    toY: number;
    color: string;
    size: number;
}

const MorphingParticles: React.FC<{
    particles: MorphParticle[];
    progress: number; // 0 = from positions, 1 = to positions
    opacity?: number;
}> = ({ particles, progress, opacity = 1 }) => {
    const easedProgress = Easing.bezier(0.4, 0, 0.2, 1)(progress);

    return (
        <>
            {particles.map((p, i) => {
                const x = interpolate(easedProgress, [0, 1], [p.fromX, p.toX]);
                const y = interpolate(easedProgress, [0, 1], [p.fromY, p.toY]);
                const scale = 1 + Math.sin(progress * Math.PI) * 0.3; // Bulge during morph

                return (
                    <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r={p.size * scale}
                        fill={p.color}
                        opacity={opacity}
                    />
                );
            })}
        </>
    );
};

// ============================================================================
// SCENE 1: KNOWLEDGE TRAPPED
// ============================================================================
const Scene1_KnowledgeTrapped: React.FC<{
    frame: number;
    phase: ReturnType<typeof getScenePhase>;
    nextPhase: ReturnType<typeof getScenePhase>;
}> = ({ frame, phase, nextPhase }) => {
    const { localFrame, morphInProgress, morphOutProgress, contentVisibility } = phase;

    // Brain animation
    const brainScale = interpolate(morphInProgress, [0, 1], [0.5, 1]);
    const brainRotation = Math.sin(localFrame * 0.02) * 3;

    // Chains pulse
    const chainPulse = 0.5 + Math.sin(localFrame * 0.1) * 0.2;

    // During morph-out: chains break apart and scatter toward barrier positions
    const chainScatter = interpolate(morphOutProgress, [0, 1], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    // Text animations
    const textOpacity = contentVisibility;
    const textY = interpolate(morphInProgress, [0, 1], [30, 0]);

    return (
        <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: phase.isActive ? 1 : 0,
            pointerEvents: phase.isActive ? 'auto' : 'none'
        }}>
            {/* Text */}
            <div style={{
                textAlign: 'center',
                opacity: textOpacity,
                transform: `translateY(${textY}px)`
            }}>
                <div style={{
                    fontSize: 56,
                    fontWeight: 700,
                    fontFamily: BRAND.fontHeading,
                    color: '#ffffff',
                }}>
                    Your Knowledge Stays Trapped
                </div>
                <div style={{
                    fontSize: 38,
                    fontWeight: 400,
                    fontFamily: BRAND.fontHeading,
                    color: '#a0a0a0',
                    marginTop: 16,
                }}>
                    While others profit from theirs
                </div>
            </div>

            {/* SVG Animation */}
            <div style={{ marginTop: 50 }}>
                <svg width="500" height="350" viewBox="0 0 500 350" style={{ display: 'block', margin: '0 auto' }}>
                    <defs>
                        <filter id="brain-glow-1">
                            <feGaussianBlur stdDeviation="4" result="blur"/>
                            <feMerge>
                                <feMergeNode in="blur"/>
                                <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                        </filter>
                        <linearGradient id="brain-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9"/>
                            <stop offset="100%" stopColor="#cccccc" stopOpacity="0.7"/>
                        </linearGradient>
                    </defs>

                    {/* Central brain - morphs smaller during transition */}
                    <g transform={`translate(250, 150) rotate(${brainRotation}) scale(${brainScale * (1 - chainScatter * 0.3)})`}
                       opacity={contentVisibility}>
                        <ellipse cx="0" cy="-10" rx="55" ry="50" fill="none"
                                 stroke="url(#brain-grad-1)" strokeWidth="2.5" filter="url(#brain-glow-1)"/>
                        <ellipse cx="-25" cy="0" rx="30" ry="35" fill="none"
                                 stroke="url(#brain-grad-1)" strokeWidth="2"/>
                        <ellipse cx="25" cy="0" rx="30" ry="35" fill="none"
                                 stroke="url(#brain-grad-1)" strokeWidth="2"/>
                        <ellipse cx="0" cy="0" rx="25" ry="22" fill="#ffffff" opacity="0.08"/>
                    </g>

                    {/* Chains - scatter during morph-out toward barrier icon positions */}
                    {Array.from({ length: 6 }, (_, i) => {
                        const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
                        const radius = 85;

                        // Start positions (around brain)
                        const startX = 250 + Math.cos(angle) * radius;
                        const startY = 150 + Math.sin(angle) * radius * 0.7;

                        // End positions (toward next scene barrier icons)
                        const targetX = 150 + (i % 3) * 100;
                        const targetY = 175;

                        // Interpolate during scatter
                        const x = interpolate(chainScatter, [0, 1], [startX, targetX]);
                        const y = interpolate(chainScatter, [0, 1], [startY, targetY]);
                        const chainOpacity = chainPulse * contentVisibility;
                        const scatter = chainScatter * 20;

                        return (
                            <g key={i} opacity={chainOpacity}>
                                <circle
                                    cx={x + Math.sin(i + localFrame * 0.1) * scatter}
                                    cy={y + Math.cos(i + localFrame * 0.1) * scatter}
                                    r={6 - chainScatter * 2}
                                    fill="#555555"
                                    stroke="#808080"
                                    strokeWidth="2"
                                />
                            </g>
                        );
                    })}

                    {/* Lock - transforms into X mark during morph */}
                    <g transform={`translate(250, 280) scale(${1 - chainScatter * 0.5})`}
                       opacity={contentVisibility * (1 - chainScatter * 0.8)}>
                        <rect x="-20" y="-15" width="40" height="30" rx="4"
                              fill="#404040" stroke="#707070" strokeWidth="2"/>
                        <circle cx="0" cy="0" r="5" fill="#808080"/>
                    </g>
                </svg>
            </div>
        </div>
    );
};

// ============================================================================
// SCENE 2: TECHNICAL BARRIERS
// ============================================================================
const Scene2_TechnicalBarriers: React.FC<{
    frame: number;
    phase: ReturnType<typeof getScenePhase>;
    prevPhase: ReturnType<typeof getScenePhase>;
    nextPhase: ReturnType<typeof getScenePhase>;
}> = ({ frame, phase, prevPhase, nextPhase }) => {
    const { localFrame, morphInProgress, morphOutProgress, contentVisibility } = phase;

    const barriers = [
        { symbol: '</>', label: 'Code', x: 180, y: 150, color: '#ff6b6b' },
        { symbol: '$', label: 'Payments', x: 350, y: 150, color: '#feca57' },
        { symbol: '@', label: 'Marketing', x: 520, y: 150, color: '#54a0ff' },
    ];

    // During morph-in: particles from scene 1 converge into barrier positions
    const formProgress = morphInProgress;

    // During morph-out: barriers explode outward into burst rays
    const explodeProgress = interpolate(morphOutProgress, [0, 1], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    // Text
    const textOpacity = contentVisibility;
    const textY = interpolate(morphInProgress, [0, 1], [30, 0]);

    return (
        <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: phase.isActive ? 1 : 0,
            pointerEvents: phase.isActive ? 'auto' : 'none'
        }}>
            {/* Text */}
            <div style={{
                textAlign: 'center',
                opacity: textOpacity,
                transform: `translateY(${textY}px)`
            }}>
                <div style={{
                    fontSize: 52,
                    fontWeight: 700,
                    fontFamily: BRAND.fontHeading,
                    color: '#ffffff',
                }}>
                    Technical Barriers Block Success
                </div>
                <div style={{
                    fontSize: 36,
                    fontWeight: 400,
                    fontFamily: BRAND.fontHeading,
                    color: '#a0a0a0',
                    marginTop: 16,
                }}>
                    Coding, hosting, payments, marketing...
                </div>
            </div>

            {/* SVG */}
            <div style={{ marginTop: 50 }}>
                <svg width="700" height="300" viewBox="0 0 700 300" style={{ display: 'block', margin: '0 auto' }}>
                    <defs>
                        <filter id="barrier-glow-2">
                            <feGaussianBlur stdDeviation="3" result="blur"/>
                            <feMerge>
                                <feMergeNode in="blur"/>
                                <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                        </filter>
                    </defs>

                    {/* Brick walls - form during morph-in */}
                    {[{ tx: 100, ty: 0 }, { tx: 550, ty: 30 }].map((wall, wi) => (
                        <g key={wi} transform={`translate(${wall.tx}, ${wall.ty})`}
                           opacity={formProgress * contentVisibility * 0.7}>
                            {Array.from({ length: 3 }, (_, row) => (
                                Array.from({ length: 3 }, (_, col) => (
                                    <rect
                                        key={`${row}-${col}`}
                                        x={col * 45 + (row % 2) * 22}
                                        y={row * 25 + 50}
                                        width="40"
                                        height="20"
                                        rx="2"
                                        fill="none"
                                        stroke="#606060"
                                        strokeWidth="1.5"
                                        opacity={0.7}
                                    />
                                ))
                            ))}
                        </g>
                    ))}

                    {/* Barrier icons - form from converging particles, explode to rays */}
                    {barriers.map((barrier, i) => {
                        const delay = i * 0.15;
                        const iconForm = interpolate(formProgress, [delay, delay + 0.5], [0, 1], {
                            extrapolateLeft: 'clamp',
                            extrapolateRight: 'clamp'
                        });

                        const shake = Math.sin(localFrame * 0.15 + i * 2) * 3 * contentVisibility;

                        // During explode: move toward center (where burst will happen)
                        const explodeX = interpolate(explodeProgress, [0, 1], [barrier.x, 350]);
                        const explodeY = interpolate(explodeProgress, [0, 1], [barrier.y, 150]);
                        const explodeScale = interpolate(explodeProgress, [0, 1], [1, 0.3]);

                        return (
                            <g key={i}
                               transform={`translate(${explodeX + shake}, ${explodeY}) scale(${iconForm * explodeScale})`}
                               opacity={contentVisibility}
                               filter="url(#barrier-glow-2)">
                                <circle r="40" fill={barrier.color} opacity="0.15"/>
                                <circle r="34" fill="none" stroke={barrier.color} strokeWidth="2" opacity="0.9"/>
                                <circle r="26" fill="#1a1a2e" opacity="0.95"/>
                                <text
                                    textAnchor="middle"
                                    dominantBaseline="central"
                                    fontSize="20"
                                    fill={barrier.color}
                                    fontFamily="monospace"
                                    fontWeight="bold"
                                >
                                    {barrier.symbol}
                                </text>
                                <text
                                    y="55"
                                    textAnchor="middle"
                                    fontSize="13"
                                    fill="#a0a0a0"
                                    fontFamily={BRAND.fontHeading}
                                >
                                    {barrier.label}
                                </text>
                            </g>
                        );
                    })}

                    {/* X marks - appear and then transform during explode */}
                    {barriers.map((barrier, i) => {
                        const xAppear = interpolate(localFrame, [50 + i * 8, 65 + i * 8], [0, 1], {
                            extrapolateLeft: 'clamp',
                            extrapolateRight: 'clamp'
                        });
                        const explodeX = interpolate(explodeProgress, [0, 1], [barrier.x, 350]);
                        const explodeY = interpolate(explodeProgress, [0, 1], [barrier.y, 150]);

                        return (
                            <g key={`x-${i}`}
                               transform={`translate(${explodeX}, ${explodeY})`}
                               opacity={xAppear * contentVisibility * (1 - explodeProgress * 0.5)}>
                                <line x1="-12" y1="-12" x2="12" y2="12" stroke="#ff4444" strokeWidth="3" strokeLinecap="round"/>
                                <line x1="12" y1="-12" x2="-12" y2="12" stroke="#ff4444" strokeWidth="3" strokeLinecap="round"/>
                            </g>
                        );
                    })}
                </svg>
            </div>
        </div>
    );
};

// ============================================================================
// SCENE 3: SOLUTION REVEAL (Burst emerges from barrier explosion)
// ============================================================================
const Scene3_SolutionReveal: React.FC<{
    frame: number;
    phase: ReturnType<typeof getScenePhase>;
}> = ({ frame, phase }) => {
    const { localFrame, morphInProgress, morphOutProgress, contentVisibility } = phase;

    // Burst expands from the center where barriers converged
    const burstScale = interpolate(morphInProgress, [0, 0.6], [0.3, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    // Rays extend outward
    const rayExtend = interpolate(localFrame, [0, 40], [0, 1], { extrapolateRight: 'clamp' });

    // Bridge forms
    const bridgeProgress = interpolate(localFrame, [30, 70], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    // During morph-out: rays converge to form product shapes
    const convergeProgress = interpolate(morphOutProgress, [0, 1], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const textOpacity = contentVisibility;
    const textScale = interpolate(morphInProgress, [0, 1], [0.85, 1]);

    return (
        <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: phase.isActive ? 1 : 0,
            pointerEvents: phase.isActive ? 'auto' : 'none'
        }}>
            {/* Text */}
            <div style={{
                textAlign: 'center',
                opacity: textOpacity,
                transform: `scale(${textScale})`
            }}>
                <div style={{
                    fontSize: 60,
                    fontWeight: 800,
                    fontFamily: BRAND.fontHeading,
                    color: '#ffffff',
                }}>
                    <span style={{ color: BRAND.primary }}>Superlinks</span> Changes Everything
                </div>
                <div style={{
                    fontSize: 36,
                    fontWeight: 400,
                    fontFamily: BRAND.fontHeading,
                    color: '#bbbbbb',
                    marginTop: 16,
                }}>
                    AI-powered. All-in-one. No code needed.
                </div>
            </div>

            {/* SVG */}
            <div style={{ marginTop: 50 }}>
                <svg width="600" height="350" viewBox="0 0 600 350" style={{ display: 'block', margin: '0 auto' }}>
                    <defs>
                        <radialGradient id="burst-grad-3" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor={BRAND.primary} stopOpacity="0.9"/>
                            <stop offset="60%" stopColor={BRAND.primary} stopOpacity="0.3"/>
                            <stop offset="100%" stopColor={BRAND.primary} stopOpacity="0"/>
                        </radialGradient>
                        <filter id="burst-glow-3">
                            <feGaussianBlur stdDeviation="6" result="blur"/>
                            <feMerge>
                                <feMergeNode in="blur"/>
                                <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                        </filter>
                        <linearGradient id="bridge-grad-3" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor={BRAND.primary}/>
                            <stop offset="50%" stopColor={BRAND.secondary}/>
                            <stop offset="100%" stopColor={BRAND.primary}/>
                        </linearGradient>
                    </defs>

                    {/* Central burst - emerges from where barriers converged */}
                    <circle
                        cx="300" cy="150"
                        r={80 * burstScale}
                        fill="url(#burst-grad-3)"
                        opacity={contentVisibility}
                    />

                    {/* Radiating rays - during morph-out they converge to product positions */}
                    {Array.from({ length: 12 }, (_, i) => {
                        const angle = (i / 12) * Math.PI * 2;
                        const rayLength = 100 * rayExtend;

                        // Start from center
                        const x1 = 300 + Math.cos(angle) * 40;
                        const y1 = 150 + Math.sin(angle) * 40;

                        // End extends outward, but during converge moves to product positions
                        const productX = [180, 300, 420][i % 3];
                        const productY = 200;

                        const x2 = interpolate(convergeProgress, [0, 1],
                            [300 + Math.cos(angle) * (40 + rayLength), productX]);
                        const y2 = interpolate(convergeProgress, [0, 1],
                            [150 + Math.sin(angle) * (40 + rayLength), productY]);

                        return (
                            <line
                                key={i}
                                x1={x1} y1={y1} x2={x2} y2={y2}
                                stroke={BRAND.primary}
                                strokeWidth={2.5 - convergeProgress}
                                strokeLinecap="round"
                                opacity={rayExtend * contentVisibility * 0.7}
                                filter="url(#burst-glow-3)"
                            />
                        );
                    })}

                    {/* Bridge forming */}
                    <path
                        d={`M 80 300 Q 180 ${250 - bridgeProgress * 40} 300 ${230 - bridgeProgress * 30}
                            Q 420 ${250 - bridgeProgress * 40} 520 300`}
                        fill="none"
                        stroke="url(#bridge-grad-3)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={500}
                        strokeDashoffset={500 * (1 - bridgeProgress)}
                        opacity={contentVisibility}
                        filter="url(#burst-glow-3)"
                    />

                    {/* Central S logo */}
                    <g transform={`translate(300, 150) scale(${burstScale})`} opacity={contentVisibility}>
                        <circle r="25" fill={BRAND.primary} opacity="0.4"/>
                        <circle r="18" fill="none" stroke="#ffffff" strokeWidth="2"/>
                        <text textAnchor="middle" dominantBaseline="central" fontSize="16"
                              fill="#ffffff" fontWeight="bold" fontFamily={BRAND.fontHeading}>
                            S
                        </text>
                    </g>
                </svg>
            </div>
        </div>
    );
};

// ============================================================================
// SCENE 4: CONTENT CREATION (Products form from converging rays)
// ============================================================================
const Scene4_ContentCreation: React.FC<{
    frame: number;
    phase: ReturnType<typeof getScenePhase>;
}> = ({ frame, phase }) => {
    const { localFrame, morphInProgress, morphOutProgress, contentVisibility } = phase;

    const products = [
        { type: 'course', x: 180, y: 180, icon: 'play' },
        { type: 'pdf', x: 350, y: 140, icon: 'doc' },
        { type: 'toolkit', x: 520, y: 180, icon: 'tools' },
    ];

    // Products materialize from converging energy
    const materializeProgress = morphInProgress;

    // During morph-out: products transform into website cards
    const toCardsProgress = interpolate(morphOutProgress, [0, 1], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const textOpacity = contentVisibility;
    const textY = interpolate(morphInProgress, [0, 1], [30, 0]);

    return (
        <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: phase.isActive ? 1 : 0,
            pointerEvents: phase.isActive ? 'auto' : 'none'
        }}>
            {/* Text */}
            <div style={{
                textAlign: 'center',
                opacity: textOpacity,
                transform: `translateY(${textY}px)`
            }}>
                <div style={{
                    fontSize: 54,
                    fontWeight: 700,
                    fontFamily: BRAND.fontHeading,
                    color: '#ffffff',
                }}>
                    Create Digital Products Instantly
                </div>
                <div style={{
                    fontSize: 34,
                    fontWeight: 400,
                    fontFamily: BRAND.fontHeading,
                    color: '#a0a0a0',
                    marginTop: 14,
                }}>
                    AI transforms knowledge into courses, PDFs, toolkits
                </div>
            </div>

            {/* SVG */}
            <div style={{ marginTop: 50 }}>
                <svg width="700" height="320" viewBox="0 0 700 320" style={{ display: 'block', margin: '0 auto' }}>
                    <defs>
                        <filter id="product-glow-4">
                            <feGaussianBlur stdDeviation="4" result="blur"/>
                            <feMerge>
                                <feMergeNode in="blur"/>
                                <feMergeNode in="SourceGraphic"/>
                            </feMerge>
                        </filter>
                        <linearGradient id="flow-grad-4" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#ffffff"/>
                            <stop offset="100%" stopColor={BRAND.primary}/>
                        </linearGradient>
                    </defs>

                    {/* Source brain (fading as products form) */}
                    <g transform="translate(70, 160)" opacity={(1 - materializeProgress * 0.9) * contentVisibility}>
                        <ellipse cx="0" cy="0" rx="35" ry="30" fill="none" stroke="#ffffff" strokeWidth="2"/>
                        <text textAnchor="middle" fontSize="11" fill="#a0a0a0" y="50" fontFamily={BRAND.fontHeading}>
                            Knowledge
                        </text>
                    </g>

                    {/* Flowing streams */}
                    {products.map((product, i) => {
                        const streamProgress = interpolate(localFrame, [10 + i * 12, 50 + i * 12], [0, 1], {
                            extrapolateLeft: 'clamp',
                            extrapolateRight: 'clamp'
                        });

                        return (
                            <g key={`stream-${i}`} opacity={streamProgress * contentVisibility * 0.6}>
                                <path
                                    d={`M 120 160 Q ${180 + i * 30} ${100 + i * 20} ${product.x - 40} ${product.y}`}
                                    fill="none"
                                    stroke="url(#flow-grad-4)"
                                    strokeWidth="2"
                                    strokeDasharray="8 4"
                                    strokeDashoffset={-localFrame * 2}
                                />
                            </g>
                        );
                    })}

                    {/* Product cards - transform toward card shapes during morph-out */}
                    {products.map((product, i) => {
                        const delay = i * 0.2;
                        const productForm = interpolate(materializeProgress, [delay, delay + 0.5], [0, 1], {
                            extrapolateLeft: 'clamp',
                            extrapolateRight: 'clamp'
                        });
                        const bounce = Math.sin(localFrame * 0.08 + i) * 5 * contentVisibility;

                        // During morph to cards: reshape
                        const cardWidth = interpolate(toCardsProgress, [0, 1], [80, 100]);
                        const cardHeight = interpolate(toCardsProgress, [0, 1], [60, 130]);

                        return (
                            <g key={i}
                               transform={`translate(${product.x}, ${product.y + bounce})`}
                               opacity={productForm * contentVisibility}
                               filter="url(#product-glow-4)">
                                <rect
                                    x={-cardWidth/2} y={-cardHeight/2}
                                    width={cardWidth} height={cardHeight}
                                    rx="8"
                                    fill="#1a1a2e"
                                    stroke={BRAND.primary}
                                    strokeWidth="2"
                                />

                                {/* Icons */}
                                {product.icon === 'play' && (
                                    <g opacity={1 - toCardsProgress * 0.8}>
                                        <circle r="16" fill="none" stroke={BRAND.primary} strokeWidth="2"/>
                                        <polygon points="-5,-8 -5,8 8,0" fill={BRAND.primary}/>
                                    </g>
                                )}
                                {product.icon === 'doc' && (
                                    <g opacity={1 - toCardsProgress * 0.8}>
                                        <rect x="-10" y="-15" width="20" height="28" rx="2"
                                              fill="none" stroke={BRAND.primary} strokeWidth="2"/>
                                        <line x1="-5" y1="-7" x2="5" y2="-7" stroke={BRAND.primary} strokeWidth="1.5"/>
                                        <line x1="-5" y1="0" x2="5" y2="0" stroke={BRAND.primary} strokeWidth="1.5"/>
                                    </g>
                                )}
                                {product.icon === 'tools' && (
                                    <g opacity={1 - toCardsProgress * 0.8}>
                                        <rect x="-12" y="-6" width="24" height="12" rx="3"
                                              fill="none" stroke={BRAND.primary} strokeWidth="2"/>
                                        <circle cx="-4" cy="0" r="3" fill="none" stroke={BRAND.primary} strokeWidth="1.5"/>
                                    </g>
                                )}

                                <text y={cardHeight/2 + 20} textAnchor="middle" fontSize="12"
                                      fill="#a0a0a0" fontFamily={BRAND.fontHeading}
                                      opacity={1 - toCardsProgress * 0.5}>
                                    {product.type === 'course' ? 'Courses' : product.type === 'pdf' ? 'PDFs' : 'Toolkits'}
                                </text>
                            </g>
                        );
                    })}

                    {/* AI sparkle */}
                    <g transform="translate(350, 70)" opacity={materializeProgress * contentVisibility}>
                        <polygon points="0,-12 3,-3 12,-3 5,2 8,12 0,6 -8,12 -5,2 -12,-3 -3,-3"
                                 fill={BRAND.secondary} opacity="0.9"/>
                    </g>
                </svg>
            </div>
        </div>
    );
};

// ============================================================================
// SCENES 5-11: Continuing the pattern with morphing transitions
// ============================================================================

// Scene 5: Link Bio Builder
const Scene5_LinkBioBuilder: React.FC<{ frame: number; phase: ReturnType<typeof getScenePhase> }> = ({ frame, phase }) => {
    const { localFrame, morphInProgress, morphOutProgress, contentVisibility } = phase;

    const cards = [
        { x: 200, y: 140, rotation: -8 },
        { x: 350, y: 120, rotation: 0 },
        { x: 500, y: 140, rotation: 8 },
    ];

    const textOpacity = contentVisibility;
    const textY = interpolate(morphInProgress, [0, 1], [30, 0]);

    // Cards morph from product shapes
    const cardForm = morphInProgress;

    // During morph-out: cards stack and become envelopes
    const toEnvelopeProgress = interpolate(morphOutProgress, [0, 1], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    return (
        <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: phase.isActive ? 1 : 0,
        }}>
            <div style={{ textAlign: 'center', opacity: textOpacity, transform: `translateY(${textY}px)` }}>
                <div style={{ fontSize: 52, fontWeight: 700, fontFamily: BRAND.fontHeading, color: '#ffffff' }}>
                    Beautiful Link-In-Bio Pages
                </div>
                <div style={{ fontSize: 34, fontWeight: 400, fontFamily: BRAND.fontHeading, color: '#a0a0a0', marginTop: 14 }}>
                    Custom landing pages with built-in analytics
                </div>
            </div>

            <div style={{ marginTop: 50 }}>
                <svg width="700" height="320" viewBox="0 0 700 320" style={{ display: 'block', margin: '0 auto' }}>
                    <defs>
                        <filter id="card-shadow-5">
                            <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#000000" floodOpacity="0.3"/>
                        </filter>
                    </defs>

                    {cards.map((card, i) => {
                        const delay = i * 0.15;
                        const cardAppear = interpolate(cardForm, [delay, delay + 0.5], [0, 1], {
                            extrapolateLeft: 'clamp', extrapolateRight: 'clamp'
                        });
                        const hover = Math.sin(localFrame * 0.06 + i) * 3;

                        // During envelope morph: cards move together
                        const envelopeX = interpolate(toEnvelopeProgress, [0, 1], [card.x, 350]);
                        const envelopeY = interpolate(toEnvelopeProgress, [0, 1], [card.y, 150]);
                        const envelopeRotation = interpolate(toEnvelopeProgress, [0, 1], [card.rotation, 0]);

                        return (
                            <g key={i}
                               transform={`translate(${envelopeX}, ${envelopeY + hover}) rotate(${envelopeRotation})`}
                               opacity={cardAppear * contentVisibility}
                               filter="url(#card-shadow-5)">
                                <rect x="-60" y="-75" width="120" height="150" rx="8"
                                      fill="#1a1a2e" stroke="#444444" strokeWidth="1"/>
                                <rect x="-60" y="-75" width="120" height="18" rx="8" fill="#252530"/>
                                <circle cx="-48" cy="-66" r="3" fill="#ff5f57"/>
                                <circle cx="-38" cy="-66" r="3" fill="#ffbd2e"/>
                                <circle cx="-28" cy="-66" r="3" fill="#28ca41"/>

                                {[0, 1, 2].map((j) => (
                                    <rect key={j} x="-48" y={-2 + j * 22} width="96" height="16" rx="4"
                                          fill={j === 0 ? BRAND.primary : '#2a2a35'} opacity={j === 0 ? 0.8 : 0.6}/>
                                ))}
                            </g>
                        );
                    })}
                </svg>
            </div>
        </div>
    );
};

// Scene 6: Email Automation
const Scene6_EmailAutomation: React.FC<{ frame: number; phase: ReturnType<typeof getScenePhase> }> = ({ frame, phase }) => {
    const { localFrame, morphInProgress, morphOutProgress, contentVisibility } = phase;

    const textOpacity = contentVisibility;
    const textY = interpolate(morphInProgress, [0, 1], [30, 0]);

    const funnelForm = interpolate(localFrame, [20, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    // Morph-out: funnel transforms into dashboard shape
    const toDashboardProgress = interpolate(morphOutProgress, [0, 1], [1, 0], {
        extrapolateLeft: 'clamp', extrapolateRight: 'clamp'
    });

    return (
        <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: phase.isActive ? 1 : 0,
        }}>
            <div style={{ textAlign: 'center', opacity: textOpacity, transform: `translateY(${textY}px)` }}>
                <div style={{ fontSize: 54, fontWeight: 700, fontFamily: BRAND.fontHeading, color: '#ffffff' }}>
                    Smart Email Campaigns
                </div>
                <div style={{ fontSize: 34, fontWeight: 400, fontFamily: BRAND.fontHeading, color: '#a0a0a0', marginTop: 14 }}>
                    Automated sequences that convert followers to customers
                </div>
            </div>

            <div style={{ marginTop: 50 }}>
                <svg width="700" height="320" viewBox="0 0 700 320" style={{ display: 'block', margin: '0 auto' }}>
                    <defs>
                        <filter id="email-glow-6">
                            <feGaussianBlur stdDeviation="3" result="blur"/>
                            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                        </filter>
                    </defs>

                    {/* Funnel - morphs toward dashboard rectangle */}
                    <g opacity={funnelForm * contentVisibility}>
                        <path d={toDashboardProgress < 0.5
                            ? "M 250 50 L 450 50 L 400 140 L 400 220 L 300 220 L 300 140 Z"
                            : `M ${250 + toDashboardProgress * 50} ${50 + toDashboardProgress * 40}
                               L ${450 - toDashboardProgress * 50} ${50 + toDashboardProgress * 40}
                               L ${400 - toDashboardProgress * 50} ${140 + toDashboardProgress * 20}
                               L ${400 - toDashboardProgress * 50} ${220 - toDashboardProgress * 30}
                               L ${300 + toDashboardProgress * 50} ${220 - toDashboardProgress * 30}
                               L ${300 + toDashboardProgress * 50} ${140 + toDashboardProgress * 20} Z`}
                              fill="none" stroke={BRAND.primary} strokeWidth="2"
                              strokeDasharray={400} strokeDashoffset={400 * (1 - funnelForm)}/>
                    </g>

                    {/* Emails entering */}
                    {Array.from({ length: 5 }, (_, i) => {
                        const progress = ((localFrame * 0.025 + i * 0.2) % 1);
                        const x = 80 + progress * 170;
                        const y = 30 + progress * 30 + Math.sin(progress * Math.PI) * -20;

                        return (
                            <g key={i} transform={`translate(${x}, ${y}) scale(${1 - progress * 0.3})`}
                               opacity={contentVisibility * (1 - toDashboardProgress * 0.8) * (progress < 0.9 ? 0.8 : (1 - progress) * 8)}>
                                <rect x="-18" y="-10" width="36" height="20" rx="2"
                                      fill="#1a1a2e" stroke="#ffffff" strokeWidth="1.5"/>
                                <path d="M -18 -10 L 0 4 L 18 -10" fill="none" stroke="#ffffff" strokeWidth="1.5"/>
                            </g>
                        );
                    })}

                    {/* Money output - move toward center during morph */}
                    {Array.from({ length: 4 }, (_, i) => {
                        const moneyProgress = interpolate(localFrame, [60 + i * 12, 90 + i * 12], [0, 1], {
                            extrapolateLeft: 'clamp', extrapolateRight: 'clamp'
                        });
                        const morphX = interpolate(toDashboardProgress, [0, 1], [350 + (i - 1.5) * 28, 350]);
                        const morphY = interpolate(toDashboardProgress, [0, 1], [240 + moneyProgress * 40, 160]);

                        return (
                            <g key={`money-${i}`} transform={`translate(${morphX}, ${morphY})`}
                               opacity={moneyProgress * contentVisibility} filter="url(#email-glow-6)">
                                <circle r="16" fill={BRAND.secondary} opacity="0.3"/>
                                <circle r="12" fill="none" stroke={BRAND.secondary} strokeWidth="2"/>
                                <text textAnchor="middle" dominantBaseline="central" fontSize="14"
                                      fill={BRAND.secondary} fontWeight="bold">$</text>
                            </g>
                        );
                    })}
                </svg>
            </div>
        </div>
    );
};

// Scene 7: Payment Integration
const Scene7_PaymentIntegration: React.FC<{ frame: number; phase: ReturnType<typeof getScenePhase> }> = ({ frame, phase }) => {
    const { localFrame, morphInProgress, morphOutProgress, contentVisibility } = phase;

    const textOpacity = contentVisibility;
    const textY = interpolate(morphInProgress, [0, 1], [30, 0]);

    const dashboardForm = interpolate(localFrame, [10, 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const revenueValue = Math.floor(interpolate(localFrame, [40, 100], [0, 12847], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

    // Morph-out: dashboard transforms into rocket shape
    const toRocketProgress = interpolate(morphOutProgress, [0, 1], [1, 0], {
        extrapolateLeft: 'clamp', extrapolateRight: 'clamp'
    });

    return (
        <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: phase.isActive ? 1 : 0,
        }}>
            <div style={{ textAlign: 'center', opacity: textOpacity, transform: `translateY(${textY}px)` }}>
                <div style={{ fontSize: 52, fontWeight: 700, fontFamily: BRAND.fontHeading, color: '#ffffff' }}>
                    Instant Payment Processing
                </div>
                <div style={{ fontSize: 34, fontWeight: 400, fontFamily: BRAND.fontHeading, color: '#a0a0a0', marginTop: 14 }}>
                    Seamless transactions with real-time dashboards
                </div>
            </div>

            <div style={{ marginTop: 50 }}>
                <svg width="700" height="320" viewBox="0 0 700 320" style={{ display: 'block', margin: '0 auto' }}>
                    <defs>
                        <filter id="dash-glow-7">
                            <feGaussianBlur stdDeviation="5" result="blur"/>
                            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                        </filter>
                    </defs>

                    {/* Dashboard - morphs toward rocket starting position */}
                    <g transform={`translate(${interpolate(toRocketProgress, [0, 1], [350, 120])}, ${interpolate(toRocketProgress, [0, 1], [160, 230])}) scale(${1 - toRocketProgress * 0.5})`}
                       opacity={dashboardForm * contentVisibility}>
                        <rect x="-100" y="-70" width="200" height="140" rx={12 + toRocketProgress * 60}
                              fill="#1a1a2e" stroke={BRAND.primary} strokeWidth="2" filter="url(#dash-glow-7)"/>
                        <text y="-35" textAnchor="middle" fontSize="13" fill="#888888" fontFamily={BRAND.fontHeading}
                              opacity={1 - toRocketProgress}>
                            Revenue
                        </text>
                        <text y="0" textAnchor="middle" fontSize="36" fill="#ffffff" fontWeight="bold" fontFamily={BRAND.fontHeading}
                              opacity={1 - toRocketProgress}>
                            ${revenueValue.toLocaleString()}
                        </text>

                        <g transform="translate(0, 40)" opacity={1 - toRocketProgress * 0.8}>
                            {Array.from({ length: 7 }, (_, i) => {
                                const h = 16 + Math.sin(localFrame * 0.1 + i * 0.8) * 12;
                                return <rect key={i} x={-66 + i * 20} y={-h} width="14" height={h} rx="2"
                                             fill={BRAND.primary} opacity={0.6 + i * 0.05}/>;
                            })}
                        </g>
                    </g>

                    {/* Orbiting cards - spiral inward and form trajectory path during morph */}
                    {Array.from({ length: 5 }, (_, i) => {
                        const angle = (localFrame * 0.025) + (i / 5) * Math.PI * 2;
                        const baseRadius = 150 - toRocketProgress * 100;
                        const x = interpolate(toRocketProgress, [0, 1],
                            [350 + Math.cos(angle) * baseRadius, 160 + i * 110]);
                        const y = interpolate(toRocketProgress, [0, 1],
                            [160 + Math.sin(angle) * 75, 220]);

                        return (
                            <g key={i} transform={`translate(${x}, ${y}) scale(${0.8 + Math.sin(angle) * 0.2})`}
                               opacity={contentVisibility * (0.5 + Math.sin(angle) * 0.3)}>
                                <rect x="-24" y="-15" width="48" height="30" rx={4 + toRocketProgress * 14}
                                      fill="#252530" stroke={i % 2 === 0 ? BRAND.primary : BRAND.secondary} strokeWidth="1.5"/>
                            </g>
                        );
                    })}
                </svg>
            </div>
        </div>
    );
};

// Scene 8: Launch Workflows
const Scene8_LaunchWorkflows: React.FC<{ frame: number; phase: ReturnType<typeof getScenePhase> }> = ({ frame, phase }) => {
    const { localFrame, morphInProgress, morphOutProgress, contentVisibility } = phase;

    const textOpacity = contentVisibility;
    const textY = interpolate(morphInProgress, [0, 1], [30, 0]);

    const rocketProgress = interpolate(localFrame, [20, 100], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const rocketX = interpolate(rocketProgress, [0, 1], [80, 580]);
    const rocketY = 230 - Math.sin(rocketProgress * Math.PI) * 120;

    // Morph-out: rocket transforms into clock center, milestones become clock ticks
    const toClockProgress = interpolate(morphOutProgress, [0, 1], [1, 0], {
        extrapolateLeft: 'clamp', extrapolateRight: 'clamp'
    });

    const milestones = [
        { x: 160, y: 220, label: 'Idea' },
        { x: 350, y: 130, label: 'Create' },
        { x: 540, y: 220, label: 'Launch' },
    ];

    return (
        <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: phase.isActive ? 1 : 0,
        }}>
            <div style={{ textAlign: 'center', opacity: textOpacity, transform: `translateY(${textY}px)` }}>
                <div style={{ fontSize: 54, fontWeight: 700, fontFamily: BRAND.fontHeading, color: '#ffffff' }}>
                    Smart Launch Playbooks
                </div>
                <div style={{ fontSize: 34, fontWeight: 400, fontFamily: BRAND.fontHeading, color: '#a0a0a0', marginTop: 14 }}>
                    AI-guided workflows from idea to income
                </div>
            </div>

            <div style={{ marginTop: 50 }}>
                <svg width="700" height="300" viewBox="0 0 700 300" style={{ display: 'block', margin: '0 auto' }}>
                    <defs>
                        <filter id="rocket-glow-8">
                            <feGaussianBlur stdDeviation="4" result="blur"/>
                            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                        </filter>
                        <linearGradient id="trail-grad-8" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor={BRAND.primary} stopOpacity="0"/>
                            <stop offset="100%" stopColor={BRAND.primary} stopOpacity="0.8"/>
                        </linearGradient>
                    </defs>

                    {/* Trajectory - morphs into circular clock outline */}
                    <path d={toClockProgress < 0.5
                        ? "M 80 230 Q 200 80 350 130 Q 500 180 620 100"
                        : `M ${350 - 75 * toClockProgress * 2} 150
                           A ${75 * toClockProgress * 2} ${75 * toClockProgress * 2} 0 1 1 ${350 + 75 * toClockProgress * 2} 150
                           A ${75 * toClockProgress * 2} ${75 * toClockProgress * 2} 0 1 1 ${350 - 75 * toClockProgress * 2} 150`}
                          fill="none" stroke={toClockProgress > 0.5 ? '#ffffff' : '#333333'}
                          strokeWidth={2 + toClockProgress} strokeDasharray="8 8"
                          opacity={contentVisibility * (0.5 + toClockProgress * 0.5)}/>

                    {/* Trail - fades during morph */}
                    <path d={`M ${Math.max(80, rocketX - 120)} ${rocketY + 15} Q ${rocketX - 60} ${rocketY + 8} ${rocketX - 15} ${rocketY}`}
                          fill="none" stroke="url(#trail-grad-8)" strokeWidth="6" strokeLinecap="round"
                          opacity={rocketProgress * contentVisibility * 0.6 * (1 - toClockProgress)}/>

                    {/* Milestones - morph into clock tick positions */}
                    {milestones.map((m, i) => {
                        const mProgress = interpolate(localFrame, [10 + i * 20, 30 + i * 20], [0, 1], {
                            extrapolateLeft: 'clamp', extrapolateRight: 'clamp'
                        });
                        const isPassed = rocketX > m.x;

                        // Move toward clock positions
                        const clockAngle = (i / 3) * Math.PI * 2 - Math.PI / 2;
                        const clockX = 350 + Math.cos(clockAngle) * 60;
                        const clockY = 150 + Math.sin(clockAngle) * 60;

                        const morphX = interpolate(toClockProgress, [0, 1], [m.x, clockX]);
                        const morphY = interpolate(toClockProgress, [0, 1], [m.y, clockY]);

                        return (
                            <g key={i} transform={`translate(${morphX}, ${morphY})`} opacity={mProgress * contentVisibility}>
                                <circle r={18 - toClockProgress * 12} fill={isPassed ? BRAND.primary : '#1a1a2e'} stroke={BRAND.primary} strokeWidth="2"/>
                                <circle r={7 - toClockProgress * 4} fill={isPassed ? '#ffffff' : BRAND.primary} opacity={isPassed ? 1 : 0.5}/>
                                <text y="32" textAnchor="middle" fontSize="13"
                                      fill={isPassed ? BRAND.primary : '#888888'} fontFamily={BRAND.fontHeading}
                                      opacity={1 - toClockProgress}>
                                    {m.label}
                                </text>
                            </g>
                        );
                    })}

                    {/* Rocket - morphs toward clock center and becomes clock hand */}
                    <g transform={`translate(${interpolate(toClockProgress, [0, 1], [rocketX, 350])}, ${interpolate(toClockProgress, [0, 1], [rocketY, 150])}) rotate(${interpolate(toClockProgress, [0, 1], [-30 + Math.sin(rocketProgress * Math.PI) * 20, 0])})`}
                       opacity={contentVisibility} filter="url(#rocket-glow-8)">
                        <ellipse cx="0" cy="0" rx={12 - toClockProgress * 7} ry={24 - toClockProgress * 19} fill="#ffffff"/>
                        <path d="M -8 -20 Q 0 -36 8 -20" fill={BRAND.primary} opacity={1 - toClockProgress}/>
                        <circle cy="-6" r={5 * (1 - toClockProgress * 0.5)} fill="#1a1a2e" stroke={BRAND.primary} strokeWidth="1.5"/>
                        <path d="M -12 12 L -20 24 L -8 20 Z" fill={BRAND.primary} opacity={1 - toClockProgress}/>
                        <path d="M 12 12 L 20 24 L 8 20 Z" fill={BRAND.primary} opacity={1 - toClockProgress}/>
                        <ellipse cy="28" rx={6 * (1 - toClockProgress)} ry={12 * (1 - toClockProgress)} fill={BRAND.secondary} opacity={(0.8 + Math.sin(localFrame * 0.3) * 0.2) * (1 - toClockProgress)}/>
                    </g>
                </svg>
            </div>
        </div>
    );
};

// Scene 9: Speed Promise
const Scene9_SpeedPromise: React.FC<{ frame: number; phase: ReturnType<typeof getScenePhase> }> = ({ frame, phase }) => {
    const { localFrame, morphInProgress, morphOutProgress, contentVisibility } = phase;

    const textOpacity = contentVisibility;
    const textScale = spring({ frame: localFrame, fps: 30, config: { stiffness: 150, damping: 15 } });

    const transformProgress = interpolate(localFrame, [40, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const handRotation = localFrame * 15;

    // Morph-out: money coins transform into people figures
    const toPeopleProgress = interpolate(morphOutProgress, [0, 1], [1, 0], {
        extrapolateLeft: 'clamp', extrapolateRight: 'clamp'
    });

    // Target figure positions for next scene
    const figurePositions = [
        { x: 175, y: 170 },
        { x: 300, y: 170 },
        { x: 425, y: 170 },
    ];

    return (
        <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: phase.isActive ? 1 : 0,
        }}>
            <div style={{ textAlign: 'center', opacity: textOpacity, transform: `scale(${Math.min(textScale, 1)})` }}>
                <div style={{ fontSize: 64, fontWeight: 800, fontFamily: BRAND.fontHeading, color: '#ffffff' }}>
                    Idea To Income
                </div>
                <div style={{ fontSize: 38, fontWeight: 400, fontFamily: BRAND.fontHeading, color: BRAND.secondary, marginTop: 14 }}>
                    In minutes, not months
                </div>
            </div>

            <div style={{ marginTop: 50 }}>
                <svg width="600" height="320" viewBox="0 0 600 320" style={{ display: 'block', margin: '0 auto' }}>
                    <defs>
                        <filter id="time-glow-9">
                            <feGaussianBlur stdDeviation="5" result="blur"/>
                            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                        </filter>
                    </defs>

                    {/* Clock (fading) - shrinks and moves during morph */}
                    <g transform={`translate(${interpolate(toPeopleProgress, [0, 1], [300, 300])}, ${interpolate(toPeopleProgress, [0, 1], [150, 100])}) scale(${1 - toPeopleProgress * 0.7})`}
                       opacity={contentVisibility * (1 - transformProgress * 0.9) * (1 - toPeopleProgress * 0.5)}>
                        <circle r="75" fill="none" stroke="#ffffff" strokeWidth="3"/>
                        {Array.from({ length: 12 }, (_, i) => {
                            const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
                            return <line key={i}
                                         x1={Math.cos(angle) * 56} y1={Math.sin(angle) * 56}
                                         x2={Math.cos(angle) * 66} y2={Math.sin(angle) * 66}
                                         stroke="#ffffff" strokeWidth="2"/>;
                        })}
                        <line x1="0" y1="0"
                              x2={Math.cos((handRotation * Math.PI) / 180 - Math.PI / 2) * 40}
                              y2={Math.sin((handRotation * Math.PI) / 180 - Math.PI / 2) * 40}
                              stroke="#ffffff" strokeWidth="3" strokeLinecap="round"/>
                        <circle r="5" fill={BRAND.primary}/>
                    </g>

                    {/* Money rain - morphs into people figure positions */}
                    {Array.from({ length: 10 }, (_, i) => {
                        const delay = 50 + i * 5;
                        const progress = interpolate(localFrame, [delay, delay + 40], [0, 1], {
                            extrapolateLeft: 'clamp', extrapolateRight: 'clamp'
                        });

                        // Normal rain position
                        const baseX = 150 + (i % 4) * 100 + Math.sin(localFrame * 0.05 + i) * 15;
                        const baseY = 30 + progress * 260;

                        // Target figure position (group coins toward figure positions)
                        const targetFigure = figurePositions[i % 3];

                        // During morph, move toward figure positions
                        const morphX = interpolate(toPeopleProgress, [0, 1], [baseX, targetFigure.x]);
                        const morphY = interpolate(toPeopleProgress, [0, 1], [baseY, targetFigure.y - 42]); // -42 for head position

                        return (
                            <g key={i} transform={`translate(${morphX}, ${morphY}) rotate(${(localFrame * 3 + i * 30) * (1 - toPeopleProgress)})`}
                               opacity={progress * contentVisibility * (1 - progress * 0.3)} filter="url(#time-glow-9)">
                                <circle r={14 + toPeopleProgress * 4} fill={toPeopleProgress > 0.5 ? 'none' : BRAND.secondary} opacity="0.2"/>
                                <circle r={10 + toPeopleProgress * 8}
                                        fill={toPeopleProgress > 0.7 ? 'none' : 'none'}
                                        stroke={toPeopleProgress > 0.5 ? '#ffffff' : BRAND.secondary}
                                        strokeWidth="2"/>
                                <text textAnchor="middle" dominantBaseline="central" fontSize="12"
                                      fill={BRAND.secondary} fontWeight="bold" opacity={1 - toPeopleProgress}>$</text>
                            </g>
                        );
                    })}
                </svg>
            </div>
        </div>
    );
};

// Scene 10: Target Audience
const Scene10_TargetAudience: React.FC<{ frame: number; phase: ReturnType<typeof getScenePhase> }> = ({ frame, phase }) => {
    const { localFrame, morphInProgress, morphOutProgress, contentVisibility } = phase;

    const textOpacity = contentVisibility;
    const textY = interpolate(morphInProgress, [0, 1], [30, 0]);

    const transformProgress = interpolate(localFrame, [40, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    // Morph-out: figures converge into central logo
    const toLogoProgress = interpolate(morphOutProgress, [0, 1], [1, 0], {
        extrapolateLeft: 'clamp', extrapolateRight: 'clamp'
    });

    const figures = [
        { x: 175, label: 'Life Coach' },
        { x: 350, label: 'Creator' },
        { x: 525, label: 'Expert' },
    ];

    return (
        <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: phase.isActive ? 1 : 0,
        }}>
            <div style={{ textAlign: 'center', opacity: textOpacity, transform: `translateY(${textY}px)` }}>
                <div style={{ fontSize: 56, fontWeight: 700, fontFamily: BRAND.fontHeading, color: '#ffffff' }}>
                    Perfect For <span style={{ color: BRAND.primary }}>Coaches</span>
                </div>
                <div style={{ fontSize: 34, fontWeight: 400, fontFamily: BRAND.fontHeading, color: '#a0a0a0', marginTop: 14 }}>
                    Life, business, career - turn expertise into profit
                </div>
            </div>

            <div style={{ marginTop: 50 }}>
                <svg width="700" height="320" viewBox="0 0 700 320" style={{ display: 'block', margin: '0 auto' }}>
                    <defs>
                        <filter id="figure-glow-10">
                            <feGaussianBlur stdDeviation="3" result="blur"/>
                            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                        </filter>
                    </defs>

                    {/* Growth chart - morphs into circular orbit path */}
                    <g opacity={transformProgress * contentVisibility * 0.4}>
                        <path d={toLogoProgress < 0.5
                            ? `M 80 280 L 175 ${280 - transformProgress * 80} L 350 ${280 - transformProgress * 140}
                               L 525 ${280 - transformProgress * 110} L 620 ${280 - transformProgress * 180}`
                            : `M ${350 - 100 * toLogoProgress} 170
                               A ${100 * toLogoProgress} ${60 * toLogoProgress} 0 1 1 ${350 + 100 * toLogoProgress} 170
                               A ${100 * toLogoProgress} ${60 * toLogoProgress} 0 1 1 ${350 - 100 * toLogoProgress} 170`}
                              fill="none" stroke={BRAND.primary} strokeWidth="3"
                              strokeDasharray={700} strokeDashoffset={700 * (1 - transformProgress) * (1 - toLogoProgress * 0.7)}/>
                    </g>

                    {/* Figures - converge toward center and become orbiting particles */}
                    {figures.map((f, i) => {
                        const fProgress = interpolate(localFrame, [10 + i * 12, 35 + i * 12], [0, 1], {
                            extrapolateLeft: 'clamp', extrapolateRight: 'clamp'
                        });
                        const scale = (1 + transformProgress * 0.12) * (1 - toLogoProgress * 0.7);
                        const yOffset = transformProgress * -15;
                        const isLit = transformProgress > 0.5;

                        // Move figures toward center
                        const morphX = interpolate(toLogoProgress, [0, 1], [f.x, 350]);
                        const morphY = interpolate(toLogoProgress, [0, 1], [170 + yOffset, 170]);

                        // During morph, figures become particles orbiting center
                        const orbitAngle = (i / 3) * Math.PI * 2 + toLogoProgress * Math.PI;
                        const orbitX = toLogoProgress > 0.6 ? 350 + Math.cos(orbitAngle) * 80 * toLogoProgress : morphX;
                        const orbitY = toLogoProgress > 0.6 ? 170 + Math.sin(orbitAngle) * 50 * toLogoProgress : morphY;

                        return (
                            <g key={i} transform={`translate(${orbitX}, ${orbitY}) scale(${scale})`}
                               opacity={fProgress * contentVisibility} filter="url(#figure-glow-10)">
                                {/* Figure body - shrinks and becomes particle during morph */}
                                <circle cy="-42" r={18 * (1 - toLogoProgress * 0.5)} fill={toLogoProgress > 0.7 ? BRAND.primary : 'none'}
                                        stroke={isLit ? BRAND.primary : '#ffffff'} strokeWidth="2"
                                        opacity={toLogoProgress > 0.7 ? 0.6 : 1}/>
                                <path d="M 0 -24 L 0 25" stroke={isLit ? BRAND.primary : '#ffffff'} strokeWidth="2"
                                      opacity={1 - toLogoProgress}/>
                                <path d="M -25 -4 L 0 -12 L 25 -4" fill="none" stroke={isLit ? BRAND.primary : '#ffffff'} strokeWidth="2"
                                      opacity={1 - toLogoProgress}/>
                                <path d="M 0 25 L -16 58" stroke={isLit ? BRAND.primary : '#ffffff'} strokeWidth="2"
                                      opacity={1 - toLogoProgress}/>
                                <path d="M 0 25 L 16 58" stroke={isLit ? BRAND.primary : '#ffffff'} strokeWidth="2"
                                      opacity={1 - toLogoProgress}/>

                                {isLit && (
                                    <g transform="translate(28, -46)" opacity={transformProgress * (1 - toLogoProgress)}>
                                        <circle r="10" fill={BRAND.secondary}/>
                                        <text textAnchor="middle" dominantBaseline="central" fontSize="12" fill="#000" fontWeight="bold">$</text>
                                    </g>
                                )}

                                <text y="78" textAnchor="middle" fontSize="13"
                                      fill={isLit ? BRAND.primary : '#a0a0a0'} fontFamily={BRAND.fontHeading}
                                      opacity={1 - toLogoProgress}>
                                    {f.label}
                                </text>
                            </g>
                        );
                    })}

                    {/* Central logo forming during morph-out */}
                    {toLogoProgress > 0.3 && (
                        <g transform="translate(350, 170)" opacity={(toLogoProgress - 0.3) * 1.5 * contentVisibility}>
                            <circle r={30 * toLogoProgress} fill={BRAND.primary} opacity="0.2"/>
                            <circle r={20 * toLogoProgress} fill="none" stroke={BRAND.primary} strokeWidth="2"/>
                            <text textAnchor="middle" dominantBaseline="central"
                                  fontSize={24 * toLogoProgress} fill="#ffffff" fontWeight="bold"
                                  fontFamily={BRAND.fontHeading}>
                                S
                            </text>
                        </g>
                    )}
                </svg>
            </div>
        </div>
    );
};

// Scene 11: Brand Outro
const Scene11_BrandOutro: React.FC<{ frame: number; phase: ReturnType<typeof getScenePhase> }> = ({ frame, phase }) => {
    const { localFrame, morphInProgress, contentVisibility } = phase;

    const logoScale = spring({ frame: localFrame, fps: 30, config: { damping: 15, stiffness: 150 } });
    const textOpacity = interpolate(localFrame, [20, 45], [0, 1], { extrapolateRight: 'clamp' });
    const urlOpacity = interpolate(localFrame, [60, 80], [0, 1], { extrapolateRight: 'clamp' });

    const pulseScale = 1 + Math.sin(localFrame * 0.08) * 0.02;

    return (
        <div style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: phase.isActive ? 1 : 0,
        }}>
            <div style={{ textAlign: 'center' }}>
                <div style={{
                    fontSize: 80,
                    fontWeight: 900,
                    fontFamily: BRAND.fontHeading,
                    color: BRAND.primary,
                    opacity: textOpacity,
                    transform: `scale(${Math.min(logoScale, 1)})`
                }}>
                    Superlinks
                </div>
                <div style={{
                    fontSize: 42,
                    fontWeight: 400,
                    fontFamily: BRAND.fontHeading,
                    color: '#ffffff',
                    marginTop: 16,
                    opacity: interpolate(localFrame, [40, 60], [0, 1], { extrapolateRight: 'clamp' })
                }}>
                    Turn Your Knowledge Into Income
                </div>
            </div>

            <div style={{ marginTop: 40 }}>
                <svg width="400" height="300" viewBox="0 0 400 300" style={{ display: 'block', margin: '0 auto' }}>
                    <defs>
                        <filter id="logo-glow-11">
                            <feGaussianBlur stdDeviation="8" result="blur"/>
                            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
                        </filter>
                        <radialGradient id="logo-grad-11" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stopColor={BRAND.primary} stopOpacity="0.4"/>
                            <stop offset="100%" stopColor={BRAND.primary} stopOpacity="0"/>
                        </radialGradient>
                    </defs>

                    <circle cx="200" cy="150" r={120 * morphInProgress} fill="url(#logo-grad-11)"/>

                    {/* Orbiting particles */}
                    {Array.from({ length: 14 }, (_, i) => {
                        const angle = (localFrame * 0.015) + (i / 14) * Math.PI * 2;
                        const radius = 100 + Math.sin(i * 2) * 15;
                        const x = 200 + Math.cos(angle) * radius;
                        const y = 150 + Math.sin(angle) * radius * 0.6;

                        return (
                            <circle key={i} cx={x} cy={y} r={2 + (i % 3)}
                                    fill={i % 2 === 0 ? BRAND.primary : BRAND.secondary}
                                    opacity={morphInProgress * 0.6}/>
                        );
                    })}

                    {/* Central logo */}
                    <g transform={`translate(200, 150) scale(${morphInProgress * pulseScale})`} filter="url(#logo-glow-11)">
                        <circle r="55" fill="none" stroke={BRAND.primary} strokeWidth="3" opacity="0.5"/>
                        <circle r="42" fill="none" stroke={BRAND.primary} strokeWidth="2"/>
                        <circle r="30" fill={BRAND.primary} opacity="0.2"/>
                        <text textAnchor="middle" dominantBaseline="central" fontSize="40"
                              fill="#ffffff" fontWeight="bold" fontFamily={BRAND.fontHeading}>S</text>
                    </g>
                </svg>
            </div>

            <div style={{ marginTop: 30, opacity: urlOpacity }}>
                <div style={{
                    fontSize: 28,
                    fontWeight: 500,
                    fontFamily: BRAND.fontHeading,
                    color: BRAND.primary,
                    padding: '14px 36px',
                    border: `2px solid ${BRAND.primary}`,
                    borderRadius: 8
                }}>
                    superlinks.ai
                </div>
            </div>
        </div>
    );
};

// ============================================================================
// MAIN COMPOSITION - Continuous flow with morphing transitions
// ============================================================================
export const Superlinks_20260226: React.FC = () => {
    const frame = useCurrentFrame();

    // Calculate phase for each scene
    const phase1 = getScenePhase(frame, 0);
    const phase2 = getScenePhase(frame, 1);
    const phase3 = getScenePhase(frame, 2);
    const phase4 = getScenePhase(frame, 3);
    const phase5 = getScenePhase(frame, 4);
    const phase6 = getScenePhase(frame, 5);
    const phase7 = getScenePhase(frame, 6);
    const phase8 = getScenePhase(frame, 7);
    const phase9 = getScenePhase(frame, 8);
    const phase10 = getScenePhase(frame, 9);
    const phase11 = getScenePhase(frame, 10);

    return (
        <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
            {/* Continuous flowing background - NEVER stops */}
            <ContinuousBackground frame={frame} />

            {/* All scenes render simultaneously - they control their own visibility */}
            <Scene1_KnowledgeTrapped frame={frame} phase={phase1} nextPhase={phase2} />
            <Scene2_TechnicalBarriers frame={frame} phase={phase2} prevPhase={phase1} nextPhase={phase3} />
            <Scene3_SolutionReveal frame={frame} phase={phase3} />
            <Scene4_ContentCreation frame={frame} phase={phase4} />
            <Scene5_LinkBioBuilder frame={frame} phase={phase5} />
            <Scene6_EmailAutomation frame={frame} phase={phase6} />
            <Scene7_PaymentIntegration frame={frame} phase={phase7} />
            <Scene8_LaunchWorkflows frame={frame} phase={phase8} />
            <Scene9_SpeedPromise frame={frame} phase={phase9} />
            <Scene10_TargetAudience frame={frame} phase={phase10} />
            <Scene11_BrandOutro frame={frame} phase={phase11} />
        </AbsoluteFill>
    );
};

export const SUPERLINKS_20260226_DURATION = 1500;
export default Superlinks_20260226;
