import { AbsoluteFill, useCurrentFrame, interpolate, staticFile, Img } from 'remotion';
import { loadFont } from '@remotion/google-fonts/DMSans';

const { fontFamily } = loadFont();

export const DURATION = 1500; // 50 seconds at 30fps

const BRAND = {
  primary: '#4F46E5',
  secondary: '#06B6D4',
  dark: '#0a0a0f',
  primaryRGB: '79, 70, 229',
  secondaryRGB: '6, 182, 212'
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
      
      {[...Array(8)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: 4,
          height: 4,
          borderRadius: '50%',
          background: BRAND.primary,
          opacity: 0.15,
          left: `${10 + i * 12}%`,
          top: `${20 + Math.sin(frame / 50 + i) * 10}%`,
          filter: 'blur(1px)'
        }} />
      ))}
      
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `
          radial-gradient(circle at ${30 + Math.sin(frame/100) * 5}% 20%,
            rgba(${BRAND.primaryRGB}, 0.1) 0%, transparent 40%),
          radial-gradient(circle at ${70 + Math.cos(frame/80) * 5}% 80%,
            rgba(${BRAND.secondaryRGB}, 0.08) 0%, transparent 40%)
        `
      }} />
    </AbsoluteFill>
  );
};

const Scene: React.FC<{
  startFrame: number;
  duration: number;
  headline: string;
  subtitle: string;
  children: React.ReactNode;
}> = ({ startFrame, duration, headline, subtitle, children }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;
  
  if (localFrame < 0 || localFrame >= duration) return null;
  
  const fadeIn = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(localFrame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);
  
  const textSlide = interpolate(localFrame, [0, 30], [30, 0], { extrapolateRight: 'clamp' });
  
  return (
    <div style={{
      position: 'absolute',
      inset: 0,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '60px 0',
      zIndex: 10,
      opacity
    }}>
      <div style={{ 
        textAlign: 'center',
        transform: `translateY(${textSlide}px)`
      }}>
        <h1 style={{
          fontFamily,
          fontSize: 64,
          fontWeight: 700,
          color: 'white',
          margin: 0,
          marginBottom: 20,
          textShadow: `0 0 20px rgba(${BRAND.primaryRGB}, 0.5)`
        }}>
          {headline}
        </h1>
        <p style={{
          fontFamily,
          fontSize: 32,
          fontWeight: 400,
          color: 'white',
          opacity: 0.7,
          margin: 0,
          maxWidth: 800
        }}>
          {subtitle}
        </p>
      </div>
      <div style={{ marginTop: 50 }}>
        {children}
      </div>
    </div>
  );
};

const HookSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const sparkGlow = interpolate(frame, [0, 60], [0, 1], { extrapolateRight: 'clamp' });
  const raysRotate = interpolate(frame, [30, 136], [0, 360]);
  
  return (
    <svg width="400" height="300" viewBox="0 0 400 300">
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <g transform="translate(200, 150)">
        <g transform={`rotate(${raysRotate})`}>
          {[...Array(12)].map((_, i) => (
            <line
              key={i}
              x1="0"
              y1="-80"
              x2="0"
              y2="-120"
              stroke={BRAND.primary}
              strokeWidth="3"
              opacity={sparkGlow * 0.8}
              transform={`rotate(${i * 30})`}
              filter="url(#glow)"
            />
          ))}
        </g>
        
        <circle
          cx="0"
          cy="0"
          r={30 + sparkGlow * 10}
          fill={BRAND.primary}
          opacity={sparkGlow}
          filter="url(#glow)"
        />
        
        {[...Array(3)].map((_, i) => (
          <circle
            key={i}
            cx={Math.cos(i * 120 * Math.PI / 180) * 60}
            cy={Math.sin(i * 120 * Math.PI / 180) * 60}
            r="4"
            fill="white"
            opacity={sparkGlow}
          />
        ))}
      </g>
    </svg>
  );
};

