import { AbsoluteFill, useCurrentFrame, interpolate, staticFile, Img, Sequence } from "remotion";
import { loadFont } from "@remotion/google-fonts/DMSans";

const { fontFamily } = loadFont();

export const DURATION = 1500; // 50 seconds at 30fps

const BRAND = {
    primary: 'rgb(0, 101, 204)',
    secondary: 'rgb(251, 191, 36)',
    success: 'rgb(34, 197, 94)',
    danger: 'rgb(239, 68, 68)',
};

const PremiumBackground: React.FC = () => {
    const frame = useCurrentFrame();

    const gradientX = 30 + Math.sin(frame * 0.008) * 10;
    const gradientY = 30 + Math.cos(frame * 0.006) * 10;

    return (
        <AbsoluteFill style={{ backgroundColor: '#0a0a0f' }}>
            <div style={{
                position: 'absolute',
                width: '120%',
                height: '120%',
                left: '-10%',
                top: '-10%',
                background: `radial-gradient(ellipse at ${gradientX}% ${gradientY}%,
                    rgba(0, 101, 204, 0.15) 0%,
                    rgba(0, 101, 204, 0.05) 30%,
                    transparent 60%)`,
                filter: 'blur(40px)',
            }} />

            <div style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                background: `radial-gradient(ellipse at ${70 - gradientX * 0.5}% ${80 - gradientY * 0.5}%,
                    rgba(236, 72, 153, 0.1) 0%,
                    transparent 50%)`,
                filter: 'blur(60px)',
            }} />

            <div style={{
                position: 'absolute',
                inset: 0,
                opacity: 0.03,
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%' height='100%' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            }} />

            <svg style={{ position: 'absolute', inset: 0, opacity: 0.1 }}>
                {[0, 1, 2, 3, 4].map(i => {
                    const y = 200 + i * 180;
                    const wave = Math.sin(frame * 0.02 + i) * 30;
                    return (
                        <path
                            key={i}
                            d={`M -100 ${y + wave} Q 480 ${y + wave + 50} 960 ${y + wave} Q 1440 ${y + wave - 50} 2020 ${y + wave}`}
                            stroke="rgba(255,255,255,0.3)"
                            strokeWidth="1"
                            fill="none"
                            strokeDasharray="8 16"
                            strokeDashoffset={-frame * 0.5}
                        />
                    );
                })}
            </svg>
        </AbsoluteFill>
    );
};

const NetworkSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const animationStart = 40;
    const progress = interpolate(frame, [animationStart, animationStart + 60], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    return (
        <svg width="720" height="480" viewBox="0 0 600 400">
            <circle
                cx="300"
                cy="200"
                r="50"
                fill="rgba(0, 101, 204, 0.3)"
                stroke="#ffffff"
                strokeWidth="4"
                opacity={progress}
            />
            <circle
                cx="300"
                cy="200"
                r="35"
                fill="none"
                stroke="rgba(0, 101, 204, 0.8)"
                strokeWidth="2"
                strokeDasharray="5,5"
                strokeDashoffset={-frame * 0.2}
                opacity={progress}
            />
            <text
                x="300"
                y="208"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="16"
                fontWeight="700"
                opacity={progress}
            >
                Learning
            </text>
            <text
                x="300"
                y="222"
                textAnchor="middle"
                fill="rgba(255,255,255,0.8)"
                fontSize="12"
                fontWeight="500"
                opacity={progress}
            >
                Hub
            </text>

            {[0, 1, 2, 3, 4, 5].map(i => {
                const angle = (i * 60) * Math.PI / 180;
                const radius = 120;
                const x = 300 + Math.cos(angle) * radius;
                const y = 200 + Math.sin(angle) * radius;
                const nodeProgress = interpolate(frame, [animationStart + i * 8, animationStart + i * 8 + 20], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });

                return (
                    <g key={i} opacity={nodeProgress}>
                        <line
                            x1="300"
                            y1="200"
                            x2={x}
                            y2={y}
                            stroke="#ffffff"
                            strokeWidth="3"
                            strokeOpacity="0.8"
                            strokeDasharray="8 4"
                            strokeDashoffset={-frame * 0.2}
                        />
                        <circle
                            cx={x}
                            cy={y}
                            r="25"
                            fill="rgba(255, 255, 255, 0.15)"
                            stroke="#ffffff"
                            strokeWidth="3"
                        />
                        <circle
                            cx={x}
                            cy={y}
                            r="15"
                            fill="none"
                            stroke="rgba(0, 101, 204, 0.8)"
                            strokeWidth="2"
                            strokeDasharray="3,3"
                        />
                        <circle
                            cx={x}
                            cy={y}
                            r={8 + Math.sin(frame * 0.1 + i) * 3}
                            fill="#ffffff"
                            opacity="0.9"
                        />
                    </g>
                );
            })}
        </svg>
    );
};

const DrainingSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const progress = interpolate(frame, [40, 100], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    return (
        <svg width="600" height="420" viewBox="0 0 500 350">
            {[0, 1, 2, 3, 4].map(i => {
                const x = 100 + i * 80;
                const y = interpolate(progress, [0, 1], [100, 300]);
                const opacity = interpolate(progress, [0, 0.8, 1], [1, 1, 0]);
                
                return (
                    <g key={i}>
                        <circle
                            cx={x + Math.sin(frame * 0.05 + i) * 10}
                            cy={y + i * 20 - 20}
                            r="25"
                            fill="rgba(255, 255, 255, 0.1)"
                            stroke="#ffffff"
                            strokeWidth="2"
                            opacity={opacity}
                        />
                        <text
                            x={x + Math.sin(frame * 0.05 + i) * 10}
                            y={y + i * 20 + 8}
                            textAnchor="middle"
                            fill="#ffffff"
                            fontSize="40"
                            fontWeight="700"
                            opacity={opacity}
                        >
                            $
                        </text>
                    </g>
                );
            })}

            {[0, 1, 2].map(i => {
                const x = 150 + i * 100;
                const rotation = progress * (i % 2 === 0 ? 15 : -15);
                const opacity = interpolate(progress, [0, 1], [1, 0.2]);

                return (
                    <g key={i} transform={`translate(${x}, 120) rotate(${rotation})`} opacity={opacity}>
                        <rect
                            x="-40"
                            y="-30"
                            width="80"
                            height="60"
                            rx="8"
                            fill="rgba(255, 255, 255, 0.1)"
                            stroke="#ffffff"
                            strokeWidth="3"
                            strokeDasharray="8 4"
                        />
                        <rect
                            x="-30"
                            y="-20"
                            width="60"
                            height="40"
                            rx="4"
                            fill="none"
                            stroke="rgba(239, 68, 68, 0.8)"
                            strokeWidth="2"
                        />
                        <path
                            d="M -20 -10 L 20 10 M 20 -10 L -20 10"
                            stroke="#ffffff"
                            strokeWidth="4"
                            strokeLinecap="round"
                        />
                    </g>
                );
            })}

            <text
                x="250"
                y="280"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="20"
                fontWeight="700"
                opacity={progress}
            >
                Budget Drain • No Scale • No Results
            </text>
        </svg>
    );
};

const ControlSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const progress = interpolate(frame, [30, 90], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    return (
        <svg width="720" height="480" viewBox="0 0 600 400">
            <rect
                x="150"
                y="100"
                width="300"
                height="200"
                rx="12"
                fill="rgba(255, 255, 255, 0.15)"
                stroke="#ffffff"
                strokeWidth="3"
                opacity={progress}
            />
            <rect
                x="160"
                y="110"
                width="280"
                height="180"
                rx="8"
                fill="none"
                stroke="rgba(0, 101, 204, 0.8)"
                strokeWidth="2"
                strokeDasharray="5,5"
                opacity={progress}
            />

            <rect x="170" y="120" width="80" height="40" rx="4" fill="rgba(255, 255, 255, 0.2)" stroke="#ffffff" strokeWidth="2" opacity={progress * 0.8} />
            <rect x="270" y="120" width="80" height="40" rx="4" fill="rgba(255, 255, 255, 0.2)" stroke="#ffffff" strokeWidth="2" opacity={progress * 0.8} />
            <rect x="370" y="120" width="60" height="40" rx="4" fill="rgba(255, 255, 255, 0.2)" stroke="#ffffff" strokeWidth="2" opacity={progress * 0.8} />

            {[0, 1, 2, 3].map(i => {
                const angle = (i * 90) * Math.PI / 180;
                const startX = 300;
                const startY = 200;
                const endX = 300 + Math.cos(angle) * 150;
                const endY = 200 + Math.sin(angle) * 120;
                
                const lineProgress = interpolate(frame, [50 + i * 10, 80 + i * 10], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });

                return (
                    <g key={i}>
                        <line
                            x1={startX}
                            y1={startY}
                            x2={interpolate(lineProgress, [0, 1], [startX, endX])}
                            y2={interpolate(lineProgress, [0, 1], [startY, endY])}
                            stroke="#ffffff"
                            strokeWidth="4"
                            strokeDasharray="8 4"
                            strokeOpacity="0.9"
                        />
                        <circle
                            cx={endX}
                            cy={endY}
                            r="20"
                            fill="rgba(255, 255, 255, 0.2)"
                            stroke="#ffffff"
                            strokeWidth="3"
                            opacity={lineProgress}
                        />
                        <circle
                            cx={endX}
                            cy={endY}
                            r="12"
                            fill="rgba(0, 101, 204, 0.8)"
                            opacity={lineProgress}
                        />
                    </g>
                );
            })}

            <text
                x="300"
                y="340"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="18"
                fontWeight="700"
                opacity={progress}
            >
                Your Learning Command Center
            </text>
        </svg>
    );
};

const RevenueSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const progress = interpolate(frame, [30, 90], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    return (
        <svg width="600" height="420" viewBox="0 0 500 350">
            <path
                d="M 50 300 L 100 250 L 150 220 L 200 180 L 250 120 L 300 80 L 350 50 L 400 30 L 450 20"
                fill="none"
                stroke="#ffffff"
                strokeWidth="5"
                strokeDasharray="400"
                strokeDashoffset={400 - progress * 400}
            />
            <path
                d="M 50 300 L 100 250 L 150 220 L 200 180 L 250 120 L 300 80 L 350 50 L 400 30 L 450 20"
                fill="none"
                stroke="rgba(34, 197, 94, 0.8)"
                strokeWidth="3"
                strokeDasharray="400"
                strokeDashoffset={400 - progress * 400}
            />

            {[100, 150, 200, 250, 300, 350, 400, 450].map((x, i) => {
                const y = 250 - i * 30;
                const pointProgress = interpolate(frame, [40 + i * 8, 60 + i * 8], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });

                return (
                    <g key={i}>
                        <circle
                            cx={x}
                            cy={y}
                            r="8"
                            fill="#ffffff"
                            stroke="rgba(34, 197, 94, 0.8)"
                            strokeWidth="3"
                            opacity={pointProgress}
                        />
                        <circle
                            cx={x}
                            cy={y}
                            r="4"
                            fill="rgba(34, 197, 94, 0.9)"
                            opacity={pointProgress}
                        />
                    </g>
                );
            })}

            {[0, 1, 2].map(i => {
                const x = 150 + i * 100;
                const certY = interpolate(progress, [0, 1], [180, 220]);
                const dollarY = interpolate(progress, [0, 1], [220, 140]);
                const certOpacity = interpolate(progress, [0, 0.5, 1], [1, 1, 0]);
                const dollarOpacity = interpolate(progress, [0.5, 1], [0, 1], { extrapolateLeft: 'clamp' });

                return (
                    <g key={i}>
                        <rect
                            x={x - 25}
                            y={certY - 15}
                            width="50"
                            height="30"
                            rx="4"
                            fill="rgba(255, 255, 255, 0.2)"
                            stroke="#ffffff"
                            strokeWidth="2"
                            opacity={certOpacity}
                        />
                        <rect
                            x={x - 20}
                            y={certY - 10}
                            width="40"
                            height="20"
                            rx="2"
                            fill="rgba(251, 191, 36, 0.8)"
                            opacity={certOpacity}
                        />
                        
                        <circle
                            cx={x}
                            cy={dollarY}
                            r="20"
                            fill="rgba(255, 255, 255, 0.2)"
                            stroke="#ffffff"
                            strokeWidth="2"
                            opacity={dollarOpacity}
                        />
                        <text
                            x={x}
                            y={dollarY + 8}
                            textAnchor="middle"
                            fill="#ffffff"
                            fontSize="32"
                            fontWeight="700"
                            opacity={dollarOpacity}
                        >
                            $
                        </text>
                    </g>
                );
            })}

            <text
                x="250"
                y="330"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="18"
                fontWeight="700"
                opacity={progress}
            >
                Revenue-Generating Learning
            </text>
        </svg>
    );
};

const PathwaySVG: React.FC<{ frame: number }> = ({ frame }) => {
    const progress = interpolate(frame, [30, 90], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const pathPoints = [
        { x: 100, y: 200, type: "Tips" },
        { x: 200, y: 150, type: "Course" },
        { x: 300, y: 180, type: "Live" },
        { x: 400, y: 120, type: "Cert" }
    ];

    return (
        <svg width="600" height="360" viewBox="0 0 500 300">
            <path
                d="M 100 200 Q 150 120 200 150 Q 250 200 300 180 Q 350 100 400 120"
                fill="none"
                stroke="#ffffff"
                strokeWidth="4"
                strokeDasharray="300"
                strokeDashoffset={300 - progress * 300}
            />
            <path
                d="M 100 200 Q 150 120 200 150 Q 250 200 300 180 Q 350 100 400 120"
                fill="none"
                stroke="rgba(0, 101, 204, 0.8)"
                strokeWidth="2"
                strokeDasharray="300"
                strokeDashoffset={300 - progress * 300}
            />

            {pathPoints.map((point, i) => {
                const moduleProgress = interpolate(frame, [40 + i * 15, 65 + i * 15], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });

                return (
                    <g key={i} opacity={moduleProgress}>
                        <circle
                            cx={point.x}
                            cy={point.y}
                            r="30"
                            fill="rgba(255, 255, 255, 0.2)"
                            stroke="#ffffff"
                            strokeWidth="3"
                        />
                        <circle
                            cx={point.x}
                            cy={point.y}
                            r="20"
                            fill="none"
                            stroke="rgba(0, 101, 204, 0.8)"
                            strokeWidth="2"
                            strokeDasharray="5,5"
                        />
                        <text
                            x={point.x}
                            y={point.y + 4}
                            textAnchor="middle"
                            fill="#ffffff"
                            fontSize="12"
                            fontWeight="700"
                        >
                            {point.type}
                        </text>
                        <text
                            x={point.x}
                            y={point.y + 50}
                            textAnchor="middle"
                            fill="#ffffff"
                            fontSize="14"
                            fontWeight="600"
                        >
                            Module {i + 1}
                        </text>
                    </g>
                );
            })}

            <circle
                cx="450"
                cy="100"
                r="20"
                fill="rgba(255, 255, 255, 0.3)"
                stroke="#ffffff"
                strokeWidth="3"
                opacity={interpolate(progress, [0.8, 1], [0, 1], { extrapolateLeft: 'clamp' })}
            />
            <circle
                cx="450"
                cy="100"
                r="12"
                fill="rgba(34, 197, 94, 0.8)"
                opacity={interpolate(progress, [0.8, 1], [0, 1], { extrapolateLeft: 'clamp' })}
            />
            <path
                d="M 442 100 L 448 106 L 458 90"
                fill="none"
                stroke="white"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={interpolate(progress, [0.8, 1], [0, 1], { extrapolateLeft: 'clamp' })}
            />
        </svg>
    );
};

const IntegrationSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const progress = interpolate(frame, [30, 90], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const platforms = [
        { x: 150, y: 120, name: "SF" },
        { x: 350, y: 120, name: "Pay" },
        { x: 100, y: 220, name: "CRM" },
        { x: 250, y: 280, name: "API" },
        { x: 400, y: 220, name: "LMS" }
    ];

    return (
        <svg width="600" height="420" viewBox="0 0 500 350">
            <circle
                cx="250"
                cy="200"
                r="40"
                fill="rgba(255, 255, 255, 0.2)"
                stroke="#ffffff"
                strokeWidth="4"
                opacity={progress}
            />
            <circle
                cx="250"
                cy="200"
                r="28"
                fill="none"
                stroke="rgba(0, 101, 204, 0.8)"
                strokeWidth="2"
                strokeDasharray="5,5"
                strokeDashoffset={-frame * 0.2}
                opacity={progress}
            />
            <text
                x="250"
                y="202"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="14"
                fontWeight="700"
                opacity={progress}
            >
                Skilljar
            </text>
            <text
                x="250"
                y="215"
                textAnchor="middle"
                fill="rgba(255,255,255,0.8)"
                fontSize="10"
                fontWeight="500"
                opacity={progress}
            >
                Platform
            </text>

            {platforms.map((platform, i) => {
                const nodeProgress = interpolate(frame, [40 + i * 10, 70 + i * 10], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });

                const dataFlow = Math.sin(frame * 0.15 + i) * 0.5 + 0.5;

                return (
                    <g key={i} opacity={nodeProgress}>
                        <line
                            x1="250"
                            y1="200"
                            x2={platform.x}
                            y2={platform.y}
                            stroke="#ffffff"
                            strokeWidth="3"
                            strokeOpacity="0.8"
                            strokeDasharray="8 4"
                            strokeDashoffset={-frame * 0.3}
                        />
                        
                        <circle
                            cx={250 + (platform.x - 250) * dataFlow}
                            cy={200 + (platform.y - 200) * dataFlow}
                            r="6"
                            fill="#ffffff"
                            opacity="0.9"
                        />
                        <circle
                            cx={250 + (platform.x - 250) * dataFlow}
                            cy={200 + (platform.y - 200) * dataFlow}
                            r="3"
                            fill="rgba(0, 101, 204, 0.8)"
                            opacity="0.8"
                        />

                        <circle
                            cx={platform.x}
                            cy={platform.y}
                            r="25"
                            fill="rgba(255, 255, 255, 0.2)"
                            stroke="#ffffff"
                            strokeWidth="3"
                        />
                        <circle
                            cx={platform.x}
                            cy={platform.y}
                            r="15"
                            fill="rgba(251, 191, 36, 0.3)"
                            stroke="rgba(251, 191, 36, 0.8)"
                            strokeWidth="2"
                        />
                        <text
                            x={platform.x}
                            y={platform.y + 4}
                            textAnchor="middle"
                            fill="#ffffff"
                            fontSize="12"
                            fontWeight="700"
                        >
                            {platform.name}
                        </text>
                    </g>
                );
            })}

            <text
                x="250"
                y="320"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="16"
                fontWeight="700"
                opacity={progress}
            >
                Seamless Integration Everywhere
            </text>
        </svg>
    );
};

const AnalyticsSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const progress = interpolate(frame, [30, 90], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    return (
        <svg width="720" height="420" viewBox="0 0 600 350">
            <rect
                x="50"
                y="50"
                width="500"
                height="250"
                rx="12"
                fill="rgba(255, 255, 255, 0.1)"
                stroke="#ffffff"
                strokeWidth="3"
                opacity={progress}
            />
            <rect
                x="60"
                y="60"
                width="480"
                height="230"
                rx="8"
                fill="none"
                stroke="rgba(0, 101, 204, 0.6)"
                strokeWidth="2"
                strokeDasharray="8,4"
                opacity={progress}
            />

            {[
                { x: 80, y: 80, label: "NPS", value: "+19", color: 'rgba(34, 197, 94, 0.9)' },
                { x: 220, y: 80, label: "Revenue", value: "$1M+", color: 'rgba(251, 191, 36, 0.9)' },
                { x: 360, y: 80, label: "Time-to-Value", value: "2x", color: 'rgba(99, 102, 241, 0.9)' }
            ].map((metric, i) => {
                const cardProgress = interpolate(frame, [40 + i * 15, 70 + i * 15], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });

                return (
                    <g key={i} opacity={cardProgress}>
                        <rect
                            x={metric.x}
                            y={metric.y}
                            width="100"
                            height="60"
                            rx="8"
                            fill="rgba(255,255,255,0.15)"
                            stroke="#ffffff"
                            strokeWidth="2"
                        />
                        <rect
                            x={metric.x + 5}
                            y={metric.y + 5}
                            width="90"
                            height="50"
                            rx="6"
                            fill="none"
                            stroke={metric.color}
                            strokeWidth="1"
                            strokeDasharray="4,2"
                        />
                        <text
                            x={metric.x + 50}
                            y={metric.y + 25}
                            textAnchor="middle"
                            fill="#ffffff"
                            fontSize="20"
                            fontWeight="700"
                        >
                            {metric.value}
                        </text>
                        <text
                            x={metric.x + 50}
                            y={metric.y + 45}
                            textAnchor="middle"
                            fill="rgba(255,255,255,0.8)"
                            fontSize="12"
                            fontWeight="600"
                        >
                            {metric.label}
                        </text>
                    </g>
                );
            })}

            {[0, 1].map(i => {
                const lineProgress = interpolate(frame, [80 + i * 10, 100 + i * 10], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });

                return (
                    <line
                        key={i}
                        x1={180 + i * 140}
                        y1="110"
                        x2={220 + i * 140}
                        y2="110"
                        stroke="#ffffff"
                        strokeWidth="3"
                        strokeDasharray="40"
                        strokeDashoffset={40 - lineProgress * 40}
                    />
                );
            })}

            <path
                d="M 100 200 L 150 190 L 200 170 L 250 160 L 300 140 L 350 130 L 400 110 L 450 100 L 500 90"
                fill="none"
                stroke="#ffffff"
                strokeWidth="4"
                strokeDasharray="400"
                strokeDashoffset={400 - progress * 400}
            />
            <path
                d="M 100 200 L 150 190 L 200 170 L 250 160 L 300 140 L 350 130 L 400 110 L 450 100 L 500 90"
                fill="none"
                stroke="rgba(34, 197, 94, 0.8)"
                strokeWidth="2"
                strokeDasharray="400"
                strokeDashoffset={400 - progress * 400}
            />

            <text
                x="300"
                y="320"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="16"
                fontWeight="700"
                opacity={progress}
            >
                Measurable Business Impact
            </text>
        </svg>
    );
};

const ProofSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const progress = interpolate(frame, [30, 90], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const companies = [
        { x: 150, name: "Egnyte", metric: "2x Faster" },
        { x: 300, name: "Asana", metric: "+19 NPS" },
        { x: 450, name: "Smartsheet", metric: "$1M+ Rev" }
    ];

    return (
        <svg width="720" height="360" viewBox="0 0 600 300">
            {companies.map((company, i) => {
                const companyProgress = interpolate(frame, [30 + i * 20, 60 + i * 20], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });

                const pulse = Math.sin(frame * 0.1 + i) * 0.2 + 1;

                return (
                    <g key={i} opacity={companyProgress}>
                        <circle
                            cx={company.x}
                            cy="120"
                            r="40"
                            fill="rgba(255, 255, 255, 0.2)"
                            stroke="#ffffff"
                            strokeWidth="3"
                            transform={`scale(${pulse})`}
                            style={{ transformOrigin: `${company.x}px 120px` }}
                        />
                        <circle
                            cx={company.x}
                            cy="120"
                            r="28"
                            fill="rgba(0, 101, 204, 0.3)"
                            stroke="rgba(0, 101, 204, 0.8)"
                            strokeWidth="2"
                            strokeDasharray="5,5"
                            transform={`scale(${pulse})`}
                            style={{ transformOrigin: `${company.x}px 120px` }}
                        />
                        <text
                            x={company.x}
                            y="128"
                            textAnchor="middle"
                            fill="#ffffff"
                            fontSize="14"
                            fontWeight="700"
                        >
                            {company.name}
                        </text>

                        <rect
                            x={company.x - 45}
                            y="180"
                            width="90"
                            height="40"
                            rx="8"
                            fill="rgba(255, 255, 255, 0.2)"
                            stroke="#ffffff"
                            strokeWidth="2"
                        />
                        <rect
                            x={company.x - 40}
                            y="185"
                            width="80"
                            height="30"
                            rx="6"
                            fill="rgba(34, 197, 94, 0.3)"
                            stroke="rgba(34, 197, 94, 0.8)"
                            strokeWidth="1"
                        />
                        <text
                            x={company.x}
                            y="204"
                            textAnchor="middle"
                            fill="#ffffff"
                            fontSize="16"
                            fontWeight="700"
                        >
                            {company.metric}
                        </text>

                        <line
                            x1={company.x}
                            y1="160"
                            x2={company.x}
                            y2="180"
                            stroke="#ffffff"
                            strokeWidth="3"
                            strokeDasharray="4 4"
                            strokeOpacity="0.8"
                        />
                    </g>
                );
            })}

            <text
                x="300"
                y="270"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="18"
                fontWeight="700"
                opacity={progress}
            >
                Trusted by Industry Leaders
            </text>
        </svg>
    );
};

