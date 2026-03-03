import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
  Img,
  staticFile,
} from 'remotion';
import React from 'react';

export const DURATION = 1500;

const COLORS = {
  coral: '#FF6B6B',
  peach: '#FF8E72',
  gold: '#FFB347',
  amber: '#FBBF24',
  olive: '#A8C686',
  sage: '#87A878',
  sky: '#7DD3FC',
  blue: '#60A5FA',
  white: '#FFFFFF',
  light: 'rgba(255,255,255,0.9)',
  muted: 'rgba(255,255,255,0.7)',
  dark: '#0a0a0f',
  darkAlt: '#0f0f14',
  brand: '#9B5DE5',
};

const PremiumBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const gradientX = 30 + Math.sin(frame * 0.008) * 10;
  const gradientY = 30 + Math.cos(frame * 0.006) * 10;

  return (
    <div style={{ 
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: COLORS.dark,
      zIndex: -1
    }}>
      <div
        style={{
          position: 'absolute',
          width: '120%',
          height: '120%',
          left: '-10%',
          top: '-10%',
          background: `radial-gradient(ellipse at ${gradientX}% ${gradientY}%,
            rgba(155, 93, 229, 0.08) 0%,
            rgba(255, 179, 71, 0.04) 30%,
            transparent 60%)`,
          filter: 'blur(60px)',
        }}
      />
    </div>
  );
};

const FlowingLinesSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const lineColors = [COLORS.coral, COLORS.peach, COLORS.gold, COLORS.olive, COLORS.sage];

  return (
    <svg width="800" height="400" viewBox="0 0 800 400">
      {lineColors.map((color, i) => {
        const yOffset = 80 + i * 60;
        const waveAmplitude = 30 + i * 10;
        const waveFreq = 0.008 + i * 0.002;
        const phase = frame * 0.02 + i * 0.5;

        const points = [];
        for (let x = 0; x <= 800; x += 50) {
          const y = yOffset + Math.sin(x * waveFreq + phase) * waveAmplitude;
          points.push(`${x},${y}`);
        }

        const pathD = `M ${points[0]} ` + points.slice(1).map((p, idx) => {
          const [x, y] = p.split(',');
          const [px, py] = points[idx].split(',');
          const cpx = (parseFloat(px) + parseFloat(x)) / 2;
          return `Q ${cpx},${py} ${x},${y}`;
        }).join(' ');

        return (
          <path
            key={i}
            d={pathD}
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeDasharray="12 8"
            strokeDashoffset={-frame * (0.5 + i * 0.1)}
            opacity={0.6 + i * 0.08}
          />
        );
      })}
    </svg>
  );
};

