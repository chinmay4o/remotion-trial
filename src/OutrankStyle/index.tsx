/**
 * OUTRANK STYLE VIDEO - COMPLETE REBUILD WITH MICRO-ANIMATIONS (v4)
 * ==================================================================
 * Built from 30fps frame-by-frame specification
 * Duration: 98.57 seconds (2957 frames at 30fps)
 *
 * Key improvements over v3:
 * - Motion blur on line graph
 * - 3D perspective zoom on "INSANELY HARD."
 * - Left-aligned text with white glow
 * - Animated arrows converging
 * - Star-shaped logo with concave edges
 * - Progress arc on counter
 * - Proper word/character reveal timing
 */

import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, Easing, Img, staticFile } from "remotion";

// ===========================================
// DESIGN CONSTANTS
// ===========================================
const COLORS = {
    black: "#000000",
    white: "#FFFFFF",
    purple: "#9B5DE5",
    purpleLight: "#C77DFF",
    pink: "#EC4899",
    teal: "#14B8A6",
    gray: "#6B7280",
    grayLight: "#888888",
    offWhite: "#F8F8F8",
    lavender: "#F5E6F5",
    darkPurple: "#1a1a2e",
};

const FONTS = {
    family: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
};

// ===========================================
// ANIMATION HELPER COMPONENTS
// ===========================================

// Centered container
const Centered: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <AbsoluteFill style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
    }}>
        {children}
    </AbsoluteFill>
);

// Left-aligned container with optional glow - VERTICALLY CENTERED
const LeftAligned: React.FC<{
    children: React.ReactNode;
    withGlow?: boolean;
}> = ({ children, withGlow = false }) => (
    <AbsoluteFill
        style={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "flex-start",
            alignItems: "center",
            paddingLeft: 220,
        }}
    >
        {withGlow && (
            <div
                style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: 350,
                    background: `radial-gradient(ellipse at left center, ${COLORS.white}CC, ${COLORS.white}40 40%, transparent 80%)`,
                    filter: "blur(40px)",
                }}
            />
        )}
        <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </AbsoluteFill>
);

// Word-by-word reveal with opacity fade
const WordReveal: React.FC<{
    text: string;
    color?: string;
    size?: number;
    startFrame?: number;
    framesPerWord?: number;
    bold?: boolean;
}> = ({ text, color = COLORS.white, size = 80, startFrame = 0, framesPerWord = 10, bold = true }) => {
    const frame = useCurrentFrame();
    const words = text.split(" ");

    return (
        <div style={{
            fontFamily: FONTS.family,
            fontSize: size,
            fontWeight: bold ? 700 : 400,
            color,
        }}>
            {words.map((word, i) => {
                const wordStart = startFrame + i * framesPerWord;
                // 3-4 frames to fade from 60% to 100%
                const opacity = interpolate(frame, [wordStart, wordStart + 4], [0.6, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                });
                const isVisible = frame >= wordStart;
                return (
                    <span key={i} style={{
                        opacity: isVisible ? opacity : 0,
                        marginRight: "0.25em",
                        display: "inline-block"
                    }}>
                        {word}
                    </span>
                );
            })}
        </div>
    );
};

// Character-by-character reveal (typewriter)
const CharReveal: React.FC<{
    text: string;
    color?: string;
    size?: number;
    startFrame?: number;
    charsPerFrame?: number;
    rotation?: number;
}> = ({ text, color = COLORS.white, size = 100, startFrame = 0, charsPerFrame = 1.5, rotation = 0 }) => {
    const frame = useCurrentFrame();
    const relativeFrame = frame - startFrame;
    const visibleChars = Math.max(0, Math.floor(relativeFrame * charsPerFrame));
    const displayText = text.substring(0, visibleChars);

    return (
        <div style={{
            fontFamily: FONTS.family,
            fontSize: size,
            fontWeight: 900,
            color,
            transform: `rotate(${rotation}deg)`,
            letterSpacing: "0.02em",
        }}>
            {displayText}
        </div>
    );
};

// Highlighted text with one word in different color
const HighlightText: React.FC<{
    text: string;
    highlight: string;
    textColor?: string;
    highlightColor?: string;
    size?: number;
}> = ({ text, highlight, textColor = COLORS.white, highlightColor = COLORS.purple, size = 60 }) => {
    const parts = text.split(new RegExp(`(${highlight})`, "gi"));

    return (
        <div style={{
            fontFamily: FONTS.family,
            fontSize: size,
            fontWeight: 700,
        }}>
            {parts.map((part, i) => (
                <span key={i} style={{
                    color: part.toLowerCase() === highlight.toLowerCase() ? highlightColor : textColor
                }}>
                    {part}
                </span>
            ))}
        </div>
    );
};

