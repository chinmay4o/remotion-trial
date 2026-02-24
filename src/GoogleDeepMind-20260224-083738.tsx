import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, Img, staticFile, Easing } from "remotion";

// Typography: DM Sans - Google DeepMind's custom font family
// Created by Colophon Foundry specifically for DeepMind
// Loaded via @remotion/google-fonts/DMSans in Root.tsx

const BRAND = {
    name: "Google DeepMind",
    primary: "rgb(24, 25, 29)",
    accent: "#4285f4",
    url: "https://deepmind.google/models/veo/",
    // DM Sans - DeepMind's official font (geometric sans-serif like Google Sans)
    fontHeading: "'DM Sans', sans-serif",
    fontBody: "'DM Sans', sans-serif",
    logo: "/screenshots/deepmind-logo.svg",
    heroScreenshot: "/screenshots/deepmind-hero.png"
};

// ============================================================================
// SVG ANIMATION SYSTEM - Contextual visuals that tell the story
// ============================================================================

// === FRAME 1: CREATIVE SPARK - Light rays bursting outward ===
const SparkBurstSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const rayCount = 12;
    const burstProgress = interpolate(frame, [0, 40], [0, 1], { extrapolateRight: 'clamp' });
    const pulseScale = 1 + Math.sin(frame * 0.1) * 0.05;

    return (
        <svg width="600" height="600" viewBox="0 0 600 600" style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
            {/* Central glow */}
            <defs>
                <radialGradient id="sparkGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#4285f4" stopOpacity={0.8 * burstProgress} />
                    <stop offset="50%" stopColor="#4285f4" stopOpacity={0.3 * burstProgress} />
                    <stop offset="100%" stopColor="#4285f4" stopOpacity="0" />
                </radialGradient>
                <filter id="glow">
                    <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
                    <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>

            {/* Pulsing core */}
            <circle
                cx="300" cy="300"
                r={80 * burstProgress * pulseScale}
                fill="url(#sparkGlow)"
            />

            {/* Radiating rays */}
            {Array.from({ length: rayCount }, (_, i) => {
                const angle = (i / rayCount) * Math.PI * 2 - Math.PI / 2;
                const delay = i * 2;
                const rayProgress = interpolate(frame, [delay, delay + 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const rayLength = 150 * rayProgress;
                const x1 = 300 + Math.cos(angle) * 60;
                const y1 = 300 + Math.sin(angle) * 60;
                const x2 = 300 + Math.cos(angle) * (60 + rayLength);
                const y2 = 300 + Math.sin(angle) * (60 + rayLength);

                return (
                    <line
                        key={i}
                        x1={x1} y1={y1}
                        x2={x2} y2={y2}
                        stroke="#4285f4"
                        strokeWidth={3 - i * 0.15}
                        strokeLinecap="round"
                        opacity={rayProgress * 0.8}
                        filter="url(#glow)"
                    />
                );
            })}

            {/* Orbiting sparks */}
            {Array.from({ length: 6 }, (_, i) => {
                const orbitAngle = (frame * 0.03) + (i * Math.PI / 3);
                const orbitRadius = 120 + i * 20;
                const sparkX = 300 + Math.cos(orbitAngle) * orbitRadius * burstProgress;
                const sparkY = 300 + Math.sin(orbitAngle) * orbitRadius * burstProgress;

                return (
                    <circle
                        key={`spark-${i}`}
                        cx={sparkX} cy={sparkY}
                        r={4}
                        fill="#ffffff"
                        opacity={burstProgress * 0.9}
                        filter="url(#glow)"
                    />
                );
            })}
        </svg>
    );
};

// === FRAME 2: TANGLED COMPLEXITY - Messy cables/lines showing chaos ===
const TangledComplexitySVG: React.FC<{ frame: number }> = ({ frame }) => {
    const chaos = Math.sin(frame * 0.08) * 20;
    const entryProgress = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });

    // Problem icons that scatter
    const icons = [
        { symbol: '$', x: 300, y: 200, color: '#ff6b6b' },
        { symbol: '⏱', x: 500, y: 250, color: '#feca57' },
        { symbol: '⚙', x: 700, y: 200, color: '#ff9f43' },
    ];

    return (
        <svg width="1000" height="400" viewBox="0 0 1000 400" style={{ position: 'absolute', left: '50%', top: '35%', transform: 'translate(-50%, -50%)' }}>
            <defs>
                <filter id="chaos-glow">
                    <feGaussianBlur stdDeviation="3" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>

            {/* Tangled lines */}
            {Array.from({ length: 8 }, (_, i) => {
                const baseY = 150 + i * 25;
                const wobble1 = Math.sin(frame * 0.1 + i) * 30;
                const wobble2 = Math.cos(frame * 0.12 + i * 0.5) * 25;
                const wobble3 = Math.sin(frame * 0.08 + i * 0.3) * 35;

                const pathD = `M 100 ${baseY + wobble1}
                               Q 300 ${baseY + wobble2 + chaos} 500 ${baseY + wobble3}
                               Q 700 ${baseY - wobble1 - chaos} 900 ${baseY + wobble2}`;

                return (
                    <path
                        key={i}
                        d={pathD}
                        fill="none"
                        stroke={i % 2 === 0 ? '#ff6b6b' : '#feca57'}
                        strokeWidth={2}
                        opacity={entryProgress * (0.4 + Math.sin(frame * 0.05 + i) * 0.2)}
                        strokeDasharray="10 5"
                        strokeDashoffset={frame * 2}
                    />
                );
            })}

            {/* Problem icons */}
            {icons.map((icon, i) => {
                const delay = i * 8;
                const iconProgress = interpolate(frame, [delay, delay + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const shake = Math.sin(frame * 0.2 + i) * 5;

                return (
                    <g key={i} transform={`translate(${icon.x + shake}, ${icon.y})`}>
                        <circle r={35} fill={icon.color} opacity={iconProgress * 0.2} />
                        <circle r={28} fill="none" stroke={icon.color} strokeWidth={2} opacity={iconProgress * 0.8} />
                        <text
                            textAnchor="middle"
                            dominantBaseline="central"
                            fontSize="28"
                            fill={icon.color}
                            opacity={iconProgress}
                            fontFamily="Inter, sans-serif"
                        >
                            {icon.symbol}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
};

// === FRAME 3: CONVERGING SOLUTION - Lines untangle into order ===
const ConvergingSolutionSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const convergeProgress = interpolate(frame, [0, 45], [0, 1], { extrapolateRight: 'clamp' });
    const logoReveal = interpolate(frame, [30, 55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    return (
        <svg width="800" height="500" viewBox="0 0 800 500" style={{ position: 'absolute', left: '50%', top: '40%', transform: 'translate(-50%, -50%)' }}>
            <defs>
                <linearGradient id="converge-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ff6b6b" stopOpacity={1 - convergeProgress} />
                    <stop offset="50%" stopColor="#4285f4" />
                    <stop offset="100%" stopColor="#4285f4" />
                </linearGradient>
                <filter id="solution-glow">
                    <feGaussianBlur stdDeviation="6" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>

            {/* Lines converging to center */}
            {Array.from({ length: 12 }, (_, i) => {
                const startAngle = (i / 12) * Math.PI * 2;
                const startRadius = 300;
                const endRadius = interpolate(convergeProgress, [0, 1], [startRadius, 80]);

                const startX = 400 + Math.cos(startAngle) * startRadius;
                const startY = 250 + Math.sin(startAngle) * startRadius * 0.6;
                const endX = 400 + Math.cos(startAngle) * endRadius;
                const endY = 250 + Math.sin(startAngle) * endRadius * 0.6;

                // Line morphs from chaotic to straight
                const midX = interpolate(convergeProgress, [0, 1], [
                    startX + Math.sin(i * 2) * 50,
                    (startX + endX) / 2
                ]);
                const midY = interpolate(convergeProgress, [0, 1], [
                    startY + Math.cos(i * 3) * 40,
                    (startY + endY) / 2
                ]);

                return (
                    <path
                        key={i}
                        d={`M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`}
                        fill="none"
                        stroke="#4285f4"
                        strokeWidth={2}
                        opacity={0.6 + convergeProgress * 0.4}
                        filter="url(#solution-glow)"
                    />
                );
            })}

            {/* Central logo placeholder - circle that forms */}
            <circle
                cx="400" cy="250"
                r={60 * logoReveal}
                fill="none"
                stroke="#4285f4"
                strokeWidth={3}
                opacity={logoReveal}
                filter="url(#solution-glow)"
            />
            <circle
                cx="400" cy="250"
                r={40 * logoReveal}
                fill="#4285f4"
                opacity={logoReveal * 0.3}
            />

            {/* "Veo" text that fades in */}
            <text
                x="400" y="260"
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="36"
                fontWeight="bold"
                fill="#ffffff"
                opacity={logoReveal}
                fontFamily="Inter, sans-serif"
            >
                Veo
            </text>
        </svg>
    );
};

// === FRAME 4: TEXT-TO-VIDEO PIPELINE - The KEY visualization ===
const TextToVideoPipelineSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const pipelineProgress = interpolate(frame, [0, 100], [0, 1], { extrapolateRight: 'clamp' });

    // Stage timings
    const textBoxAppear = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' });
    const typingProgress = interpolate(frame, [15, 50], [0, 1], { extrapolateRight: 'clamp' });
    const flowStart = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });
    const videoAppear = interpolate(frame, [60, 90], [0, 1], { extrapolateRight: 'clamp' });
    const videoFill = interpolate(frame, [80, 110], [0, 1], { extrapolateRight: 'clamp' });

    // Typing effect
    const fullText = "A sunset over mountains...";
    const visibleChars = Math.floor(typingProgress * fullText.length);
    const displayText = fullText.substring(0, visibleChars);
    const showCursor = frame % 30 < 15 && typingProgress < 1;

    // Flowing particles
    const particles = Array.from({ length: 20 }, (_, i) => {
        const particleProgress = interpolate(frame, [45 + i * 2, 85 + i * 2], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const x = interpolate(particleProgress, [0, 1], [280, 620]);
        const y = 200 + Math.sin(particleProgress * Math.PI * 2 + i) * 30;
        const opacity = Math.sin(particleProgress * Math.PI);

        return { x, y, opacity, size: 4 + (i % 3) * 2 };
    });

    return (
        <svg width="1200" height="400" viewBox="0 0 1200 400" style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
            <defs>
                <linearGradient id="flow-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#4285f4" />
                    <stop offset="50%" stopColor="#34a853" />
                    <stop offset="100%" stopColor="#ea4335" />
                </linearGradient>
                <linearGradient id="video-fill" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#ff6b6b" />
                    <stop offset="50%" stopColor="#feca57" />
                    <stop offset="100%" stopColor="#48dbfb" />
                </linearGradient>
                <filter id="pipeline-glow">
                    <feGaussianBlur stdDeviation="4" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
                <clipPath id="video-clip">
                    <rect x="720" y={200 + (1 - videoFill) * 160} width="260" height={160 * videoFill} rx="8" />
                </clipPath>
            </defs>

            {/* === LEFT: Text Input Box === */}
            <g opacity={textBoxAppear} transform={`scale(${0.9 + textBoxAppear * 0.1})`} style={{ transformOrigin: '150px 200px' }}>
                {/* Box background */}
                <rect x="80" y="140" width="280" height="120" rx="12"
                      fill="#1a1a2e" stroke="#4285f4" strokeWidth="2" />

                {/* Input label */}
                <text x="100" y="125" fontSize="14" fill="#888" fontFamily="Inter, sans-serif">
                    Text Prompt
                </text>

                {/* Typing text */}
                <text x="100" y="200" fontSize="18" fill="#ffffff" fontFamily="Inter, sans-serif">
                    {displayText}{showCursor ? '|' : ''}
                </text>

                {/* Decorative lines */}
                <line x1="100" y1="230" x2="340" y2="230" stroke="#333" strokeWidth="1" />
            </g>

            {/* === MIDDLE: Flow/Processing Animation === */}
            <g opacity={flowStart}>
                {/* Central processing icon */}
                <circle cx="500" cy="200" r={30 * flowStart} fill="none" stroke="#4285f4" strokeWidth="2"
                        strokeDasharray="8 4" strokeDashoffset={-frame * 2} filter="url(#pipeline-glow)" />
                <circle cx="500" cy="200" r={15 * flowStart} fill="#4285f4" opacity="0.5" />

                {/* AI/Magic sparkles */}
                {[0, 1, 2, 3].map(i => {
                    const sparkAngle = (frame * 0.05) + (i * Math.PI / 2);
                    const sparkRadius = 45 + Math.sin(frame * 0.1 + i) * 5;
                    return (
                        <circle
                            key={i}
                            cx={500 + Math.cos(sparkAngle) * sparkRadius}
                            cy={200 + Math.sin(sparkAngle) * sparkRadius}
                            r="3"
                            fill="#ffffff"
                            opacity={flowStart * 0.8}
                        />
                    );
                })}

                {/* Flow arrows/lines */}
                <path d={`M 360 200 Q 430 ${200 + Math.sin(frame * 0.1) * 20} 470 200`}
                      fill="none" stroke="url(#flow-gradient)" strokeWidth="3"
                      strokeDasharray="10 5" strokeDashoffset={-frame * 3}
                      opacity={flowStart} filter="url(#pipeline-glow)" />

                <path d={`M 530 200 Q 600 ${200 - Math.sin(frame * 0.1) * 20} 700 200`}
                      fill="none" stroke="url(#flow-gradient)" strokeWidth="3"
                      strokeDasharray="10 5" strokeDashoffset={-frame * 3}
                      opacity={flowStart} filter="url(#pipeline-glow)" />
            </g>

            {/* Flowing particles */}
            {particles.map((p, i) => (
                <circle
                    key={i}
                    cx={p.x} cy={p.y}
                    r={p.size}
                    fill={i % 3 === 0 ? '#4285f4' : i % 3 === 1 ? '#34a853' : '#feca57'}
                    opacity={p.opacity * flowStart}
                    filter="url(#pipeline-glow)"
                />
            ))}

            {/* === RIGHT: Video Output === */}
            <g opacity={videoAppear} transform={`scale(${0.9 + videoAppear * 0.1})`} style={{ transformOrigin: '850px 200px' }}>
                {/* Video frame border */}
                <rect x="720" y="120" width="260" height="160" rx="12"
                      fill="#1a1a2e" stroke="#34a853" strokeWidth="2" />

                {/* Video fill (gradient representing the sunset) */}
                <rect x="724" y="124" width="252" height="152" rx="8"
                      fill="url(#video-fill)" opacity={videoFill * 0.9}
                      clipPath="url(#video-clip)" />

                {/* Play button overlay */}
                <circle cx="850" cy="200" r={25 * (1 - videoFill * 0.5)} fill="rgba(0,0,0,0.5)" opacity={1 - videoFill} />
                <polygon
                    points="840,188 840,212 862,200"
                    fill="#ffffff"
                    opacity={(1 - videoFill) * 0.9}
                />

                {/* Output label */}
                <text x="720" y="300" fontSize="14" fill="#888" fontFamily="Inter, sans-serif">
                    Generated Video
                </text>

                {/* Quality badge */}
                <g opacity={videoFill}>
                    <rect x="900" y="130" width="70" height="24" rx="4" fill="#34a853" />
                    <text x="935" y="146" textAnchor="middle" fontSize="12" fill="#ffffff" fontWeight="bold" fontFamily="Inter, sans-serif">
                        4K HDR
                    </text>
                </g>
            </g>

            {/* Arrow indicators */}
            <polygon points="365,195 380,200 365,205" fill="#4285f4" opacity={flowStart * 0.8} />
            <polygon points="700,195 715,200 700,205" fill="#34a853" opacity={videoAppear * 0.8} />
        </svg>
    );
};

// === FRAME 5: PLATFORM INTERFACE SVG OVERLAY ===
const PlatformOverlaySVG: React.FC<{ frame: number }> = ({ frame }) => {
    const highlightProgress = interpolate(frame, [30, 60], [0, 1], { extrapolateRight: 'clamp' });

    return (
        <svg width="1000" height="600" viewBox="0 0 1000 600" style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', pointerEvents: 'none' }}>
            <defs>
                <filter id="ui-glow">
                    <feGaussianBlur stdDeviation="3"/>
                </filter>
            </defs>

            {/* Highlight boxes that appear on the UI */}
            <rect x="50" y="100" width="200" height="40" rx="8"
                  fill="none" stroke="#4285f4" strokeWidth="2"
                  opacity={highlightProgress} filter="url(#ui-glow)" />

            <rect x="750" y="450" width="180" height="50" rx="8"
                  fill="none" stroke="#34a853" strokeWidth="2"
                  opacity={highlightProgress} filter="url(#ui-glow)"
                  strokeDasharray="8 4" strokeDashoffset={-frame} />
        </svg>
    );
};

// === FRAME 6: AUDIO WAVES SVG ===
const AudioWavesSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const waveProgress = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });

    return (
        <svg width="1400" height="400" viewBox="0 0 1400 400" style={{ position: 'absolute', left: '50%', top: '52%', transform: 'translate(-50%, -50%)' }}>
            <defs>
                <linearGradient id="audio-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#4285f4" />
                    <stop offset="50%" stopColor="#34a853" />
                    <stop offset="100%" stopColor="#4285f4" />
                </linearGradient>
                <filter id="audio-glow">
                    <feGaussianBlur stdDeviation="4" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>

            {/* Audio waveform bars - larger and more prominent */}
            {Array.from({ length: 60 }, (_, i) => {
                const delay = i * 1.2;
                const barProgress = interpolate(frame, [delay, delay + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const baseHeight = 40 + (i % 3) * 20;
                const height = baseHeight + Math.sin(frame * 0.12 + i * 0.4) * 100 * barProgress;
                const x = 100 + i * 20;

                return (
                    <rect
                        key={i}
                        x={x} y={200 - height / 2}
                        width="12" height={height}
                        rx="6"
                        fill="url(#audio-grad)"
                        opacity={barProgress * 0.85}
                        filter="url(#audio-glow)"
                    />
                );
            })}

            {/* Sound wave circles emanating from center */}
            {[1, 2, 3].map(i => {
                const waveDelay = i * 20;
                const waveAnim = interpolate(frame, [waveDelay, waveDelay + 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const radius = 50 + waveAnim * 150;
                return (
                    <circle
                        key={`wave-${i}`}
                        cx="700" cy="200"
                        r={radius}
                        fill="none"
                        stroke="#4285f4"
                        strokeWidth={3 * (1 - waveAnim)}
                        opacity={(1 - waveAnim) * waveProgress * 0.4}
                    />
                );
            })}

            {/* Center speaker/audio icon */}
            <g transform="translate(700, 200)" opacity={waveProgress}>
                <circle r="35" fill="#1a1a2e" stroke="#4285f4" strokeWidth="2" />
                <circle r="25" fill="#4285f4" opacity="0.3" />
                <circle r="12" fill="#4285f4" opacity="0.6" />
                <circle r="5" fill="#ffffff" />
            </g>
        </svg>
    );
};

// === FRAME 7: PHYSICS SIMULATION SVG ===
const PhysicsSimSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const simProgress = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });

    // Bouncing ball physics - multiple balls for more visual impact
    const ball1Y = 380 - Math.abs(Math.sin(frame * 0.08)) * 200 * simProgress;
    const ball2Y = 380 - Math.abs(Math.sin(frame * 0.08 + 1)) * 180 * simProgress;
    const ball3Y = 380 - Math.abs(Math.sin(frame * 0.08 + 2)) * 160 * simProgress;

    const squash1 = 1 + (380 - ball1Y < 40 ? (40 - (380 - ball1Y)) * 0.015 : 0);
    const squash2 = 1 + (380 - ball2Y < 40 ? (40 - (380 - ball2Y)) * 0.015 : 0);
    const squash3 = 1 + (380 - ball3Y < 40 ? (40 - (380 - ball3Y)) * 0.015 : 0);

    return (
        <svg width="1400" height="500" viewBox="0 0 1400 500" style={{ position: 'absolute', left: '50%', top: '52%', transform: 'translate(-50%, -50%)' }}>
            <defs>
                <linearGradient id="physics-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ea4335" />
                    <stop offset="50%" stopColor="#fbbc04" />
                    <stop offset="100%" stopColor="#34a853" />
                </linearGradient>
                <filter id="ball-glow">
                    <feGaussianBlur stdDeviation="8" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>

            {/* Ground line with gradient */}
            <line x1="100" y1="400" x2="1300" y2="400" stroke="url(#physics-grad)" strokeWidth="4" opacity={simProgress} />

            {/* Ground reflection */}
            <line x1="100" y1="402" x2="1300" y2="402" stroke="#333" strokeWidth="2" opacity={simProgress * 0.5} />

            {/* Ball 1 - Red (left) */}
            <g filter="url(#ball-glow)">
                {/* Motion trail */}
                {Array.from({ length: 6 }, (_, i) => {
                    const trailY = ball1Y + i * 20;
                    const trailOpacity = (6 - i) / 6 * 0.25 * simProgress;
                    return (
                        <ellipse key={`t1-${i}`} cx="350" cy={trailY} rx={45 - i * 5} ry={45 - i * 5} fill="#ea4335" opacity={trailOpacity} />
                    );
                })}
                <ellipse
                    cx="350" cy={ball1Y}
                    rx={50 * squash1} ry={50 / squash1}
                    fill="#ea4335"
                    opacity={simProgress}
                />
                {/* Highlight */}
                <ellipse cx="335" cy={ball1Y - 15} rx="15" ry="10" fill="#ffffff" opacity={simProgress * 0.4} />
            </g>

            {/* Ball 2 - Yellow (center) */}
            <g filter="url(#ball-glow)">
                {Array.from({ length: 6 }, (_, i) => {
                    const trailY = ball2Y + i * 18;
                    const trailOpacity = (6 - i) / 6 * 0.25 * simProgress;
                    return (
                        <ellipse key={`t2-${i}`} cx="700" cy={trailY} rx={40 - i * 4} ry={40 - i * 4} fill="#fbbc04" opacity={trailOpacity} />
                    );
                })}
                <ellipse
                    cx="700" cy={ball2Y}
                    rx={45 * squash2} ry={45 / squash2}
                    fill="#fbbc04"
                    opacity={simProgress}
                />
                <ellipse cx="687" cy={ball2Y - 12} rx="12" ry="8" fill="#ffffff" opacity={simProgress * 0.4} />
            </g>

            {/* Ball 3 - Green (right) */}
            <g filter="url(#ball-glow)">
                {Array.from({ length: 6 }, (_, i) => {
                    const trailY = ball3Y + i * 16;
                    const trailOpacity = (6 - i) / 6 * 0.25 * simProgress;
                    return (
                        <ellipse key={`t3-${i}`} cx="1050" cy={trailY} rx={35 - i * 4} ry={35 - i * 4} fill="#34a853" opacity={trailOpacity} />
                    );
                })}
                <ellipse
                    cx="1050" cy={ball3Y}
                    rx={40 * squash3} ry={40 / squash3}
                    fill="#34a853"
                    opacity={simProgress}
                />
                <ellipse cx="1038" cy={ball3Y - 10} rx="10" ry="7" fill="#ffffff" opacity={simProgress * 0.4} />
            </g>

            {/* Physics equations - larger and more prominent */}
            <text x="150" y="120" fontSize="28" fill="#ea4335" opacity={simProgress * 0.8} fontFamily="monospace" fontWeight="bold">
                F = ma
            </text>
            <text x="600" y="100" fontSize="24" fill="#fbbc04" opacity={simProgress * 0.7} fontFamily="monospace">
                E = ½mv²
            </text>
            <text x="1000" y="130" fontSize="26" fill="#34a853" opacity={simProgress * 0.8} fontFamily="monospace">
                v = gt
            </text>

            {/* Trajectory arc indicators */}
            <path
                d={`M 350 ${ball1Y} Q 525 100 700 ${ball2Y}`}
                fill="none"
                stroke="#666"
                strokeWidth="1"
                strokeDasharray="8 4"
                opacity={simProgress * 0.3}
            />
            <path
                d={`M 700 ${ball2Y} Q 875 80 1050 ${ball3Y}`}
                fill="none"
                stroke="#666"
                strokeWidth="1"
                strokeDasharray="8 4"
                opacity={simProgress * 0.3}
            />
        </svg>
    );
};

// === FRAME 8: CREATOR ICONS SVG ===
const CreatorIconsSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const icons = [
        { icon: '🎬', label: 'Creators', x: 250, color: '#ea4335' },
        { icon: '📊', label: 'Marketers', x: 700, color: '#4285f4' },
        { icon: '📖', label: 'Storytellers', x: 1150, color: '#34a853' },
    ];

    return (
        <svg width="1400" height="450" viewBox="0 0 1400 450" style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
            <defs>
                <filter id="icon-glow">
                    <feGaussianBlur stdDeviation="6" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
                <linearGradient id="connect-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ea4335" />
                    <stop offset="50%" stopColor="#4285f4" />
                    <stop offset="100%" stopColor="#34a853" />
                </linearGradient>
            </defs>

            {/* Background decorative circles */}
            {icons.map((item, i) => {
                const delay = i * 10;
                const ringProgress = interpolate(frame, [delay, delay + 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                return (
                    <g key={`ring-${i}`}>
                        <circle cx={item.x} cy="200" r={120 * ringProgress} fill="none" stroke={item.color} strokeWidth="1" opacity={ringProgress * 0.2} />
                        <circle cx={item.x} cy="200" r={150 * ringProgress} fill="none" stroke={item.color} strokeWidth="1" opacity={ringProgress * 0.1} strokeDasharray="10 5" />
                    </g>
                );
            })}

            {/* Main icons */}
            {icons.map((item, i) => {
                const delay = i * 15;
                const iconProgress = interpolate(frame, [delay, delay + 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const bounce = Math.sin(frame * 0.08 + i) * 8;
                const scale = 0.8 + iconProgress * 0.2 + Math.sin(frame * 0.1 + i) * 0.03;

                return (
                    <g key={i} transform={`translate(${item.x}, ${200 + bounce}) scale(${scale})`} opacity={iconProgress} filter="url(#icon-glow)">
                        {/* Outer glow ring */}
                        <circle r="90" fill={item.color} opacity="0.1" />
                        {/* Main circle */}
                        <circle r="75" fill="#1a1a2e" stroke={item.color} strokeWidth="3" />
                        {/* Inner accent */}
                        <circle r="65" fill="none" stroke={item.color} strokeWidth="1" opacity="0.3" />
                        {/* Icon */}
                        <text textAnchor="middle" dominantBaseline="central" fontSize="56">
                            {item.icon}
                        </text>
                        {/* Label */}
                        <text y="120" textAnchor="middle" fontSize="24" fill={item.color} fontFamily="Inter, sans-serif" fontWeight="600">
                            {item.label}
                        </text>
                    </g>
                );
            })}

            {/* Connecting flow lines with particles */}
            <g opacity={interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' })}>
                {/* Line 1 */}
                <path
                    d="M 340 200 Q 475 150 560 200"
                    fill="none"
                    stroke="url(#connect-grad)"
                    strokeWidth="3"
                    strokeDasharray="15 8"
                    strokeDashoffset={-frame * 2}
                />
                {/* Line 2 */}
                <path
                    d="M 840 200 Q 975 250 1060 200"
                    fill="none"
                    stroke="url(#connect-grad)"
                    strokeWidth="3"
                    strokeDasharray="15 8"
                    strokeDashoffset={-frame * 2}
                />

                {/* Flowing particles on lines */}
                {Array.from({ length: 6 }, (_, i) => {
                    const t = ((frame * 0.02 + i * 0.15) % 1);
                    const x1 = 340 + t * 220;
                    const y1 = 200 - Math.sin(t * Math.PI) * 50;
                    const x2 = 840 + t * 220;
                    const y2 = 200 + Math.sin(t * Math.PI) * 50;

                    return (
                        <g key={`particle-${i}`}>
                            <circle cx={x1} cy={y1} r="5" fill="#4285f4" opacity={0.8} />
                            <circle cx={x2} cy={y2} r="5" fill="#34a853" opacity={0.8} />
                        </g>
                    );
                })}
            </g>

            {/* Arrow indicators */}
            <polygon points="555,195 570,200 555,205" fill="#4285f4" opacity={interpolate(frame, [40, 55], [0, 0.8], { extrapolateRight: 'clamp' })} />
            <polygon points="1055,195 1070,200 1055,205" fill="#34a853" opacity={interpolate(frame, [55, 70], [0, 0.8], { extrapolateRight: 'clamp' })} />
        </svg>
    );
};

// === FRAME 9: CTA ARROW SVG ===
const CTAArrowSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const arrowProgress = interpolate(frame, [0, 40], [0, 1], { extrapolateRight: 'clamp' });
    const pulse = 1 + Math.sin(frame * 0.15) * 0.1;
    const arrowX = interpolate(frame, [40, 60, 80, 100], [0, 10, 0, 10], { extrapolateRight: 'extend' });

    return (
        <svg width="400" height="150" viewBox="0 0 400 150" style={{ position: 'absolute', left: '50%', top: '65%', transform: 'translate(-50%, -50%)' }}>
            <defs>
                <linearGradient id="cta-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#4285f4" />
                    <stop offset="100%" stopColor="#34a853" />
                </linearGradient>
            </defs>

            {/* Animated arrow */}
            <g transform={`translate(${200 + arrowX}, 75) scale(${pulse})`} opacity={arrowProgress}>
                <circle r="40" fill="url(#cta-grad)" />
                <polygon points="-10,-15 15,0 -10,15" fill="#ffffff" transform="translate(5, 0)" />
            </g>

            {/* Ripple effect */}
            {[1, 2, 3].map(i => {
                const rippleProgress = ((frame * 0.03 + i * 0.33) % 1);
                return (
                    <circle
                        key={i}
                        cx="200" cy="75"
                        r={40 + rippleProgress * 60}
                        fill="none"
                        stroke="#4285f4"
                        strokeWidth={2 * (1 - rippleProgress)}
                        opacity={(1 - rippleProgress) * arrowProgress * 0.5}
                    />
                );
            })}
        </svg>
    );
};

// === FRAME 10-11: BRAND LOGO SVG WITH PARTICLES ===
const BrandLogoSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const logoProgress = interpolate(frame, [0, 40], [0, 1], { extrapolateRight: 'clamp' });
    const pulse = 1 + Math.sin(frame * 0.08) * 0.03;

    return (
        <svg width="400" height="400" viewBox="0 0 400 400" style={{ position: 'absolute', left: '50%', top: '40%', transform: 'translate(-50%, -50%)' }}>
            <defs>
                <filter id="logo-glow">
                    <feGaussianBlur stdDeviation="8" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>

            {/* Orbiting particles */}
            {Array.from({ length: 12 }, (_, i) => {
                const angle = (frame * 0.02) + (i / 12) * Math.PI * 2;
                const radius = 150 + Math.sin(i) * 20;
                const x = 200 + Math.cos(angle) * radius;
                const y = 200 + Math.sin(angle) * radius;

                return (
                    <circle
                        key={i}
                        cx={x} cy={y}
                        r={3}
                        fill="#4285f4"
                        opacity={logoProgress * 0.6}
                        filter="url(#logo-glow)"
                    />
                );
            })}

            {/* Central glow */}
            <circle cx="200" cy="200" r={80 * logoProgress * pulse} fill="none" stroke="#4285f4" strokeWidth="1" opacity="0.3" />
            <circle cx="200" cy="200" r={60 * logoProgress * pulse} fill="#4285f4" opacity="0.1" />
        </svg>
    );
};

// ============================================================================
// UNIFIED MOTION GRAPHICS COMPONENT (Frames 1-4)
// ============================================================================
const MotionGraphicsIntro: React.FC = () => {
    const frame = useCurrentFrame();

    // Phase boundaries
    const phase1End = 120;  // Spark
    const phase2End = 210;  // Problem
    const phase3End = 360;  // Solution
    const phase4End = 480;  // Pipeline

    // Determine current phase
    const isPhase1 = frame < phase1End;
    const isPhase2 = frame >= phase1End && frame < phase2End;
    const isPhase3 = frame >= phase2End && frame < phase3End;
    const isPhase4 = frame >= phase3End;

    // Local frames for each phase
    const phase1Frame = frame;
    const phase2Frame = frame - phase1End;
    const phase3Frame = frame - phase2End;
    const phase4Frame = frame - phase3End;

    // Cross-fade between phases
    const phase1Opacity = interpolate(frame, [phase1End - 20, phase1End], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const phase2Opacity = interpolate(frame, [phase1End, phase1End + 15, phase2End - 15, phase2End], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const phase3Opacity = interpolate(frame, [phase2End, phase2End + 20, phase3End - 20, phase3End], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const phase4Opacity = interpolate(frame, [phase3End, phase3End + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    // Background color transitions
    const bgHue = interpolate(frame, [0, phase1End, phase2End, phase3End, phase4End], [220, 220, 0, 220, 220], { extrapolateRight: 'clamp' });
    const bgSat = interpolate(frame, [0, phase1End, phase2End, phase3End, phase4End], [30, 20, 40, 30, 25], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ backgroundColor: `hsl(${bgHue}, ${bgSat}%, 6%)` }}>
            {/* Animated grid background */}
            <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)',
                backgroundSize: '60px 60px',
                transform: `translate(${frame * 0.2}px, ${frame * 0.15}px)`,
                opacity: 0.5
            }} />

            {/* === PHASE 1: SPARK === */}
            {frame < phase1End + 30 && (
                <div style={{ opacity: phase1Opacity }}>
                    <SparkBurstSVG frame={phase1Frame} />

                    {/* Text */}
                    <div style={{
                        position: 'absolute',
                        left: '50%',
                        top: '65%',
                        transform: 'translate(-50%, -50%)',
                        textAlign: 'center'
                    }}>
                        <div style={{
                            fontSize: 72,
                            fontWeight: 800,
                            fontFamily: BRAND.fontHeading,
                            color: '#ffffff',
                            opacity: interpolate(phase1Frame, [20, 45], [0, 1], { extrapolateRight: 'clamp' }),
                            transform: `translateY(${interpolate(phase1Frame, [20, 45], [30, 0], { extrapolateRight: 'clamp' })}px)`
                        }}>
                            The Future Of Video Creation
                        </div>
                        <div style={{
                            fontSize: 32,
                            fontWeight: 400,
                            fontFamily: BRAND.fontHeading,
                            color: '#aaaaaa',
                            marginTop: 20,
                            opacity: interpolate(phase1Frame, [40, 65], [0, 1], { extrapolateRight: 'clamp' }),
                            transform: `translateY(${interpolate(phase1Frame, [40, 65], [20, 0], { extrapolateRight: 'clamp' })}px)`
                        }}>
                            Begins With A Single Spark
                        </div>
                    </div>
                </div>
            )}

            {/* === PHASE 2: PROBLEM === */}
            {frame >= phase1End - 10 && frame < phase2End + 30 && (
                <div style={{ opacity: phase2Opacity }}>
                    <TangledComplexitySVG frame={phase2Frame} />

                    {/* Text */}
                    <div style={{
                        position: 'absolute',
                        left: '50%',
                        top: '70%',
                        transform: 'translate(-50%, -50%)',
                        textAlign: 'center'
                    }}>
                        <div style={{
                            fontSize: 68,
                            fontWeight: 800,
                            fontFamily: BRAND.fontHeading,
                            color: '#ffffff',
                            opacity: interpolate(phase2Frame, [5, 25], [0, 1], { extrapolateRight: 'clamp' }),
                            transform: `translateY(${interpolate(phase2Frame, [5, 25], [30, 0], { extrapolateRight: 'clamp' })}px)`
                        }}>
                            Video production is complex
                        </div>
                    </div>
                </div>
            )}

            {/* === PHASE 3: SOLUTION === */}
            {frame >= phase2End - 10 && frame < phase3End + 30 && (
                <div style={{ opacity: phase3Opacity }}>
                    <ConvergingSolutionSVG frame={phase3Frame} />

                    {/* Logo - appears earlier */}
                    {phase3Frame >= 45 && (
                        <div style={{
                            position: 'absolute',
                            left: '50%',
                            top: '25%',
                            transform: 'translate(-50%, -50%)',
                            opacity: interpolate(phase3Frame, [45, 60], [0, 1], { extrapolateRight: 'clamp' })
                        }}>
                            <Img src={staticFile(BRAND.logo)} style={{ width: 80, height: 80 }} />
                        </div>
                    )}

                    {/* Text - faster reveal */}
                    <div style={{
                        position: 'absolute',
                        left: '50%',
                        top: '65%',
                        transform: 'translate(-50%, -50%)',
                        textAlign: 'center'
                    }}>
                        <div style={{
                            fontSize: 80,
                            fontWeight: 800,
                            fontFamily: BRAND.fontHeading,
                            color: '#ffffff',
                            opacity: interpolate(phase3Frame, [40, 60], [0, 1], { extrapolateRight: 'clamp' }),
                            transform: `scale(${interpolate(phase3Frame, [40, 60], [0.8, 1], { extrapolateRight: 'clamp' })})`
                        }}>
                            Introducing Veo
                        </div>
                        <div style={{
                            fontSize: 32,
                            fontWeight: 400,
                            fontFamily: BRAND.fontHeading,
                            color: '#aaaaaa',
                            marginTop: 20,
                            opacity: interpolate(phase3Frame, [55, 75], [0, 1], { extrapolateRight: 'clamp' })
                        }}>
                            AI-powered video generation
                        </div>
                    </div>
                </div>
            )}

            {/* === PHASE 4: TEXT-TO-VIDEO PIPELINE === */}
            {frame >= phase3End - 10 && (
                <div style={{ opacity: phase4Opacity }}>
                    <TextToVideoPipelineSVG frame={phase4Frame} />

                    {/* Text - positioned closer to SVG */}
                    <div style={{
                        position: 'absolute',
                        left: '50%',
                        top: '28%',
                        transform: 'translate(-50%, -50%)',
                        textAlign: 'center'
                    }}>
                        <div style={{
                            fontSize: 56,
                            fontWeight: 700,
                            fontFamily: BRAND.fontHeading,
                            color: '#ffffff',
                            opacity: interpolate(phase4Frame, [10, 30], [0, 1], { extrapolateRight: 'clamp' }),
                            transform: `translateY(${interpolate(phase4Frame, [10, 30], [20, 0], { extrapolateRight: 'clamp' })}px)`
                        }}>
                            From text to cinematic reality
                        </div>
                    </div>

                    {/* Bottom tagline - positioned closer to SVG */}
                    <div style={{
                        position: 'absolute',
                        left: '50%',
                        top: '72%',
                        transform: 'translate(-50%, -50%)',
                        textAlign: 'center'
                    }}>
                        <div style={{
                            fontSize: 24,
                            fontWeight: 400,
                            fontFamily: BRAND.fontHeading,
                            color: '#888888',
                            opacity: interpolate(phase4Frame, [80, 100], [0, 1], { extrapolateRight: 'clamp' })
                        }}>
                            Simply describe your vision — Veo brings it to life
                        </div>
                    </div>
                </div>
            )}
        </AbsoluteFill>
    );
};

// ============================================================================
// INDIVIDUAL FRAME COMPONENTS (Frames 5-11)
// ============================================================================

// Scene 5: Platform Showcase
const PlatformShowcase: React.FC = () => {
    const frame = useCurrentFrame();
    const screenshotScale = spring({ frame: frame - 15, fps: 30, config: { stiffness: 150, damping: 15 } });
    const screenshotOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const breathingScale = 1 + Math.sin(frame * 0.08) * 0.01;

    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0f' }}>
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse at 50% 40%, rgba(66, 133, 244, 0.1) 0%, transparent 60%)'
            }} />

            <PlatformOverlaySVG frame={frame} />

            <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                padding: 60
            }}>
                {BRAND.heroScreenshot && (
                    <div style={{
                        transform: `scale(${(0.8 + screenshotScale * 0.3) * breathingScale})`,
                        opacity: screenshotOpacity,
                        borderRadius: 16,
                        overflow: 'hidden',
                        boxShadow: '0 30px 80px rgba(0,0,0,0.6), 0 0 40px rgba(66, 133, 244, 0.2)'
                    }}>
                        <Img
                            src={staticFile(BRAND.heroScreenshot)}
                            style={{
                                width: 1000,
                                height: 600,
                                objectFit: 'cover',
                                borderRadius: 16
                            }}
                        />
                    </div>
                )}
            </div>
        </AbsoluteFill>
    );
};

