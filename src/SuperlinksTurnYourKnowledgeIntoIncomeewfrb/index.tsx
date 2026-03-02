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
  const pathProgress = interpolate(frame, [10, 40], [0, 1], { extrapolateRight: 'clamp' });
  const glowOpacity = interpolate(frame, [20, 50], [0, 0.8], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="700" height="600" viewBox="0 0 700 600" style={{ filter: `drop-shadow(0 0 30px rgba(${BRAND.primaryRGB}, ${glowOpacity}))` }}>
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Central brain shape - larger */}
      <path
        d="M200 200 C150 170, 250 160, 320 190 C390 170, 470 190, 500 230 C530 270, 510 330, 480 360 C450 390, 380 375, 350 360 C320 375, 250 360, 200 330 Z"
        fill="none"
        stroke="white"
        strokeWidth="5"
        strokeDasharray="500"
        strokeDashoffset={500 * (1 - pathProgress)}
        filter="url(#glow)"
      />
      
      {/* Neural pathways - more and larger */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, i) => {
        const delay = i * 3;
        const lineProgress = interpolate(frame, [15 + delay, 45 + delay], [0, 1], { extrapolateRight: 'clamp' });
        const x = 350 + Math.cos(angle * Math.PI / 180) * 120;
        const y = 300 + Math.sin(angle * Math.PI / 180) * 120;
        const endX = 350 + Math.cos(angle * Math.PI / 180) * 220;
        const endY = 300 + Math.sin(angle * Math.PI / 180) * 220;
        
        return (
          <g key={angle}>
            <line
              x1={x}
              y1={y}
              x2={x + (endX - x) * lineProgress}
              y2={y + (endY - y) * lineProgress}
              stroke={BRAND.primary}
              strokeWidth="4"
              opacity={0.8}
            />
            <circle
              cx={endX}
              cy={endY}
              r="8"
              fill={BRAND.primary}
              opacity={lineProgress}
            />
          </g>
        );
      })}
      
      <circle
        cx="350"
        cy="300"
        r="12"
        fill="white"
        opacity={interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' })}
      />
    </svg>
  );
};

const EmptyWalletIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const walletOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: 'clamp' });
  const dollarFloat = interpolate(frame, [25, 60], [0, -150], { extrapolateRight: 'clamp' });
  const dollarOpacity = interpolate(frame, [25, 60], [0.8, 0], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="700" height="600" viewBox="0 0 700 600">
      {/* Empty wallet - larger */}
      <g opacity={walletOpacity}>
        <rect
          x="200"
          y="270"
          width="300"
          height="180"
          rx="20"
          fill="none"
          stroke="white"
          strokeWidth="5"
        />
        <rect
          x="230"
          y="240"
          width="240"
          height="30"
          rx="15"
          fill="none"
          stroke="white"
          strokeWidth="3"
        />
        <line
          x1="250"
          y1="330"
          x2="450"
          y2="330"
          stroke="#666"
          strokeWidth="3"
          strokeDasharray="8,8"
        />
        <text
          x="350"
          y="375"
          textAnchor="middle"
          fill="#666"
          fontSize="24"
          fontFamily={BRAND.fontHeading}
        >
          Empty
        </text>
      </g>
      
      {/* Floating away dollar symbols - larger */}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <circle
            cx={250 + i * 60}
            cy={200 + dollarFloat}
            r="18"
            fill="none"
            stroke={BRAND.primary}
            strokeWidth="3"
            opacity={dollarOpacity}
            transform={`rotate(${Math.sin(frame * 0.1 + i) * 15} ${250 + i * 60} ${200 + dollarFloat})`}
          />
          <line
            x1={250 + i * 60}
            y1={188 + dollarFloat}
            x2={250 + i * 60}
            y2={212 + dollarFloat}
            stroke={BRAND.primary}
            strokeWidth="3"
            opacity={dollarOpacity}
            transform={`rotate(${Math.sin(frame * 0.1 + i) * 15} ${250 + i * 60} ${200 + dollarFloat})`}
          />
          <line
            x1={238 + i * 60}
            y1={200 + dollarFloat}
            x2={262 + i * 60}
            y2={200 + dollarFloat}
            stroke={BRAND.primary}
            strokeWidth="3"
            opacity={dollarOpacity}
            transform={`rotate(${Math.sin(frame * 0.1 + i) * 15} ${250 + i * 60} ${200 + dollarFloat})`}
          />
        </g>
      ))}
    </svg>
  );
};

const TechnicalBarriersIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const wallProgress = interpolate(frame, [10, 40], [0, 1], { extrapolateRight: 'clamp' });
  const lightbulbDim = interpolate(frame, [30, 60], [1, 0.2], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="800" height="600" viewBox="0 0 800 600">
      {/* Code wall - larger */}
      <g opacity={wallProgress}>
        {[0, 1, 2, 3, 4, 5].map((row) => (
          <g key={row}>
            {/* Code symbols */}
            <text x="200" y={150 + row * 60} fill="#666" fontSize="28" fontFamily="monospace">{'<div>'}</text>
            <text x="300" y={150 + row * 60} fill="#666" fontSize="28" fontFamily="monospace">{'{ }'}</text>
            <text x="380" y={150 + row * 60} fill="#666" fontSize="28" fontFamily="monospace">{'</>'}</text>
            <text x="460" y={150 + row * 60} fill="#666" fontSize="28" fontFamily="monospace">{'npm'}</text>
            <text x="540" y={150 + row * 60} fill="#666" fontSize="28" fontFamily="monospace">{'git'}</text>
            
            {/* Gears - larger */}
            <circle
              cx={650}
              cy={150 + row * 60}
              r="25"
              fill="none"
              stroke="#666"
              strokeWidth="3"
            />
            <g transform={`translate(650, ${150 + row * 60}) rotate(${frame * 2})`}>
              <line x1="-15" y1="0" x2="15" y2="0" stroke="#666" strokeWidth="3"/>
              <line x1="0" y1="-15" x2="0" y2="15" stroke="#666" strokeWidth="3"/>
            </g>
          </g>
        ))}
      </g>
      
      {/* Dimming lightbulb behind wall - larger */}
      <g opacity={lightbulbDim}>
        <circle
          cx="120"
          cy="300"
          r="40"
          fill="none"
          stroke={BRAND.primary}
          strokeWidth="5"
        />
        <rect
          x="100"
          y="340"
          width="40"
          height="25"
          fill="none"
          stroke={BRAND.primary}
          strokeWidth="3"
        />
        {/* Light rays */}
        {[-60, -30, 0, 30, 60].map((angle) => (
          <line
            key={angle}
            x1="120"
            y1="300"
            x2={120 + Math.cos(angle * Math.PI / 180) * 60}
            y2={300 + Math.sin(angle * Math.PI / 180) * 60}
            stroke={BRAND.primary}
            strokeWidth="3"
            opacity={0.6}
          />
        ))}
      </g>
    </svg>
  );
};

const SuperlinksBurstIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const burstScale = interpolate(frame, [5, 30], [0, 1], { extrapolateRight: 'clamp' });
  const chainProgress = interpolate(frame, [20, 50], [0, 1], { extrapolateRight: 'clamp' });
  const sparkles = interpolate(frame, [30, 60], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="700" height="600" viewBox="0 0 700 600" style={{ transform: `scale(${burstScale})` }}>
      <defs>
        <radialGradient id="orangeBurst" cx="50%" cy="50%">
          <stop offset="0%" stopColor={BRAND.primary} stopOpacity="0.8"/>
          <stop offset="100%" stopColor={BRAND.primary} stopOpacity="0.1"/>
        </radialGradient>
      </defs>
      
      {/* Energy burst - larger */}
      <circle
        cx="350"
        cy="300"
        r="120"
        fill="url(#orangeBurst)"
        opacity={burstScale}
      />
      
      {/* Chain links - larger */}
      <g opacity={chainProgress}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => {
          const x = 200 + i * 50;
          return (
            <ellipse
              key={i}
              cx={x}
              cy="300"
              rx="20"
              ry="35"
              fill="none"
              stroke="white"
              strokeWidth="6"
              transform={i % 2 === 0 ? '' : `rotate(90 ${x} 300)`}
            />
          );
        })}
      </g>
      
      {/* AI Sparkles - larger */}
      {[...Array(16)].map((_, i) => {
        const angle = (i * 22.5) * Math.PI / 180;
        const distance = 180;
        const x = 350 + Math.cos(angle) * distance;
        const y = 300 + Math.sin(angle) * distance;
        
        return (
          <g key={i} opacity={sparkles}>
            <path
              d={`M${x},${y-10} L${x+3},${y-3} L${x+10},${y} L${x+3},${y+3} L${x},${y+10} L${x-3},${y+3} L${x-10},${y} L${x-3},${y-3} Z`}
              fill={BRAND.primary}
              opacity={0.8}
            />
          </g>
        );
      })}
      
      <text
        x="350"
        y="315"
        textAnchor="middle"
        fill="white"
        fontSize="28"
        fontWeight="700"
        fontFamily={BRAND.fontHeading}
      >
        AI
      </text>
    </svg>
  );
};

const AICreationIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const brainGlow = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: 'clamp' });
  const productDelay = [30, 40, 50];
  
  return (
    <svg width="800" height="600" viewBox="0 0 800 600">
      <defs>
        <filter id="aiGlow">
          <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* AI Brain Center - larger */}
      <g filter="url(#aiGlow)">
        <circle
          cx="150"
          cy="300"
          r="50"
          fill="none"
          stroke={BRAND.primary}
          strokeWidth="5"
          opacity={brainGlow}
        />
        <text
          x="150"
          y="315"
          textAnchor="middle"
          fill={BRAND.primary}
          fontSize="24"
          fontWeight="700"
          opacity={brainGlow}
        >
          AI
        </text>
      </g>
      
      {/* Flow lines to products */}
      {[0, 1, 2].map((i) => {
        const progress = interpolate(frame, [20 + i * 10, 40 + i * 10], [0, 1], { extrapolateRight: 'clamp' });
        const y = 180 + i * 120;
        
        return (
          <line
            key={i}
            x1="200"
            y1="300"
            x2={200 + (400 * progress)}
            y2={300 + ((y - 300) * progress)}
            stroke={BRAND.primary}
            strokeWidth="4"
            strokeDasharray="8,8"
            opacity={0.8}
          />
        );
      })}
      
      {/* Course - larger */}
      <g opacity={interpolate(frame, [productDelay[0], productDelay[0] + 15], [0, 1], { extrapolateRight: 'clamp' })}>
        <rect x="600" y="150" width="150" height="90" rx="12" fill="none" stroke="white" strokeWidth="3"/>
        <circle cx="630" cy="180" r="12" fill="none" stroke="white" strokeWidth="2"/>
        <line x1="655" y1="170" x2="720" y2="170" stroke="white" strokeWidth="2"/>
        <line x1="655" y1="185" x2="700" y2="185" stroke="white" strokeWidth="2"/>
        <text x="675" y="215" textAnchor="middle" fill="white" fontSize="16">Course</text>
      </g>
      
      {/* PDF - larger */}
      <g opacity={interpolate(frame, [productDelay[1], productDelay[1] + 15], [0, 1], { extrapolateRight: 'clamp' })}>
        <rect x="600" y="270" width="150" height="90" rx="12" fill="none" stroke="white" strokeWidth="3"/>
        <rect x="620" y="295" width="110" height="40" fill="none" stroke="white" strokeWidth="2"/>
        <text x="675" y="355" textAnchor="middle" fill="white" fontSize="16">PDF</text>
      </g>
      
      {/* Toolkit - larger */}
      <g opacity={interpolate(frame, [productDelay[2], productDelay[2] + 15], [0, 1], { extrapolateRight: 'clamp' })}>
        <rect x="600" y="390" width="150" height="90" rx="12" fill="none" stroke="white" strokeWidth="3"/>
        <circle cx="640" cy="420" r="10" fill="none" stroke="white" strokeWidth="2"/>
        <rect x="665" y="410" width="18" height="30" fill="none" stroke="white" strokeWidth="2"/>
        <rect x="695" y="420" width="20" height="15" fill="none" stroke="white" strokeWidth="2"/>
        <text x="675" y="465" textAnchor="middle" fill="white" fontSize="16">Toolkit</text>
      </g>
    </svg>
  );
};

const WebsiteBuilderIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const buildProgress = interpolate(frame, [10, 50], [0, 1], { extrapolateRight: 'clamp' });
  const chartDelay = interpolate(frame, [40, 60], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="700" height="600" viewBox="0 0 700 600">
      {/* Website frame - larger */}
      <rect
        x="150"
        y="120"
        width="400"
        height="300"
        rx="16"
        fill="none"
        stroke="white"
        strokeWidth="4"
        opacity={buildProgress}
      />
      
      {/* Browser bar */}
      <rect
        x="150"
        y="120"
        width="400"
        height="40"
        rx="16"
        fill="rgba(255,255,255,0.1)"
        opacity={buildProgress}
      />
      
      <circle cx="175" cy="140" r="6" fill="#ff5f57" opacity={buildProgress}/>
      <circle cx="195" cy="140" r="6" fill="#ffbd2e" opacity={buildProgress}/>
      <circle cx="215" cy="140" r="6" fill="#28ca42" opacity={buildProgress}/>
      
      {/* Building blocks appearing */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const blockProgress = interpolate(frame, [15 + i * 6, 35 + i * 6], [0, 1], { extrapolateRight: 'clamp' });
        const y = 180 + i * 35;
        
        return (
          <g key={i} opacity={blockProgress}>
            <rect
              x="170"
              y={y}
              width={320 * blockProgress}
              height="20"
              fill="rgba(255,255,255,0.3)"
            />
          </g>
        );
      })}
      
      {/* Analytics chart - larger */}
      <g opacity={chartDelay}>
        <rect x="430" y="270" width="100" height="120" fill="none" stroke={BRAND.primary} strokeWidth="3"/>
        <text x="480" y="410" textAnchor="middle" fill={BRAND.primary} fontSize="14">Analytics</text>
        
        {/* Chart bars */}
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={445 + i * 15}
            y={360 - (i * 12 + 15)}
            width="10"
            height={i * 12 + 15}
            fill={BRAND.primary}
            opacity={0.8}
          />
        ))}
      </g>
    </svg>
  );
};

const EmailConversionIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const envelopeFloat = interpolate(frame, [10, 40], [0, -80], { extrapolateRight: 'clamp' });
  const dollarTransform = interpolate(frame, [30, 60], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="700" height="600" viewBox="0 0 700 600">
      {/* Email envelopes - larger */}
      {[0, 1, 2, 3].map((i) => {
        const delay = i * 8;
        const yPos = 300 + interpolate(frame, [10 + delay, 40 + delay], [0, envelopeFloat], { extrapolateRight: 'clamp' });
        const opacity = interpolate(frame, [30 + delay, 50 + delay], [1, 0], { extrapolateRight: 'clamp' });
        
        return (
          <g key={i} opacity={opacity}>
            <rect
              x={120 + i * 80}
              y={yPos}
              width="70"
              height="50"
              fill="none"
              stroke="white"
              strokeWidth="3"
            />
            <path
              d={`M${120 + i * 80},${yPos} L${155 + i * 80},${yPos + 25} L${190 + i * 80},${yPos}`}
              fill="none"
              stroke="white"
              strokeWidth="3"
            />
          </g>
        );
      })}
      
      {/* Dollar symbols appearing - larger SVG shapes */}
      {[0, 1, 2, 3].map((i) => {
        const yPos = 225 + interpolate(frame, [30 + i * 8, 60 + i * 8], [80, 0], { extrapolateRight: 'clamp' });
        const opacity = interpolate(frame, [30 + i * 8, 60 + i * 8], [0, 1], { extrapolateRight: 'clamp' });
        
        return (
          <g key={i} opacity={opacity * dollarTransform}>
            <rect
              x={420 + i * 50}
              y={yPos}
              width="40"
              height="80"
              fill="none"
              stroke={BRAND.primary}
              strokeWidth="3"
            />
            {/* Dollar symbol made of SVG shapes */}
            <line
              x1={440 + i * 50}
              y1={yPos + 15}
              x2={440 + i * 50}
              y2={yPos + 65}
              stroke={BRAND.primary}
              strokeWidth="3"
            />
            <path
              d={`M${425 + i * 50},${yPos + 25} Q${445 + i * 50},${yPos + 20} ${445 + i * 50},${yPos + 35} Q${445 + i * 50},${yPos + 50} ${425 + i * 50},${yPos + 45}`}
              fill="none"
              stroke={BRAND.primary}
              strokeWidth="3"
            />
            <path
              d={`M${435 + i * 50},${yPos + 40} Q${455 + i * 50},${yPos + 35} ${455 + i * 50},${yPos + 50} Q${455 + i * 50},${yPos + 65} ${435 + i * 50},${yPos + 60}`}
              fill="none"
              stroke={BRAND.primary}
              strokeWidth="3"
            />
          </g>
        );
      })}
      
      {/* Conversion arrow */}
      <path
        d="M340 270 L400 270"
        stroke={BRAND.primary}
        strokeWidth="5"
        markerEnd="url(#arrowhead)"
        opacity={dollarTransform}
      />
      
      <defs>
        <marker id="arrowhead" markerWidth="15" markerHeight="10" refX="13" refY="5" orient="auto">
          <polygon points="0 0, 15 5, 0 10" fill={BRAND.primary}/>
        </marker>
      </defs>
    </svg>
  );
};

const PaymentProcessingIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const cardSlide = interpolate(frame, [10, 30], [0, 1], { extrapolateRight: 'clamp' });
  const counterSpin = interpolate(frame, [35, 60], [0, 720], { extrapolateRight: 'clamp' });
  const revenue = interpolate(frame, [40, 60], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="800" height="600" viewBox="0 0 800 600">
      {/* Credit cards feeding in - larger */}
      {[0, 1, 2, 3].map((i) => {
        const delay = i * 6;
        const slideProgress = interpolate(frame, [10 + delay, 40 + delay], [0, 1], { extrapolateRight: 'clamp' });
        
        return (
          <g key={i}>
            <rect
              x={70 + (200 * slideProgress)}
              y={210 + i * 60}
              width="120"
              height="75"
              rx="12"
              fill="none"
              stroke="white"
              strokeWidth="3"
              opacity={slideProgress}
            />
            <rect
              x={90 + (200 * slideProgress)}
              y={235 + i * 60}
              width="80"
              height="6"
              fill="rgba(255,255,255,0.5)"
              opacity={slideProgress}
            />
          </g>
        );
      })}
      
      {/* Money counter machine - larger */}
      <g>
        <rect
          x="350"
          y="225"
          width="150"
          height="120"
          rx="15"
          fill="none"
          stroke={BRAND.primary}
          strokeWidth="4"
        />
        <circle
          cx="425"
          cy="285"
          r="30"
          fill="none"
          stroke={BRAND.primary}
          strokeWidth="3"
          transform={`rotate(${counterSpin} 425 285)`}
        />
        <line
          x1="405"
          y1="285"
          x2="445"
          y2="285"
          stroke={BRAND.primary}
          strokeWidth="3"
          transform={`rotate(${counterSpin} 425 285)`}
        />
        <text
          x="425"
          y="370"
          textAnchor="middle"
          fill={BRAND.primary}
          fontSize="16"
        >
          Processing
        </text>
      </g>
      
      {/* Revenue dashboard - larger */}
      <g opacity={revenue}>
        <rect x="550" y="180" width="200" height="150" fill="none" stroke="white" strokeWidth="3"/>
        <text x="650" y="205" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">Revenue</text>
        
        {/* Dollar symbol using SVG shapes instead of text */}
        <g transform={`translate(635, 220)`}>
          <line
            x1="15"
            y1="8"
            x2="15"
            y2="40"
            stroke={BRAND.primary}
            strokeWidth="3"
          />
          <path
            d="M8,15 Q23,12 23,20 Q23,28 8,25"
            fill="none"
            stroke={BRAND.primary}
            strokeWidth="3"
          />
          <path
            d="M12,25 Q27,22 27,30 Q27,38 12,35"
            fill="none"
            stroke={BRAND.primary}
            strokeWidth="3"
          />
        </g>
        <text x="650" y="280" textAnchor="middle" fill={BRAND.primary} fontSize="24" fontWeight="bold">
          {Math.floor(revenue * 8750)}
        </text>
        
        {/* Chart line going up */}
        <path
          d={`M570 310 L${570 + (revenue * 160)} ${310 - (revenue * 50)}`}
          stroke={BRAND.primary}
          strokeWidth="4"
          fill="none"
        />
      </g>
    </svg>
  );
};

const LaunchRocketIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const rocketLift = interpolate(frame, [15, 60], [0, -150], { extrapolateRight: 'clamp' });
  const timerCount = interpolate(frame, [5, 30], [60, 0], { extrapolateRight: 'clamp' });
  const celebration = interpolate(frame, [45, 60], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="700" height="600" viewBox="0 0 700 600">
      {/* Timer - larger */}
      <g>
        <circle cx="200" cy="180" r="60" fill="none" stroke="white" strokeWidth="4"/>
        <text
          x="200"
          y="170"
          textAnchor="middle"
          fill="white"
          fontSize="20"
          fontWeight="bold"
        >
          {Math.ceil(timerCount)}
        </text>
        <text
          x="200"
          y="195"
          textAnchor="middle"
          fill="white"
          fontSize="14"
        >
          minutes
        </text>
      </g>
      
      {/* Rocket - larger */}
      <g transform={`translate(0, ${rocketLift})`}>
        <path
          d="M500 450 L485 390 L495 360 L515 360 L525 390 Z"
          fill="none"
          stroke="white"
          strokeWidth="4"
        />
        <circle cx="500" cy="345" r="12" fill="none" stroke="white" strokeWidth="3"/>
        
        {/* Fins */}
        <path d="M485 420 L465 435 L485 445" fill="none" stroke="white" strokeWidth="3"/>
        <path d="M515 420 L535 435 L515 445" fill="none" stroke="white" strokeWidth="3"/>
        
        {/* Fire trail */}
        <path
          d="M490 450 Q500 480 490 510 Q500 525 490 540"
          fill="none"
          stroke={BRAND.primary}
          strokeWidth="6"
          opacity={0.9}
        />
      </g>
      
      {/* Success celebration particles - larger */}
      {[...Array(12)].map((_, i) => {
        const angle = (i * 30) * Math.PI / 180;
        const distance = 90;
        const x = 500 + Math.cos(angle) * distance;
        const y = 300 + Math.sin(angle) * distance + rocketLift;
        
        return (
          <circle
            key={i}
            cx={x}
            cy={y}
            r="5"
            fill={BRAND.primary}
            opacity={celebration * 0.8}
          />
        );
      })}
    </svg>
  );
};