const CircularIcon: React.FC<{
  x: number;
  y: number;
  color: string;
  icon: 'dollar' | 'gear' | 'play' | 'check' | 'star' | 'lightning' | 'users' | 'zap';
  frame: number;
  delay?: number;
}> = ({ x, y, color, icon, frame, delay = 0 }) => {
  const progress = interpolate(frame, [delay, delay + 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  const pulse = Math.sin(frame * 0.1) * 0.1 + 1;

  const icons = {
    dollar: 'M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6',
    gear: 'M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z',
    play: 'M5 3l14 9-14 9V3z',
    check: 'M20 6L9 17l-5-5',
    star: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
    lightning: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
    users: 'M16 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 108 0 4 4 0 00-8 0M22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75',
    zap: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
  };

  return (
    <g transform={`translate(${x}, ${y}) scale(${progress * pulse})`} opacity={progress}>
      <circle
        r="35"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        opacity="0.8"
      />
      <circle
        r="30"
        fill={`${color}15`}
      />
      <g transform="translate(-12, -12)">
        <path
          d={icons[icon]}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
};

const StarburstSVG: React.FC<{ frame: number; color?: string }> = ({ frame, color = COLORS.brand }) => {
  const progress = interpolate(frame, [0, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  const numRays = 12;
  const centerGlow = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <svg width="600" height="400" viewBox="0 0 600 400">
      <defs>
        <radialGradient id="centerGlow">
          <stop offset="0%" stopColor={color} stopOpacity="0.8" />
          <stop offset="50%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle
        cx="300"
        cy="200"
        r={40 * centerGlow}
        fill="url(#centerGlow)"
      />

      <circle
        cx="300"
        cy="200"
        r="15"
        fill={color}
        opacity={centerGlow}
      />

      {Array.from({ length: numRays }).map((_, i) => {
        const angle = (i * 360 / numRays) * Math.PI / 180;
        const innerRadius = 25;
        const outerRadius = 80 + Math.sin(frame * 0.05 + i) * 20;
        const lineProgress = interpolate(frame, [10 + i * 2, 40 + i * 2], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp'
        });

        const x1 = 300 + Math.cos(angle) * innerRadius;
        const y1 = 200 + Math.sin(angle) * innerRadius;
        const x2 = 300 + Math.cos(angle) * outerRadius * lineProgress;
        const y2 = 200 + Math.sin(angle) * outerRadius * lineProgress;

        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={color}
            strokeWidth="2"
            opacity={0.6 + lineProgress * 0.4}
          />
        );
      })}

      {[0, 1, 2, 3].map(i => {
        const angle = (i * 90 + frame * 0.5) * Math.PI / 180;
        const radius = 100 + Math.sin(frame * 0.03 + i) * 20;
        const dotOpacity = interpolate(frame, [20, 50], [0, 0.6], { extrapolateRight: 'clamp' });

        return (
          <circle
            key={i}
            cx={300 + Math.cos(angle) * radius}
            cy={200 + Math.sin(angle) * radius}
            r="4"
            fill="white"
            opacity={dotOpacity}
          />
        );
      })}
    </svg>
  );
};

const FlowDiagramSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const progress = interpolate(frame, [20, 100], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  const particleColors = [COLORS.coral, COLORS.gold, COLORS.olive, COLORS.blue, COLORS.amber];

  return (
    <svg width="800" height="350" viewBox="0 0 800 350">
      <rect
        x="50"
        y="120"
        width="180"
        height="110"
        rx="12"
        fill="rgba(96, 165, 250, 0.1)"
        stroke={COLORS.blue}
        strokeWidth="2"
        opacity={interpolate(progress, [0, 0.2], [0, 1], { extrapolateRight: 'clamp' })}
      />
      <text x="140" y="100" textAnchor="middle" fill={COLORS.light} fontSize="14" fontWeight="500">
        Text Prompt
      </text>
      <text x="140" y="180" textAnchor="middle" fill={COLORS.white} fontSize="16" fontWeight="600">
        A sunset over mountains...
      </text>

      <circle
        cx="400"
        cy="175"
        r="40"
        fill="rgba(96, 165, 250, 0.15)"
        stroke={COLORS.blue}
        strokeWidth="2"
        strokeDasharray="8 4"
        strokeDashoffset={-frame * 0.5}
        opacity={interpolate(progress, [0.2, 0.4], [0, 1], { extrapolateRight: 'clamp' })}
      />

      <path
        d="M 230 175 Q 315 175 400 175"
        fill="none"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="2"
        strokeDasharray="8 4"
      />

      <path
        d="M 400 175 Q 485 175 570 175"
        fill="none"
        stroke="rgba(255,255,255,0.2)"
        strokeWidth="2"
        strokeDasharray="8 4"
      />

      {particleColors.map((color, i) => {
        const particleProgress = ((frame * 0.02 + i * 0.2) % 1);
        const x = 230 + particleProgress * 340;
        const y = 175 + Math.sin(particleProgress * Math.PI * 2 + i) * 20;
        const size = 6 + Math.sin(frame * 0.1 + i) * 2;
        const opacity = interpolate(progress, [0.3, 0.5], [0, 0.8], { extrapolateRight: 'clamp' });

        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={size}
            fill={color}
            opacity={opacity}
          />
        );
      })}

      <rect
        x="570"
        y="120"
        width="180"
        height="110"
        rx="12"
        fill="rgba(34, 197, 94, 0.1)"
        stroke="#22C55E"
        strokeWidth="2"
        opacity={interpolate(progress, [0.6, 0.8], [0, 1], { extrapolateRight: 'clamp' })}
      />

      <rect
        x="690"
        y="105"
        width="50"
        height="22"
        rx="4"
        fill="#22C55E"
        opacity={interpolate(progress, [0.7, 0.9], [0, 1], { extrapolateRight: 'clamp' })}
      />
      <text x="715" y="120" textAnchor="middle" fill={COLORS.white} fontSize="10" fontWeight="600">
        4K HDR
      </text>

      <path
        d="M 645 165 L 670 180 L 645 195 Z"
        fill="white"
        opacity={interpolate(progress, [0.8, 1], [0, 0.6], { extrapolateRight: 'clamp' })}
      />

      <rect x="590" y="210" width="140" height="6" rx="3" fill="rgba(255,255,255,0.2)" />
      <rect
        x="590"
        y="210"
        width={140 * interpolate(progress, [0.8, 1], [0, 0.7], { extrapolateRight: 'clamp' })}
        height="6"
        rx="3"
        fill={COLORS.coral}
      />

      <text x="400" y="260" textAnchor="middle" fill={COLORS.light} fontSize="16" fontWeight="500">
        Simply describe your vision — Veo brings it to life
      </text>
    </svg>
  );
};

const NetworkGraphSVG: React.FC<{ frame: number; brandColor?: string }> = ({ frame, brandColor = COLORS.brand }) => {
  const progress = interpolate(frame, [20, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  const nodes = [
    { x: 400, y: 200, label: 'Superprofile', icon: 'star', color: brandColor },
    { x: 200, y: 120, label: 'AutoDM', icon: 'users', color: COLORS.coral },
    { x: 600, y: 120, label: 'Sales', icon: 'dollar', color: COLORS.gold },
    { x: 150, y: 280, label: 'Link Hub', icon: 'zap', color: COLORS.olive },
    { x: 400, y: 340, label: 'Course', icon: 'play', color: COLORS.sage },
    { x: 650, y: 280, label: 'Community', icon: 'users', color: COLORS.amber },
  ];

  return (
    <svg width="800" height="400" viewBox="0 0 800 400">
      {nodes.slice(1).map((node, i) => {
        const lineProgress = interpolate(frame, [30 + i * 10, 60 + i * 10], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp'
        });

        const particlePos = ((frame * 0.03 + i * 0.2) % 1);
        const px = 400 + (node.x - 400) * particlePos;
        const py = 200 + (node.y - 200) * particlePos;

        return (
          <g key={i}>
            <line
              x1="400"
              y1="200"
              x2={400 + (node.x - 400) * lineProgress}
              y2={200 + (node.y - 200) * lineProgress}
              stroke={`${node.color}66`}
              strokeWidth="2"
              strokeDasharray="8 4"
              strokeDashoffset={-frame * 0.3}
            />

            <circle
              cx={px}
              cy={py}
              r="4"
              fill={node.color}
              opacity={lineProgress * 0.8}
            />
          </g>
        );
      })}

      {nodes.map((node, i) => {
        const nodeProgress = interpolate(frame, [20 + i * 8, 45 + i * 8], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp'
        });
        const isCenter = i === 0;
        const radius = isCenter ? 45 : 30;

        return (
          <g key={i} transform={`translate(${node.x}, ${node.y})`} opacity={nodeProgress}>
            <circle
              r={radius}
              fill={`${node.color}20`}
              stroke={node.color}
              strokeWidth={isCenter ? 3 : 2}
            />

            <text
              y={radius + 20}
              textAnchor="middle"
              fill={COLORS.light}
              fontSize="14"
              fontWeight="600"
            >
              {node.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const WaveformSVG: React.FC<{ frame: number }> = ({ frame }) => {
  return (
    <svg width="800" height="400" viewBox="0 0 800 400">
      {[0, 1, 2, 3].map(groupIndex => {
        const xOffset = groupIndex * 180 + 50;
        return (
          <g key={groupIndex}>
            {Array.from({ length: 15 }).map((_, i) => {
              const height = 60 + Math.sin(frame * 0.1 + groupIndex + i * 0.3) * 40;
              const opacity = 0.7 + Math.sin(frame * 0.08 + i) * 0.3;
              const color = [COLORS.coral, COLORS.gold, COLORS.olive, COLORS.blue][groupIndex];
              
              return (
                <rect
                  key={i}
                  x={xOffset + i * 8}
                  y={200 - height / 2}
                  width="4"
                  height={height}
                  rx="2"
                  fill={color}
                  opacity={opacity}
                />
              );
            })}
          </g>
        );
      })}
      
      <circle
        cx={400}
        cy={200}
        r="30"
        fill="rgba(96, 165, 250, 0.2)"
        stroke={COLORS.blue}
        strokeWidth="2"
        strokeDasharray="8 4"
        strokeDashoffset={-frame * 0.5}
      />
      
      <circle
        cx={400}
        cy={200}
        r="8"
        fill={COLORS.blue}
      />
    </svg>
  );
};

const PhysicsSimulationSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const balls = [
    { x: 200, y: 300, color: COLORS.coral, formula: 'F = ma' },
    { x: 400, y: 200, color: COLORS.gold, formula: 'E = ½mv²' },
    { x: 600, y: 300, color: COLORS.olive, formula: 'v = gt' },
  ];

  return (
    <svg width="800" height="400" viewBox="0 0 800 400">
      {balls.map((ball, i) => {
        const bounce = Math.abs(Math.sin(frame * 0.1 + i * 1.2)) * 50;
        const y = ball.y - bounce;
        const shadow = interpolate(bounce, [0, 50], [0.8, 0.3], { extrapolateRight: 'clamp' });
        
        return (
          <g key={i}>
            <ellipse
              cx={ball.x}
              cy={ball.y + 20}
              rx={25 * shadow}
              ry={8 * shadow}
              fill="rgba(0,0,0,0.3)"
            />
            
            <circle
              cx={ball.x}
              cy={y}
              r="25"
              fill={ball.color}
              opacity="0.8"
            />
            
            <circle
              cx={ball.x - 8}
              cy={y - 8}
              r="4"
              fill="rgba(255,255,255,0.6)"
            />
            
            <text
              x={ball.x}
              y={ball.y + 60}
              textAnchor="middle"
              fill={ball.color}
              fontSize="16"
              fontWeight="600"
            >
              {ball.formula}
            </text>
          </g>
        );
      })}
      
      <line x1="50" y1="350" x2="750" y2="350" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
    </svg>
  );
};

const Scene1: React.FC = () => {
  const frame = useCurrentFrame();
  const blur = interpolate(frame, [0, 30], [20, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ filter: `blur(${blur}px)` }}>
      <PremiumBackground />
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        fontFamily: 'Inter, sans-serif',
        textShadow: '0 2px 10px rgba(0,0,0,0.5)',
        position: 'relative',
        zIndex: 1,
      }}>
        <h1 style={{ 
          fontSize: 72, 
          fontWeight: 800, 
          color: COLORS.white, 
          textAlign: 'center',
          marginBottom: 20,
          textShadow: '0 4px 20px rgba(0,0,0,0.8)',
        }}>
          Managing Multiple Creator Tools?
        </h1>
        <p style={{ 
          fontSize: 32, 
          color: COLORS.light, 
          textAlign: 'center',
          marginBottom: 60,
          textShadow: '0 2px 10px rgba(0,0,0,0.6)',
        }}>
          Scattered platforms killing your growth?
        </p>
        <StarburstSVG frame={frame} color={COLORS.coral} />
      </div>
    </AbsoluteFill>
  );
};

const Scene2: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <PremiumBackground />
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        fontFamily: 'Inter, sans-serif',
        textShadow: '0 2px 10px rgba(0,0,0,0.5)',
        position: 'relative',
        zIndex: 1,
      }}>
        <h1 style={{ 
          fontSize: 64, 
          fontWeight: 700, 
          color: COLORS.white, 
          textAlign: 'center',
          marginBottom: 20,
          textShadow: '0 4px 20px rgba(0,0,0,0.8)',
        }}>
          Juggling Fragmented Platforms
        </h1>
        <p style={{ 
          fontSize: 28, 
          color: COLORS.light, 
          textAlign: 'center',
          marginBottom: 60,
          textShadow: '0 2px 10px rgba(0,0,0,0.6)',
        }}>
          Growth tools • Sales funnels • Community management
        </p>
        <div style={{ position: 'relative' }}>
          <FlowingLinesSVG frame={frame} />
          <svg style={{ position: 'absolute', inset: 0 }} width="800" height="400" viewBox="0 0 800 400">
            <CircularIcon x={200} y={150} color={COLORS.coral} icon="dollar" frame={frame} delay={30} />
            <CircularIcon x={400} y={200} color={COLORS.gold} icon="gear" frame={frame} delay={45} />
            <CircularIcon x={600} y={150} color={COLORS.olive} icon="gear" frame={frame} delay={60} />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3: React.FC = () => {
  const frame = useCurrentFrame();

  const imageOpacity = interpolate(frame, [20, 45], [0, 1], { extrapolateRight: 'clamp' });
  const imageBlur = interpolate(frame, [20, 45], [15, 0], { extrapolateRight: 'clamp' });
  const imageRotateY = interpolate(frame, [20, 55], [-15, 0], { extrapolateRight: 'clamp' });
  const imageScale = interpolate(frame, [20, 136], [0.95, 1.05], { extrapolateRight: 'clamp' });
  const glowIntensity = interpolate(frame, [35, 65], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <PremiumBackground />
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        fontFamily: 'Inter, sans-serif',
        textShadow: '0 2px 10px rgba(0,0,0,0.5)',
        position: 'relative',
        zIndex: 1,
      }}>
        <h1 style={{ 
          fontSize: 56, 
          fontWeight: 700, 
          color: COLORS.white, 
          marginBottom: 20,
          textAlign: 'center',
          textShadow: '0 4px 20px rgba(0,0,0,0.8)',
        }}>
          Meet Your Complete Toolkit
        </h1>
        <p style={{ 
          fontSize: 28, 
          color: COLORS.light, 
          textAlign: 'center',
          marginBottom: 40,
          textShadow: '0 2px 10px rgba(0,0,0,0.6)',
        }}>
          Everything creators need in one platform
        </p>

        <div style={{
          position: 'relative',
          opacity: imageOpacity,
          filter: `blur(${imageBlur}px)`,
          transform: `perspective(1200px) rotateY(${imageRotateY}deg) scale(${imageScale})`,
        }}>
          <div style={{
            position: 'absolute',
            inset: -40,
            background: `radial-gradient(ellipse, rgba(155,93,229,${0.3 * glowIntensity}) 0%, transparent 70%)`,
            filter: 'blur(30px)',
            zIndex: -1,
          }} />

          <Img
            src={staticFile('Superprofilevfce6/hero.png')}
            style={{
              width: 900,
              borderRadius: 12,
              boxShadow: `0 25px 50px rgba(0,0,0,0.5), 0 0 100px rgba(155,93,229,${0.2 * glowIntensity})`,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene4: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <PremiumBackground />
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        fontFamily: 'Inter, sans-serif',
        textShadow: '0 2px 10px rgba(0,0,0,0.5)',
        position: 'relative',
        zIndex: 1,
      }}>
        <h1 style={{ 
          fontSize: 56, 
          fontWeight: 700, 
          color: COLORS.white, 
          textAlign: 'center',
          marginBottom: 20,
          textShadow: '0 4px 20px rgba(0,0,0,0.8)',
        }}>
          Grow Reach Earn More
        </h1>
        <p style={{ 
          fontSize: 28, 
          color: COLORS.light, 
          textAlign: 'center',
          marginBottom: 60,
          textShadow: '0 2px 10px rgba(0,0,0,0.6)',
        }}>
          Save time. Focus on creating value.
        </p>
        
        <svg width="800" height="400" viewBox="0 0 800 400">
          {[0, 1, 2].map(i => {
            const progress = interpolate(frame, [20 + i * 15, 60 + i * 15], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp'
            });
            const x = 200 + i * 200;
            const colors = [COLORS.coral, COLORS.gold, COLORS.olive];
            const labels = ['Grow', 'Earn', 'Save'];
            
            return (
              <g key={i}>
                <path
                  d={`M ${x} 300 L ${x} ${300 - 150 * progress}`}
                  stroke={colors[i]}
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  d={`M ${x - 10} ${310 - 150 * progress} L ${x} ${300 - 150 * progress} L ${x + 10} ${310 - 150 * progress}`}
                  stroke={colors[i]}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <text
                  x={x}
                  y="340"
                  textAnchor="middle"
                  fill={COLORS.white}
                  fontSize="20"
                  fontWeight="700"
                >
                  {labels[i]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

const Scene5: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <PremiumBackground />
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        fontFamily: 'Inter, sans-serif',
        textShadow: '0 2px 10px rgba(0,0,0,0.5)',
        position: 'relative',
        zIndex: 1,
      }}>
        <h1 style={{ 
          fontSize: 56, 
          fontWeight: 700, 
          color: COLORS.white, 
          textAlign: 'center',
          marginBottom: 20,
          textShadow: '0 4px 20px rgba(0,0,0,0.8)',
        }}>
          Automate Instagram Growth
        </h1>
        <p style={{ 
          fontSize: 28, 
          color: COLORS.light, 
          textAlign: 'center',
          marginBottom: 60,
          textShadow: '0 2px 10px rgba(0,0,0,0.6)',
        }}>
          Unlimited DMs • Quality leads • Smart conversations
        </p>
        
        <svg width="800" height="400" viewBox="0 0 800 400">
          <rect
            x="100"
            y="100"
            width="200"
            height="200"
            rx="20"
            fill="linear-gradient(135deg, #405de6, #5851db, #833ab4, #c13584, #e1306c, #fd1d1d)"
            opacity="0.8"
          />
          
          {[0, 1, 2].map(i => {
            const progress = interpolate(frame, [30 + i * 20, 80 + i * 20], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp'
            });
            
            return (
              <g key={i}>
                <circle
                  cx={400 + i * 100}
                  cy={200}
                  r="30"
                  fill={COLORS.coral}
                  opacity={progress * 0.8}
                />
                
                <path
                  d={`M 300 200 Q ${350 + i * 50} ${180 - i * 20} ${400 + i * 100} 200`}
                  fill="none"
                  stroke={COLORS.coral}
                  strokeWidth="2"
                  strokeDasharray="8 4"
                  strokeDashoffset={-frame * 0.5}
                  opacity={progress}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

const Scene6: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <PremiumBackground />
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        fontFamily: 'Inter, sans-serif',
        textShadow: '0 2px 10px rgba(0,0,0,0.5)',
        position: 'relative',
        zIndex: 1,
      }}>
        <h1 style={{ 
          fontSize: 56, 
          fontWeight: 700, 
          color: COLORS.white, 
          textAlign: 'center',
          marginBottom: 20,
          textShadow: '0 4px 20px rgba(0,0,0,0.8)',
        }}>
          Sell Digital Products Instantly
        </h1>
        <p style={{ 
          fontSize: 28, 
          color: COLORS.light, 
          textAlign: 'center',
          marginBottom: 60,
          textShadow: '0 2px 10px rgba(0,0,0,0.6)',
        }}>
          Upload • Generate pages • Start earning
        </p>
        <FlowDiagramSVG frame={frame} />
      </div>
    </AbsoluteFill>
  );
};

const Scene7: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <PremiumBackground />
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        fontFamily: 'Inter, sans-serif',
        textShadow: '0 2px 10px rgba(0,0,0,0.5)',
        position: 'relative',
        zIndex: 1,
      }}>
        <h1 style={{ 
          fontSize: 56, 
          fontWeight: 700, 
          color: COLORS.white, 
          textAlign: 'center',
          marginBottom: 20,
          textShadow: '0 4px 20px rgba(0,0,0,0.8)',
        }}>
          Build Paid Communities Fast
        </h1>
        <p style={{ 
          fontSize: 28, 
          color: COLORS.light, 
          textAlign: 'center',
          marginBottom: 60,
          textShadow: '0 2px 10px rgba(0,0,0,0.6)',
        }}>
          Telegram • Discord • 10 minutes setup
        </p>
        
        <svg width="800" height="400" viewBox="0 0 800 400">
          {[0, 1].map(platformIndex => {
            const x = 200 + platformIndex * 400;
            const colors = [COLORS.blue, COLORS.brand];
            const labels = ['Telegram', 'Discord'];
            
            return (
              <g key={platformIndex}>
                <circle
                  cx={x}
                  cy={200}
                  r="60"
                  fill={`${colors[platformIndex]}20`}
                  stroke={colors[platformIndex]}
                  strokeWidth="2"
                />
                
                {Array.from({ length: 8 }).map((_, i) => {
                  const angle = (i * 45) * Math.PI / 180;
                  const radius = 80 + Math.sin(frame * 0.05 + i) * 10;
                  const memberProgress = interpolate(frame, [20 + i * 8, 60 + i * 8], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp'
                  });
                  
                  return (
                    <circle
                      key={i}
                      cx={x + Math.cos(angle) * radius}
                      cy={200 + Math.sin(angle) * radius}
                      r="12"
                      fill={colors[platformIndex]}
                      opacity={memberProgress * 0.6}
                    />
                  );
                })}
                
                <text
                  x={x}
                  y="320"
                  textAnchor="middle"
                  fill={COLORS.white}
                  fontSize="20"
                  fontWeight="700"
                >
                  {labels[platformIndex]}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

const Scene8: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <PremiumBackground />
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        fontFamily: 'Inter, sans-serif',
        textShadow: '0 2px 10px rgba(0,0,0,0.5)',
        position: 'relative',
        zIndex: 1,
      }}>
        <h1 style={{ 
          fontSize: 56, 
          fontWeight: 700, 
          color: COLORS.white, 
          textAlign: 'center',
          marginBottom: 20,
          textShadow: '0 4px 20px rgba(0,0,0,0.8)',
        }}>
          One Platform Everything Unified
        </h1>
        <p style={{ 
          fontSize: 28, 
          color: COLORS.light, 
          textAlign: 'center',
          marginBottom: 60,
          textShadow: '0 2px 10px rgba(0,0,0,0.6)',
        }}>
          No more switching between apps
        </p>
        <NetworkGraphSVG frame={frame} brandColor={COLORS.brand} />
      </div>
    </AbsoluteFill>
  );
};