// Scene 6: Native Audio
const NativeAudioScene: React.FC = () => {
    const frame = useCurrentFrame();
    const textOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const textY = interpolate(frame, [0, 25], [30, 0], { extrapolateRight: 'clamp' });
    const textScale = spring({ frame, fps: 30, config: { stiffness: 150, damping: 15 } });

    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0f' }}>
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse at 50% 55%, rgba(66, 133, 244, 0.08) 0%, transparent 70%)'
            }} />

            <AudioWavesSVG frame={frame} />

            <div style={{
                position: 'absolute',
                left: '50%',
                top: '22%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
            }}>
                <div style={{
                    fontSize: 64,
                    fontWeight: 700,
                    fontFamily: BRAND.fontHeading,
                    color: '#ffffff',
                    opacity: textOpacity,
                    transform: `translateY(${textY}px) scale(${textScale})`
                }}>
                    Native audio generation
                </div>
                <div style={{
                    fontSize: 30,
                    fontWeight: 400,
                    fontFamily: BRAND.fontHeading,
                    color: '#888888',
                    marginTop: 20,
                    opacity: interpolate(frame, [20, 40], [0, 1], { extrapolateRight: 'clamp' })
                }}>
                    Complete multimedia experiences
                </div>
            </div>
        </AbsoluteFill>
    );
};

