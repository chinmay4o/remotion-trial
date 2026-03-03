import React from 'react';
import { 
  AbsoluteFill, 
  useCurrentFrame, 
  interpolate, 
  Img, 
  staticFile 
} from 'remotion';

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
          rgba(57, 190, 50, 0.15) 0%,
          rgba(57, 190, 50, 0.05) 30%,
          transparent 60%)`,
        filter: 'blur(40px)',
      }} />
      
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        background: `radial-gradient(ellipse at ${70 - gradientX * 0.5}% ${80 - gradientY * 0.5}%,
          rgba(57, 190, 50, 0.2) 0%,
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

const ScatteredToolsSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const animationStart = 40;
  const progress = interpolate(frame, [animationStart, animationStart + 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <svg width="600" height="300" viewBox="0 0 600 300">
      {[0, 1, 2].map(i => {
        const angle = (i * 120) * Math.PI / 180;
        const distance = progress * 120;
        const x = 300 + Math.cos(angle) * distance;
        const y = 150 + Math.sin(angle) * distance;
        const rotation = progress * (i % 2 === 0 ? 45 : -45);
        const opacity = 0.5 + (1 - progress) * 0.3;

        return (
          <g key={i} transform={`translate(${x}, ${y}) rotate(${rotation})`}>
            <rect
              x="-40" y="-40"
              width="80" height="80"
              rx="12"
              fill="none"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="3"
              opacity={opacity}
            />
            <rect
              x="-25" y="-10"
              width="50" height="20"
              rx="4"
              fill="rgba(255,255,255,0.2)"
            />
            <circle
              cx="0" cy="15"
              r="8"
              fill="none"
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="2"
            />
          </g>
        );
      })}
      
      <text
        x="300" y="160"
        textAnchor="middle"
        fill="rgba(255,255,255,0.3)"
        fontSize="24"
        fontWeight="400"
        opacity={progress}
      >
        Scattered & Disconnected
      </text>
    </svg>
  );
};

const DisappearingInfoSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const progress = interpolate(frame, [30, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <svg width="500" height="300" viewBox="0 0 500 300">
      {[0, 1, 2, 3, 4, 5, 6].map(i => {
        const startY = 50 + i * 30;
        const particleOpacity = interpolate(progress, [0, 1], [0.8, 0]);
        const particleY = interpolate(progress, [0, 1], [startY, startY - 100]);
        const particleScale = interpolate(progress, [0, 1], [1, 0.2]);
        
        return (
          <g key={i}>
            <rect
              x="100"
              y={startY}
              width={200 - i * 15}
              height="20"
              rx="4"
              fill="rgba(255,255,255,0.4)"
              opacity={particleOpacity}
              transform={`scale(${particleScale})`}
              style={{ transformOrigin: '200px 60px' }}
            />
            
            {[0, 1, 2, 3].map(j => (
              <circle
                key={j}
                cx={120 + j * 40 + Math.random() * 20}
                cy={particleY + Math.random() * 20}
                r={2 + Math.random() * 3}
                fill="rgba(255,255,255,0.6)"
                opacity={particleOpacity * 0.5}
              />
            ))}
          </g>
        );
      })}
      
      <text
        x="250" y="250"
        textAnchor="middle"
        fill="rgba(239, 68, 68, 0.7)"
        fontSize="20"
        fontWeight="600"
        opacity={interpolate(progress, [0.5, 1], [0, 1], { extrapolateLeft: 'clamp' })}
      >
        Knowledge Lost Forever
      </text>
    </svg>
  );
};

const SparkSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const progress = interpolate(frame, [40, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  const sparkScale = interpolate(progress, [0, 0.5, 1], [0, 1.5, 1]);
  const raysOpacity = interpolate(progress, [0, 1], [0, 0.8]);
  
  return (
    <svg width="400" height="300" viewBox="0 0 400 300">
      <g transform={`translate(200, 150) scale(${sparkScale})`}>
        <circle
          r="30"
          fill="rgba(57, 190, 50, 0.8)"
          filter="blur(2px)"
        />
        <circle
          r="20"
          fill="rgba(57, 190, 50, 1)"
        />
        
        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => {
          const angle = (i * 45) * Math.PI / 180;
          const rayLength = 50 + Math.sin(frame * 0.1 + i) * 10;
          return (
            <line
              key={i}
              x1="0"
              y1="0"
              x2={Math.cos(angle) * rayLength}
              y2={Math.sin(angle) * rayLength}
              stroke="rgba(57, 190, 50, 0.8)"
              strokeWidth="3"
              strokeLinecap="round"
              opacity={raysOpacity}
            />
          );
        })}
      </g>
      
      {[0, 1, 2, 3, 4].map(i => {
        const sparkleScale = interpolate(
          progress,
          [0.3 + i * 0.1, 0.5 + i * 0.1],
          [0, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );
        
        const positions = [
          { x: 120, y: 80 },
          { x: 320, y: 70 },
          { x: 100, y: 200 },
          { x: 300, y: 220 },
          { x: 200, y: 60 },
        ];
        
        return (
          <g key={i} transform={`translate(${positions[i].x}, ${positions[i].y}) scale(${sparkleScale})`}>
            <path
              d="M 0,-8 L 2,0 L 8,0 L 2,2 L 0,8 L -2,2 L -8,0 L -2,0 Z"
              fill="rgba(255,255,255,0.8)"
            />
          </g>
        );
      })}
    </svg>
  );
};

const TextToVideoSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const progress = interpolate(frame, [30, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  const processingRotation = frame * 3;
  
  return (
    <svg width="600" height="200" viewBox="0 0 600 200">
      <rect
        x="50" y="70"
        width="150" height="60"
        rx="8"
        fill="none"
        stroke="rgba(57, 190, 50, 0.6)"
        strokeWidth="2"
      />
      
      <text x="125" y="90" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="14">
        Text Prompt
      </text>
      <text x="125" y="110" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="12">
        "Screen recording of..."
      </text>
      
      {[0, 1, 2, 3].map(i => {
        const dotOpacity = Math.sin(frame * 0.3 + i * Math.PI / 2) * 0.5 + 0.5;
        return (
          <circle
            key={i}
            cx={240 + i * 15}
            cy="100"
            r="4"
            fill="rgba(57, 190, 50, 0.8)"
            opacity={dotOpacity}
          />
        );
      })}
      
      <g transform={`translate(300, 100)`} opacity={interpolate(progress, [0.3, 0.8], [0, 1])}>
        <circle
          r="25"
          fill="none"
          stroke="rgba(57, 190, 50, 0.4)"
          strokeWidth="2"
          transform={`rotate(${processingRotation})`}
        />
        <circle
          r="15"
          fill="none"
          stroke="rgba(57, 190, 50, 0.8)"
          strokeWidth="3"
          strokeDasharray="30 15"
          transform={`rotate(${-processingRotation * 1.5})`}
        />
      </g>
      
      <rect
        x="400" y="70"
        width="150" height="60"
        rx="8"
        fill="rgba(57, 190, 50, 0.1)"
        stroke="rgba(57, 190, 50, 0.8)"
        strokeWidth="2"
        opacity={interpolate(progress, [0.6, 1], [0, 1])}
      />
      
      <rect
        x="420" y="85"
        width="110" height="8"
        rx="2"
        fill="rgba(57, 190, 50, 0.6)"
        opacity={interpolate(progress, [0.7, 1], [0, 1])}
      />
      
      <text
        x="475" y="115"
        textAnchor="middle"
        fill="rgba(255,255,255,0.8)"
        fontSize="12"
        opacity={interpolate(progress, [0.8, 1], [0, 1])}
      >
        Generated Video
      </text>
    </svg>
  );
};

const AudioWavesSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const progress = interpolate(frame, [30, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  return (
    <svg width="800" height="200" viewBox="0 0 800 200">
      {[0, 1, 2, 3].map(waveGroup => {
        const baseX = 100 + waveGroup * 150;
        const waveOpacity = interpolate(
          progress,
          [waveGroup * 0.2, waveGroup * 0.2 + 0.3],
          [0, 1],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
        );

        return (
          <g key={waveGroup} opacity={waveOpacity}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(bar => {
              const height = 20 + Math.sin(frame * 0.2 + bar + waveGroup * 10) * 40;
              return (
                <rect
                  key={bar}
                  x={baseX + bar * 8}
                  y={100 - height / 2}
                  width="6"
                  height={height}
                  rx="3"
                  fill={`rgba(57, 190, 50, ${0.3 + Math.sin(frame * 0.15 + bar) * 0.3})`}
                />
              );
            })}
          </g>
        );
      })}

      <circle
        cx="400"
        cy="100"
        r="25"
        fill="rgba(57, 190, 50, 0.2)"
        stroke="rgba(57, 190, 50, 0.8)"
        strokeWidth="3"
        opacity={interpolate(progress, [0.5, 1], [0, 1])}
      />
      
      <circle
        cx="400"
        cy="100"
        r={15 + Math.sin(frame * 0.3) * 5}
        fill="rgba(57, 190, 50, 0.8)"
        opacity={interpolate(progress, [0.7, 1], [0, 1])}
      />
    </svg>
  );
};

const PhysicsSimulationSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const progress = interpolate(frame, [30, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });

  const ball1Y = 200 + Math.sin(frame * 0.15) * 60;
  const ball2Y = 180 + Math.sin(frame * 0.12 + Math.PI) * 40;
  const ball3Y = 220 + Math.sin(frame * 0.18 + Math.PI / 2) * 50;

  return (
    <svg width="600" height="300" viewBox="0 0 600 300">
      <line x1="100" y1="260" x2="500" y2="260" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
      
      <circle
        cx="180"
        cy={ball1Y}
        r="25"
        fill="rgba(239, 68, 68, 0.8)"
        opacity={progress}
      />
      
      <text
        x="120" y="140"
        fill="rgba(239, 68, 68, 0.8)"
        fontSize="16"
        fontWeight="500"
        opacity={progress}
      >
        F = ma
      </text>
      
      <circle
        cx="300"
        cy={ball2Y}
        r="30"
        fill="rgba(251, 191, 36, 0.8)"
        opacity={progress}
      />
      
      <text
        x="240" y="120"
        fill="rgba(251, 191, 36, 0.8)"
        fontSize="16"
        fontWeight="500"
        opacity={progress}
      >
        E = ½mv²
      </text>
      
      <circle
        cx="420"
        cy={ball3Y}
        r="20"
        fill="rgba(34, 197, 94, 0.8)"
        opacity={progress}
      />
      
      <text
        x="380" y="140"
        fill="rgba(34, 197, 94, 0.8)"
        fontSize="16"
        fontWeight="500"
        opacity={progress}
      >
        v = gt
      </text>
      
      {[ball1Y, ball2Y, ball3Y].map((y, i) => (
        <ellipse
          key={i}
          cx={[180, 300, 420][i]}
          cy="265"
          rx={[25, 30, 20][i] * 0.8}
          ry="5"
          fill="rgba(0,0,0,0.3)"
          opacity={progress * 0.5}
        />
      ))}
    </svg>
  );
};

const Scene1Hook: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame() - startFrame;
  
  const blur = interpolate(frame, [0, 30], [20, 0], { extrapolateRight: 'clamp' });
  const headlineOpacity = interpolate(frame, [15, 40], [0, 1], { extrapolateRight: 'clamp' });
  const headlineY = interpolate(frame, [15, 40], [30, 0], { extrapolateRight: 'clamp' });
  const subtitleOpacity = interpolate(frame, [35, 55], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });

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
          textTransform: 'capitalize',
        }}>
          Wasting Hours on Scattered Tools?
        </h1>
        
        <div style={{ marginTop: 60 }}>
          <ScatteredToolsSVG frame={frame} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2Problem: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame() - startFrame;
  
  const entryOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(entryOpacity, exitOpacity);
  
  const headlineOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const subtitleOpacity = interpolate(frame, [30, 50], [0, 1], { extrapolateRight: 'clamp' });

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
          opacity: headlineOpacity,
          fontFamily: 'DM Sans',
          textTransform: 'capitalize',
        }}>
          Knowledge Gets Lost Forever
        </h1>
        
        <p style={{
          fontSize: 28,
          color: 'rgba(255,255,255,0.6)',
          marginTop: 16,
          opacity: subtitleOpacity,
          fontFamily: 'DM Sans',
        }}>
          In endless calls and screen shares
        </p>
        
        <div style={{ marginTop: 50 }}>
          <DisappearingInfoSVG frame={frame} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3Solution: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame() - startFrame;
  
  const entryOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const headlineOpacity = interpolate(frame, [5, 30], [0, 1], { extrapolateRight: 'clamp' });
  const headlineY = interpolate(frame, [5, 30], [40, 0], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });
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
          fontSize: 56,
          fontWeight: 700,
          color: '#ffffff',
          textAlign: 'center',
          opacity: headlineOpacity,
          transform: `translateY(${headlineY}px)`,
          fontFamily: 'DM Sans',
          textTransform: 'capitalize',
        }}>
          Meet The AI Solution
        </h1>
        
        <div style={{ marginTop: 60 }}>
          <SparkSVG frame={frame} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene4Product: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame() - startFrame;
  
  const headlineOpacity = interpolate(frame, [5, 30], [0, 1], { extrapolateRight: 'clamp' });
  const headlineY = interpolate(frame, [5, 30], [40, 0], { extrapolateRight: 'clamp' });
  const subtitleOpacity = interpolate(frame, [20, 45], [0, 1], { extrapolateRight: 'clamp' });
  
  const imageOpacity = interpolate(frame, [25, 50], [0, 1], { extrapolateRight: 'clamp' });
  const imageBlur = interpolate(frame, [25, 50], [15, 0], { extrapolateRight: 'clamp' });
  const imageRotateY = interpolate(frame, [25, 60], [-15, 0], { extrapolateRight: 'clamp' });
  const imageRotateX = interpolate(frame, [25, 60], [8, 0], { extrapolateRight: 'clamp' });
  const imageScale = interpolate(frame, [25, duration], [0.95, 1.05], { extrapolateRight: 'clamp' });
  
  const glowIntensity = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });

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
          fontSize: 72,
          fontWeight: 800,
          color: '#ffffff',
          textAlign: 'center',
          opacity: headlineOpacity,
          transform: `translateY(${headlineY}px)`,
          fontFamily: 'DM Sans',
          textTransform: 'capitalize',
        }}>
          Komodo
        </h1>
        
        <p style={{
          fontSize: 32,
          fontWeight: 400,
          color: 'rgba(255,255,255,0.6)',
          marginTop: 8,
          opacity: subtitleOpacity,
          fontFamily: 'DM Sans',
        }}>
          The AI Screen Recorder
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
          marginTop: 40,
        }}>
          <div style={{
            position: 'absolute',
            inset: -40,
            background: `radial-gradient(ellipse at center,
              rgba(57, 190, 50, ${0.4 * glowIntensity}) 0%,
              rgba(57, 190, 50, ${0.1 * glowIntensity}) 40%,
              transparent 70%)`,
            filter: 'blur(30px)',
            zIndex: -1,
          }} />
          
          <Img
            src={staticFile('Komodo1ii1r/hero.png')}
            style={{
              width: 900,
              height: 'auto',
              borderRadius: 12,
              boxShadow: `
                0 25px 50px rgba(0,0,0,0.5),
                0 0 100px rgba(57, 190, 50, ${0.3 * glowIntensity})
              `,
            }}
          />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene5Feature1: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame() - startFrame;
  
  const entryOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const headlineOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const subtitleOpacity = interpolate(frame, [25, 50], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(entryOpacity, exitOpacity);

  const RecordingSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const progress = interpolate(frame, [30, 90], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp'
    });

    const pulseScale = 1 + Math.sin(frame * 0.2) * 0.1;
    const ringScale = interpolate(progress, [0, 1], [1, 2.5]);
    const ringOpacity = interpolate(progress, [0, 1], [0.8, 0]);

    return (
      <svg width="400" height="300" viewBox="0 0 400 300">
        <g transform="translate(200, 150)">
          <circle
            r={60 * ringScale}
            fill="none"
            stroke="rgba(57, 190, 50, 0.3)"
            strokeWidth="2"
            opacity={ringOpacity}
          />
          
          <circle
            r={40}
            fill="none"
            stroke="rgba(57, 190, 50, 0.6)"
            strokeWidth="3"
            strokeDasharray="8 4"
          />
          
          <circle
            r={20 * pulseScale}
            fill="rgba(239, 68, 68, 0.8)"
          />
          
          <circle
            r={12}
            fill="rgba(255, 255, 255, 0.9)"
          />
        </g>
        
        <path
          d="M 120 200 L 280 200"
          stroke="rgba(57, 190, 50, 0.6)"
          strokeWidth="2"
          strokeDasharray="120"
          strokeDashoffset={interpolate(progress, [0, 1], [120, 0])}
        />
        
        <text
          x="200"
          y="250"
          textAnchor="middle"
          fill="rgba(57, 190, 50, 0.8)"
          fontSize="18"
          fontWeight="600"
          opacity={interpolate(progress, [0.5, 1], [0, 1])}
        >
          ∞ Unlimited Recording
        </text>
      </svg>
    );
  };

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
          opacity: headlineOpacity,
          fontFamily: 'DM Sans',
          textTransform: 'capitalize',
        }}>
          Record Without Limits
        </h1>
        
        <p style={{
          fontSize: 28,
          color: 'rgba(255,255,255,0.6)',
          marginTop: 16,
          opacity: subtitleOpacity,
          fontFamily: 'DM Sans',
        }}>
          No watermarks, no time limits
        </p>
        
        <div style={{ marginTop: 40 }}>
          <RecordingSVG frame={frame} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene6Feature2: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame() - startFrame;
  
  const entryOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const headlineOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const subtitleOpacity = interpolate(frame, [25, 50], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(entryOpacity, exitOpacity);

  const TranscriptionSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const progress = interpolate(frame, [30, 90], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp'
    });

    return (
      <svg width="600" height="300" viewBox="0 0 600 300">
        <g transform="translate(100, 80)">
          {[0, 1, 2, 3, 4, 5].map(i => {
            const barHeight = 20 + Math.sin(frame * 0.3 + i * 0.8) * 15;
            return (
              <rect
                key={i}
                x={i * 15}
                y={50 - barHeight / 2}
                width="10"
                height={barHeight}
                rx="5"
                fill="rgba(57, 190, 50, 0.8)"
                opacity={interpolate(progress, [0, 0.3], [0, 1])}
              />
            );
          })}
        </g>
        
        {[0, 1, 2, 3].map(line => {
          const lineOpacity = interpolate(
            progress,
            [0.4 + line * 0.1, 0.6 + line * 0.1],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );
          
          return (
            <g key={line} opacity={lineOpacity}>
              <rect
                x="250"
                y={80 + line * 25}
                width={150 - line * 20}
                height="3"
                rx="2"
                fill="rgba(255,255,255,0.6)"
              />
            </g>
          );
        })}
        
        <circle
          cx="480"
          cy="120"
          r="30"
          fill="none"
          stroke="rgba(57, 190, 50, 0.6)"
          strokeWidth="3"
          opacity={interpolate(progress, [0.6, 1], [0, 1])}
        />
        
        <path
          d="M 465 110 L 475 120 L 495 100"
          stroke="rgba(57, 190, 50, 1)"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
          strokeDasharray="30"
          strokeDashoffset={interpolate(progress, [0.8, 1], [30, 0], { extrapolateLeft: 'clamp' })}
        />
        
        <text
          x="300"
          y="220"
          textAnchor="middle"
          fill="rgba(57, 190, 50, 0.8)"
          fontSize="16"
          fontWeight="600"
          opacity={interpolate(progress, [0.7, 1], [0, 1])}
        >
          Fully Searchable Transcripts
        </text>
      </svg>
    );
  };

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
          opacity: headlineOpacity,
          fontFamily: 'DM Sans',
          textTransform: 'capitalize',
        }}>
          Find Anything Instantly
        </h1>
        
        <p style={{
          fontSize: 28,
          color: 'rgba(255,255,255,0.6)',
          marginTop: 16,
          opacity: subtitleOpacity,
          fontFamily: 'DM Sans',
        }}>
          AI transcribes and makes everything searchable
        </p>
        
        <div style={{ marginTop: 40 }}>
          <TranscriptionSVG frame={frame} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene7Feature3: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame() - startFrame;
  
  const entryOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const headlineOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const subtitleOpacity = interpolate(frame, [25, 50], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(entryOpacity, exitOpacity);

  const SOPGenerationSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const progress = interpolate(frame, [30, 90], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp'
    });

    return (
      <svg width="600" height="300" viewBox="0 0 600 300">
        <rect
          x="50"
          y="50"
          width="120"
          height="80"
          rx="8"
          fill="rgba(57, 190, 50, 0.2)"
          stroke="rgba(57, 190, 50, 0.6)"
          strokeWidth="2"
        />
        
        <rect
          x="70"
          y="70"
          width="80"
          height="6"
          rx="2"
          fill="rgba(57, 190, 50, 0.8)"
        />
        <rect
          x="70"
          y="85"
          width="60"
          height="4"
          rx="2"
          fill="rgba(57, 190, 50, 0.5)"
        />
        <rect
          x="70"
          y="95"
          width="70"
          height="4"
          rx="2"
          fill="rgba(57, 190, 50, 0.5)"
        />
        
        <text x="110" y="155" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="12">
          Screen Recording
        </text>
        
        {[0, 1, 2].map(i => {
          const nodeX = 220 + i * 40;
          const nodeOpacity = interpolate(
            progress,
            [0.2 + i * 0.15, 0.4 + i * 0.15],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );
          
          return (
            <g key={i} opacity={nodeOpacity}>
              <circle
                cx={nodeX}
                cy="90"
                r="8"
                fill="rgba(251, 191, 36, 0.8)"
              />
              {i < 2 && (
                <line
                  x1={nodeX + 8}
                  y1="90"
                  x2={nodeX + 32}
                  y2="90"
                  stroke="rgba(251, 191, 36, 0.6)"
                  strokeWidth="2"
                />
              )}
            </g>
          );
        })}
        
        <text x="240" y="155" textAnchor="middle" fill="rgba(251, 191, 36, 0.8)" fontSize="12">
          AI Processing
        </text>
        
        <g opacity={interpolate(progress, [0.6, 1], [0, 1])}>
          <rect
            x="420"
            y="50"
            width="130"
            height="150"
            rx="8"
            fill="rgba(255,255,255,0.1)"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="2"
          />
          
          {[0, 1, 2, 3, 4, 5].map(step => (
            <g key={step}>
              <circle
                cx="440"
                cy={70 + step * 20}
                r="4"
                fill="rgba(57, 190, 50, 0.8)"
              />
              <rect
                x="455"
                y={67 + step * 20}
                width={70 - step * 5}
                height="3"
                rx="2"
                fill="rgba(255,255,255,0.6)"
              />
            </g>
          ))}
          
          <text x="485" y="220" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="12">
            Generated SOP
          </text>
        </g>
        
        <path
          d="M 170 90 Q 300 70 420 90"
          stroke="rgba(57, 190, 50, 0.6)"
          strokeWidth="2"
          fill="none"
          strokeDasharray="100"
          strokeDashoffset={interpolate(progress, [0, 0.8], [100, 0])}
          markerEnd="url(#arrowSOP)"
        />
        
        <defs>
          <marker id="arrowSOP" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
            <path d="M0,0 L0,6 L9,3 z" fill="rgba(57, 190, 50, 0.6)" />
          </marker>
        </defs>
      </svg>
    );
  };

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
          opacity: headlineOpacity,
          fontFamily: 'DM Sans',
          textTransform: 'capitalize',
        }}>
          Get Documentation Instantly
        </h1>
        
        <p style={{
          fontSize: 28,
          color: 'rgba(255,255,255,0.6)',
          marginTop: 16,
          opacity: subtitleOpacity,
          fontFamily: 'DM Sans',
        }}>
          From recordings to perfect SOPs automatically
        </p>
        
        <div style={{ marginTop: 40 }}>
          <SOPGenerationSVG frame={frame} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene8Proof: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame() - startFrame;
  
  const entryOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const headlineOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const subtitleOpacity = interpolate(frame, [25, 50], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(entryOpacity, exitOpacity);

  const targetHours = 2;
  const countProgress = interpolate(frame, [30, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });
  const currentHours = Math.floor(targetHours * countProgress * 10) / 10;

  const ClockSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const progress = interpolate(frame, [40, 100], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp'
    });

    const savedAngle = progress * 270; // 3/4 circle

    return (
      <svg width="300" height="300" viewBox="0 0 300 300">
        <circle
          cx="150"
          cy="150"
          r="100"
          fill="none"
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="4"
        />
        
        <path
          d={`M 150 50 A 100 100 0 ${savedAngle > 180 ? 1 : 0} 1 ${150 + 100 * Math.cos((savedAngle - 90) * Math.PI / 180)} ${150 + 100 * Math.sin((savedAngle - 90) * Math.PI / 180)}`}
          fill="none"
          stroke="rgba(34, 197, 94, 0.8)"
          strokeWidth="8"
          strokeLinecap="round"
        />
        
        <circle
          cx="150"
          cy="150"
          r="80"
          fill="rgba(34, 197, 94, 0.1)"
          opacity={progress}
        />
        
        <text
          x="150"
          y="140"
          textAnchor="middle"
          fill="#ffffff"
          fontSize="36"
          fontWeight="800"
        >
          {currentHours.toFixed(1)}
        </text>
        
        <text
          x="150"
          y="170"
          textAnchor="middle"
          fill="rgba(255,255,255,0.6)"
          fontSize="18"
          fontWeight="500"
        >
          Hours Saved
        </text>
        
        <text
          x="150"
          y="250"
          textAnchor="middle"
          fill="rgba(34, 197, 94, 0.8)"
          fontSize="16"
          fontWeight="600"
          opacity={interpolate(progress, [0.7, 1], [0, 1])}
        >
          Per Team Member Weekly
        </text>
      </svg>
    );
  };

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
          opacity: headlineOpacity,
          fontFamily: 'DM Sans',
          textTransform: 'capitalize',
        }}>
          Save 2+ Hours Weekly
        </h1>
        
        <p style={{
          fontSize: 28,
          color: 'rgba(255,255,255,0.6)',
          marginTop: 16,
          opacity: subtitleOpacity,
          fontFamily: 'DM Sans',
        }}>
          Per team member
        </p>
        
        <div style={{ marginTop: 40 }}>
          <ClockSVG frame={frame} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene9Audience: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame() - startFrame;
  
  const entryOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const headlineOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const subtitleOpacity = interpolate(frame, [25, 50], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(entryOpacity, exitOpacity);

  const TeamsSVG: React.FC<{ frame: number }> = ({ frame }) => {
    const progress = interpolate(frame, [30, 90], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp'
    });

    const teams = [
      { x: 150, y: 100, label: 'Sales' },
      { x: 300, y: 80, label: 'Support' },
      { x: 450, y: 100, label: 'Product' },
    ];

    return (
      <svg width="600" height="250" viewBox="0 0 600 250">
        {teams.map((team, i) => {
          const teamOpacity = interpolate(
            progress,
            [i * 0.2, i * 0.2 + 0.3],
            [0, 1],
            { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
          );
          
          return (
            <g key={i} opacity={teamOpacity}>
              <circle
                cx={team.x}
                cy={team.y}
                r="40"
                fill="rgba(57, 190, 50, 0.2)"
                stroke="rgba(57, 190, 50, 0.6)"
                strokeWidth="3"
              />
              
              <rect
                x={team.x - 15}
                y={team.y - 15}
                width="30"
                height="30"
                rx="4"
                fill="rgba(255, 255, 255, 0.8)"
              />
              
              <text
                x={team.x}
                y={team.y + 65}
                textAnchor="middle"
                fill="rgba(255,255,255,0.8)"
                fontSize="16"
                fontWeight="600"
              >
                {team.label}
              </text>
              
              {i < teams.length - 1 && (
                <line
                  x1={team.x + 40}
                  y1={team.y}
                  x2={teams[i + 1].x - 40}
                  y2={teams[i + 1].y}
                  stroke="rgba(57, 190, 50, 0.4)"
                  strokeWidth="2"
                  strokeDasharray="8 4"
                />
              )}
            </g>
          );
        })}
        
        <text
          x="300"
          y="200"
          textAnchor="middle"
          fill="rgba(57, 190, 50, 0.8)"
          fontSize="18"
          fontWeight="600"
          opacity={interpolate(progress, [0.7, 1], [0, 1])}
        >
          All Connected Through Komodo
        </text>
      </svg>
    );
  };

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
          fontSize: 56,
          fontWeight: 700,
          color: '#ffffff',
          textAlign: 'center',
          opacity: headlineOpacity,
          fontFamily: 'DM Sans',
          textTransform: 'capitalize',
        }}>
          Perfect For Sales Teams
        </h1>
        
        <p style={{
          fontSize: 28,
          color: 'rgba(255,255,255,0.6)',
          marginTop: 16,
          opacity: subtitleOpacity,
          fontFamily: 'DM Sans',
        }}>
          Customer success • Product demos • Training
        </p>
        
        <div style={{ marginTop: 40 }}>
          <TeamsSVG frame={frame} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene10CTA: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame() - startFrame;
  
  const entryOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const headlineOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const exitOpacity = interpolate(frame, [duration - 26, duration], [1, 0.7], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(entryOpacity, exitOpacity);

  const pulse = Math.sin(frame * 0.15) * 0.5 + 0.5;
  const buttonGlow = 20 + pulse * 20;
  const buttonScale = 1 + pulse * 0.02;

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
          opacity: headlineOpacity,
          fontFamily: 'DM Sans',
          textTransform: 'capitalize',
        }}>
          Start Recording Smarter
        </h1>
        
        <div style={{
          marginTop: 60,
          padding: '20px 60px',
          background: 'linear-gradient(135deg, rgba(57, 190, 50, 0.8) 0%, rgba(57, 190, 50, 1) 100%)',
          borderRadius: 12,
          boxShadow: `0 0 ${buttonGlow}px rgba(57, 190, 50, 0.5)`,
          transform: `scale(${buttonScale})`,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          opacity: interpolate(frame, [40, 65], [0, 1], { extrapolateRight: 'clamp' }),
        }}>
          <span style={{
            fontSize: 24,
            fontWeight: 700,
            color: '#ffffff',
            fontFamily: 'DM Sans',
          }}>
            Try Free Today
          </span>
          
          <svg width="24" height="24" viewBox="0 0 24 24">
            <path
              d="M5 12h14M12 5l7 7-7 7"
              stroke="#ffffff"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene11Outro: React.FC<{ startFrame: number; duration: number }> = ({ startFrame, duration }) => {
  const frame = useCurrentFrame() - startFrame;
  
  const drawProgress = interpolate(frame, [20, 80], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp'
  });
  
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
          background: 'radial-gradient(circle, rgba(57, 190, 50, 0.4) 0%, transparent 70%)',
          transform: `scale(${glowScale})`,
          opacity: glowOpacity,
        }} />
        
        <svg width="400" height="100" viewBox="0 0 400 100">
          <text
            x="200"
            y="65"
            textAnchor="middle"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2"
            fontSize="48"
            fontWeight="800"
            fontFamily="DM Sans"
            strokeDasharray="800"
            strokeDashoffset={800 - drawProgress * 800}
          >
            kommodo.ai
          </text>
          
          <text
            x="200"
            y="65"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="48"
            fontWeight="800"
            fontFamily="DM Sans"
            opacity={interpolate(drawProgress, [0.8, 1], [0, 1], { extrapolateLeft: 'clamp' })}
          >
            kommodo.ai
          </text>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