// LINE GRAPH WITH MOTION BLUR TRAILS
const LineGraphWithBlur: React.FC<{ startFrame?: number }> = ({ startFrame = 0 }) => {
    const frame = useCurrentFrame();
    const relativeFrame = frame - startFrame;

    // Draw progress (0-25 frames)
    const drawProgress = interpolate(relativeFrame, [0, 25], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Motion blur fade (frames 10-40)
    const blurOpacity = interpolate(relativeFrame, [10, 40], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Zigzag path points (upward trend)
    const points = [
        { x: 80, y: 530 },
        { x: 180, y: 480 },
        { x: 280, y: 510 },
        { x: 380, y: 420 },
        { x: 480, y: 460 },
        { x: 580, y: 350 },
        { x: 680, y: 390 },
        { x: 780, y: 280 },
        { x: 880, y: 320 },
        { x: 980, y: 220 },
        { x: 1080, y: 260 },
        { x: 1180, y: 180 },
    ];

    const pathD = points.reduce((acc, p, i) =>
        i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`, ""
    );

    const pathLength = 2000;
    const visibleLength = pathLength * drawProgress;

    // Calculate which dots are visible
    const visiblePointIndex = Math.floor(points.length * drawProgress);

    return (
        <svg width="1280" height="720" style={{ position: "absolute", top: 0, left: 0 }}>
            {/* Motion blur ghost trails */}
            {[0.3, 0.2, 0.15, 0.1, 0.05].map((opacity, i) => (
                <path
                    key={`blur-${i}`}
                    d={pathD}
                    fill="none"
                    stroke={COLORS.purple}
                    strokeWidth={3}
                    strokeDasharray={pathLength}
                    strokeDashoffset={pathLength - visibleLength}
                    opacity={opacity * blurOpacity}
                    transform={`translate(${-i * 8}, ${i * 4})`}
                    style={{ filter: "blur(2px)" }}
                />
            ))}

            {/* Main line */}
            <path
                d={pathD}
                fill="none"
                stroke={COLORS.purple}
                strokeWidth={4}
                strokeDasharray={pathLength}
                strokeDashoffset={pathLength - visibleLength}
                opacity={0.8}
            />

            {/* Origin dot (always visible after frame 5) */}
            {relativeFrame >= 5 && (
                <circle cx={points[0].x} cy={points[0].y} r={10} fill={COLORS.white} />
            )}

            {/* End dot (appears at frame 23) */}
            {relativeFrame >= 23 && visiblePointIndex >= points.length - 1 && (
                <circle
                    cx={points[points.length - 1].x}
                    cy={points[points.length - 1].y}
                    r={10}
                    fill={COLORS.white}
                />
            )}
        </svg>
    );
};

// 3D PERSPECTIVE ZOOM COMPONENT
const Perspective3DZoom: React.FC<{
    children: React.ReactNode;
    startFrame?: number;
    duration?: number;
}> = ({ children, startFrame = 0, duration = 15 }) => {
    const frame = useCurrentFrame();
    const relativeFrame = frame - startFrame;

    const rotateY = interpolate(relativeFrame, [0, duration], [0, 50], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.in(Easing.quad),
    });

    const scale = interpolate(relativeFrame, [0, duration], [1, 0.4], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.in(Easing.quad),
    });

    return (
        <div style={{
            perspective: "800px",
            perspectiveOrigin: "center center",
        }}>
            <div style={{
                transform: `rotateY(${rotateY}deg) scale(${scale})`,
                transformStyle: "preserve-3d",
            }}>
                {children}
            </div>
        </div>
    );
};

// ANIMATED ARROWS CONVERGING
const AnimatedArrows: React.FC<{ startFrame?: number }> = ({ startFrame = 0 }) => {
    const frame = useCurrentFrame();
    const relativeFrame = frame - startFrame;

    // Arrows converge over 20 frames
    const convergence = interpolate(relativeFrame, [0, 20], [1, 0.3], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
    });

    const arrowPositions = [
        { startX: 100, startY: 100, angle: 45 },
        { startX: 1180, startY: 100, angle: 135 },
        { startX: 100, startY: 620, angle: -45 },
        { startX: 1180, startY: 620, angle: -135 },
        { startX: 200, startY: 360, angle: 0 },
        { startX: 1080, startY: 360, angle: 180 },
    ];

    return (
        <svg width="1280" height="720" style={{ position: "absolute", top: 0, left: 0 }}>
            {arrowPositions.map((arrow, i) => {
                // Calculate position based on convergence
                const centerX = 640;
                const centerY = 360;
                const currentX = arrow.startX + (centerX - arrow.startX) * (1 - convergence);
                const currentY = arrow.startY + (centerY - arrow.startY) * (1 - convergence);

                // Only show first 4 arrows initially, add more later
                const isVisible = i < 4 || relativeFrame > 10;

                return isVisible ? (
                    <g key={i} transform={`translate(${currentX}, ${currentY}) rotate(${arrow.angle})`}>
                        <path
                            d="M -60 0 L 0 0 M -15 -15 L 0 0 L -15 15"
                            fill="none"
                            stroke={COLORS.purple}
                            strokeWidth={6}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            style={{ filter: "url(#sketchy)" }}
                        />
                    </g>
                ) : null;
            })}
            {/* Sketchy filter for hand-drawn effect */}
            <defs>
                <filter id="sketchy">
                    <feTurbulence type="turbulence" baseFrequency="0.05" numOctaves="2" result="noise" />
                    <feDisplacementMap in="SourceGraphic" in2="noise" scale="1" />
                </filter>
            </defs>
        </svg>
    );
};

// STAR-SHAPED LOGO (4-pointed with concave edges)
const StarLogo: React.FC<{ scale?: number }> = ({ scale = 1 }) => {
    const size = 200 * scale;

    return (
        <svg width={size} height={size} viewBox="0 0 100 100">
            <path
                d="M 50 0 Q 55 45 100 50 Q 55 55 50 100 Q 45 55 0 50 Q 45 45 50 0"
                fill={COLORS.purple}
            />
        </svg>
    );
};

// LOGO SCALE ANIMATION
const LogoTransition: React.FC = () => {
    const frame = useCurrentFrame();

    // Scale from 0.3 to 10 (fills screen)
    const scale = interpolate(frame, [0, 25], [0.4, 12], {
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
    });

    // Particles
    const particles = Array.from({ length: 7 }, (_, i) => ({
        x: 10 + (i * 37) % 80,
        y: 15 + (i * 23) % 70,
        offset: i * 0.5,
    }));

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.lavender }}>
            {/* Floating particles */}
            {particles.map((p, i) => (
                <div key={i} style={{
                    position: "absolute",
                    left: `${p.x}%`,
                    top: `${p.y + Math.sin(frame * 0.1 + p.offset) * 2}%`,
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    backgroundColor: COLORS.purple,
                    opacity: 0.6,
                }} />
            ))}

            {/* White center glow */}
            <div style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                width: 300,
                height: 300,
                background: `radial-gradient(circle, ${COLORS.white}80 0%, transparent 70%)`,
                filter: "blur(30px)",
            }} />

            {/* Star logo scaling */}
            <Centered>
                <StarLogo scale={scale} />
            </Centered>
        </AbsoluteFill>
    );
};

// ANIMATED COUNTER WITH PROGRESS ARC
const CounterWithArc: React.FC<{
    target: number;
    startFrame?: number;
    duration?: number;
}> = ({ target, startFrame = 0, duration = 100 }) => {
    const frame = useCurrentFrame();
    const relativeFrame = frame - startFrame;

    const progress = interpolate(relativeFrame, [0, duration], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
    });

    const value = Math.floor(target * progress);
    const arcProgress = progress * 0.75; // 75% of circle

    const radius = 250;
    const circumference = 2 * Math.PI * radius;
    const dashOffset = circumference * (1 - arcProgress);

    return (
        <div style={{ position: "relative", width: 600, height: 600 }}>
            {/* Progress arc */}
            <svg width="600" height="600" style={{ position: "absolute", top: 0, left: 0 }}>
                {/* Background arc (subtle) */}
                <circle
                    cx="300"
                    cy="300"
                    r={radius}
                    fill="none"
                    stroke={COLORS.purple}
                    strokeWidth={30}
                    opacity={0.2}
                    strokeDasharray={circumference}
                    strokeLinecap="round"
                    transform="rotate(-90 300 300)"
                />
                {/* Animated arc */}
                <circle
                    cx="300"
                    cy="300"
                    r={radius}
                    fill="none"
                    stroke={COLORS.purple}
                    strokeWidth={30}
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    strokeLinecap="round"
                    transform="rotate(-90 300 300)"
                />
            </svg>

            {/* Counter text */}
            <div style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                textAlign: "center",
            }}>
                <div style={{
                    fontFamily: FONTS.family,
                    fontSize: 90,
                    fontWeight: 900,
                    color: COLORS.white,
                }}>
                    {value.toLocaleString()}
                </div>
                <div style={{
                    fontFamily: FONTS.family,
                    fontSize: 36,
                    fontWeight: 500,
                    color: COLORS.white,
                    marginTop: 10,
                }}>
                    Get traffic on auto-pilot.
                </div>
            </div>
        </div>
    );
};

// ===========================================
// CONTINUOUS MICRO-ANIMATION HELPERS
// ===========================================

// BREATHING SCALE - Subtle continuous scale pulsing (prevents static frames)
const BreathingScale: React.FC<{
    children: React.ReactNode;
    intensity?: number; // 0.01 = 1% scale variation
    speed?: number; // higher = faster
}> = ({ children, intensity = 0.02, speed = 0.15 }) => {
    const frame = useCurrentFrame();
    const scale = 1 + Math.sin(frame * speed) * intensity;

    return (
        <div style={{ transform: `scale(${scale})` }}>
            {children}
        </div>
    );
};

// FLOATING PARTICLES - Animated background particles
const FloatingParticles: React.FC<{
    count?: number;
    color?: string;
    size?: number;
}> = ({ count = 6, color = COLORS.purple, size = 8 }) => {
    const frame = useCurrentFrame();
    const particles = Array.from({ length: count }, (_, i) => ({
        x: 10 + (i * 37) % 80,
        y: 15 + (i * 23) % 70,
        offset: i * 1.5,
        speedX: 0.03 + (i % 3) * 0.02,
        speedY: 0.05 + (i % 4) * 0.02,
    }));

    return (
        <>
            {particles.map((p, i) => (
                <div
                    key={i}
                    style={{
                        position: "absolute",
                        left: `${p.x + Math.sin(frame * p.speedX + p.offset) * 3}%`,
                        top: `${p.y + Math.sin(frame * p.speedY + p.offset) * 2}%`,
                        width: size,
                        height: size,
                        borderRadius: "50%",
                        backgroundColor: color,
                        opacity: 0.4 + Math.sin(frame * 0.1 + p.offset) * 0.2,
                    }}
                />
            ))}
        </>
    );
};

// PULSING GLOW - Animated background glow effect
const PulsingGlow: React.FC<{
    color?: string;
    intensity?: number;
    speed?: number;
}> = ({ color = COLORS.purple, intensity = 0.3, speed = 0.08 }) => {
    const frame = useCurrentFrame();
    const pulseOpacity = intensity + Math.sin(frame * speed) * (intensity * 0.5);
    const pulseScale = 1 + Math.sin(frame * speed * 0.7) * 0.1;

    return (
        <div
            style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: `translate(-50%, -50%) scale(${pulseScale})`,
                width: 400,
                height: 400,
                background: `radial-gradient(circle, ${color}${Math.round(pulseOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                filter: "blur(40px)",
            }}
        />
    );
};

// SUBTLE FLOAT - Y-axis floating motion
const SubtleFloat: React.FC<{
    children: React.ReactNode;
    amplitude?: number;
    speed?: number;
    offset?: number;
}> = ({ children, amplitude = 5, speed = 0.1, offset = 0 }) => {
    const frame = useCurrentFrame();
    const translateY = Math.sin(frame * speed + offset) * amplitude;

    return (
        <div style={{ transform: `translateY(${translateY}px)` }}>
            {children}
        </div>
    );
};

// ANIMATED ARROW DRAWING
const AnimatedArrowDrawing: React.FC<{
    startFrame?: number;
    duration?: number;
}> = ({ startFrame = 0, duration = 25 }) => {
    const frame = useCurrentFrame();
    const relativeFrame = frame - startFrame;

    const drawProgress = interpolate(relativeFrame, [0, duration], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Slight wobble after drawing completes
    const wobble = relativeFrame > duration ? Math.sin((relativeFrame - duration) * 0.15) * 2 : 0;

    const pathLength = 300;

    return (
        <svg width="1280" height="720" style={{ position: "absolute" }}>
            <path
                d={`M 950 80 Q 900 150, 850 ${220 + wobble} L 870 ${180 + wobble} M 850 ${220 + wobble} L 810 ${200 + wobble}`}
                stroke={COLORS.purple}
                strokeWidth={12}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={pathLength}
                strokeDashoffset={pathLength * (1 - drawProgress)}
            />
        </svg>
    );
};

// WAVE BREATHING BACKGROUND
const WaveBreathingBg: React.FC<{
    children: React.ReactNode;
    baseColor?: string;
}> = ({ children, baseColor = COLORS.purple }) => {
    const frame = useCurrentFrame();
    const waveOffset1 = Math.sin(frame * 0.05) * 10;
    const waveOffset2 = Math.sin(frame * 0.05 + 1) * 10;

    return (
        <AbsoluteFill style={{ backgroundColor: baseColor }}>
            {/* Animated wave elements */}
            <div
                style={{
                    position: "absolute",
                    left: -100 + waveOffset1,
                    top: 0,
                    bottom: 0,
                    width: 400,
                    background: `linear-gradient(90deg, ${COLORS.purpleLight}30, transparent)`,
                    transform: "skewX(-10deg)",
                }}
            />
            <div
                style={{
                    position: "absolute",
                    right: -100 + waveOffset2,
                    top: 0,
                    bottom: 0,
                    width: 400,
                    background: `linear-gradient(-90deg, ${COLORS.purpleLight}30, transparent)`,
                    transform: "skewX(10deg)",
                }}
            />
            {children}
        </AbsoluteFill>
    );
};

// STAGGERED TEXT ENTRY WITH CONTINUOUS BREATHING
const AnimatedTextWithBreathing: React.FC<{
    text: string;
    size?: number;
    color?: string;
    bold?: boolean;
    startFrame?: number;
}> = ({ text, size = 60, color = COLORS.white, bold = true, startFrame = 0 }) => {
    const frame = useCurrentFrame();
    const relativeFrame = frame - startFrame;

    // Scale in animation (0-15 frames)
    const entryScale = interpolate(relativeFrame, [0, 15], [0.8, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.2)),
    });

    // Continuous breathing after entry
    const breathingScale = relativeFrame > 15 ? 1 + Math.sin((relativeFrame - 15) * 0.08) * 0.015 : 1;

    // Opacity fade in
    const opacity = interpolate(relativeFrame, [0, 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    return (
        <div
            style={{
                fontFamily: FONTS.family,
                fontSize: size,
                fontWeight: bold ? 700 : 400,
                color,
                transform: `scale(${entryScale * breathingScale})`,
                opacity,
            }}
        >
            {text}
        </div>
    );
};

// GLOW SWEEP EFFECT (for OUTRANK pill)
const GlowSweep: React.FC<{ duration?: number }> = ({ duration = 40 }) => {
    const frame = useCurrentFrame();
    const position = interpolate(frame, [0, duration], [-200, 1200], {
        extrapolateRight: "clamp",
    });

    return (
        <div style={{
            position: "absolute",
            left: position,
            top: "50%",
            transform: "translateY(-50%)",
            width: 200,
            height: 400,
            background: `radial-gradient(ellipse, ${COLORS.purple}80 0%, transparent 70%)`,
            filter: "blur(40px)",
        }} />
    );
};

// ===========================================
// SECTION COMPONENTS
// ===========================================

// SECTION 1: HOOK (Frames 1-150, 0-5s)
const Section1_Hook: React.FC = () => {
    const frame = useCurrentFrame();

    return (
        <>
            {/* Scene 1.1: Black Intro (0-3 frames) */}
            <Sequence from={0} durationInFrames={4}>
                <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
                    {/* Subtle purple gradient at top */}
                    <div style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 5,
                        background: `linear-gradient(90deg, transparent, ${COLORS.purple}40, transparent)`,
                    }} />
                </AbsoluteFill>
            </Sequence>

            {/* Scene 1.2: "Getting traffic" + Line Graph (4-50 frames) */}
            <Sequence from={4} durationInFrames={47}>
                <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
                    {/* Top purple gradient expanding */}
                    <div style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: 60,
                        background: `linear-gradient(180deg, ${COLORS.purple}40 0%, transparent 100%)`,
                    }} />
                    <LineGraphWithBlur startFrame={6} />
                    <Centered>
                        <WordReveal
                            text="Getting traffic"
                            startFrame={0}
                            framesPerWord={4}
                            size={110}
                        />
                    </Centered>
                </AbsoluteFill>
            </Sequence>

            {/* Scene 1.3: Black transition frame (51) */}
            <Sequence from={51} durationInFrames={1}>
                <AbsoluteFill style={{ backgroundColor: COLORS.black }} />
            </Sequence>

            {/* Scene 1.4: "IS HAAARD!" (52-76 frames) */}
            <Sequence from={52} durationInFrames={25}>
                <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
                    <Centered>
                        <CharReveal
                            text="IS HAAARD!"
                            startFrame={0}
                            charsPerFrame={1.5}
                            rotation={-3}
                            size={120}
                        />
                    </Centered>
                </AbsoluteFill>
            </Sequence>

            {/* Scene 1.5: "INSANELY HARD." with 3D zoom (77-109 frames) */}
            <Sequence from={77} durationInFrames={33}>
                <InsanelyHardScene />
            </Sequence>

            {/* Scene 1.6: Logo Transition (110-140 frames) */}
            <Sequence from={110} durationInFrames={40}>
                <LogoTransition />
            </Sequence>
        </>
    );
};

