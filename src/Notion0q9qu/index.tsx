import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
  Img,
  staticFile
} from "remotion";
import { loadFont } from "@remotion/google-fonts/DMSans";

const { fontFamily } = loadFont("normal", {
  weights: ["400", "500", "600", "700"],
});

export const DURATION = 1500;

const BRAND = {
  primary: 'rgb(0, 117, 222)',
  primaryRGB: '0, 117, 222',
  dark: '#1A1A18'
};

const WARM_COLORS = {
  coral: '#E07A5F',
  gold: '#D4A574',
  yellow: '#E9C46A',
  olive: '#8B9A46',
  rust: '#BC6C25'
};

const ContinuousBackground: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: '#1A1A18' }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `radial-gradient(ellipse at 30% 30%,
          rgba(0, 117, 222, 0.03) 0%,
          rgba(224, 122, 95, 0.02) 40%,
          transparent 70%)`
      }} />
      
      {[...Array(5)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: 3,
          height: 3,
          borderRadius: '50%',
          background: Object.values(WARM_COLORS)[i % 5],
          opacity: 0.08,
          left: `${15 + i * 18}%`,
          top: `${25 + Math.sin(frame / 60 + i) * 8}%`,
        }} />
      ))}
    </AbsoluteFill>
  );
};

const NightShiftSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const sparkScale = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
  const raysOpacity = interpolate(frame, [10, 40], [0, 0.8], { extrapolateRight: 'clamp' });

  return (
    <svg width="500" height="300" viewBox="0 0 500 300">
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="4" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Radiating rays */}
      {[...Array(12)].map((_, i) => {
        const angle = (i * 30) * Math.PI / 180;
        const x2 = 250 + Math.cos(angle) * 80;
        const y2 = 150 + Math.sin(angle) * 80;
        
        return (
          <line
            key={i}
            x1="250"
            y1="150"
            x2={x2}
            y2={y2}
            stroke={BRAND.primary}
            strokeWidth="2"
            opacity={raysOpacity}
            filter="url(#glow)"
          />
        );
      })}
      
      {/* Central spark */}
      <circle
        cx="250"
        cy="150"
        r="8"
        fill={BRAND.primary}
        opacity={sparkScale}
        filter="url(#glow)"
      />
      
      {/* Small sparkles */}
      {[...Array(4)].map((_, i) => (
        <circle
          key={i}
          cx={250 + Math.cos(i * 90 * Math.PI / 180) * 60}
          cy={150 + Math.sin(i * 90 * Math.PI / 180) * 60}
          r="3"
          fill="white"
          opacity={interpolate(frame, [20 + i * 5, 50 + i * 5], [0, 1], { extrapolateRight: 'clamp' })}
        />
      ))}
    </svg>
  );
};

const WorkNeverStopsSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const clockRotation = (frame * 6) % 360;
  const taskOpacity = interpolate(frame, [0, 60], [0, 0.7], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="500" height="300" viewBox="0 0 500 300">
      {/* Clock face */}
      <circle
        cx="250"
        cy="150"
        r="50"
        fill="none"
        stroke={WARM_COLORS.gold}
        strokeWidth="2"
        opacity="0.8"
      />
      
      {/* Clock hand */}
      <line
        x1="250"
        y1="150"
        x2="250"
        y2="110"
        stroke={WARM_COLORS.gold}
        strokeWidth="3"
        transform={`rotate(${clockRotation} 250 150)`}
      />
      
      {/* Floating task icons around clock */}
      {[...Array(6)].map((_, i) => {
        const angle = (i * 60) * Math.PI / 180;
        const radius = 120 + Math.sin(frame * 0.02 + i) * 20;
        const x = 250 + Math.cos(angle) * radius;
        const y = 150 + Math.sin(angle) * radius;
        
        return (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r="20"
              fill="none"
              stroke={WARM_COLORS.coral}
              strokeWidth="2"
              opacity={taskOpacity}
            />
            <circle
              cx={x}
              cy={y}
              r="8"
              fill="none"
              stroke={WARM_COLORS.coral}
              strokeWidth="2"
              opacity={taskOpacity * 0.6}
            />
          </g>
        );
      })}
    </svg>
  );
};

const AIAgentsSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const networkScale = interpolate(frame, [0, 80], [0, 1], { extrapolateRight: 'clamp' });
  const pulseScale = 1 + Math.sin(frame * 0.1) * 0.1;

  return (
    <svg width="500" height="300" viewBox="0 0 500 300">
      <defs>
        <filter id="agentGlow">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <g transform={`scale(${networkScale})`} style={{ transformOrigin: 'center' }}>
        {/* Network connections */}
        {[[150, 100, 250, 150], [250, 150, 350, 100], [250, 150, 150, 200], [250, 150, 350, 200]].map((coords, i) => (
          <line
            key={i}
            x1={coords[0]}
            y1={coords[1]}
            x2={coords[2]}
            y2={coords[3]}
            stroke={BRAND.primary}
            strokeWidth="2"
            strokeDasharray="5 5"
            strokeDashoffset={-frame * 0.5}
            opacity="0.6"
          />
        ))}
        
        {/* AI agent nodes */}
        {[[150, 100], [350, 100], [150, 200], [350, 200], [250, 150]].map((pos, i) => (
          <g key={i} transform={`scale(${i === 4 ? pulseScale : 1})`} style={{ transformOrigin: `${pos[0]}px ${pos[1]}px` }}>
            <circle
              cx={pos[0]}
              cy={pos[1]}
              r="25"
              fill="none"
              stroke={BRAND.primary}
              strokeWidth="2"
              filter="url(#agentGlow)"
            />
            <circle
              cx={pos[0]}
              cy={pos[1]}
              r="10"
              fill={BRAND.primary}
              opacity="0.3"
            />
          </g>
        ))}
      </g>
    </svg>
  );
};

const TriageSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const flowProgress = interpolate(frame, [0, 80], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="500" height="300" viewBox="0 0 500 300">
      {/* Feedback bubbles flowing into columns */}
      {[...Array(3)].map((_, col) => (
        <g key={col}>
          {/* Column container */}
          <rect
            x={120 + col * 120}
            y="80"
            width="80"
            height="140"
            fill="none"
            stroke={Object.values(WARM_COLORS)[col]}
            strokeWidth="2"
            strokeDasharray="8 8"
            opacity="0.6"
          />
          
          {/* Feedback items */}
          {[...Array(3)].map((_, item) => (
            <circle
              key={item}
              cx={160 + col * 120}
              cy={100 + item * 35}
              r="12"
              fill="none"
              stroke={Object.values(WARM_COLORS)[col]}
              strokeWidth="2"
              opacity={interpolate(frame, [20 + item * 10, 60 + item * 10], [0, 0.8], { extrapolateRight: 'clamp' })}
              transform={`scale(${interpolate(frame, [20 + item * 10, 60 + item * 10], [0, 1], { extrapolateRight: 'clamp' })})`}
              style={{ transformOrigin: `${160 + col * 120}px ${100 + item * 35}px` }}
            />
          ))}
        </g>
      ))}
      
      {/* Flow arrows */}
      {[...Array(2)].map((_, i) => (
        <path
          key={i}
          d={`M ${200 + i * 120} 150 L ${240 + i * 120} 150`}
          stroke={WARM_COLORS.olive}
          strokeWidth="2"
          markerEnd="url(#arrowhead)"
          opacity={flowProgress}
        />
      ))}
      
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="7" 
         refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={WARM_COLORS.olive} />
        </marker>
      </defs>
    </svg>
  );
};

const SlackSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const ticketScale = interpolate(frame, [0, 60], [0, 1], { extrapolateRight: 'clamp' });
  const checkmarkOpacity = interpolate(frame, [40, 80], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="500" height="300" viewBox="0 0 500 300">
      {/* Slack interface mockup */}
      <rect
        x="100"
        y="80"
        width="300"
        height="140"
        rx="8"
        fill="none"
        stroke={WARM_COLORS.coral}
        strokeWidth="2"
        opacity="0.8"
      />
      
      {/* Message bubbles */}
      {[...Array(3)].map((_, i) => (
        <g key={i}>
          <rect
            x="120"
            y={100 + i * 35}
            width="200"
            height="25"
            rx="12"
            fill="none"
            stroke={WARM_COLORS.gold}
            strokeWidth="2"
            opacity={interpolate(frame, [i * 15, 40 + i * 15], [0, 0.6], { extrapolateRight: 'clamp' })}
            transform={`scale(${interpolate(frame, [i * 15, 40 + i * 15], [0, 1], { extrapolateRight: 'clamp' })})`}
            style={{ transformOrigin: '220px 112.5px' }}
          />
          
          {/* Checkmarks */}
          {checkmarkOpacity > 0 && (
            <path
              d={`M ${330} ${105 + i * 35} L ${340} ${115 + i * 35} L ${355} ${100 + i * 35}`}
              stroke={WARM_COLORS.olive}
              strokeWidth="3"
              fill="none"
              opacity={checkmarkOpacity}
            />
          )}
        </g>
      ))}
    </svg>
  );
};

