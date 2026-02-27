import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, Easing } from "remotion";

// Typography: DM Sans - Premium font for modern SaaS
const BRAND = {
    name: "Superlinks",
    primary: "#F56B3D", // Orange
    secondary: "#FFB84D", // Gold
    dark: "#0a0a0f",
    accent: "#F56B3D",
    url: "https://superlinks.ai",
    fontHeading: "'DM Sans', sans-serif",
    fontBody: "'DM Sans', sans-serif",
    tagline: "Turn Your Knowledge Into Income"
};

// ============================================================================
// BACKGROUND ANIMATION COMPONENTS (for standout frames)
// ============================================================================

// Floating particles background - subtle ambient effect
const FloatingParticlesBG: React.FC<{ frame: number; color?: string }> = ({ frame, color = BRAND.primary }) => {
    return (
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
            {Array.from({ length: 25 }, (_, i) => {
                const baseX = (i * 173) % 1920;
                const baseY = (i * 97) % 1080;
                const x = baseX + Math.sin(frame * 0.02 + i * 0.5) * 30;
                const y = baseY + Math.cos(frame * 0.015 + i * 0.3) * 25;
                const size = 2 + (i % 3);
                const opacity = 0.1 + (i % 5) * 0.03;

                return (
                    <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r={size}
                        fill={i % 3 === 0 ? color : "#ffffff"}
                        opacity={opacity}
                    />
                );
            })}
        </svg>
    );
};

// Flowing horizontal lines background
const FlowingLinesBG: React.FC<{ frame: number }> = ({ frame }) => {
    return (
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
            <defs>
                <linearGradient id="line-fade" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={BRAND.primary} stopOpacity="0"/>
                    <stop offset="50%" stopColor={BRAND.primary} stopOpacity="0.15"/>
                    <stop offset="100%" stopColor={BRAND.primary} stopOpacity="0"/>
                </linearGradient>
            </defs>
            {Array.from({ length: 8 }, (_, i) => {
                const y = 150 + i * 120;
                const offset = frame * (1 + i * 0.2);
                return (
                    <line
                        key={i}
                        x1={-100 + (offset % 400)}
                        y1={y}
                        x2={2020 + (offset % 400)}
                        y2={y}
                        stroke="url(#line-fade)"
                        strokeWidth="1"
                        strokeDasharray="40 80"
                        opacity={0.08}
                    />
                );
            })}
        </svg>
    );
};

// Geometric grid background with subtle pulse
const GeometricGridBG: React.FC<{ frame: number }> = ({ frame }) => {
    const pulse = 0.5 + Math.sin(frame * 0.03) * 0.2;
    return (
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
            <defs>
                <radialGradient id="grid-glow" cx="50%" cy="50%" r="60%">
                    <stop offset="0%" stopColor={BRAND.primary} stopOpacity={0.08 * pulse}/>
                    <stop offset="100%" stopColor={BRAND.primary} stopOpacity="0"/>
                </radialGradient>
            </defs>
            {/* Central glow */}
            <ellipse cx="960" cy="540" rx="800" ry="500" fill="url(#grid-glow)"/>

            {/* Subtle diamond pattern */}
            {Array.from({ length: 6 }, (_, i) => {
                const size = 100 + i * 80;
                const rotation = frame * 0.1 + i * 15;
                const opacity = 0.04 - i * 0.005;
                return (
                    <rect
                        key={i}
                        x={960 - size/2}
                        y={540 - size/2}
                        width={size}
                        height={size}
                        fill="none"
                        stroke={BRAND.primary}
                        strokeWidth="1"
                        opacity={opacity}
                        transform={`rotate(${rotation}, 960, 540)`}
                    />
                );
            })}
        </svg>
    );
};

// ============================================================================
// SVG ANIMATION COMPONENTS
// ============================================================================

// === SCENE 1: KNOWLEDGE TRAPPED - Brain with locked chains ===
const KnowledgeTrappedSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const entryProgress = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
    const chainPulse = 0.3 + Math.sin(frame * 0.1) * 0.15;
    const brainRotation = Math.sin(frame * 0.02) * 3;

    return (
        <svg width="500" height="350" viewBox="0 0 500 350" style={{ margin: '0 auto' }}>
            <defs>
                <filter id="brain-glow">
                    <feGaussianBlur stdDeviation="4" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
                <linearGradient id="brain-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9"/>
                    <stop offset="100%" stopColor="#aaaaaa" stopOpacity="0.6"/>
                </linearGradient>
            </defs>

            {/* Central brain - simple geometric representation */}
            <g transform={`translate(250, 150) rotate(${brainRotation})`} opacity={entryProgress}>
                <ellipse cx="0" cy="-10" rx="55" ry="50" fill="none" stroke="url(#brain-grad)" strokeWidth="2.5" filter="url(#brain-glow)"/>
                <ellipse cx="-25" cy="0" rx="30" ry="35" fill="none" stroke="url(#brain-grad)" strokeWidth="2"/>
                <ellipse cx="25" cy="0" rx="30" ry="35" fill="none" stroke="url(#brain-grad)" strokeWidth="2"/>
                <line x1="0" y1="-50" x2="0" y2="40" stroke="url(#brain-grad)" strokeWidth="1.5" strokeDasharray="4 3"/>
                <path d="M -40 -20 Q -20 -30 0 -20" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.5"/>
                <path d="M 0 -20 Q 20 -30 40 -20" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.5"/>
                <ellipse cx="0" cy="0" rx="25" ry="22" fill="#ffffff" opacity="0.08"/>
            </g>

            {/* Chains wrapping around */}
            {Array.from({ length: 6 }, (_, i) => {
                const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
                const radius = 85 + Math.sin(frame * 0.08 + i) * 5;
                const x1 = 250 + Math.cos(angle) * radius;
                const y1 = 150 + Math.sin(angle) * radius * 0.7;
                const x2 = 250 + Math.cos(angle + 0.5) * (radius + 30);
                const y2 = 150 + Math.sin(angle + 0.5) * (radius + 30) * 0.7;

                return (
                    <g key={i} opacity={entryProgress * chainPulse}>
                        <path
                            d={`M ${x1} ${y1} Q ${250 + Math.cos(angle + 0.25) * (radius + 15)} ${150 + Math.sin(angle + 0.25) * (radius + 15) * 0.7} ${x2} ${y2}`}
                            fill="none"
                            stroke="#555555"
                            strokeWidth="4"
                            strokeLinecap="round"
                        />
                        <circle cx={x1} cy={y1} r="6" fill="#444444" stroke="#666666" strokeWidth="2"/>
                    </g>
                );
            })}

            {/* Lock icon at bottom */}
            <g transform="translate(250, 280)" opacity={entryProgress}>
                <rect x="-20" y="-15" width="40" height="30" rx="4" fill="#333333" stroke="#555555" strokeWidth="2"/>
                <path d="M -12 -15 L -12 -28 Q -12 -40 0 -40 Q 12 -40 12 -28 L 12 -15" fill="none" stroke="#555555" strokeWidth="3" strokeLinecap="round"/>
                <circle cx="0" cy="0" r="5" fill="#666666"/>
                <rect x="-2" y="0" width="4" height="8" fill="#666666"/>
            </g>

            {/* Dim particles */}
            {Array.from({ length: 8 }, (_, i) => {
                const particleAngle = (frame * 0.02) + (i / 8) * Math.PI * 2;
                const particleRadius = 100 + Math.sin(i * 2) * 10;
                const x = 250 + Math.cos(particleAngle) * particleRadius;
                const y = 150 + Math.sin(particleAngle) * particleRadius * 0.6;
                const particleOpacity = entryProgress * (0.2 + Math.sin(frame * 0.1 + i) * 0.1);

                return (
                    <circle key={`p-${i}`} cx={x} cy={y} r="2" fill="#ffffff" opacity={particleOpacity}/>
                );
            })}
        </svg>
    );
};