const MoneyTreeIcon: React.FC<{ frame: number }> = ({ frame }) => {
  const treeGrow = interpolate(frame, [10, 40], [0, 1], { extrapolateRight: 'clamp' });
  const coinsFall = interpolate(frame, [30, 60], [0, 150], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="700" height="600" viewBox="0 0 700 600">
      {/* Tree trunk - larger */}
      <rect
        x="340"
        y={300 + (150 * (1 - treeGrow))}
        width="30"
        height={150 * treeGrow}
        fill="none"
        stroke="white"
        strokeWidth="4"
      />
      
      {/* Tree foliage/crown - larger */}
      <circle
        cx="350"
        cy={225 + (75 * (1 - treeGrow))}
        r={60 * treeGrow}
        fill="none"
        stroke={BRAND.primary}
        strokeWidth="4"
        opacity={treeGrow}
      />
      
      {/* Knowledge icon at root - larger */}
      <g opacity={treeGrow}>
        <circle cx="300" cy="420" r="25" fill="none" stroke="white" strokeWidth="3"/>
        <path
          d="M290 410 Q300 400 310 410 Q300 430 290 420"
          fill="white"
        />
      </g>
      
      {/* Coins falling like leaves - larger SVG shapes */}
      {[...Array(16)].map((_, i) => {
        const delay = i * 3;
        const coinY = 180 + interpolate(frame, [30 + delay, 60 + delay], [0, coinsFall], { extrapolateRight: 'clamp' });
        const coinOpacity = interpolate(frame, [30 + delay, 60 + delay], [1, 0.3], { extrapolateRight: 'clamp' });
        const x = 300 + (i % 5) * 25;
        
        return (
          <g key={i} opacity={coinOpacity}>
            <circle
              cx={x}
              cy={coinY}
              r="12"
              fill="none"
              stroke={BRAND.primary}
              strokeWidth="3"
            />
            {/* Dollar symbol using SVG shapes */}
            <line
              x1={x}
              y1={coinY - 6}
              x2={x}
              y2={coinY + 6}
              stroke={BRAND.primary}
              strokeWidth="2"
            />
            <path
              d={`M${x-4},${coinY-3} Q${x+3},${coinY-4} ${x+3},${coinY-1} Q${x+3},${coinY+1} ${x-4},${coinY}`}
              fill="none"
              stroke={BRAND.primary}
              strokeWidth="1.5"
            />
            <path
              d={`M${x-1},${coinY} Q${x+6},${coinY-1} ${x+6},${coinY+1} Q${x+6},${coinY+4} ${x-1},${coinY+3}`}
              fill="none"
              stroke={BRAND.primary}
              strokeWidth="1.5"
            />
          </g>
        );
      })}
    </svg>
  );
};

const SuperlinksBrandLogo: React.FC<{ frame: number }> = ({ frame }) => {
  const drawProgress = interpolate(frame, [10, 40], [0, 1], { extrapolateRight: 'clamp' });
  const glowIntensity = interpolate(frame, [30, 50], [0, 0.8], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="600" height="300" viewBox="0 0 600 300" style={{ filter: `drop-shadow(0 0 30px rgba(${BRAND.primaryRGB}, ${glowIntensity}))` }}>
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={BRAND.primary}/>
          <stop offset="100%" stopColor="white"/>
        </linearGradient>
      </defs>
      
      {/* Chain links forming "S" shape - larger */}
      <g>
        {/* Top curve of S */}
        <ellipse
          cx="180"
          cy="90"
          rx="40"
          ry="55"
          fill="none"
          stroke="url(#logoGradient)"
          strokeWidth="8"
          strokeDasharray="300"
          strokeDashoffset={300 * (1 - drawProgress)}
        />
        
        {/* Middle link */}
        <ellipse
          cx="240"
          cy="150"
          rx="25"
          ry="40"
          fill="none"
          stroke="url(#logoGradient)"
          strokeWidth="8"
          strokeDasharray="225"
          strokeDashoffset={225 * (1 - drawProgress)}
          transform="rotate(45 240 150)"
        />
        
        {/* Bottom curve of S */}
        <ellipse
          cx="300"
          cy="210"
          rx="40"
          ry="55"
          fill="none"
          stroke="url(#logoGradient)"
          strokeWidth="8"
          strokeDasharray="300"
          strokeDashoffset={300 * (1 - drawProgress)}
        />
      </g>
      
      {/* Connection points - larger */}
      {[
        { x: 180, y: 90 },
        { x: 240, y: 150 },
        { x: 300, y: 210 }
      ].map((point, i) => (
        <circle
          key={i}
          cx={point.x}
          cy={point.y}
          r="8"
          fill={BRAND.primary}
          opacity={interpolate(frame, [20 + i * 5, 30 + i * 5], [0, 1], { extrapolateRight: 'clamp' })}
        />
      ))}
    </svg>
  );
};