const SecuritySVG: React.FC<{ frame: number }> = ({ frame }) => {
  const shieldScale = interpolate(frame, [0, 50], [0, 1], { extrapolateRight: 'clamp' });
  const alertsOpacity = interpolate(frame, [20, 70], [0, 0.8], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="500" height="300" viewBox="0 0 500 300">
      <defs>
        <filter id="securityGlow">
          <feGaussianBlur stdDeviation="3" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {/* Central shield */}
      <g transform={`scale(${shieldScale})`} style={{ transformOrigin: 'center' }}>
        <path
          d="M 250 100 Q 250 90 260 90 L 280 90 Q 290 90 290 100 L 290 130 Q 290 150 270 160 L 250 170 L 230 160 Q 210 150 210 130 L 210 100 Q 210 90 220 90 L 240 90 Q 250 90 250 100 Z"
          fill="none"
          stroke={BRAND.primary}
          strokeWidth="3"
          filter="url(#securityGlow)"
        />
        
        {/* Shield checkmark */}
        <path
          d="M 235 135 L 245 145 L 265 125"
          stroke={BRAND.primary}
          strokeWidth="3"
          fill="none"
        />
      </g>
      
      {/* Alert signals being neutralized */}
      {[...Array(4)].map((_, i) => {
        const angle = (i * 90) * Math.PI / 180;
        const x = 250 + Math.cos(angle) * 100;
        const y = 150 + Math.sin(angle) * 60;
        
        return (
          <g key={i}>
            <circle
              cx={x}
              cy={y}
              r="15"
              fill="none"
              stroke={WARM_COLORS.rust}
              strokeWidth="2"
              opacity={alertsOpacity * (1 - interpolate(frame, [50 + i * 5, 80 + i * 5], [0, 1], { extrapolateRight: 'clamp' }))}
            />
            
            {/* Strike through */}
            <line
              x1={x - 10}
              y1={y - 10}
              x2={x + 10}
              y2={y + 10}
              stroke={WARM_COLORS.olive}
              strokeWidth="3"
              opacity={interpolate(frame, [50 + i * 5, 80 + i * 5], [0, 1], { extrapolateRight: 'clamp' })}
            />
          </g>
        );
      })}
    </svg>
  );
};

const ReportingSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const chartProgress = interpolate(frame, [0, 80], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="500" height="300" viewBox="0 0 500 300">
      {/* Report container */}
      <rect
        x="100"
        y="60"
        width="300"
        height="180"
        rx="8"
        fill="none"
        stroke={WARM_COLORS.gold}
        strokeWidth="2"
        opacity="0.6"
      />
      
      {/* Charts assembling */}
      {[...Array(4)].map((_, i) => {
        const height = 40 + i * 20;
        const barProgress = interpolate(frame, [i * 15, 60 + i * 15], [0, 1], { extrapolateRight: 'clamp' });
        
        return (
          <rect
            key={i}
            x={140 + i * 50}
            y={200 - height * barProgress}
            width="30"
            height={height * barProgress}
            fill="none"
            stroke={Object.values(WARM_COLORS)[i % 5]}
            strokeWidth="2"
            opacity="0.7"
          />
        );
      })}
      
      {/* Title lines */}
      {[...Array(3)].map((_, i) => (
        <line
          key={i}
          x1="120"
          y1={80 + i * 15}
          x2={200 - i * 20}
          y2={80 + i * 15}
          stroke={WARM_COLORS.coral}
          strokeWidth="2"
          opacity={interpolate(frame, [20 + i * 10, 50 + i * 10], [0, 0.5], { extrapolateRight: 'clamp' })}
        />
      ))}
    </svg>
  );
};

const CustomAgentsSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const buildProgress = interpolate(frame, [0, 80], [0, 1], { extrapolateRight: 'clamp' });
  const agentAlive = interpolate(frame, [60, 100], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="500" height="300" viewBox="0 0 500 300">
      {/* Building components */}
      {[[150, 120], [200, 100], [250, 140], [300, 110]].map((pos, i) => (
        <g key={i}>
          <circle
            cx={pos[0]}
            cy={pos[1]}
            r="20"
            fill="none"
            stroke={Object.values(WARM_COLORS)[i]}
            strokeWidth="2"
            opacity={interpolate(frame, [i * 10, 40 + i * 10], [0, 0.7], { extrapolateRight: 'clamp' })}
          />
          
          {/* Connection to center */}
          {buildProgress > 0.5 && (
            <line
              x1={pos[0]}
              y1={pos[1]}
              x2="250"
              y2="180"
              stroke={Object.values(WARM_COLORS)[i]}
              strokeWidth="2"
              opacity="0.4"
              strokeDasharray="4 4"
            />
          )}
        </g>
      ))}
      
      {/* Final agent */}
      <g transform={`scale(${agentAlive})`} style={{ transformOrigin: '250px 180px' }}>
        <circle
          cx="250"
          cy="180"
          r="30"
          fill="none"
          stroke={BRAND.primary}
          strokeWidth="3"
          opacity="0.9"
        />
        <circle
          cx="250"
          cy="180"
          r="15"
          fill={BRAND.primary}
          opacity="0.3"
        />
      </g>
    </svg>
  );
};

const UnifiedWorkspaceSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const mergeProgress = interpolate(frame, [0, 80], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="500" height="300" viewBox="0 0 500 300">
      {/* Multiple tool icons merging */}
      {[[120, 120], [150, 80], [180, 120]].map((startPos, i) => {
        const targetX = 250;
        const targetY = 150;
        const currentX = startPos[0] + (targetX - startPos[0]) * mergeProgress;
        const currentY = startPos[1] + (targetY - startPos[1]) * mergeProgress;
        
        return (
          <g key={i}>
            <circle
              cx={currentX}
              cy={currentY}
              r="25"
              fill="none"
              stroke={Object.values(WARM_COLORS)[i]}
              strokeWidth="2"
              opacity={1 - mergeProgress * 0.5}
            />
            <circle
              cx={currentX}
              cy={currentY}
              r="10"
              fill="none"
              stroke={Object.values(WARM_COLORS)[i]}
              strokeWidth="2"
              opacity={0.6}
            />
          </g>
        );
      })}
      
      {/* Unified interface */}
      <g opacity={mergeProgress}>
        <rect
          x="200"
          y="100"
          width="100"
          height="100"
          rx="8"
          fill="none"
          stroke={BRAND.primary}
          strokeWidth="3"
        />
        <text
          x="250"
          y="155"
          textAnchor="middle"
          fill={BRAND.primary}
          fontSize="14"
          fontFamily={fontFamily}
        >
          Notion
        </text>
      </g>
    </svg>
  );
};

const TrustProofSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const badgeScale = interpolate(frame, [0, 40], [0, 1], { extrapolateRight: 'clamp' });
  const statOpacity = interpolate(frame, [30, 70], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="500" height="300" viewBox="0 0 500 300">
      {/* Forbes badge */}
      <g transform={`scale(${badgeScale})`} style={{ transformOrigin: 'center' }}>
        <circle
          cx="250"
          cy="130"
          r="40"
          fill="none"
          stroke={WARM_COLORS.gold}
          strokeWidth="3"
        />
        <text
          x="250"
          y="135"
          textAnchor="middle"
          fill={WARM_COLORS.gold}
          fontSize="12"
          fontFamily={fontFamily}
          fontWeight="600"
        >
          FORBES
        </text>
      </g>
      
      {/* 98% statistic */}
      <g opacity={statOpacity}>
        <text
          x="250"
          y="200"
          textAnchor="middle"
          fill="white"
          fontSize="36"
          fontFamily={fontFamily}
          fontWeight="700"
        >
          98%
        </text>
      </g>
      
      {/* Company logos flowing */}
      {[...Array(5)].map((_, i) => (
        <circle
          key={i}
          cx={100 + i * 80}
          cy={250}
          r="8"
          fill={WARM_COLORS.coral}
          opacity={interpolate(frame, [50 + i * 5, 80 + i * 5], [0, 0.6], { extrapolateRight: 'clamp' })}
        />
      ))}
    </svg>
  );
};

const BrandOutroSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const logoScale = interpolate(frame, [0, 60], [0, 1], { extrapolateRight: 'clamp' });
  const glowIntensity = 0.5 + Math.sin(frame * 0.05) * 0.2;
  
  return (
    <svg width="400" height="200" viewBox="0 0 400 200">
      <defs>
        <filter id="brandGlow">
          <feGaussianBlur stdDeviation="5" result="blur"/>
          <feMerge>
            <feMergeNode in="blur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <g transform={`scale(${logoScale})`} style={{ transformOrigin: 'center' }}>
        {/* Notion logo representation */}
        <rect
          x="170"
          y="80"
          width="60"
          height="40"
          rx="4"
          fill="none"
          stroke="white"
          strokeWidth="3"
          filter="url(#brandGlow)"
          opacity={glowIntensity}
        />
        
        <path
          d="M 180 90 L 190 110 L 200 90 L 210 110 L 220 90"
          fill="none"
          stroke="white"
          strokeWidth="2"
          opacity={glowIntensity}
        />
      </g>
    </svg>
  );
};

const Scene1Hook: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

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
            color: '#ffffff',
            fontFamily,
            marginBottom: 16
          }}>
            Meet The Night Shift
          </div>
        </div>
        <div style={{ marginTop: 50 }}>
          <NightShiftSVG frame={frame} />
        </div>
      </div>
    </div>
  );
};

const Scene2Problem: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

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
            color: '#ffffff',
            fontFamily,
            marginBottom: 16
          }}>
            Work Never Stops
          </div>
          <div style={{
            fontSize: 36,
            fontWeight: 400,
            color: '#a0a0a0',
            fontFamily
          }}>
            But your team does
          </div>
        </div>
        <div style={{ marginTop: 50 }}>
          <WorkNeverStopsSVG frame={frame} />
        </div>
      </div>
    </div>
  );
};

const Scene3Solution: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <div style={{ opacity }}>
      {/* Hero image with glow effect */}
      <div style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 5
      }}>
        <div style={{
          position: 'relative',
          width: 400,
          height: 300,
          borderRadius: 12,
          overflow: 'hidden'
        }}>
          <div style={{
            position: 'absolute',
            inset: -20,
            background: `radial-gradient(ellipse at center,
              rgba(0, 117, 222, 0.3) 0%,
              rgba(224, 122, 95, 0.2) 40%,
              transparent 70%)`,
            filter: 'blur(20px)',
          }} />
          <Img
            src={staticFile("Notion0q9qu/hero.png")}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              borderRadius: 8,
              position: 'relative',
              zIndex: 1
            }}
          />
        </div>
      </div>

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
            color: '#ffffff',
            fontFamily,
            marginBottom: 16
          }}>
            AI Agents Work
          </div>
          <div style={{
            fontSize: 36,
            fontWeight: 400,
            color: '#a0a0a0',
            fontFamily
          }}>
            While you sleep
          </div>
        </div>
        <div style={{ marginTop: 50 }}>
          <AIAgentsSVG frame={frame} />
        </div>
      </div>
    </div>
  );
};

const Scene4Feature1: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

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
            color: '#ffffff',
            fontFamily,
            marginBottom: 16
          }}>
            Triage Product Feedback
          </div>
          <div style={{
            fontSize: 36,
            fontWeight: 400,
            color: '#a0a0a0',
            fontFamily
          }}>
            Automatically organize and prioritize
          </div>
        </div>
        <div style={{ marginTop: 50 }}>
          <TriageSVG frame={frame} />
        </div>
      </div>
    </div>
  );
};

const Scene5Feature2: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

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
            color: '#ffffff',
            fontFamily,
            marginBottom: 16
          }}>
            Resolve Support Tickets
          </div>
          <div style={{
            fontSize: 36,
            fontWeight: 400,
            color: '#a0a0a0',
            fontFamily
          }}>
            Directly in Slack
          </div>
        </div>
        <div style={{ marginTop: 50 }}>
          <SlackSVG frame={frame} />
        </div>
      </div>
    </div>
  );
};

