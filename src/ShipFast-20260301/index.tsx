import React from 'react';
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  staticFile,
  Img,
} from 'remotion';
import { loadFont } from '@remotion/google-fonts/DMSans';

const { fontFamily } = loadFont();

export const DURATION = 1500; // 50 seconds at 30fps

const BRAND = {
  primary: '#FFBE1A',
  secondary: '#2563EB',
  dark: '#0a0a0f',
  primaryRGB: '255, 190, 26',
  secondaryRGB: '37, 99, 235'
};

const ContinuousBackground: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
      <div style={{
        position: 'absolute',
        inset: 0,
        background: `
          radial-gradient(ellipse at ${30 + Math.sin(frame/100) * 5}% 30%,
            rgba(${BRAND.primaryRGB}, 0.12) 0%,
            transparent 50%),
          radial-gradient(ellipse at ${70 + Math.cos(frame/80) * 5}% 70%,
            rgba(${BRAND.secondaryRGB}, 0.08) 0%,
            transparent 50%),
          linear-gradient(45deg,
            rgba(${BRAND.primaryRGB}, 0.02) 0%,
            transparent 50%,
            rgba(${BRAND.secondaryRGB}, 0.02) 100%)
        `
      }} />
      
      {[...Array(8)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: 4,
          height: 4,
          borderRadius: '50%',
          background: i % 2 === 0 ? BRAND.primary : BRAND.secondary,
          opacity: 0.3,
          left: `${15 + i * 10}%`,
          top: `${20 + Math.sin(frame / 60 + i * 1.2) * 15}%`,
          boxShadow: `0 0 10px ${i % 2 === 0 ? BRAND.primary : BRAND.secondary}`,
          transform: `scale(${0.5 + Math.sin(frame / 40 + i) * 0.3})`
        }} />
      ))}

      <div style={{
        position: 'absolute',
        top: `${20 + Math.sin(frame / 120) * 10}%`,
        right: `${10 + Math.cos(frame / 100) * 5}%`,
        width: 200,
        height: 200,
        borderRadius: '50%',
        background: `radial-gradient(circle, rgba(${BRAND.primaryRGB}, 0.1) 0%, transparent 70%)`,
        filter: 'blur(20px)'
      }} />
    </AbsoluteFill>
  );
};

const Scene: React.FC<{
  startFrame: number;
  duration: number;
  children: React.ReactNode;
}> = ({ startFrame, duration, children }) => {
  const frame = useCurrentFrame();
  const localFrame = frame - startFrame;

  if (localFrame < 0 || localFrame >= duration) return null;

  const fadeIn = interpolate(localFrame, [0, 25], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(localFrame, [duration - 25, duration], [1, 0], { extrapolateLeft: 'clamp' });
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <div style={{ opacity }}>
      {children}
    </div>
  );
};