export default function KomodoVideo() {
  const frame = useCurrentFrame();
  
  // Scene timing (each scene is ~136 frames)
  const sceneFrames = [
    { start: 0, duration: 136 },     // Hook
    { start: 136, duration: 136 },   // Problem  
    { start: 272, duration: 136 },   // Solution
    { start: 408, duration: 136 },   // Product
    { start: 544, duration: 136 },   // Feature 1
    { start: 680, duration: 136 },   // Feature 2
    { start: 816, duration: 136 },   // Feature 3
    { start: 952, duration: 136 },   // Proof
    { start: 1088, duration: 136 },  // Audience
    { start: 1224, duration: 136 },  // CTA
    { start: 1360, duration: 140 },  // Outro
  ];

  return (
    <AbsoluteFill style={{ fontFamily: 'DM Sans' }}>
      {frame >= sceneFrames[0].start && frame < sceneFrames[0].start + sceneFrames[0].duration && (
        <Scene1Hook startFrame={sceneFrames[0].start} duration={sceneFrames[0].duration} />
      )}
      
      {frame >= sceneFrames[1].start && frame < sceneFrames[1].start + sceneFrames[1].duration && (
        <Scene2Problem startFrame={sceneFrames[1].start} duration={sceneFrames[1].duration} />
      )}
      
      {frame >= sceneFrames[2].start && frame < sceneFrames[2].start + sceneFrames[2].duration && (
        <Scene3Solution startFrame={sceneFrames[2].start} duration={sceneFrames[2].duration} />
      )}
      
      {frame >= sceneFrames[3].start && frame < sceneFrames[3].start + sceneFrames[3].duration && (
        <Scene4Product startFrame={sceneFrames[3].start} duration={sceneFrames[3].duration} />
      )}
      
      {frame >= sceneFrames[4].start && frame < sceneFrames[4].start + sceneFrames[4].duration && (
        <Scene5Feature1 startFrame={sceneFrames[4].start} duration={sceneFrames[4].duration} />
      )}
      
      {frame >= sceneFrames[5].start && frame < sceneFrames[5].start + sceneFrames[5].duration && (
        <Scene6Feature2 startFrame={sceneFrames[5].start} duration={sceneFrames[5].duration} />
      )}
      
      {frame >= sceneFrames[6].start && frame < sceneFrames[6].start + sceneFrames[6].duration && (
        <Scene7Feature3 startFrame={sceneFrames[6].start} duration={sceneFrames[6].duration} />
      )}
      
      {frame >= sceneFrames[7].start && frame < sceneFrames[7].start + sceneFrames[7].duration && (
        <Scene8Proof startFrame={sceneFrames[7].start} duration={sceneFrames[7].duration} />
      )}
      
      {frame >= sceneFrames[8].start && frame < sceneFrames[8].start + sceneFrames[8].duration && (
        <Scene9Audience startFrame={sceneFrames[8].start} duration={sceneFrames[8].duration} />
      )}
      
      {frame >= sceneFrames[9].start && frame < sceneFrames[9].start + sceneFrames[9].duration && (
        <Scene10CTA startFrame={sceneFrames[9].start} duration={sceneFrames[9].duration} />
      )}
      
      {frame >= sceneFrames[10].start && frame < sceneFrames[10].start + sceneFrames[10].duration && (
        <Scene11Outro startFrame={sceneFrames[10].start} duration={sceneFrames[10].duration} />
      )}
    </AbsoluteFill>
  );
}