// Scene 7: Physics Simulation
const PhysicsScene: React.FC = () => {
    const frame = useCurrentFrame();
    const textOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const textY = interpolate(frame, [0, 25], [30, 0], { extrapolateRight: 'clamp' });
    const textScale = spring({ frame, fps: 30, config: { stiffness: 150, damping: 15 } });

    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0f' }}>
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse at 50% 60%, rgba(234, 67, 53, 0.08) 0%, transparent 70%)'
            }} />

            <PhysicsSimSVG frame={frame} />

            <div style={{
                position: 'absolute',
                left: '50%',
                top: '22%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
            }}>
                <div style={{
                    fontSize: 64,
                    fontWeight: 700,
                    fontFamily: BRAND.fontHeading,
                    color: '#ffffff',
                    opacity: textOpacity,
                    transform: `translateY(${textY}px) scale(${textScale})`
                }}>
                    Real-world physics simulation
                </div>
                <div style={{
                    fontSize: 30,
                    fontWeight: 400,
                    fontFamily: BRAND.fontHeading,
                    color: '#888888',
                    marginTop: 20,
                    opacity: interpolate(frame, [20, 40], [0, 1], { extrapolateRight: 'clamp' })
                }}>
                    Authentic movement and behavior
                </div>
            </div>
        </AbsoluteFill>
    );
};

