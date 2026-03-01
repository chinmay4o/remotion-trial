import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
  spring,
  useVideoConfig,
} from "remotion";

const BRAND = {
  name: "Superlinks - Turn Your Knowledge Into Income",
  primary: "rgb(245, 107, 61)",
  secondary: "rgb(9, 9, 11)",
  dark: "#0a0a0f",
  url: "https://www.superlinks.ai",
  fontHeading: "DM Sans",
};

export const DURATION = 1500; // 50 seconds at 30fps

const Scene1_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const textY = interpolate(frame, [10, 35], [25, 0], { extrapolateRight: 'clamp' });
  const svgOpacity = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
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
            fontSize: 64,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity,
            transform: `translateY(${textY}px)`
          }}>
            Your Knowledge Is Sitting There
          </div>
          <div style={{
            fontSize: 38,
            fontWeight: 400,
            fontFamily: BRAND.fontHeading,
            color: '#888888',
            marginTop: 16,
            opacity: interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' })
          }}>
            Untapped Potential Waiting To Earn
          </div>
        </div>

        <div style={{ marginTop: 50, opacity: svgOpacity }}>
          <svg width="300" height="200" viewBox="0 0 300 200">
            <defs>
              <filter id="glow1">
                <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                <feMerge> 
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/> 
                </feMerge>
              </filter>
            </defs>
            
            {/* Brain outline */}
            <path
              d="M100 80 C120 60, 180 60, 200 80 C210 90, 210 120, 200 140 C180 150, 120 150, 100 140 C90 120, 90 90, 100 80 Z"
              fill="none"
              stroke={BRAND.primary}
              strokeWidth="3"
              filter="url(#glow1)"
              strokeDasharray={interpolate(frame, [60, 120], [0, 400], { extrapolateRight: 'clamp' })}
              strokeDashoffset={interpolate(frame, [60, 120], [400, 0], { extrapolateRight: 'clamp' })}
            />
            
            {/* Synapses */}
            {[...Array(6)].map((_, i) => (
              <circle
                key={i}
                cx={120 + (i % 3) * 20}
                cy={100 + Math.floor(i / 3) * 20}
                r="3"
                fill={BRAND.primary}
                opacity={interpolate(frame, [80 + i * 5, 100 + i * 5], [0, 0.8], { extrapolateRight: 'clamp' })}
              />
            ))}

            {/* Floating knowledge symbols */}
            <g transform={`translate(0, ${interpolate(frame, [100, 130], [0, -10], { extrapolateRight: 'clamp' })})`}>
              <rect x="60" y="60" width="20" height="25" fill="none" stroke="white" strokeWidth="2" opacity="0.6" />
              <rect x="220" y="120" width="20" height="25" fill="none" stroke="white" strokeWidth="2" opacity="0.6" />
              <circle cx="250" cy="70" r="8" fill="none" stroke="white" strokeWidth="2" opacity="0.6" />
              <circle cx="40" cy="130" r="8" fill="none" stroke="white" strokeWidth="2" opacity="0.6" />
            </g>
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene2_Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const svgOpacity = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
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
            fontSize: 64,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity
          }}>
            But No Way To Monetize
          </div>
          <div style={{
            fontSize: 38,
            fontWeight: 400,
            fontFamily: BRAND.fontHeading,
            color: '#888888',
            marginTop: 16,
            opacity: interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' })
          }}>
            Technical Barriers Blocking Your Income
          </div>
        </div>

        <div style={{ marginTop: 50, opacity: svgOpacity }}>
          <svg width="400" height="200" viewBox="0 0 400 200">
            {/* Left side - Knowledge */}
            <g>
              <rect x="30" y="80" width="15" height="20" fill="none" stroke="white" strokeWidth="2" />
              <rect x="30" y="110" width="15" height="20" fill="none" stroke="white" strokeWidth="2" />
              <circle cx="70" cy="90" r="8" fill="none" stroke="white" strokeWidth="2" />
              <circle cx="70" cy="120" r="8" fill="none" stroke="white" strokeWidth="2" />
            </g>

            {/* Broken bridge */}
            <g>
              <path
                d="M100 100 L180 100"
                stroke="#666666"
                strokeWidth="3"
                strokeDasharray="10,5"
                opacity="0.5"
              />
              <path
                d="M220 100 L300 100"
                stroke="#666666"
                strokeWidth="3"
                strokeDasharray="10,5"
                opacity="0.5"
              />
              
              {/* Break symbol */}
              <g transform={`rotate(${interpolate(frame, [80, 120], [0, 15], { extrapolateRight: 'clamp' })}) translate(200, 100)`}>
                <path d="M-15 -15 L15 15 M-15 15 L15 -15" stroke="#ff4444" strokeWidth="4" />
              </g>
            </g>

            {/* Right side - Money */}
            <g>
              <text x="330" y="90" fill="#4ade80" fontSize="24" fontWeight="bold">$</text>
              <text x="330" y="120" fill="#4ade80" fontSize="24" fontWeight="bold">$</text>
              <text x="360" y="90" fill="#4ade80" fontSize="24" fontWeight="bold">$</text>
              <text x="360" y="120" fill="#4ade80" fontSize="24" fontWeight="bold">$</text>
            </g>
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene3_Solution: React.FC = () => {
  const frame = useCurrentFrame();
  const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const logoScale = interpolate(frame, [40, 80], [0, 1], { extrapolateRight: 'clamp' });
  const particleOpacity = interpolate(frame, [60, 100], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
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
            fontSize: 64,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity
          }}>
            Meet Superlinks
          </div>
          <div style={{
            fontSize: 38,
            fontWeight: 400,
            fontFamily: BRAND.fontHeading,
            color: '#888888',
            marginTop: 16,
            opacity: interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' })
          }}>
            Turn Knowledge Into Income
          </div>
        </div>

        <div style={{ marginTop: 50, transform: `scale(${logoScale})` }}>
          <svg width="300" height="200" viewBox="0 0 300 200">
            <defs>
              <filter id="glow2">
                <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Central logo circle */}
            <circle
              cx="150"
              cy="100"
              r="40"
              fill="none"
              stroke={BRAND.primary}
              strokeWidth="3"
              filter="url(#glow2)"
            />
            
            {/* Radiating lines */}
            {[...Array(8)].map((_, i) => {
              const angle = (i * 45) * Math.PI / 180;
              const x1 = 150 + Math.cos(angle) * 50;
              const y1 = 100 + Math.sin(angle) * 50;
              const x2 = 150 + Math.cos(angle) * 80;
              const y2 = 100 + Math.sin(angle) * 80;
              
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={BRAND.primary}
                  strokeWidth="2"
                  opacity={interpolate(frame, [60 + i * 3, 80 + i * 3], [0, 0.8], { extrapolateRight: 'clamp' })}
                />
              );
            })}

            {/* Connecting particles */}
            {[...Array(12)].map((_, i) => {
              const angle = (i * 30) * Math.PI / 180;
              const radius = 100 + Math.sin(frame * 0.1 + i) * 10;
              const x = 150 + Math.cos(angle) * radius;
              const y = 100 + Math.sin(angle) * radius;
              
              return (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="2"
                  fill={BRAND.primary}
                  opacity={particleOpacity * 0.6}
                />
              );
            })}
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene4_AIPower: React.FC = () => {
  const frame = useCurrentFrame();
  const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const svgOpacity = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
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
            fontSize: 64,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity
          }}>
            AI Creates Your Products
          </div>
          <div style={{
            fontSize: 38,
            fontWeight: 400,
            fontFamily: BRAND.fontHeading,
            color: '#888888',
            marginTop: 16,
            opacity: interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' })
          }}>
            Courses, PDFs, Toolkits - Instantly
          </div>
        </div>

        <div style={{ marginTop: 50, opacity: svgOpacity }}>
          <svg width="400" height="200" viewBox="0 0 400 200">
            {/* AI Brain */}
            <g>
              <circle cx="80" cy="100" r="30" fill="none" stroke={BRAND.primary} strokeWidth="3" />
              <path d="M65 85 Q80 75 95 85 M65 115 Q80 125 95 115" stroke={BRAND.primary} strokeWidth="2" fill="none" />
            </g>

            {/* Transformation arrow */}
            <path
              d="M120 100 L180 100"
              stroke="white"
              strokeWidth="2"
              markerEnd="url(#arrowhead)"
              strokeDasharray={interpolate(frame, [60, 100], [0, 60], { extrapolateRight: 'clamp' })}
              strokeDashoffset={interpolate(frame, [60, 100], [60, 0], { extrapolateRight: 'clamp' })}
            />

            <defs>
              <marker id="arrowhead" markerWidth="10" markerHeight="7" 
               refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="white" />
              </marker>
            </defs>

            {/* Product outputs */}
            <g transform={`translate(${interpolate(frame, [80, 120], [400, 220], { extrapolateRight: 'clamp' })}, 0)`}>
              {/* Course modules */}
              <rect x="0" y="60" width="40" height="20" fill="none" stroke="white" strokeWidth="2" />
              <rect x="45" y="60" width="40" height="20" fill="none" stroke="white" strokeWidth="2" />
              <rect x="90" y="60" width="40" height="20" fill="none" stroke="white" strokeWidth="2" />
              
              {/* PDF pages */}
              <rect x="20" y="100" width="30" height="40" fill="none" stroke="white" strokeWidth="2" />
              <rect x="55" y="100" width="30" height="40" fill="none" stroke="white" strokeWidth="2" />
              
              {/* Toolkit grid */}
              <g transform="translate(100, 120)">
                {[...Array(6)].map((_, i) => (
                  <rect
                    key={i}
                    x={(i % 3) * 15}
                    y={Math.floor(i / 3) * 15}
                    width="12"
                    height="12"
                    fill="none"
                    stroke="white"
                    strokeWidth="1"
                  />
                ))}
              </g>
            </g>
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene5_LandingPages: React.FC = () => {
  const frame = useCurrentFrame();
  const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const svgOpacity = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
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
            fontSize: 64,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity
          }}>
            Beautiful Landing Pages Built
          </div>
          <div style={{
            fontSize: 38,
            fontWeight: 400,
            fontFamily: BRAND.fontHeading,
            color: '#888888',
            marginTop: 16,
            opacity: interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' })
          }}>
            Link-In-Bio With Analytics
          </div>
        </div>

        <div style={{ marginTop: 50, opacity: svgOpacity }}>
          <svg width="300" height="300" viewBox="0 0 300 300">
            {/* Phone outline */}
            <rect x="100" y="50" width="100" height="180" rx="15" fill="none" stroke="white" strokeWidth="3" />
            
            {/* Building blocks animation */}
            {[...Array(5)].map((_, i) => (
              <rect
                key={i}
                x="110"
                y={70 + i * 25}
                width="80"
                height="20"
                fill="none"
                stroke={BRAND.primary}
                strokeWidth="2"
                opacity={interpolate(frame, [60 + i * 10, 80 + i * 10], [0, 1], { extrapolateRight: 'clamp' })}
                transform={`scale(${interpolate(frame, [60 + i * 10, 80 + i * 10], [0.5, 1], { extrapolateRight: 'clamp' })})`}
                style={{ transformOrigin: '150px ' + (80 + i * 25) + 'px' }}
              />
            ))}

            {/* Analytics chart */}
            <g transform="translate(220, 120)" opacity={interpolate(frame, [100, 130], [0, 1], { extrapolateRight: 'clamp' })}>
              <rect x="0" y="0" width="60" height="40" fill="none" stroke="white" strokeWidth="2" />
              {[...Array(4)].map((_, i) => (
                <rect
                  key={i}
                  x={5 + i * 12}
                  y={35 - (i + 1) * 6}
                  width="8"
                  height={(i + 1) * 6}
                  fill={BRAND.primary}
                  opacity="0.7"
                />
              ))}
            </g>
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene6_EmailAutomation: React.FC = () => {
  const frame = useCurrentFrame();
  const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const svgOpacity = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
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
            fontSize: 64,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity
          }}>
            Smart Email Campaigns Launch
          </div>
          <div style={{
            fontSize: 38,
            fontWeight: 400,
            fontFamily: BRAND.fontHeading,
            color: '#888888',
            marginTop: 16,
            opacity: interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' })
          }}>
            AI-Powered, Personalized Outreach
          </div>
        </div>

        <div style={{ marginTop: 50, opacity: svgOpacity }}>
          <svg width="400" height="200" viewBox="0 0 400 200">
            {/* Central hub */}
            <circle cx="200" cy="100" r="20" fill={BRAND.primary} opacity="0.3" />
            <circle cx="200" cy="100" r="15" fill="none" stroke={BRAND.primary} strokeWidth="2" />

            {/* Email flows */}
            {[...Array(5)].map((_, i) => {
              const angle = (i * 72 - 90) * Math.PI / 180;
              const targetX = 200 + Math.cos(angle) * 120;
              const targetY = 100 + Math.sin(angle) * 80;
              
              const progress = interpolate(frame, [60 + i * 8, 100 + i * 8], [0, 1], { extrapolateRight: 'clamp' });
              const emailX = 200 + (targetX - 200) * progress;
              const emailY = 100 + (targetY - 100) * progress;
              
              return (
                <g key={i}>
                  {/* Flow path */}
                  <path
                    d={`M200 100 L${targetX} ${targetY}`}
                    stroke="white"
                    strokeWidth="1"
                    strokeDasharray="3,3"
                    opacity="0.3"
                  />
                  
                  {/* Email envelope */}
                  <g transform={`translate(${emailX}, ${emailY})`}>
                    <rect x="-8" y="-5" width="16" height="10" fill="none" stroke="white" strokeWidth="1" />
                    <path d="M-8 -5 L0 2 L8 -5" stroke="white" strokeWidth="1" fill="none" />
                    
                    {/* AI customization indicator */}
                    <circle cx="6" cy="-8" r="2" fill={BRAND.primary} opacity={progress} />
                  </g>
                  
                  {/* User avatar */}
                  <circle
                    cx={targetX}
                    cy={targetY}
                    r="8"
                    fill="none"
                    stroke="white"
                    strokeWidth="1"
                    opacity={interpolate(frame, [80 + i * 8, 100 + i * 8], [0, 1], { extrapolateRight: 'clamp' })}
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene7_PaymentIntegration: React.FC = () => {
  const frame = useCurrentFrame();
  const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const svgOpacity = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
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
            fontSize: 64,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity
          }}>
            Payments Flow Automatically
          </div>
          <div style={{
            fontSize: 38,
            fontWeight: 400,
            fontFamily: BRAND.fontHeading,
            color: '#888888',
            marginTop: 16,
            opacity: interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' })
          }}>
            Razorpay Integration, Instant Revenue
          </div>
        </div>

        <div style={{ marginTop: 50, opacity: svgOpacity }}>
          <svg width="400" height="200" viewBox="0 0 400 200">
            {/* Credit cards */}
            <g>
              {[...Array(3)].map((_, i) => (
                <g key={i} transform={`translate(${50 + i * 15}, ${80 + i * 10})`}>
                  <rect
                    x="0"
                    y="0"
                    width="60"
                    height="35"
                    rx="5"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    opacity={interpolate(frame, [60 + i * 10, 80 + i * 10], [0, 1], { extrapolateRight: 'clamp' })}
                  />
                  <line x1="5" y1="10" x2="55" y2="10" stroke="white" strokeWidth="1" opacity="0.5" />
                </g>
              ))}
            </g>

            {/* Flow arrow */}
            <path
              d="M150 100 L220 100"
              stroke={BRAND.primary}
              strokeWidth="3"
              strokeDasharray={interpolate(frame, [80, 110], [0, 70], { extrapolateRight: 'clamp' })}
              strokeDashoffset={interpolate(frame, [80, 110], [70, 0], { extrapolateRight: 'clamp' })}
            />

            {/* Revenue dashboard */}
            <g transform="translate(250, 70)" opacity={interpolate(frame, [100, 130], [0, 1], { extrapolateRight: 'clamp' })}>
              <rect x="0" y="0" width="120" height="80" fill="none" stroke="white" strokeWidth="2" />
              <text x="10" y="20" fill="#4ade80" fontSize="14" fontWeight="bold">Revenue</text>
              
              {/* Counting numbers */}
              <text x="10" y="40" fill="#4ade80" fontSize="20" fontWeight="bold">
                ${Math.floor(interpolate(frame, [110, 130], [0, 9999], { extrapolateRight: 'clamp' }))}
              </text>
              
              {/* Mini chart bars */}
              {[...Array(5)].map((_, i) => (
                <rect
                  key={i}
                  x={10 + i * 15}
                  y={65 - (i + 1) * 3}
                  width="10"
                  height={(i + 1) * 3}
                  fill="#4ade80"
                  opacity="0.7"
                />
              ))}
            </g>
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene8_LaunchWorkflows: React.FC = () => {
  const frame = useCurrentFrame();
  const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const svgOpacity = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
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
            fontSize: 64,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity
          }}>
            Launch Playbooks Guide You
          </div>
          <div style={{
            fontSize: 38,
            fontWeight: 400,
            fontFamily: BRAND.fontHeading,
            color: '#888888',
            marginTop: 16,
            opacity: interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' })
          }}>
            From Idea To Profitable Income
          </div>
        </div>

        <div style={{ marginTop: 50, opacity: svgOpacity }}>
          <svg width="400" height="180" viewBox="0 0 400 180">
            {/* Rocket */}
            <g transform={`translate(${interpolate(frame, [60, 120], [50, 350], { extrapolateRight: 'clamp' })}, 90)`}>
              <polygon
                points="0,-20 -8,20 0,15 8,20"
                fill={BRAND.primary}
                stroke="white"
                strokeWidth="1"
              />
              {/* Flame trail */}
              <ellipse cx="-15" cy="15" rx="10" ry="5" fill="#ff6b3d" opacity="0.6" />
            </g>

            {/* Guided path */}
            <path
              d="M50 90 C100 70, 150 110, 200 90 C250 70, 300 110, 350 90"
              stroke="white"
              strokeWidth="2"
              strokeDasharray="5,5"
              fill="none"
              opacity="0.4"
            />

            {/* Checkpoints */}
            {[...Array(4)].map((_, i) => {
              const x = 100 + i * 80;
              const y = i % 2 === 0 ? 75 : 105;
              const isActive = frame > 80 + i * 15;
              
              return (
                <g key={i}>
                  <circle
                    cx={x}
                    cy={y}
                    r="8"
                    fill={isActive ? BRAND.primary : 'none'}
                    stroke="white"
                    strokeWidth="2"
                    opacity={isActive ? 1 : 0.3}
                  />
                  <circle
                    cx={x}
                    cy={y}
                    r="12"
                    fill="none"
                    stroke={BRAND.primary}
                    strokeWidth="1"
                    opacity={isActive ? 0.5 : 0}
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene9_Complete: React.FC = () => {
  const frame = useCurrentFrame();
  const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const svgOpacity = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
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
            fontSize: 64,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity
          }}>
            Everything In One Platform
          </div>
          <div style={{
            fontSize: 38,
            fontWeight: 400,
            fontFamily: BRAND.fontHeading,
            color: '#888888',
            marginTop: 16,
            opacity: interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' })
          }}>
            No Coding, No Complexity
          </div>
        </div>

        <div style={{ marginTop: 50, opacity: svgOpacity }}>
          <svg width="300" height="300" viewBox="0 0 300 300">
            {/* Central platform */}
            <rect
              x="125"
              y="125"
              width="50"
              height="50"
              fill={BRAND.primary}
              opacity="0.3"
              rx="10"
              transform={`scale(${interpolate(frame, [100, 130], [0, 1], { extrapolateRight: 'clamp' })})`}
              style={{ transformOrigin: '150px 150px' }}
            />

            {/* Orbiting features */}
            {[
              { icon: 'AI', angle: 0 },
              { icon: 'WEB', angle: 45 },
              { icon: '📧', angle: 90 },
              { icon: '$', angle: 135 },
              { icon: '🚀', angle: 180 },
              { icon: '📊', angle: 225 },
              { icon: '📱', angle: 270 },
              { icon: '🎯', angle: 315 }
            ].map((feature, i) => {
              const angle = (feature.angle + frame * 0.5) * Math.PI / 180;
              const radius = 80;
              const x = 150 + Math.cos(angle) * radius;
              const y = 150 + Math.sin(angle) * radius;
              
              return (
                <g key={i} opacity={interpolate(frame, [60 + i * 5, 80 + i * 5], [0, 1], { extrapolateRight: 'clamp' })}>
                  <circle cx={x} cy={y} r="15" fill="none" stroke="white" strokeWidth="2" />
                  <text x={x} y={y + 4} textAnchor="middle" fill="white" fontSize="12">
                    {feature.icon === 'AI' ? 'AI' : feature.icon === 'WEB' ? 'WEB' : feature.icon === '$' ? '$' : '•'}
                  </text>
                  
                  {/* Connection lines */}
                  <line
                    x1={x}
                    y1={y}
                    x2={150}
                    y2={150}
                    stroke="white"
                    strokeWidth="1"
                    strokeDasharray="2,2"
                    opacity="0.3"
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene10_Revenue: React.FC = () => {
  const frame = useCurrentFrame();
  const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const svgOpacity = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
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
            fontSize: 64,
            fontWeight: 700,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity
          }}>
            Start Earning Within Minutes
          </div>
          <div style={{
            fontSize: 38,
            fontWeight: 400,
            fontFamily: BRAND.fontHeading,
            color: '#888888',
            marginTop: 16,
            opacity: interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' })
          }}>
            Join Successful Knowledge Creators
          </div>
        </div>

        <div style={{ marginTop: 50, opacity: svgOpacity }}>
          <svg width="300" height="200" viewBox="0 0 300 200">
            {/* Timer countdown */}
            <g transform="translate(150, 80)">
              <circle cx="0" cy="0" r="40" fill="none" stroke="white" strokeWidth="3" />
              
              {/* Clock face */}
              <line x1="0" y1="0" x2="0" y2="-25" stroke={BRAND.primary} strokeWidth="3" />
              <line
                x1="0"
                y1="0"
                x2={15 * Math.cos((frame * 6) * Math.PI / 180)}
                y2={15 * Math.sin((frame * 6) * Math.PI / 180)}
                stroke="white"
                strokeWidth="2"
              />
              
              {/* Countdown text */}
              <text x="0" y="60" textAnchor="middle" fill="white" fontSize="16">
                {Math.max(0, Math.floor(interpolate(frame, [60, 100], [60, 0], { extrapolateRight: 'clamp' })))}s
              </text>
            </g>

            {/* Explosion effect */}
            {frame > 100 && (
              <g>
                {[...Array(8)].map((_, i) => {
                  const angle = i * 45 * Math.PI / 180;
                  const distance = interpolate(frame, [100, 130], [0, 80], { extrapolateRight: 'clamp' });
                  const x = 150 + Math.cos(angle) * distance;
                  const y = 80 + Math.sin(angle) * distance;
                  
                  return (
                    <g key={i}>
                      <text x={x} y={y} textAnchor="middle" fill="#4ade80" fontSize="20">$</text>
                      <circle cx={x} cy={y} r="3" fill="#4ade80" opacity="0.5" />
                    </g>
                  );
                })}
              </g>
            )}
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Scene11_BrandFinale: React.FC = () => {
  const frame = useCurrentFrame();
  const textOpacity = interpolate(frame, [10, 35], [0, 1], { extrapolateRight: 'clamp' });
  const logoOpacity = interpolate(frame, [40, 70], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.dark }}>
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
            fontSize: 72,
            fontWeight: 800,
            fontFamily: BRAND.fontHeading,
            color: '#ffffff',
            opacity: textOpacity
          }}>
            Superlinks
          </div>
          <div style={{
            fontSize: 42,
            fontWeight: 400,
            fontFamily: BRAND.fontHeading,
            color: BRAND.primary,
            marginTop: 16,
            opacity: interpolate(frame, [30, 55], [0, 1], { extrapolateRight: 'clamp' })
          }}>
            Turn Knowledge Into Income
          </div>
          <div style={{
            fontSize: 28,
            fontWeight: 400,
            fontFamily: BRAND.fontHeading,
            color: '#888888',
            marginTop: 32,
            opacity: interpolate(frame, [70, 100], [0, 1], { extrapolateRight: 'clamp' })
          }}>
            www.superlinks.ai
          </div>
        </div>

        <div style={{ marginTop: 60, opacity: logoOpacity }}>
          <svg width="200" height="120" viewBox="0 0 200 120">
            {/* Geometric pattern */}
            <defs>
              <filter id="finalGlow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Central diamond */}
            <polygon
              points="100,30 130,60 100,90 70,60"
              fill="none"
              stroke={BRAND.primary}
              strokeWidth="2"
              filter="url(#finalGlow)"
            />

            {/* Connecting lines */}
            {[...Array(4)].map((_, i) => {
              const angle = (i * 90) * Math.PI / 180;
              const x1 = 100 + Math.cos(angle) * 20;
              const y1 = 60 + Math.sin(angle) * 20;
              const x2 = 100 + Math.cos(angle) * 40;
              const y2 = 60 + Math.sin(angle) * 40;
              
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="white"
                  strokeWidth="1"
                  opacity="0.6"
                />
              );
            })}

            {/* Corner accents */}
            <circle cx="30" cy="30" r="2" fill={BRAND.primary} opacity="0.5" />
            <circle cx="170" cy="30" r="2" fill={BRAND.primary} opacity="0.5" />
            <circle cx="30" cy="90" r="2" fill={BRAND.primary} opacity="0.5" />
            <circle cx="170" cy="90" r="2" fill={BRAND.primary} opacity="0.5" />
          </svg>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SuperlinksVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={136}>
        <Scene1_Hook />
      </Sequence>
      <Sequence from={136} durationInFrames={136}>
        <Scene2_Problem />
      </Sequence>
      <Sequence from={272} durationInFrames={136}>
        <Scene3_Solution />
      </Sequence>
      <Sequence from={408} durationInFrames={136}>
        <Scene4_AIPower />
      </Sequence>
      <Sequence from={544} durationInFrames={136}>
        <Scene5_LandingPages />
      </Sequence>
      <Sequence from={680} durationInFrames={136}>
        <Scene6_EmailAutomation />
      </Sequence>
      <Sequence from={816} durationInFrames={136}>
        <Scene7_PaymentIntegration />
      </Sequence>
      <Sequence from={952} durationInFrames={136}>
        <Scene8_LaunchWorkflows />
      </Sequence>
      <Sequence from={1088} durationInFrames={136}>
        <Scene9_Complete />
      </Sequence>
      <Sequence from={1224} durationInFrames={136}>
        <Scene10_Revenue />
      </Sequence>
      <Sequence from={1360} durationInFrames={140}>
        <Scene11_BrandFinale />
      </Sequence>
    </AbsoluteFill>
  );
};

export default SuperlinksVideo;