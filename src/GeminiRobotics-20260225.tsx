import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring } from "remotion";

// Brand Configuration
const BRAND = {
    name: "Google DeepMind",
    background: "#0a0a0f",
    accent: "#4285f4", // Google Blue
    white: "#ffffff",
    muted: "rgba(255,255,255,0.6)",
    fontFamily: "'DM Sans', sans-serif",
};

// ============================================================================
// REUSABLE: CENTERED FRAME LAYOUT
// Text on top, SVG below - unified centered block
// ============================================================================
interface FrameLayoutProps {
    children: React.ReactNode;
    background?: string;
}

const FrameLayout: React.FC<FrameLayoutProps> = ({ children, background }) => (
    <AbsoluteFill style={{
        background: background || BRAND.background,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '15% 15%',
    }}>
        {children}
    </AbsoluteFill>
);

// ============================================================================
// REUSABLE: ANIMATED TEXT COMPONENT
// ============================================================================
interface TextBlockProps {
    headline: string;
    subtitle?: string;
    frame: number;
    delay?: number;
    headlineColor?: string;
}

const TextBlock: React.FC<TextBlockProps> = ({
    headline,
    subtitle,
    frame,
    delay = 0,
    headlineColor = BRAND.white
}) => {
    const headlineOpacity = interpolate(frame, [delay, delay + 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const headlineY = interpolate(frame, [delay, delay + 20], [20, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const subtitleOpacity = interpolate(frame, [delay + 10, delay + 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    return (
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h1 style={{
                fontFamily: BRAND.fontFamily,
                fontSize: '64px',
                fontWeight: 600,
                color: headlineColor,
                margin: 0,
                opacity: headlineOpacity,
                transform: `translateY(${headlineY}px)`,
                lineHeight: 1.2,
            }}>
                {headline}
            </h1>
            {subtitle && (
                <p style={{
                    fontFamily: BRAND.fontFamily,
                    fontSize: '24px',
                    fontWeight: 400,
                    color: BRAND.muted,
                    margin: '16px 0 0 0',
                    opacity: subtitleOpacity,
                }}>
                    {subtitle}
                </p>
            )}
        </div>
    );
};

// ============================================================================
// SCENE 1: NEURAL NETWORK GENESIS
// Minimal geometric neural network with thin lines and nodes
// ============================================================================
const NeuralNetworkSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const fps = 30;

    // Simple 3-layer network: 3 → 4 → 3 nodes
    const layers = [
        [{ x: 150, y: 80 }, { x: 150, y: 160 }, { x: 150, y: 240 }],
        [{ x: 280, y: 50 }, { x: 280, y: 120 }, { x: 280, y: 190 }, { x: 280, y: 260 }],
        [{ x: 410, y: 80 }, { x: 410, y: 160 }, { x: 410, y: 240 }],
    ];

    const allConnections: { from: { x: number; y: number }; to: { x: number; y: number }; delay: number }[] = [];
    layers[0].forEach((fromNode, i) => {
        layers[1].forEach((toNode, j) => {
            allConnections.push({ from: fromNode, to: toNode, delay: i * 3 + j * 2 });
        });
    });
    layers[1].forEach((fromNode, i) => {
        layers[2].forEach((toNode, j) => {
            allConnections.push({ from: fromNode, to: toNode, delay: 20 + i * 3 + j * 2 });
        });
    });

    return (
        <svg width="560" height="320" viewBox="0 0 560 320">
            <defs>
                <filter id="nodeGlow">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            {/* Connections - thin dashed lines */}
            {allConnections.map((conn, i) => {
                const lineProgress = interpolate(frame, [conn.delay, conn.delay + 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                return (
                    <line
                        key={i}
                        x1={conn.from.x}
                        y1={conn.from.y}
                        x2={conn.from.x + (conn.to.x - conn.from.x) * lineProgress}
                        y2={conn.from.y + (conn.to.y - conn.from.y) * lineProgress}
                        stroke={BRAND.accent}
                        strokeWidth="1"
                        strokeDasharray="4,4"
                        opacity={0.4}
                    />
                );
            })}

            {/* Nodes - simple circles */}
            {layers.flat().map((node, i) => {
                const nodeScale = spring({
                    frame: frame - i * 2,
                    fps,
                    config: { damping: 15 }
                });
                return (
                    <g key={i} transform={`translate(${node.x}, ${node.y})`}>
                        <circle r={12 * nodeScale} fill="none" stroke={BRAND.accent} strokeWidth="2" opacity={0.6} />
                        <circle r={5 * nodeScale} fill={BRAND.white} filter="url(#nodeGlow)" />
                    </g>
                );
            })}

            {/* Data flow indicator - small traveling dot */}
            {frame > 40 && (
                <circle
                    cx={150 + ((frame - 40) * 4) % 260}
                    cy={160}
                    r="3"
                    fill={BRAND.white}
                    filter="url(#nodeGlow)"
                />
            )}
        </svg>
    );
};

// ============================================================================
// SCENE 2: VISION ACTIVATION
// Clean camera iris with minimal scanning effect
// ============================================================================
const VisionIrisSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const irisOpen = interpolate(frame, [0, 40], [0, 1], { extrapolateRight: 'clamp' });
    const scanLine = interpolate(frame, [30, 100], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    return (
        <svg width="400" height="400" viewBox="0 0 400 400">
            <defs>
                <filter id="irisGlow">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            {/* Outer ring */}
            <circle cx="200" cy="200" r="150" fill="none" stroke={BRAND.accent} strokeWidth="1" opacity={0.3} />
            <circle cx="200" cy="200" r="120" fill="none" stroke={BRAND.accent} strokeWidth="2" opacity={0.5 * irisOpen} />

            {/* Inner iris */}
            <circle
                cx="200"
                cy="200"
                r={80 * irisOpen}
                fill="none"
                stroke={BRAND.white}
                strokeWidth="2"
                filter="url(#irisGlow)"
            />

            {/* Pupil */}
            <circle cx="200" cy="200" r={30 * irisOpen} fill={BRAND.accent} opacity={0.8} />
            <circle cx="200" cy="200" r={12 * irisOpen} fill={BRAND.white} />

            {/* Scan line */}
            <line
                x1="80"
                y1={200 - 100 + scanLine * 200}
                x2="320"
                y2={200 - 100 + scanLine * 200}
                stroke={BRAND.white}
                strokeWidth="1"
                opacity={0.6 * irisOpen}
                strokeDasharray="8,4"
            />

            {/* Corner brackets */}
            {[[80, 80], [320, 80], [80, 320], [320, 320]].map(([x, y], i) => {
                const bracketOpacity = interpolate(frame, [50 + i * 5, 70 + i * 5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                const isTop = y < 200;
                const isLeft = x < 200;
                return (
                    <g key={i} opacity={bracketOpacity}>
                        <line
                            x1={x}
                            y1={y}
                            x2={x + (isLeft ? 30 : -30)}
                            y2={y}
                            stroke={BRAND.white}
                            strokeWidth="2"
                        />
                        <line
                            x1={x}
                            y1={y}
                            x2={x}
                            y2={y + (isTop ? 30 : -30)}
                            stroke={BRAND.white}
                            strokeWidth="2"
                        />
                    </g>
                );
            })}
        </svg>
    );
};

// ============================================================================
// SCENE 3: LANGUAGE UNDERSTANDING
// Clean pipeline: Text → Processing → Action
// ============================================================================
const LanguagePipelineSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const stage1 = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
    const stage2 = interpolate(frame, [25, 55], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const stage3 = interpolate(frame, [50, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
    const flowLine = interpolate(frame, [20, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    return (
        <svg width="700" height="200" viewBox="0 0 700 200">
            <defs>
                <filter id="boxGlow">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            {/* Flow line - dashed */}
            <line
                x1="160"
                y1="100"
                x2={160 + 380 * flowLine}
                y2="100"
                stroke={BRAND.accent}
                strokeWidth="2"
                strokeDasharray="8,6"
                opacity={0.5}
            />

            {/* Stage 1: Text Input */}
            <g opacity={stage1} transform={`translate(70, 60) scale(${0.8 + stage1 * 0.2})`}>
                <rect x="0" y="0" width="140" height="80" rx="8" fill="none" stroke={BRAND.accent} strokeWidth="2" />
                <text x="70" y="35" textAnchor="middle" fill={BRAND.muted} fontSize="12" fontFamily={BRAND.fontFamily}>
                    Text Prompt
                </text>
                <text x="70" y="55" textAnchor="middle" fill={BRAND.white} fontSize="14" fontFamily={BRAND.fontFamily}>
                    "Pick up cube..."
                </text>
            </g>

            {/* Stage 2: Processing */}
            <g opacity={stage2} transform="translate(280, 60)">
                <circle cx="70" cy="40" r="40" fill="none" stroke={BRAND.white} strokeWidth="2" filter="url(#boxGlow)" />
                <circle cx="70" cy="40" r="25" fill="none" stroke={BRAND.accent} strokeWidth="1" strokeDasharray="4,4">
                    <animateTransform
                        attributeName="transform"
                        type="rotate"
                        from="0 70 40"
                        to="360 70 40"
                        dur="3s"
                        repeatCount="indefinite"
                    />
                </circle>
                <circle cx="70" cy="40" r="8" fill={BRAND.accent} />
            </g>

            {/* Stage 3: Action Output */}
            <g opacity={stage3} transform={`translate(490, 60) scale(${0.8 + stage3 * 0.2})`}>
                <rect x="0" y="0" width="140" height="80" rx="8" fill="none" stroke="#34a853" strokeWidth="2" />
                <text x="70" y="35" textAnchor="middle" fill={BRAND.muted} fontSize="12" fontFamily={BRAND.fontFamily}>
                    Robot Action
                </text>
                <text x="70" y="55" textAnchor="middle" fill="#34a853" fontSize="14" fontFamily={BRAND.fontFamily}>
                    EXECUTE
                </text>
            </g>

            {/* Small dots on flow line */}
            {[0.25, 0.5, 0.75].map((pos, i) => {
                const dotOpacity = interpolate(frame, [30 + i * 15, 40 + i * 15], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                return (
                    <circle
                        key={i}
                        cx={160 + 380 * pos}
                        cy="100"
                        r="4"
                        fill={BRAND.white}
                        opacity={dotOpacity}
                    />
                );
            })}
        </svg>
    );
};

// ============================================================================
// SCENE 4: GEMINI REVEAL
// Minimal star burst with central logo
// ============================================================================
const GeminiRevealSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const fps = 30;
    const burstProgress = interpolate(frame, [0, 50], [0, 1], { extrapolateRight: 'clamp' });
    const logoScale = spring({ frame: frame - 40, fps, config: { damping: 12 } });

    const rayCount = 8;

    return (
        <svg width="400" height="400" viewBox="0 0 400 400">
            <defs>
                <filter id="starGlow">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            {/* Radiating lines */}
            {Array.from({ length: rayCount }, (_, i) => {
                const angle = (i / rayCount) * Math.PI * 2 - Math.PI / 2;
                const lineLength = 120 * burstProgress;
                const delay = i * 3;
                const lineOpacity = interpolate(frame, [delay, delay + 20], [0, 0.6], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

                return (
                    <line
                        key={i}
                        x1={200}
                        y1={200}
                        x2={200 + Math.cos(angle) * lineLength}
                        y2={200 + Math.sin(angle) * lineLength}
                        stroke={BRAND.accent}
                        strokeWidth="2"
                        opacity={lineOpacity}
                    />
                );
            })}

            {/* Outer ring */}
            <circle
                cx="200"
                cy="200"
                r={80 * burstProgress}
                fill="none"
                stroke={BRAND.accent}
                strokeWidth="1"
                opacity={0.4}
            />

            {/* Inner circle with logo */}
            <g transform={`translate(200, 200) scale(${logoScale})`}>
                <circle r="50" fill={BRAND.background} stroke={BRAND.accent} strokeWidth="2" filter="url(#starGlow)" />
                <text
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill={BRAND.white}
                    fontSize="16"
                    fontFamily={BRAND.fontFamily}
                    fontWeight="600"
                >
                    Gemini
                </text>
            </g>

            {/* Small accent dots */}
            {Array.from({ length: 6 }, (_, i) => {
                const angle = (i / 6) * Math.PI * 2;
                const dotOpacity = interpolate(frame, [30 + i * 5, 50 + i * 5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                return (
                    <circle
                        key={i}
                        cx={200 + Math.cos(angle) * 130}
                        cy={200 + Math.sin(angle) * 130}
                        r="3"
                        fill={BRAND.white}
                        opacity={dotOpacity}
                    />
                );
            })}
        </svg>
    );
};

// ============================================================================
// SCENE 5: ADAPTIVE INTELLIGENCE
// Three clean environment icons with connecting flow
// ============================================================================
const AdaptiveEnvironmentSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const fps = 30;

    const environments = [
        { label: "Kitchen", color: "#ea4335" },
        { label: "Factory", color: "#fbbc04" },
        { label: "Lab", color: "#34a853" },
    ];

    return (
        <svg width="600" height="200" viewBox="0 0 600 200">
            <defs>
                <filter id="envGlow">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            {/* Connecting line */}
            <line
                x1="120"
                y1="80"
                x2={120 + interpolate(frame, [20, 60], [0, 360], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
                y2="80"
                stroke={BRAND.white}
                strokeWidth="1"
                strokeDasharray="6,4"
                opacity={0.4}
            />

            {/* Environment circles */}
            {environments.map((env, i) => {
                const delay = i * 15;
                const circleScale = spring({
                    frame: frame - delay,
                    fps,
                    config: { damping: 12 }
                });
                const xPos = 120 + i * 180;

                return (
                    <g key={i} transform={`translate(${xPos}, 80)`}>
                        {/* Outer ring */}
                        <circle
                            r={50 * circleScale}
                            fill="none"
                            stroke={env.color}
                            strokeWidth="2"
                            opacity={0.6}
                        />
                        {/* Inner dot */}
                        <circle
                            r={15 * circleScale}
                            fill={env.color}
                            filter="url(#envGlow)"
                        />
                        {/* Label */}
                        <text
                            y="80"
                            textAnchor="middle"
                            fill={BRAND.white}
                            fontSize="14"
                            fontFamily={BRAND.fontFamily}
                            opacity={circleScale}
                        >
                            {env.label}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
};

// ============================================================================
// SCENE 6: PRECISION CONTROL
// Minimal robotic arm illustration
// ============================================================================
const PrecisionArmSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const armRotation = interpolate(frame, [0, 60], [0, -15], { extrapolateRight: 'clamp' });
    const gripClose = interpolate(frame, [40, 80], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    return (
        <svg width="500" height="300" viewBox="0 0 500 300">
            <defs>
                <filter id="armGlow">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            {/* Base */}
            <rect x="80" y="220" width="80" height="40" rx="4" fill="none" stroke={BRAND.white} strokeWidth="2" opacity={0.6} />

            {/* Arm segment 1 */}
            <g transform={`rotate(${armRotation}, 120, 220)`}>
                <line x1="120" y1="220" x2="120" y2="140" stroke={BRAND.white} strokeWidth="3" />
                <circle cx="120" cy="140" r="8" fill="none" stroke={BRAND.accent} strokeWidth="2" />

                {/* Arm segment 2 */}
                <g transform={`rotate(${armRotation * 0.5}, 120, 140)`}>
                    <line x1="120" y1="140" x2="200" y2="100" stroke={BRAND.white} strokeWidth="3" />
                    <circle cx="200" cy="100" r="6" fill="none" stroke={BRAND.accent} strokeWidth="2" />

                    {/* Gripper */}
                    <g transform="translate(200, 100)">
                        <line
                            x1="0" y1="0"
                            x2={-15 + gripClose * 5} y2={-25 + gripClose * 10}
                            stroke={BRAND.white} strokeWidth="2"
                        />
                        <line
                            x1="0" y1="0"
                            x2={15 - gripClose * 5} y2={-25 + gripClose * 10}
                            stroke={BRAND.white} strokeWidth="2"
                        />
                        {/* Gripper tips */}
                        <circle cx={-15 + gripClose * 5} cy={-25 + gripClose * 10} r="4" fill={BRAND.accent} filter="url(#armGlow)" />
                        <circle cx={15 - gripClose * 5} cy={-25 + gripClose * 10} r="4" fill={BRAND.accent} filter="url(#armGlow)" />
                    </g>
                </g>
            </g>

            {/* Target object */}
            <rect x="280" y="180" width="40" height="40" rx="4" fill="none" stroke={BRAND.accent} strokeWidth="2" />
            <circle cx="300" cy="200" r="8" fill={BRAND.accent} opacity={0.5} />

            {/* Precision indicator */}
            <g transform="translate(380, 150)" opacity={interpolate(frame, [50, 70], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}>
                <text fill={BRAND.muted} fontSize="12" fontFamily={BRAND.fontFamily}>Precision</text>
                <text y="20" fill={BRAND.white} fontSize="18" fontFamily={BRAND.fontFamily} fontWeight="600">±0.1mm</text>
            </g>
        </svg>
    );
};

// ============================================================================
// SCENE 7: THINKING PROCESS
// Clean flow: Perceive → Analyze → Plan → Execute
// ============================================================================
const ThinkingFlowSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const fps = 30;
    const steps = ["Perceive", "Analyze", "Plan", "Execute"];

    return (
        <svg width="700" height="150" viewBox="0 0 700 150">
            <defs>
                <filter id="stepGlow">
                    <feGaussianBlur stdDeviation="4" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            {/* Connecting line */}
            <line
                x1="100"
                y1="60"
                x2={100 + interpolate(frame, [10, 80], [0, 500], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
                y2="60"
                stroke={BRAND.accent}
                strokeWidth="2"
                strokeDasharray="8,4"
                opacity={0.4}
            />

            {/* Step circles */}
            {steps.map((step, i) => {
                const delay = i * 15;
                const stepScale = spring({
                    frame: frame - delay,
                    fps,
                    config: { damping: 12 }
                });
                const xPos = 100 + i * 170;
                const isActive = frame > delay + 30;

                return (
                    <g key={i} transform={`translate(${xPos}, 60)`}>
                        <circle
                            r={30 * stepScale}
                            fill="none"
                            stroke={isActive ? BRAND.white : BRAND.accent}
                            strokeWidth="2"
                            filter={isActive ? "url(#stepGlow)" : ""}
                        />
                        <circle
                            r={10 * stepScale}
                            fill={isActive ? BRAND.white : BRAND.accent}
                        />
                        <text
                            y="55"
                            textAnchor="middle"
                            fill={BRAND.white}
                            fontSize="14"
                            fontFamily={BRAND.fontFamily}
                            opacity={stepScale}
                        >
                            {step}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
};

// ============================================================================
// SCENE 8: MULTIPLE FORMS
// Three robot silhouettes connected to central core
// ============================================================================
const MultipleFormsSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const fps = 30;
    const coreScale = spring({ frame: frame - 20, fps, config: { damping: 12 } });

    const robots = [
        { x: 120, label: "Humanoid" },
        { x: 300, label: "Industrial" },
        { x: 480, label: "Mobile" },
    ];

    return (
        <svg width="600" height="280" viewBox="0 0 600 280">
            <defs>
                <filter id="coreGlow">
                    <feGaussianBlur stdDeviation="6" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            {/* Robot silhouettes */}
            {robots.map((robot, i) => {
                const delay = i * 12;
                const robotScale = spring({
                    frame: frame - delay,
                    fps,
                    config: { damping: 12 }
                });

                return (
                    <g key={i} transform={`translate(${robot.x}, 80) scale(${robotScale})`}>
                        {/* Simple robot shape */}
                        <rect x="-25" y="-40" width="50" height="60" rx="8" fill="none" stroke={BRAND.white} strokeWidth="2" />
                        <circle cy="-55" r="15" fill="none" stroke={BRAND.white} strokeWidth="2" />
                        <circle cy="-55" r="5" fill={BRAND.accent} />
                        {/* Label */}
                        <text y="45" textAnchor="middle" fill={BRAND.muted} fontSize="12" fontFamily={BRAND.fontFamily}>
                            {robot.label}
                        </text>
                    </g>
                );
            })}

            {/* Connection lines to core */}
            {robots.map((robot, i) => {
                const lineProgress = interpolate(frame, [40 + i * 10, 70 + i * 10], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                return (
                    <line
                        key={i}
                        x1={robot.x}
                        y1={140}
                        x2={robot.x + (300 - robot.x) * lineProgress}
                        y2={140 + (220 - 140) * lineProgress}
                        stroke={BRAND.accent}
                        strokeWidth="1"
                        strokeDasharray="4,4"
                        opacity={0.5}
                    />
                );
            })}

            {/* Central AI core */}
            <g transform={`translate(300, 220) scale(${coreScale})`}>
                <circle r="35" fill="none" stroke={BRAND.accent} strokeWidth="2" filter="url(#coreGlow)" />
                <circle r="15" fill={BRAND.accent} />
                <text y="60" textAnchor="middle" fill={BRAND.white} fontSize="14" fontFamily={BRAND.fontFamily} fontWeight="500">
                    One AI
                </text>
            </g>
        </svg>
    );
};

// ============================================================================
// SCENE 9: REAL WORLD IMPACT
// Three industry icons with stats
// ============================================================================
const IndustryImpactSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const fps = 30;

    const industries = [
        { label: "Healthcare", stat: "40%", color: "#4285f4" },
        { label: "Manufacturing", stat: "3x", color: "#fbbc04" },
        { label: "Home", stat: "24/7", color: "#34a853" },
    ];

    return (
        <svg width="650" height="200" viewBox="0 0 650 200">
            {/* Connecting arc */}
            <path
                d={`M 100 120 Q 325 40 550 120`}
                fill="none"
                stroke={BRAND.white}
                strokeWidth="1"
                strokeDasharray="6,4"
                opacity={0.3}
            />

            {industries.map((ind, i) => {
                const delay = i * 15;
                const cardScale = spring({
                    frame: frame - delay,
                    fps,
                    config: { damping: 12 }
                });
                const xPos = 100 + i * 225;

                return (
                    <g key={i} transform={`translate(${xPos}, 100) scale(${cardScale})`}>
                        {/* Icon circle */}
                        <circle r="40" fill="none" stroke={ind.color} strokeWidth="2" />
                        <circle r="15" fill={ind.color} opacity={0.6} />

                        {/* Stat */}
                        <text y="-60" textAnchor="middle" fill={ind.color} fontSize="24" fontFamily={BRAND.fontFamily} fontWeight="700">
                            {ind.stat}
                        </text>

                        {/* Label */}
                        <text y="65" textAnchor="middle" fill={BRAND.white} fontSize="14" fontFamily={BRAND.fontFamily}>
                            {ind.label}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
};

// ============================================================================
// SCENE 10: TAGLINE POWER
// Clean word reveal with accent dots
// ============================================================================
const TaglineSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const fps = 30;
    const words = ["Learn", "Build", "Plan", "Anything"];
    const colors = ["#4285f4", "#ea4335", "#fbbc04", "#34a853"];

    return (
        <svg width="700" height="120" viewBox="0 0 700 120">
            {words.map((word, i) => {
                const delay = i * 18;
                const wordScale = spring({
                    frame: frame - delay,
                    fps,
                    config: { damping: 12 }
                });
                const xPos = 90 + i * 155;

                return (
                    <g key={i} transform={`translate(${xPos}, 60) scale(${wordScale})`}>
                        {/* Accent dot above */}
                        <circle cy="-30" r="4" fill={colors[i]} />
                        {/* Word */}
                        <text
                            textAnchor="middle"
                            dominantBaseline="middle"
                            fill={BRAND.white}
                            fontSize="28"
                            fontFamily={BRAND.fontFamily}
                            fontWeight="600"
                        >
                            {word}
                        </text>
                    </g>
                );
            })}

            {/* Underline */}
            <line
                x1="50"
                y1="100"
                x2={50 + interpolate(frame, [60, 100], [0, 600], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}
                y2="100"
                stroke={BRAND.white}
                strokeWidth="1"
                opacity={0.3}
            />
        </svg>
    );
};

// ============================================================================
// SCENE 11: BRAND FINALE
// Minimal logo with radiating lines
// ============================================================================
const BrandFinaleSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const fps = 30;
    const logoScale = spring({ frame, fps, config: { damping: 15 } });
    const rayProgress = interpolate(frame, [20, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

    return (
        <svg width="300" height="300" viewBox="0 0 300 300">
            <defs>
                <filter id="logoGlow">
                    <feGaussianBlur stdDeviation="5" result="blur" />
                    <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                    </feMerge>
                </filter>
            </defs>

            {/* Radiating lines */}
            {Array.from({ length: 8 }, (_, i) => {
                const angle = (i / 8) * Math.PI * 2 - Math.PI / 2;
                return (
                    <line
                        key={i}
                        x1={150}
                        y1={150}
                        x2={150 + Math.cos(angle) * 100 * rayProgress}
                        y2={150 + Math.sin(angle) * 100 * rayProgress}
                        stroke={BRAND.accent}
                        strokeWidth="1"
                        opacity={0.3}
                    />
                );
            })}

            {/* Outer ring */}
            <circle
                cx="150"
                cy="150"
                r={60 * logoScale}
                fill="none"
                stroke={BRAND.accent}
                strokeWidth="2"
                opacity={0.5}
            />

            {/* Inner circle */}
            <circle
                cx="150"
                cy="150"
                r={40 * logoScale}
                fill={BRAND.background}
                stroke={BRAND.white}
                strokeWidth="2"
                filter="url(#logoGlow)"
            />

            {/* Small star accent */}
            <g transform={`translate(150, 120) scale(${logoScale})`}>
                <polygon
                    points="0,-8 2,-2 8,-2 3,2 5,8 0,4 -5,8 -3,2 -8,-2 -2,-2"
                    fill={BRAND.accent}
                />
            </g>

            {/* Accent dots */}
            {[0, 90, 180, 270].map((deg, i) => {
                const rad = (deg * Math.PI) / 180;
                const dotOpacity = interpolate(frame, [40 + i * 5, 60 + i * 5], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
                return (
                    <circle
                        key={i}
                        cx={150 + Math.cos(rad) * 80}
                        cy={150 + Math.sin(rad) * 80}
                        r="3"
                        fill={BRAND.white}
                        opacity={dotOpacity}
                    />
                );
            })}
        </svg>
    );
};

// ============================================================================
// MAIN COMPOSITION - 1500 frames @ 30fps = 50 seconds
// ============================================================================
const GeminiRobotics: React.FC = () => {
    const frame = useCurrentFrame();

    return (
        <AbsoluteFill style={{ backgroundColor: BRAND.background }}>
            {/* SCENE 1: Neural Network Genesis (0-136 frames) */}
            <Sequence from={0} durationInFrames={136}>
                <FrameLayout background="radial-gradient(circle at 50% 50%, #0f1419 0%, #0a0a0f 100%)">
                    <TextBlock
                        headline="The Future Thinks"
                        frame={frame}
                    />
                    <NeuralNetworkSVG frame={frame} />
                </FrameLayout>
            </Sequence>

            {/* SCENE 2: Vision Activation (136-272 frames) */}
            <Sequence from={136} durationInFrames={136}>
                <FrameLayout background="radial-gradient(circle at 50% 50%, #0f1825 0%, #0a0a0f 100%)">
                    <TextBlock
                        headline="Robots See Everything"
                        subtitle="Processing visual information like never before"
                        frame={frame - 136}
                    />
                    <VisionIrisSVG frame={frame - 136} />
                </FrameLayout>
            </Sequence>

            {/* SCENE 3: Language Understanding (272-408 frames) */}
            <Sequence from={272} durationInFrames={136}>
                <FrameLayout background="radial-gradient(circle at 50% 50%, #0f1919 0%, #0a0a0f 100%)">
                    <TextBlock
                        headline="Understands Natural Language"
                        subtitle="From words to actions seamlessly"
                        frame={frame - 272}
                    />
                    <LanguagePipelineSVG frame={frame - 272} />
                </FrameLayout>
            </Sequence>

            {/* SCENE 4: Gemini Reveal (408-568 frames) */}
            <Sequence from={408} durationInFrames={160}>
                <FrameLayout>
                    <GeminiRevealSVG frame={frame - 408} />
                    <div style={{ marginTop: '20px', textAlign: 'center' }}>
                        <TextBlock
                            headline="Gemini Robotics"
                            subtitle="Google DeepMind"
                            frame={frame - 408}
                            delay={40}
                            headlineColor={BRAND.accent}
                        />
                    </div>
                </FrameLayout>
            </Sequence>

            {/* SCENE 5: Adaptive Intelligence (568-704 frames) */}
            <Sequence from={568} durationInFrames={136}>
                <FrameLayout>
                    <TextBlock
                        headline="Adapts To Any Environment"
                        subtitle="Unprecedented generality across situations"
                        frame={frame - 568}
                    />
                    <AdaptiveEnvironmentSVG frame={frame - 568} />
                </FrameLayout>
            </Sequence>

            {/* SCENE 6: Precision Control (704-840 frames) */}
            <Sequence from={704} durationInFrames={136}>
                <FrameLayout>
                    <TextBlock
                        headline="Surgical Level Precision"
                        subtitle="Fine motor skills for complex tasks"
                        frame={frame - 704}
                    />
                    <PrecisionArmSVG frame={frame - 704} />
                </FrameLayout>
            </Sequence>

            {/* SCENE 7: Thinking Process (840-976 frames) */}
            <Sequence from={840} durationInFrames={136}>
                <FrameLayout>
                    <TextBlock
                        headline="Thinks Before Acting"
                        subtitle="Reasoning through every decision"
                        frame={frame - 840}
                    />
                    <ThinkingFlowSVG frame={frame - 840} />
                </FrameLayout>
            </Sequence>

            {/* SCENE 8: Multiple Forms (976-1136 frames) */}
            <Sequence from={976} durationInFrames={160}>
                <FrameLayout>
                    <TextBlock
                        headline="One Model Infinite Forms"
                        subtitle="Works across any robotic embodiment"
                        frame={frame - 976}
                    />
                    <MultipleFormsSVG frame={frame - 976} />
                </FrameLayout>
            </Sequence>

            {/* SCENE 9: Real World Impact (1136-1272 frames) */}
            <Sequence from={1136} durationInFrames={136}>
                <FrameLayout>
                    <TextBlock
                        headline="Transforms Every Industry"
                        frame={frame - 1136}
                    />
                    <IndustryImpactSVG frame={frame - 1136} />
                </FrameLayout>
            </Sequence>

            {/* SCENE 10: Tagline Power (1272-1408 frames) */}
            <Sequence from={1272} durationInFrames={136}>
                <FrameLayout>
                    <TaglineSVG frame={frame - 1272} />
                    <div style={{ marginTop: '40px' }}>
                        <TextBlock
                            headline="The Future Of AI Is Here"
                            frame={frame - 1272}
                            delay={70}
                        />
                    </div>
                </FrameLayout>
            </Sequence>

            {/* SCENE 11: Brand Finale (1408-1500 frames) */}
            <Sequence from={1408} durationInFrames={92}>
                <FrameLayout>
                    <BrandFinaleSVG frame={frame - 1408} />
                    <div style={{ marginTop: '20px', textAlign: 'center' }}>
                        <TextBlock
                            headline="Google DeepMind"
                            subtitle="deepmind.google/models/gemini-robotics"
                            frame={frame - 1408}
                            delay={30}
                        />
                    </div>
                </FrameLayout>
            </Sequence>
        </AbsoluteFill>
    );
};

export const GEMINIROBOTICS_20260225_DURATION = 1500;
export default GeminiRobotics;