// Scene 8: For Creators
const CreatorsScene: React.FC = () => {
    const frame = useCurrentFrame();
    const textOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const textY = interpolate(frame, [0, 25], [30, 0], { extrapolateRight: 'clamp' });
    const textScale = spring({ frame, fps: 30, config: { stiffness: 150, damping: 15 } });

    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0f' }}>
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse at 50% 55%, rgba(66, 133, 244, 0.08) 0%, transparent 70%)'
            }} />

            <CreatorIconsSVG frame={frame} />

            <div style={{
                position: 'absolute',
                left: '50%',
                top: '20%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
            }}>
                <div style={{
                    fontSize: 60,
                    fontWeight: 700,
                    fontFamily: BRAND.fontHeading,
                    color: '#ffffff',
                    opacity: textOpacity,
                    transform: `translateY(${textY}px) scale(${textScale})`
                }}>
                    For creators, marketers, storytellers
                </div>
                <div style={{
                    fontSize: 28,
                    fontWeight: 400,
                    fontFamily: BRAND.fontHeading,
                    color: '#888888',
                    marginTop: 20,
                    opacity: interpolate(frame, [20, 40], [0, 1], { extrapolateRight: 'clamp' })
                }}>
                    Professional-grade content, instantly
                </div>
            </div>
        </AbsoluteFill>
    );
};