// "INSANELY HARD." with word fade and 3D perspective zoom
const InsanelyHardScene: React.FC = () => {
    const frame = useCurrentFrame();

    // "HARD." fades in over frames 0-4
    const hardOpacity = interpolate(frame, [0, 4], [0.5, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // 3D zoom starts at frame 18 (relative)
    const is3DActive = frame >= 18;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.white }}>
            <Centered>
                {is3DActive ? (
                    <Perspective3DZoom startFrame={0} duration={15}>
                        <div style={{
                            fontFamily: FONTS.family,
                            fontSize: 90,
                            fontWeight: 900,
                            color: COLORS.black,
                            textTransform: "uppercase",
                        }}>
                            INSANELY HARD.
                        </div>
                    </Perspective3DZoom>
                ) : (
                    <div style={{
                        fontFamily: FONTS.family,
                        fontSize: 90,
                        fontWeight: 900,
                        textTransform: "uppercase",
                    }}>
                        <span style={{ color: COLORS.black }}>INSANELY </span>
                        <span style={{ color: COLORS.black, opacity: hardOpacity }}>HARD.</span>
                    </div>
                )}
            </Centered>
        </AbsoluteFill>
    );
};

// SECTION 3: VALUE PROPOSITION (150-360 frames)
const Section3_ValueProp: React.FC = () => {
    return (
        <>
            {/* "What if you could" with animated wave elements */}
            <Sequence from={0} durationInFrames={35}>
                <WaveBreathingBg>
                    <Centered>
                        <AnimatedTextWithBreathing
                            text="What if you could"
                            size={60}
                            color={COLORS.white}
                            bold={false}
                            startFrame={0}
                        />
                    </Centered>
                </WaveBreathingBg>
            </Sequence>

            {/* "spot" with animated arrows */}
            <Sequence from={35} durationInFrames={35}>
                <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
                    {/* Small floating particles */}
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} style={{
                            position: "absolute",
                            left: `${15 + i * 15}%`,
                            top: `${20 + (i * 13) % 60}%`,
                            width: 4,
                            height: 4,
                            borderRadius: "50%",
                            backgroundColor: COLORS.purple,
                            opacity: 0.4,
                        }} />
                    ))}
                    <AnimatedArrows startFrame={0} />
                    <Centered>
                        <div style={{
                            fontFamily: FONTS.family,
                            fontSize: 150,
                            fontWeight: 700,
                            color: COLORS.white,
                            textTransform: "lowercase",
                        }}>
                            spot
                        </div>
                    </Centered>
                </AbsoluteFill>
            </Sequence>

            {/* "exactly what your customers" - LEFT ALIGNED with white glow (frames 210-260, 7.0s-8.7s) */}
            <Sequence from={60} durationInFrames={50}>
                <AbsoluteFill style={{ backgroundColor: COLORS.purple }}>
                    <LeftAligned withGlow={true}>
                        <WordReveal
                            text="exactly what your customers"
                            startFrame={0}
                            framesPerWord={10}
                            size={50}
                        />
                    </LeftAligned>
                </AbsoluteFill>
            </Sequence>

            {/* "are searching for," - with entry animation + breathing (frames 260-290, 8.7s-9.7s) */}
            <Sequence from={110} durationInFrames={30}>
                <AbsoluteFill style={{ backgroundColor: COLORS.purple }}>
                    <PulsingGlow color={COLORS.white} intensity={0.15} speed={0.12} />
                    <Centered>
                        <AnimatedTextWithBreathing
                            text="are searching for,"
                            size={60}
                            color={COLORS.white}
                            startFrame={0}
                        />
                    </Centered>
                </AbsoluteFill>
            </Sequence>

            {/* Search Bar UI with typewriter (frames 290-360, 9.7s-12.0s) */}
            <Sequence from={140} durationInFrames={70}>
                <AbsoluteFill style={{ backgroundColor: COLORS.offWhite }}>
                    <Centered>
                        <div style={{
                            backgroundColor: COLORS.white,
                            padding: "30px 60px",
                            borderRadius: 30,
                            boxShadow: `0 0 60px ${COLORS.purple}50`,
                            minWidth: 700,
                        }}>
                            <CharReveal
                                text="and appear at the top automatically"
                                size={32}
                                color={COLORS.black}
                                charsPerFrame={2}
                                startFrame={5}
                            />
                        </div>
                    </Centered>
                </AbsoluteFill>
            </Sequence>
        </>
    );
};

// SECTION 4: PRODUCT REVEAL (360-480 frames)
const Section4_ProductReveal: React.FC = () => {
    const frame = useCurrentFrame();

    return (
        <>
            {/* Purple "!" */}
            <Sequence from={0} durationInFrames={15}>
                <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
                    <Centered>
                        {/* Pop scale animation */}
                        <div style={{
                            fontFamily: FONTS.family,
                            fontSize: 200,
                            fontWeight: 900,
                            color: COLORS.purple,
                            transform: `scale(${interpolate(frame, [0, 8, 15], [0.8, 1.05, 1])})`,
                        }}>!</div>
                    </Centered>
                </AbsoluteFill>
            </Sequence>

            {/* "Meet!" */}
            <Sequence from={15} durationInFrames={35}>
                <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
                    <Centered>
                        <CharReveal text="Meet!" startFrame={0} size={100} charsPerFrame={2} />
                    </Centered>
                </AbsoluteFill>
            </Sequence>

            {/* "OUTRANK" Brand Pill with glow sweep */}
            <Sequence from={50} durationInFrames={70}>
                <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
                    <GlowSweep duration={50} />
                    <Centered>
                        <div style={{
                            backgroundColor: COLORS.black,
                            padding: "35px 90px",
                            borderRadius: 80,
                            border: `3px solid ${COLORS.purple}30`,
                            position: "relative",
                        }}>
                            <span style={{ fontFamily: FONTS.family, fontSize: 80, fontWeight: 900, color: COLORS.white }}>OUT</span>
                            <span style={{ fontFamily: FONTS.family, fontSize: 80, fontWeight: 900, color: COLORS.pink }}>RA</span>
                            <span style={{ fontFamily: FONTS.family, fontSize: 80, fontWeight: 900, color: COLORS.white }}>NK</span>
                        </div>
                    </Centered>
                </AbsoluteFill>
            </Sequence>
        </>
    );
};

// PRODUCT UI WITH ENTRY + BREATHING ANIMATION
const ProductUIAnimated: React.FC = () => {
    const frame = useCurrentFrame();

    // Card entry scale
    const cardScale = interpolate(frame, [0, 20], [0.9, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.2)),
    });

    // Continuous breathing after entry
    const breathingScale = frame > 20 ? 1 + Math.sin((frame - 20) * 0.05) * 0.01 : 1;

    // Shadow pulse
    const shadowIntensity = 40 + Math.sin(frame * 0.04) * 15;

    // Button pulse (subtle)
    const buttonScale = frame > 30 ? 1 + Math.sin((frame - 30) * 0.1) * 0.03 : interpolate(frame, [20, 30], [0.9, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Cursor movement simulation
    const cursorX = 350 + Math.sin(frame * 0.08) * 20;
    const cursorY = 180 + Math.sin(frame * 0.06 + 1) * 15;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.offWhite }}>
            {/* Subtle background glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 800,
                    height: 400,
                    background: `radial-gradient(ellipse, ${COLORS.purple}10 0%, transparent 70%)`,
                    filter: "blur(50px)",
                }}
            />
            <Centered>
                <div
                    style={{
                        backgroundColor: COLORS.white,
                        padding: 50,
                        borderRadius: 20,
                        boxShadow: `0 10px ${shadowIntensity}px rgba(0,0,0,0.1)`,
                        minWidth: 700,
                        transform: `scale(${cardScale * breathingScale})`,
                        position: "relative",
                    }}
                >
                    <div style={{ fontFamily: FONTS.family, fontSize: 32, fontWeight: 700, color: COLORS.black, marginBottom: 25 }}>
                        Tell us about your business
                    </div>
                    <div
                        style={{
                            backgroundColor: COLORS.offWhite,
                            padding: "18px 25px",
                            borderRadius: 10,
                            marginBottom: 15,
                            border: `1px solid ${COLORS.gray}30`,
                        }}
                    >
                        <span style={{ color: COLORS.grayLight, fontFamily: FONTS.family }}>https://yourbusinesswebsite.com</span>
                    </div>
                    <div
                        style={{
                            backgroundColor: COLORS.teal,
                            padding: "15px 30px",
                            borderRadius: 10,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 10,
                            transform: `scale(${buttonScale})`,
                        }}
                    >
                        <span style={{ fontFamily: FONTS.family, fontSize: 16, fontWeight: 600, color: COLORS.white }}>
                            Autocomplete With AI
                        </span>
                    </div>

                    {/* Animated cursor */}
                    <div
                        style={{
                            position: "absolute",
                            left: cursorX,
                            top: cursorY,
                            width: 20,
                            height: 20,
                            borderRadius: "50%",
                            backgroundColor: COLORS.purple,
                            opacity: 0.6,
                            boxShadow: `0 0 10px ${COLORS.purple}`,
                        }}
                    />
                </div>
            </Centered>
        </AbsoluteFill>
    );
};