const Scene9: React.FC = () => {
  const frame = useCurrentFrame();

  const count = Math.floor(interpolate(frame, [20, 80], [0, 10000], { extrapolateRight: 'clamp' }));

  return (
    <AbsoluteFill>
      <PremiumBackground />
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        fontFamily: 'Inter, sans-serif',
        textShadow: '0 2px 10px rgba(0,0,0,0.5)',
        position: 'relative',
        zIndex: 1,
      }}>
        <h1 style={{ 
          fontSize: 56, 
          fontWeight: 700, 
          color: COLORS.white, 
          textAlign: 'center',
          marginBottom: 20,
          textShadow: '0 4px 20px rgba(0,0,0,0.8)',
        }}>
          Trusted By Thousands
        </h1>
        <p style={{ 
          fontSize: 28, 
          color: COLORS.light, 
          textAlign: 'center',
          marginBottom: 40,
          textShadow: '0 2px 10px rgba(0,0,0,0.6)',
        }}>
          Meta certified • Forbes featured • Inc42 recognized
        </p>
        
        <div style={{ 
          fontSize: 48, 
          color: COLORS.brand, 
          fontWeight: 800,
          marginBottom: 40,
          textShadow: '0 4px 15px rgba(155,93,229,0.4)',
        }}>
          {count.toLocaleString()}+ Creators
        </div>
        
        <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          {[0, 1, 2, 3, 4].map(i => {
            const starProgress = interpolate(frame, [60 + i * 10, 90 + i * 10], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp'
            });
            
            return (
              <svg key={i} width="30" height="30" viewBox="0 0 24 24">
                <path
                  d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                  fill={COLORS.gold}
                  opacity={starProgress}
                />
              </svg>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene10: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.2) * 0.1 + 1;

  return (
    <AbsoluteFill>
      <PremiumBackground />
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        fontFamily: 'Inter, sans-serif',
        textShadow: '0 2px 10px rgba(0,0,0,0.5)',
        position: 'relative',
        zIndex: 1,
      }}>
        <h1 style={{ 
          fontSize: 56, 
          fontWeight: 700, 
          color: COLORS.white, 
          textAlign: 'center',
          marginBottom: 20,
          textShadow: '0 4px 20px rgba(0,0,0,0.8)',
        }}>
          Transform Your Creator Business
        </h1>
        <p style={{ 
          fontSize: 28, 
          color: COLORS.light, 
          textAlign: 'center',
          marginBottom: 60,
          textShadow: '0 2px 10px rgba(0,0,0,0.6)',
        }}>
          Start growing today → superprofile.bio/in
        </p>
        
        <div
          style={{
            padding: '20px 40px',
            background: `linear-gradient(135deg, ${COLORS.brand}, ${COLORS.brand}dd)`,
            borderRadius: '12px',
            color: COLORS.white,
            fontSize: '24px',
            fontWeight: '700',
            transform: `scale(${pulse})`,
            boxShadow: `0 10px 30px rgba(155,93,229,0.3)`,
            cursor: 'pointer',
            textShadow: '0 2px 8px rgba(0,0,0,0.3)',
          }}
        >
          Get Started Now
        </div>
        
        <svg width="800" height="200" viewBox="0 0 800 200" style={{ marginTop: 40 }}>
          {Array.from({ length: 5 }).map((_, i) => {
            const progress = interpolate(frame, [40 + i * 15, 100 + i * 15], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp'
            });
            
            return (
              <path
                key={i}
                d={`M ${100 + i * 150} 100 Q ${175 + i * 150} ${80 - progress * 40} ${250 + i * 150} 100`}
                fill="none"
                stroke={COLORS.brand}
                strokeWidth="3"
                opacity={progress * 0.6}
              />
            );
          })}
        </svg>
      </div>
    </AbsoluteFill>
  );
};