const Scene6Feature3: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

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
            color: '#ffffff',
            fontFamily,
            marginBottom: 16
          }}>
            Lightning Fast Security
          </div>
          <div style={{
            fontSize: 36,
            fontWeight: 400,
            color: '#a0a0a0',
            fontFamily
          }}>
            Instant alert response
          </div>
        </div>
        <div style={{ marginTop: 50 }}>
          <SecuritySVG frame={frame} />
        </div>
      </div>
    </div>
  );
};

const Scene7Feature4: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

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
            color: '#ffffff',
            fontFamily,
            marginBottom: 16
          }}>
            Automate Weekly Reports
          </div>
          <div style={{
            fontSize: 36,
            fontWeight: 400,
            color: '#a0a0a0',
            fontFamily
          }}>
            Perfect summaries, zero effort
          </div>
        </div>
        <div style={{ marginTop: 50 }}>
          <ReportingSVG frame={frame} />
        </div>
      </div>
    </div>
  );
};

const Scene8CustomAgents: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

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
            color: '#ffffff',
            fontFamily,
            marginBottom: 16
          }}>
            Create Custom Agents
          </div>
          <div style={{
            fontSize: 36,
            fontWeight: 400,
            color: '#a0a0a0',
            fontFamily
          }}>
            For any repetitive task
          </div>
        </div>
        <div style={{ marginTop: 50 }}>
          <CustomAgentsSVG frame={frame} />
        </div>
      </div>
    </div>
  );
};

const Scene9Unified: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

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
            color: '#ffffff',
            fontFamily,
            marginBottom: 16
          }}>
            One Intelligent Workspace
          </div>
          <div style={{
            fontSize: 36,
            fontWeight: 400,
            color: '#a0a0a0',
            fontFamily
          }}>
            Docs, databases, projects unified
          </div>
        </div>
        <div style={{ marginTop: 50 }}>
          <UnifiedWorkspaceSVG frame={frame} />
        </div>
      </div>
    </div>
  );
};

const Scene10Trust: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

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
            color: '#ffffff',
            fontFamily,
            marginBottom: 16
          }}>
            Trusted By Forbes
          </div>
          <div style={{
            fontSize: 36,
            fontWeight: 400,
            color: '#a0a0a0',
            fontFamily
          }}>
            98% of Cloud 100 companies
          </div>
        </div>
        <div style={{ marginTop: 50 }}>
          <TrustProofSVG frame={frame} />
        </div>
      </div>
    </div>
  );
};

const Scene11Brand: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(frame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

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
            color: '#ffffff',
            fontFamily,
            marginBottom: 16
          }}>
            Notion
          </div>
          <div style={{
            fontSize: 36,
            fontWeight: 400,
            color: '#a0a0a0',
            fontFamily
          }}>
            Work never stops. Now neither do you.
          </div>
        </div>
        <div style={{ marginTop: 50 }}>
          <BrandOutroSVG frame={frame} />
        </div>
      </div>
    </div>
  );
};

const NotionVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      <ContinuousBackground />
      
      <Sequence from={0} durationInFrames={136}>
        <Scene1Hook duration={136} />
      </Sequence>
      
      <Sequence from={136} durationInFrames={136}>
        <Scene2Problem duration={136} />
      </Sequence>
      
      <Sequence from={272} durationInFrames={136}>
        <Scene3Solution duration={136} />
      </Sequence>
      
      <Sequence from={408} durationInFrames={136}>
        <Scene4Feature1 duration={136} />
      </Sequence>
      
      <Sequence from={544} durationInFrames={136}>
        <Scene5Feature2 duration={136} />
      </Sequence>
      
      <Sequence from={680} durationInFrames={136}>
        <Scene6Feature3 duration={136} />
      </Sequence>
      
      <Sequence from={816} durationInFrames={136}>
        <Scene7Feature4 duration={136} />
      </Sequence>
      
      <Sequence from={952} durationInFrames={136}>
        <Scene8CustomAgents duration={136} />
      </Sequence>
      
      <Sequence from={1088} durationInFrames={136}>
        <Scene9Unified duration={136} />
      </Sequence>
      
      <Sequence from={1224} durationInFrames={138}>
        <Scene10Trust duration={138} />
      </Sequence>
      
      <Sequence from={1362} durationInFrames={138}>
        <Scene11Brand duration={138} />
      </Sequence>
    </AbsoluteFill>
  );
};

export default NotionVideo;