// LET OUTRANK AUTOMATICALLY WITH ANIMATION
const LetOutrankAnimated: React.FC = () => {
    const frame = useCurrentFrame();

    // Entry scale
    const entryScale = interpolate(frame, [0, 15], [0.85, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.3)),
    });

    const opacity = interpolate(frame, [0, 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Continuous breathing
    const breathingScale = frame > 15 ? 1 + Math.sin((frame - 15) * 0.07) * 0.015 : 1;

    // "Outrank" word pulse
    const outrankPulse = frame > 15 ? 1 + Math.sin((frame - 15) * 0.12) * 0.04 : 1;
    const outrankGlow = 0.2 + Math.sin(frame * 0.1) * 0.15;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.white }}>
            {/* Subtle purple glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 400,
                    height: 150,
                    background: `radial-gradient(ellipse, ${COLORS.purple}15 0%, transparent 70%)`,
                    filter: "blur(40px)",
                }}
            />
            <Centered>
                <div
                    style={{
                        fontFamily: FONTS.family,
                        fontSize: 60,
                        fontWeight: 700,
                        transform: `scale(${entryScale * breathingScale})`,
                        opacity,
                    }}
                >
                    <span style={{ color: COLORS.black }}>Let </span>
                    <span
                        style={{
                            color: COLORS.purple,
                            transform: `scale(${outrankPulse})`,
                            display: "inline-block",
                            textShadow: `0 0 ${15 + outrankGlow * 25}px rgba(155, 93, 229, ${outrankGlow})`,
                        }}
                    >
                        Outrank
                    </span>
                    <span style={{ color: COLORS.black }}> automatically</span>
                </div>
            </Centered>
        </AbsoluteFill>
    );
};

// KEYWORDS WITH ANIMATION
const KeywordsAnimated: React.FC = () => {
    const frame = useCurrentFrame();

    // Entry scale
    const entryScale = interpolate(frame, [0, 15], [0.85, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.3)),
    });

    const opacity = interpolate(frame, [0, 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Continuous breathing
    const breathingScale = frame > 15 ? 1 + Math.sin((frame - 15) * 0.07) * 0.015 : 1;

    // KEYWORDS word pulse
    const keywordsPulse = frame > 15 ? 1 + Math.sin((frame - 15) * 0.15) * 0.05 : 1;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.white }}>
            <Centered>
                <div
                    style={{
                        fontFamily: FONTS.family,
                        fontSize: 50,
                        fontWeight: 700,
                        color: COLORS.black,
                        transform: `scale(${entryScale * breathingScale})`,
                        opacity,
                    }}
                >
                    find the relevant{" "}
                    <span
                        style={{
                            fontWeight: 900,
                            textTransform: "uppercase",
                            transform: `scale(${keywordsPulse})`,
                            display: "inline-block",
                        }}
                    >
                        KEYWORDS
                    </span>{" "}
                    for you,
                </div>
            </Centered>
        </AbsoluteFill>
    );
};

// SEO GRAPH WITH CONTINUOUS ANIMATION
const SEOGraphAnimated: React.FC = () => {
    const frame = useCurrentFrame();

    // Container entry
    const containerScale = interpolate(frame, [0, 20], [0.95, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Continuous subtle breathing
    const breathingScale = frame > 20 ? 1 + Math.sin((frame - 20) * 0.03) * 0.008 : 1;

    // Graph shadow pulse
    const shadowIntensity = 10 + Math.sin(frame * 0.04) * 5;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.white }}>
            <Centered>
                <div
                    style={{
                        textAlign: "center",
                        transform: `scale(${containerScale * breathingScale})`,
                    }}
                >
                    <div
                        style={{
                            width: 600,
                            height: 280,
                            backgroundColor: COLORS.offWhite,
                            borderRadius: 20,
                            marginBottom: 30,
                            position: "relative",
                            padding: 20,
                            boxShadow: `0 ${shadowIntensity}px ${shadowIntensity * 2}px rgba(0,0,0,0.08)`,
                        }}
                    >
                        <SEOGraphWithContinuous />
                    </div>
                    <WordRevealWithBreathing
                        text="From no visit to high SEO traffic."
                        startFrame={30}
                        framesPerWord={12}
                        size={38}
                        color={COLORS.black}
                    />
                </div>
            </Centered>
        </AbsoluteFill>
    );
};

// SEO Graph with continuous point pulsing
const SEOGraphWithContinuous: React.FC = () => {
    const frame = useCurrentFrame();
    const drawProgress = interpolate(frame, [0, 40], [0, 1], {
        extrapolateRight: "clamp",
    });

    const points = [
        { x: 50, y: 200 }, { x: 120, y: 180 }, { x: 190, y: 185 }, { x: 260, y: 150 },
        { x: 330, y: 155 }, { x: 400, y: 110 }, { x: 470, y: 100 }, { x: 530, y: 50 }
    ];

    return (
        <svg width="560" height="240" viewBox="0 0 560 240">
            {/* Grid lines with subtle animation */}
            {[0, 1, 2, 3, 4].map((i) => (
                <line
                    key={i}
                    x1="30"
                    y1={50 + i * 40}
                    x2="530"
                    y2={50 + i * 40}
                    stroke={COLORS.gray}
                    strokeWidth={1}
                    opacity={0.15 + Math.sin(frame * 0.03 + i * 0.5) * 0.05}
                />
            ))}

            {/* Upward trend line */}
            <path
                d="M 50 200 L 120 180 L 190 185 L 260 150 L 330 155 L 400 110 L 470 100 L 530 50"
                fill="none"
                stroke={COLORS.purple}
                strokeWidth={4}
                strokeDasharray={600}
                strokeDashoffset={600 * (1 - drawProgress)}
                strokeLinecap="round"
            />

            {/* Data points with continuous pulse */}
            {points.map((p, i) => {
                const pointProgress = i / 7;
                const isVisible = drawProgress > pointProgress;
                // Continuous scale pulse after appearing
                const pulseDelay = 40 + i * 3;
                const pointScale = frame > pulseDelay && isVisible
                    ? 1 + Math.sin((frame - pulseDelay) * 0.1 + i * 0.8) * 0.15
                    : 1;

                return isVisible ? (
                    <circle
                        key={i}
                        cx={p.x}
                        cy={p.y}
                        r={6 * pointScale}
                        fill={COLORS.purple}
                    />
                ) : null;
            })}

            {/* Starting number badge with pulse */}
            <rect x="10" y="175" width="40" height="25" rx="5" fill={COLORS.purple} />
            <text x="30" y="193" fill={COLORS.white} fontSize="14" fontWeight="600" textAnchor="middle">21</text>
        </svg>
    );
};

// Word Reveal with breathing after complete
const WordRevealWithBreathing: React.FC<{
    text: string;
    color?: string;
    size?: number;
    startFrame?: number;
    framesPerWord?: number;
}> = ({ text, color = COLORS.white, size = 80, startFrame = 0, framesPerWord = 10 }) => {
    const frame = useCurrentFrame();
    const words = text.split(" ");
    const totalAnimationFrames = startFrame + words.length * framesPerWord;

    // Global breathing after all words revealed
    const globalBreathing = frame > totalAnimationFrames
        ? 1 + Math.sin((frame - totalAnimationFrames) * 0.06) * 0.01
        : 1;

    return (
        <div
            style={{
                fontFamily: FONTS.family,
                fontSize: size,
                fontWeight: 700,
                color,
                transform: `scale(${globalBreathing})`,
            }}
        >
            {words.map((word, i) => {
                const wordStart = startFrame + i * framesPerWord;
                const wordComplete = wordStart + 4;
                const opacity = interpolate(frame, [wordStart, wordStart + 4], [0.6, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                });
                const isVisible = frame >= wordStart;

                // Individual word breathing after appearing
                const wordBreathing = frame > wordComplete
                    ? 1 + Math.sin((frame - wordComplete) * 0.08 + i * 0.5) * 0.01
                    : 1;

                return (
                    <span
                        key={i}
                        style={{
                            opacity: isVisible ? opacity : 0,
                            marginRight: "0.25em",
                            display: "inline-block",
                            transform: `scale(${wordBreathing})`,
                        }}
                    >
                        {word}
                    </span>
                );
            })}
        </div>
    );
};

