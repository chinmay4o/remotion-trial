import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
  staticFile,
  Img
} from "remotion";
import React from "react";

const BRAND = {
  name: "Superlinks - Turn Your Knowledge Into Income",
  primary: "rgb(245, 107, 61)",
  secondary: "rgb(9, 9, 11)",
  primaryRGB: "245, 107, 61",
  secondaryRGB: "9, 9, 11",
  dark: "#0a0a0f",
  url: "https://www.superlinks.ai",
  tagline: "Turn Knowledge Into Income",
  fontHeading: "DM Sans"
};

const ContinuousBackground: React.FC = () => {
  const frame = useCurrentFrame();
  
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(ellipse at 30% 30%,
          rgba(${BRAND.primaryRGB}, 0.08) 0%,
          rgba(${BRAND.secondaryRGB}, 0.04) 40%,
          transparent 70%)`
      }} />
      
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
        {[...Array(8)].map((_, i) => (
          <div key={i} style={{
            position: 'absolute',
            width: 4,
            height: 4,
            borderRadius: '50%',
            background: BRAND.primary,
            opacity: 0.15,
            left: `${10 + i * 12}%`,
            top: `${20 + Math.sin((frame + i * 50) / 80) * 15}%`,
          }} />
        ))}
      </div>
    </AbsoluteFill>
  );
};

const BrainKnowledgeIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const pathProgress = interpolate(frame, [20, 80], [0, 1], { extrapolateRight: 'clamp' });
  const glowOpacity = interpolate(frame, [40, 100], [0, 0.8], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="500" height="400" viewBox="0 0 500 400" style={{ filter: `drop-shadow(0 0 20px rgba(${BRAND.primaryRGB}, ${glowOpacity}))` }}>
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Central brain shape */}
      <path
        d="M150 150 C120 130, 180 120, 220 140 C260 130, 320 140, 350 160 C370 180, 360 220, 340 240 C320 260, 280 250, 250 240 C220 250, 180 240, 150 220 Z"
        fill="none"
        stroke="white"
        strokeWidth="3"
        strokeDasharray="300"
        strokeDashoffset={300 * (1 - pathProgress)}
        filter="url(#glow)"
      />
      
      {/* Neural pathways */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
        const delay = i * 8;
        const lineProgress = interpolate(frame, [30 + delay, 90 + delay], [0, 1], { extrapolateRight: 'clamp' });
        const x = 250 + Math.cos(angle * Math.PI / 180) * 80;
        const y = 200 + Math.sin(angle * Math.PI / 180) * 80;
        const endX = 250 + Math.cos(angle * Math.PI / 180) * 150;
        const endY = 200 + Math.sin(angle * Math.PI / 180) * 150;
        
        return (
          <g key={angle}>
            <line
              x1={x}
              y1={y}
              x2={x + (endX - x) * lineProgress}
              y2={y + (endY - y) * lineProgress}
              stroke={BRAND.primary}
              strokeWidth="2"
              opacity={0.7}
            />
            <circle
              cx={endX}
              cy={endY}
              r="4"
              fill={BRAND.primary}
              opacity={lineProgress}
            />
          </g>
        );
      })}
      
      <circle
        cx="250"
        cy="200"
        r="6"
        fill="white"
        opacity={interpolate(frame, [60, 90], [0, 1], { extrapolateRight: 'clamp' })}
      />
    </svg>
  );
};

const EmptyWalletIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const walletOpacity = interpolate(frame, [10, 40], [0, 1], { extrapolateRight: 'clamp' });
  const dollarFloat = interpolate(frame, [50, 120], [0, -100], { extrapolateRight: 'clamp' });
  const dollarOpacity = interpolate(frame, [50, 120], [0.8, 0], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="500" height="400" viewBox="0 0 500 400">
      {/* Empty wallet */}
      <g opacity={walletOpacity}>
        <rect
          x="150"
          y="180"
          width="200"
          height="120"
          rx="15"
          fill="none"
          stroke="white"
          strokeWidth="3"
        />
        <rect
          x="170"
          y="160"
          width="160"
          height="20"
          rx="10"
          fill="none"
          stroke="white"
          strokeWidth="2"
        />
        <line
          x1="200"
          y1="220"
          x2="300"
          y2="220"
          stroke="#666"
          strokeWidth="2"
          strokeDasharray="5,5"
        />
        <text
          x="250"
          y="250"
          textAnchor="middle"
          fill="#666"
          fontSize="16"
          fontFamily={BRAND.fontHeading}
        >
          Empty
        </text>
      </g>
      
      {/* Floating away dollar symbols */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <circle
            cx={200 + i * 50}
            cy={140 + dollarFloat}
            r="12"
            fill="none"
            stroke={BRAND.primary}
            strokeWidth="2"
            opacity={dollarOpacity}
            transform={`rotate(${Math.sin(frame * 0.1 + i) * 10} ${200 + i * 50} ${140 + dollarFloat})`}
          />
          <line
            x1={200 + i * 50}
            y1={132 + dollarFloat}
            x2={200 + i * 50}
            y2={148 + dollarFloat}
            stroke={BRAND.primary}
            strokeWidth="2"
            opacity={dollarOpacity}
            transform={`rotate(${Math.sin(frame * 0.1 + i) * 10} ${200 + i * 50} ${140 + dollarFloat})`}
          />
          <line
            x1={192 + i * 50}
            y1={140 + dollarFloat}
            x2={208 + i * 50}
            y2={140 + dollarFloat}
            stroke={BRAND.primary}
            strokeWidth="2"
            opacity={dollarOpacity}
            transform={`rotate(${Math.sin(frame * 0.1 + i) * 10} ${200 + i * 50} ${140 + dollarFloat})`}
          />
        </g>
      ))}
    </svg>
  );
};

const TechnicalBarriersIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const wallProgress = interpolate(frame, [20, 80], [0, 1], { extrapolateRight: 'clamp' });
  const lightbulbDim = interpolate(frame, [60, 120], [1, 0.2], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="600" height="400" viewBox="0 0 600 400">
      {/* Code wall */}
      <g opacity={wallProgress}>
        {[0, 1, 2, 3, 4].map((row) => (
          <g key={row}>
            {/* Code symbols */}
            <text x="150" y={120 + row * 40} fill="#666" fontSize="20" fontFamily="monospace">{'<div>'}</text>
            <text x="220" y={120 + row * 40} fill="#666" fontSize="20" fontFamily="monospace">{'{ }'}</text>
            <text x="280" y={120 + row * 40} fill="#666" fontSize="20" fontFamily="monospace">{'</>'}</text>
            <text x="340" y={120 + row * 40} fill="#666" fontSize="20" fontFamily="monospace">{'npm'}</text>
            <text x="400" y={120 + row * 40} fill="#666" fontSize="20" fontFamily="monospace">{'git'}</text>
            
            {/* Gears */}
            <circle
              cx={480}
              cy={120 + row * 40}
              r="15"
              fill="none"
              stroke="#666"
              strokeWidth="2"
            />
            <g transform={`translate(480, ${120 + row * 40}) rotate(${frame * 2})`}>
              <line x1="-8" y1="0" x2="8" y2="0" stroke="#666" strokeWidth="2"/>
              <line x1="0" y1="-8" x2="0" y2="8" stroke="#666" strokeWidth="2"/>
            </g>
          </g>
        ))}
      </g>
      
      {/* Dimming lightbulb behind wall */}
      <g opacity={lightbulbDim}>
        <circle
          cx="80"
          cy="200"
          r="25"
          fill="none"
          stroke={BRAND.primary}
          strokeWidth="3"
        />
        <rect
          x="70"
          y="225"
          width="20"
          height="15"
          fill="none"
          stroke={BRAND.primary}
          strokeWidth="2"
        />
        {/* Light rays */}
        {[-45, -20, 0, 20, 45].map((angle) => (
          <line
            key={angle}
            x1="80"
            y1="200"
            x2={80 + Math.cos(angle * Math.PI / 180) * 40}
            y2={200 + Math.sin(angle * Math.PI / 180) * 40}
            stroke={BRAND.primary}
            strokeWidth="2"
            opacity={0.5}
          />
        ))}
      </g>
    </svg>
  );
};

const SuperlinksBurstIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const burstScale = interpolate(frame, [10, 60], [0, 1], { extrapolateRight: 'clamp' });
  const chainProgress = interpolate(frame, [40, 100], [0, 1], { extrapolateRight: 'clamp' });
  const sparkles = interpolate(frame, [60, 120], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="500" height="400" viewBox="0 0 500 400" style={{ transform: `scale(${burstScale})` }}>
      <defs>
        <radialGradient id="orangeBurst" cx="50%" cy="50%">
          <stop offset="0%" stopColor={BRAND.primary} stopOpacity="0.8"/>
          <stop offset="100%" stopColor={BRAND.primary} stopOpacity="0.1"/>
        </radialGradient>
      </defs>
      
      {/* Energy burst */}
      <circle
        cx="250"
        cy="200"
        r="80"
        fill="url(#orangeBurst)"
        opacity={burstScale}
      />
      
      {/* Chain links */}
      <g opacity={chainProgress}>
        {[0, 1, 2, 3, 4].map((i) => {
          const x = 150 + i * 40;
          return (
            <ellipse
              key={i}
              cx={x}
              cy="200"
              rx="15"
              ry="25"
              fill="none"
              stroke="white"
              strokeWidth="4"
              transform={i % 2 === 0 ? '' : `rotate(90 ${x} 200)`}
            />
          );
        })}
      </g>
      
      {/* AI Sparkles */}
      {[...Array(12)].map((_, i) => {
        const angle = (i * 30) * Math.PI / 180;
        const distance = 120;
        const x = 250 + Math.cos(angle) * distance;
        const y = 200 + Math.sin(angle) * distance;
        
        return (
          <g key={i} opacity={sparkles}>
            <path
              d={`M${x},${y-6} L${x+2},${y-2} L${x+6},${y} L${x+2},${y+2} L${x},${y+6} L${x-2},${y+2} L${x-6},${y} L${x-2},${y-2} Z`}
              fill={BRAND.primary}
              opacity={0.8}
            />
          </g>
        );
      })}
      
      <text
        x="250"
        y="210"
        textAnchor="middle"
        fill="white"
        fontSize="18"
        fontWeight="700"
        fontFamily={BRAND.fontHeading}
      >
        AI
      </text>
    </svg>
  );
};

const AICreationIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const brainGlow = interpolate(frame, [10, 40], [0, 1], { extrapolateRight: 'clamp' });
  const productDelay = [60, 90, 120];
  
  return (
    <svg width="600" height="400" viewBox="0 0 600 400">
      <defs>
        <filter id="aiGlow">
          <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* AI Brain Center */}
      <g filter="url(#aiGlow)">
        <circle
          cx="100"
          cy="200"
          r="30"
          fill="none"
          stroke={BRAND.primary}
          strokeWidth="3"
          opacity={brainGlow}
        />
        <text
          x="100"
          y="208"
          textAnchor="middle"
          fill={BRAND.primary}
          fontSize="16"
          fontWeight="700"
          opacity={brainGlow}
        >
          AI
        </text>
      </g>
      
      {/* Flow lines to products */}
      {[0, 1, 2].map((i) => {
        const progress = interpolate(frame, [40 + i * 20, 80 + i * 20], [0, 1], { extrapolateRight: 'clamp' });
        const y = 120 + i * 80;
        
        return (
          <line
            key={i}
            x1="130"
            y1="200"
            x2={130 + (320 * progress)}
            y2={200 + ((y - 200) * progress)}
            stroke={BRAND.primary}
            strokeWidth="2"
            strokeDasharray="5,5"
            opacity={0.7}
          />
        );
      })}
      
      {/* Course */}
      <g opacity={interpolate(frame, [productDelay[0], productDelay[0] + 30], [0, 1], { extrapolateRight: 'clamp' })}>
        <rect x="450" y="100" width="100" height="60" rx="8" fill="none" stroke="white" strokeWidth="2"/>
        <circle cx="470" cy="120" r="8" fill="none" stroke="white" strokeWidth="1"/>
        <line x1="485" y1="115" x2="530" y2="115" stroke="white" strokeWidth="1"/>
        <line x1="485" y1="125" x2="520" y2="125" stroke="white" strokeWidth="1"/>
        <text x="500" y="145" textAnchor="middle" fill="white" fontSize="10">Course</text>
      </g>
      
      {/* PDF */}
      <g opacity={interpolate(frame, [productDelay[1], productDelay[1] + 30], [0, 1], { extrapolateRight: 'clamp' })}>
        <rect x="450" y="180" width="100" height="60" rx="8" fill="none" stroke="white" strokeWidth="2"/>
        <rect x="460" y="195" width="80" height="30" fill="none" stroke="white" strokeWidth="1"/>
        <text x="500" y="225" textAnchor="middle" fill="white" fontSize="10">PDF</text>
      </g>
      
      {/* Toolkit */}
      <g opacity={interpolate(frame, [productDelay[2], productDelay[2] + 30], [0, 1], { extrapolateRight: 'clamp' })}>
        <rect x="450" y="260" width="100" height="60" rx="8" fill="none" stroke="white" strokeWidth="2"/>
        <circle cx="480" cy="285" r="6" fill="none" stroke="white" strokeWidth="1"/>
        <rect x="495" y="275" width="12" height="20" fill="none" stroke="white" strokeWidth="1"/>
        <rect x="515" y="280" width="15" height="10" fill="none" stroke="white" strokeWidth="1"/>
        <text x="500" y="305" textAnchor="middle" fill="white" fontSize="10">Toolkit</text>
      </g>
    </svg>
  );
};

const WebsiteBuilderIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const buildProgress = interpolate(frame, [20, 100], [0, 1], { extrapolateRight: 'clamp' });
  const chartDelay = interpolate(frame, [80, 120], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="500" height="400" viewBox="0 0 500 400">
      {/* Website frame */}
      <rect
        x="100"
        y="80"
        width="300"
        height="200"
        rx="12"
        fill="none"
        stroke="white"
        strokeWidth="3"
        opacity={buildProgress}
      />
      
      {/* Browser bar */}
      <rect
        x="100"
        y="80"
        width="300"
        height="30"
        rx="12"
        fill="rgba(255,255,255,0.1)"
        opacity={buildProgress}
      />
      
      <circle cx="120" cy="95" r="4" fill="#ff5f57" opacity={buildProgress}/>
      <circle cx="135" cy="95" r="4" fill="#ffbd2e" opacity={buildProgress}/>
      <circle cx="150" cy="95" r="4" fill="#28ca42" opacity={buildProgress}/>
      
      {/* Building blocks appearing */}
      {[0, 1, 2, 3].map((i) => {
        const blockProgress = interpolate(frame, [30 + i * 15, 60 + i * 15], [0, 1], { extrapolateRight: 'clamp' });
        const y = 130 + i * 25;
        
        return (
          <g key={i} opacity={blockProgress}>
            <rect
              x="120"
              y={y}
              width={200 * blockProgress}
              height="15"
              fill="rgba(255,255,255,0.3)"
            />
          </g>
        );
      })}
      
      {/* Analytics chart */}
      <g opacity={chartDelay}>
        <rect x="320" y="180" width="60" height="80" fill="none" stroke={BRAND.primary} strokeWidth="2"/>
        <text x="350" y="275" textAnchor="middle" fill={BRAND.primary} fontSize="10">Analytics</text>
        
        {/* Chart bars */}
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={330 + i * 10}
            y={240 - (i * 8 + 10)}
            width="6"
            height={i * 8 + 10}
            fill={BRAND.primary}
            opacity={0.7}
          />
        ))}
      </g>
    </svg>
  );
};

const EmailConversionIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const envelopeFloat = interpolate(frame, [20, 80], [0, -50], { extrapolateRight: 'clamp' });
  const dollarTransform = interpolate(frame, [60, 120], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="500" height="400" viewBox="0 0 500 400">
      {/* Email envelopes */}
      {[0, 1, 2].map((i) => {
        const delay = i * 20;
        const yPos = 200 + interpolate(frame, [20 + delay, 80 + delay], [0, envelopeFloat], { extrapolateRight: 'clamp' });
        const opacity = interpolate(frame, [60 + delay, 100 + delay], [1, 0], { extrapolateRight: 'clamp' });
        
        return (
          <g key={i} opacity={opacity}>
            <rect
              x={80 + i * 60}
              y={yPos}
              width="50"
              height="35"
              fill="none"
              stroke="white"
              strokeWidth="2"
            />
            <path
              d={`M${80 + i * 60},${yPos} L${105 + i * 60},${yPos + 17} L${130 + i * 60},${yPos}`}
              fill="none"
              stroke="white"
              strokeWidth="2"
            />
          </g>
        );
      })}
      
      {/* Dollar symbols appearing - using SVG shapes instead of text */}
      {[0, 1, 2].map((i) => {
        const yPos = 150 + interpolate(frame, [60 + i * 20, 120 + i * 20], [50, 0], { extrapolateRight: 'clamp' });
        const opacity = interpolate(frame, [60 + i * 20, 120 + i * 20], [0, 1], { extrapolateRight: 'clamp' });
        
        return (
          <g key={i} opacity={opacity * dollarTransform}>
            <rect
              x={300 + i * 40}
              y={yPos}
              width="30"
              height="60"
              fill="none"
              stroke={BRAND.primary}
              strokeWidth="2"
            />
            {/* Dollar symbol made of SVG shapes */}
            <line
              x1={315 + i * 40}
              y1={yPos + 10}
              x2={315 + i * 40}
              y2={yPos + 50}
              stroke={BRAND.primary}
              strokeWidth="2"
            />
            <path
              d={`M${305 + i * 40},${yPos + 18} Q${320 + i * 40},${yPos + 15} ${320 + i * 40},${yPos + 25} Q${320 + i * 40},${yPos + 35} ${305 + i * 40},${yPos + 32}`}
              fill="none"
              stroke={BRAND.primary}
              strokeWidth="2"
            />
            <path
              d={`M${310 + i * 40},${yPos + 28} Q${325 + i * 40},${yPos + 25} ${325 + i * 40},${yPos + 35} Q${325 + i * 40},${yPos + 45} ${310 + i * 40},${yPos + 42}`}
              fill="none"
              stroke={BRAND.primary}
              strokeWidth="2"
            />
          </g>
        );
      })}
      
      {/* Conversion arrow */}
      <path
        d="M240 180 L280 180"
        stroke={BRAND.primary}
        strokeWidth="3"
        markerEnd="url(#arrowhead)"
        opacity={dollarTransform}
      />
      
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={BRAND.primary}/>
        </marker>
      </defs>
    </svg>
  );
};

const PaymentProcessingIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const cardSlide = interpolate(frame, [20, 60], [0, 1], { extrapolateRight: 'clamp' });
  const counterSpin = interpolate(frame, [70, 130], [0, 360], { extrapolateRight: 'clamp' });
  const revenue = interpolate(frame, [80, 120], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="600" height="400" viewBox="0 0 600 400">
      {/* Credit cards feeding in */}
      {[0, 1, 2].map((i) => {
        const delay = i * 15;
        const slideProgress = interpolate(frame, [20 + delay, 80 + delay], [0, 1], { extrapolateRight: 'clamp' });
        
        return (
          <g key={i}>
            <rect
              x={50 + (150 * slideProgress)}
              y={140 + i * 40}
              width="80"
              height="50"
              rx="8"
              fill="none"
              stroke="white"
              strokeWidth="2"
              opacity={slideProgress}
            />
            <rect
              x={60 + (150 * slideProgress)}
              y={155 + i * 40}
              width="60"
              height="4"
              fill="rgba(255,255,255,0.5)"
              opacity={slideProgress}
            />
          </g>
        );
      })}
      
      {/* Money counter machine */}
      <g>
        <rect
          x="250"
          y="150"
          width="100"
          height="80"
          rx="10"
          fill="none"
          stroke={BRAND.primary}
          strokeWidth="3"
        />
        <circle
          cx="300"
          cy="190"
          r="20"
          fill="none"
          stroke={BRAND.primary}
          strokeWidth="2"
          transform={`rotate(${counterSpin} 300 190)`}
        />
        <line
          x1="290"
          y1="190"
          x2="310"
          y2="190"
          stroke={BRAND.primary}
          strokeWidth="2"
          transform={`rotate(${counterSpin} 300 190)`}
        />
        <text
          x="300"
          y="245"
          textAnchor="middle"
          fill={BRAND.primary}
          fontSize="12"
        >
          Processing
        </text>
      </g>
      
      {/* Revenue dashboard */}
      <g opacity={revenue}>
        <rect x="400" y="120" width="150" height="100" fill="none" stroke="white" strokeWidth="2"/>
        <text x="475" y="140" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">Revenue</text>
        
        {/* Dollar symbol using SVG shapes instead of text */}
        <g transform={`translate(465, 155)`}>
          <line
            x1="10"
            y1="5"
            x2="10"
            y2="25"
            stroke={BRAND.primary}
            strokeWidth="2"
          />
          <path
            d="M5,8 Q15,6 15,12 Q15,18 5,16"
            fill="none"
            stroke={BRAND.primary}
            strokeWidth="2"
          />
          <path
            d="M8,14 Q18,12 18,18 Q18,24 8,22"
            fill="none"
            stroke={BRAND.primary}
            strokeWidth="2"
          />
        </g>
        <text x="490" y="170" textAnchor="middle" fill={BRAND.primary} fontSize="18" fontWeight="bold">
          {Math.floor(revenue * 5420)}
        </text>
        
        {/* Chart line going up */}
        <path
          d={`M420 200 L${420 + (revenue * 110)} ${200 - (revenue * 30)}`}
          stroke={BRAND.primary}
          strokeWidth="3"
          fill="none"
        />
      </g>
    </svg>
  );
};

const LaunchRocketIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const rocketLift = interpolate(frame, [30, 120], [0, -100], { extrapolateRight: 'clamp' });
  const timerCount = interpolate(frame, [10, 60], [60, 0], { extrapolateRight: 'clamp' });
  const celebration = interpolate(frame, [90, 130], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="500" height="400" viewBox="0 0 500 400">
      {/* Timer */}
      <g>
        <circle cx="150" cy="120" r="40" fill="none" stroke="white" strokeWidth="3"/>
        <text
          x="150"
          y="110"
          textAnchor="middle"
          fill="white"
          fontSize="14"
          fontWeight="bold"
        >
          {Math.ceil(timerCount)}
        </text>
        <text
          x="150"
          y="130"
          textAnchor="middle"
          fill="white"
          fontSize="10"
        >
          minutes
        </text>
      </g>
      
      {/* Rocket */}
      <g transform={`translate(0, ${rocketLift})`}>
        <path
          d="M350 300 L340 260 L345 240 L355 240 L360 260 Z"
          fill="none"
          stroke="white"
          strokeWidth="3"
        />
        <circle cx="350" cy="230" r="8" fill="none" stroke="white" strokeWidth="2"/>
        
        {/* Fins */}
        <path d="M340 280 L330 290 L340 295" fill="none" stroke="white" strokeWidth="2"/>
        <path d="M360 280 L370 290 L360 295" fill="none" stroke="white" strokeWidth="2"/>
        
        {/* Fire trail */}
        <path
          d="M345 300 Q350 320 345 340 Q350 350 345 360"
          fill="none"
          stroke={BRAND.primary}
          strokeWidth="4"
          opacity={0.8}
        />
      </g>
      
      {/* Success celebration particles */}
      {[...Array(8)].map((_, i) => {
        const angle = (i * 45) * Math.PI / 180;
        const distance = 60;
        const x = 350 + Math.cos(angle) * distance;
        const y = 200 + Math.sin(angle) * distance + rocketLift;
        
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="3"
            fill={BRAND.primary}
            opacity={celebration * 0.8}
          />
        );
      })}
    </svg>
  );
};

const MoneyTreeIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const treeGrow = interpolate(frame, [20, 80], [0, 1], { extrapolateRight: 'clamp' });
  const coinsFall = interpolate(frame, [60, 120], [0, 100], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="500" height="400" viewBox="0 0 500 400">
      {/* Tree trunk */}
      <rect
        x="240"
        y={200 + (100 * (1 - treeGrow))}
        width="20"
        height={100 * treeGrow}
        fill="none"
        stroke="white"
        strokeWidth="3"
      />
      
      {/* Tree foliage/crown */}
      <circle
        cx="250"
        cy={150 + (50 * (1 - treeGrow))}
        r={40 * treeGrow}
        fill="none"
        stroke={BRAND.primary}
        strokeWidth="3"
        opacity={treeGrow}
      />
      
      {/* Knowledge icon at root */}
      <g opacity={treeGrow}>
        <circle cx="210" cy="280" r="15" fill="none" stroke="white" strokeWidth="2"/>
        <path
          d="M205 275 Q210 270 215 275 Q210 285 205 280"
          fill="white"
        />
      </g>
      
      {/* Coins falling like leaves - using SVG shapes instead of dollar text */}
      {[...Array(12)].map((_, i) => {
        const delay = i * 8;
        const coinY = 120 + interpolate(frame, [60 + delay, 130 + delay], [0, coinsFall], { extrapolateRight: 'clamp' });
        const coinOpacity = interpolate(frame, [60 + delay, 130 + delay], [1, 0.3], { extrapolateRight: 'clamp' });
        const x = 220 + (i % 4) * 20;
        
        return (
          <g key={i} opacity={coinOpacity}>
            <circle
              cx={x}
              cy={coinY}
              r="8"
              fill="none"
              stroke={BRAND.primary}
              strokeWidth="2"
            />
            {/* Dollar symbol using SVG shapes */}
            <line
              x1={x}
              y1={coinY - 4}
              x2={x}
              y2={coinY + 4}
              stroke={BRAND.primary}
              strokeWidth="1"
            />
            <path
              d={`M${x-3},${coinY-2} Q${x+2},${coinY-3} ${x+2},${coinY-1} Q${x+2},${coinY+1} ${x-3},${coinY}`}
              fill="none"
              stroke={BRAND.primary}
              strokeWidth="1"
            />
            <path
              d={`M${x-1},${coinY} Q${x+4},${coinY-1} ${x+4},${coinY+1} Q${x+4},${coinY+3} ${x-1},${coinY+2}`}
              fill="none"
              stroke={BRAND.primary}
              strokeWidth="1"
            />
          </g>
        );
      })}
    </svg>
  );
};

const SuperlinksBrandLogo: React.FC<{ frame: number }> = ({ frame }) => {
  const drawProgress = interpolate(frame, [20, 80], [0, 1], { extrapolateRight: 'clamp' });
  const glowIntensity = interpolate(frame, [60, 100], [0, 0.8], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="400" height="200" viewBox="0 0 400 200" style={{ filter: `drop-shadow(0 0 20px rgba(${BRAND.primaryRGB}, ${glowIntensity}))` }}>
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={BRAND.primary}/>
          <stop offset="100%" stopColor="white"/>
        </linearGradient>
      </defs>
      
      {/* Chain links forming "S" shape */}
      <g>
        {/* Top curve of S */}
        <ellipse
          cx="120"
          cy="60"
          rx="25"
          ry="35"
          fill="none"
          stroke="url(#logoGradient)"
          strokeWidth="6"
          strokeDasharray="200"
          strokeDashoffset={200 * (1 - drawProgress)}
        />
        
        {/* Middle link */}
        <ellipse
          cx="160"
          cy="100"
          rx="15"
          ry="25"
          fill="none"
          stroke="url(#logoGradient)"
          strokeWidth="6"
          strokeDasharray="150"
          strokeDashoffset={150 * (1 - drawProgress)}
          transform="rotate(45 160 100)"
        />
        
        {/* Bottom curve of S */}
        <ellipse
          cx="200"
          cy="140"
          rx="25"
          ry="35"
          fill="none"
          stroke="url(#logoGradient)"
          strokeWidth="6"
          strokeDasharray="200"
          strokeDashoffset={200 * (1 - drawProgress)}
        />
      </g>
      
      {/* Connection points */}
      {[
        { x: 120, y: 60 },
        { x: 160, y: 100 },
        { x: 200, y: 140 }
      ].map((point, i) => (
        <circle
          key={i}
          cx={point.x}
          cy={point.y}
          r="4"
          fill={BRAND.primary}
          opacity={interpolate(frame, [40 + i * 10, 60 + i * 10], [0, 1], { extrapolateRight: 'clamp' })}
        />
      ))}
    </svg>
  );
};

const Scene1_KnowledgeHook: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame();
  const localFrame = frame; // useCurrentFrame() already returns local frame inside Sequence
  
  const fadeIn = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(localFrame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(localFrame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(localFrame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });

  return (
    <div style={{ opacity }}>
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
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: 56,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity,
            transform: `translateY(${textY}px)`
          }}>
            Got Knowledge?
          </div>
        </div>
        
        <div style={{ marginTop: 50 }}>
          <BrainKnowledgeIcon frame={localFrame} />
        </div>
      </div>
    </div>
  );
};

const Scene2_IncomeQuestion: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame();
  const localFrame = frame; // useCurrentFrame() already returns local frame inside Sequence
  
  const fadeIn = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(localFrame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(localFrame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(localFrame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });

  return (
    <div style={{ opacity }}>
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
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: 56,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity,
            transform: `translateY(${textY}px)`
          }}>
            Where's The Money?
          </div>
        </div>
        
        <div style={{ marginTop: 50 }}>
          <EmptyWalletIcon frame={localFrame} />
        </div>
      </div>
    </div>
  );
};

const Scene3_ProblemIdentification: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame();
  const localFrame = frame; // useCurrentFrame() already returns local frame inside Sequence
  
  const fadeIn = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(localFrame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(localFrame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(localFrame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });

  return (
    <div style={{ opacity }}>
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
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: 56,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity,
            transform: `translateY(${textY}px)`
          }}>
            Technical Barriers Kill Dreams
          </div>
        </div>
        
        <div style={{ marginTop: 50 }}>
          <TechnicalBarriersIcon frame={localFrame} />
        </div>
      </div>
    </div>
  );
};

const Scene4_SolutionReveal: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame();
  const localFrame = frame; // useCurrentFrame() already returns local frame inside Sequence
  
  const fadeIn = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(localFrame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(localFrame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(localFrame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });
  const heroScale = interpolate(localFrame, [40, 80], [0.8, 1], { extrapolateRight: 'clamp' });
  const heroOpacity = interpolate(localFrame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{ opacity }}>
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
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: 56,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity,
            transform: `translateY(${textY}px)`
          }}>
            Superlinks Changes Everything
          </div>
        </div>
        
        <div style={{ marginTop: 50 }}>
          <div style={{
            transform: `scale(${heroScale}) perspective(1000px) rotateY(${interpolate(localFrame, [40, 80], [-10, 0])}deg)`,
            opacity: heroOpacity,
            filter: `drop-shadow(0 20px 60px rgba(${BRAND.primaryRGB}, 0.4))`
          }}>
            <Img
              src={staticFile('SuperlinksTurnYourKnowledgeIntoIncomeewfrb/hero.png')}
              style={{
                width: 600,
                borderRadius: 12,
                border: `2px solid rgba(${BRAND.primaryRGB}, 0.3)`
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const Scene5_AIPower: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame();
  const localFrame = frame; // useCurrentFrame() already returns local frame inside Sequence
  
  const fadeIn = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(localFrame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(localFrame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(localFrame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });

  return (
    <div style={{ opacity }}>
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
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: 56,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity,
            transform: `translateY(${textY}px)`
          }}>
            AI Creates Everything
          </div>
        </div>
        
        <div style={{ marginTop: 50 }}>
          <AICreationIcon frame={localFrame} />
        </div>
      </div>
    </div>
  );
};

const Scene6_LinkBuilder: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame();
  const localFrame = frame; // useCurrentFrame() already returns local frame inside Sequence
  
  const fadeIn = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(localFrame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(localFrame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(localFrame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });

  return (
    <div style={{ opacity }}>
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
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: 56,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity,
            transform: `translateY(${textY}px)`
          }}>
            Build Stunning Pages
          </div>
        </div>
        
        <div style={{ marginTop: 50 }}>
          <WebsiteBuilderIcon frame={localFrame} />
        </div>
      </div>
    </div>
  );
};

const Scene7_EmailPower: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame();
  const localFrame = frame; // useCurrentFrame() already returns local frame inside Sequence
  
  const fadeIn = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(localFrame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(localFrame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(localFrame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });

  return (
    <div style={{ opacity }}>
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
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: 56,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity,
            transform: `translateY(${textY}px)`
          }}>
            Convert With Email
          </div>
        </div>
        
        <div style={{ marginTop: 50 }}>
          <EmailConversionIcon frame={localFrame} />
        </div>
      </div>
    </div>
  );
};

const Scene8_PaymentIntegration: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame();
  const localFrame = frame; // useCurrentFrame() already returns local frame inside Sequence
  
  const fadeIn = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(localFrame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(localFrame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(localFrame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });

  return (
    <div style={{ opacity }}>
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
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: 56,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity,
            transform: `translateY(${textY}px)`
          }}>
            Instant Payment Processing
          </div>
        </div>
        
        <div style={{ marginTop: 50 }}>
          <PaymentProcessingIcon frame={localFrame} />
        </div>
      </div>
    </div>
  );
};

const Scene9_LaunchSuccess: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame();
  const localFrame = frame; // useCurrentFrame() already returns local frame inside Sequence
  
  const fadeIn = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(localFrame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(localFrame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(localFrame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });

  return (
    <div style={{ opacity }}>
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
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: 56,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity,
            transform: `translateY(${textY}px)`
          }}>
            Launch In Minutes
          </div>
        </div>
        
        <div style={{ marginTop: 50 }}>
          <LaunchRocketIcon frame={localFrame} />
        </div>
      </div>
    </div>
  );
};

const Scene10_IncomeTransformation: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame();
  const localFrame = frame; // useCurrentFrame() already returns local frame inside Sequence
  
  const fadeIn = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(localFrame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(localFrame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(localFrame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });

  return (
    <div style={{ opacity }}>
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
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: 56,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity,
            transform: `translateY(${textY}px)`
          }}>
            Start Earning Today
          </div>
        </div>
        
        <div style={{ marginTop: 50 }}>
          <MoneyTreeIcon frame={localFrame} />
        </div>
      </div>
    </div>
  );
};

const Scene11_BrandFinale: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame();
  const localFrame = frame; // useCurrentFrame() already returns local frame inside Sequence
  
  const fadeIn = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const opacity = fadeIn;
  
  const textOpacity = interpolate(localFrame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(localFrame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });
  const subtitleOpacity = interpolate(localFrame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{ opacity }}>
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
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontSize: 56,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity,
            transform: `translateY(${textY}px)`
          }}>
            Superlinks.ai
          </div>
          <div style={{
            fontSize: 45,
            fontWeight: 400,
            fontFamily: BRAND.fontHeading,
            color: '#888888',
            marginTop: 16,
            opacity: subtitleOpacity
          }}>
            Turn Knowledge Into Income
          </div>
        </div>
        
        <div style={{ marginTop: 50 }}>
          <SuperlinksBrandLogo frame={localFrame} />
        </div>
      </div>
    </div>
  );
};

export const DURATION = 50 * 30; // 50 seconds at 30fps = 1500 frames

const SuperlinksVideo: React.FC = () => {
  const sceneDuration = Math.floor(DURATION / 11); // ~136 frames per scene
  
  return (
    <AbsoluteFill>
      <ContinuousBackground />
      
      <Sequence from={0} durationInFrames={sceneDuration}>
        <Scene1_KnowledgeHook startFrame={0} duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration} durationInFrames={sceneDuration}>
        <Scene2_IncomeQuestion startFrame={sceneDuration} duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration * 2} durationInFrames={sceneDuration}>
        <Scene3_ProblemIdentification startFrame={sceneDuration * 2} duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration * 3} durationInFrames={sceneDuration}>
        <Scene4_SolutionReveal startFrame={sceneDuration * 3} duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration * 4} durationInFrames={sceneDuration}>
        <Scene5_AIPower startFrame={sceneDuration * 4} duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration * 5} durationInFrames={sceneDuration}>
        <Scene6_LinkBuilder startFrame={sceneDuration * 5} duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration * 6} durationInFrames={sceneDuration}>
        <Scene7_EmailPower startFrame={sceneDuration * 6} duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration * 7} durationInFrames={sceneDuration}>
        <Scene8_PaymentIntegration startFrame={sceneDuration * 7} duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration * 8} durationInFrames={sceneDuration}>
        <Scene9_LaunchSuccess startFrame={sceneDuration * 8} duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration * 9} durationInFrames={sceneDuration}>
        <Scene10_IncomeTransformation startFrame={sceneDuration * 9} duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration * 10} durationInFrames={DURATION - (sceneDuration * 10)}>
        <Scene11_BrandFinale startFrame={sceneDuration * 10} duration={DURATION - (sceneDuration * 10)} />
      </Sequence>
    </AbsoluteFill>
  );
};

export default SuperlinksVideo;