const ComplexitySVG: React.FC<{ frame: number }> = ({ frame }) => {
  const waveProgress = interpolate(frame, [0, 136], [0, 4]);
  
  return (
    <svg width="500" height="200" viewBox="0 0 500 200">
      <defs>
        <filter id="glow2">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {[...Array(6)].map((_, i) => {
        const y = 50 + i * 20;
        const amplitude = 20 + Math.sin(waveProgress + i * 0.5) * 15;
        const path = `M 50 ${y} Q 150 ${y - amplitude} 250 ${y} T 450 ${y}`;
        
        return (
          <g key={i}>
            <path
              d={path}
              fill="none"
              stroke={i % 2 === 0 ? BRAND.primary : BRAND.secondary}
              strokeWidth="2"
              opacity={0.6}
              strokeDasharray="5,5"
              strokeDashoffset={waveProgress * -10}
              filter="url(#glow2)"
            />
            
            <circle
              cx={250 + Math.sin(waveProgress + i) * 40}
              cy={y}
              r="6"
              fill={i === 1 ? '#ff4757' : i === 3 ? '#ffa502' : BRAND.secondary}
              opacity={0.8}
              filter="url(#glow2)"
            />
          </g>
        );
      })}
      
      <text x="70" y="30" fill="#ff4757" fontSize="14" fontFamily={fontFamily}>$</text>
      <text x="250" y="30" fill="#ffa502" fontSize="14" fontFamily={fontFamily}>⚙</text>
      <text x="380" y="30" fill={BRAND.secondary} fontSize="14" fontFamily={fontFamily}>⚡</text>
    </svg>
  );
};

const IntroductionSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const logoRotate = interpolate(frame, [0, 60], [-10, 0]);
  const shimmer = interpolate(frame, [30, 90], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <div style={{
      width: 600,
      height: 400,
      position: 'relative',
      transform: `perspective(1000px) rotateY(${logoRotate}deg)`,
      filter: `drop-shadow(0 20px 40px rgba(${BRAND.primaryRGB}, 0.3))`
    }}>
      <Img
        src={staticFile('Runway-20260301/hero.png')}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          borderRadius: 12,
          border: `2px solid rgba(${BRAND.primaryRGB}, 0.3)`
        }}
      />
      
      <div style={{
        position: 'absolute',
        top: 0,
        left: `${shimmer * 100}%`,
        width: 60,
        height: '100%',
        background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
        transform: 'translateX(-50%)',
        borderRadius: 12
      }} />
    </div>
  );
};

const TextToVideoSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const progress = interpolate(frame, [20, 80], [0, 1], { extrapolateRight: 'clamp' });
  const particleFlow = interpolate(frame, [40, 136], [0, 1]);
  
  return (
    <svg width="600" height="250" viewBox="0 0 600 250">
      <defs>
        <filter id="glow3">
          <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <rect x="50" y="80" width="140" height="90" rx="8" 
            fill="none" stroke={BRAND.primary} strokeWidth="2" opacity={progress} />
      <text x="120" y="110" textAnchor="middle" fill="white" fontSize="12" fontFamily={fontFamily} opacity={progress}>
        Text Prompt
      </text>
      <text x="120" y="140" textAnchor="middle" fill={BRAND.primary} fontSize="16" fontFamily={fontFamily} opacity={progress}>
        A sunset over mountains...
      </text>
      
      <path d="M 200 125 Q 300 100 400 125" fill="none" stroke={BRAND.secondary} strokeWidth="3"
            strokeDasharray="200" strokeDashoffset={200 * (1 - progress)} filter="url(#glow3)" />
      
      {[...Array(8)].map((_, i) => (
        <circle
          key={i}
          cx={220 + i * 25 + Math.sin(particleFlow * 4 + i) * 10}
          cy={125 + Math.cos(particleFlow * 3 + i) * 15}
          r="3"
          fill={i % 2 === 0 ? BRAND.primary : BRAND.secondary}
          opacity={progress * 0.7}
        />
      ))}
      
      <rect x="410" y="80" width="140" height="90" rx="8" 
            fill="none" stroke={BRAND.secondary} strokeWidth="2" opacity={progress} />
      <text x="480" y="105" textAnchor="middle" fill="white" fontSize="10" fontFamily={fontFamily} opacity={progress}>
        Generated Video
      </text>
      <rect x="425" y="115" width="110" height="45" rx="4" fill={BRAND.secondary} opacity={progress * 0.3} />
      <text x="480" y="155" textAnchor="middle" fill="white" fontSize="8" fontFamily={fontFamily} opacity={progress}>
        4K HDR
      </text>
      
      <polygon points="460,135 470,130 470,140" fill="white" opacity={progress} />
    </svg>
  );
};

const AudioSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const waveAnimation = interpolate(frame, [0, 136], [0, 8]);
  
  return (
    <svg width="500" height="180" viewBox="0 0 500 180">
      <defs>
        <filter id="audioGlow">
          <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {[...Array(4)].map((_, groupIndex) => (
        <g key={groupIndex} transform={`translate(${70 + groupIndex * 100}, 90)`}>
          {[...Array(15)].map((_, i) => {
            const height = 10 + Math.sin(waveAnimation + groupIndex * 2 + i * 0.3) * 20 + 
                          Math.random() * 15;
            const opacity = 0.6 + Math.sin(waveAnimation + i * 0.2) * 0.3;
            
            return (
              <rect
                key={i}
                x={i * 4 - 30}
                y={-height / 2}
                width="3"
                height={height}
                fill={BRAND.secondary}
                opacity={opacity}
                filter="url(#audioGlow)"
                rx="1"
              />
            );
          })}
          
          <circle
            cx="0"
            cy="0"
            r="15"
            fill="none"
            stroke={BRAND.primary}
            strokeWidth="2"
            opacity={0.8}
          />
          
          <circle
            cx="0"
            cy="0"
            r={8 + Math.sin(waveAnimation + groupIndex) * 3}
            fill={BRAND.primary}
            opacity={0.6}
            filter="url(#audioGlow)"
          />
        </g>
      ))}
    </svg>
  );
};

const PhysicsSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const ballAnimation = interpolate(frame, [0, 136], [0, 4]);
  const formulaAppear = interpolate(frame, [30, 70], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="550" height="300" viewBox="0 0 550 300">
      <defs>
        <filter id="physicsGlow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <line x1="50" y1="250" x2="500" y2="250" stroke="white" strokeWidth="2" opacity="0.3" />
      
      <circle
        cx={120 + Math.sin(ballAnimation) * 50}
        cy={200 - Math.abs(Math.sin(ballAnimation * 2)) * 80}
        r="25"
        fill="#ff4757"
        filter="url(#physicsGlow)"
        opacity="0.9"
      />
      <text x="80" y="120" fill="#ff4757" fontSize="20" fontFamily={fontFamily} opacity={formulaAppear}>
        F = ma
      </text>
      
      <circle
        cx={275 + Math.cos(ballAnimation * 0.8) * 30}
        cy={180 + Math.sin(ballAnimation * 1.2) * 40}
        r="20"
        fill="#ffa502"
        filter="url(#physicsGlow)"
        opacity="0.9"
      />
      <text x="240" y="80" fill="#ffa502" fontSize="20" fontFamily={fontFamily} opacity={formulaAppear}>
        E = ½mv²
      </text>
      
      <circle
        cx={420}
        cy={200 - Math.abs(Math.sin(ballAnimation * 1.5)) * 60}
        r="18"
        fill={BRAND.secondary}
        filter="url(#physicsGlow)"
        opacity="0.9"
      />
      <text x="385" y="120" fill={BRAND.secondary} fontSize="20" fontFamily={fontFamily} opacity={formulaAppear}>
        v = gt
      </text>
      
      {[...Array(6)].map((_, i) => (
        <line
          key={i}
          x1={150 + i * 60}
          y1={240}
          x2={150 + i * 60 + Math.sin(ballAnimation + i) * 10}
          y1={240 - Math.cos(ballAnimation + i) * 15}
          stroke={BRAND.primary}
          strokeWidth="1"
          opacity="0.4"
        />
      ))}
    </svg>
  );
};

const AdvancedFeaturesSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const nodeAnimation = interpolate(frame, [0, 136], [0, 6]);
  const connectionPulse = interpolate(frame, [20, 100], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="400" height="350" viewBox="0 0 400 350">
      <defs>
        <filter id="advancedGlow">
          <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {[
        { x: 200, y: 80, color: BRAND.primary },
        { x: 120, y: 150, color: BRAND.secondary },
        { x: 280, y: 150, color: '#ff4757' },
        { x: 80, y: 240, color: '#ffa502' },
        { x: 200, y: 240, color: BRAND.primary },
        { x: 320, y: 240, color: BRAND.secondary }
      ].map((node, i) => (
        <g key={i}>
          <circle
            cx={node.x + Math.sin(nodeAnimation + i * 0.8) * 8}
            cy={node.y + Math.cos(nodeAnimation + i * 1.2) * 8}
            r={15 + Math.sin(nodeAnimation + i) * 3}
            fill={node.color}
            opacity={0.8}
            filter="url(#advancedGlow)"
          />
          
          <circle
            cx={node.x + Math.sin(nodeAnimation + i * 0.8) * 8}
            cy={node.y + Math.cos(nodeAnimation + i * 1.2) * 8}
            r="8"
            fill="white"
            opacity={0.9}
          />
        </g>
      ))}
      
      {[
        { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 1, to: 3 }, 
        { from: 1, to: 4 }, { from: 2, to: 5 }, { from: 4, to: 5 }
      ].map((conn, i) => {
        const nodes = [
          { x: 200, y: 80 }, { x: 120, y: 150 }, { x: 280, y: 150 },
          { x: 80, y: 240 }, { x: 200, y: 240 }, { x: 320, y: 240 }
        ];
        
        return (
          <line
            key={i}
            x1={nodes[conn.from].x}
            y1={nodes[conn.from].y}
            x2={nodes[conn.to].x}
            y2={nodes[conn.to].y}
            stroke={BRAND.primary}
            strokeWidth="2"
            opacity={connectionPulse * 0.6}
            strokeDasharray="5,5"
            strokeDashoffset={nodeAnimation * -5}
            filter="url(#advancedGlow)"
          />
        );
      })}
      
      {[...Array(12)].map((_, i) => (
        <circle
          key={i}
          cx={200 + Math.cos(i * 30 * Math.PI / 180) * (60 + Math.sin(nodeAnimation) * 20)}
          cy={175 + Math.sin(i * 30 * Math.PI / 180) * (60 + Math.sin(nodeAnimation) * 20)}
          r="2"
          fill={BRAND.secondary}
          opacity={connectionPulse * 0.8}
        />
      ))}
    </svg>
  );
};

const CustomizationSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const sliderAnimation = interpolate(frame, [0, 136], [0, 4]);
  const colorShift = interpolate(frame, [40, 120], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="450" height="280" viewBox="0 0 450 280">
      <defs>
        <filter id="customGlow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <rect x="50" y="60" width="350" height="160" rx="12" 
            fill="none" stroke={BRAND.primary} strokeWidth="2" opacity="0.6" />
      
      {[
        { y: 100, label: 'Style', color: BRAND.primary },
        { y: 130, label: 'Duration', color: BRAND.secondary },
        { y: 160, label: 'Quality', color: '#ff4757' },
        { y: 190, label: 'Audio', color: '#ffa502' }
      ].map((slider, i) => (
        <g key={i}>
          <text x="80" y={slider.y - 5} fill="white" fontSize="14" fontFamily={fontFamily} opacity="0.8">
            {slider.label}
          </text>
          
          <line x1="80" y1={slider.y + 10} x2="350" y2={slider.y + 10} 
                stroke="rgba(255,255,255,0.3)" strokeWidth="4" />
          
          <circle
            cx={120 + Math.sin(sliderAnimation + i * 0.5) * 80 + (colorShift * 60)}
            cy={slider.y + 10}
            r="8"
            fill={slider.color}
            filter="url(#customGlow)"
          />
          
          <circle
            cx={120 + Math.sin(sliderAnimation + i * 0.5) * 80 + (colorShift * 60)}
            cy={slider.y + 10}
            r="4"
            fill="white"
            opacity="0.9"
          />
        </g>
      ))}
      
      <circle cx="330" cy="120" r="25" fill="none" stroke={BRAND.secondary} strokeWidth="2" opacity="0.6" />
      <text x="330" y="125" textAnchor="middle" fill="white" fontSize="12" fontFamily={fontFamily} opacity="0.8">
        AI
      </text>
      
      {[...Array(8)].map((_, i) => (
        <line
          key={i}
          x1="330"
          y1="120"
          x2={330 + Math.cos(i * 45 * Math.PI / 180 + sliderAnimation) * 35}
          y2={120 + Math.sin(i * 45 * Math.PI / 180 + sliderAnimation) * 35}
          stroke={BRAND.secondary}
          strokeWidth="2"
          opacity={0.4 + Math.sin(sliderAnimation + i) * 0.3}
        />
      ))}
    </svg>
  );
};

const TeamSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const avatarFloat = interpolate(frame, [0, 136], [0, 4]);
  const statsGrow = interpolate(frame, [30, 90], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="500" height="250" viewBox="0 0 500 250">
      <defs>
        <filter id="teamGlow">
          <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      {[
        { x: 150, name: 'Sarah', role: 'Creator' },
        { x: 250, name: 'Alex', role: 'Designer' },
        { x: 350, name: 'Maya', role: 'Director' }
      ].map((person, i) => (
        <g key={i}>
          <circle
            cx={person.x}
            cy={100 + Math.sin(avatarFloat + i * 1.5) * 8}
            r="30"
            fill={i === 0 ? BRAND.primary : i === 1 ? BRAND.secondary : '#ff4757'}
            opacity="0.8"
            filter="url(#teamGlow)"
          />
          
          <circle
            cx={person.x}
            cy={95 + Math.sin(avatarFloat + i * 1.5) * 8}
            r="12"
            fill="white"
            opacity="0.9"
          />
          
          <circle
            cx={person.x - 4}
            cy={90 + Math.sin(avatarFloat + i * 1.5) * 8}
            r="2"
            fill="#333"
          />
          
          <circle
            cx={person.x + 4}
            cy={90 + Math.sin(avatarFloat + i * 1.5) * 8}
            r="2"
            fill="#333"
          />
          
          <path
            d={`M ${person.x - 3} ${98 + Math.sin(avatarFloat + i * 1.5) * 8} Q ${person.x} ${101 + Math.sin(avatarFloat + i * 1.5) * 8} ${person.x + 3} ${98 + Math.sin(avatarFloat + i * 1.5) * 8}`}
            stroke="#333"
            strokeWidth="1"
            fill="none"
          />
          
          <text x={person.x} y={155} textAnchor="middle" fill="white" fontSize="14" fontFamily={fontFamily}>
            {person.name}
          </text>
          <text x={person.x} y={175} textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="12" fontFamily={fontFamily}>
            {person.role}
          </text>
        </g>
      ))}
      
      <rect x="50" y="200" width={300 * statsGrow} height="8" rx="4" fill={BRAND.primary} opacity="0.6" />
      <text x="50" y="195" fill="white" fontSize="12" fontFamily={fontFamily} opacity={statsGrow}>
        10M+ Videos Created
      </text>
      
      {[...Array(20)].map((_, i) => (
        <circle
          key={i}
          cx={80 + i * 15 + Math.sin(avatarFloat + i * 0.3) * 5}
          cy={50 + Math.cos(avatarFloat + i * 0.4) * 10}
          r="2"
          fill={i % 3 === 0 ? BRAND.primary : i % 3 === 1 ? BRAND.secondary : '#ffa502'}
          opacity={statsGrow * 0.7}
        />
      ))}
    </svg>
  );
};