// SCALE YOUR TRAFFIC WITH CONTINUOUS ANIMATION
const ScaleYourTrafficAnimated: React.FC = () => {
    const frame = useCurrentFrame();

    // Background gradient shift
    const gradientShift = Math.sin(frame * 0.03) * 5;

    // Background glow pulse
    const glowOpacity = 0.15 + Math.sin(frame * 0.05) * 0.08;

    return (
        <AbsoluteFill
            style={{
                background: `linear-gradient(${180 + gradientShift}deg, ${COLORS.darkPurple} 0%, ${COLORS.black} 100%)`,
            }}
        >
            {/* Floating particles */}
            <FloatingParticles count={4} color={COLORS.purple} size={5} />

            {/* Background glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 600,
                    height: 300,
                    background: `radial-gradient(ellipse, ${COLORS.purple}${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(50px)",
                }}
            />

            <Centered>
                <div style={{ textAlign: "center" }}>
                    <WordRevealWithBreathing text="Scale your" startFrame={0} framesPerWord={10} size={60} />
                    <div style={{ marginTop: 20 }}>
                        <WordRevealWithBreathing text="traffic on autopilot." startFrame={15} framesPerWord={10} size={60} />
                    </div>
                </div>
            </Centered>
        </AbsoluteFill>
    );
};

// TELL US WITH CONTINUOUS ANIMATION
const TellUsAnimated: React.FC = () => {
    const frame = useCurrentFrame();

    // Background glow pulse
    const glowOpacity = 0.12 + Math.sin(frame * 0.05) * 0.06;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
            {/* Floating particles */}
            <FloatingParticles count={3} color={COLORS.purple} size={4} />

            {/* Background glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 700,
                    height: 200,
                    background: `radial-gradient(ellipse, ${COLORS.purple}${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(40px)",
                }}
            />

            <Centered>
                <WordRevealWithBreathing text="Tell us what your business is about." startFrame={0} size={50} framesPerWord={8} />
            </Centered>
        </AbsoluteFill>
    );
};

// ===========================================
// NEW ANIMATED COMPONENTS (v5 - Narrative-Aligned)
// ===========================================

// PRODUCT HERO WITH KEN BURNS ZOOM EFFECT
const ProductHeroKenBurns: React.FC = () => {
    const frame = useCurrentFrame();

    // Ken Burns effect - slow zoom from 1.0 to 1.08 over 120 frames
    const scale = interpolate(frame, [0, 120], [1.0, 1.08], {
        extrapolateRight: "clamp",
    });

    // Slight pan movement
    const translateX = interpolate(frame, [0, 120], [0, -15], {
        extrapolateRight: "clamp",
    });
    const translateY = interpolate(frame, [0, 120], [0, -10], {
        extrapolateRight: "clamp",
    });

    // Entry fade
    const opacity = interpolate(frame, [0, 20], [0, 1], {
        extrapolateRight: "clamp",
    });

    // Spotlight effect on headline (appears mid-way)
    const spotlightOpacity = interpolate(frame, [40, 60], [0, 0.3], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Cursor animation toward CTA
    const cursorOpacity = interpolate(frame, [60, 70], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const cursorX = interpolate(frame, [70, 110], [800, 550], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
    });
    const cursorY = interpolate(frame, [70, 110], [300, 420], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
    });

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.offWhite }}>
            {/* Purple vignette on edges */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: `radial-gradient(ellipse at center, transparent 50%, ${COLORS.purple}15 100%)`,
                    pointerEvents: "none",
                    zIndex: 10,
                }}
            />

            {/* Screenshot with Ken Burns */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    overflow: "hidden",
                }}
            >
                <div
                    style={{
                        transform: `scale(${scale}) translate(${translateX}px, ${translateY}px)`,
                        opacity,
                        boxShadow: "0 20px 60px rgba(0,0,0,0.15)",
                        borderRadius: 20,
                        overflow: "hidden",
                    }}
                >
                    <Img
                        src={staticFile("screenshots/outrank-hero.png")}
                        style={{
                            width: 1100,
                            height: "auto",
                        }}
                    />
                </div>
            </div>

            {/* Spotlight highlight on headline area */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "35%",
                    transform: "translate(-50%, -50%)",
                    width: 500,
                    height: 150,
                    background: `radial-gradient(ellipse, ${COLORS.white}${Math.round(spotlightOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(30px)",
                    pointerEvents: "none",
                }}
            />

            {/* Animated cursor */}
            <div
                style={{
                    position: "absolute",
                    left: cursorX,
                    top: cursorY,
                    width: 24,
                    height: 24,
                    opacity: cursorOpacity,
                    zIndex: 20,
                }}
            >
                <svg viewBox="0 0 24 24" fill="none">
                    <path
                        d="M5 3L19 12L12 13L9 20L5 3Z"
                        fill={COLORS.purple}
                        stroke={COLORS.white}
                        strokeWidth={2}
                    />
                </svg>
            </div>
        </AbsoluteFill>
    );
};

// KEYWORDS DISCOVERED - TEXT-DRIVEN ANIMATION
// Replaces fake UI mockups with storytelling text
const KeywordCardsAnimation: React.FC = () => {
    const frame = useCurrentFrame();

    // Phase 1: Show big number (0-40 frames)
    const numberScale = interpolate(frame, [0, 15, 25], [0.3, 1.15, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const numberOpacity = interpolate(frame, [0, 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Animated counter from 0 to 2400+
    const counterValue = Math.round(interpolate(frame, [0, 35], [0, 2400], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
    }));

    // Phase 2: "Keywords" label appears (20-50 frames)
    const labelOpacity = interpolate(frame, [20, 30], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const labelY = interpolate(frame, [20, 35], [20, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
    });

    // Phase 3: "Found in seconds" (50-80 frames)
    const foundOpacity = interpolate(frame, [50, 60], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const foundY = interpolate(frame, [50, 65], [30, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
    });

    // Phase 4: "Ready to rank." (80-120 frames)
    const readyOpacity = interpolate(frame, [80, 90], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const readyScale = interpolate(frame, [80, 95], [0.8, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.5)),
    });

    // Continuous breathing after entries
    const breathingScale = frame > 40 ? 1 + Math.sin((frame - 40) * 0.06) * 0.015 : 1;

    // Background glow pulse
    const glowOpacity = 0.15 + Math.sin(frame * 0.05) * 0.08;
    const glowScale = 1 + Math.sin(frame * 0.04) * 0.1;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.white }}>
            {/* Animated purple glow behind main content */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "45%",
                    transform: `translate(-50%, -50%) scale(${glowScale})`,
                    width: 500,
                    height: 400,
                    background: `radial-gradient(ellipse, ${COLORS.purple}${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(60px)",
                }}
            />

            {/* Floating particles */}
            <FloatingParticles count={6} color={COLORS.purple} size={6} />

            <Centered>
                <div style={{ textAlign: "center" }}>
                    {/* Big animated number */}
                    <div
                        style={{
                            fontFamily: FONTS.family,
                            fontSize: 140,
                            fontWeight: 900,
                            color: COLORS.purple,
                            transform: `scale(${numberScale * breathingScale})`,
                            opacity: numberOpacity,
                            lineHeight: 1,
                            textShadow: `0 0 ${30 + Math.sin(frame * 0.08) * 15}px rgba(155, 93, 229, ${glowOpacity})`,
                        }}
                    >
                        {counterValue.toLocaleString()}+
                    </div>

                    {/* "Keywords" label */}
                    <div
                        style={{
                            fontFamily: FONTS.family,
                            fontSize: 48,
                            fontWeight: 600,
                            color: COLORS.black,
                            opacity: labelOpacity,
                            transform: `translateY(${labelY}px)`,
                            marginTop: 10,
                        }}
                    >
                        Keywords
                    </div>

                    {/* "Found in seconds" */}
                    <div
                        style={{
                            fontFamily: FONTS.family,
                            fontSize: 32,
                            fontWeight: 500,
                            color: COLORS.gray,
                            opacity: foundOpacity,
                            transform: `translateY(${foundY}px)`,
                            marginTop: 25,
                        }}
                    >
                        Found in seconds
                    </div>

                    {/* "Ready to rank." with emphasis */}
                    <div
                        style={{
                            fontFamily: FONTS.family,
                            fontSize: 36,
                            fontWeight: 700,
                            color: COLORS.purple,
                            opacity: readyOpacity,
                            transform: `scale(${readyScale})`,
                            marginTop: 20,
                        }}
                    >
                        Ready to rank.
                    </div>
                </div>
            </Centered>
        </AbsoluteFill>
    );
};