const HookScene: React.FC<{ frame: number }> = ({ frame }) => {
  const sparkleRotation = interpolate(frame, [0, 136], [0, 360]);
  const pulseScale = 1 + Math.sin(frame * 0.1) * 0.1;

  return (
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
        <h1 style={{
          fontFamily,
          fontSize: 64,
          fontWeight: 700,
          color: 'white',
          margin: 0,
          textShadow: `0 0 20px rgba(${BRAND.primaryRGB}, 0.5)`
        }}>
          Ship Your Startup Fast
        </h1>
        <p style={{
          fontFamily,
          fontSize: 32,
          fontWeight: 400,
          color: 'white',
          opacity: 0.7,
          margin: '20px 0 0 0'
        }}>
          Days, Not Weeks
        </p>
      </div>
      <div style={{ marginTop: 50 }}>
        <svg width="500" height="300" style={{ filter: `drop-shadow(0 0 20px ${BRAND.primary})` }}>
          <defs>
            <linearGradient id="rocketGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={BRAND.primary} />
              <stop offset="100%" stopColor={BRAND.secondary} />
            </linearGradient>
          </defs>
          
          {/* Rocket body */}
          <ellipse cx="250" cy="150" rx="40" ry="80" fill="url(#rocketGradient)" transform={`scale(${pulseScale})`} />
          <circle cx="250" cy="100" r="20" fill={BRAND.primary} transform={`scale(${pulseScale})`} />
          
          {/* Flames */}
          <path d="M220 220 Q230 250 240 280 Q250 260 250 240 Q250 260 260 280 Q270 250 280 220" 
                fill="#ff6b35" opacity={0.8} transform={`scale(${pulseScale})`} />
          
          {/* Speed lines */}
          {[...Array(6)].map((_, i) => (
            <line key={i} x1={150 - i * 20} y1={120 + i * 10} x2={200 - i * 15} y2={120 + i * 10}
                  stroke={BRAND.secondary} strokeWidth="3" opacity={0.6}
                  transform={`translate(${interpolate(frame, [0, 136], [-50, 0])}, 0)`} />
          ))}
          
          {/* Sparkles */}
          {[...Array(5)].map((_, i) => {
            const sparkleFrame = (frame + i * 20) % 60;
            const sparkleOpacity = interpolate(sparkleFrame, [0, 30, 60], [0, 1, 0]);
            
            return (
              <g key={i} transform={`translate(${300 + i * 40}, ${80 + i * 30}) rotate(${sparkleRotation + i * 72})`}>
                <path d="M0,-8 L2,0 L0,8 L-2,0 Z" fill={BRAND.primary} opacity={sparkleOpacity} />
                <path d="M-8,0 L0,2 L8,0 L0,-2 Z" fill={BRAND.primary} opacity={sparkleOpacity} />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

const ProblemScene: React.FC<{ frame: number }> = ({ frame }) => {
  const clockRotation = interpolate(frame, [0, 136], [0, 720]);
  const stressLevel = interpolate(frame, [0, 136], [0, 1]);

  return (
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
        <h1 style={{
          fontFamily,
          fontSize: 58,
          fontWeight: 700,
          color: 'white',
          margin: 0
        }}>
          Tired Of 22+ Hour Setups?
        </h1>
        <p style={{
          fontFamily,
          fontSize: 30,
          fontWeight: 400,
          color: 'white',
          opacity: 0.7,
          margin: '20px 0 0 0'
        }}>
          Authentication, payments, emails...
        </p>
      </div>
      <div style={{ marginTop: 50 }}>
        <svg width="550" height="350">
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Clock face */}
          <circle cx="275" cy="175" r="80" fill="none" stroke={BRAND.secondary} strokeWidth="4" filter="url(#glow)" />
          
          {/* Clock hands spinning frantically */}
          <line x1="275" y1="175" x2="275" y2="120" stroke="#ff4444" strokeWidth="6" 
                transform={`rotate(${clockRotation} 275 175)`} />
          <line x1="275" y1="175" x2="315" y2="175" stroke="#ff4444" strokeWidth="4"
                transform={`rotate(${clockRotation * 1.5} 275 175)`} />
          
          {/* Stress indicators around clock */}
          {[...Array(8)].map((_, i) => {
            const angle = (i * 45) * Math.PI / 180;
            const radius = 120 + Math.sin(frame * 0.2 + i) * 20;
            const x = 275 + Math.cos(angle) * radius;
            const y = 175 + Math.sin(angle) * radius;
            
            return (
              <g key={i}>
                <circle cx={x} cy={y} r="4" fill="#ff4444" opacity={stressLevel} />
                <circle cx={x} cy={y} r="8" fill="none" stroke="#ff4444" strokeWidth="2" 
                        opacity={stressLevel * 0.5} />
              </g>
            );
          })}
          
          {/* Code brackets showing complexity */}
          <text x="150" y="100" fill={BRAND.secondary} fontSize="40" opacity={0.6}>{'{'}</text>
          <text x="380" y="100" fill={BRAND.secondary} fontSize="40" opacity={0.6}>{'}'}</text>
          <text x="150" y="250" fill={BRAND.secondary} fontSize="40" opacity={0.6}>{'{'}</text>
          <text x="380" y="250" fill={BRAND.secondary} fontSize="40" opacity={0.6}>{'}'}</text>
          
          {/* Task list with X marks */}
          <rect x="80" y="280" width="200" height="15" fill="#333" />
          <text x="85" y="292" fill="#ff4444" fontSize="12">✗ Auth Setup</text>
          <rect x="300" y="280" width="200" height="15" fill="#333" />
          <text x="305" y="292" fill="#ff4444" fontSize="12">✗ Payment Integration</text>
          <rect x="80" y="300" width="200" height="15" fill="#333" />
          <text x="85" y="312" fill="#ff4444" fontSize="12">✗ Email Service</text>
          <rect x="300" y="300" width="200" height="15" fill="#333" />
          <text x="305" y="312" fill="#ff4444" fontSize="12">✗ Database Config</text>
        </svg>
      </div>
    </div>
  );
};

const IntroductionScene: React.FC<{ frame: number }> = ({ frame }) => {
  const imageScale = interpolate(frame, [0, 60], [0.8, 1], { extrapolateRight: 'clamp' });
  const imageRotateY = interpolate(frame, [0, 60], [-15, 0], { extrapolateRight: 'clamp' });
  const glowIntensity = 0.3 + Math.sin(frame * 0.1) * 0.1;

  return (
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
        <h1 style={{
          fontFamily,
          fontSize: 58,
          fontWeight: 700,
          color: 'white',
          margin: 0,
          background: `linear-gradient(45deg, ${BRAND.primary}, ${BRAND.secondary})`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          Meet ShipFast
        </h1>
        <p style={{
          fontFamily,
          fontSize: 30,
          fontWeight: 400,
          color: 'white',
          opacity: 0.7,
          margin: '20px 0 0 0'
        }}>
          The NextJS Boilerplate That Ships
        </p>
      </div>
      <div style={{ marginTop: 50 }}>
        <div style={{
          perspective: '1000px',
          filter: `drop-shadow(0 20px 40px rgba(${BRAND.primaryRGB}, ${glowIntensity}))`
        }}>
          <Img
            src={staticFile('ShipFast-20260301/hero.png')}
            style={{
              width: 700,
              height: 'auto',
              borderRadius: 12,
              transform: `scale(${imageScale}) rotateY(${imageRotateY}deg)`,
              boxShadow: `
                0 0 50px rgba(${BRAND.primaryRGB}, 0.4),
                0 20px 60px rgba(0, 0, 0, 0.3)
              `,
              border: `2px solid rgba(${BRAND.primaryRGB}, 0.3)`
            }}
          />
          
          {/* Floating UI elements around the screenshot */}
          <div style={{
            position: 'absolute',
            top: '20%',
            left: '-80px',
            background: `rgba(${BRAND.primaryRGB}, 0.9)`,
            padding: '8px 16px',
            borderRadius: '20px',
            fontSize: '14px',
            color: BRAND.dark,
            fontWeight: 600,
            transform: `translateY(${Math.sin(frame * 0.1) * 10}px)`,
            boxShadow: `0 10px 30px rgba(${BRAND.primaryRGB}, 0.3)`
          }}>
            Auth Ready
          </div>
          
          <div style={{
            position: 'absolute',
            top: '60%',
            right: '-90px',
            background: `rgba(${BRAND.secondaryRGB}, 0.9)`,
            padding: '8px 16px',
            borderRadius: '20px',
            fontSize: '14px',
            color: 'white',
            fontWeight: 600,
            transform: `translateY(${Math.sin(frame * 0.1 + 2) * 10}px)`,
            boxShadow: `0 10px 30px rgba(${BRAND.secondaryRGB}, 0.3)`
          }}>
            Payments Included
          </div>
        </div>
      </div>
    </div>
  );
};

const SolutionScene: React.FC<{ frame: number }> = ({ frame }) => {
  const transformProgress = interpolate(frame, [0, 136], [0, 1]);
  
  return (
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
        <h1 style={{
          fontFamily,
          fontSize: 58,
          fontWeight: 700,
          color: 'white',
          margin: 0
        }}>
          From Weeks To Days
        </h1>
        <p style={{
          fontFamily,
          fontSize: 30,
          fontWeight: 400,
          color: 'white',
          opacity: 0.7,
          margin: '20px 0 0 0'
        }}>
          Pre-built. Production-ready. Ship now.
        </p>
      </div>
      <div style={{ marginTop: 50 }}>
        <svg width="600" height="300">
          <defs>
            <linearGradient id="speedGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ff4444" />
              <stop offset={`${transformProgress * 100}%`} stopColor={BRAND.primary} />
              <stop offset="100%" stopColor={BRAND.secondary} />
            </linearGradient>
            <filter id="blur">
              <feGaussianBlur stdDeviation="3" />
            </filter>
          </defs>
          
          {/* Transformation arrow */}
          <path d="M50 150 L500 150" stroke="url(#speedGradient)" strokeWidth="8" 
                markerEnd="url(#arrowhead)" filter="url(#blur)" />
          <path d="M50 150 L500 150" stroke="url(#speedGradient)" strokeWidth="4" 
                markerEnd="url(#arrowhead)" />
          
          <defs>
            <marker id="arrowhead" markerWidth="20" markerHeight="14" 
                    refX="18" refY="7" orient="auto">
              <polygon points="0 0, 20 7, 0 14" fill={BRAND.primary} />
            </marker>
          </defs>
          
          {/* Before state - slow turtle */}
          <g transform="translate(50, 150)">
            <ellipse cx="0" cy="0" rx="30" ry="20" fill="#666" opacity={1 - transformProgress * 0.5} />
            <circle cx="-10" cy="-5" r="8" fill="#555" opacity={1 - transformProgress * 0.5} />
            <text x="-15" y="30" fill="#ff4444" fontSize="14" opacity={1 - transformProgress * 0.5}>22+ hours</text>
          </g>
          
          {/* After state - rocket */}
          <g transform={`translate(${450 + transformProgress * 50}, 150)`} opacity={transformProgress}>
            <ellipse cx="0" cy="0" rx="25" ry="15" fill="url(#speedGradient)" />
            <circle cx="10" cy="0" r="8" fill={BRAND.primary} />
            <path d="M-25 0 Q-35 -10 -45 -5 Q-35 0 -45 5 Q-35 10 -25 0" fill="#ff6b35" />
            <text x="-15" y="30" fill={BRAND.primary} fontSize="14">Days</text>
          </g>
          
          {/* Speed lines during transformation */}
          {[...Array(10)].map((_, i) => (
            <line key={i} 
                  x1={100 + i * 40} 
                  y1={130 + Math.sin(i) * 20} 
                  x2={150 + i * 40} 
                  y2={130 + Math.sin(i) * 20}
                  stroke={BRAND.secondary} 
                  strokeWidth="2" 
                  opacity={transformProgress * (1 - i * 0.1)} />
          ))}
          
          {/* Feature checkmarks appearing */}
          {['Auth', 'Payments', 'Email', 'Database'].map((feature, i) => (
            <g key={i} transform={`translate(${150 + i * 100}, ${80})`} 
               opacity={interpolate(frame, [20 + i * 20, 40 + i * 20], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}>
              <circle cx="0" cy="0" r="15" fill={BRAND.primary} />
              <path d="M-8 0 L-3 5 L8 -6" stroke="white" strokeWidth="3" fill="none" />
              <text x="0" y="25" textAnchor="middle" fill="white" fontSize="12">{feature}</text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};

const AuthenticationScene: React.FC<{ frame: number }> = ({ frame }) => {
  const lockProgress = interpolate(frame, [0, 80], [0, 1], { extrapolateRight: 'clamp' });
  const shieldGlow = 0.5 + Math.sin(frame * 0.15) * 0.3;

  return (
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
        <h1 style={{
          fontFamily,
          fontSize: 56,
          fontWeight: 700,
          color: 'white',
          margin: 0
        }}>
          Authentication Built-In
        </h1>
        <p style={{
          fontFamily,
          fontSize: 28,
          fontWeight: 400,
          color: 'white',
          opacity: 0.7,
          margin: '20px 0 0 0'
        }}>
          Google, Email, Magic Links
        </p>
      </div>
      <div style={{ marginTop: 50 }}>
        <svg width="500" height="350">
          <defs>
            <filter id="securityGlow">
              <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            <radialGradient id="shieldGrad" cx="50%" cy="50%">
              <stop offset="0%" stopColor={BRAND.primary} stopOpacity={shieldGlow} />
              <stop offset="100%" stopColor={BRAND.secondary} stopOpacity={0.3} />
            </radialGradient>
          </defs>
          
          {/* Central shield */}
          <path d="M250 80 L280 100 L280 180 Q280 220 250 240 Q220 220 220 180 L220 100 Z" 
                fill="url(#shieldGrad)" stroke={BRAND.primary} strokeWidth="3" 
                filter="url(#securityGlow)" />
          
          {/* Lock mechanism */}
          <rect x="235" y="150" width="30" height="40" rx="5" fill={BRAND.dark} 
                stroke={BRAND.primary} strokeWidth="2" />
          <circle cx="250" cy="140" r="15" fill="none" stroke={BRAND.primary} strokeWidth="3"
                  strokeDasharray={`${lockProgress * 94} 94`} />
          
          {/* Authentication providers orbiting */}
          {[
            { name: 'G', color: '#4285F4', angle: 0 },
            { name: '@', color: '#34A853', angle: 120 },
            { name: '✨', color: '#FBBC05', angle: 240 }
          ].map((provider, i) => {
            const angle = (provider.angle + frame * 0.5) * Math.PI / 180;
            const radius = 120;
            const x = 250 + Math.cos(angle) * radius;
            const y = 160 + Math.sin(angle) * radius;
            
            return (
              <g key={i}>
                <circle cx={x} cy={y} r="25" fill={provider.color} opacity={0.9}
                        filter="url(#securityGlow)" />
                <text x={x} y={y + 5} textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">
                  {provider.name}
                </text>
                
                {/* Connection lines */}
                <line x1="250" y1="160" x2={x} y2={y} stroke={BRAND.secondary} strokeWidth="2"
                      opacity={0.6} strokeDasharray="5,5" />
              </g>
            );
          })}
          
          {/* Security indicators */}
          <g opacity={lockProgress}>
            <rect x="150" y="280" width="200" height="30" rx="15" fill={BRAND.dark} 
                  stroke={BRAND.primary} strokeWidth="2" opacity={0.8} />
            <text x="250" y="300" textAnchor="middle" fill={BRAND.primary} fontSize="14" fontWeight="600">
              🔒 Secure by Default
            </text>
          </g>
          
          {/* Data flow particles */}
          {[...Array(6)].map((_, i) => {
            const particleFrame = (frame + i * 20) % 120;
            const progress = particleFrame / 120;
            const opacity = interpolate(particleFrame, [0, 30, 90, 120], [0, 1, 1, 0]);
            
            return (
              <circle key={i} 
                      cx={150 + progress * 200} 
                      cy={60 + Math.sin(progress * Math.PI * 2) * 20}
                      r="3" fill={BRAND.secondary} opacity={opacity} />
            );
          })}
        </svg>
      </div>
    </div>
  );
};

const PaymentsScene: React.FC<{ frame: number }> = ({ frame }) => {
  const coinSpin = interpolate(frame, [0, 136], [0, 720]);
  const moneyFlow = interpolate(frame, [0, 136], [0, 300]);

  return (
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
        <h1 style={{
          fontFamily,
          fontSize: 56,
          fontWeight: 700,
          color: 'white',
          margin: 0
        }}>
          Stripe Payments Ready
        </h1>
        <p style={{
          fontFamily,
          fontSize: 28,
          fontWeight: 400,
          color: 'white',
          opacity: 0.7,
          margin: '20px 0 0 0'
        }}>
          Start Earning From Day One
        </p>
      </div>
      <div style={{ marginTop: 50 }}>
        <svg width="550" height="320">
          <defs>
            <linearGradient id="cardGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={BRAND.secondary} />
              <stop offset="100%" stopColor={BRAND.primary} />
            </linearGradient>
            <filter id="moneyGlow">
              <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Credit card */}
          <rect x="80" y="120" width="160" height="100" rx="10" fill="url(#cardGradient)"
                filter="url(#moneyGlow)" />
          <rect x="90" y="135" width="30" height="20" rx="3" fill="gold" />
          <line x1="90" y1="170" x2="190" y2="170" stroke="white" strokeWidth="2" />
          <line x1="90" y1="180" x2="150" y2="180" stroke="white" strokeWidth="2" />
          
          {/* Arrow showing money flow */}
          <path d={`M260 170 Q${280 + Math.sin(frame * 0.1) * 10} 170 300 170`} 
                stroke={BRAND.primary} strokeWidth="6" fill="none"
                markerEnd="url(#moneyArrow)" />
          
          <defs>
            <marker id="moneyArrow" markerWidth="15" markerHeight="15" 
                    refX="12" refY="7.5" orient="auto">
              <polygon points="0 0, 15 7.5, 0 15" fill={BRAND.primary} />
            </marker>
          </defs>
          
          {/* Bank/wallet destination */}
          <rect x="320" y="120" width="120" height="100" rx="10" fill={BRAND.dark}
                stroke={BRAND.primary} strokeWidth="3" />
          <text x="380" y="160" textAnchor="middle" fill={BRAND.primary} fontSize="16">💰</text>
          <text x="380" y="180" textAnchor="middle" fill="white" fontSize="12">Your Bank</text>
          
          {/* Floating dollar signs */}
          {[...Array(8)].map((_, i) => {
            const floatY = 60 + Math.sin(frame * 0.08 + i) * 30;
            const opacity = 0.3 + Math.sin(frame * 0.1 + i * 0.5) * 0.3;
            
            return (
              <text key={i} x={100 + i * 50} y={floatY} fill={BRAND.primary} 
                    fontSize="24" opacity={opacity} fontWeight="bold">
                $
              </text>
            );
          })}
          
          {/* Spinning coins */}
          {[...Array(5)].map((_, i) => (
            <g key={i} transform={`translate(${350 + i * 30}, ${70}) rotate(${coinSpin + i * 72})`}>
              <ellipse cx="0" cy="0" rx="12" ry="8" fill="gold" opacity={0.8} />
              <text x="0" y="3" textAnchor="middle" fill={BRAND.dark} fontSize="10" fontWeight="bold">
                $
              </text>
            </g>
          ))}
          
          {/* Revenue counter */}
          <rect x="200" y="260" width="150" height="40" rx="20" fill={BRAND.dark} 
                stroke={BRAND.primary} strokeWidth="2" opacity={0.9} />
          <text x="275" y="275" textAnchor="middle" fill={BRAND.primary} fontSize="10">
            REVENUE
          </text>
          <text x="275" y="290" textAnchor="middle" fill="white" fontSize="16" fontWeight="bold">
            ${Math.floor(interpolate(frame, [0, 136], [0, 45000]))}
          </text>
          
          {/* Payment method icons */}
          <g opacity={0.7}>
            <rect x="460" y="140" width="60" height="35" rx="5" fill="#1a1f71" />
            <text x="490" y="160" textAnchor="middle" fill="white" fontSize="12">VISA</text>
            <rect x="460" y="180" width="60" height="35" rx="5" fill="#eb001b" />
            <text x="490" y="200" textAnchor="middle" fill="white" fontSize="10">MC</text>
          </g>
        </svg>
      </div>
    </div>
  );
};

const EmailsScene: React.FC<{ frame: number }> = ({ frame }) => {
  const emailSend = interpolate(frame, [0, 100], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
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
        <h1 style={{
          fontFamily,
          fontSize: 56,
          fontWeight: 700,
          color: 'white',
          margin: 0
        }}>
          Emails That Actually Send
        </h1>
        <p style={{
          fontFamily,
          fontSize: 28,
          fontWeight: 400,
          color: 'white',
          opacity: 0.7,
          margin: '20px 0 0 0'
        }}>
          Welcome emails, notifications, marketing
        </p>
      </div>
      <div style={{ marginTop: 50 }}>
        <svg width="600" height="350">
          <defs>
            <filter id="emailGlow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Email server/hub */}
          <rect x="250" y="150" width="100" height="80" rx="10" fill={BRAND.dark}
                stroke={BRAND.primary} strokeWidth="3" filter="url(#emailGlow)" />
          <text x="300" y="180" textAnchor="middle" fill={BRAND.primary} fontSize="16">📧</text>
          <text x="300" y="200" textAnchor="middle" fill="white" fontSize="12">Mail Hub</text>
          
          {/* Email paths radiating out */}
          {[
            { angle: -60, label: 'Welcome', color: BRAND.primary },
            { angle: 0, label: 'Alerts', color: BRAND.secondary },
            { angle: 60, label: 'Marketing', color: '#00FF88' },
            { angle: 120, label: 'Recovery', color: '#FF6B6B' },
            { angle: 180, label: 'Updates', color: '#4ECDC4' },
            { angle: -120, label: 'Invoice', color: '#FFE66D' }
          ].map((email, i) => {
            const angle = email.angle * Math.PI / 180;
            const startX = 300 + Math.cos(angle) * 50;
            const startY = 190 + Math.sin(angle) * 40;
            const endX = 300 + Math.cos(angle) * 200;
            const endY = 190 + Math.sin(angle) * 120;
            
            const progress = interpolate(frame, [i * 15, i * 15 + 50], [0, 1], { 
              extrapolateLeft: 'clamp', 
              extrapolateRight: 'clamp' 
            });
            
            const currentX = startX + (endX - startX) * progress;
            const currentY = startY + (endY - startY) * progress;
            
            return (
              <g key={i}>
                {/* Email path */}
                <line x1={startX} y1={startY} x2={endX} y2={endY} 
                      stroke={email.color} strokeWidth="2" opacity={0.3}
                      strokeDasharray="5,5" />
                
                {/* Moving email icon */}
                <g transform={`translate(${currentX}, ${currentY})`} opacity={progress}>
                  <rect x="-15" y="-10" width="30" height="20" rx="3" 
                        fill={email.color} stroke="white" strokeWidth="1" />
                  <path d="M-15,-10 L0,0 L15,-10" stroke="white" strokeWidth="1" fill="none" />
                </g>
                
                {/* Destination inbox */}
                <g opacity={progress}>
                  <rect x={endX - 20} y={endY - 15} width="40" height="30" rx="5" 
                        fill={BRAND.dark} stroke={email.color} strokeWidth="2" />
                  <text x={endX} y={endY + 20} textAnchor="middle" 
                        fill={email.color} fontSize="10">{email.label}</text>
                </g>
              </g>
            );
          })}
          
          {/* Success indicators */}
          {[...Array(4)].map((_, i) => {
            const showCheck = interpolate(frame, [80 + i * 10, 100 + i * 10], [0, 1], { 
              extrapolateLeft: 'clamp', 
              extrapolateRight: 'clamp' 
            });
            
            return (
              <g key={i} opacity={showCheck}>
                <circle cx={450 + i * 30} cy={100} r="12" fill="#00FF88" />
                <path d="M-5,0 L0,5 L8,-3" stroke="white" strokeWidth="2" fill="none"
                      transform={`translate(${450 + i * 30}, ${100})`} />
              </g>
            );
          })}
          
          {/* Delivery rate */}
          <rect x="200" y="300" width="200" height="30" rx="15" fill={BRAND.dark}
                stroke={BRAND.primary} strokeWidth="2" opacity={0.9} />
          <text x="300" y="320" textAnchor="middle" fill={BRAND.primary} fontSize="14" fontWeight="600">
            99.9% Delivery Rate ✓
          </text>
        </svg>
      </div>
    </div>
  );
};

const DatabaseScene: React.FC<{ frame: number }> = ({ frame }) => {
  const dataFlow = interpolate(frame, [0, 136], [0, 1]);
  
  return (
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
        <h1 style={{
          fontFamily,
          fontSize: 56,
          fontWeight: 700,
          color: 'white',
          margin: 0
        }}>
          Database Ready To Go
        </h1>
        <p style={{
          fontFamily,
          fontSize: 28,
          fontWeight: 400,
          color: 'white',
          opacity: 0.7,
          margin: '20px 0 0 0'
        }}>
          MongoDB & Supabase Support
        </p>
      </div>
      <div style={{ marginTop: 50 }}>
        <svg width="600" height="350">
          <defs>
            <filter id="dataGlow">
              <feGaussianBlur stdDeviation="5" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            <linearGradient id="dbGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={BRAND.secondary} />
              <stop offset="100%" stopColor={BRAND.primary} />
            </linearGradient>
          </defs>
          
          {/* Database cylinders */}
          <g transform="translate(150, 150)">
            <ellipse cx="0" cy="-30" rx="60" ry="15" fill="url(#dbGradient)" />
            <rect x="-60" y="-30" width="120" height="60" fill="url(#dbGradient)" />
            <ellipse cx="0" cy="30" rx="60" ry="15" fill="url(#dbGradient)" />
            <text x="0" y="50" textAnchor="middle" fill="white" fontSize="12">MongoDB</text>
          </g>
          
          <g transform="translate(450, 150)">
            <ellipse cx="0" cy="-30" rx="60" ry="15" fill={BRAND.secondary} />
            <rect x="-60" y="-30" width="120" height="60" fill={BRAND.secondary} />
            <ellipse cx="0" cy="30" rx="60" ry="15" fill={BRAND.secondary} />
            <text x="0" y="50" textAnchor="middle" fill="white" fontSize="12">Supabase</text>
          </g>
          
          {/* Central API hub */}
          <circle cx="300" cy="175" r="40" fill={BRAND.dark} stroke={BRAND.primary} 
                  strokeWidth="3" filter="url(#dataGlow)" />
          <text x="300" y="180" textAnchor="middle" fill={BRAND.primary} fontSize="16">API</text>
          
          {/* Data connections */}
          <line x1="210" y1="150" x2="260" y2="160" stroke={BRAND.primary} strokeWidth="4"
                strokeDasharray={`${dataFlow * 80} 80`} />
          <line x1="340" y1="160" x2="390" y2="150" stroke={BRAND.secondary} strokeWidth="4"
                strokeDasharray={`${dataFlow * 80} 80`} />
          
          {/* Data packets flowing */}
          {[...Array(6)].map((_, i) => {
            const packetFrame = (frame + i * 25) % 150;
            const progress1 = interpolate(packetFrame, [0, 75], [0, 1], { extrapolateRight: 'clamp' });
            const progress2 = interpolate(packetFrame, [75, 150], [0, 1], { extrapolateRight: 'clamp' });
            
            const x1 = 210 + progress1 * 50;
            const y1 = 150 + progress1 * 10;
            const x2 = 340 + progress2 * 50;
            const y2 = 160 - progress2 * 10;
            
            return (
              <g key={i}>
                <circle cx={x1} cy={y1} r="5" fill={BRAND.primary} opacity={progress1} />
                <circle cx={x2} cy={y2} r="5" fill={BRAND.secondary} opacity={progress2} />
              </g>
            );
          })}
          
          {/* Schema visualization */}
          <g transform="translate(300, 80)" opacity={0.6}>
            <rect x="-80" y="-30" width="160" height="60" rx="5" fill={BRAND.dark}
                  stroke={BRAND.secondary} strokeWidth="2" strokeDasharray="5,5" />
            <text x="0" y="-10" textAnchor="middle" fill="white" fontSize="12">Users Table</text>
            <text x="-60" y="5" fill={BRAND.secondary} fontSize="10">id | email | name</text>
            <text x="-60" y="15" fill={BRAND.secondary} fontSize="10">plans | created_at</text>
          </g>
          
          {/* Real-time indicator */}
          <g transform="translate(300, 270)">
            <circle cx="0" cy="0" r="8" fill="#00FF88" opacity={Math.sin(frame * 0.3) * 0.5 + 0.5} />
            <text x="0" y="20" textAnchor="middle" fill="#00FF88" fontSize="12">Real-time</text>
          </g>
          
          {/* Performance metrics */}
          <rect x="50" y="280" width="100" height="40" rx="5" fill={BRAND.dark}
                stroke={BRAND.primary} strokeWidth="1" opacity={0.8} />
          <text x="100" y="295" textAnchor="middle" fill={BRAND.primary} fontSize="10">Response</text>
          <text x="100" y="310" textAnchor="middle" fill="white" fontSize="14">
            {Math.floor(interpolate(frame, [0, 136], [150, 12]))}ms
          </text>
        </svg>
      </div>
    </div>
  );
};

const ProofScene: React.FC<{ frame: number }> = ({ frame }) => {
  const countUp = interpolate(frame, [0, 100], [0, 8000], { extrapolateRight: 'clamp' });
  const revenueCount = interpolate(frame, [0, 100], [0, 45000], { extrapolateRight: 'clamp' });
  
  return (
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
        <h1 style={{
          fontFamily,
          fontSize: 56,
          fontWeight: 700,
          color: 'white',
          margin: 0
        }}>
          Join 8,000+ Makers
        </h1>
        <p style={{
          fontFamily,
          fontSize: 28,
          fontWeight: 400,
          color: 'white',
          opacity: 0.7,
          margin: '20px 0 0 0'
        }}>
          Who chose to ship fast
        </p>
      </div>
      <div style={{ marginTop: 50 }}>
        <svg width="600" height="350">
          <defs>
            <filter id="statsGlow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Central testimonial */}
          <rect x="200" y="80" width="200" height="120" rx="15" fill={BRAND.dark}
                stroke={BRAND.primary} strokeWidth="2" filter="url(#statsGlow)" opacity={0.9} />
          <text x="300" y="110" textAnchor="middle" fill={BRAND.primary} fontSize="14" fontWeight="600">
            "From idea to $45k/month"
          </text>
          <text x="300" y="130" textAnchor="middle" fill="white" fontSize="12">
            "ShipFast helped me launch 16 startups
          </text>
          <text x="300" y="145" textAnchor="middle" fill="white" fontSize="12">
            in 2 years. The boilerplate saves
          </text>
          <text x="300" y="160" textAnchor="middle" fill="white" fontSize="12">
            weeks of development time."
          </text>
          <text x="300" y="185" textAnchor="middle" fill={BRAND.secondary} fontSize="12" fontWeight="600">
            - Marc, Founder
          </text>
          
          {/* User counter */}
          <rect x="100" y="230" width="150" height="60" rx="10" fill={BRAND.primary}
                filter="url(#statsGlow)" opacity={0.9} />
          <text x="175" y="250" textAnchor="middle" fill={BRAND.dark} fontSize="14" fontWeight="700">
            MAKERS
          </text>
          <text x="175" y="275" textAnchor="middle" fill={BRAND.dark} fontSize="24" fontWeight="bold">
            {Math.floor(countUp)}+
          </text>
          
          {/* Revenue display */}
          <rect x="350" y="230" width="150" height="60" rx="10" fill={BRAND.secondary}
                filter="url(#statsGlow)" opacity={0.9} />
          <text x="425" y="250" textAnchor="middle" fill="white" fontSize="14" fontWeight="700">
            REVENUE/MONTH
          </text>
          <text x="425" y="275" textAnchor="middle" fill="white" fontSize="20" fontWeight="bold">
            ${Math.floor(revenueCount).toLocaleString()}
          </text>
          
          {/* Success stories floating around */}
          {[
            { x: 80, y: 120, text: '🚀 Shipped in 3 days' },
            { x: 520, y: 120, text: '💰 First sale in week 1' },
            { x: 60, y: 180, text: '⚡ 10x faster launch' },
            { x: 540, y: 180, text: '📈 $10k+ monthly' }
          ].map((story, i) => {
            const showStory = interpolate(frame, [30 + i * 20, 60 + i * 20], [0, 1], { 
              extrapolateLeft: 'clamp', 
              extrapolateRight: 'clamp' 
            });
            const float = Math.sin(frame * 0.1 + i) * 5;
            
            return (
              <g key={i} opacity={showStory} transform={`translate(0, ${float})`}>
                <rect x={story.x - 40} y={story.y - 10} width="80" height="20" rx="10" 
                      fill={BRAND.dark} stroke={BRAND.secondary} strokeWidth="1" opacity={0.8} />
                <text x={story.x} y={story.y + 3} textAnchor="middle" fill="white" fontSize="10">
                  {story.text}
                </text>
              </g>
            );
          })}
          
          {/* Growth chart background */}
          <g opacity={0.3}>
            <path d="M50 320 Q150 300 250 280 Q350 260 550 240" 
                  stroke={BRAND.primary} strokeWidth="3" fill="none" />
            {[...Array(8)].map((_, i) => (
              <circle key={i} cx={50 + i * 70} cy={320 - i * 10} r="3" fill={BRAND.primary} />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
};

const CTAScene: React.FC<{ frame: number }> = ({ frame }) => {
  const buttonPulse = 1 + Math.sin(frame * 0.2) * 0.1;
  const urgencyBlink = Math.sin(frame * 0.4) * 0.5 + 0.5;
  
  return (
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
        <h1 style={{
          fontFamily,
          fontSize: 58,
          fontWeight: 700,
          color: 'white',
          margin: 0
        }}>
          Start Shipping Today
        </h1>
        <p style={{
          fontFamily,
          fontSize: 30,
          fontWeight: 400,
          color: 'white',
          opacity: 0.7,
          margin: '20px 0 0 0'
        }}>
          Your next startup awaits
        </p>
      </div>
      <div style={{ marginTop: 50 }}>
        <svg width="500" height="300">
          <defs>
            <filter id="buttonGlow">
              <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            <linearGradient id="ctaGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor={BRAND.primary} />
              <stop offset="100%" stopColor={BRAND.secondary} />
            </linearGradient>
          </defs>
          
          {/* Main CTA button */}
          <rect x="150" y="120" width="200" height="60" rx="30" fill="url(#ctaGradient)"
                filter="url(#buttonGlow)" transform={`scale(${buttonPulse})`} 
                style={{ transformOrigin: '250px 150px' }} />
          <text x="250" y="155" textAnchor="middle" fill="white" fontSize="18" fontWeight="bold">
            Get ShipFast Now
          </text>
          
          {/* Rocket launching from button */}
          <g transform={`translate(250, ${150 - interpolate(frame, [0, 136], [0, 100])})`}>
            <ellipse cx="0" cy="0" rx="15" ry="25" fill={BRAND.primary} />
            <circle cx="0" cy="-10" r="8" fill={BRAND.secondary} />
            <path d="M-15 20 Q-20 35 -10 45 Q0 30 0 25 Q0 30 10 45 Q20 35 15 20" 
                  fill="#ff6b35" opacity={0.8} />
          </g>
          
          {/* Countdown timer */}
          <rect x="100" y="220" width="300" height="40" rx="20" fill={BRAND.dark}
                stroke={BRAND.primary} strokeWidth="2" opacity={0.9} />
          <text x="250" y="235" textAnchor="middle" fill={BRAND.primary} fontSize="12">
            LIMITED TIME OFFER
          </text>
          <text x="250" y="250" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold"
                opacity={urgencyBlink}>
            Join the 8,000+ makers shipping fast
          </text>
          
          {/* Success indicators around CTA */}
          {[
            { x: 80, y: 100, icon: '⚡', label: 'Instant Setup' },
            { x: 420, y: 100, icon: '💰', label: 'Start Earning' },
            { x: 80, y: 200, icon: '🚀', label: 'Ship Fast' },
            { x: 420, y: 200, icon: '📈', label: 'Scale Easy' }
          ].map((benefit, i) => {
            const showBenefit = interpolate(frame, [20 + i * 15, 50 + i * 15], [0, 1], { 
              extrapolateLeft: 'clamp', 
              extrapolateRight: 'clamp' 
            });
            
            return (
              <g key={i} opacity={showBenefit}>
                <circle cx={benefit.x} cy={benefit.y} r="25" fill={BRAND.dark} 
                        stroke={BRAND.secondary} strokeWidth="2" />
                <text x={benefit.x} y={benefit.y + 5} textAnchor="middle" fontSize="16">
                  {benefit.icon}
                </text>
                <text x={benefit.x} y={benefit.y + 30} textAnchor="middle" fill="white" fontSize="10">
                  {benefit.label}
                </text>
              </g>
            );
          })}
          
          {/* Connecting lines to CTA */}
          {[
            { x1: 105, y1: 125, x2: 150, y2: 140 },
            { x1: 395, y1: 125, x2: 350, y2: 140 },
            { x1: 105, y1: 175, x2: 150, y2: 160 },
            { x1: 395, y1: 175, x2: 350, y2: 160 }
          ].map((line, i) => (
            <line key={i} x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2}
                  stroke={BRAND.secondary} strokeWidth="2" opacity={0.4} strokeDasharray="3,3" />
          ))}
        </svg>
      </div>
    </div>
  );
};

const OutroScene: React.FC<{ frame: number }> = ({ frame }) => {
  const logoScale = interpolate(frame, [0, 60], [0, 1], { extrapolateRight: 'clamp' });
  const drawProgress = interpolate(frame, [30, 100], [0, 1], { extrapolateRight: 'clamp' });
  
  return (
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
        <h1 style={{
          fontFamily,
          fontSize: 64,
          fontWeight: 700,
          color: 'white',
          margin: 0,
          transform: `scale(${logoScale})`,
          background: `linear-gradient(45deg, ${BRAND.primary}, ${BRAND.secondary})`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        }}>
          ShipFast
        </h1>
        <p style={{
          fontFamily,
          fontSize: 32,
          fontWeight: 400,
          color: 'white',
          opacity: 0.8,
          margin: '20px 0 0 0',
          transform: `scale(${logoScale})`
        }}>
          Ship Your Startup In Days, Not Weeks
        </p>
      </div>
      <div style={{ marginTop: 50 }}>
        <svg width="400" height="200" style={{ transform: `scale(${logoScale})` }}>
          <defs>
            <filter id="logoGlow">
              <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={BRAND.primary} />
              <stop offset="100%" stopColor={BRAND.secondary} />
            </linearGradient>
          </defs>
          
          {/* Animated logo drawing itself */}
          <g filter="url(#logoGlow)">
            {/* Ship hull */}
            <path d="M50 120 Q100 140 200 120 Q250 110 300 120 Q320 110 350 120 L350 100 Q300 90 200 100 Q100 110 50 100 Z"
                  fill="none" stroke="white" strokeWidth="4"
                  strokeDasharray="800" strokeDashoffset={800 * (1 - drawProgress)} />
            
            {/* Ship sail */}
            <path d="M200 100 Q220 60 240 40 Q220 50 200 80 Z"
                  fill="none" stroke={BRAND.primary} strokeWidth="3"
                  strokeDasharray="200" strokeDashoffset={200 * (1 - drawProgress)} />
            
            {/* Mast */}
            <line x1="200" y1="40" x2="200" y2="120" stroke="white" strokeWidth="3"
                  strokeDasharray="80" strokeDashoffset={80 * (1 - drawProgress)} />
            
            {/* Speed lines */}
            {[...Array(5)].map((_, i) => (
              <line key={i} x1={30 - i * 10} y1={110 + i * 5} x2={70 - i * 10} y2={110 + i * 5}
                    stroke={BRAND.secondary} strokeWidth="2" opacity={drawProgress} />
            ))}
            
            {/* Logo text underline */}
            <line x1="50" y1="160" x2="350" y2="160" stroke="url(#logoGradient)" strokeWidth="4"
                  strokeDasharray="300" strokeDashoffset={300 * (1 - drawProgress)} />
          </g>
          
          {/* Final sparkle effect */}
          {drawProgress > 0.8 && [...Array(6)].map((_, i) => {
            const sparkleOpacity = Math.sin((frame - 100) * 0.3 + i * 1.2) * 0.5 + 0.5;
            return (
              <g key={i} opacity={sparkleOpacity}>
                <path d="M0,-6 L1.5,0 L0,6 L-1.5,0 Z" fill={BRAND.primary}
                      transform={`translate(${80 + i * 50}, ${60 + Math.sin(i) * 20}) rotate(${frame * 2 + i * 60})`} />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

export default function ShipFastVideo() {
  const frame = useCurrentFrame();

  const scenes = [
    { component: HookScene, start: 0, duration: 136 },
    { component: ProblemScene, start: 136, duration: 136 },
    { component: IntroductionScene, start: 272, duration: 136 },
    { component: SolutionScene, start: 408, duration: 136 },
    { component: AuthenticationScene, start: 544, duration: 136 },
    { component: PaymentsScene, start: 680, duration: 136 },
    { component: EmailsScene, start: 816, duration: 136 },
    { component: DatabaseScene, start: 952, duration: 136 },
    { component: ProofScene, start: 1088, duration: 136 },
    { component: CTAScene, start: 1224, duration: 136 },
    { component: OutroScene, start: 1360, duration: 140 }
  ];

  return (
    <AbsoluteFill style={{ fontFamily }}>
      <ContinuousBackground />
      
      {scenes.map((scene, index) => {
        const SceneComponent = scene.component;
        return (
          <Scene key={index} startFrame={scene.start} duration={scene.duration}>
            <SceneComponent frame={frame - scene.start} />
          </Scene>
        );
      })}
    </AbsoluteFill>
  );
}