const CTASVG: React.FC<{ frame: number }> = ({ frame }) => {
  const buttonPulse = interpolate(frame, [0, 136], [0, 8]);
  const arrowMove = interpolate(frame, [40, 136], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
    <svg width="400" height="200" viewBox="0 0 400 200">
      <defs>
        <filter id="ctaGlow">
          <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      
      <rect
        x="100"
        y="80"
        width={200 + Math.sin(buttonPulse) * 10}
        height={60 + Math.sin(buttonPulse) * 5}
        rx="30"
        fill={BRAND.primary}
        filter="url(#ctaGlow)"
        opacity={0.9}
      />
      
      <rect
        x="105"
        y="85"
        width={190 + Math.sin(buttonPulse) * 10}
        height={50 + Math.sin(buttonPulse) * 5}
        rx="25"
        fill="none"
        stroke="white"
        strokeWidth="2"
        opacity="0.3"
      />
      
      <text x="200" y="115" textAnchor="middle" fill="white" fontSize="18" fontFamily={fontFamily} fontWeight="600">
        Get Started Free
      </text>
      
      <polygon
        points={`${270 + arrowMove * 10},105 ${280 + arrowMove * 10},110 ${270 + arrowMove * 10},115`}
        fill="white"
        opacity={0.8}
      />
      
      {[...Array(12)].map((_, i) => (
        <circle
          key={i}
          cx={200 + Math.cos(i * 30 * Math.PI / 180 + buttonPulse) * (80 + Math.sin(buttonPulse) * 20)}
          cy={110 + Math.sin(i * 30 * Math.PI / 180 + buttonPulse) * (80 + Math.sin(buttonPulse) * 20)}
          r="3"
          fill={BRAND.secondary}
          opacity={0.4 + Math.sin(buttonPulse + i * 0.5) * 0.3}
        />
      ))}
      
      <circle cx="200" cy="40" r="4" fill={BRAND.secondary} opacity="0.6" />
      <text x="200" y="25" textAnchor="middle" fill="white" fontSize="12" fontFamily={fontFamily} opacity="0.7">
        No Credit Card Required
      </text>
    </svg>
  );
};

const BrandLogoSVG: React.FC<{ frame: number }> = ({ frame }) => {
  const logoScale = interpolate(frame, [0, 40], [0.5, 1], { extrapolateRight: 'clamp' });
  const logoOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });
  const glowIntensity = interpolate(frame, [40, 80], [0, 1], { extrapolateRight: 'clamp' });
  const ringProgress = interpolate(frame, [20, 70], [0, 1], { extrapolateRight: 'clamp' });
  const particleSpread = interpolate(frame, [50, 140], [0, 1]);

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 30
    }}>
      {/* Logo with animated glow effect */}
      <div style={{
        position: 'relative',
        transform: `scale(${logoScale})`,
        opacity: logoOpacity
      }}>
        {/* Glow ring SVG behind logo */}
        <svg
          width="300"
          height="120"
          viewBox="0 0 300 120"
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 0
          }}
        >
          <defs>
            <filter id="logoGlow">
              <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>

          {/* Animated ring around logo */}
          <ellipse
            cx="150"
            cy="60"
            rx="140"
            ry="50"
            fill="none"
            stroke={BRAND.primary}
            strokeWidth="2"
            strokeDasharray="880"
            strokeDashoffset={880 * (1 - ringProgress)}
            opacity={glowIntensity * 0.8}
            filter="url(#logoGlow)"
          />

          {/* Particle effects */}
          {[...Array(12)].map((_, i) => (
            <circle
              key={i}
              cx={150 + Math.cos(i * 30 * Math.PI / 180 + particleSpread * 2) * (100 + particleSpread * 40)}
              cy={60 + Math.sin(i * 30 * Math.PI / 180 + particleSpread * 2) * (35 + particleSpread * 15)}
              r="3"
              fill={i % 2 === 0 ? BRAND.primary : BRAND.secondary}
              opacity={glowIntensity * 0.7}
            />
          ))}
        </svg>

        {/* Actual Runway logo */}
        <Img
          src={staticFile('Runway-20260301/logo.png')}
          style={{
            width: 250,
            height: 'auto',
            position: 'relative',
            zIndex: 1,
            filter: `drop-shadow(0 0 ${20 * glowIntensity}px rgba(${BRAND.primaryRGB}, 0.6))`
          }}
        />
      </div>

      {/* Brand tagline with draw effect */}
      <svg width="400" height="40" viewBox="0 0 400 40">
        <text
          x="200"
          y="25"
          textAnchor="middle"
          fill="white"
          fontSize="18"
          fontFamily={fontFamily}
          fontWeight="400"
          opacity={glowIntensity * 0.8}
        >
          Advancing Creativity With AI
        </text>

        {/* Underline draw animation */}
        <line
          x1="100"
          y1="35"
          x2="300"
          y2="35"
          stroke={BRAND.primary}
          strokeWidth="2"
          strokeDasharray="200"
          strokeDashoffset={200 * (1 - ringProgress)}
          opacity={glowIntensity * 0.6}
        />
      </svg>
    </div>
  );
};