const Scene1_KnowledgeHook: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 15, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(frame, [5, 20], [40, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      opacity 
    }}>
      <div style={{
        fontSize: 64,
        fontWeight: 700,
        fontFamily: BRAND.fontHeading,
        color: '#ffffff',
        opacity: textOpacity,
        transform: `translateY(${textY}px)`,
        textAlign: 'center'
      }}>
        Got Knowledge?
      </div>
      
      <div style={{ marginTop: 60 }}>
        <BrainKnowledgeIcon frame={frame} />
      </div>
    </AbsoluteFill>
  );
};

const Scene2_IncomeQuestion: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 15, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(frame, [5, 20], [40, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      opacity 
    }}>
      <div style={{
        fontSize: 64,
        fontWeight: 700,
        fontFamily: BRAND.fontHeading,
        color: '#ffffff',
        opacity: textOpacity,
        transform: `translateY(${textY}px)`,
        textAlign: 'center'
      }}>
        Where's The Money?
      </div>
      
      <div style={{ marginTop: 60 }}>
        <EmptyWalletIcon frame={frame} />
      </div>
    </AbsoluteFill>
  );
};

const Scene3_ProblemIdentification: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 15, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(frame, [5, 20], [40, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      opacity 
    }}>
      <div style={{
        fontSize: 64,
        fontWeight: 700,
        fontFamily: BRAND.fontHeading,
        color: '#ffffff',
        opacity: textOpacity,
        transform: `translateY(${textY}px)`,
        textAlign: 'center'
      }}>
        Technical Barriers Kill Dreams
      </div>
      
      <div style={{ marginTop: 60 }}>
        <TechnicalBarriersIcon frame={frame} />
      </div>
    </AbsoluteFill>
  );
};

const Scene4_SolutionReveal: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 15, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(frame, [5, 20], [40, 0], { extrapolateRight: 'clamp' });
  const heroScale = interpolate(frame, [20, 40], [0.8, 1], { extrapolateRight: 'clamp' });
  const heroOpacity = interpolate(frame, [20, 35], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      opacity 
    }}>
      <div style={{
        fontSize: 64,
        fontWeight: 700,
        fontFamily: BRAND.fontHeading,
        color: '#ffffff',
        opacity: textOpacity,
        transform: `translateY(${textY}px)`,
        textAlign: 'center'
      }}>
        Superlinks Changes Everything
      </div>
      
      <div style={{ marginTop: 60 }}>
        <div style={{
          transform: `scale(${heroScale}) perspective(1000px) rotateY(${interpolate(frame, [20, 40], [-10, 0])}deg)`,
          opacity: heroOpacity,
          filter: `drop-shadow(0 20px 60px rgba(${BRAND.primaryRGB}, 0.4))`
        }}>
          <Img
            src={staticFile('SuperlinksTurnYourKnowledgeIntoIncomeewfrb/hero.png')}
            style={{
              width: 800,
              borderRadius: 16,
              border: `3px solid rgba(${BRAND.primaryRGB}, 0.3)`
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene5_AIPower: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 15, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(frame, [5, 20], [40, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      opacity 
    }}>
      <div style={{
        fontSize: 64,
        fontWeight: 700,
        fontFamily: BRAND.fontHeading,
        color: '#ffffff',
        opacity: textOpacity,
        transform: `translateY(${textY}px)`,
        textAlign: 'center'
      }}>
        AI Creates Everything
      </div>
      
      <div style={{ marginTop: 60 }}>
        <AICreationIcon frame={frame} />
      </div>
    </AbsoluteFill>
  );
};

const Scene6_LinkBuilder: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 15, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(frame, [5, 20], [40, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      opacity 
    }}>
      <div style={{
        fontSize: 64,
        fontWeight: 700,
        fontFamily: BRAND.fontHeading,
        color: '#ffffff',
        opacity: textOpacity,
        transform: `translateY(${textY}px)`,
        textAlign: 'center'
      }}>
        Build Stunning Pages
      </div>
      
      <div style={{ marginTop: 60 }}>
        <WebsiteBuilderIcon frame={frame} />
      </div>
    </AbsoluteFill>
  );
};