// Scene 9: CTA
const CTAScene: React.FC = () => {
    const frame = useCurrentFrame();
    const textOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const textScale = spring({ frame, fps: 30, config: { stiffness: 150, damping: 15 } });

    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0f' }}>
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse at 50% 50%, rgba(52, 168, 83, 0.08) 0%, transparent 60%)'
            }} />

            <CTAArrowSVG frame={frame} />

            <div style={{
                position: 'absolute',
                left: '50%',
                top: '35%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
            }}>
                <div style={{
                    fontSize: 64,
                    fontWeight: 800,
                    fontFamily: BRAND.fontHeading,
                    color: '#ffffff',
                    opacity: textOpacity,
                    transform: `scale(${textScale})`
                }}>
                    Start creating today
                </div>
                <div style={{
                    fontSize: 28,
                    fontWeight: 500,
                    fontFamily: BRAND.fontHeading,
                    color: '#4285f4',
                    marginTop: 20,
                    opacity: interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' })
                }}>
                    deepmind.google/models/veo
                </div>
            </div>
        </AbsoluteFill>
    );
};

// Scene 10: Final Brand Moment
const FinalBrandMoment: React.FC = () => {
    const frame = useCurrentFrame();
    const logoScale = spring({ frame, fps: 30, config: { damping: 15, stiffness: 150 } });
    const textOpacity = interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0f' }}>
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse at 50% 40%, rgba(66, 133, 244, 0.1) 0%, transparent 60%)'
            }} />

            <BrandLogoSVG frame={frame} />

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                textAlign: 'center'
            }}>
                {BRAND.logo && (
                    <div style={{
                        transform: `scale(${logoScale})`,
                        marginBottom: 40
                    }}>
                        <Img src={staticFile(BRAND.logo)} style={{ width: 120, height: 120 }} />
                    </div>
                )}

                <div style={{
                    fontSize: 72,
                    fontWeight: 800,
                    fontFamily: BRAND.fontHeading,
                    color: '#ffffff',
                    opacity: textOpacity,
                    marginBottom: 20
                }}>
                    Google DeepMind Veo
                </div>

                <div style={{
                    fontSize: 32,
                    fontWeight: 400,
                    fontFamily: BRAND.fontHeading,
                    color: '#888888',
                    opacity: interpolate(frame, [50, 70], [0, 1], { extrapolateRight: 'clamp' })
                }}>
                    Imagine it. Create it. Share it.
                </div>
            </div>
        </AbsoluteFill>
    );
};

