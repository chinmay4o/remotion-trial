import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, Img, staticFile } from "remotion";

// Typography: DM Sans - Google DeepMind's official font family
const BRAND = {
    name: "Google DeepMind",
    product: "Imagen",
    fontHeading: "'DM Sans', sans-serif",
    fontBody: "'DM Sans', sans-serif",
    logo: "/screenshots/deepmind-logo.svg",
    colors: {
        blue: "#4a90e2",
        orange: "#ff6b35",
        green: "#34c759",
        purple: "#af52de",
        pink: "#ff2d92",
        deepBlue: "#007aff",
        gold: "#ff9500",
        violet: "#5856d6"
    }
};

// ============================================================================
// SCENE 1: NEURAL AWAKENING (0-136 frames, ~4.5s)
// Neural network nodes materialize and connect, forming the word "IMAGEN"
// ============================================================================
const NeuralAwakeningScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Phase 1: Nodes appear (0-40)
    // Phase 2: Connections form (40-80)
    // Phase 3: IMAGEN text emerges (80-136)

    const nodeCount = 60;
    const connectionFormProgress = interpolate(frame, [40, 90], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    // Generate nodes that will form connection web
    const nodes = Array.from({ length: nodeCount }, (_, i) => {
        const angle = (i / nodeCount) * Math.PI * 2;
        const layer = Math.floor(i / 20);
        const radius = 150 + layer * 120;
        const wobble = Math.sin(frame * 0.03 + i * 0.5) * 15;
        const delay = i * 1.5;
        const nodeAppear = interpolate(frame, [delay, delay + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

        return {
            x: 960 + Math.cos(angle + frame * 0.005) * (radius + wobble),
            y: 540 + Math.sin(angle + frame * 0.005) * (radius + wobble) * 0.6,
            size: 4 + (i % 4) * 2,
            opacity: nodeAppear,
            delay
        };
    });

    // Letter positions for "IMAGEN"
    const letters = "IMAGEN".split("");

    return (
        <AbsoluteFill style={{ background: 'linear-gradient(135deg, #18191d 0%, #2a2d35 50%, #18191d 100%)' }}>
            <svg width="1920" height="1080" viewBox="0 0 1920 1080">
                <defs>
                    <filter id="neural-glow">
                        <feGaussianBlur stdDeviation="4" result="blur"/>
                        <feMerge>
                            <feMergeNode in="blur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                    <linearGradient id="connection-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={BRAND.colors.blue} stopOpacity="0.2"/>
                        <stop offset="50%" stopColor={BRAND.colors.blue} stopOpacity="0.8"/>
                        <stop offset="100%" stopColor={BRAND.colors.blue} stopOpacity="0.2"/>
                    </linearGradient>
                </defs>

                {/* Neural connections - lines between nearby nodes */}
                {nodes.map((node, i) => {
                    const nextNode = nodes[(i + 3) % nodeCount];
                    const connectionOpacity = connectionFormProgress * node.opacity * 0.4;

                    return (
                        <line
                            key={`conn-${i}`}
                            x1={node.x}
                            y1={node.y}
                            x2={node.x + (nextNode.x - node.x) * connectionFormProgress}
                            y2={node.y + (nextNode.y - node.y) * connectionFormProgress}
                            stroke={BRAND.colors.blue}
                            strokeWidth={1}
                            opacity={connectionOpacity}
                            strokeDasharray="4 2"
                            strokeDashoffset={-frame * 2}
                        />
                    );
                })}

                {/* Neural nodes */}
                {nodes.map((node, i) => (
                    <g key={`node-${i}`} opacity={node.opacity}>
                        <circle
                            cx={node.x}
                            cy={node.y}
                            r={node.size * 2}
                            fill={BRAND.colors.blue}
                            opacity={0.2}
                        />
                        <circle
                            cx={node.x}
                            cy={node.y}
                            r={node.size}
                            fill={BRAND.colors.blue}
                            filter="url(#neural-glow)"
                        />
                        <circle
                            cx={node.x}
                            cy={node.y}
                            r={node.size * 0.4}
                            fill="#ffffff"
                        />
                    </g>
                ))}

                {/* Pulsing energy flowing through network */}
                {Array.from({ length: 15 }, (_, i) => {
                    const pulseProgress = ((frame * 0.02 + i * 0.15) % 1);
                    const nodeIndex = Math.floor(pulseProgress * nodeCount);
                    const node = nodes[nodeIndex];
                    if (!node) return null;

                    return (
                        <circle
                            key={`pulse-${i}`}
                            cx={node.x}
                            cy={node.y}
                            r={12}
                            fill="#ffffff"
                            opacity={0.8 * connectionFormProgress * (1 - pulseProgress)}
                            filter="url(#neural-glow)"
                        />
                    );
                })}
            </svg>

            {/* IMAGEN text emerging from the network */}
            <div style={{
                position: 'absolute',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                display: 'flex',
                gap: 8
            }}>
                {letters.map((letter, i) => {
                    const letterDelay = i * 5;
                    const letterProgress = interpolate(frame, [75 + letterDelay, 100 + letterDelay], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                    const glowIntensity = Math.sin(frame * 0.1 + i) * 0.3 + 0.7;

                    return (
                        <div
                            key={i}
                            style={{
                                fontSize: 96,
                                fontWeight: 700,
                                fontFamily: BRAND.fontHeading,
                                color: '#ffffff',
                                opacity: letterProgress,
                                transform: `translateY(${(1 - letterProgress) * 50}px) scale(${0.5 + letterProgress * 0.5})`,
                                textShadow: `0 0 ${40 * glowIntensity}px ${BRAND.colors.blue}, 0 0 ${80 * glowIntensity}px ${BRAND.colors.blue}`,
                                letterSpacing: 8
                            }}
                        >
                            {letter}
                        </div>
                    );
                })}
            </div>
        </AbsoluteFill>
    );
};

// ============================================================================
// SCENE 2: TEXT-TO-IMAGE PIPELINE (136-272 frames, ~4.5s)
// Shows the actual pipeline: Text Input → AI Processing → Image Output
// ============================================================================
const TextToImagePipelineScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Stage timings within this scene
    const textBoxAppear = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const typingProgress = interpolate(frame, [20, 70], [0, 1], { extrapolateRight: 'clamp' });
    const processingStart = interpolate(frame, [60, 80], [0, 1], { extrapolateRight: 'clamp' });
    const processingPulse = interpolate(frame, [70, 100], [0, 1], { extrapolateRight: 'clamp' });
    const imageReveal = interpolate(frame, [90, 130], [0, 1], { extrapolateRight: 'clamp' });

    // Typewriter effect
    const fullPrompt = "A majestic sunset over mountains";
    const visibleChars = Math.floor(typingProgress * fullPrompt.length);
    const displayText = fullPrompt.substring(0, visibleChars);
    const showCursor = frame % 15 < 8 && typingProgress < 1;

    // Particles flowing from text to image
    const particleCount = 30;
    const particles = Array.from({ length: particleCount }, (_, i) => {
        const delay = 65 + i * 1.5;
        const progress = interpolate(frame, [delay, delay + 40], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
        const startX = 480;
        const endX = 1440;
        const x = startX + (endX - startX) * progress;
        const y = 400 + Math.sin(progress * Math.PI * 3 + i) * 60;
        const opacity = Math.sin(progress * Math.PI) * 0.9;

        return { x, y, opacity, size: 5 + (i % 4) * 2 };
    });

    return (
        <AbsoluteFill style={{ background: 'linear-gradient(135deg, #1a1b1f 0%, #18191d 100%)' }}>
            <svg width="1920" height="1080" viewBox="0 0 1920 1080">
                <defs>
                    <filter id="box-glow">
                        <feGaussianBlur stdDeviation="6"/>
                        <feMerge>
                            <feMergeNode in="blur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                    <linearGradient id="flow-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={BRAND.colors.blue}/>
                        <stop offset="50%" stopColor="#ffffff"/>
                        <stop offset="100%" stopColor={BRAND.colors.green}/>
                    </linearGradient>
                    <linearGradient id="image-fill" x1="0%" y1="100%" x2="0%" y2="0%">
                        <stop offset="0%" stopColor="#ff6b6b"/>
                        <stop offset="30%" stopColor="#feca57"/>
                        <stop offset="70%" stopColor="#48dbfb"/>
                        <stop offset="100%" stopColor="#1a1a2e"/>
                    </linearGradient>
                </defs>

                {/* LEFT: Text Input Box */}
                <g opacity={textBoxAppear} transform={`translate(${interpolate(textBoxAppear, [0, 1], [-100, 0])}, 0)`}>
                    {/* Box shadow */}
                    <rect x="165" y="305" width="350" height="200" rx="16" fill={BRAND.colors.blue} opacity="0.2" filter="url(#box-glow)"/>
                    {/* Main box */}
                    <rect x="160" y="300" width="350" height="200" rx="16" fill="#1a1a2e" stroke={BRAND.colors.blue} strokeWidth="2"/>
                    {/* Header */}
                    <rect x="160" y="300" width="350" height="45" rx="16" fill={BRAND.colors.blue} opacity="0.15"/>
                    <circle cx="185" cy="322" r="6" fill="#ff5f56"/>
                    <circle cx="205" cy="322" r="6" fill="#ffbd2e"/>
                    <circle cx="225" cy="322" r="6" fill="#27ca40"/>
                    <text x="335" y="328" textAnchor="middle" fontSize="14" fill="#888" fontFamily={BRAND.fontBody}>
                        Text Prompt
                    </text>
                    {/* Typing text */}
                    <text x="185" y="400" fontSize="18" fill="#ffffff" fontFamily={BRAND.fontBody}>
                        {displayText}{showCursor ? '|' : ''}
                    </text>
                    {/* Text input indicator */}
                    <rect x="180" y="430" width={300 * typingProgress} height="3" rx="1.5" fill={BRAND.colors.blue} opacity="0.6"/>
                </g>

                {/* CENTER: AI Processing Brain */}
                <g opacity={processingStart}>
                    {/* Outer pulsing rings */}
                    {[1, 2, 3].map(ring => {
                        const ringProgress = ((frame * 0.03 + ring * 0.33) % 1);
                        const radius = 50 + ringProgress * 80;
                        return (
                            <circle
                                key={ring}
                                cx="960"
                                cy="400"
                                r={radius * processingPulse}
                                fill="none"
                                stroke={BRAND.colors.blue}
                                strokeWidth={3 * (1 - ringProgress)}
                                opacity={(1 - ringProgress) * 0.6}
                            />
                        );
                    })}

                    {/* Central processing core */}
                    <circle cx="960" cy="400" r={60 * processingPulse} fill={BRAND.colors.blue} opacity="0.2"/>
                    <circle cx="960" cy="400" r={45 * processingPulse} fill="#1a1a2e" stroke={BRAND.colors.blue} strokeWidth="3"/>

                    {/* Rotating processing indicator */}
                    <g transform={`rotate(${frame * 3}, 960, 400)`}>
                        {[0, 90, 180, 270].map(angle => (
                            <circle
                                key={angle}
                                cx={960 + Math.cos(angle * Math.PI / 180) * 30}
                                cy={400 + Math.sin(angle * Math.PI / 180) * 30}
                                r="6"
                                fill="#ffffff"
                                opacity={0.5 + Math.sin(frame * 0.1 + angle) * 0.3}
                            />
                        ))}
                    </g>

                    {/* AI Brain icon representation */}
                    <text x="960" y="410" textAnchor="middle" fontSize="36" fill="#ffffff" opacity={processingPulse}>
                        🧠
                    </text>
                </g>

                {/* Flowing particles from text to processing to image */}
                {particles.map((p, i) => (
                    <circle
                        key={i}
                        cx={p.x}
                        cy={p.y}
                        r={p.size}
                        fill={i % 2 === 0 ? BRAND.colors.blue : '#ffffff'}
                        opacity={p.opacity}
                        filter="url(#box-glow)"
                    />
                ))}

                {/* Flow arrows */}
                <path
                    d={`M 520 400 Q 720 ${380 + Math.sin(frame * 0.1) * 20} 900 400`}
                    fill="none"
                    stroke={BRAND.colors.blue}
                    strokeWidth="2"
                    strokeDasharray="12 6"
                    strokeDashoffset={-frame * 3}
                    opacity={processingStart * 0.7}
                />
                <path
                    d={`M 1020 400 Q 1220 ${420 - Math.sin(frame * 0.1) * 20} 1400 400`}
                    fill="none"
                    stroke={BRAND.colors.green}
                    strokeWidth="2"
                    strokeDasharray="12 6"
                    strokeDashoffset={-frame * 3}
                    opacity={imageReveal * 0.7}
                />

                {/* RIGHT: Generated Image Output */}
                <g opacity={imageReveal} transform={`translate(${interpolate(imageReveal, [0, 1], [100, 0])}, 0)`}>
                    {/* Image frame shadow */}
                    <rect x="1415" y="305" width="350" height="200" rx="16" fill={BRAND.colors.green} opacity="0.2" filter="url(#box-glow)"/>
                    {/* Image frame */}
                    <rect x="1410" y="300" width="350" height="200" rx="16" fill="#1a1a2e" stroke={BRAND.colors.green} strokeWidth="2"/>

                    {/* Generated "sunset over mountains" image representation */}
                    <clipPath id="image-clip">
                        <rect x="1420" y="310" width="330" height="180" rx="12"/>
                    </clipPath>
                    <g clipPath="url(#image-clip)">
                        {/* Sky gradient */}
                        <rect x="1420" y="310" width="330" height="180" fill="url(#image-fill)" opacity={imageReveal}/>

                        {/* Sun */}
                        <circle cx="1585" cy="360" r={30 * imageReveal} fill="#feca57" opacity="0.9"/>
                        <circle cx="1585" cy="360" r={40 * imageReveal} fill="#feca57" opacity="0.3"/>

                        {/* Mountains */}
                        <polygon
                            points="1420,490 1500,380 1580,490"
                            fill="#2d3436"
                            opacity={imageReveal}
                        />
                        <polygon
                            points="1520,490 1620,350 1720,490"
                            fill="#1a1a2e"
                            opacity={imageReveal}
                        />
                        <polygon
                            points="1600,490 1680,400 1750,490"
                            fill="#2d3436"
                            opacity={imageReveal}
                        />
                    </g>

                    {/* Quality badge */}
                    <g opacity={imageReveal}>
                        <rect x="1670" y="320" width="70" height="24" rx="4" fill={BRAND.colors.green}/>
                        <text x="1705" y="337" textAnchor="middle" fontSize="12" fill="#ffffff" fontWeight="bold" fontFamily={BRAND.fontBody}>
                            2K HDR
                        </text>
                    </g>
                </g>

                {/* Arrow indicators */}
                <polygon points="510,395 525,400 510,405" fill={BRAND.colors.blue} opacity={processingStart * 0.8}/>
                <polygon points="1400,395 1415,400 1400,405" fill={BRAND.colors.green} opacity={imageReveal * 0.8}/>
            </svg>

            {/* Headline */}
            <div style={{
                position: 'absolute',
                left: '50%',
                top: '72%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
            }}>
                <div style={{
                    fontSize: 56,
                    fontWeight: 600,
                    fontFamily: BRAND.fontHeading,
                    color: '#ffffff',
                    opacity: interpolate(frame, [5, 25], [0, 1], { extrapolateRight: 'clamp' })
                }}>
                    From Simple Words...
                </div>
            </div>
        </AbsoluteFill>
    );
};

// ============================================================================
// SCENE 3: DIFFUSION PROCESS (272-408 frames, ~4.5s)
// Visualizes the diffusion model: noise gradually becoming a clear image
// ============================================================================
const DiffusionProcessScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Diffusion iterations - noise to clarity
    const diffusionSteps = 8;
    const currentStep = Math.floor(interpolate(frame, [10, 120], [0, diffusionSteps], { extrapolateRight: 'clamp' }));
    const stepProgress = interpolate(frame, [10, 120], [0, 1], { extrapolateRight: 'clamp' });

    // Generate noise particles that gradually organize into a landscape
    const particleCount = 400;
    const particles = Array.from({ length: particleCount }, (_, i) => {
        const row = Math.floor(i / 20);
        const col = i % 20;

        // Final organized position (landscape)
        const finalX = 560 + col * 40;
        const finalY = 240 + row * 30;

        // Initial chaotic position
        const chaos = 1 - stepProgress;
        const noiseX = Math.sin(i * 0.5 + frame * 0.02) * 200 * chaos;
        const noiseY = Math.cos(i * 0.3 + frame * 0.015) * 150 * chaos;

        const x = finalX + noiseX;
        const y = finalY + noiseY;

        // Color transitions from gray noise to landscape colors
        const isMountain = row >= 8 && row < 15;
        const isGround = row >= 15;

        let finalColor = '#48dbfb'; // sky blue
        if (isMountain) finalColor = '#2d3436';
        if (isGround) finalColor = '#27ae60';

        const grayValue = 80 + Math.random() * 80;
        const noiseColor = `rgb(${grayValue}, ${grayValue}, ${grayValue})`;

        return { x, y, noiseColor, finalColor, stepProgress };
    });

    // Step indicators
    const steps = Array.from({ length: diffusionSteps }, (_, i) => ({
        label: `Step ${i + 1}`,
        active: i <= currentStep
    }));

    return (
        <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 50%, #2a2d35 0%, #18191d 100%)' }}>
            <svg width="1920" height="1080" viewBox="0 0 1920 1080">
                <defs>
                    <filter id="diffusion-glow">
                        <feGaussianBlur stdDeviation="3"/>
                    </filter>
                </defs>

                {/* Main diffusion visualization area */}
                <rect x="510" y="200" width="900" height="550" rx="20" fill="#1a1a2e" stroke={BRAND.colors.blue} strokeWidth="2" opacity="0.5"/>

                {/* Diffusing particles */}
                {particles.map((p, i) => {
                    const size = 15 - stepProgress * 8;
                    const opacity = 0.6 + stepProgress * 0.3;

                    // Interpolate color based on progress
                    const useColor = stepProgress > 0.7 ? p.finalColor : p.noiseColor;

                    return (
                        <rect
                            key={i}
                            x={p.x - size/2}
                            y={p.y - size/2}
                            width={size}
                            height={size}
                            fill={useColor}
                            opacity={opacity}
                            rx={stepProgress * 4}
                        />
                    );
                })}

                {/* Clarity wave sweeping across */}
                <rect
                    x={510}
                    y={200}
                    width={900 * stepProgress}
                    height={550}
                    fill={BRAND.colors.blue}
                    opacity={0.1}
                />
                <line
                    x1={510 + 900 * stepProgress}
                    y1={200}
                    x2={510 + 900 * stepProgress}
                    y2={750}
                    stroke={BRAND.colors.blue}
                    strokeWidth="4"
                    opacity={stepProgress < 0.95 ? 0.8 : 0}
                    filter="url(#diffusion-glow)"
                />

                {/* Step progress indicators at bottom */}
                {steps.map((step, i) => {
                    const stepX = 560 + i * 100;
                    const isActive = i <= currentStep;
                    const isCurrent = i === currentStep;

                    return (
                        <g key={i}>
                            <circle
                                cx={stepX}
                                cy={820}
                                r={isCurrent ? 18 : 12}
                                fill={isActive ? BRAND.colors.blue : '#333'}
                                opacity={isActive ? 1 : 0.4}
                            />
                            <text
                                x={stepX}
                                y={825}
                                textAnchor="middle"
                                fontSize="10"
                                fill="#ffffff"
                                fontFamily={BRAND.fontBody}
                            >
                                {i + 1}
                            </text>
                            {i < steps.length - 1 && (
                                <line
                                    x1={stepX + 15}
                                    y1={820}
                                    x2={stepX + 85}
                                    y2={820}
                                    stroke={i < currentStep ? BRAND.colors.blue : '#333'}
                                    strokeWidth="2"
                                />
                            )}
                        </g>
                    );
                })}

                {/* Label */}
                <text x="960" y="870" textAnchor="middle" fontSize="16" fill="#888" fontFamily={BRAND.fontBody}>
                    Diffusion Iterations
                </text>
            </svg>

            {/* Headline */}
            <div style={{
                position: 'absolute',
                left: '50%',
                top: '12%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
            }}>
                <div style={{
                    fontSize: 56,
                    fontWeight: 600,
                    fontFamily: BRAND.fontHeading,
                    color: '#ffffff',
                    opacity: interpolate(frame, [5, 25], [0, 1], { extrapolateRight: 'clamp' })
                }}>
                    ...To Stunning Reality
                </div>
            </div>
        </AbsoluteFill>
    );
};

// ============================================================================
// SCENE 4: SPEED REVOLUTION (408-544 frames, ~4.5s)
// Split comparison showing old slow generation vs new 10x faster
// ============================================================================
const SpeedRevolutionScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Progress bars racing
    const slowProgress = interpolate(frame, [20, 130], [0, 0.3], { extrapolateRight: 'clamp' });
    const fastProgress = interpolate(frame, [20, 60], [0, 1], { extrapolateRight: 'clamp' });

    // Counter animation
    const speedMultiplier = interpolate(frame, [50, 90], [1, 10], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ background: 'linear-gradient(135deg, #18191d 0%, #1a1b1f 100%)' }}>
            <svg width="1920" height="1080" viewBox="0 0 1920 1080">
                <defs>
                    <filter id="speed-glow">
                        <feGaussianBlur stdDeviation="8"/>
                        <feMerge>
                            <feMergeNode in="blur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                    <linearGradient id="fast-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor={BRAND.colors.orange}/>
                        <stop offset="100%" stopColor="#ff9500"/>
                    </linearGradient>
                    <linearGradient id="slow-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#666"/>
                        <stop offset="100%" stopColor="#888"/>
                    </linearGradient>
                </defs>

                {/* LEFT SIDE: Old/Slow Progress */}
                <g opacity={interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' })}>
                    <text x="480" y="280" textAnchor="middle" fontSize="24" fill="#888" fontFamily={BRAND.fontBody}>
                        Traditional
                    </text>

                    {/* Slow progress bar track */}
                    <rect x="230" y="320" width="500" height="40" rx="20" fill="#222"/>
                    {/* Slow progress bar fill */}
                    <rect x="230" y="320" width={500 * slowProgress} height="40" rx="20" fill="url(#slow-gradient)"/>

                    {/* Percentage */}
                    <text x="480" y="400" textAnchor="middle" fontSize="32" fill="#888" fontFamily={BRAND.fontBody}>
                        {Math.round(slowProgress * 100)}%
                    </text>

                    {/* Waiting indicator */}
                    <g transform={`rotate(${frame * 2}, 480, 500)`}>
                        <circle cx="480" cy="460" r="8" fill="#666"/>
                    </g>
                    <text x="480" y="560" textAnchor="middle" fontSize="18" fill="#666" fontFamily={BRAND.fontBody}>
                        Still processing...
                    </text>
                </g>

                {/* Divider */}
                <line x1="960" y1="200" x2="960" y2="700" stroke="#333" strokeWidth="2" strokeDasharray="10 5"/>
                <text x="960" y="750" textAnchor="middle" fontSize="20" fill="#666" fontFamily={BRAND.fontBody}>
                    VS
                </text>

                {/* RIGHT SIDE: New/Fast Progress with Imagen */}
                <g opacity={interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' })}>
                    <text x="1440" y="280" textAnchor="middle" fontSize="24" fill={BRAND.colors.orange} fontFamily={BRAND.fontBody} fontWeight="600">
                        Imagen Ultra-Fast
                    </text>

                    {/* Fast progress bar track */}
                    <rect x="1190" y="320" width="500" height="40" rx="20" fill="#222"/>
                    {/* Fast progress bar fill with glow */}
                    <rect x="1190" y="320" width={500 * fastProgress} height="40" rx="20" fill="url(#fast-gradient)" filter="url(#speed-glow)"/>

                    {/* Percentage */}
                    <text x="1440" y="400" textAnchor="middle" fontSize="32" fill={BRAND.colors.orange} fontFamily={BRAND.fontBody} fontWeight="bold">
                        {Math.round(fastProgress * 100)}%
                    </text>

                    {/* Checkmark when complete */}
                    {fastProgress >= 1 && (
                        <g opacity={interpolate(frame, [60, 70], [0, 1], { extrapolateRight: 'clamp' })}>
                            <circle cx="1440" cy="500" r="40" fill={BRAND.colors.green} opacity="0.2"/>
                            <circle cx="1440" cy="500" r="30" fill={BRAND.colors.green}/>
                            <text x="1440" y="510" textAnchor="middle" fontSize="24" fill="#ffffff">✓</text>
                            <text x="1440" y="560" textAnchor="middle" fontSize="18" fill={BRAND.colors.green} fontFamily={BRAND.fontBody}>
                                Complete!
                            </text>
                        </g>
                    )}
                </g>

                {/* Speed trails */}
                {Array.from({ length: 20 }, (_, i) => {
                    const y = 300 + i * 25;
                    const delay = i * 2;
                    const trailProgress = interpolate(frame, [delay + 30, delay + 50], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                    const length = 100 + (i % 4) * 50;

                    return (
                        <rect
                            key={i}
                            x={1000 + trailProgress * 600}
                            y={y}
                            width={length}
                            height={3}
                            fill={BRAND.colors.orange}
                            opacity={(1 - trailProgress) * 0.6}
                        />
                    );
                })}
            </svg>

            {/* Main Headline with Counter */}
            <div style={{
                position: 'absolute',
                left: '50%',
                top: '85%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
            }}>
                <div style={{
                    fontSize: 80,
                    fontWeight: 800,
                    fontFamily: BRAND.fontHeading,
                    color: BRAND.colors.orange,
                    opacity: interpolate(frame, [40, 60], [0, 1], { extrapolateRight: 'clamp' }),
                    textShadow: `0 0 60px ${BRAND.colors.orange}`,
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'center',
                    gap: 16
                }}>
                    <span style={{ fontSize: 120 }}>{Math.round(speedMultiplier)}</span>
                    <span>x FASTER</span>
                </div>
            </div>
        </AbsoluteFill>
    );
};

// ============================================================================
// SCENE 5: RESOLUTION CLARITY (544-680 frames, ~4.5s)
// Zoom into pixelated image that sharpens to 2K clarity
// ============================================================================
const ResolutionClarityScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Zoom and sharpen progress
    const zoomLevel = interpolate(frame, [20, 100], [1, 2.5], { extrapolateRight: 'clamp' });
    const clarityProgress = interpolate(frame, [30, 110], [0, 1], { extrapolateRight: 'clamp' });

    // Pixel size shrinks as clarity increases
    const pixelSize = interpolate(clarityProgress, [0, 1], [40, 2]);

    // Generate pixel grid for the image
    const cols = Math.ceil(800 / pixelSize);
    const rows = Math.ceil(500 / pixelSize);
    const pixels = [];

    for (let row = 0; row < Math.min(rows, 50); row++) {
        for (let col = 0; col < Math.min(cols, 50); col++) {
            const x = 560 + col * pixelSize;
            const y = 290 + row * pixelSize;

            // Simulate a flower image with color zones
            const centerX = 960;
            const centerY = 540;
            const distFromCenter = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));

            let color = '#27ae60'; // green background
            if (distFromCenter < 150) {
                color = '#e74c3c'; // red center (flower)
            } else if (distFromCenter < 250) {
                color = '#f39c12'; // orange petals
            }

            pixels.push({ x, y, color, size: pixelSize });
        }
    }

    return (
        <AbsoluteFill style={{ background: 'linear-gradient(180deg, #18191d 0%, #1a1b1f 100%)' }}>
            <svg width="1920" height="1080" viewBox="0 0 1920 1080">
                <defs>
                    <filter id="sharp-glow">
                        <feGaussianBlur stdDeviation="2"/>
                    </filter>
                    <clipPath id="image-area">
                        <rect x="560" y="290" width="800" height="500" rx="16"/>
                    </clipPath>
                </defs>

                {/* Image frame */}
                <rect x="555" y="285" width="810" height="510" rx="20" fill="none" stroke={BRAND.colors.green} strokeWidth="3" opacity="0.5"/>

                {/* Zoom indicator */}
                <g transform={`translate(960, 540) scale(${zoomLevel})`} clipPath="url(#image-area)">
                    {/* Pixelated/Sharp image representation */}
                    {pixels.slice(0, 500).map((pixel, i) => (
                        <rect
                            key={i}
                            x={pixel.x - 960}
                            y={pixel.y - 540}
                            width={pixel.size}
                            height={pixel.size}
                            fill={pixel.color}
                            opacity={0.9}
                        />
                    ))}
                </g>

                {/* Sharpness scan line */}
                <rect
                    x={560}
                    y={290}
                    width={800 * clarityProgress}
                    height={500}
                    fill={BRAND.colors.green}
                    opacity={0.1}
                />
                <line
                    x1={560 + 800 * clarityProgress}
                    y1={290}
                    x2={560 + 800 * clarityProgress}
                    y2={790}
                    stroke={BRAND.colors.green}
                    strokeWidth="4"
                    opacity={clarityProgress < 0.98 ? 0.9 : 0}
                    filter="url(#sharp-glow)"
                />

                {/* Resolution indicator */}
                <g opacity={interpolate(frame, [80, 100], [0, 1], { extrapolateRight: 'clamp' })}>
                    <rect x="1280" y="310" width="80" height="30" rx="6" fill={BRAND.colors.green}/>
                    <text x="1320" y="330" textAnchor="middle" fontSize="14" fill="#ffffff" fontWeight="bold" fontFamily={BRAND.fontBody}>
                        2K
                    </text>
                </g>

                {/* Magnifying glass indicator */}
                <g transform={`translate(1400, 700)`} opacity={interpolate(frame, [10, 30], [0, 1], { extrapolateRight: 'clamp' })}>
                    <circle r="50" fill="none" stroke={BRAND.colors.green} strokeWidth="3"/>
                    <line x1="35" y1="35" x2="70" y2="70" stroke={BRAND.colors.green} strokeWidth="6" strokeLinecap="round"/>
                    <text y="10" textAnchor="middle" fontSize="28" fill="#ffffff">
                        {Math.round(zoomLevel * 100)}%
                    </text>
                </g>

                {/* Before/After labels */}
                <text x="600" y="270" fontSize="18" fill="#888" fontFamily={BRAND.fontBody}>
                    {clarityProgress < 0.5 ? "Pixelated" : "Crystal Clear"}
                </text>
            </svg>

            {/* Headline */}
            <div style={{
                position: 'absolute',
                left: '50%',
                top: '90%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
            }}>
                <div style={{
                    fontSize: 56,
                    fontWeight: 700,
                    fontFamily: BRAND.fontHeading,
                    color: BRAND.colors.green,
                    opacity: interpolate(frame, [10, 30], [0, 1], { extrapolateRight: 'clamp' }),
                    textShadow: `0 0 40px ${BRAND.colors.green}`
                }}>
                    Exceptional Clarity
                </div>
            </div>
        </AbsoluteFill>
    );
};

