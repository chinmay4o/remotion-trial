import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate, Img, staticFile } from 'remotion';

export const DURATION = 1500; // 50 seconds at 30fps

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
                    rgba(155, 93, 229, 0.15) 0%,
                    rgba(155, 93, 229, 0.05) 30%,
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

const CreatorMapSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const animationStart = 40;
    const progress = interpolate(frame, [animationStart, animationStart + 60], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const cities = [
        { x: 200, y: 180, name: 'Mumbai' },
        { x: 320, y: 220, name: 'Bangalore' },
        { x: 180, y: 160, name: 'Delhi' },
        { x: 340, y: 200, name: 'Chennai' },
        { x: 160, y: 200, name: 'Pune' },
    ];

    return (
        <svg width="500" height="350" viewBox="0 0 500 350">
            <path
                d="M 150 100 L 350 120 L 380 200 L 350 280 L 200 300 L 120 250 L 100 180 Z"
                fill="rgba(155, 93, 229, 0.1)"
                stroke="rgba(155, 93, 229, 0.3)"
                strokeWidth="2"
                opacity={progress}
            />

            {cities.map((city, i) => {
                const delay = i * 0.2;
                const cityProgress = interpolate(progress, [delay, delay + 0.5], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });
                const pulse = Math.sin(frame * 0.15 + i) * 0.3 + 0.7;

                return (
                    <g key={i} opacity={cityProgress}>
                        <circle
                            cx={city.x}
                            cy={city.y}
                            r={8 * pulse}
                            fill="rgba(155, 93, 229, 0.6)"
                            opacity={0.8}
                        />
                        <circle
                            cx={city.x}
                            cy={city.y}
                            r={15}
                            fill="none"
                            stroke="rgba(155, 93, 229, 0.4)"
                            strokeWidth="2"
                            opacity={pulse * 0.5}
                        />
                        <text
                            x={city.x}
                            y={city.y + 25}
                            textAnchor="middle"
                            fill="rgba(255,255,255,0.6)"
                            fontSize="12"
                        >
                            {city.name}
                        </text>
                    </g>
                );
            })}

            {cities.map((city, i) => {
                return cities.slice(i + 1).map((otherCity, j) => {
                    const connectionProgress = interpolate(progress, [0.5, 1], [0, 1], {
                        extrapolateLeft: 'clamp',
                        extrapolateRight: 'clamp'
                    });
                    const dashOffset = frame * 2;

                    return (
                        <line
                            key={`${i}-${j}`}
                            x1={city.x}
                            y1={city.y}
                            x2={otherCity.x}
                            y2={otherCity.y}
                            stroke="rgba(155, 93, 229, 0.3)"
                            strokeWidth="1"
                            strokeDasharray="4 8"
                            strokeDashoffset={dashOffset}
                            opacity={connectionProgress}
                        />
                    );
                });
            })}
        </svg>
    );
};

const ToolChaosSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const animationStart = 40;
    const progress = interpolate(frame, [animationStart, animationStart + 60], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const tools = [
        { icon: '📱', label: 'Instagram', x: 150, y: 100 },
        { icon: '🔗', label: 'Linktree', x: 350, y: 120 },
        { icon: '🎓', label: 'Course Platform', x: 100, y: 200 },
        { icon: '💳', label: 'Payment', x: 400, y: 180 },
        { icon: '📧', label: 'Email', x: 200, y: 280 },
        { icon: '📊', label: 'Analytics', x: 320, y: 260 },
    ];

    return (
        <svg width="500" height="350" viewBox="0 0 500 350">
            {tools.map((tool, i) => {
                const spin = frame * (2 + i * 0.5);
                const bounce = Math.sin(frame * 0.1 + i) * 10;
                const opacity = interpolate(progress, [i * 0.1, i * 0.1 + 0.3], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });

                return (
                    <g key={i} opacity={opacity} transform={`translate(${tool.x}, ${tool.y + bounce}) rotate(${spin})`}>
                        <rect
                            x="-40"
                            y="-30"
                            width="80"
                            height="60"
                            rx="8"
                            fill="rgba(155, 93, 229, 0.1)"
                            stroke="rgba(155, 93, 229, 0.5)"
                            strokeWidth="2"
                            strokeDasharray="5 5"
                        />
                        <text x="0" y="-5" textAnchor="middle" fontSize="20">
                            {tool.icon}
                        </text>
                        <text x="0" y="15" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.6)">
                            {tool.label}
                        </text>
                    </g>
                );
            })}

            <text
                x="250"
                y="50"
                textAnchor="middle"
                fill="rgba(239, 68, 68, 0.7)"
                fontSize="24"
                fontWeight="600"
                opacity={interpolate(progress, [0.7, 1], [0, 1], { extrapolateLeft: 'clamp' })}
            >
                Tool Overload!
            </text>
        </svg>
    );
};

const UnificationSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const animationStart = 30;
    const progress = interpolate(frame, [animationStart, animationStart + 80], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const centerX = 250;
    const centerY = 175;

    const tools = [
        { angle: 0, color: '#ec4899' },
        { angle: 72, color: '#8b5cf6' },
        { angle: 144, color: '#06b6d4' },
        { angle: 216, color: '#10b981' },
        { angle: 288, color: '#f59e0b' },
    ];

    return (
        <svg width="500" height="350" viewBox="0 0 500 350">
            {tools.map((tool, i) => {
                const startRadius = 120;
                const endRadius = 0;
                const radius = interpolate(progress, [0, 0.7], [startRadius, endRadius], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });

                const angle = (tool.angle * Math.PI) / 180;
                const x = centerX + Math.cos(angle) * radius;
                const y = centerY + Math.sin(angle) * radius;

                const scale = interpolate(progress, [0.7, 1], [1, 0], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });

                return (
                    <circle
                        key={i}
                        cx={x}
                        cy={y}
                        r={15}
                        fill={tool.color}
                        opacity={0.6}
                        transform={`scale(${scale + 0.5})`}
                        style={{ transformOrigin: `${x}px ${y}px` }}
                    />
                );
            })}

            <circle
                cx={centerX}
                cy={centerY}
                r={interpolate(progress, [0.5, 1], [0, 50], { extrapolateLeft: 'clamp' })}
                fill="rgba(155, 93, 229, 0.3)"
                stroke="rgba(155, 93, 229, 0.8)"
                strokeWidth="3"
            />

            <text
                x={centerX}
                y={centerY}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="18"
                fontWeight="700"
                opacity={interpolate(progress, [0.8, 1], [0, 1], { extrapolateLeft: 'clamp' })}
            >
                SuperProfile
            </text>
        </svg>
    );
};

const ValuePillarsSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const animationStart = 30;
    const progress = interpolate(frame, [animationStart, animationStart + 80], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const pillars = [
        { label: 'Grow Reach', icon: '📈', color: '#10b981', x: 150 },
        { label: 'Earn More', icon: '💰', color: '#f59e0b', x: 250 },
        { label: 'Save Time', icon: '⏰', color: '#8b5cf6', x: 350 },
    ];

    return (
        <svg width="500" height="300" viewBox="0 0 500 300">
            {pillars.map((pillar, i) => {
                const pillarProgress = interpolate(progress, [i * 0.2, i * 0.2 + 0.6], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });

                const height = 120 * pillarProgress;

                return (
                    <g key={i}>
                        <rect
                            x={pillar.x - 30}
                            y={220 - height}
                            width="60"
                            height={height}
                            fill={`${pillar.color}33`}
                            stroke={pillar.color}
                            strokeWidth="2"
                            rx="8"
                        />

                        <text
                            x={pillar.x}
                            y={240}
                            textAnchor="middle"
                            fill="rgba(255,255,255,0.8)"
                            fontSize="14"
                            fontWeight="600"
                        >
                            {pillar.label}
                        </text>

                        <text
                            x={pillar.x}
                            y={220 - height - 10}
                            textAnchor="middle"
                            fontSize="24"
                            opacity={pillarProgress}
                        >
                            {pillar.icon}
                        </text>
                    </g>
                );
            })}

            <text
                x="250"
                y="280"
                textAnchor="middle"
                fill="rgba(255,255,255,0.6)"
                fontSize="16"
                opacity={interpolate(progress, [0.8, 1], [0, 1], { extrapolateLeft: 'clamp' })}
            >
                Three Pillars of Success
            </text>
        </svg>
    );
};

const InstagramAutomationSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const animationStart = 30;
    const progress = interpolate(frame, [animationStart, animationStart + 80], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const messages = [
        { delay: 0, text: 'Hi! Interested in...' },
        { delay: 0.3, text: 'Check out my latest...' },
        { delay: 0.6, text: 'Free resource for you!' },
    ];

    return (
        <svg width="500" height="300" viewBox="0 0 500 300">
            <rect
                x="100"
                y="50"
                width="300"
                height="200"
                rx="15"
                fill="rgba(155, 93, 229, 0.1)"
                stroke="rgba(155, 93, 229, 0.5)"
                strokeWidth="2"
                opacity={progress}
            />

            <text
                x="250"
                y="80"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="16"
                fontWeight="600"
                opacity={progress}
            >
                Instagram AutoDM
            </text>

            {messages.map((msg, i) => {
                const msgProgress = interpolate(progress, [msg.delay, msg.delay + 0.4], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });

                const y = 120 + i * 40;
                const flow = Math.sin(frame * 0.1 + i) * 5;

                return (
                    <g key={i} opacity={msgProgress}>
                        <rect
                            x="120"
                            y={y - 15}
                            width="200"
                            height="25"
                            rx="12"
                            fill="rgba(155, 93, 229, 0.3)"
                        />
                        <text
                            x="130"
                            y={y}
                            fill="rgba(255,255,255,0.8)"
                            fontSize="12"
                        >
                            {msg.text}
                        </text>

                        <circle
                            cx={350 + flow}
                            cy={y}
                            r="3"
                            fill="#10b981"
                            opacity={msgProgress}
                        />
                        <line
                            x1="320"
                            y1={y}
                            x2={340 + flow}
                            y2={y}
                            stroke="rgba(16, 185, 129, 0.6)"
                            strokeWidth="2"
                            strokeDasharray="4 4"
                        />
                    </g>
                );
            })}

            <text
                x="250"
                y="270"
                textAnchor="middle"
                fill="rgba(16, 185, 129, 0.8)"
                fontSize="14"
                fontWeight="600"
                opacity={interpolate(progress, [0.8, 1], [0, 1], { extrapolateLeft: 'clamp' })}
            >
                Converting Quality Leads 24/7
            </text>
        </svg>
    );
};

const MonetizationSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const animationStart = 30;
    const progress = interpolate(frame, [animationStart, animationStart + 80], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const assets = [
        { icon: '📚', label: 'Courses', x: 120, y: 120 },
        { icon: '👥', label: 'Community', x: 250, y: 100 },
        { icon: '📄', label: 'Digital Products', x: 380, y: 120 },
        { icon: '🎯', label: 'Coaching', x: 200, y: 200 },
    ];

    return (
        <svg width="500" height="280" viewBox="0 0 500 280">
            {assets.map((asset, i) => {
                const assetProgress = interpolate(progress, [i * 0.15, i * 0.15 + 0.5], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });

                const revenueFlow = interpolate(progress, [0.5, 1], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });

                const flowY = asset.y + Math.sin(frame * 0.15 + i) * 10;

                return (
                    <g key={i}>
                        <circle
                            cx={asset.x}
                            cy={asset.y}
                            r="30"
                            fill="rgba(155, 93, 229, 0.2)"
                            stroke="rgba(155, 93, 229, 0.6)"
                            strokeWidth="2"
                            opacity={assetProgress}
                        />

                        <text
                            x={asset.x}
                            y={asset.y - 5}
                            textAnchor="middle"
                            fontSize="20"
                            opacity={assetProgress}
                        >
                            {asset.icon}
                        </text>

                        <text
                            x={asset.x}
                            y={asset.y + 45}
                            textAnchor="middle"
                            fill="rgba(255,255,255,0.7)"
                            fontSize="12"
                            opacity={assetProgress}
                        >
                            {asset.label}
                        </text>

                        {revenueFlow > 0 && (
                            <>
                                <text
                                    x={asset.x + 40}
                                    y={flowY}
                                    fill="#10b981"
                                    fontSize="16"
                                    opacity={revenueFlow}
                                >
                                    ₹₹₹
                                </text>
                                <path
                                    d={`M ${asset.x + 30} ${asset.y} Q ${asset.x + 60} ${flowY} ${asset.x + 70} ${flowY}`}
                                    stroke="rgba(16, 185, 129, 0.4)"
                                    strokeWidth="2"
                                    fill="none"
                                    strokeDasharray="4 4"
                                    strokeDashoffset={-frame * 0.5}
                                    opacity={revenueFlow}
                                />
                            </>
                        )}
                    </g>
                );
            })}

            <text
                x="250"
                y="260"
                textAnchor="middle"
                fill="rgba(16, 185, 129, 0.8)"
                fontSize="16"
                fontWeight="600"
                opacity={interpolate(progress, [0.8, 1], [0, 1], { extrapolateLeft: 'clamp' })}
            >
                Multiple Revenue Streams
            </text>
        </svg>
    );
};

const StorefrontSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const animationStart = 30;
    const progress = interpolate(frame, [animationStart, animationStart + 80], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const items = [
        { label: 'Products', y: 120 },
        { label: 'Links', y: 150 },
        { label: 'Social', y: 180 },
        { label: 'About', y: 210 },
    ];

    return (
        <svg width="400" height="300" viewBox="0 0 400 300">
            <rect
                x="150"
                y="50"
                width="120"
                height="200"
                rx="15"
                fill="rgba(155, 93, 229, 0.1)"
                stroke="rgba(155, 93, 229, 0.5)"
                strokeWidth="2"
                opacity={progress}
            />

            <rect
                x="160"
                y="70"
                width="100"
                height="20"
                rx="4"
                fill="rgba(155, 93, 229, 0.3)"
                opacity={progress}
            />

            <text
                x="210"
                y="83"
                textAnchor="middle"
                fill="#ffffff"
                fontSize="10"
                fontWeight="600"
                opacity={progress}
            >
                @yourprofile
            </text>

            {items.map((item, i) => {
                const itemProgress = interpolate(progress, [0.3 + i * 0.15, 0.3 + i * 0.15 + 0.3], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });

                return (
                    <g key={i}>
                        <rect
                            x="160"
                            y={item.y}
                            width="100"
                            height="25"
                            rx="8"
                            fill="rgba(255, 255, 255, 0.1)"
                            stroke="rgba(255, 255, 255, 0.2)"
                            strokeWidth="1"
                            opacity={itemProgress}
                        />
                        <text
                            x="210"
                            y={item.y + 16}
                            textAnchor="middle"
                            fill="rgba(255,255,255,0.8)"
                            fontSize="10"
                            opacity={itemProgress}
                        >
                            {item.label}
                        </text>
                    </g>
                );
            })}

            <text
                x="200"
                y="280"
                textAnchor="middle"
                fill="rgba(155, 93, 229, 0.8)"
                fontSize="14"
                fontWeight="600"
                opacity={interpolate(progress, [0.8, 1], [0, 1], { extrapolateLeft: 'clamp' })}
            >
                One Link, Everything
            </text>
        </svg>
    );
};

const WorkflowTransformSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const animationStart = 30;
    const progress = interpolate(frame, [animationStart, animationStart + 80], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    return (
        <svg width="600" height="300" viewBox="0 0 600 300">
            <g opacity={interpolate(progress, [0, 0.5], [1, 0.3])}>
                <text x="125" y="40" textAnchor="middle" fill="rgba(239, 68, 68, 0.7)" fontSize="14" fontWeight="600">
                    Before
                </text>
                {[0, 1, 2, 3, 4].map(i => {
                    const chaos = Math.sin(frame * 0.1 + i) * 20;
                    return (
                        <path
                            key={i}
                            d={`M ${50 + chaos} ${80 + i * 30} Q ${100 + chaos * 0.5} ${100 + i * 30} ${150 + chaos} ${120 + i * 30} Q ${200 + chaos} ${140 + i * 30} ${250} ${160 + i * 20}`}
                            stroke="rgba(239, 68, 68, 0.5)"
                            strokeWidth="3"
                            fill="none"
                            strokeDasharray="8 8"
                        />
                    );
                })}
            </g>

            <g opacity={interpolate(progress, [0.5, 1], [0, 1])}>
                <text x="475" y="40" textAnchor="middle" fill="rgba(16, 185, 129, 0.8)" fontSize="14" fontWeight="600">
                    After
                </text>
                {[0, 1, 2].map(i => (
                    <path
                        key={i}
                        d={`M 350 ${100 + i * 40} L 550 ${100 + i * 40}`}
                        stroke="rgba(16, 185, 129, 0.6)"
                        strokeWidth="3"
                        strokeDasharray="12 4"
                        strokeDashoffset={-frame * 0.5}
                    />
                ))}

                <circle
                    cx="450"
                    cy="140"
                    r="25"
                    fill="rgba(155, 93, 229, 0.3)"
                    stroke="rgba(155, 93, 229, 0.8)"
                    strokeWidth="2"
                />
                <text x="450" y="147" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="600">
                    SuperProfile
                </text>
            </g>

            <path
                d="M 280 150 L 320 150"
                stroke="rgba(155, 93, 229, 0.6)"
                strokeWidth="4"
                fill="none"
                markerEnd="url(#arrow)"
                strokeDasharray="40"
                strokeDashoffset={interpolate(progress, [0.3, 0.8], [40, 0], { extrapolateLeft: 'clamp' })}
            />

            <defs>
                <marker id="arrow" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                    <path d="M0,0 L0,6 L9,3 z" fill="rgba(155, 93, 229, 0.6)" />
                </marker>
            </defs>
        </svg>
    );
};

const CredibilitySVG: React.FC<{ frame: number }> = ({ frame }) => {
    const animationStart = 30;
    const progress = interpolate(frame, [animationStart, animationStart + 80], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const badges = [
        { label: 'Inc42 Top 30', color: '#f59e0b', x: 150 },
        { label: 'Forbes 200', color: '#8b5cf6', x: 250 },
        { label: 'Meta Verified', color: '#06b6d4', x: 350 },
    ];

    return (
        <svg width="500" height="250" viewBox="0 0 500 250">
            {badges.map((badge, i) => {
                const badgeProgress = interpolate(progress, [i * 0.2, i * 0.2 + 0.6], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });

                const glow = Math.sin(frame * 0.1 + i) * 0.3 + 0.7;

                return (
                    <g key={i}>
                        <circle
                            cx={badge.x}
                            cy="120"
                            r="40"
                            fill={`${badge.color}33`}
                            stroke={badge.color}
                            strokeWidth="3"
                            opacity={badgeProgress * glow}
                        />

                        <text
                            x={badge.x}
                            y="115"
                            textAnchor="middle"
                            fontSize="24"
                            opacity={badgeProgress}
                        >
                            🏆
                        </text>

                        <text
                            x={badge.x}
                            y="180"
                            textAnchor="middle"
                            fill="rgba(255,255,255,0.8)"
                            fontSize="12"
                            fontWeight="600"
                            opacity={badgeProgress}
                        >
                            {badge.label}
                        </text>
                    </g>
                );
            })}

            <text
                x="250"
                y="220"
                textAnchor="middle"
                fill="rgba(255,255,255,0.6)"
                fontSize="14"
                opacity={interpolate(progress, [0.8, 1], [0, 1], { extrapolateLeft: 'clamp' })}
            >
                Recognized by Industry Leaders
            </text>
        </svg>
    );
};

const EmpireGrowthSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const animationStart = 30;
    const progress = interpolate(frame, [animationStart, animationStart + 80], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const creators = [
        { x: 100, delay: 0 },
        { x: 150, delay: 0.2 },
        { x: 200, delay: 0.4 },
        { x: 250, delay: 0.6 },
        { x: 300, delay: 0.8 },
    ];

    return (
        <svg width="400" height="300" viewBox="0 0 400 300">
            <path
                d="M 50 250 L 100 200 L 150 180 L 200 140 L 250 100 L 300 80 L 350 50"
                stroke="rgba(16, 185, 129, 0.6)"
                strokeWidth="4"
                fill="none"
                strokeDasharray="500"
                strokeDashoffset={interpolate(progress, [0, 1], [500, 0], { extrapolateLeft: 'clamp' })}
            />

            {creators.map((creator, i) => {
                const creatorProgress = interpolate(progress, [creator.delay, creator.delay + 0.3], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                });

                const y = 250 - (i * 40);

                return (
                    <g key={i} opacity={creatorProgress}>
                        <circle
                            cx={creator.x}
                            cy={y}
                            r="15"
                            fill="rgba(155, 93, 229, 0.6)"
                            stroke="rgba(155, 93, 229, 0.8)"
                            strokeWidth="2"
                        />
                        <text
                            x={creator.x}
                            y={y + 5}
                            textAnchor="middle"
                            fill="#ffffff"
                            fontSize="12"
                        >
                            👤
                        </text>
                    </g>
                );
            })}

            <text
                x="200"
                y="30"
                textAnchor="middle"
                fill="rgba(16, 185, 129, 0.8)"
                fontSize="16"
                fontWeight="600"
                opacity={interpolate(progress, [0.8, 1], [0, 1], { extrapolateLeft: 'clamp' })}
            >
                Success
            </text>

            <text
                x="200"
                y="280"
                textAnchor="middle"
                fill="rgba(255,255,255,0.6)"
                fontSize="14"
                opacity={interpolate(progress, [0.8, 1], [0, 1], { extrapolateLeft: 'clamp' })}
            >
                superprofile.bio/in
            </text>
        </svg>
    );
};

interface SceneProps {
    localFrame: number;
    duration: number;
}