const scenes = [
  {
    startFrame: 0,
    duration: 136,
    headline: 'The Future Of Video Creation',
    subtitle: 'Begins With A Single Spark',
    component: HookSVG
  },
  {
    startFrame: 136,
    duration: 136,
    headline: 'Video Production Is Complex',
    subtitle: 'Traditional Methods Are Slow, Expensive, And Limited',
    component: ComplexitySVG
  },
  {
    startFrame: 272,
    duration: 136,
    headline: 'Introducing Runway',
    subtitle: 'AI-Powered Video Generation',
    component: IntroductionSVG
  },
  {
    startFrame: 408,
    duration: 136,
    headline: 'From Text To Cinematic Reality',
    subtitle: 'Simply Describe Your Vision — Runway Brings It To Life',
    component: TextToVideoSVG
  },
  {
    startFrame: 544,
    duration: 136,
    headline: 'Native Audio Generation',
    subtitle: 'Complete Multimedia Experiences',
    component: AudioSVG
  },
  {
    startFrame: 680,
    duration: 136,
    headline: 'Real-World Physics Simulation',
    subtitle: 'Authentic Movement And Behavior',
    component: PhysicsSVG
  },
  {
    startFrame: 816,
    duration: 136,
    headline: 'Advanced AI Features',
    subtitle: 'Neural Networks That Understand Your Creative Intent',
    component: AdvancedFeaturesSVG
  },
  {
    startFrame: 952,
    duration: 136,
    headline: 'Infinite Customization',
    subtitle: 'Tailor Every Aspect To Match Your Vision',
    component: CustomizationSVG
  },
  {
    startFrame: 1088,
    duration: 136,
    headline: 'Trusted By Creative Teams',
    subtitle: 'Join Millions Creating Amazing Content',
    component: TeamSVG
  },
  {
    startFrame: 1224,
    duration: 136,
    headline: 'Start Creating Today',
    subtitle: 'Transform Ideas Into Reality In Minutes',
    component: CTASVG
  },
  {
    startFrame: 1360,
    duration: 140,
    headline: 'Runway',
    subtitle: 'Advancing Creativity With AI',
    component: BrandLogoSVG
  }
];

export default function RunwayVideo() {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill>
      <ContinuousBackground />
      
      {scenes.map((scene, index) => {
        const SVGComponent = scene.component;
        return (
          <Scene
            key={index}
            startFrame={scene.startFrame}
            duration={scene.duration}
            headline={scene.headline}
            subtitle={scene.subtitle}
          >
            <SVGComponent frame={frame - scene.startFrame} />
          </Scene>
        );
      })}
    </AbsoluteFill>
  );
}