const Scene11: React.FC = () => {
  const frame = useCurrentFrame();
  
  const logoProgress = interpolate(frame, [20, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });
  
  const glowIntensity = interpolate(frame, [40, 100], [0, 1], {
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
        fontFamily: 'Inter, sans-serif',
        textShadow: '0 2px 10px rgba(0,0,0,0.5)',
        position: 'relative',
        zIndex: 1,
      }}>
        <div style={{ position: 'relative', marginBottom: 40 }}>
          <div style={{
            position: 'absolute',
            inset: -60,
            background: `radial-gradient(ellipse, rgba(155,93,229,${0.4 * glowIntensity}) 0%, transparent 70%)`,
            filter: 'blur(40px)',
            zIndex: -1,
          }} />
          
          <svg width="200" height="80" viewBox="0 0 200 80">
            <text
              x="100"
              y="50"
              textAnchor="middle"
              fill={COLORS.white}
              fontSize="32"
              fontWeight="800"
              opacity={logoProgress}
            >
              SuperProfile
            </text>
            <path
              d="M 20 65 L 180 65"
              stroke={COLORS.brand}
              strokeWidth="3"
              strokeDasharray="160"
              strokeDashoffset={160 - 160 * logoProgress}
            />
          </svg>
        </div>
        
        <p style={{ 
          fontSize: 24, 
          color: COLORS.light, 
          textAlign: 'center',
          opacity: interpolate(frame, [60, 100], [0, 1], { extrapolateRight: 'clamp' }),
          textShadow: '0 2px 10px rgba(0,0,0,0.6)',
        }}>
          Complete Toolkit for Creators in India
        </p>
        
        <StarburstSVG frame={frame - 20} color={COLORS.brand} />
      </div>
    </AbsoluteFill>
  );
};

const SuperprofileVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.dark }}>
      <Sequence from={0} durationInFrames={136}>
        <Scene1 />
      </Sequence>
      <Sequence from={136} durationInFrames={136}>
        <Scene2 />
      </Sequence>
      <Sequence from={272} durationInFrames={136}>
        <Scene3 />
      </Sequence>
      <Sequence from={408} durationInFrames={136}>
        <Scene4 />
      </Sequence>
      <Sequence from={544} durationInFrames={136}>
        <Scene5 />
      </Sequence>
      <Sequence from={680} durationInFrames={136}>
        <Scene6 />
      </Sequence>
      <Sequence from={816} durationInFrames={136}>
        <Scene7 />
      </Sequence>
      <Sequence from={952} durationInFrames={136}>
        <Scene8 />
      </Sequence>
      <Sequence from={1088} durationInFrames={136}>
        <Scene9 />
      </Sequence>
      <Sequence from={1224} durationInFrames={136}>
        <Scene10 />
      </Sequence>
      <Sequence from={1360} durationInFrames={140}>
        <Scene11 />
      </Sequence>
    </AbsoluteFill>
  );
};

export default SuperprofileVideo;