// === SCENE 2: TECHNICAL BARRIERS - Brick walls with icons ===
const TechnicalBarriersSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const entryProgress = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });

    const wall1X = interpolate(frame, [0, 25], [-200, 100], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });
    const wall2X = interpolate(frame, [10, 35], [700, 550], { extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic) });

    const barriers = [
        { symbol: '</>', label: 'Code', x: 180, y: 150, color: '#ff6b6b' },
        { symbol: '$', label: 'Payments', x: 350, y: 150, color: '#feca57' },
        { symbol: '@', label: 'Marketing', x: 520, y: 150, color: '#54a0ff' },
    ];

    return (
        <svg width="700" height="300" viewBox="0 0 700 300" style={{ margin: '0 auto' }}>
            <defs>
                <filter id="barrier-glow">
                    <feGaussianBlur stdDeviation="3" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>

            {/* Brick wall sections */}
            <g transform={`translate(${wall1X}, 0)`} opacity={entryProgress}>
                {Array.from({ length: 3 }, (_, row) => (
                    <g key={`row1-${row}`}>
                        {Array.from({ length: 3 }, (_, col) => (
                            <rect
                                key={`brick1-${row}-${col}`}
                                x={col * 45 + (row % 2) * 22}
                                y={row * 25 + 50}
                                width="40"
                                height="20"
                                rx="2"
                                fill="none"
                                stroke="#444444"
                                strokeWidth="1.5"
                                opacity={0.6}
                            />
                        ))}
                    </g>
                ))}
            </g>

            <g transform={`translate(${wall2X}, 30)`} opacity={entryProgress}>
                {Array.from({ length: 3 }, (_, row) => (
                    <g key={`row2-${row}`}>
                        {Array.from({ length: 3 }, (_, col) => (
                            <rect
                                key={`brick2-${row}-${col}`}
                                x={col * 45 + (row % 2) * 22}
                                y={row * 25 + 40}
                                width="40"
                                height="20"
                                rx="2"
                                fill="none"
                                stroke="#444444"
                                strokeWidth="1.5"
                                opacity={0.6}
                            />
                        ))}
                    </g>
                ))}
            </g>

            {/* Barrier icons */}
            {barriers.map((barrier, i) => {
                const delay = i * 12;
                const iconProgress = interpolate(frame, [delay + 15, delay + 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const shake = Math.sin(frame * 0.15 + i * 2) * 3;

                return (
                    <g key={i} transform={`translate(${barrier.x + shake}, ${barrier.y})`} opacity={iconProgress}>
                        <circle r="40" fill={barrier.color} opacity="0.1"/>
                        <circle r="34" fill="none" stroke={barrier.color} strokeWidth="2" opacity="0.8"/>
                        <circle r="26" fill="#1a1a2e" opacity="0.9"/>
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
                            fill="#888888"
                            fontFamily="'DM Sans', sans-serif"
                        >
                            {barrier.label}
                        </text>
                    </g>
                );
            })}

            {/* X marks */}
            {barriers.map((barrier, i) => {
                const xProgress = interpolate(frame, [50 + i * 8, 65 + i * 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                return (
                    <g key={`x-${i}`} transform={`translate(${barrier.x}, ${barrier.y})`} opacity={xProgress * 0.7}>
                        <line x1="-12" y1="-12" x2="12" y2="12" stroke="#ff4444" strokeWidth="3" strokeLinecap="round"/>
                        <line x1="12" y1="-12" x2="-12" y2="12" stroke="#ff4444" strokeWidth="3" strokeLinecap="round"/>
                    </g>
                );
            })}
        </svg>
    );
};

// === SCENE 3: SOLUTION REVEAL - Explosive burst with bridge forming ===
const SolutionRevealSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const burstProgress = interpolate(frame, [0, 40], [0, 1], { extrapolateRight: 'clamp' });
    const bridgeProgress = interpolate(frame, [30, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const pulseScale = 1 + Math.sin(frame * 0.12) * 0.03;

    return (
        <svg width="600" height="350" viewBox="0 0 600 350" style={{ margin: '0 auto' }}>
            <defs>
                <radialGradient id="burst-gradient" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={BRAND.primary} stopOpacity="0.8"/>
                    <stop offset="50%" stopColor={BRAND.primary} stopOpacity="0.3"/>
                    <stop offset="100%" stopColor={BRAND.primary} stopOpacity="0"/>
                </radialGradient>
                <filter id="burst-glow">
                    <feGaussianBlur stdDeviation="6" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
                <linearGradient id="bridge-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={BRAND.primary}/>
                    <stop offset="50%" stopColor={BRAND.secondary}/>
                    <stop offset="100%" stopColor={BRAND.primary}/>
                </linearGradient>
            </defs>

            {/* Central burst */}
            <circle
                cx="300" cy="150"
                r={80 * burstProgress * pulseScale}
                fill="url(#burst-gradient)"
            />

            {/* Radiating rays */}
            {Array.from({ length: 14 }, (_, i) => {
                const angle = (i / 14) * Math.PI * 2;
                const delay = i * 1.5;
                const rayProgress = interpolate(frame, [delay, delay + 25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const rayLength = 100 * rayProgress;
                const x1 = 300 + Math.cos(angle) * 40;
                const y1 = 150 + Math.sin(angle) * 40;
                const x2 = 300 + Math.cos(angle) * (40 + rayLength);
                const y2 = 150 + Math.sin(angle) * (40 + rayLength);

                return (
                    <line
                        key={i}
                        x1={x1} y1={y1} x2={x2} y2={y2}
                        stroke={BRAND.primary}
                        strokeWidth={2.5 - i * 0.1}
                        strokeLinecap="round"
                        opacity={rayProgress * 0.7}
                        filter="url(#burst-glow)"
                    />
                );
            })}

            {/* Bridge/path forming */}
            <g opacity={bridgeProgress}>
                <path
                    d={`M 80 300 Q 180 ${250 - bridgeProgress * 40} 300 ${230 - bridgeProgress * 30} Q 420 ${250 - bridgeProgress * 40} 520 300`}
                    fill="none"
                    stroke="url(#bridge-gradient)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    filter="url(#burst-glow)"
                    strokeDasharray={500}
                    strokeDashoffset={500 * (1 - bridgeProgress)}
                />

                {[130, 300, 470].map((x, i) => {
                    const supportProgress = interpolate(frame, [40 + i * 10, 60 + i * 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                    return (
                        <line
                            key={`support-${i}`}
                            x1={x} y1={300}
                            x2={x} y2={300 - supportProgress * 60}
                            stroke={BRAND.primary}
                            strokeWidth="2"
                            opacity={supportProgress * 0.6}
                        />
                    );
                })}
            </g>

            {/* Geometric shapes emerging */}
            {Array.from({ length: 6 }, (_, i) => {
                const shapeDelay = 20 + i * 8;
                const shapeProgress = interpolate(frame, [shapeDelay, shapeDelay + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const angle = (i / 6) * Math.PI * 2;
                const radius = 120;
                const x = 300 + Math.cos(angle) * radius * shapeProgress;
                const y = 150 + Math.sin(angle) * radius * 0.6 * shapeProgress;

                return (
                    <g key={`shape-${i}`} opacity={shapeProgress}>
                        <polygon
                            points={`${x},${y - 10} ${x + 8},${y + 5} ${x - 8},${y + 5}`}
                            fill="none"
                            stroke={i % 2 === 0 ? BRAND.primary : BRAND.secondary}
                            strokeWidth="2"
                            transform={`rotate(${frame * 2 + i * 60}, ${x}, ${y})`}
                        />
                    </g>
                );
            })}

            {/* Central logo placeholder */}
            <g transform={`translate(300, 150) scale(${burstProgress})`} opacity={burstProgress}>
                <circle r="25" fill={BRAND.primary} opacity="0.3"/>
                <circle r="18" fill="none" stroke="#ffffff" strokeWidth="2"/>
                <text textAnchor="middle" dominantBaseline="central" fontSize="16" fill="#ffffff" fontWeight="bold" fontFamily="'DM Sans', sans-serif">
                    S
                </text>
            </g>
        </svg>
    );
};

// === SCENE 4: CONTENT CREATION - Brain morphing to products ===
const ContentCreationSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const entryProgress = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const morphProgress = interpolate(frame, [30, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    const products = [
        { type: 'course', x: 180, y: 180, icon: 'play' },
        { type: 'pdf', x: 350, y: 140, icon: 'doc' },
        { type: 'toolkit', x: 520, y: 180, icon: 'tools' },
    ];

    return (
        <svg width="700" height="320" viewBox="0 0 700 320" style={{ margin: '0 auto' }}>
            <defs>
                <filter id="content-glow">
                    <feGaussianBlur stdDeviation="4" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
                <linearGradient id="flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#ffffff"/>
                    <stop offset="100%" stopColor={BRAND.primary}/>
                </linearGradient>
            </defs>

            {/* Source brain (fading) */}
            <g transform="translate(70, 160)" opacity={entryProgress * (1 - morphProgress * 0.8)}>
                <ellipse cx="0" cy="0" rx="35" ry="30" fill="none" stroke="#ffffff" strokeWidth="2"/>
                <ellipse cx="-12" cy="5" rx="16" ry="20" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.7"/>
                <ellipse cx="12" cy="5" rx="16" ry="20" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.7"/>
                <text textAnchor="middle" dominantBaseline="central" fontSize="11" fill="#888888" y="50" fontFamily="'DM Sans', sans-serif">Knowledge</text>
            </g>

            {/* Flowing streams to products */}
            {products.map((product, i) => {
                const streamProgress = interpolate(frame, [20 + i * 15, 60 + i * 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const streamPath = `M 120 160 Q ${150 + i * 40} ${120 + Math.sin(i) * 40} ${product.x - 35} ${product.y}`;

                return (
                    <g key={i}>
                        <path
                            d={streamPath}
                            fill="none"
                            stroke="url(#flow-grad)"
                            strokeWidth="2"
                            strokeDasharray="8 4"
                            strokeDashoffset={-frame * 2}
                            opacity={streamProgress * 0.6}
                        />
                        {Array.from({ length: 4 }, (_, j) => {
                            const t = ((frame * 0.03 + j * 0.25) % 1) * streamProgress;
                            const px = 120 + t * (product.x - 35 - 120);
                            const py = 160 + Math.sin(t * Math.PI) * -40 + t * (product.y - 160);
                            return (
                                <circle key={`p-${i}-${j}`} cx={px} cy={py} r="3" fill={BRAND.primary} opacity={streamProgress * 0.8}/>
                            );
                        })}
                    </g>
                );
            })}

            {/* Product icons */}
            {products.map((product, i) => {
                const productProgress = interpolate(frame, [40 + i * 15, 70 + i * 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const bounce = Math.sin(frame * 0.08 + i) * 5;

                return (
                    <g key={`prod-${i}`} transform={`translate(${product.x}, ${product.y + bounce})`} opacity={productProgress}>
                        <rect x="-40" y="-30" width="80" height="60" rx="8" fill="#1a1a2e" stroke={BRAND.primary} strokeWidth="2"/>

                        {product.icon === 'play' && (
                            <g>
                                <circle r="16" fill="none" stroke={BRAND.primary} strokeWidth="2"/>
                                <polygon points="-5,-8 -5,8 8,0" fill={BRAND.primary}/>
                            </g>
                        )}
                        {product.icon === 'doc' && (
                            <g>
                                <rect x="-10" y="-15" width="20" height="28" rx="2" fill="none" stroke={BRAND.primary} strokeWidth="2"/>
                                <line x1="-5" y1="-7" x2="5" y2="-7" stroke={BRAND.primary} strokeWidth="1.5"/>
                                <line x1="-5" y1="0" x2="5" y2="0" stroke={BRAND.primary} strokeWidth="1.5"/>
                                <line x1="-5" y1="7" x2="2" y2="7" stroke={BRAND.primary} strokeWidth="1.5"/>
                            </g>
                        )}
                        {product.icon === 'tools' && (
                            <g>
                                <rect x="-12" y="-6" width="24" height="12" rx="3" fill="none" stroke={BRAND.primary} strokeWidth="2"/>
                                <circle cx="-4" cy="0" r="3" fill="none" stroke={BRAND.primary} strokeWidth="1.5"/>
                                <rect x="2" y="-2" width="6" height="4" rx="1" fill="none" stroke={BRAND.primary} strokeWidth="1.5"/>
                            </g>
                        )}

                        <text y="45" textAnchor="middle" fontSize="12" fill="#888888" fontFamily="'DM Sans', sans-serif">
                            {product.type === 'course' ? 'Courses' : product.type === 'pdf' ? 'PDFs' : 'Toolkits'}
                        </text>
                    </g>
                );
            })}

            {/* AI sparkle */}
            <g transform="translate(350, 70)" opacity={morphProgress}>
                <polygon points="0,-12 3,-3 12,-3 5,2 8,12 0,6 -8,12 -5,2 -12,-3 -3,-3" fill={BRAND.secondary} opacity="0.8"/>
            </g>
        </svg>
    );
};

// === SCENE 5: LINK BIO BUILDER - Website cards with analytics ===
const LinkBioBuilderSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const entryProgress = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });

    const cards = [
        { x: 200, y: 140, delay: 0, rotation: -8 },
        { x: 350, y: 120, delay: 10, rotation: 0 },
        { x: 500, y: 140, delay: 20, rotation: 8 },
    ];

    return (
        <svg width="700" height="320" viewBox="0 0 700 320" style={{ margin: '0 auto' }}>
            <defs>
                <filter id="card-shadow">
                    <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#000000" floodOpacity="0.3"/>
                </filter>
                <linearGradient id="analytics-grad" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor={BRAND.primary} stopOpacity="0.3"/>
                    <stop offset="100%" stopColor={BRAND.primary} stopOpacity="0.8"/>
                </linearGradient>
            </defs>

            {/* Website cards */}
            {cards.map((card, i) => {
                const cardProgress = interpolate(frame, [card.delay, card.delay + 25], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const hover = Math.sin(frame * 0.06 + i) * 3;

                return (
                    <g key={i} transform={`translate(${card.x}, ${card.y + hover}) rotate(${card.rotation})`} opacity={cardProgress} filter="url(#card-shadow)">
                        <rect x="-60" y="-75" width="120" height="150" rx="8" fill="#1a1a2e" stroke="#333333" strokeWidth="1"/>
                        <rect x="-60" y="-75" width="120" height="18" rx="8" fill="#252530"/>
                        <circle cx="-48" cy="-66" r="3" fill="#ff5f57"/>
                        <circle cx="-38" cy="-66" r="3" fill="#ffbd2e"/>
                        <circle cx="-28" cy="-66" r="3" fill="#28ca41"/>

                        <rect x="-48" y="-45" width="60" height="7" rx="2" fill="#333333"/>
                        <rect x="-48" y="-32" width="42" height="5" rx="2" fill="#2a2a35"/>
                        <rect x="-48" y="-22" width="52" height="5" rx="2" fill="#2a2a35"/>

                        <circle cx="30" cy="-32" r="15" fill="none" stroke={BRAND.primary} strokeWidth="2"/>

                        {[0, 1, 2].map((j) => (
                            <rect key={j} x="-48" y={-2 + j * 22} width="96" height="16" rx="4" fill={j === 0 ? BRAND.primary : '#2a2a35'} opacity={j === 0 ? 0.8 : 0.6}/>
                        ))}
                    </g>
                );
            })}

            {/* Analytics */}
            <g transform="translate(100, 240)" opacity={interpolate(frame, [40, 60], [0, 1], { extrapolateRight: 'clamp' })}>
                <rect x="-22" y="-18" width="44" height="36" rx="4" fill="#1a1a2e" stroke={BRAND.primary} strokeWidth="1.5"/>
                {[0, 1, 2, 3].map((i) => {
                    const h = 8 + Math.sin(frame * 0.1 + i) * 6;
                    return <rect key={i} x={-16 + i * 10} y={12 - h} width="5" height={h} rx="1" fill="url(#analytics-grad)"/>;
                })}
            </g>

            {/* Eye icon */}
            <g transform="translate(600, 240)" opacity={interpolate(frame, [50, 70], [0, 1], { extrapolateRight: 'clamp' })}>
                <ellipse cx="0" cy="0" rx="18" ry="10" fill="none" stroke={BRAND.primary} strokeWidth="2"/>
                <circle cx="0" cy="0" r="5" fill={BRAND.primary}/>
                <circle cx="0" cy="0" r="2" fill="#ffffff"/>
            </g>

            {/* Connection lines */}
            <g opacity={interpolate(frame, [60, 80], [0, 0.4], { extrapolateRight: 'clamp' })}>
                <path d="M 122 240 Q 180 260 260 200" fill="none" stroke={BRAND.primary} strokeWidth="1" strokeDasharray="4 4"/>
                <path d="M 440 200 Q 520 260 578 240" fill="none" stroke={BRAND.primary} strokeWidth="1" strokeDasharray="4 4"/>
            </g>
        </svg>
    );
};

// === SCENE 6: EMAIL AUTOMATION - Envelope to money funnel ===
const EmailAutomationSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const entryProgress = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const funnelProgress = interpolate(frame, [30, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    const emailCount = 5;

    return (
        <svg width="700" height="320" viewBox="0 0 700 320" style={{ margin: '0 auto' }}>
            <defs>
                <linearGradient id="funnel-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor={BRAND.primary} stopOpacity="0.6"/>
                    <stop offset="100%" stopColor={BRAND.secondary} stopOpacity="0.9"/>
                </linearGradient>
                <filter id="email-glow">
                    <feGaussianBlur stdDeviation="3" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>

            {/* Funnel shape */}
            <g opacity={funnelProgress}>
                <path
                    d="M 250 50 L 450 50 L 400 140 L 400 220 L 300 220 L 300 140 Z"
                    fill="none"
                    stroke={BRAND.primary}
                    strokeWidth="2"
                    strokeDasharray={400}
                    strokeDashoffset={400 * (1 - funnelProgress)}
                />
                <line x1="265" y1="85" x2="435" y2="85" stroke={BRAND.primary} strokeWidth="1" opacity="0.4"/>
                <line x1="280" y1="120" x2="420" y2="120" stroke={BRAND.primary} strokeWidth="1" opacity="0.4"/>
            </g>

            {/* Emails entering funnel */}
            {Array.from({ length: emailCount }, (_, i) => {
                const emailProgress = ((frame * 0.025 + i * 0.2) % 1);
                const x = 80 + emailProgress * 170;
                const y = 30 + emailProgress * 30 + Math.sin(emailProgress * Math.PI) * -20;
                const scale = 1 - emailProgress * 0.3;
                const opacity = emailProgress < 0.9 ? entryProgress : entryProgress * (1 - (emailProgress - 0.9) * 10);

                return (
                    <g key={i} transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity * 0.8}>
                        <rect x="-18" y="-10" width="36" height="20" rx="2" fill="#1a1a2e" stroke="#ffffff" strokeWidth="1.5"/>
                        <path d="M -18 -10 L 0 4 L 18 -10" fill="none" stroke="#ffffff" strokeWidth="1.5"/>
                    </g>
                );
            })}

            {/* Money coming out */}
            {Array.from({ length: 4 }, (_, i) => {
                const moneyProgress = interpolate(frame, [60 + i * 12, 90 + i * 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const y = 240 + moneyProgress * 50;
                const spread = (i - 1.5) * 28;

                return (
                    <g key={`money-${i}`} transform={`translate(${350 + spread}, ${y})`} opacity={moneyProgress} filter="url(#email-glow)">
                        <circle r="16" fill={BRAND.secondary} opacity="0.3"/>
                        <circle r="12" fill="none" stroke={BRAND.secondary} strokeWidth="2"/>
                        <text textAnchor="middle" dominantBaseline="central" fontSize="14" fill={BRAND.secondary} fontWeight="bold">$</text>
                    </g>
                );
            })}

            {/* Side flow lines */}
            <g opacity={entryProgress * 0.5}>
                <path d="M 30 100 Q 80 70 130 90" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="4 4" strokeDashoffset={-frame}/>
                <path d="M 30 150 Q 100 130 160 120" fill="none" stroke="#ffffff" strokeWidth="1" strokeDasharray="4 4" strokeDashoffset={-frame}/>
                <path d="M 500 100 Q 550 70 600 90" fill="none" stroke={BRAND.secondary} strokeWidth="1" strokeDasharray="4 4" strokeDashoffset={frame}/>
                <path d="M 450 150 Q 530 130 600 150" fill="none" stroke={BRAND.secondary} strokeWidth="1" strokeDasharray="4 4" strokeDashoffset={frame}/>
            </g>
        </svg>
    );
};

// === SCENE 7: PAYMENT INTEGRATION - Cards orbiting dashboard ===
const PaymentIntegrationSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const entryProgress = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const dashboardProgress = interpolate(frame, [15, 45], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    const revenueValue = Math.floor(interpolate(frame, [40, 100], [0, 12847], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

    return (
        <svg width="700" height="320" viewBox="0 0 700 320" style={{ margin: '0 auto' }}>
            <defs>
                <filter id="dashboard-glow">
                    <feGaussianBlur stdDeviation="5" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
            </defs>

            {/* Central dashboard */}
            <g transform="translate(350, 160)" opacity={dashboardProgress}>
                <rect x="-100" y="-70" width="200" height="140" rx="12" fill="#1a1a2e" stroke={BRAND.primary} strokeWidth="2" filter="url(#dashboard-glow)"/>

                <text y="-35" textAnchor="middle" fontSize="13" fill="#666666" fontFamily="'DM Sans', sans-serif">Revenue</text>
                <text y="0" textAnchor="middle" fontSize="36" fill="#ffffff" fontWeight="bold" fontFamily="'DM Sans', sans-serif">
                    ${revenueValue.toLocaleString()}
                </text>

                <g transform="translate(0, 40)">
                    {Array.from({ length: 7 }, (_, i) => {
                        const barHeight = 16 + Math.sin(frame * 0.1 + i * 0.8) * 12;
                        return (
                            <rect key={i} x={-66 + i * 20} y={-barHeight} width="14" height={barHeight} rx="2" fill={BRAND.primary} opacity={0.6 + i * 0.05}/>
                        );
                    })}
                </g>
            </g>

            {/* Orbiting payment icons */}
            {Array.from({ length: 5 }, (_, i) => {
                const orbitAngle = (frame * 0.025) + (i / 5) * Math.PI * 2;
                const orbitRadius = 150;
                const x = 350 + Math.cos(orbitAngle) * orbitRadius;
                const y = 160 + Math.sin(orbitAngle) * orbitRadius * 0.5;
                const scale = 0.8 + Math.sin(orbitAngle) * 0.2;
                const iconOpacity = entryProgress * (0.5 + Math.sin(orbitAngle) * 0.3);

                return (
                    <g key={i} transform={`translate(${x}, ${y}) scale(${scale})`} opacity={iconOpacity}>
                        <rect x="-24" y="-15" width="48" height="30" rx="4" fill="#252530" stroke={i % 2 === 0 ? BRAND.primary : BRAND.secondary} strokeWidth="1.5"/>
                        <rect x="-18" y="-8" width="16" height="3" rx="1" fill={i % 2 === 0 ? BRAND.primary : BRAND.secondary} opacity="0.6"/>
                        <rect x="-18" y="2" width="10" height="2" rx="1" fill="#444444"/>
                        <rect x="-4" y="2" width="10" height="2" rx="1" fill="#444444"/>
                        <rect x="10" y="2" width="10" height="2" rx="1" fill="#444444"/>
                    </g>
                );
            })}
        </svg>
    );
};

// === SCENE 8: LAUNCH WORKFLOWS - Rocket with milestones ===
const LaunchWorkflowsSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const entryProgress = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const rocketProgress = interpolate(frame, [20, 100], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    const rocketX = interpolate(rocketProgress, [0, 1], [80, 580]);
    const rocketY = 230 - Math.sin(rocketProgress * Math.PI) * 120;

    const milestones = [
        { x: 160, y: 220, label: 'Idea' },
        { x: 350, y: 130, label: 'Create' },
        { x: 540, y: 220, label: 'Launch' },
    ];

    return (
        <svg width="700" height="300" viewBox="0 0 700 300" style={{ margin: '0 auto' }}>
            <defs>
                <filter id="rocket-glow">
                    <feGaussianBlur stdDeviation="4" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
                <linearGradient id="trail-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor={BRAND.primary} stopOpacity="0"/>
                    <stop offset="100%" stopColor={BRAND.primary} stopOpacity="0.8"/>
                </linearGradient>
            </defs>

            {/* Curved trajectory */}
            <path
                d="M 80 230 Q 200 80 350 130 Q 500 180 620 100"
                fill="none"
                stroke="#333333"
                strokeWidth="2"
                strokeDasharray="8 8"
                opacity={entryProgress * 0.5}
            />

            {/* Rocket trail */}
            <path
                d={`M ${Math.max(80, rocketX - 120)} ${rocketY + 15} Q ${rocketX - 60} ${rocketY + 8} ${rocketX - 15} ${rocketY}`}
                fill="none"
                stroke="url(#trail-grad)"
                strokeWidth="6"
                strokeLinecap="round"
                opacity={rocketProgress * 0.6}
            />

            {/* Milestones */}
            {milestones.map((milestone, i) => {
                const milestoneProgress = interpolate(frame, [10 + i * 20, 30 + i * 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const isPassed = rocketX > milestone.x;

                return (
                    <g key={i} transform={`translate(${milestone.x}, ${milestone.y})`} opacity={milestoneProgress}>
                        <circle r="18" fill={isPassed ? BRAND.primary : '#1a1a2e'} stroke={BRAND.primary} strokeWidth="2"/>
                        <circle r="7" fill={isPassed ? '#ffffff' : BRAND.primary} opacity={isPassed ? 1 : 0.5}/>
                        <text y="32" textAnchor="middle" fontSize="13" fill={isPassed ? BRAND.primary : '#666666'} fontFamily="'DM Sans', sans-serif" fontWeight={isPassed ? '600' : '400'}>
                            {milestone.label}
                        </text>
                        {isPassed && (
                            <path d="M -5 0 L -2 3 L 5 -3" fill="none" stroke={BRAND.primary} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        )}
                    </g>
                );
            })}

            {/* Rocket */}
            <g transform={`translate(${rocketX}, ${rocketY}) rotate(${-30 + Math.sin(rocketProgress * Math.PI) * 20})`} opacity={entryProgress} filter="url(#rocket-glow)">
                <ellipse cx="0" cy="0" rx="12" ry="24" fill="#ffffff"/>
                <path d="M -8 -20 Q 0 -36 8 -20" fill={BRAND.primary}/>
                <circle cy="-6" r="5" fill="#1a1a2e" stroke={BRAND.primary} strokeWidth="1.5"/>
                <path d="M -12 12 L -20 24 L -8 20 Z" fill={BRAND.primary}/>
                <path d="M 12 12 L 20 24 L 8 20 Z" fill={BRAND.primary}/>
                <ellipse cy="28" rx="6" ry="12" fill={BRAND.secondary} opacity={0.8 + Math.sin(frame * 0.3) * 0.2}/>
                <ellipse cy="26" rx="4" ry="8" fill="#ffffff" opacity="0.6"/>
            </g>
        </svg>
    );
};

// === SCENE 9: SPEED PROMISE - Clock dissolving to money ===
const SpeedPromiseSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const entryProgress = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const transformProgress = interpolate(frame, [40, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    const handRotation = frame * 15;

    return (
        <svg width="600" height="320" viewBox="0 0 600 320" style={{ margin: '0 auto' }}>
            <defs>
                <filter id="time-glow">
                    <feGaussianBlur stdDeviation="5" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
                <radialGradient id="dissolve-grad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={BRAND.secondary} stopOpacity={transformProgress}/>
                    <stop offset="100%" stopColor={BRAND.secondary} stopOpacity="0"/>
                </radialGradient>
            </defs>

            {/* Clock (fading out) */}
            <g transform="translate(300, 150)" opacity={entryProgress * (1 - transformProgress * 0.9)}>
                <circle r="75" fill="none" stroke="#ffffff" strokeWidth="3"/>
                <circle r="66" fill="none" stroke="#333333" strokeWidth="1"/>

                {Array.from({ length: 12 }, (_, i) => {
                    const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;
                    const x1 = Math.cos(angle) * 56;
                    const y1 = Math.sin(angle) * 56;
                    const x2 = Math.cos(angle) * 66;
                    const y2 = Math.sin(angle) * 66;
                    return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffffff" strokeWidth="2"/>;
                })}

                <line x1="0" y1="0" x2={Math.cos((handRotation * Math.PI) / 180 - Math.PI / 2) * 40} y2={Math.sin((handRotation * Math.PI) / 180 - Math.PI / 2) * 40} stroke="#ffffff" strokeWidth="3" strokeLinecap="round"/>
                <line x1="0" y1="0" x2={Math.cos((handRotation * 12 * Math.PI) / 180 - Math.PI / 2) * 28} y2={Math.sin((handRotation * 12 * Math.PI) / 180 - Math.PI / 2) * 28} stroke={BRAND.primary} strokeWidth="4" strokeLinecap="round"/>
                <circle r="5" fill={BRAND.primary}/>
            </g>

            {/* Dissolve effect */}
            <circle cx="300" cy="150" r={100 * transformProgress} fill="url(#dissolve-grad)"/>

            {/* Money rain */}
            {Array.from({ length: 10 }, (_, i) => {
                const moneyDelay = 50 + i * 5;
                const moneyProgress = interpolate(frame, [moneyDelay, moneyDelay + 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const startX = 150 + (i % 4) * 100 + Math.sin(i) * 25;
                const x = startX + Math.sin(frame * 0.05 + i) * 15;
                const y = 30 + moneyProgress * 260;
                const rotation = frame * 3 + i * 30;

                return (
                    <g key={i} transform={`translate(${x}, ${y}) rotate(${rotation})`} opacity={moneyProgress * (1 - moneyProgress * 0.3)} filter="url(#time-glow)">
                        <circle r="14" fill={BRAND.secondary} opacity="0.2"/>
                        <circle r="10" fill="none" stroke={BRAND.secondary} strokeWidth="2"/>
                        <text textAnchor="middle" dominantBaseline="central" fontSize="12" fill={BRAND.secondary} fontWeight="bold">$</text>
                    </g>
                );
            })}
        </svg>
    );
};

// === SCENE 10: TARGET AUDIENCE - Coach silhouettes transforming ===
const TargetAudienceSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const entryProgress = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const transformProgress = interpolate(frame, [40, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    const figures = [
        { x: 175, label: 'Life Coach' },
        { x: 350, label: 'Creator' },
        { x: 525, label: 'Expert' },
    ];

    return (
        <svg width="700" height="320" viewBox="0 0 700 320" style={{ margin: '0 auto' }}>
            <defs>
                <filter id="figure-glow">
                    <feGaussianBlur stdDeviation="3" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
                <linearGradient id="growth-grad" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor={BRAND.primary} stopOpacity="0.2"/>
                    <stop offset="100%" stopColor={BRAND.primary} stopOpacity="0.8"/>
                </linearGradient>
            </defs>

            {/* Growth chart behind */}
            <g opacity={transformProgress * 0.4}>
                <path
                    d={`M 80 280 L 175 ${280 - transformProgress * 80} L 350 ${280 - transformProgress * 140} L 525 ${280 - transformProgress * 110} L 620 ${280 - transformProgress * 180}`}
                    fill="none"
                    stroke={BRAND.primary}
                    strokeWidth="3"
                    strokeDasharray={700}
                    strokeDashoffset={700 * (1 - transformProgress)}
                />
                <path
                    d={`M 80 280 L 175 ${280 - transformProgress * 80} L 350 ${280 - transformProgress * 140} L 525 ${280 - transformProgress * 110} L 620 ${280 - transformProgress * 180} L 620 280 Z`}
                    fill="url(#growth-grad)"
                    opacity="0.3"
                />
            </g>

            {/* Figures */}
            {figures.map((figure, i) => {
                const figureProgress = interpolate(frame, [10 + i * 12, 35 + i * 12], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const scaleUp = 1 + transformProgress * 0.12;
                const yOffset = transformProgress * -15;

                return (
                    <g key={i} transform={`translate(${figure.x}, ${170 + yOffset}) scale(${scaleUp})`} opacity={figureProgress} filter="url(#figure-glow)">
                        <circle cy="-42" r="18" fill="none" stroke={transformProgress > 0.5 ? BRAND.primary : '#ffffff'} strokeWidth="2"/>
                        <path d="M 0 -24 L 0 25" stroke={transformProgress > 0.5 ? BRAND.primary : '#ffffff'} strokeWidth="2"/>
                        <path d="M -25 -4 L 0 -12 L 25 -4" fill="none" stroke={transformProgress > 0.5 ? BRAND.primary : '#ffffff'} strokeWidth="2" strokeLinecap="round"/>
                        <path d="M 0 25 L -16 58" stroke={transformProgress > 0.5 ? BRAND.primary : '#ffffff'} strokeWidth="2" strokeLinecap="round"/>
                        <path d="M 0 25 L 16 58" stroke={transformProgress > 0.5 ? BRAND.primary : '#ffffff'} strokeWidth="2" strokeLinecap="round"/>

                        {transformProgress > 0.5 && (
                            <g transform="translate(28, -46)" opacity={transformProgress}>
                                <circle r="10" fill={BRAND.secondary}/>
                                <text textAnchor="middle" dominantBaseline="central" fontSize="12" fill="#000000" fontWeight="bold">$</text>
                            </g>
                        )}

                        <text y="78" textAnchor="middle" fontSize="13" fill={transformProgress > 0.5 ? BRAND.primary : '#888888'} fontFamily="'DM Sans', sans-serif" fontWeight={transformProgress > 0.5 ? '600' : '400'}>
                            {figure.label}
                        </text>
                    </g>
                );
            })}

            {/* Rising arrows */}
            {figures.map((figure, i) => {
                const arrowProgress = interpolate(frame, [60 + i * 8, 85 + i * 8], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                return (
                    <g key={`arrow-${i}`} transform={`translate(${figure.x}, ${70 - arrowProgress * 25})`} opacity={arrowProgress}>
                        <polygon points="0,-16 -8,0 -3,0 -3,16 3,16 3,0 8,0" fill={BRAND.primary} opacity="0.7"/>
                    </g>
                );
            })}
        </svg>
    );
};

// === SCENE 11: BRAND OUTRO - Logo with particles ===
const BrandOutroSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const entryProgress = interpolate(frame, [0, 40], [0, 1], { extrapolateRight: 'clamp' });
    const pulseScale = 1 + Math.sin(frame * 0.08) * 0.02;

    return (
        <svg width="400" height="300" viewBox="0 0 400 300" style={{ margin: '0 auto' }}>
            <defs>
                <filter id="logo-glow">
                    <feGaussianBlur stdDeviation="8" result="blur"/>
                    <feMerge>
                        <feMergeNode in="blur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
                <radialGradient id="logo-gradient" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={BRAND.primary} stopOpacity="0.4"/>
                    <stop offset="100%" stopColor={BRAND.primary} stopOpacity="0"/>
                </radialGradient>
            </defs>

            {/* Background glow */}
            <circle cx="200" cy="150" r={120 * entryProgress} fill="url(#logo-gradient)"/>

            {/* Orbiting particles */}
            {Array.from({ length: 14 }, (_, i) => {
                const angle = (frame * 0.015) + (i / 14) * Math.PI * 2;
                const radius = 100 + Math.sin(i * 2) * 15;
                const x = 200 + Math.cos(angle) * radius;
                const y = 150 + Math.sin(angle) * radius * 0.6;
                const size = 2 + (i % 3);

                return (
                    <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r={size}
                        fill={i % 2 === 0 ? BRAND.primary : BRAND.secondary}
                        opacity={entryProgress * 0.6}
                    />
                );
            })}

            {/* Central logo ring */}
            <g transform={`translate(200, 150) scale(${entryProgress * pulseScale})`} filter="url(#logo-glow)">
                <circle r="55" fill="none" stroke={BRAND.primary} strokeWidth="3" opacity="0.5"/>
                <circle r="42" fill="none" stroke={BRAND.primary} strokeWidth="2"/>
                <circle r="30" fill={BRAND.primary} opacity="0.2"/>

                <text textAnchor="middle" dominantBaseline="central" fontSize="40" fill="#ffffff" fontWeight="bold" fontFamily="'DM Sans', sans-serif">
                    S
                </text>
            </g>

            {/* Radiating lines */}
            {Array.from({ length: 8 }, (_, i) => {
                const lineAngle = (i / 8) * Math.PI * 2;
                const lineProgress = interpolate(frame, [20 + i * 3, 50 + i * 3], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const x1 = 200 + Math.cos(lineAngle) * 65;
                const y1 = 150 + Math.sin(lineAngle) * 65 * 0.6;
                const x2 = 200 + Math.cos(lineAngle) * (65 + lineProgress * 40);
                const y2 = 150 + Math.sin(lineAngle) * (65 + lineProgress * 40) * 0.6;

                return (
                    <line
                        key={i}
                        x1={x1} y1={y1} x2={x2} y2={y2}
                        stroke={BRAND.primary}
                        strokeWidth="2"
                        strokeLinecap="round"
                        opacity={lineProgress * 0.5}
                    />
                );
            })}
        </svg>
    );
};

// ============================================================================
// SCENE COMPONENTS - STANDARD LAYOUT (Text Top, SVG Below)
// ============================================================================

// Scene 1: Knowledge Trapped (Hook)
const Scene1_KnowledgeTrapped: React.FC = () => {
    const frame = useCurrentFrame();
    const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
    const textY = interpolate(frame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, rgba(26, 26, 46, 0.8) 0%, rgba(22, 33, 62, 0.6) 100%)'
            }}/>

            {/* Centered content container */}
            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '60px 0',
                zIndex: 10
            }}>
                {/* Text block */}
                <div style={{ textAlign: 'center' }}>
                    <div style={{
                        fontSize: 56,
                        fontWeight: 700,
                        fontFamily: BRAND.fontHeading,
                        color: '#ffffff',
                        opacity: textOpacity,
                        transform: `translateY(${textY}px)`
                    }}>
                        Your Knowledge Stays Trapped
                    </div>
                    <div style={{
                        fontSize: 38,
                        fontWeight: 400,
                        fontFamily: BRAND.fontHeading,
                        color: '#888888',
                        marginTop: 16,
                        opacity: interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' })
                    }}>
                        While others profit from theirs
                    </div>
                </div>

                {/* Small gap + SVG */}
                <div style={{ marginTop: 50 }}>
                    <KnowledgeTrappedSVG frame={frame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

// Scene 2: Technical Barriers (Problem)
const Scene2_TechnicalBarriers: React.FC = () => {
    const frame = useCurrentFrame();
    const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
    const textY = interpolate(frame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, rgba(45, 27, 105, 0.3) 0%, rgba(17, 153, 142, 0.2) 100%)'
            }}/>

            {/* Centered content container */}
            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '60px 0',
                zIndex: 10
            }}>
                {/* Text block */}
                <div style={{ textAlign: 'center' }}>
                    <div style={{
                        fontSize: 52,
                        fontWeight: 700,
                        fontFamily: BRAND.fontHeading,
                        color: '#ffffff',
                        opacity: textOpacity,
                        transform: `translateY(${textY}px)`
                    }}>
                        Technical Barriers Block Success
                    </div>
                    <div style={{
                        fontSize: 36,
                        fontWeight: 400,
                        fontFamily: BRAND.fontHeading,
                        color: '#888888',
                        marginTop: 16,
                        opacity: interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' })
                    }}>
                        Coding, hosting, payments, marketing...
                    </div>
                </div>

                {/* Small gap + SVG */}
                <div style={{ marginTop: 50 }}>
                    <TechnicalBarriersSVG frame={frame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

// Scene 3: Solution Reveal (with background animation)
const Scene3_SolutionReveal: React.FC = () => {
    const frame = useCurrentFrame();
    const textOpacity = interpolate(frame, [15, 40], [0, 1], { extrapolateRight: 'clamp' });
    const textScale = interpolate(frame, [15, 40], [0.85, 1], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
            {/* Animated background - Floating particles */}
            <FloatingParticlesBG frame={frame} color={BRAND.primary} />

            <div style={{
                position: 'absolute',
                inset: 0,
                background: `radial-gradient(circle at 50% 50%, ${BRAND.primary}18 0%, transparent 60%)`
            }}/>

            {/* Centered content container */}
            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '60px 0',
                zIndex: 10
            }}>
                {/* Text block */}
                <div style={{ textAlign: 'center' }}>
                    <div style={{
                        fontSize: 60,
                        fontWeight: 800,
                        fontFamily: BRAND.fontHeading,
                        color: '#ffffff',
                        opacity: textOpacity,
                        transform: `scale(${textScale})`
                    }}>
                        <span style={{ color: BRAND.primary }}>Superlinks</span> Changes Everything
                    </div>
                    <div style={{
                        fontSize: 36,
                        fontWeight: 400,
                        fontFamily: BRAND.fontHeading,
                        color: '#aaaaaa',
                        marginTop: 16,
                        opacity: interpolate(frame, [35, 55], [0, 1], { extrapolateRight: 'clamp' })
                    }}>
                        AI-powered. All-in-one. No code needed.
                    </div>
                </div>

                {/* Small gap + SVG */}
                <div style={{ marginTop: 50 }}>
                    <SolutionRevealSVG frame={frame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

// Scene 4: Content Creation (Feature)
const Scene4_ContentCreation: React.FC = () => {
    const frame = useCurrentFrame();
    const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
    const textY = interpolate(frame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(45deg, rgba(102, 126, 234, 0.15) 0%, rgba(118, 75, 162, 0.1) 100%)'
            }}/>

            {/* Centered content container */}
            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '60px 0',
                zIndex: 10
            }}>
                {/* Text block */}
                <div style={{ textAlign: 'center' }}>
                    <div style={{
                        fontSize: 54,
                        fontWeight: 700,
                        fontFamily: BRAND.fontHeading,
                        color: '#ffffff',
                        opacity: textOpacity,
                        transform: `translateY(${textY}px)`
                    }}>
                        Create Digital Products Instantly
                    </div>
                    <div style={{
                        fontSize: 34,
                        fontWeight: 400,
                        fontFamily: BRAND.fontHeading,
                        color: '#888888',
                        marginTop: 14,
                        opacity: interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' })
                    }}>
                        AI transforms knowledge into courses, PDFs, toolkits
                    </div>
                </div>

                {/* Small gap + SVG */}
                <div style={{ marginTop: 50 }}>
                    <ContentCreationSVG frame={frame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

// Scene 5: Link Bio Builder (Feature)
const Scene5_LinkBioBuilder: React.FC = () => {
    const frame = useCurrentFrame();
    const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
    const textY = interpolate(frame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `linear-gradient(135deg, ${BRAND.primary}15 0%, ${BRAND.secondary}10 100%)`
            }}/>

            {/* Centered content container */}
            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '60px 0',
                zIndex: 10
            }}>
                {/* Text block */}
                <div style={{ textAlign: 'center' }}>
                    <div style={{
                        fontSize: 52,
                        fontWeight: 700,
                        fontFamily: BRAND.fontHeading,
                        color: '#ffffff',
                        opacity: textOpacity,
                        transform: `translateY(${textY}px)`
                    }}>
                        Beautiful Link-In-Bio Pages
                    </div>
                    <div style={{
                        fontSize: 34,
                        fontWeight: 400,
                        fontFamily: BRAND.fontHeading,
                        color: '#888888',
                        marginTop: 14,
                        opacity: interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' })
                    }}>
                        Custom landing pages with built-in analytics
                    </div>
                </div>

                {/* Small gap + SVG */}
                <div style={{ marginTop: 50 }}>
                    <LinkBioBuilderSVG frame={frame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

// Scene 6: Email Automation (Feature)
const Scene6_EmailAutomation: React.FC = () => {
    const frame = useCurrentFrame();
    const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
    const textY = interpolate(frame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(225deg, rgba(131, 96, 195, 0.15) 0%, rgba(46, 191, 145, 0.1) 100%)'
            }}/>

            {/* Centered content container */}
            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '60px 0',
                zIndex: 10
            }}>
                {/* Text block */}
                <div style={{ textAlign: 'center' }}>
                    <div style={{
                        fontSize: 54,
                        fontWeight: 700,
                        fontFamily: BRAND.fontHeading,
                        color: '#ffffff',
                        opacity: textOpacity,
                        transform: `translateY(${textY}px)`
                    }}>
                        Smart Email Campaigns
                    </div>
                    <div style={{
                        fontSize: 34,
                        fontWeight: 400,
                        fontFamily: BRAND.fontHeading,
                        color: '#888888',
                        marginTop: 14,
                        opacity: interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' })
                    }}>
                        Automated sequences that convert followers to customers
                    </div>
                </div>

                {/* Small gap + SVG */}
                <div style={{ marginTop: 50 }}>
                    <EmailAutomationSVG frame={frame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

// Scene 7: Payment Integration (Feature)
const Scene7_PaymentIntegration: React.FC = () => {
    const frame = useCurrentFrame();
    const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
    const textY = interpolate(frame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
            <div style={{
                position: 'absolute',
                inset: 0,
                background: `linear-gradient(45deg, rgba(240, 147, 251, 0.1) 0%, rgba(245, 87, 108, 0.1) 100%)`
            }}/>

            {/* Centered content container */}
            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '60px 0',
                zIndex: 10
            }}>
                {/* Text block */}
                <div style={{ textAlign: 'center' }}>
                    <div style={{
                        fontSize: 52,
                        fontWeight: 700,
                        fontFamily: BRAND.fontHeading,
                        color: '#ffffff',
                        opacity: textOpacity,
                        transform: `translateY(${textY}px)`
                    }}>
                        Instant Payment Processing
                    </div>
                    <div style={{
                        fontSize: 34,
                        fontWeight: 400,
                        fontFamily: BRAND.fontHeading,
                        color: '#888888',
                        marginTop: 14,
                        opacity: interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' })
                    }}>
                        Seamless transactions with real-time dashboards
                    </div>
                </div>

                {/* Small gap + SVG */}
                <div style={{ marginTop: 50 }}>
                    <PaymentIntegrationSVG frame={frame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

// Scene 8: Launch Workflows (Feature)
const Scene8_LaunchWorkflows: React.FC = () => {
    const frame = useCurrentFrame();
    const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
    const textY = interpolate(frame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, rgba(79, 172, 254, 0.12) 0%, rgba(0, 242, 254, 0.08) 100%)'
            }}/>

            {/* Centered content container */}
            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '60px 0',
                zIndex: 10
            }}>
                {/* Text block */}
                <div style={{ textAlign: 'center' }}>
                    <div style={{
                        fontSize: 54,
                        fontWeight: 700,
                        fontFamily: BRAND.fontHeading,
                        color: '#ffffff',
                        opacity: textOpacity,
                        transform: `translateY(${textY}px)`
                    }}>
                        Smart Launch Playbooks
                    </div>
                    <div style={{
                        fontSize: 34,
                        fontWeight: 400,
                        fontFamily: BRAND.fontHeading,
                        color: '#888888',
                        marginTop: 14,
                        opacity: interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' })
                    }}>
                        AI-guided workflows from idea to income
                    </div>
                </div>

                {/* Small gap + SVG */}
                <div style={{ marginTop: 50 }}>
                    <LaunchWorkflowsSVG frame={frame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

// Scene 9: Speed Promise (Proof) - with background animation
const Scene9_SpeedPromise: React.FC = () => {
    const frame = useCurrentFrame();
    const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
    const textScale = spring({ frame, fps: 30, config: { stiffness: 150, damping: 15 } });

    return (
        <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
            {/* Animated background - Flowing lines */}
            <FlowingLinesBG frame={frame} />

            <div style={{
                position: 'absolute',
                inset: 0,
                background: `linear-gradient(45deg, ${BRAND.primary}15 0%, ${BRAND.secondary}10 100%)`
            }}/>

            {/* Centered content container */}
            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '60px 0',
                zIndex: 10
            }}>
                {/* Text block */}
                <div style={{ textAlign: 'center' }}>
                    <div style={{
                        fontSize: 64,
                        fontWeight: 800,
                        fontFamily: BRAND.fontHeading,
                        color: '#ffffff',
                        opacity: textOpacity,
                        transform: `scale(${textScale})`
                    }}>
                        Idea To Income
                    </div>
                    <div style={{
                        fontSize: 38,
                        fontWeight: 400,
                        fontFamily: BRAND.fontHeading,
                        color: BRAND.secondary,
                        marginTop: 14,
                        opacity: interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' })
                    }}>
                        In minutes, not months
                    </div>
                </div>

                {/* Small gap + SVG */}
                <div style={{ marginTop: 50 }}>
                    <SpeedPromiseSVG frame={frame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

// Scene 10: Target Audience (CTA)
const Scene10_TargetAudience: React.FC = () => {
    const frame = useCurrentFrame();
    const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
    const textY = interpolate(frame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.12) 0%, rgba(118, 75, 162, 0.08) 100%)'
            }}/>

            {/* Centered content container */}
            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '60px 0',
                zIndex: 10
            }}>
                {/* Text block */}
                <div style={{ textAlign: 'center' }}>
                    <div style={{
                        fontSize: 56,
                        fontWeight: 700,
                        fontFamily: BRAND.fontHeading,
                        color: '#ffffff',
                        opacity: textOpacity,
                        transform: `translateY(${textY}px)`
                    }}>
                        Perfect For <span style={{ color: BRAND.primary }}>Coaches</span>
                    </div>
                    <div style={{
                        fontSize: 34,
                        fontWeight: 400,
                        fontFamily: BRAND.fontHeading,
                        color: '#888888',
                        marginTop: 14,
                        opacity: interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' })
                    }}>
                        Life, business, career - turn expertise into profit
                    </div>
                </div>

                {/* Small gap + SVG */}
                <div style={{ marginTop: 50 }}>
                    <TargetAudienceSVG frame={frame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

// Scene 11: Brand Outro - with background animation
const Scene11_BrandOutro: React.FC = () => {
    const frame = useCurrentFrame();
    const logoScale = spring({ frame, fps: 30, config: { damping: 15, stiffness: 150 } });
    const textOpacity = interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' });
    const subtitleOpacity = interpolate(frame, [50, 75], [0, 1], { extrapolateRight: 'clamp' });
    const urlOpacity = interpolate(frame, [70, 90], [0, 1], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
            {/* Animated background - Geometric grid */}
            <GeometricGridBG frame={frame} />

            <div style={{
                position: 'absolute',
                inset: 0,
                background: `linear-gradient(135deg, rgba(26, 26, 46, 1) 0%, ${BRAND.primary}20 100%)`
            }}/>

            {/* Centered content container */}
            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '60px 0',
                zIndex: 10
            }}>
                {/* Text block */}
                <div style={{ textAlign: 'center' }}>
                    <div style={{
                        fontSize: 80,
                        fontWeight: 900,
                        fontFamily: BRAND.fontHeading,
                        color: BRAND.primary,
                        opacity: textOpacity,
                        transform: `scale(${logoScale})`
                    }}>
                        Superlinks
                    </div>
                    <div style={{
                        fontSize: 42,
                        fontWeight: 400,
                        fontFamily: BRAND.fontHeading,
                        color: '#ffffff',
                        marginTop: 16,
                        opacity: subtitleOpacity
                    }}>
                        Turn Your Knowledge Into Income
                    </div>
                </div>

                {/* Small gap + SVG */}
                <div style={{ marginTop: 40 }}>
                    <BrandOutroSVG frame={frame} />
                </div>

                {/* URL below SVG */}
                <div style={{ marginTop: 40, opacity: urlOpacity }}>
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
        </AbsoluteFill>
    );
};

// ============================================================================
// MAIN COMPOSITION
// ============================================================================
export const Superlinks_20260226: React.FC = () => {
    const SCENE_DURATION = 136;

    return (
        <AbsoluteFill style={{ background: BRAND.dark }}>
            {/* Scene 1: Knowledge Trapped (Hook) - 0-136 */}
            <Sequence from={0} durationInFrames={SCENE_DURATION}>
                <Scene1_KnowledgeTrapped />
            </Sequence>

            {/* Scene 2: Technical Barriers (Problem) - 136-272 */}
            <Sequence from={SCENE_DURATION} durationInFrames={SCENE_DURATION}>
                <Scene2_TechnicalBarriers />
            </Sequence>

            {/* Scene 3: Solution Reveal (with floating particles BG) - 272-408 */}
            <Sequence from={SCENE_DURATION * 2} durationInFrames={SCENE_DURATION}>
                <Scene3_SolutionReveal />
            </Sequence>

            {/* Scene 4: Content Creation (Feature) - 408-544 */}
            <Sequence from={SCENE_DURATION * 3} durationInFrames={SCENE_DURATION}>
                <Scene4_ContentCreation />
            </Sequence>

            {/* Scene 5: Link Bio Builder (Feature) - 544-680 */}
            <Sequence from={SCENE_DURATION * 4} durationInFrames={SCENE_DURATION}>
                <Scene5_LinkBioBuilder />
            </Sequence>

            {/* Scene 6: Email Automation (Feature) - 680-816 */}
            <Sequence from={SCENE_DURATION * 5} durationInFrames={SCENE_DURATION}>
                <Scene6_EmailAutomation />
            </Sequence>

            {/* Scene 7: Payment Integration (Feature) - 816-952 */}
            <Sequence from={SCENE_DURATION * 6} durationInFrames={SCENE_DURATION}>
                <Scene7_PaymentIntegration />
            </Sequence>

            {/* Scene 8: Launch Workflows (Feature) - 952-1088 */}
            <Sequence from={SCENE_DURATION * 7} durationInFrames={SCENE_DURATION}>
                <Scene8_LaunchWorkflows />
            </Sequence>

            {/* Scene 9: Speed Promise (with flowing lines BG) - 1088-1224 */}
            <Sequence from={SCENE_DURATION * 8} durationInFrames={SCENE_DURATION}>
                <Scene9_SpeedPromise />
            </Sequence>

            {/* Scene 10: Target Audience (CTA) - 1224-1360 */}
            <Sequence from={SCENE_DURATION * 9} durationInFrames={SCENE_DURATION}>
                <Scene10_TargetAudience />
            </Sequence>

            {/* Scene 11: Brand Outro (with geometric grid BG) - 1360-1500 */}
            <Sequence from={SCENE_DURATION * 10} durationInFrames={140}>
                <Scene11_BrandOutro />
            </Sequence>
        </AbsoluteFill>
    );
};

// Export duration constant
export const SUPERLINKS_20260226_DURATION = 1500; // 50 seconds @ 30fps

export default Superlinks_20260226;