const CTASVG: React.FC<{ frame: number }> = ({ frame }) => {
    const pulse = Math.sin(frame * 0.15) * 0.5 + 0.5;
    const rocketY = interpolate(Math.sin(frame * 0.1), [-1, 1], [-10, 10]);
    
    return (
        <svg width="480" height="360" viewBox="0 0 400 300">
            {[0, 1, 2].map(i => {
                const scale = 1 + pulse * 0.3 + i * 0.1;
                const opacity = (1 - pulse) * 0.3 + 0.1;
                
                return (
                    <circle
                        key={i}
                        cx="200"
                        cy="200"
                        r="80"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="3"
                        opacity={opacity}
                        transform={`scale(${scale})`}
                        style={{ transformOrigin: '200px 200px' }}
                    />
                );
            })}

            <g transform={`translate(200, ${150 + rocketY})`}>
                <circle cx="0" cy="-5" r="25" fill="rgba(255, 255, 255, 0.2)" stroke="#ffffff" strokeWidth="2" />
                <path
                    d="M 0 -20 L -10 10 L 0 5 L 10 10 Z"
                    fill="#ffffff"
                    stroke="rgba(0, 101, 204, 0.8)"
                    strokeWidth="2"
                />
                
                <path
                    d="M -5 10 L 0 25 L 5 10"
                    fill="rgba(251, 191, 36, 0.8)"
                    opacity={pulse}
                />
                <path
                    d="M -8 12 L 0 30 L 8 12"
                    fill="rgba(239, 68, 68, 0.6)"
                    opacity={pulse * 0.8}
                />
            </g>

            <path
                d="M 200 50 L 180 70 M 200 50 L 220 70 M 200 50 L 200 90"
                stroke="#ffffff"
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray="100"
                strokeDashoffset={100 - (frame * 2) % 100}
            />
        </svg>
    );
};

const BrandLogoSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const drawProgress = interpolate(frame, [20, 80], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const fillOpacity = interpolate(drawProgress, [0.8, 1], [0, 1], { 
        extrapolateLeft: 'clamp' 
    });

    return (
        <svg width="400" height="100" viewBox="0 0 400 100">
            <text
                x="200"
                y="60"
                textAnchor="middle"
                fill="none"
                stroke={BRAND.primary}
                strokeWidth="2"
                fontSize="48"
                fontWeight="800"
                fontFamily={fontFamily}
                strokeDasharray="800"
                strokeDashoffset={800 - drawProgress * 800}
            />

            <text
                x="200"
                y="60"
                textAnchor="middle"
                fill={BRAND.primary}
                fontSize="48"
                fontWeight="800"
                fontFamily={fontFamily}
                opacity={fillOpacity}
            >
                Skilljar
            </text>
        </svg>
    );
};