// IMPROVED TRAFFIC GROWTH GRAPH WITH MILESTONES
const TrafficGrowthGraphImproved: React.FC = () => {
    const frame = useCurrentFrame();

    // Graph draws over 50 frames
    const drawProgress = interpolate(frame, [0, 50], [0, 1], {
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
    });

    // Counter animation
    const startValue = 21;
    const endValue = 12847;
    const currentValue = Math.round(interpolate(frame, [20, 100], [startValue, endValue], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    }));

    // Container breathing
    const containerBreathing = frame > 50 ? 1 + Math.sin((frame - 50) * 0.04) * 0.008 : 1;

    const points = [
        { x: 80, y: 220 }, { x: 150, y: 210 }, { x: 220, y: 200 },
        { x: 290, y: 175 }, { x: 360, y: 160 }, { x: 430, y: 130 },
        { x: 500, y: 100 }, { x: 570, y: 70 },
    ];

    const pathD = points.reduce((acc, p, i) =>
        i === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`, ""
    );

    const pathLength = 800;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.white }}>
            <Centered>
                <div
                    style={{
                        textAlign: "center",
                        transform: `scale(${containerBreathing})`,
                    }}
                >
                    {/* Graph container */}
                    <div
                        style={{
                            width: 650,
                            height: 300,
                            backgroundColor: COLORS.offWhite,
                            borderRadius: 20,
                            padding: 30,
                            position: "relative",
                            boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
                        }}
                    >
                        <svg width="600" height="240" viewBox="0 0 600 240">
                            {/* Grid lines */}
                            {[0, 1, 2, 3, 4].map((i) => (
                                <line
                                    key={i}
                                    x1="50"
                                    y1={50 + i * 40}
                                    x2="580"
                                    y2={50 + i * 40}
                                    stroke={COLORS.gray}
                                    strokeWidth={1}
                                    opacity={0.15 + Math.sin(frame * 0.03 + i * 0.5) * 0.05}
                                />
                            ))}

                            {/* Animated line */}
                            <path
                                d={pathD}
                                fill="none"
                                stroke={COLORS.purple}
                                strokeWidth={4}
                                strokeDasharray={pathLength}
                                strokeDashoffset={pathLength * (1 - drawProgress)}
                                strokeLinecap="round"
                            />

                            {/* Data points with pulse */}
                            {points.map((p, i) => {
                                const pointProgress = i / (points.length - 1);
                                const isVisible = drawProgress > pointProgress;
                                const pulseScale = isVisible && frame > 50
                                    ? 1 + Math.sin((frame - 50) * 0.1 + i * 0.8) * 0.2
                                    : 1;

                                return isVisible ? (
                                    <circle
                                        key={i}
                                        cx={p.x}
                                        cy={p.y}
                                        r={6 * pulseScale}
                                        fill={COLORS.purple}
                                    />
                                ) : null;
                            })}

                            {/* Start badge */}
                            <g>
                                <rect x="30" y="195" width="45" height="28" rx="6" fill={COLORS.purple} />
                                <text x="52" y="214" fill={COLORS.white} fontSize="12" fontWeight="600" textAnchor="middle">
                                    {startValue}
                                </text>
                            </g>

                            {/* End badge (animated) */}
                            {frame > 40 && (
                                <g opacity={interpolate(frame, [40, 55], [0, 1], { extrapolateRight: "clamp" })}>
                                    <rect x="520" y="45" width="70" height="28" rx="6" fill={COLORS.purple} />
                                    <text x="555" y="64" fill={COLORS.white} fontSize="12" fontWeight="600" textAnchor="middle">
                                        {currentValue.toLocaleString()}
                                    </text>
                                </g>
                            )}
                        </svg>
                    </div>

                    {/* Text below */}
                    <div style={{ marginTop: 25 }}>
                        <WordRevealWithBreathing
                            text="From no visits to high SEO traffic."
                            startFrame={60}
                            framesPerWord={10}
                            size={36}
                            color={COLORS.black}
                        />
                    </div>
                </div>
            </Centered>
        </AbsoluteFill>
    );
};

// AUTO-PUBLISH ANIMATION - TEXT-DRIVEN
// Replaces fake calendar UI with storytelling text about automation
const CalendarImproved: React.FC = () => {
    const frame = useCurrentFrame();

    // Phase 1: "Published" with checkmark (0-50 frames)
    const publishedScale = interpolate(frame, [0, 10, 20], [0.3, 1.15, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const publishedOpacity = interpolate(frame, [0, 8], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Checkmark draw animation
    const checkProgress = interpolate(frame, [15, 40], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
    });

    // Phase 2: "While you sleep" (50-90 frames)
    const sleepOpacity = interpolate(frame, [50, 60], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const sleepY = interpolate(frame, [50, 65], [25, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
    });

    // Phase 3: "Every single day." (90-130 frames)
    const everyOpacity = interpolate(frame, [90, 100], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const everyScale = interpolate(frame, [90, 105], [0.8, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.5)),
    });

    // Continuous breathing
    const breathingScale = frame > 30 ? 1 + Math.sin((frame - 30) * 0.06) * 0.015 : 1;

    // Background glow pulse
    const glowOpacity = 0.2 + Math.sin(frame * 0.05) * 0.1;
    const glowScale = 1 + Math.sin(frame * 0.04) * 0.1;

    // Floating particles animation
    const particleY = (i: number) => Math.sin((frame + i * 30) * 0.08) * 20;
    const particleX = (i: number) => Math.cos((frame + i * 20) * 0.06) * 15;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.purple }}>
            {/* Animated glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) scale(${glowScale})`,
                    width: 600,
                    height: 400,
                    background: `radial-gradient(ellipse, ${COLORS.white}${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(60px)",
                }}
            />

            {/* Floating particles */}
            {[0, 1, 2, 3, 4, 5].map((i) => (
                <div
                    key={i}
                    style={{
                        position: "absolute",
                        left: `${15 + i * 15}%`,
                        top: `${20 + (i % 3) * 25}%`,
                        transform: `translate(${particleX(i)}px, ${particleY(i)}px)`,
                        width: 8 + (i % 3) * 4,
                        height: 8 + (i % 3) * 4,
                        borderRadius: "50%",
                        backgroundColor: `${COLORS.white}30`,
                    }}
                />
            ))}

            <Centered>
                <div style={{ textAlign: "center" }}>
                    {/* "Published" with checkmark */}
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20 }}>
                        <div
                            style={{
                                fontFamily: FONTS.family,
                                fontSize: 90,
                                fontWeight: 900,
                                color: COLORS.white,
                                transform: `scale(${publishedScale * breathingScale})`,
                                opacity: publishedOpacity,
                                textShadow: `0 0 ${40 + Math.sin(frame * 0.08) * 20}px rgba(255,255,255,${glowOpacity})`,
                            }}
                        >
                            Published
                        </div>

                        {/* Animated checkmark */}
                        <svg
                            width="60"
                            height="60"
                            viewBox="0 0 60 60"
                            style={{
                                opacity: publishedOpacity,
                                transform: `scale(${publishedScale})`,
                            }}
                        >
                            <circle
                                cx="30"
                                cy="30"
                                r="25"
                                fill="none"
                                stroke={COLORS.white}
                                strokeWidth="4"
                                opacity={0.3}
                            />
                            <path
                                d="M18 30 L26 38 L42 22"
                                fill="none"
                                stroke={COLORS.white}
                                strokeWidth="5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeDasharray="40"
                                strokeDashoffset={40 * (1 - checkProgress)}
                            />
                        </svg>
                    </div>

                    {/* "While you sleep" */}
                    <div
                        style={{
                            fontFamily: FONTS.family,
                            fontSize: 42,
                            fontWeight: 500,
                            color: `${COLORS.white}CC`,
                            opacity: sleepOpacity,
                            transform: `translateY(${sleepY}px)`,
                            marginTop: 25,
                        }}
                    >
                        While you sleep
                    </div>

                    {/* "Every single day." */}
                    <div
                        style={{
                            fontFamily: FONTS.family,
                            fontSize: 36,
                            fontWeight: 700,
                            color: COLORS.white,
                            opacity: everyOpacity,
                            transform: `scale(${everyScale})`,
                            marginTop: 20,
                        }}
                    >
                        Every single day.
                    </div>
                </div>
            </Centered>
        </AbsoluteFill>
    );
};

// SECTION 5-6: FEATURES (480-1200 frames) - UPDATED v5
const Section5_6_Features: React.FC = () => {
    return (
        <>
            {/* Scene 4.1: "Scale your traffic on autopilot." (frames 480-540) */}
            <Sequence from={0} durationInFrames={60}>
                <ScaleYourTrafficAnimated />
            </Sequence>

            {/* Scene 4.2: "Tell us what your business is about." (frames 540-600) */}
            <Sequence from={60} durationInFrames={60}>
                <TellUsAnimated />
            </Sequence>

            {/* Scene 4.3: Product Hero with Ken Burns zoom on REAL screenshot (frames 600-720) */}
            <Sequence from={120} durationInFrames={120}>
                <ProductHeroKenBurns />
            </Sequence>

            {/* Scene 5.1: "Let Outrank automatically" (frames 720-780) */}
            <Sequence from={240} durationInFrames={60}>
                <LetOutrankAnimated />
            </Sequence>

            {/* Scene 5.2: "find the relevant KEYWORDS for you," (frames 780-840) */}
            <Sequence from={300} durationInFrames={60}>
                <KeywordsAnimated />
            </Sequence>

            {/* Scene 5.3: Keyword Cards Flying In Animation (frames 840-960) */}
            <Sequence from={360} durationInFrames={120}>
                <KeywordCardsAnimation />
            </Sequence>

            {/* Scene 5.4: Traffic Growth Graph with Milestones (frames 960-1200) */}
            <Sequence from={480} durationInFrames={240}>
                <TrafficGrowthGraphImproved />
            </Sequence>
        </>
    );
};

// APPROVE IT WITH POP + CONTINUOUS BREATHING
const ApproveItAnimated: React.FC = () => {
    const frame = useCurrentFrame();

    // Initial pop animation (0-25 frames)
    const popScale = interpolate(frame, [0, 15, 25], [0.3, 1.1, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.5)),
    });

    // Continuous breathing after pop (frame 25+)
    const breathingScale = frame > 25 ? 1 + Math.sin((frame - 25) * 0.08) * 0.02 : 1;

    // Subtle Y float
    const floatY = frame > 25 ? Math.sin((frame - 25) * 0.1) * 3 : 0;

    // Opacity
    const opacity = interpolate(frame, [0, 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Background glow pulse
    const glowOpacity = 0.1 + Math.sin(frame * 0.06) * 0.05;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.white }}>
            {/* Pulsing purple glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 500,
                    height: 300,
                    background: `radial-gradient(ellipse, ${COLORS.purple}${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(50px)",
                }}
            />
            <Centered>
                <div
                    style={{
                        fontFamily: FONTS.family,
                        fontSize: 80,
                        fontWeight: 700,
                        color: COLORS.black,
                        transform: `scale(${popScale * breathingScale}) translateY(${floatY}px)`,
                        opacity,
                    }}
                >
                    Approve it
                </div>
            </Centered>
        </AbsoluteFill>
    );
};

// SECTION 7: WORKFLOW (1200-1680 frames) - UPDATED v5
const Section7_Workflow: React.FC = () => {
    return (
        <>
            {/* Scene 6.1: "Approve it" with checkmark effect (frames 1200-1320) */}
            <Sequence from={0} durationInFrames={120}>
                <ApproveItAnimated />
            </Sequence>

            {/* Scene 6.2: Improved Calendar with post drop-in and confetti (frames 1320-1500) */}
            <Sequence from={120} durationInFrames={180}>
                <CalendarImproved />
            </Sequence>

            {/* Scene 6.3: Article Results List with stagger (frames 1500-1680) */}
            <Sequence from={300} durationInFrames={180}>
                <BlogListAnimated />
            </Sequence>
        </>
    );
};