const Scene7_EmailPower: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 15, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(frame, [5, 20], [40, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      opacity 
    }}>
      <div style={{
        fontSize: 64,
        fontWeight: 700,
        fontFamily: BRAND.fontHeading,
        color: '#ffffff',
        opacity: textOpacity,
        transform: `translateY(${textY}px)`,
        textAlign: 'center'
      }}>
        Convert With Email
      </div>
      
      <div style={{ marginTop: 60 }}>
        <EmailConversionIcon frame={frame} />
      </div>
    </AbsoluteFill>
  );
};

const Scene8_PaymentIntegration: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 15, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(frame, [5, 20], [40, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      opacity 
    }}>
      <div style={{
        fontSize: 64,
        fontWeight: 700,
        fontFamily: BRAND.fontHeading,
        color: '#ffffff',
        opacity: textOpacity,
        transform: `translateY(${textY}px)`,
        textAlign: 'center'
      }}>
        Instant Payment Processing
      </div>
      
      <div style={{ marginTop: 60 }}>
        <PaymentProcessingIcon frame={frame} />
      </div>
    </AbsoluteFill>
  );
};

const Scene9_LaunchSuccess: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 15, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(frame, [5, 20], [40, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      opacity 
    }}>
      <div style={{
        fontSize: 64,
        fontWeight: 700,
        fontFamily: BRAND.fontHeading,
        color: '#ffffff',
        opacity: textOpacity,
        transform: `translateY(${textY}px)`,
        textAlign: 'center'
      }}>
        Launch In Minutes
      </div>
      
      <div style={{ marginTop: 60 }}>
        <LaunchRocketIcon frame={frame} />
      </div>
    </AbsoluteFill>
  );
};

const Scene10_IncomeTransformation: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 15, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(frame, [5, 20], [40, 0], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      opacity 
    }}>
      <div style={{
        fontSize: 64,
        fontWeight: 700,
        fontFamily: BRAND.fontHeading,
        color: '#ffffff',
        opacity: textOpacity,
        transform: `translateY(${textY}px)`,
        textAlign: 'center'
      }}>
        Start Earning Today
      </div>
      
      <div style={{ marginTop: 60 }}>
        <MoneyTreeIcon frame={frame} />
      </div>
    </AbsoluteFill>
  );
};

const Scene11_BrandFinale: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  
  const fadeIn = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: 'clamp' });
  const opacity = fadeIn;
  
  const textOpacity = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(frame, [5, 20], [40, 0], { extrapolateRight: 'clamp' });
  const subtitleOpacity = interpolate(frame, [20, 35], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      opacity 
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontSize: 64,
          fontWeight: 700,
          fontFamily: BRAND.fontHeading,
          color: '#ffffff',
          opacity: textOpacity,
          transform: `translateY(${textY}px)`
        }}>
          Superlinks.ai
        </div>
        <div style={{
          fontSize: 50,
          fontWeight: 400,
          fontFamily: BRAND.fontHeading,
          color: '#888888',
          marginTop: 20,
          opacity: subtitleOpacity
        }}>
          Turn Knowledge Into Income
        </div>
      </div>
      
      <div style={{ marginTop: 60 }}>
        <SuperlinksBrandLogo frame={frame} />
      </div>
    </AbsoluteFill>
  );
};

// Fixed duration: 50 seconds at 30fps = 1500 frames
export const DURATION = 50 * 30; 

const SuperlinksVideo: React.FC = () => {
  const sceneDuration = Math.floor(1500 / 11); // 136 frames per scene (approximately 4.5 seconds each)
  
  return (
    <AbsoluteFill>
      <ContinuousBackground />
      
      <Sequence from={0} durationInFrames={sceneDuration}>
        <Scene1_KnowledgeHook duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration} durationInFrames={sceneDuration}>
        <Scene2_IncomeQuestion duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration * 2} durationInFrames={sceneDuration}>
        <Scene3_ProblemIdentification duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration * 3} durationInFrames={sceneDuration}>
        <Scene4_SolutionReveal duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration * 4} durationInFrames={sceneDuration}>
        <Scene5_AIPower duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration * 5} durationInFrames={sceneDuration}>
        <Scene6_LinkBuilder duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration * 6} durationInFrames={sceneDuration}>
        <Scene7_EmailPower duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration * 7} durationInFrames={sceneDuration}>
        <Scene8_PaymentIntegration duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration * 8} durationInFrames={sceneDuration}>
        <Scene9_LaunchSuccess duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration * 9} durationInFrames={sceneDuration}>
        <Scene10_IncomeTransformation duration={sceneDuration} />
      </Sequence>
      
      <Sequence from={sceneDuration * 10} durationInFrames={1500 - (sceneDuration * 10)}>
        <Scene11_BrandFinale duration={1500 - (sceneDuration * 10)} />
      </Sequence>
    </AbsoluteFill>
  );
};

export default SuperlinksVideo;