const Scene1Hook: React.FC = () => {
    const frame = useCurrentFrame();
    
    const blur = interpolate(frame, [0, 30], [20, 0], { extrapolateRight: 'clamp' });
    const headlineOpacity = interpolate(frame, [15, 40], [0, 1], { extrapolateRight: 'clamp' });
    const headlineY = interpolate(frame, [15, 40], [30, 0], { extrapolateRight: 'clamp' });
    const subtitleOpacity = interpolate(frame, [35, 55], [0, 1], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill style={{ filter: `blur(${blur}px)` }}>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
            }}>
                <h1 style={{
                    fontSize: 72,
                    fontWeight: 800,
                    color: '#ffffff',
                    textAlign: 'center',
                    opacity: headlineOpacity,
                    transform: `translateY(${headlineY}px)`,
                    maxWidth: 1000,
                    fontFamily,
                }}>
                    Learning That Lives Everywhere
                </h1>

                <p style={{
                    fontSize: 32,
                    fontWeight: 400,
                    color: 'rgba(255,255,255,0.6)',
                    marginTop: 20,
                    opacity: subtitleOpacity,
                    fontFamily,
                }}>
                    Transform customer education into revenue
                </p>

                <div style={{ marginTop: 50 }}>
                    <NetworkSVG frame={frame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene2Problem: React.FC = () => {
    const frame = useCurrentFrame();
    
    const words = "Training Drains Your Budget".split(' ');

    return (
        <AbsoluteFill>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
            }}>
                <h1 style={{
                    fontSize: 64,
                    fontWeight: 700,
                    color: '#ffffff',
                    textAlign: 'center',
                    maxWidth: 900,
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'center',
                    gap: '0 16px',
                    fontFamily,
                }}>
                    {words.map((word, i) => {
                        const wordOpacity = interpolate(
                            frame,
                            [10 + i * 8, 18 + i * 8],
                            [0, 1],
                            { extrapolateRight: 'clamp', extrapolateLeft: 'clamp' }
                        );
                        return (
                            <span key={i} style={{ opacity: wordOpacity }}>{word}</span>
                        );
                    })}
                </h1>

                <p style={{
                    fontSize: 28,
                    color: 'rgba(255,255,255,0.5)',
                    marginTop: 16,
                    opacity: interpolate(frame, [50, 70], [0, 1], { extrapolateRight: 'clamp' }),
                    fontFamily,
                }}>
                    One-to-one sessions and static videos don't scale
                </p>

                <div style={{ marginTop: 50 }}>
                    <DrainingSVG frame={frame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene3ProductReveal: React.FC = () => {
    const frame = useCurrentFrame();
    
    const headlineOpacity = interpolate(frame, [5, 30], [0, 1], { extrapolateRight: 'clamp' });
    const headlineY = interpolate(frame, [5, 30], [40, 0], { extrapolateRight: 'clamp' });
    const imageOpacity = interpolate(frame, [25, 50], [0, 1], { extrapolateRight: 'clamp' });
    const imageBlur = interpolate(frame, [25, 50], [15, 0], { extrapolateRight: 'clamp' });
    const imageRotateY = interpolate(frame, [25, 60], [-15, 0], { extrapolateRight: 'clamp' });
    const imageRotateX = interpolate(frame, [25, 60], [8, 0], { extrapolateRight: 'clamp' });
    const imageScale = interpolate(frame, [25, 136], [0.95, 1.05], { extrapolateRight: 'clamp' });
    const glowIntensity = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });

    return (
        <AbsoluteFill>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
            }}>
                <h1 style={{
                    fontSize: 56,
                    fontWeight: 700,
                    color: '#ffffff',
                    textAlign: 'center',
                    opacity: headlineOpacity,
                    transform: `translateY(${headlineY}px)`,
                    marginBottom: 40,
                    fontFamily,
                }}>
                    Take Control Of Learning
                </h1>

                <div style={{
                    position: 'relative',
                    opacity: imageOpacity,
                    filter: `blur(${imageBlur}px)`,
                    transform: `
                        perspective(1200px)
                        rotateY(${imageRotateY}deg)
                        rotateX(${imageRotateX}deg)
                        scale(${imageScale})
                    `,
                }}>
                    <div style={{
                        position: 'absolute',
                        inset: -40,
                        background: `radial-gradient(ellipse at center,
                            rgba(0, 101, 204, ${0.4 * glowIntensity}) 0%,
                            rgba(0, 101, 204, ${0.1 * glowIntensity}) 40%,
                            transparent 70%)`,
                        filter: 'blur(30px)',
                        zIndex: -1,
                    }} />

                    <Img
                        src={staticFile('Skilljaryh9pk/hero.png')}
                        style={{
                            width: 900,
                            height: 'auto',
                            borderRadius: 12,
                            boxShadow: `
                                0 25px 50px rgba(0,0,0,0.5),
                                0 0 100px rgba(0, 101, 204, ${0.3 * glowIntensity})
                            `,
                        }}
                    />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene4Revenue: React.FC = () => {
    const frame = useCurrentFrame();

    return (
        <AbsoluteFill>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
            }}>
                <h1 style={{
                    fontSize: 56,
                    fontWeight: 700,
                    color: '#ffffff',
                    textAlign: 'center',
                    fontFamily,
                }}>
                    Turn Training Into Profit
                </h1>

                <p style={{
                    fontSize: 28,
                    color: 'rgba(255,255,255,0.6)',
                    marginTop: 16,
                    fontFamily,
                }}>
                    Subscriptions, certifications, and course sales
                </p>

                <div style={{ marginTop: 50 }}>
                    <RevenueSVG frame={frame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene5Pathways: React.FC = () => {
    const frame = useCurrentFrame();

    return (
        <AbsoluteFill>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
            }}>
                <h1 style={{
                    fontSize: 56,
                    fontWeight: 700,
                    color: '#ffffff',
                    textAlign: 'center',
                    fontFamily,
                }}>
                    Dynamic Learning Journeys
                </h1>

                <p style={{
                    fontSize: 28,
                    color: 'rgba(255,255,255,0.6)',
                    marginTop: 16,
                    fontFamily,
                }}>
                    Microlearning, courses, live sessions, certifications
                </p>

                <div style={{ marginTop: 50 }}>
                    <PathwaySVG frame={frame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene6Integration: React.FC = () => {
    const frame = useCurrentFrame();

    return (
        <AbsoluteFill>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
            }}>
                <h1 style={{
                    fontSize: 56,
                    fontWeight: 700,
                    color: '#ffffff',
                    textAlign: 'center',
                    fontFamily,
                }}>
                    Integrate With Everything
                </h1>

                <p style={{
                    fontSize: 28,
                    color: 'rgba(255,255,255,0.6)',
                    marginTop: 16,
                    fontFamily,
                }}>
                    Salesforce, payment processors, your existing tools
                </p>

                <div style={{ marginTop: 50 }}>
                    <IntegrationSVG frame={frame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene7Demo: React.FC = () => {
    const frame = useCurrentFrame();

    return (
        <AbsoluteFill>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
            }}>
                <h1 style={{
                    fontSize: 56,
                    fontWeight: 700,
                    color: '#ffffff',
                    textAlign: 'center',
                    fontFamily,
                    marginBottom: 40,
                }}>
                    See It In Action
                </h1>

                <div style={{
                    transform: `scale(${interpolate(frame, [20, 136], [0.95, 1.02])})`,
                    marginTop: 50,
                }}>
                    <Img
                        src={staticFile('Skilljaryh9pk/hero.png')}
                        style={{
                            width: 800,
                            height: 'auto',
                            borderRadius: 12,
                            boxShadow: '0 25px 50px rgba(0,0,0,0.4)',
                        }}
                    />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene8Analytics: React.FC = () => {
    const frame = useCurrentFrame();

    return (
        <AbsoluteFill>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
            }}>
                <h1 style={{
                    fontSize: 56,
                    fontWeight: 700,
                    color: '#ffffff',
                    textAlign: 'center',
                    fontFamily,
                }}>
                    Measure Real ROI
                </h1>

                <p style={{
                    fontSize: 28,
                    color: 'rgba(255,255,255,0.6)',
                    marginTop: 16,
                    fontFamily,
                }}>
                    Connect learning to business outcomes
                </p>

                <div style={{ marginTop: 50 }}>
                    <AnalyticsSVG frame={frame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene9Proof: React.FC = () => {
    const frame = useCurrentFrame();

    return (
        <AbsoluteFill>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
            }}>
                <h1 style={{
                    fontSize: 56,
                    fontWeight: 700,
                    color: '#ffffff',
                    textAlign: 'center',
                    fontFamily,
                }}>
                    Proven Results Delivered
                </h1>

                <p style={{
                    fontSize: 24,
                    color: 'rgba(255,255,255,0.6)',
                    marginTop: 16,
                    fontFamily,
                }}>
                    Egnyte: 2x faster • Asana: +19 NPS • Smartsheet: $1M+ revenue
                </p>

                <div style={{ marginTop: 50 }}>
                    <ProofSVG frame={frame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene10CTA: React.FC = () => {
    const frame = useCurrentFrame();

    const pulse = Math.sin(frame * 0.15) * 0.5 + 0.5;
    const buttonGlow = 20 + pulse * 20;
    const buttonScale = 1 + pulse * 0.02;

    return (
        <AbsoluteFill>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
            }}>
                <h1 style={{
                    fontSize: 64,
                    fontWeight: 800,
                    color: '#ffffff',
                    textAlign: 'center',
                    fontFamily,
                }}>
                    Start Your Learning Revolution
                </h1>

                <p style={{
                    fontSize: 28,
                    color: 'rgba(255,255,255,0.6)',
                    marginTop: 16,
                    marginBottom: 50,
                    fontFamily,
                }}>
                    Transform training into your competitive advantage
                </p>

                <div style={{
                    padding: '20px 60px',
                    background: `linear-gradient(135deg, ${BRAND.primary} 0%, ${BRAND.primary}CC 100%)`,
                    borderRadius: 12,
                    boxShadow: `0 0 ${buttonGlow}px ${BRAND.primary}80`,
                    transform: `scale(${buttonScale})`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                }}>
                    <span style={{
                        fontSize: 24,
                        fontWeight: 700,
                        color: '#ffffff',
                        fontFamily,
                    }}>
                        Get Started Today
                    </span>
                </div>

                <div style={{ marginTop: 50 }}>
                    <CTASVG frame={frame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene11Finale: React.FC = () => {
    const frame = useCurrentFrame();
    
    const taglineOpacity = interpolate(frame, [70, 95], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const glowScale = interpolate(frame, [75, 100], [0.5, 1.5], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });
    const glowOpacity = interpolate(frame, [75, 100, 130], [0, 0.5, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    return (
        <AbsoluteFill>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '100%',
                position: 'relative',
            }}>
                <div style={{
                    position: 'absolute',
                    width: 400,
                    height: 400,
                    borderRadius: '50%',
                    background: `radial-gradient(circle, ${BRAND.primary}66 0%, transparent 70%)`,
                    transform: `scale(${glowScale})`,
                    opacity: glowOpacity,
                }} />

                <BrandLogoSVG frame={frame} />

                <p style={{
                    fontSize: 24,
                    color: 'rgba(255,255,255,0.6)',
                    marginTop: 20,
                    opacity: taglineOpacity,
                    fontFamily,
                }}>
                    LMS Software for Customer Education & Training
                </p>

                <p style={{
                    fontSize: 20,
                    color: 'rgba(255,255,255,0.4)',
                    marginTop: 10,
                    opacity: taglineOpacity,
                    fontFamily,
                }}>
                    skilljar.com
                </p>
            </div>
        </AbsoluteFill>
    );
};

const SkilljarVideo: React.FC = () => {
    const sceneDuration = 136;
    const finaleDuration = 140;

    return (
        <AbsoluteFill style={{ fontFamily }}>
            {/* Continuous background running throughout entire video */}
            <Sequence from={0} durationInFrames={DURATION}>
                <PremiumBackground />
            </Sequence>

            <Sequence from={0} durationInFrames={sceneDuration}>
                <Scene1Hook />
            </Sequence>
            <Sequence from={sceneDuration} durationInFrames={sceneDuration}>
                <Scene2Problem />
            </Sequence>
            <Sequence from={sceneDuration * 2} durationInFrames={sceneDuration}>
                <Scene3ProductReveal />
            </Sequence>
            <Sequence from={sceneDuration * 3} durationInFrames={sceneDuration}>
                <Scene4Revenue />
            </Sequence>
            <Sequence from={sceneDuration * 4} durationInFrames={sceneDuration}>
                <Scene5Pathways />
            </Sequence>
            <Sequence from={sceneDuration * 5} durationInFrames={sceneDuration}>
                <Scene6Integration />
            </Sequence>
            <Sequence from={sceneDuration * 6} durationInFrames={sceneDuration}>
                <Scene7Demo />
            </Sequence>
            <Sequence from={sceneDuration * 7} durationInFrames={sceneDuration}>
                <Scene8Analytics />
            </Sequence>
            <Sequence from={sceneDuration * 8} durationInFrames={sceneDuration}>
                <Scene9Proof />
            </Sequence>
            <Sequence from={sceneDuration * 9} durationInFrames={sceneDuration}>
                <Scene10CTA />
            </Sequence>
            <Sequence from={sceneDuration * 10} durationInFrames={finaleDuration}>
                <Scene11Finale />
            </Sequence>
        </AbsoluteFill>
    );
};

export default SkilljarVideo;