const Scene1Hook: React.FC<SceneProps> = ({ localFrame, duration }) => {
    const blur = interpolate(localFrame, [0, 30], [20, 0], { extrapolateRight: 'clamp' });
    const headlineOpacity = interpolate(localFrame, [15, 40], [0, 1], { extrapolateRight: 'clamp' });
    const headlineY = interpolate(localFrame, [15, 40], [30, 0], { extrapolateRight: 'clamp' });
    const subtitleOpacity = interpolate(localFrame, [35, 55], [0, 1], { extrapolateRight: 'clamp' });
    const exitOpacity = interpolate(localFrame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });

    return (
        <AbsoluteFill style={{ filter: `blur(${blur}px)` }}>
            <PremiumBackground />

            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: exitOpacity,
            }}>
                <h1 style={{
                    fontSize: 72,
                    fontWeight: 800,
                    color: '#ffffff',
                    textAlign: 'center',
                    opacity: headlineOpacity,
                    transform: `translateY(${headlineY}px)`,
                    maxWidth: 1000,
                    fontFamily: 'DM Sans',
                }}>
                    Indian Creators Are Rising
                </h1>

                <p style={{
                    fontSize: 32,
                    fontWeight: 400,
                    color: 'rgba(255,255,255,0.6)',
                    marginTop: 20,
                    opacity: subtitleOpacity,
                    fontFamily: 'DM Sans',
                }}>
                    But are you maximizing your potential?
                </p>

                <div style={{ marginTop: 60 }}>
                    <CreatorMapSVG frame={localFrame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene2Problem: React.FC<SceneProps> = ({ localFrame, duration }) => {
    const entryOpacity = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const exitOpacity = interpolate(localFrame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });
    const opacity = Math.min(entryOpacity, exitOpacity);

    const words = "Juggling Too Many Tools".split(' ');

    return (
        <AbsoluteFill>
            <PremiumBackground />

            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                opacity,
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
                    fontFamily: 'DM Sans',
                }}>
                    {words.map((word, i) => {
                        const wordOpacity = interpolate(
                            localFrame,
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
                    opacity: interpolate(localFrame, [50, 70], [0, 1], { extrapolateRight: 'clamp' }),
                    fontFamily: 'DM Sans',
                }}>
                    Instagram DMs • Link management • Course hosting • Payment processing
                </p>

                <div style={{ marginTop: 50 }}>
                    <ToolChaosSVG frame={localFrame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene3ProductReveal: React.FC<SceneProps> = ({ localFrame, duration }) => {
    const headlineOpacity = interpolate(localFrame, [5, 30], [0, 1], { extrapolateRight: 'clamp' });
    const headlineY = interpolate(localFrame, [5, 30], [40, 0], { extrapolateRight: 'clamp' });

    const imageOpacity = interpolate(localFrame, [25, 50], [0, 1], { extrapolateRight: 'clamp' });
    const imageBlur = interpolate(localFrame, [25, 50], [15, 0], { extrapolateRight: 'clamp' });
    const imageRotateY = interpolate(localFrame, [25, 60], [-15, 0], { extrapolateRight: 'clamp' });
    const imageRotateX = interpolate(localFrame, [25, 60], [8, 0], { extrapolateRight: 'clamp' });
    const imageScale = interpolate(localFrame, [25, duration], [0.95, 1.05], { extrapolateRight: 'clamp' });

    const glowIntensity = interpolate(localFrame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });
    const exitOpacity = interpolate(localFrame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });

    return (
        <AbsoluteFill>
            <PremiumBackground />

            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: exitOpacity,
            }}>
                <h1 style={{
                    fontSize: 56,
                    fontWeight: 700,
                    color: '#ffffff',
                    textAlign: 'center',
                    opacity: headlineOpacity,
                    transform: `translateY(${headlineY}px)`,
                    marginBottom: 40,
                    fontFamily: 'DM Sans',
                }}>
                    One Platform Rules All
                </h1>

                <p style={{
                    fontSize: 24,
                    color: 'rgba(255,255,255,0.6)',
                    marginBottom: 40,
                    opacity: headlineOpacity,
                    fontFamily: 'DM Sans',
                }}>
                    SuperProfile - Complete Toolkit for Creators
                </p>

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
                            rgba(155, 93, 229, ${0.4 * glowIntensity}) 0%,
                            rgba(155, 93, 229, ${0.1 * glowIntensity}) 40%,
                            transparent 70%)`,
                        filter: 'blur(30px)',
                        zIndex: -1,
                    }} />

                    <Img
                        src={staticFile('Superprofile45ohl/hero.png')}
                        style={{
                            width: 900,
                            height: 'auto',
                            borderRadius: 12,
                            boxShadow: `
                                0 25px 50px rgba(0,0,0,0.5),
                                0 0 100px rgba(155, 93, 229, ${0.3 * glowIntensity})
                            `,
                        }}
                    />
                </div>

                <div style={{ marginTop: -200 }}>
                    <UnificationSVG frame={localFrame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene4ValueProp: React.FC<SceneProps> = ({ localFrame, duration }) => {
    const entryOpacity = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const exitOpacity = interpolate(localFrame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });
    const opacity = Math.min(entryOpacity, exitOpacity);

    return (
        <AbsoluteFill>
            <PremiumBackground />

            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                opacity,
            }}>
                <h1 style={{
                    fontSize: 64,
                    fontWeight: 700,
                    color: '#ffffff',
                    textAlign: 'center',
                    marginBottom: 20,
                    fontFamily: 'DM Sans',
                }}>
                    Grow Reach Earn More
                </h1>

                <p style={{
                    fontSize: 28,
                    color: 'rgba(255,255,255,0.6)',
                    marginBottom: 50,
                    fontFamily: 'DM Sans',
                }}>
                    Save time, focus on what matters most
                </p>

                <ValuePillarsSVG frame={localFrame} />
            </div>
        </AbsoluteFill>
    );
};

const Scene5AutoDM: React.FC<SceneProps> = ({ localFrame, duration }) => {
    const entryOpacity = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const exitOpacity = interpolate(localFrame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });
    const opacity = Math.min(entryOpacity, exitOpacity);

    return (
        <AbsoluteFill>
            <PremiumBackground />

            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                opacity,
            }}>
                <h1 style={{
                    fontSize: 48,
                    fontWeight: 700,
                    color: '#ffffff',
                    textAlign: 'center',
                    marginBottom: 20,
                    fontFamily: 'DM Sans',
                }}>
                    Instagram Automation That Converts
                </h1>

                <p style={{
                    fontSize: 24,
                    color: 'rgba(255,255,255,0.6)',
                    marginBottom: 50,
                    fontFamily: 'DM Sans',
                }}>
                    AutoDM • Quality leads • Smart conversations
                </p>

                <InstagramAutomationSVG frame={localFrame} />
            </div>
        </AbsoluteFill>
    );
};

const Scene6Monetization: React.FC<SceneProps> = ({ localFrame, duration }) => {
    const entryOpacity = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const exitOpacity = interpolate(localFrame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });
    const opacity = Math.min(entryOpacity, exitOpacity);

    return (
        <AbsoluteFill>
            <PremiumBackground />

            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                opacity,
            }}>
                <h1 style={{
                    fontSize: 48,
                    fontWeight: 700,
                    color: '#ffffff',
                    textAlign: 'center',
                    marginBottom: 20,
                    fontFamily: 'DM Sans',
                }}>
                    Monetize Every Digital Asset
                </h1>

                <p style={{
                    fontSize: 24,
                    color: 'rgba(255,255,255,0.6)',
                    marginBottom: 50,
                    fontFamily: 'DM Sans',
                }}>
                    Courses • Communities • Digital products • Coaching
                </p>

                <MonetizationSVG frame={localFrame} />
            </div>
        </AbsoluteFill>
    );
};

const Scene7Storefront: React.FC<SceneProps> = ({ localFrame, duration }) => {
    const entryOpacity = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const exitOpacity = interpolate(localFrame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });
    const opacity = Math.min(entryOpacity, exitOpacity);

    return (
        <AbsoluteFill>
            <PremiumBackground />

            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                opacity,
            }}>
                <h1 style={{
                    fontSize: 48,
                    fontWeight: 700,
                    color: '#ffffff',
                    textAlign: 'center',
                    marginBottom: 20,
                    fontFamily: 'DM Sans',
                }}>
                    Professional Storefront Ready
                </h1>

                <p style={{
                    fontSize: 24,
                    color: 'rgba(255,255,255,0.6)',
                    marginBottom: 50,
                    fontFamily: 'DM Sans',
                }}>
                    One link • All products • Complete brand presence
                </p>

                <StorefrontSVG frame={localFrame} />
            </div>
        </AbsoluteFill>
    );
};

const Scene8Transform: React.FC<SceneProps> = ({ localFrame, duration }) => {
    const entryOpacity = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const exitOpacity = interpolate(localFrame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });
    const opacity = Math.min(entryOpacity, exitOpacity);

    return (
        <AbsoluteFill>
            <PremiumBackground />

            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                opacity,
            }}>
                <h1 style={{
                    fontSize: 48,
                    fontWeight: 700,
                    color: '#ffffff',
                    textAlign: 'center',
                    marginBottom: 20,
                    fontFamily: 'DM Sans',
                }}>
                    Transform Your Creator Workflow
                </h1>

                <p style={{
                    fontSize: 24,
                    color: 'rgba(255,255,255,0.6)',
                    marginBottom: 50,
                    fontFamily: 'DM Sans',
                }}>
                    From chaos to clarity in minutes
                </p>

                <WorkflowTransformSVG frame={localFrame} />
            </div>
        </AbsoluteFill>
    );
};

const Scene9SocialProof: React.FC<SceneProps> = ({ localFrame, duration }) => {
    const entryOpacity = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const exitOpacity = interpolate(localFrame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });
    const opacity = Math.min(entryOpacity, exitOpacity);

    return (
        <AbsoluteFill>
            <PremiumBackground />

            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                opacity,
            }}>
                <h1 style={{
                    fontSize: 48,
                    fontWeight: 700,
                    color: '#ffffff',
                    textAlign: 'center',
                    marginBottom: 20,
                    fontFamily: 'DM Sans',
                }}>
                    Trusted By Top Creators
                </h1>

                <p style={{
                    fontSize: 24,
                    color: 'rgba(255,255,255,0.6)',
                    marginBottom: 50,
                    fontFamily: 'DM Sans',
                }}>
                    Inc42 Top 30 • Forbes 200 • Meta Verified
                </p>

                <CredibilitySVG frame={localFrame} />
            </div>
        </AbsoluteFill>
    );
};

const Scene10CTA: React.FC<SceneProps> = ({ localFrame, duration }) => {
    const entryOpacity = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
    const exitOpacity = interpolate(localFrame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });
    const opacity = Math.min(entryOpacity, exitOpacity);

    const pulse = Math.sin(localFrame * 0.15) * 0.5 + 0.5;
    const buttonGlow = 20 + pulse * 20;
    const buttonScale = 1 + pulse * 0.02;
    const arrowX = Math.sin(localFrame * 0.2) * 10;

    return (
        <AbsoluteFill>
            <PremiumBackground />

            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                opacity,
            }}>
                <h1 style={{
                    fontSize: 64,
                    fontWeight: 800,
                    color: '#ffffff',
                    textAlign: 'center',
                    fontFamily: 'DM Sans',
                }}>
                    Start Building Your Empire
                </h1>

                <p style={{
                    fontSize: 28,
                    color: 'rgba(255,255,255,0.6)',
                    marginTop: 16,
                    marginBottom: 50,
                    fontFamily: 'DM Sans',
                }}>
                    Join thousands of creators scaling with SuperProfile
                </p>

                <div style={{
                    padding: '20px 60px',
                    background: 'linear-gradient(135deg, #9B5DE5 0%, #EC4899 100%)',
                    borderRadius: 12,
                    boxShadow: `0 0 ${buttonGlow}px rgba(155, 93, 229, 0.5)`,
                    transform: `scale(${buttonScale})`,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                }}>
                    <span style={{
                        fontSize: 24,
                        fontWeight: 700,
                        color: '#ffffff',
                        fontFamily: 'DM Sans',
                    }}>
                        Start Free Today
                    </span>

                    <svg width="24" height="24" viewBox="0 0 24 24"
                        style={{ transform: `translateX(${arrowX}px)` }}>
                        <path d="M5 12h14M12 5l7 7-7 7"
                            stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </svg>
                </div>

                <p style={{
                    fontSize: 18,
                    color: 'rgba(255,255,255,0.4)',
                    marginTop: 30,
                    fontFamily: 'DM Sans',
                }}>
                    superprofile.bio/in
                </p>

                <div style={{ marginTop: 50 }}>
                    <EmpireGrowthSVG frame={localFrame} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene11BrandFinale: React.FC<SceneProps> = ({ localFrame, duration }) => {
    const drawProgress = interpolate(localFrame, [20, 80], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const taglineOpacity = interpolate(localFrame, [70, 95], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    const glowScale = interpolate(localFrame, [75, 100], [0.5, 1.5], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });
    const glowOpacity = interpolate(localFrame, [75, 100, 130], [0, 0.5, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp'
    });

    return (
        <AbsoluteFill>
            <PremiumBackground />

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
                    background: 'radial-gradient(circle, rgba(155, 93, 229, 0.4) 0%, transparent 70%)',
                    transform: `scale(${glowScale})`,
                    opacity: glowOpacity,
                }} />

                <svg width="400" height="100" viewBox="0 0 400 100">
                    <text
                        x="200" y="60"
                        textAnchor="middle"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="2"
                        fontSize="48"
                        fontWeight="800"
                        fontFamily="DM Sans"
                        strokeDasharray="1000"
                        strokeDashoffset={1000 - drawProgress * 1000}
                    >
                        SuperProfile
                    </text>

                    <text
                        x="200" y="60"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="48"
                        fontWeight="800"
                        fontFamily="DM Sans"
                        opacity={interpolate(drawProgress, [0.8, 1], [0, 1], { extrapolateLeft: 'clamp' })}
                    >
                        SuperProfile
                    </text>
                </svg>

                <p style={{
                    fontSize: 24,
                    color: 'rgba(255,255,255,0.6)',
                    marginTop: 20,
                    opacity: taglineOpacity,
                    textAlign: 'center',
                    maxWidth: 800,
                    fontFamily: 'DM Sans',
                }}>
                    Grow your reach, earn more, and save time
                </p>

                <p style={{
                    fontSize: 20,
                    color: 'rgba(155, 93, 229, 0.8)',
                    marginTop: 10,
                    opacity: taglineOpacity,
                    fontFamily: 'DM Sans',
                }}>
                    superprofile.bio/in
                </p>
            </div>
        </AbsoluteFill>
    );
};

const SuperprofileVideo: React.FC = () => {
    const frame = useCurrentFrame();

    const scenes = [
        { component: Scene1Hook, start: 0, duration: 140 },
        { component: Scene2Problem, start: 140, duration: 135 },
        { component: Scene3ProductReveal, start: 275, duration: 135 },
        { component: Scene4ValueProp, start: 410, duration: 135 },
        { component: Scene5AutoDM, start: 545, duration: 135 },
        { component: Scene6Monetization, start: 680, duration: 135 },
        { component: Scene7Storefront, start: 815, duration: 135 },
        { component: Scene8Transform, start: 950, duration: 135 },
        { component: Scene9SocialProof, start: 1085, duration: 135 },
        { component: Scene10CTA, start: 1220, duration: 140 },
        { component: Scene11BrandFinale, start: 1360, duration: 140 },
    ];

    // Find the current scene based on global frame
    const currentScene = scenes.find(
        (scene) => frame >= scene.start && frame < scene.start + scene.duration
    );

    // If no scene is found, show the background
    if (!currentScene) {
        return <AbsoluteFill style={{ backgroundColor: '#0a0a0f' }}><PremiumBackground /></AbsoluteFill>;
    }

    const SceneComponent = currentScene.component;
    const localFrame = frame - currentScene.start; // Convert global frame to local frame

    return (
        <AbsoluteFill>
            <SceneComponent localFrame={localFrame} duration={currentScene.duration} />
        </AbsoluteFill>
    );
};

export default SuperprofileVideo;