// Scene 11: Elegant Close with Premium Infinity Animation
const ElegantClose: React.FC = () => {
    const frame = useCurrentFrame();
    const fadeOut = interpolate(frame, [100, 150], [1, 0], { extrapolateRight: 'clamp' });

    // Infinity path drawing animation
    const drawProgress = interpolate(frame, [0, 60], [0, 1], { extrapolateRight: 'clamp' });
    const pathLength = 320; // Approximate length of the infinity path
    const dashOffset = pathLength * (1 - drawProgress);

    // Flowing glow position along the path (continuous loop)
    const glowPosition = (frame * 3) % pathLength;

    // Multiple flowing particles at different positions
    const particleOffsets = [0, 80, 160, 240];

    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0f' }}>
            {/* Background glow */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(ellipse at 50% 45%, rgba(66, 133, 244, 0.08) 0%, transparent 50%)',
                opacity: drawProgress
            }} />

            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                opacity: fadeOut
            }}>
                {/* Premium Infinity Symbol */}
                <svg width="400" height="200" viewBox="0 0 400 200" style={{ marginBottom: 50 }}>
                    <defs>
                        {/* Gradient for the main path */}
                        <linearGradient id="infinity-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="#4285f4" />
                            <stop offset="50%" stopColor="#34a853" />
                            <stop offset="100%" stopColor="#4285f4" />
                        </linearGradient>

                        {/* Glow filter */}
                        <filter id="infinity-glow" x="-50%" y="-50%" width="200%" height="200%">
                            <feGaussianBlur stdDeviation="6" result="blur" />
                            <feMerge>
                                <feMergeNode in="blur" />
                                <feMergeNode in="blur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>

                        {/* Intense glow for flowing particle */}
                        <filter id="particle-glow" x="-100%" y="-100%" width="300%" height="300%">
                            <feGaussianBlur stdDeviation="8" result="blur" />
                            <feMerge>
                                <feMergeNode in="blur" />
                                <feMergeNode in="blur" />
                                <feMergeNode in="blur" />
                                <feMergeNode in="SourceGraphic" />
                            </feMerge>
                        </filter>

                        {/* Gradient for flowing glow */}
                        <radialGradient id="glow-gradient">
                            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
                            <stop offset="40%" stopColor="#4285f4" stopOpacity="0.8" />
                            <stop offset="100%" stopColor="#4285f4" stopOpacity="0" />
                        </radialGradient>
                    </defs>

                    {/* Background trace (subtle) */}
                    <path
                        d="M100 100 C100 50, 150 50, 200 100 C250 150, 300 150, 300 100 C300 50, 250 50, 200 100 C150 150, 100 150, 100 100"
                        fill="none"
                        stroke="#4285f4"
                        strokeWidth="2"
                        strokeLinecap="round"
                        opacity={0.15 * drawProgress}
                    />

                    {/* Main infinity path - draws in */}
                    <path
                        d="M100 100 C100 50, 150 50, 200 100 C250 150, 300 150, 300 100 C300 50, 250 50, 200 100 C150 150, 100 150, 100 100"
                        fill="none"
                        stroke="url(#infinity-gradient)"
                        strokeWidth="4"
                        strokeLinecap="round"
                        strokeDasharray={pathLength}
                        strokeDashoffset={dashOffset}
                        filter="url(#infinity-glow)"
                    />

                    {/* Flowing glow particles along the path */}
                    {particleOffsets.map((offset, i) => {
                        const particlePos = ((frame * 2.5) + offset) % pathLength;
                        const t = particlePos / pathLength;

                        // Calculate position on infinity curve (parametric)
                        const angle = t * Math.PI * 2;
                        const scale = 2 / (3 - Math.cos(2 * angle));
                        const x = 200 + scale * Math.cos(angle) * 100;
                        const y = 100 + scale * Math.sin(2 * angle) * 50 / 2;

                        const particleOpacity = drawProgress * (0.9 - i * 0.15);

                        return (
                            <g key={i}>
                                {/* Glow trail */}
                                <circle
                                    cx={x}
                                    cy={y}
                                    r={12 - i * 2}
                                    fill="url(#glow-gradient)"
                                    opacity={particleOpacity * 0.6}
                                    filter="url(#particle-glow)"
                                />
                                {/* Bright core */}
                                <circle
                                    cx={x}
                                    cy={y}
                                    r={4 - i * 0.5}
                                    fill="#ffffff"
                                    opacity={particleOpacity}
                                />
                            </g>
                        );
                    })}

                    {/* Center connection glow */}
                    <circle
                        cx="200"
                        cy="100"
                        r={8 * drawProgress}
                        fill="#4285f4"
                        opacity={0.4 + Math.sin(frame * 0.1) * 0.2}
                        filter="url(#infinity-glow)"
                    />
                </svg>

                <div style={{
                    fontSize: 56,
                    fontWeight: 700,
                    fontFamily: BRAND.fontHeading,
                    color: '#ffffff',
                    opacity: interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' }),
                    transform: `translateY(${interpolate(frame, [30, 50], [20, 0], { extrapolateRight: 'clamp' })}px)`
                }}>
                    The possibilities are infinite
                </div>
            </div>
        </AbsoluteFill>
    );
};