// ============================================================================
// SCENE 6: VISION REALIZATION (680-816 frames, ~4.5s)
// Same prompt generating different art styles, morphing between them
// ============================================================================
const VisionRealizationScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Style transition phases
    const styles = [
        { name: 'Photorealistic', color: '#3498db', icon: '📷' },
        { name: 'Impressionist', color: '#9b59b6', icon: '🎨' },
        { name: 'Digital Art', color: '#e74c3c', icon: '💻' },
        { name: 'Watercolor', color: '#1abc9c', icon: '🖌️' }
    ];

    const currentStyleIndex = Math.floor((frame / 30) % styles.length);

    // Palette wheel rotation
    const wheelRotation = frame * 1.5;

    return (
        <AbsoluteFill style={{ background: 'conic-gradient(from 0deg at 50% 50%, #18191d 0%, #2a2d35 25%, #18191d 50%, #2a2d35 75%, #18191d 100%)' }}>
            <svg width="1920" height="1080" viewBox="0 0 1920 1080">
                <defs>
                    <filter id="style-glow">
                        <feGaussianBlur stdDeviation="6"/>
                        <feMerge>
                            <feMergeNode in="blur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>

                {/* Central rotating color wheel */}
                <g transform={`rotate(${wheelRotation}, 960, 500)`}>
                    {Array.from({ length: 24 }, (_, i) => {
                        const angle = (i / 24) * 360;
                        const hue = (angle + frame) % 360;
                        const innerRadius = 120;
                        const outerRadius = 280;

                        const x1 = 960 + Math.cos((angle * Math.PI) / 180) * innerRadius;
                        const y1 = 500 + Math.sin((angle * Math.PI) / 180) * innerRadius;
                        const x2 = 960 + Math.cos((angle * Math.PI) / 180) * outerRadius;
                        const y2 = 500 + Math.sin((angle * Math.PI) / 180) * outerRadius;

                        return (
                            <line
                                key={i}
                                x1={x1}
                                y1={y1}
                                x2={x2}
                                y2={y2}
                                stroke={`hsl(${hue}, 70%, 50%)`}
                                strokeWidth="20"
                                strokeLinecap="round"
                                opacity="0.7"
                            />
                        );
                    })}
                </g>

                {/* Center prompt display */}
                <circle cx="960" cy="500" r="100" fill="#18191d" stroke="#ffffff" strokeWidth="2"/>
                <text x="960" y="490" textAnchor="middle" fontSize="14" fill="#888" fontFamily={BRAND.fontBody}>
                    Prompt:
                </text>
                <text x="960" y="515" textAnchor="middle" fontSize="12" fill="#ffffff" fontFamily={BRAND.fontBody}>
                    "Mountain Landscape"
                </text>

                {/* Style samples orbiting */}
                {styles.map((style, i) => {
                    const orbitAngle = ((i / styles.length) * 360 + frame * 0.8) * (Math.PI / 180);
                    const orbitRadius = 350;
                    const x = 960 + Math.cos(orbitAngle) * orbitRadius;
                    const y = 500 + Math.sin(orbitAngle) * orbitRadius * 0.6;
                    const isActive = i === currentStyleIndex;
                    const scale = isActive ? 1.3 : 1;

                    return (
                        <g key={i} transform={`translate(${x}, ${y}) scale(${scale})`}>
                            {/* Style card */}
                            <rect
                                x={-70}
                                y={-50}
                                width={140}
                                height={100}
                                rx={12}
                                fill="#1a1a2e"
                                stroke={style.color}
                                strokeWidth={isActive ? 4 : 2}
                                filter={isActive ? "url(#style-glow)" : undefined}
                            />
                            {/* Style representation */}
                            <text y={-5} textAnchor="middle" fontSize="36">
                                {style.icon}
                            </text>
                            <text y={35} textAnchor="middle" fontSize="12" fill={style.color} fontFamily={BRAND.fontBody} fontWeight="600">
                                {style.name}
                            </text>

                            {/* Active indicator */}
                            {isActive && (
                                <circle
                                    cx={0}
                                    cy={-65}
                                    r={8}
                                    fill={style.color}
                                />
                            )}
                        </g>
                    );
                })}

                {/* Brush stroke transitions */}
                {Array.from({ length: 8 }, (_, i) => {
                    const delay = i * 8;
                    const progress = interpolate(frame, [delay, delay + 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                    const startAngle = (i / 8) * Math.PI * 2;
                    const startX = 960 + Math.cos(startAngle) * 100;
                    const startY = 500 + Math.sin(startAngle) * 100;
                    const endX = 960 + Math.cos(startAngle) * (300 + progress * 100);
                    const endY = 500 + Math.sin(startAngle) * (300 + progress * 100) * 0.6;

                    return (
                        <line
                            key={i}
                            x1={startX}
                            y1={startY}
                            x2={endX}
                            y2={endY}
                            stroke={styles[i % styles.length].color}
                            strokeWidth={4 * (1 - progress)}
                            strokeLinecap="round"
                            opacity={0.6 * (1 - progress)}
                        />
                    );
                })}
            </svg>

            {/* Headline */}
            <div style={{
                position: 'absolute',
                left: '50%',
                top: '92%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
            }}>
                <div style={{
                    fontSize: 52,
                    fontWeight: 600,
                    fontFamily: BRAND.fontHeading,
                    color: '#ffffff',
                    opacity: interpolate(frame, [5, 25], [0, 1], { extrapolateRight: 'clamp' })
                }}>
                    Realize Your Vision
                </div>
            </div>
        </AbsoluteFill>
    );
};

// ============================================================================
// SCENE 7: INTEGRATION POWER (816-952 frames, ~4.5s)
// Hub with connected platforms, data flowing between them
// ============================================================================
const IntegrationPowerScene: React.FC = () => {
    const frame = useCurrentFrame();

    const platforms = [
        { name: 'Cartwheel', icon: '🎡', angle: 0, color: '#e74c3c' },
        { name: 'Viggle', icon: '🎵', angle: 72, color: '#9b59b6' },
        { name: 'Vertex AI', icon: '⚡', angle: 144, color: '#3498db' },
        { name: 'Cloud', icon: '☁️', angle: 216, color: '#1abc9c' },
        { name: 'Studio', icon: '🎬', angle: 288, color: '#f39c12' }
    ];

    const hubPulse = 1 + Math.sin(frame * 0.1) * 0.05;

    return (
        <AbsoluteFill style={{ background: 'linear-gradient(225deg, #18191d 0%, #1a1b1f 100%)' }}>
            <svg width="1920" height="1080" viewBox="0 0 1920 1080">
                <defs>
                    <filter id="hub-glow">
                        <feGaussianBlur stdDeviation="10"/>
                        <feMerge>
                            <feMergeNode in="blur"/>
                            <feMergeNode in="blur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>

                {/* Central Imagen Hub */}
                <g transform={`translate(960, 480) scale(${hubPulse})`}>
                    {/* Outer glow ring */}
                    <circle r="120" fill={BRAND.colors.deepBlue} opacity="0.15" filter="url(#hub-glow)"/>
                    {/* Main hub circle */}
                    <circle r="90" fill="#1a1a2e" stroke={BRAND.colors.deepBlue} strokeWidth="4"/>
                    {/* Inner accent */}
                    <circle r="70" fill="none" stroke={BRAND.colors.deepBlue} strokeWidth="1" opacity="0.5"/>
                    {/* Logo placeholder */}
                    <text y="10" textAnchor="middle" fontSize="48" fill="#ffffff">🖼️</text>
                    <text y="50" textAnchor="middle" fontSize="14" fill={BRAND.colors.deepBlue} fontFamily={BRAND.fontBody} fontWeight="600">
                        IMAGEN
                    </text>
                </g>

                {/* Connection lines and platforms */}
                {platforms.map((platform, i) => {
                    const delay = i * 15;
                    const appearProgress = interpolate(frame, [delay, delay + 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                    const angle = ((platform.angle + frame * 0.3) * Math.PI) / 180;
                    const radius = 300;
                    const x = 960 + Math.cos(angle) * radius;
                    const y = 480 + Math.sin(angle) * radius * 0.65;

                    return (
                        <g key={i} opacity={appearProgress}>
                            {/* Connection line */}
                            <line
                                x1="960"
                                y1="480"
                                x2={960 + (x - 960) * appearProgress}
                                y2={480 + (y - 480) * appearProgress}
                                stroke={platform.color}
                                strokeWidth="3"
                                strokeDasharray="10 5"
                                strokeDashoffset={-frame * 2}
                                opacity="0.6"
                            />

                            {/* Data packets flowing */}
                            {Array.from({ length: 3 }, (_, j) => {
                                const packetProgress = ((frame * 0.03 + j * 0.33 + i * 0.1) % 1);
                                const px = 960 + (x - 960) * packetProgress;
                                const py = 480 + (y - 480) * packetProgress;

                                return (
                                    <circle
                                        key={j}
                                        cx={px}
                                        cy={py}
                                        r="6"
                                        fill={platform.color}
                                        opacity={Math.sin(packetProgress * Math.PI) * 0.9}
                                    />
                                );
                            })}

                            {/* Platform node */}
                            <g transform={`translate(${x}, ${y})`}>
                                <circle r="55" fill="#1a1a2e" stroke={platform.color} strokeWidth="3"/>
                                <circle r="45" fill="none" stroke={platform.color} strokeWidth="1" opacity="0.3"/>
                                <text y="8" textAnchor="middle" fontSize="32">{platform.icon}</text>
                                <text y="85" textAnchor="middle" fontSize="14" fill={platform.color} fontFamily={BRAND.fontBody} fontWeight="500">
                                    {platform.name}
                                </text>
                            </g>
                        </g>
                    );
                })}

                {/* Orbiting data indicators */}
                {Array.from({ length: 20 }, (_, i) => {
                    const orbitAngle = ((i / 20) * 360 + frame * 1.5) * (Math.PI / 180);
                    const orbitRadius = 200;
                    const ox = 960 + Math.cos(orbitAngle) * orbitRadius;
                    const oy = 480 + Math.sin(orbitAngle) * orbitRadius * 0.65;

                    return (
                        <circle
                            key={i}
                            cx={ox}
                            cy={oy}
                            r="4"
                            fill={BRAND.colors.deepBlue}
                            opacity={0.5 + Math.sin(frame * 0.1 + i) * 0.3}
                        />
                    );
                })}
            </svg>

            {/* Headline */}
            <div style={{
                position: 'absolute',
                left: '50%',
                top: '90%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
            }}>
                <div style={{
                    fontSize: 52,
                    fontWeight: 600,
                    fontFamily: BRAND.fontHeading,
                    color: BRAND.colors.deepBlue,
                    opacity: interpolate(frame, [10, 30], [0, 1], { extrapolateRight: 'clamp' }),
                    textShadow: `0 0 30px ${BRAND.colors.deepBlue}`
                }}>
                    Seamless Integration
                </div>
            </div>
        </AbsoluteFill>
    );
};

// ============================================================================
// SCENE 8: CREATIVE LIBERATION (952-1088 frames, ~4.5s)
// Central explosion of diverse creative outputs
// ============================================================================
const CreativeLiberationScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Explosion phases
    const buildUp = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
    const explosion = interpolate(frame, [30, 80], [0, 1], { extrapolateRight: 'clamp' });

    // Creative outputs
    const outputs = [
        { type: '📸', label: 'Photos' },
        { type: '🎨', label: 'Art' },
        { type: '✏️', label: 'Illustrations' },
        { type: '🏛️', label: 'Architecture' },
        { type: '👗', label: 'Fashion' },
        { type: '🍕', label: 'Food' },
        { type: '🌅', label: 'Landscapes' },
        { type: '👤', label: 'Portraits' },
        { type: '🎭', label: 'Abstract' },
        { type: '🦁', label: 'Animals' },
        { type: '🏙️', label: 'Cities' },
        { type: '🚀', label: 'Sci-Fi' }
    ];

    return (
        <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 50%, #2a2d35 0%, #18191d 100%)' }}>
            <svg width="1920" height="1080" viewBox="0 0 1920 1080">
                <defs>
                    <filter id="explosion-glow">
                        <feGaussianBlur stdDeviation="8"/>
                        <feMerge>
                            <feMergeNode in="blur"/>
                            <feMergeNode in="blur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>

                {/* Central build-up energy */}
                <circle
                    cx="960"
                    cy="500"
                    r={80 * buildUp * (explosion > 0 ? (1 - explosion * 0.5) : 1)}
                    fill={BRAND.colors.gold}
                    opacity={0.6 * buildUp}
                    filter="url(#explosion-glow)"
                />

                {/* Pulsing rings during build-up */}
                {buildUp > 0 && explosion < 0.5 && Array.from({ length: 3 }, (_, i) => {
                    const ringProgress = ((frame * 0.05 + i * 0.33) % 1);
                    return (
                        <circle
                            key={`ring-${i}`}
                            cx="960"
                            cy="500"
                            r={50 + ringProgress * 100}
                            fill="none"
                            stroke={BRAND.colors.gold}
                            strokeWidth={4 * (1 - ringProgress)}
                            opacity={(1 - ringProgress) * buildUp * 0.8}
                        />
                    );
                })}

                {/* Exploding creative outputs */}
                {outputs.map((output, i) => {
                    const angle = (i / outputs.length) * Math.PI * 2;
                    const distance = explosion * (350 + (i % 3) * 80);
                    const x = 960 + Math.cos(angle) * distance;
                    const y = 500 + Math.sin(angle) * distance * 0.7;
                    const delay = i * 3;
                    const itemProgress = interpolate(frame, [30 + delay, 50 + delay], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                    const rotation = frame * 0.5 + i * 30;

                    return (
                        <g key={i} transform={`translate(${x}, ${y}) rotate(${rotation}) scale(${itemProgress})`} opacity={itemProgress}>
                            {/* Card background */}
                            <rect
                                x={-50}
                                y={-40}
                                width={100}
                                height={80}
                                rx={12}
                                fill="#1a1a2e"
                                stroke={BRAND.colors.gold}
                                strokeWidth="2"
                            />
                            {/* Icon */}
                            <text y="5" textAnchor="middle" fontSize="32">{output.type}</text>
                            <text y="30" textAnchor="middle" fontSize="10" fill="#ffffff" fontFamily={BRAND.fontBody}>
                                {output.label}
                            </text>
                        </g>
                    );
                })}

                {/* Golden particles */}
                {Array.from({ length: 50 }, (_, i) => {
                    const angle = (i / 50) * Math.PI * 2 + i * 0.3;
                    const distance = explosion * (100 + i * 8);
                    const x = 960 + Math.cos(angle) * distance;
                    const y = 500 + Math.sin(angle) * distance * 0.7;
                    const size = 3 + (i % 4) * 2;

                    return (
                        <circle
                            key={i}
                            cx={x}
                            cy={y}
                            r={size}
                            fill={BRAND.colors.gold}
                            opacity={explosion * 0.8 * (1 - distance / 600)}
                            filter="url(#explosion-glow)"
                        />
                    );
                })}
            </svg>

            {/* Headline */}
            <div style={{
                position: 'absolute',
                left: '50%',
                top: '92%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
            }}>
                <div style={{
                    fontSize: 56,
                    fontWeight: 700,
                    fontFamily: BRAND.fontHeading,
                    color: BRAND.colors.gold,
                    opacity: interpolate(frame, [50, 70], [0, 1], { extrapolateRight: 'clamp' }),
                    textShadow: `0 0 40px ${BRAND.colors.gold}`
                }}>
                    Unlock Unlimited
                </div>
            </div>
        </AbsoluteFill>
    );
};

// ============================================================================
// SCENE 9: TAGLINE POWER (1088-1224 frames, ~4.5s)
// Three concepts visualized: Learn → Build → Plan
// ============================================================================
const TaglinePowerScene: React.FC = () => {
    const frame = useCurrentFrame();

    // Sequential reveals
    const learnProgress = interpolate(frame, [10, 45], [0, 1], { extrapolateRight: 'clamp' });
    const buildProgress = interpolate(frame, [40, 75], [0, 1], { extrapolateRight: 'clamp' });
    const planProgress = interpolate(frame, [70, 105], [0, 1], { extrapolateRight: 'clamp' });

    const concepts = [
        {
            label: 'Learn',
            icon: '🧠',
            color: BRAND.colors.blue,
            progress: learnProgress,
            x: 380,
            description: 'AI understands'
        },
        {
            label: 'Build',
            icon: '🔧',
            color: BRAND.colors.green,
            progress: buildProgress,
            x: 960,
            description: 'Creates from text'
        },
        {
            label: 'Plan',
            icon: '♾️',
            color: BRAND.colors.violet,
            progress: planProgress,
            x: 1540,
            description: 'Infinite possibilities'
        }
    ];

    return (
        <AbsoluteFill style={{ background: 'linear-gradient(315deg, #18191d 0%, #1a1b1f 50%, #18191d 100%)' }}>
            <svg width="1920" height="1080" viewBox="0 0 1920 1080">
                <defs>
                    <filter id="concept-glow">
                        <feGaussianBlur stdDeviation="6"/>
                        <feMerge>
                            <feMergeNode in="blur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>

                {/* Connection lines between concepts */}
                <line
                    x1="480"
                    y1="450"
                    x2={480 + (960 - 480) * buildProgress}
                    y2="450"
                    stroke={BRAND.colors.violet}
                    strokeWidth="3"
                    strokeDasharray="12 6"
                    strokeDashoffset={-frame * 2}
                    opacity="0.5"
                />
                <line
                    x1="1060"
                    y1="450"
                    x2={1060 + (1540 - 1060) * planProgress}
                    y2="450"
                    stroke={BRAND.colors.violet}
                    strokeWidth="3"
                    strokeDasharray="12 6"
                    strokeDashoffset={-frame * 2}
                    opacity="0.5"
                />

                {/* Three concept circles */}
                {concepts.map((concept, i) => {
                    const scale = 0.5 + concept.progress * 0.5;
                    const yOffset = (1 - concept.progress) * 100;

                    return (
                        <g key={i} transform={`translate(${concept.x}, ${450 + yOffset}) scale(${scale})`} opacity={concept.progress}>
                            {/* Outer glow */}
                            <circle r="100" fill={concept.color} opacity="0.1" filter="url(#concept-glow)"/>
                            {/* Main circle */}
                            <circle r="80" fill="#1a1a2e" stroke={concept.color} strokeWidth="4"/>
                            {/* Inner accent */}
                            <circle r="65" fill="none" stroke={concept.color} strokeWidth="1" opacity="0.4"/>

                            {/* Icon */}
                            <text y="10" textAnchor="middle" fontSize="48">{concept.icon}</text>

                            {/* Label below */}
                            <text y="130" textAnchor="middle" fontSize="28" fill={concept.color} fontFamily={BRAND.fontHeading} fontWeight="700">
                                {concept.label}
                            </text>

                            {/* Description */}
                            <text y="160" textAnchor="middle" fontSize="14" fill="#888" fontFamily={BRAND.fontBody}>
                                {concept.description}
                            </text>
                        </g>
                    );
                })}

                {/* Arrow indicators */}
                <polygon
                    points="540,445 555,450 540,455"
                    fill={BRAND.colors.violet}
                    opacity={buildProgress * 0.8}
                />
                <polygon
                    points="1120,445 1135,450 1120,455"
                    fill={BRAND.colors.violet}
                    opacity={planProgress * 0.8}
                />
            </svg>

            {/* Headline */}
            <div style={{
                position: 'absolute',
                left: '50%',
                top: '85%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
            }}>
                <div style={{
                    fontSize: 48,
                    fontWeight: 600,
                    fontFamily: BRAND.fontHeading,
                    color: '#ffffff',
                    opacity: interpolate(frame, [90, 110], [0, 1], { extrapolateRight: 'clamp' })
                }}>
                    Learn, Build, And Plan Anything
                </div>
            </div>
        </AbsoluteFill>
    );
};

// ============================================================================
// SCENE 10: BRAND POWER (1224-1360 frames, ~4.5s)
// Clean DeepMind + Imagen brand reveal
// ============================================================================
const BrandPowerScene: React.FC = () => {
    const frame = useCurrentFrame();

    const logoScale = spring({ frame, fps: 30, config: { damping: 15, stiffness: 100 } });
    const textReveal = interpolate(frame, [30, 60], [0, 1], { extrapolateRight: 'clamp' });
    const imagenReveal = interpolate(frame, [50, 80], [0, 1], { extrapolateRight: 'clamp' });
    const pulse = 1 + Math.sin(frame * 0.08) * 0.02;

    return (
        <AbsoluteFill style={{ background: 'linear-gradient(180deg, #18191d 0%, #18191d 50%, #2a2d35 100%)' }}>
            <svg width="1920" height="1080" viewBox="0 0 1920 1080">
                <defs>
                    <filter id="brand-glow">
                        <feGaussianBlur stdDeviation="4"/>
                    </filter>
                </defs>

                {/* Subtle neural network pattern */}
                {Array.from({ length: 50 }, (_, i) => {
                    const x = 100 + (i % 10) * 180;
                    const y = 100 + Math.floor(i / 10) * 180;
                    const opacity = 0.08 + Math.sin(frame * 0.03 + i * 0.2) * 0.04;

                    return (
                        <circle
                            key={i}
                            cx={x}
                            cy={y}
                            r="4"
                            fill={BRAND.colors.blue}
                            opacity={opacity}
                        />
                    );
                })}

                {/* Connection lines */}
                {Array.from({ length: 30 }, (_, i) => {
                    const x1 = 100 + (i % 10) * 180;
                    const y1 = 100 + Math.floor(i / 10) * 180;
                    const x2 = 100 + ((i + 1) % 10) * 180;
                    const y2 = 100 + Math.floor((i + 1) / 10) * 180;

                    return (
                        <line
                            key={i}
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke={BRAND.colors.blue}
                            strokeWidth="1"
                            opacity={0.05}
                        />
                    );
                })}
            </svg>

            {/* Brand content */}
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%'
            }}>
                {/* DeepMind Logo */}
                <div style={{
                    transform: `scale(${logoScale * pulse})`,
                    marginBottom: 40,
                    opacity: interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' })
                }}>
                    <Img src={staticFile(BRAND.logo)} style={{ width: 140, height: 140 }} />
                </div>

                {/* Google DeepMind */}
                <div style={{
                    fontSize: 48,
                    fontWeight: 500,
                    fontFamily: BRAND.fontHeading,
                    color: '#ffffff',
                    marginBottom: 16,
                    opacity: textReveal,
                    transform: `translateY(${(1 - textReveal) * 30}px)`
                }}>
                    Google DeepMind
                </div>

                {/* IMAGEN */}
                <div style={{
                    fontSize: 96,
                    fontWeight: 800,
                    fontFamily: BRAND.fontHeading,
                    color: '#ffffff',
                    letterSpacing: 12,
                    opacity: imagenReveal,
                    transform: `scale(${0.8 + imagenReveal * 0.2})`,
                    textShadow: `0 0 60px ${BRAND.colors.blue}`
                }}>
                    IMAGEN
                </div>
            </div>
        </AbsoluteFill>
    );
};

// ============================================================================
// SCENE 11: FINAL GLOW (1360-1500 frames, ~4.7s)
// Elegant sustained glow with floating particles
// ============================================================================
const FinalGlowScene: React.FC = () => {
    const frame = useCurrentFrame();

    const fadeOut = interpolate(frame, [110, 140], [1, 0], { extrapolateRight: 'clamp' });
    const glowIntensity = 1 + Math.sin(frame * 0.06) * 0.2;

    return (
        <AbsoluteFill style={{ background: 'radial-gradient(circle at 50% 45%, #2a2d35 0%, #18191d 100%)' }}>
            <svg width="1920" height="1080" viewBox="0 0 1920 1080">
                <defs>
                    <filter id="final-glow">
                        <feGaussianBlur stdDeviation="10"/>
                        <feMerge>
                            <feMergeNode in="blur"/>
                            <feMergeNode in="blur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                    <radialGradient id="particle-gradient" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#ffffff"/>
                        <stop offset="100%" stopColor={BRAND.colors.blue}/>
                    </radialGradient>
                </defs>

                {/* Floating ambient particles */}
                {Array.from({ length: 60 }, (_, i) => {
                    const baseX = (i % 12) * 160 + 80;
                    const baseY = Math.floor(i / 12) * 200 + 100;
                    const floatX = Math.sin(frame * 0.015 + i * 0.4) * 40;
                    const floatY = Math.cos(frame * 0.012 + i * 0.3) * 30;
                    const size = 3 + (i % 5) * 1.5;
                    const opacity = (0.3 + Math.sin(frame * 0.04 + i * 0.2) * 0.2) * fadeOut;

                    return (
                        <circle
                            key={i}
                            cx={baseX + floatX}
                            cy={baseY + floatY}
                            r={size}
                            fill="url(#particle-gradient)"
                            opacity={opacity}
                        />
                    );
                })}

                {/* Central logo glow rings */}
                <circle
                    cx="960"
                    cy="480"
                    r={180 * glowIntensity}
                    fill="none"
                    stroke={BRAND.colors.blue}
                    strokeWidth="1"
                    opacity={0.15 * fadeOut}
                />
                <circle
                    cx="960"
                    cy="480"
                    r={140 * glowIntensity}
                    fill={BRAND.colors.blue}
                    opacity={0.08 * fadeOut}
                    filter="url(#final-glow)"
                />
                <circle
                    cx="960"
                    cy="480"
                    r={100 * glowIntensity}
                    fill={BRAND.colors.blue}
                    opacity={0.12 * fadeOut}
                />
            </svg>

            {/* Logo */}
            <div style={{
                position: 'absolute',
                left: '50%',
                top: '44%',
                transform: 'translate(-50%, -50%)',
                opacity: fadeOut
            }}>
                <Img src={staticFile(BRAND.logo)} style={{ width: 120, height: 120 }} />
            </div>

            {/* URL */}
            <div style={{
                position: 'absolute',
                left: '50%',
                bottom: '12%',
                transform: 'translateX(-50%)',
                opacity: interpolate(frame, [20, 40, 115, 140], [0, 1, 1, 0], { extrapolateRight: 'clamp' })
            }}>
                <div style={{
                    fontSize: 26,
                    fontWeight: 500,
                    fontFamily: BRAND.fontBody,
                    color: BRAND.colors.blue
                }}>
                    deepmind.google/models/imagen
                </div>
            </div>
        </AbsoluteFill>
    );
};

// ============================================================================
// MAIN COMPOSITION - 50 SECONDS (1500 FRAMES @ 30FPS)
// ============================================================================
export const Imagen_20260224: React.FC = () => {
    return (
        <AbsoluteFill style={{ background: '#18191d' }}>
            {/* Scene 1: Neural Awakening (0-136, ~4.5s) */}
            <Sequence from={0} durationInFrames={136}>
                <NeuralAwakeningScene />
            </Sequence>

            {/* Scene 2: Text-to-Image Pipeline (136-272, ~4.5s) */}
            <Sequence from={136} durationInFrames={136}>
                <TextToImagePipelineScene />
            </Sequence>

            {/* Scene 3: Diffusion Process (272-408, ~4.5s) */}
            <Sequence from={272} durationInFrames={136}>
                <DiffusionProcessScene />
            </Sequence>

            {/* Scene 4: Speed Revolution (408-544, ~4.5s) */}
            <Sequence from={408} durationInFrames={136}>
                <SpeedRevolutionScene />
            </Sequence>

            {/* Scene 5: Resolution Clarity (544-680, ~4.5s) */}
            <Sequence from={544} durationInFrames={136}>
                <ResolutionClarityScene />
            </Sequence>

            {/* Scene 6: Vision Realization (680-816, ~4.5s) */}
            <Sequence from={680} durationInFrames={136}>
                <VisionRealizationScene />
            </Sequence>

            {/* Scene 7: Integration Power (816-952, ~4.5s) */}
            <Sequence from={816} durationInFrames={136}>
                <IntegrationPowerScene />
            </Sequence>

            {/* Scene 8: Creative Liberation (952-1088, ~4.5s) */}
            <Sequence from={952} durationInFrames={136}>
                <CreativeLiberationScene />
            </Sequence>

            {/* Scene 9: Tagline Power (1088-1224, ~4.5s) */}
            <Sequence from={1088} durationInFrames={136}>
                <TaglinePowerScene />
            </Sequence>

            {/* Scene 10: Brand Power (1224-1360, ~4.5s) */}
            <Sequence from={1224} durationInFrames={136}>
                <BrandPowerScene />
            </Sequence>

            {/* Scene 11: Final Glow (1360-1500, ~4.7s) */}
            <Sequence from={1360} durationInFrames={140}>
                <FinalGlowScene />
            </Sequence>
        </AbsoluteFill>
    );
};

// Total: 1500 frames = 50 seconds @ 30fps
export const IMAGEN_20260224_DURATION = 1500;
export default Imagen_20260224;