// OPPORTUNITIES REVEALED - TEXT-DRIVEN ANIMATION
// Replaces image gallery with storytelling text about opportunities
const ExploreNowWithContinuousAnimation: React.FC = () => {
    const frame = useCurrentFrame();

    // Phase 1: "opportunities" word (0-40 frames)
    const oppScale = interpolate(frame, [0, 10, 20], [0.3, 1.15, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const oppOpacity = interpolate(frame, [0, 8], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Phase 2: "waiting" (40-70 frames)
    const waitingOpacity = interpolate(frame, [40, 50], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const waitingY = interpolate(frame, [40, 55], [25, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
    });

    // Phase 3: "for you." (70-100 frames)
    const forYouOpacity = interpolate(frame, [70, 80], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const forYouScale = interpolate(frame, [70, 85], [0.8, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.5)),
    });

    // Continuous breathing
    const breathingScale = frame > 25 ? 1 + Math.sin((frame - 25) * 0.06) * 0.015 : 1;

    // Background glow pulse
    const glowOpacity = 0.2 + Math.sin(frame * 0.05) * 0.1;
    const glowScale = 1 + Math.sin(frame * 0.04) * 0.1;

    // Spotlight effect that moves
    const spotlightX = 640 + Math.sin(frame * 0.03) * 100;
    const spotlightY = 300 + Math.cos(frame * 0.04) * 50;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.purple }}>
            {/* Animated moving spotlight */}
            <div
                style={{
                    position: "absolute",
                    left: spotlightX,
                    top: spotlightY,
                    transform: `translate(-50%, -50%) scale(${glowScale})`,
                    width: 500,
                    height: 400,
                    background: `radial-gradient(ellipse, ${COLORS.white}${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(60px)",
                }}
            />

            {/* Floating particles */}
            <FloatingParticles count={6} color={COLORS.white} size={8} />

            <Centered>
                <div style={{ textAlign: "center" }}>
                    {/* "opportunities" - large word */}
                    <div
                        style={{
                            fontFamily: FONTS.family,
                            fontSize: 90,
                            fontWeight: 900,
                            color: COLORS.white,
                            transform: `scale(${oppScale * breathingScale})`,
                            opacity: oppOpacity,
                            textShadow: `0 0 ${40 + Math.sin(frame * 0.08) * 20}px rgba(255,255,255,${glowOpacity})`,
                            letterSpacing: "-0.02em",
                        }}
                    >
                        opportunities
                    </div>

                    {/* "waiting" */}
                    <div
                        style={{
                            fontFamily: FONTS.family,
                            fontSize: 48,
                            fontWeight: 500,
                            color: `${COLORS.white}CC`,
                            opacity: waitingOpacity,
                            transform: `translateY(${waitingY}px)`,
                            marginTop: 20,
                        }}
                    >
                        waiting
                    </div>

                    {/* "for you." */}
                    <div
                        style={{
                            fontFamily: FONTS.family,
                            fontSize: 54,
                            fontWeight: 700,
                            color: COLORS.white,
                            opacity: forYouOpacity,
                            transform: `scale(${forYouScale})`,
                            marginTop: 15,
                        }}
                    >
                        for you.
                    </div>
                </div>
            </Centered>
        </AbsoluteFill>
    );
};

// UNCOVERS HIDDEN WITH CONTINUOUS ANIMATION
const UncoversHiddenAnimated: React.FC = () => {
    const frame = useCurrentFrame();
    const words = ["uncovers", "hidden"];

    // Background glow pulse
    const glowOpacity = 0.2 + Math.sin(frame * 0.06) * 0.1;
    const glowScale = 1 + Math.sin(frame * 0.04) * 0.1;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.purple }}>
            {/* Floating particles */}
            <FloatingParticles count={5} color={COLORS.white} size={6} />

            {/* Pulsing central glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) scale(${glowScale})`,
                    width: 500,
                    height: 300,
                    background: `radial-gradient(ellipse, ${COLORS.white}${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(50px)",
                }}
            />

            <Centered>
                <div style={{ display: "flex", alignItems: "center" }}>
                    {words.map((word, i) => {
                        const wordStart = 10 + i * 20;
                        const entryComplete = wordStart + 4;

                        // Entry opacity
                        const opacity = interpolate(frame, [wordStart, wordStart + 4], [0.6, 1], {
                            extrapolateLeft: "clamp",
                            extrapolateRight: "clamp",
                        });

                        // Continuous breathing after entry
                        const breathingScale = frame > entryComplete
                            ? 1 + Math.sin((frame - entryComplete) * 0.08 + i * 0.5) * 0.015
                            : 1;

                        // Subtle float
                        const floatY = frame > entryComplete
                            ? Math.sin((frame - entryComplete) * 0.1 + i * 1.2) * 2
                            : 0;

                        const isVisible = frame >= wordStart;

                        return (
                            <span
                                key={i}
                                style={{
                                    fontFamily: FONTS.family,
                                    fontSize: 70,
                                    fontWeight: 700,
                                    color: COLORS.white,
                                    opacity: isVisible ? opacity : 0,
                                    transform: `scale(${breathingScale}) translateY(${floatY}px)`,
                                    display: "inline-block",
                                    marginRight: i < words.length - 1 ? "0.35em" : 0,
                                }}
                            >
                                {word}
                            </span>
                        );
                    })}
                </div>
            </Centered>
        </AbsoluteFill>
    );
};

// WITH YOUR - ANIMATED
const WithYourAnimated: React.FC = () => {
    const frame = useCurrentFrame();
    const words = ["With", "your"];

    // Background glow pulse
    const glowOpacity = 0.15 + Math.sin(frame * 0.07) * 0.08;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
            {/* Floating particles */}
            <FloatingParticles count={4} color={COLORS.purple} size={5} />

            {/* Pulsing glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 400,
                    height: 250,
                    background: `radial-gradient(ellipse, ${COLORS.purple}${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(40px)",
                }}
            />

            <Centered>
                <div style={{ display: "flex", alignItems: "center" }}>
                    {words.map((word, i) => {
                        const wordStart = 10 + i * 20;
                        const entryComplete = wordStart + 4;

                        const opacity = interpolate(frame, [wordStart, wordStart + 4], [0.6, 1], {
                            extrapolateLeft: "clamp",
                            extrapolateRight: "clamp",
                        });

                        const breathingScale = frame > entryComplete
                            ? 1 + Math.sin((frame - entryComplete) * 0.08 + i * 0.7) * 0.018
                            : 1;

                        const floatY = frame > entryComplete
                            ? Math.sin((frame - entryComplete) * 0.09 + i * 1.5) * 3
                            : 0;

                        const isVisible = frame >= wordStart;

                        return (
                            <span
                                key={i}
                                style={{
                                    fontFamily: FONTS.family,
                                    fontSize: 80,
                                    fontWeight: 700,
                                    color: COLORS.white,
                                    opacity: isVisible ? opacity : 0,
                                    transform: `scale(${breathingScale}) translateY(${floatY}px)`,
                                    display: "inline-block",
                                    marginRight: i < words.length - 1 ? "0.35em" : 0,
                                }}
                            >
                                {word}
                            </span>
                        );
                    })}
                </div>
            </Centered>
        </AbsoluteFill>
    );
};

// SECTION 8: MORE FEATURES (1680-2130 frames)
const Section8_MoreFeatures: React.FC = () => {
    return (
        <>
            {/* "uncovers hidden" with continuous animation */}
            <Sequence from={0} durationInFrames={150}>
                <UncoversHiddenAnimated />
            </Sequence>

            {/* "EXPLORE NOW!" with animated image gallery + continuous float */}
            <Sequence from={150} durationInFrames={150}>
                <ExploreNowWithContinuousAnimation />
            </Sequence>

            {/* "With your" with continuous animation */}
            <Sequence from={300} durationInFrames={150}>
                <WithYourAnimated />
            </Sequence>
        </>
    );
};

// RANKING SUCCESS ANIMATION - TEXT-DRIVEN
// Replaces fake blog list with animated ranking achievements
const BlogListAnimated: React.FC = () => {
    const frame = useCurrentFrame();

    // Rankings to animate
    const rankings = [
        { rank: "#1", delay: 0 },
        { rank: "#3", delay: 25 },
        { rank: "#5", delay: 50 },
    ];

    // Container entry
    const containerScale = interpolate(frame, [0, 20], [0.9, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.2)),
    });

    // "Your articles" text (appears after rankings)
    const articlesOpacity = interpolate(frame, [80, 90], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const articlesY = interpolate(frame, [80, 95], [20, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
    });

    // "Top positions." text
    const topOpacity = interpolate(frame, [100, 110], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });
    const topScale = interpolate(frame, [100, 115], [0.8, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.5)),
    });

    // Background glow
    const glowOpacity = 0.15 + Math.sin(frame * 0.05) * 0.08;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.white }}>
            {/* Purple glow behind rankings */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "40%",
                    transform: "translate(-50%, -50%)",
                    width: 600,
                    height: 300,
                    background: `radial-gradient(ellipse, ${COLORS.purple}${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(50px)",
                }}
            />

            {/* Floating particles */}
            <FloatingParticles count={5} color={COLORS.purple} size={6} />

            <Centered>
                <div style={{ textAlign: "center", transform: `scale(${containerScale})` }}>
                    {/* Animated ranking numbers */}
                    <div style={{ display: "flex", gap: 40, justifyContent: "center", marginBottom: 30 }}>
                        {rankings.map((item, i) => {
                            const rankStart = item.delay;
                            const rankEnd = rankStart + 20;

                            // Pop-in animation
                            const rankScale = interpolate(frame, [rankStart, rankStart + 8, rankEnd], [0.3, 1.2, 1], {
                                extrapolateLeft: "clamp",
                                extrapolateRight: "clamp",
                            });
                            const rankOpacity = interpolate(frame, [rankStart, rankStart + 8], [0, 1], {
                                extrapolateLeft: "clamp",
                                extrapolateRight: "clamp",
                            });

                            // Continuous pulse after entry
                            const rankPulse = frame > rankEnd
                                ? 1 + Math.sin((frame - rankEnd) * 0.1 + i * 1.5) * 0.05
                                : 1;

                            // Glow intensity
                            const rankGlow = frame > rankEnd
                                ? 0.3 + Math.sin((frame - rankEnd) * 0.08 + i) * 0.15
                                : 0;

                            return (
                                <div
                                    key={i}
                                    style={{
                                        fontFamily: FONTS.family,
                                        fontSize: 100,
                                        fontWeight: 900,
                                        color: COLORS.purple,
                                        transform: `scale(${rankScale * rankPulse})`,
                                        opacity: rankOpacity,
                                        textShadow: `0 0 ${30 + Math.sin(frame * 0.08) * 15}px rgba(155, 93, 229, ${rankGlow})`,
                                    }}
                                >
                                    {item.rank}
                                </div>
                            );
                        })}
                    </div>

                    {/* "Your articles" */}
                    <div
                        style={{
                            fontFamily: FONTS.family,
                            fontSize: 36,
                            fontWeight: 500,
                            color: COLORS.gray,
                            opacity: articlesOpacity,
                            transform: `translateY(${articlesY}px)`,
                        }}
                    >
                        Your articles
                    </div>

                    {/* "Top positions." */}
                    <div
                        style={{
                            fontFamily: FONTS.family,
                            fontSize: 42,
                            fontWeight: 700,
                            color: COLORS.black,
                            opacity: topOpacity,
                            transform: `scale(${topScale})`,
                            marginTop: 15,
                        }}
                    >
                        Top positions.
                    </div>
                </div>
            </Centered>
        </AbsoluteFill>
    );
};

// PUBLISHED WITH SCALE + GLOW ANIMATION
const PublishedAnimated: React.FC = () => {
    const frame = useCurrentFrame();

    // Entry scale animation
    const entryScale = interpolate(frame, [0, 20], [0.7, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.8)),
    });

    // Continuous breathing after entry
    const breathingScale = frame > 20 ? 1 + Math.sin((frame - 20) * 0.08) * 0.025 : 1;

    // Continuous subtle rotation
    const rotation = frame > 20 ? Math.sin((frame - 20) * 0.04) * 1 : 0;

    // Background glow pulse
    const glowOpacity = 0.2 + Math.sin(frame * 0.08) * 0.1;
    const glowScale = 1 + Math.sin(frame * 0.05) * 0.15;

    // Entry opacity
    const opacity = interpolate(frame, [0, 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.purple }}>
            {/* Floating particles */}
            <FloatingParticles count={6} color={COLORS.white} size={8} />

            {/* Pulsing central glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) scale(${glowScale})`,
                    width: 700,
                    height: 300,
                    background: `radial-gradient(ellipse, ${COLORS.white}${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(60px)",
                }}
            />

            <Centered>
                <div
                    style={{
                        fontFamily: FONTS.family,
                        fontSize: 120,
                        fontWeight: 900,
                        color: COLORS.white,
                        textTransform: "uppercase",
                        transform: `scale(${entryScale * breathingScale}) rotate(${rotation}deg)`,
                        opacity,
                        textShadow: `0 0 ${40 + Math.sin(frame * 0.1) * 20}px rgba(255,255,255,${glowOpacity})`,
                    }}
                >
                    PUBLISHED
                </div>
            </Centered>
        </AbsoluteFill>
    );
};

// YEP! WITH BURST EFFECT + CONTINUOUS ANIMATION
const YepAnimated: React.FC = () => {
    const frame = useCurrentFrame();

    // Entry scale (bouncy pop)
    const entryScale = interpolate(frame, [0, 8, 20], [0.3, 1.2, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Continuous breathing
    const breathingScale = frame > 20 ? 1 + Math.sin((frame - 20) * 0.1) * 0.03 : 1;

    // Entry opacity
    const opacity = interpolate(frame, [0, 8], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Background radial gradient pulse
    const gradientSize = 30 + Math.sin(frame * 0.06) * 10;

    // Subtle rotation wobble
    const rotation = frame > 20 ? Math.sin((frame - 20) * 0.12) * 2 : 0;

    // Burst rays
    const rayOpacity = 0.1 + Math.sin(frame * 0.08) * 0.05;
    const rayRotation = frame * 0.3;

    return (
        <AbsoluteFill
            style={{
                background: `radial-gradient(circle at center, ${COLORS.white} 0%, ${COLORS.purple}${Math.round(gradientSize).toString(16).padStart(2, '0')} 100%)`,
            }}
        >
            {/* Animated burst rays */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) rotate(${rayRotation}deg)`,
                    width: 800,
                    height: 800,
                }}
            >
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                    <div
                        key={angle}
                        style={{
                            position: "absolute",
                            left: "50%",
                            top: "50%",
                            width: 4,
                            height: 300,
                            background: `linear-gradient(to top, ${COLORS.purple}${Math.round(rayOpacity * 255).toString(16).padStart(2, '0')}, transparent)`,
                            transformOrigin: "center bottom",
                            transform: `translateX(-50%) rotate(${angle}deg)`,
                        }}
                    />
                ))}
            </div>

            <Centered>
                <div
                    style={{
                        fontFamily: FONTS.family,
                        fontSize: 120,
                        fontWeight: 900,
                        color: COLORS.purple,
                        transform: `scale(${entryScale * breathingScale}) rotate(${rotation}deg)`,
                        opacity,
                        textShadow: `0 0 30px rgba(155, 93, 229, ${0.3 + Math.sin(frame * 0.1) * 0.2})`,
                    }}
                >
                    YEP!
                </div>
            </Centered>
        </AbsoluteFill>
    );
};