// ============================================================================
// MAIN COMPONENT
// ============================================================================
export const GoogleDeepMind_20260224_083738: React.FC = () => {
    return (
        <AbsoluteFill style={{ background: '#0a0a0f' }}>
            {/* FRAMES 1-4: Unified Motion Graphics with SVG animations (0-480) */}
            <Sequence from={0} durationInFrames={480}>
                <MotionGraphicsIntro />
            </Sequence>

            {/* FRAME 5: Platform Showcase (480-630) */}
            <Sequence from={480} durationInFrames={150}>
                <PlatformShowcase />
            </Sequence>

            {/* FRAME 6: Native Audio (630-750) */}
            <Sequence from={630} durationInFrames={120}>
                <NativeAudioScene />
            </Sequence>

            {/* FRAME 7: Physics Simulation (750-870) */}
            <Sequence from={750} durationInFrames={120}>
                <PhysicsScene />
            </Sequence>

            {/* FRAME 8: For Creators (870-990) */}
            <Sequence from={870} durationInFrames={120}>
                <CreatorsScene />
            </Sequence>

            {/* FRAME 9: CTA (990-1140) */}
            <Sequence from={990} durationInFrames={150}>
                <CTAScene />
            </Sequence>

            {/* FRAME 10: Final Brand (1140-1350) */}
            <Sequence from={1140} durationInFrames={210}>
                <FinalBrandMoment />
            </Sequence>

            {/* FRAME 11: Elegant Close (1350-1500) */}
            <Sequence from={1350} durationInFrames={150}>
                <ElegantClose />
            </Sequence>
        </AbsoluteFill>
    );
};

// Total: 1500 frames = 50 seconds @ 30fps
export const GOOGLEDEEPMIND_20260224_083738_DURATION = 1500;
export default GoogleDeepMind_20260224_083738;