// SECTION 9: RESULTS (2130-2580 frames)
const Section9_Results: React.FC = () => {
    return (
        <>
            {/* Blog list with staggered entry + continuous animation */}
            <Sequence from={0} durationInFrames={150}>
                <BlogListAnimated />
            </Sequence>

            {/* "PUBLISHED" with scale + glow animation */}
            <Sequence from={150} durationInFrames={150}>
                <PublishedAnimated />
            </Sequence>

            {/* "YEP!" with burst effect + continuous animation */}
            <Sequence from={300} durationInFrames={150}>
                <YepAnimated />
            </Sequence>
        </>
    );
};

// START RANKING TODAY WITH ANIMATED ARROW + BREATHING
const StartRankingAnimated: React.FC = () => {
    const frame = useCurrentFrame();

    // Text entry animation
    const textScale = interpolate(frame, [0, 20], [0.85, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.3)),
    });

    const textOpacity = interpolate(frame, [0, 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Continuous breathing
    const breathingScale = frame > 20 ? 1 + Math.sin((frame - 20) * 0.07) * 0.015 : 1;

    // Arrow drawing animation
    const arrowDrawProgress = interpolate(frame, [5, 35], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Arrow wobble after draw
    const arrowWobble = frame > 35 ? Math.sin((frame - 35) * 0.12) * 3 : 0;

    // Background glow
    const glowOpacity = 0.15 + Math.sin(frame * 0.06) * 0.08;

    const arrowPathLength = 300;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
            {/* Floating particles */}
            <FloatingParticles count={4} color={COLORS.purple} size={5} />

            {/* Background glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 600,
                    height: 300,
                    background: `radial-gradient(ellipse, ${COLORS.purple}${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(50px)",
                }}
            />

            {/* Animated arrow from top-right */}
            <svg width="1280" height="720" style={{ position: "absolute" }}>
                <path
                    d={`M 950 80 Q 900 150, 850 ${220 + arrowWobble} L 870 ${180 + arrowWobble} M 850 ${220 + arrowWobble} L 810 ${200 + arrowWobble}`}
                    stroke={COLORS.purple}
                    strokeWidth={12}
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={arrowPathLength}
                    strokeDashoffset={arrowPathLength * (1 - arrowDrawProgress)}
                />
            </svg>

            <Centered>
                <div
                    style={{
                        fontFamily: FONTS.family,
                        fontSize: 70,
                        fontWeight: 700,
                        color: COLORS.white,
                        transform: `scale(${textScale * breathingScale})`,
                        opacity: textOpacity,
                    }}
                >
                    Start ranking today.
                </div>
            </Centered>
        </AbsoluteFill>
    );
};

// FREE TRIAL WITH PULSING HIGHLIGHT
const FreeTrialAnimated: React.FC = () => {
    const frame = useCurrentFrame();

    // Entry scale
    const entryScale = interpolate(frame, [0, 18], [0.8, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.back(1.4)),
    });

    const opacity = interpolate(frame, [0, 10], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    // Continuous breathing
    const breathingScale = frame > 18 ? 1 + Math.sin((frame - 18) * 0.08) * 0.018 : 1;

    // FREE word pulse
    const freePulse = frame > 18 ? 1 + Math.sin((frame - 18) * 0.15) * 0.08 : 1;
    const freeGlow = 0.3 + Math.sin(frame * 0.12) * 0.2;

    // Background glow
    const bgGlow = 0.12 + Math.sin(frame * 0.06) * 0.06;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
            {/* Floating particles */}
            <FloatingParticles count={3} color={COLORS.purple} size={4} />

            {/* Background glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 500,
                    height: 200,
                    background: `radial-gradient(ellipse, ${COLORS.purple}${Math.round(bgGlow * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(40px)",
                }}
            />

            <Centered>
                <div
                    style={{
                        fontFamily: FONTS.family,
                        fontSize: 60,
                        fontWeight: 700,
                        transform: `scale(${entryScale * breathingScale})`,
                        opacity,
                    }}
                >
                    <span style={{ color: COLORS.white }}>Start your </span>
                    <span
                        style={{
                            color: COLORS.purple,
                            transform: `scale(${freePulse})`,
                            display: "inline-block",
                            textShadow: `0 0 ${20 + freeGlow * 30}px rgba(155, 93, 229, ${freeGlow})`,
                        }}
                    >
                        FREE
                    </span>
                    <span style={{ color: COLORS.white }}> trial now.</span>
                </div>
            </Centered>
        </AbsoluteFill>
    );
};

// OUTRANK.SO WITH FADE + BREATHING
const OutrankSoAnimated: React.FC = () => {
    const frame = useCurrentFrame();

    // Entry animation
    const entryOpacity = interpolate(frame, [0, 15], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
    });

    const entryScale = interpolate(frame, [0, 15], [0.9, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.quad),
    });

    // Continuous subtle breathing
    const breathingScale = frame > 15 ? 1 + Math.sin((frame - 15) * 0.06) * 0.012 : 1;

    // Subtle Y float
    const floatY = frame > 15 ? Math.sin((frame - 15) * 0.08) * 2 : 0;

    // Background glow pulse
    const glowOpacity = 0.1 + Math.sin(frame * 0.05) * 0.05;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
            {/* Subtle background glow */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 400,
                    height: 150,
                    background: `radial-gradient(ellipse, ${COLORS.purple}${Math.round(glowOpacity * 255).toString(16).padStart(2, '0')} 0%, transparent 70%)`,
                    filter: "blur(30px)",
                }}
            />

            <Centered>
                <div
                    style={{
                        fontFamily: FONTS.family,
                        fontSize: 80,
                        fontWeight: 400,
                        color: COLORS.white,
                        transform: `scale(${entryScale * breathingScale}) translateY(${floatY}px)`,
                        opacity: entryOpacity,
                    }}
                >
                    Outrank.so
                </div>
            </Centered>
        </AbsoluteFill>
    );
};

// SECTION 10: CTA (2580-2957 frames)
const Section10_CTA: React.FC = () => {
    return (
        <>
            {/* "Start ranking today." with animated arrow + breathing */}
            <Sequence from={0} durationInFrames={100}>
                <StartRankingAnimated />
            </Sequence>

            {/* Counter with progress arc (already has animation) */}
            <Sequence from={100} durationInFrames={150}>
                <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
                    <FloatingParticles count={3} color={COLORS.purple} size={4} />
                    <Centered>
                        <CounterWithArc target={997952} startFrame={0} duration={120} />
                    </Centered>
                </AbsoluteFill>
            </Sequence>

            {/* "Start your FREE trial now." with pulsing highlight */}
            <Sequence from={250} durationInFrames={80}>
                <FreeTrialAnimated />
            </Sequence>

            {/* "Outrank.so" with fade + breathing */}
            <Sequence from={330} durationInFrames={47}>
                <OutrankSoAnimated />
            </Sequence>
        </>
    );
};

// ===========================================
// MAIN VIDEO COMPONENT
// ===========================================
export const OutrankStyleVideo: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.black }}>
            {/* SECTION 1: HOOK (0-150 frames, 0-5s) */}
            <Sequence from={0} durationInFrames={150}>
                <Section1_Hook />
            </Sequence>

            {/* SECTION 3: VALUE PROPOSITION (150-360 frames, 5-12s) */}
            <Sequence from={150} durationInFrames={210}>
                <Section3_ValueProp />
            </Sequence>

            {/* SECTION 4: PRODUCT REVEAL (360-480 frames, 12-16s) */}
            <Sequence from={360} durationInFrames={120}>
                <Section4_ProductReveal />
            </Sequence>

            {/* SECTION 5-6: FEATURES (480-1200 frames, 16-40s) */}
            <Sequence from={480} durationInFrames={720}>
                <Section5_6_Features />
            </Sequence>

            {/* SECTION 7: WORKFLOW (1200-1680 frames, 40-56s) */}
            <Sequence from={1200} durationInFrames={480}>
                <Section7_Workflow />
            </Sequence>

            {/* SECTION 8: MORE FEATURES (1680-2130 frames, 56-71s) */}
            <Sequence from={1680} durationInFrames={450}>
                <Section8_MoreFeatures />
            </Sequence>

            {/* SECTION 9: RESULTS (2130-2580 frames, 71-86s) */}
            <Sequence from={2130} durationInFrames={450}>
                <Section9_Results />
            </Sequence>

            {/* SECTION 10: CTA (2580-2957 frames, 86-98.57s) */}
            <Sequence from={2580} durationInFrames={377}>
                <Section10_CTA />
            </Sequence>
        </AbsoluteFill>
    );
};

/// Export duration: 98.57 seconds at 30fps = 2957 frames
export const OUTRANK_STYLE_DURATION = 2957;

export default OutrankStyleVideo;
