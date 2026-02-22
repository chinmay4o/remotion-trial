import React, { useMemo } from "react";
import {
  AbsoluteFill,
  Sequence,
  useCurrentFrame,
  interpolate,
  Img,
  staticFile,
  spring,
  useVideoConfig,
} from "remotion";
import {
  Search,
} from "lucide-react";
import {
  PhoneFrame,
  BrowserFrame,
  GlassCard,
} from "../SuperlinksTurnYourKnowledgeIntoIncome/PremiumComponents";

// Import ReactBits animated text components
import {
  BlurText,
  GlitchText,
  RotatingText,
  SplitText,
  WaveText,
} from "../components/ReactBits";

// --- DYNAMIC BRAND DATA ---
const BRAND = {
  name: "Instantly.ai",
  tagline: "Find, Contact & Close Your Ideal Clients",
  url: "instantly.ai",
  colors: {
    primary: "#6366F1",
    secondary: "rgb(9, 9, 11)",
    text: "rgb(250, 250, 250)",
    accent: "#14B8A6",
  }
};

// --- SHARED UI SYSTEMS ---

const BackgroundGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const move = (frame * 0.4) % 40;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", opacity: 0.05 }}>
      <svg width="100%" height="100%">
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse" x={move} y={move}>
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </AbsoluteFill>
  );
};

const AmbientParticles: React.FC = () => {
  const frame = useCurrentFrame();
  const particles = useMemo(() => {
    return new Array(80).fill(0).map((_, i) => ({
      x: (i * 1.25) % 100,
      y: (i * 1.5) % 100,
      speed: 0.08 + (i % 5) * 0.04,
      size: 1 + (i % 3),
      opacity: 0.04 + (i % 3) * 0.02,
    }));
  }, []);

  return (
    <AbsoluteFill style={{ overflow: "hidden", pointerEvents: "none" }}>
      {particles.map((p, i) => (
        <div key={i} style={{
          position: "absolute",
          left: `${p.x}%`,
          top: `${(p.y - frame * p.speed + 100) % 100}%`,
          width: p.size,
          height: p.size,
          background: i % 2 === 0 ? "white" : BRAND.colors.primary,
          borderRadius: "50%",
          opacity: p.opacity,
          boxShadow: `0 0 10px ${i % 2 === 0 ? "white" : BRAND.colors.primary}`,
        }} />
      ))}
    </AbsoluteFill>
  );
};

const RotatingBackgroundTexture: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: 0.04, pointerEvents: 'none', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: -100, right: -100, transform: 'rotate(15deg)' }}>
        <RotatingText
          texts={["COLD EMAIL", "LEAD GEN", "AUTO WARMUP", "CRM SYNC"]}
          frame={frame}
          rotationInterval={6000} // Extra slow
          style={{ fontSize: 240, fontWeight: 900, color: 'white', letterSpacing: '0.1em' }}
        />
      </div>
      <div style={{ position: 'absolute', bottom: -100, left: -100, transform: 'rotate(-15deg)' }}>
        <RotatingText
          texts={["AI SOURCING", "SCALE FAST", "DELIVERABILITY", "UNLIMITED"]}
          frame={frame}
          rotationInterval={7500} // Extra slow
          style={{ fontSize: 240, fontWeight: 900, color: BRAND.colors.primary, letterSpacing: '0.1em' }}
        />
      </div>
    </AbsoluteFill>
  );
};

const MorphingStream: React.FC = () => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [400, 600, 2600, 2800], [0, 1, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const points = 25;
  const path = [...Array(points)].map((_, i) => {
    const t = i / (points - 1);
    let x = t * 1920;
    let y = 980 + Math.sin(frame * 0.02 + i * 0.5) * 40;
    if (progress > 0) {
      const angle = t * Math.PI * 2;
      const targetX = 960 + Math.cos(angle) * 450;
      const targetY = 540 + Math.sin(angle) * 450;
      x = interpolate(progress, [0, 1], [x, targetX]);
      y = interpolate(progress, [0, 1], [y, targetY]);
    }
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="1920" height="1080">
        <path d={path} fill="none" stroke={BRAND.colors.primary} strokeWidth="2" opacity="0.2" />
      </svg>
    </AbsoluteFill>
  );
};

const SceneWrapper: React.FC<{ children: React.ReactNode; bg?: string; showTexture?: boolean }> = ({ children, bg = BRAND.colors.secondary, showTexture = true }) => {
  const frame = useCurrentFrame();
  const driftScale = 1 + (frame * 0.0001);
  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden", fontFamily: "Outfit, sans-serif" }}>
      <AbsoluteFill style={{ transform: `scale(${driftScale})` }}>
        <BackgroundGrid />
        <AmbientParticles />
        <MorphingStream />
        {showTexture && <RotatingBackgroundTexture />}
      </AbsoluteFill>
      <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: "0 150px" }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const MotionContent: React.FC<{ children: React.ReactNode; frame: number; duration: number }> = ({ children, frame, duration }) => {
  const { fps } = useVideoConfig();

  const entry = spring({
    frame,
    fps,
    config: { stiffness: 100, damping: 12 },
  });

  const opacity = interpolate(entry, [0, 1], [0, 1]);
  const scale = interpolate(entry, [0, 1], [0.8, 1]);

  return (
    <div style={{
      opacity,
      transform: `scale(${scale})`,
      width: '100%',
      height: '100%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      {children}
    </div>
  );
};

const SearchBarAnimation: React.FC<{ frame: number }> = ({ frame }) => {
  const text = "CEOs in SaaS Companies";
  const visibleChars = Math.floor(interpolate(frame, [10, 40], [0, text.length], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const cursorOpacity = Math.round(frame / 10) % 2;

  return (
    <div style={{ background: 'rgba(255,255,255,0.05)', padding: '30px 60px', borderRadius: 100, border: '2px solid rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', gap: 20, width: 850 }}>
      <Search size={40} color={BRAND.colors.primary} />
      <div style={{ color: 'white', fontSize: 40, fontWeight: 500, fontFamily: 'Outfit, sans-serif' }}>
        {text.slice(0, visibleChars)}
        {frame < 60 && <span style={{ opacity: cursorOpacity, borderRight: '3px solid #6366F1', marginLeft: 5 }}>&nbsp;</span>}
      </div>
    </div>
  );
};

// --- COMPONENT ASSEMBLY ---

export const InstantlyaiSalesEngagementLeadIntelligence: React.FC = () => {
  const Scene: React.FC<{ children: React.ReactNode; bg?: string; from: number; duration: number }> = ({ children, bg, from, duration }) => (
    <Sequence from={from} durationInFrames={duration}>
      <SceneWrapper bg={bg}>
        <MotionContent frame={useCurrentFrame()} duration={duration}>
          {children}
        </MotionContent>
      </SceneWrapper>
    </Sequence>
  );

  // AnimatedScene - passes frame to children for frame-based animations
  // Optimized to provide RELATIVE frame for scene-relative animations
  const AnimatedScene: React.FC<{ children: (frame: number) => React.ReactNode; bg?: string; from: number; duration: number }> = ({ children, bg, from, duration }) => {
    return (
      <Sequence from={from} durationInFrames={duration}>
        <AnimatedSceneInner bg={bg}>
          {children}
        </AnimatedSceneInner>
      </Sequence>
    );
  };

  const AnimatedSceneInner: React.FC<{ children: (frame: number) => React.ReactNode; bg?: string }> = ({ children, bg }) => {
    const frame = useCurrentFrame();
    return (
      <SceneWrapper bg={bg}>
        {children(frame)}
      </SceneWrapper>
    );
  };

  return (
    <AbsoluteFill>
      {/* ===== ACT 1: PROBLEM HOOKS (0-225) ===== */}

      {/* Scene 1: Opening hook - FIXED PACING & NO FOREGROUND ROTATION */}
      <Scene from={0} duration={150}>
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
          <BlurText
            text="Struggling to scale"
            delay={50}
            animateBy="words"
            direction="top"
            style={{ fontSize: 90, fontWeight: 900, color: "white" }}
          />
          <SplitText
            text="OUTREACH?"
            style={{ fontSize: 110, fontWeight: 900, color: BRAND.colors.primary }}
            duration={1.2}
            stagger={0.1}
          />
        </div>
      </Scene>

      {/* Scene 2: 100 - 220 */}
      <AnimatedScene from={100} duration={120}>
        {(frame) => (
          <div style={{ transform: "rotate(-2deg)" }}>
            <GlitchText
              text="LEADS ARE DRY!"
              frame={frame}
              glitchIntensity={8}
              glitchSpeed={4}
              style={{ fontSize: 150, fontWeight: 900, color: "#EF4444" }}
            />
          </div>
        )}
      </AnimatedScene>

      {/* Scene 3: 200 - 320 */}
      <AnimatedScene from={200} duration={120} bg="#EF4444">
        {(frame) => (
          <GlitchText
            text="Spam filters are killing you."
            frame={frame}
            glitchIntensity={5}
            style={{ fontSize: 75, fontWeight: 900, color: BRAND.colors.secondary }}
          />
        )}
      </AnimatedScene>

      {/* ===== ACT 2: SEARCH INTRO (300 - 420) ===== */}
      <Scene from={300} duration={120}>
        <SearchBarAnimation frame={useCurrentFrame()} />
      </Scene>

      {/* ===== ACT 3: THE SOLUTION (400 - 1000) ===== */}

      {/* Scene 5 (Instantly.ai Brand Reveal): 430 - 550 */}
      <AnimatedScene from={430} duration={120}>
        {(frame) => (
          <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{
              position: 'absolute',
              width: 800,
              height: 400,
              background: `radial-gradient(circle, ${BRAND.colors.primary}33 0%, transparent 70%)`,
              filter: 'blur(60px)',
              transform: `scale(${1 + Math.sin(frame * 0.05) * 0.1})`
            }} />
            <GlassCard style={{ padding: '80px 120px', border: '1px solid rgba(255,255,255,0.2)' }}>
              <BlurText
                text="Instantly.ai"
                delay={100}
                style={{
                  fontSize: 160,
                  fontWeight: 900,
                  background: 'linear-gradient(to right, #6366F1, #A855F7, #EC4899)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              />
            </GlassCard>
          </div>
        )}
      </AnimatedScene>

      {/* Scene 6: 500 - 620 */}
      <AnimatedScene from={500} duration={120} bg="white">
        {(frame) => (
          <BlurText
            text="What if you could..."
            delay={80}
            animateBy="words"
            style={{ fontSize: 90, color: "black", fontWeight: 700 }}
          />
        )}
      </AnimatedScene>

      {/* Scene 7: 600 - 720 */}
      <AnimatedScene from={600} duration={120} bg={BRAND.colors.primary}>
        {(frame) => (
          <WaveText
            text="SPOT"
            frame={frame}
            waveHeight={15}
            waveSpeed={0.2}
            style={{ fontSize: 250, fontWeight: 900, color: "white" }}
          />
        )}
      </AnimatedScene>

      {/* Scene 8: 700 - 820 */}
      <AnimatedScene from={700} duration={120}>
        {(frame) => (
          <div style={{ textAlign: 'center' }}>
            <SplitText
              text="Your ideal leads in seconds."
              style={{ fontSize: 90, fontWeight: 900, color: BRAND.colors.accent }}
              duration={1.2}
            />
          </div>
        )}
      </AnimatedScene>

      {/* Scene 9 (Automate): 800 - 1000 */}
      <AnimatedScene from={800} duration={200} bg="white">
        {(frame) => (
          <SplitText
            text="Automate with surgical precision."
            style={{ fontSize: 75, fontWeight: 900, color: "black", textAlign: 'center' }}
            splitType="words"
            duration={1.2}
            stagger={0.10}
          />
        )}
      </AnimatedScene>

      {/* ===== ACT 4: PLATFORM REVEAL (980 - 1300) ===== */}

      {/* Scene 10: 980 - 1100 */}
      <AnimatedScene from={980} duration={120} bg={BRAND.colors.primary}>
        {(frame) => (
          <BlurText
            text="Meet Instantly.ai"
            delay={80}
            style={{ fontSize: 130, fontWeight: 900, color: "white" }}
          />
        )}
      </AnimatedScene>

      {/* Scene 11: 1080 - 1200 */}
      <Scene from={1080} duration={120}>
        <BrowserFrame title="instantly.ai | Lead Intelligence">
          <Img src={staticFile("/screenshots/instantly-hero.png")} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 12 }} />
        </BrowserFrame>
      </Scene>

      {/* Scene 12: 1180 - 1300 */}
      <AnimatedScene from={1180} duration={120}>
        {(frame) => (
          <SplitText
            text="Find & Close Your Ideal Clients"
            style={{ fontSize: 85, color: "white", fontWeight: 700 }}
            duration={1.2}
            stagger={0.06}
          />
        )}
      </AnimatedScene>

      {/* ===== ACT 5: CORE FEATURES (1280 - 2020) ===== */}

      {/* Scene 13: 1280 - 1400 */}
      <AnimatedScene from={1280} duration={120}>
        {(frame) => (
          <GlassCard style={{ width: 1100, padding: 80 }}>
            <GlitchText
              text="Unlimited Email Accounts"
              frame={frame}
              glitchIntensity={3}
              glitchSpeed={2}
              glitchColor1={BRAND.colors.primary}
              glitchColor2="#8B5CF6"
              style={{ fontSize: 90, fontWeight: 900, color: BRAND.colors.primary }}
            />
          </GlassCard>
        )}
      </AnimatedScene>

      {/* Scene 14: 1380 - 1500 */}
      <Scene from={1380} duration={120}>
        <PhoneFrame>
          <AbsoluteFill style={{ background: "#09090b", padding: 40, paddingTop: 100 }}>
            <div style={{ color: BRAND.colors.primary, fontSize: 36, fontWeight: 900 }}>Lead Finder</div>
            <div style={{ color: "white", fontSize: 24, marginTop: 20 }}>Find anyone, anywhere.</div>
            <div style={{ marginTop: 40, height: 2, background: BRAND.colors.primary, opacity: 0.3 }} />
            {[1, 2, 3].map(i => (<div key={i} style={{ height: 60, background: "rgba(255,255,255,0.05)", borderRadius: 12, marginTop: 15 }} />))}
          </AbsoluteFill>
        </PhoneFrame>
      </Scene>

      {/* Scene 15: 1480 - 1600 */}
      <AnimatedScene from={1480} duration={120}>
        {(frame) => (
          <GlitchText
            text="Automated Sending Rotation"
            frame={frame}
            glitchIntensity={4}
            style={{ fontSize: 90, fontWeight: 900, color: BRAND.colors.primary }}
          />
        )}
      </AnimatedScene>

      {/* Scene 16: 1580 - 1700 */}
      <AnimatedScene from={1580} duration={120}>
        {(frame) => (
          <GlassCard style={{ padding: 80 }}>
            <BlurText
              text="Deliverability Network"
              delay={70}
              animateBy="words"
              style={{ fontSize: 80, fontWeight: 900, color: "white" }}
            />
          </GlassCard>
        )}
      </AnimatedScene>

      {/* Scene 17: 1680 - 1800 */}
      <AnimatedScene from={1680} duration={120} bg={BRAND.colors.accent}>
        {(frame) => (
          <BlurText
            text="AI-Powered Inbox Manager"
            style={{ fontSize: 85, fontWeight: 900, color: 'white' }}
          />
        )}
      </AnimatedScene>

      {/* Scene 18: 1780 - 1900 */}
      <Scene from={1780} duration={120}>
        <BrowserFrame title="Campaign Analytics">
          <div style={{ padding: 40, textAlign: "center" }}>
            <div style={{ fontSize: 70, fontWeight: 900, color: BRAND.colors.primary }}>Pipeline Analytics</div>
            <div style={{ fontSize: 32, color: "white", marginTop: 20 }}>Everything in real-time.</div>
          </div>
        </BrowserFrame>
      </Scene>

      {/* Scene 19: 1880 - 2000 */}
      <AnimatedScene from={1880} duration={120}>
        {(frame) => (
          <SplitText
            text="600+ Templates & SOPs"
            style={{ fontSize: 100, color: BRAND.colors.primary, fontWeight: 800 }}
            duration={1.5}
            stagger={0.08}
          />
        )}
      </AnimatedScene>

      {/* ===== ACT 6: ADDITIONAL VALUE (2000 - 3120) ===== */}

      {/* Scene 20: 2000 - 2120 */}
      <AnimatedScene from={2000} duration={120} bg="white">
        {(frame) => (
          <>
            <BlurText
              text="One-Click CRM Sync."
              style={{ fontSize: 90, color: BRAND.colors.primary, fontWeight: 900 }}
            />
          </>
        )}
      </AnimatedScene>

      {/* Scene 21: 2100 - 2220 */}
      <AnimatedScene from={2100} duration={120}>
        {(frame) => (
          <BlurText
            text="Unified Inbox Magic."
            delay={80}
            animateBy="words"
            style={{ fontSize: 80, color: 'white' }}
          />
        )}
      </AnimatedScene>

      {/* Scene 22: 2200 - 2320 */}
      <AnimatedScene from={2200} duration={120} bg={BRAND.colors.accent}>
        {(frame) => (
          <WaveText
            text="Inbox Warmup Included."
            frame={frame}
            waveHeight={8}
            waveSpeed={0.15}
            style={{ fontSize: 75, color: 'white', fontWeight: 800 }}
          />
        )}
      </AnimatedScene>

      {/* Scene 23: 2300 - 2420 */}
      <AnimatedScene from={2300} duration={120}>
        {(frame) => (
          <GlassCard style={{ padding: 60 }}>
            <SplitText
              text="Verified Lead Data."
              style={{ fontSize: 80, color: BRAND.colors.primary, fontWeight: 900 }}
              splitType="words"
              duration={0.8}
              stagger={0.1}
            />
          </GlassCard>
        )}
      </AnimatedScene>

      {/* Scene 24: 2400 - 2520 */}
      <AnimatedScene from={2400} duration={120}>
        {(frame) => (
          <GlitchText
            text="Scaling to the Moon."
            frame={frame}
            glitchIntensity={4}
            style={{ fontSize: 95, fontWeight: 900, color: 'white' }}
          />
        )}
      </AnimatedScene>

      {/* Scene 25: 2500 - 2620 */}
      <AnimatedScene from={2500} duration={120} bg={BRAND.colors.primary}>
        {(frame) => (
          <GlitchText
            text="B2B Lead Intelligence."
            frame={frame}
            glitchIntensity={3}
            style={{ fontSize: 90, fontWeight: 900, color: 'black' }}
          />
        )}
      </AnimatedScene>

      {/* Scene 26: 2600 - 2720 */}
      <AnimatedScene from={2600} duration={120}>
        {(frame) => (
          <SplitText
            text="Find: CMOs in London."
            style={{ fontSize: 80, color: BRAND.colors.primary, fontWeight: 700 }}
            duration={1.2}
          />
        )}
      </AnimatedScene>

      {/* Scene 27: 2700 - 2820 */}
      <AnimatedScene from={2700} duration={120}>
        {(frame) => (
          <GlassCard style={{ padding: 60 }}>
            <BlurText
              text="Infinite Scalability."
              delay={90}
              style={{
                fontSize: 90,
                fontWeight: 900,
                background: 'linear-gradient(to right, #6366F1, #A855F7, #EC4899)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            />
          </GlassCard>
        )}
      </AnimatedScene>

      {/* Scene 28: 2800 - 2920 */}
      <AnimatedScene from={2800} duration={120} bg="#FFF">
        {(frame) => (
          <SplitText
            text="Trust the #1 Platform."
            style={{ fontSize: 90, color: BRAND.colors.primary, fontWeight: 900 }}
            duration={1.2}
          />
        )}
      </AnimatedScene>

      {/* Scene 29: 2900 - 3020 */}
      <AnimatedScene from={2900} duration={120}>
        {(frame) => (
          <BlurText
            text="Automated Sequences."
            delay={60}
            animateBy="words"
            direction="top"
            style={{ fontSize: 80, color: BRAND.colors.accent, fontWeight: 700 }}
          />
        )}
      </AnimatedScene>

      {/* Scene 30: 3000 - 3120 */}
      <AnimatedScene from={3000} duration={120} bg={BRAND.colors.primary}>
        {(frame) => (
          <SplitText
            text="Close More Deals."
            style={{ fontSize: 120, color: 'white', fontWeight: 900 }}
            duration={1.5}
            stagger={0.1}
          />
        )}
      </AnimatedScene>

      {/* ===== ACT 7: PROOF & CTA (3100 - 4100) ===== */}

      {/* Scene 31: 3100 - 3220 */}
      <AnimatedScene from={3100} duration={120}>
        {(frame) => {
          const count = Math.floor(interpolate(frame, [10, 60], [0, 20000], { extrapolateRight: 'clamp' }));
          return (
            <div style={{ width: "100%", textAlign: "center" }}>
              <div style={{ fontSize: 140, fontWeight: 900, color: BRAND.colors.primary }}>
                {count.toLocaleString()}+
              </div>
              <div style={{ fontSize: 50, color: "white", marginTop: 20 }}>Growing Teams</div>
            </div>
          );
        }}
      </AnimatedScene>

      {/* Scene 32: 3200 - 3320 */}
      <AnimatedScene from={3200} duration={120} bg="white">
        {(frame) => {
          const count = interpolate(frame, [10, 50], [0, 4.8], { extrapolateRight: 'clamp' }).toFixed(1);
          return (
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 150, fontWeight: 900, color: BRAND.colors.primary }}>
                {count}
              </div>
              <div style={{ fontSize: 60, color: BRAND.colors.primary, marginTop: 10 }}>/5 Stars on G2</div>
            </div>
          );
        }}
      </AnimatedScene>

      {/* Scene 33: 3300 - 3420 */}
      <AnimatedScene from={3300} duration={120}>
        {(frame) => (
          <BlurText
            text="Proven ROI Accelerator."
            style={{
              fontSize: 80,
              fontWeight: 700,
              background: 'linear-gradient(to right, #14B8A6, #6366F1, #A855F7, #14B8A6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          />
        )}
      </AnimatedScene>

      {/* Scene 34: 3400 - 3520 */}
      <AnimatedScene from={3400} duration={120} bg={BRAND.colors.primary}>
        {(frame) => {
          const count = Math.floor(interpolate(frame, [10, 60], [0, 482], { extrapolateRight: 'clamp' }));
          return (
            <div style={{ textAlign: "center" }}>
              <span style={{ fontSize: 90, fontWeight: 900, color: 'black' }}>+{count}% Revenue Growth</span>
            </div>
          );
        }}
      </AnimatedScene>

      {/* Scene 35: 3500 - 3620 */}
      <AnimatedScene from={3500} duration={120}>
        {(frame) => (
          <BlurText
            text="24/7 Expert Support."
            delay={70}
            animateBy="words"
            style={{ fontSize: 80, color: 'white' }}
          />
        )}
      </AnimatedScene>

      {/* Scene 36: 3600 - 3720 */}
      <AnimatedScene from={3600} duration={120} bg={BRAND.colors.primary}>
        {(frame) => (
          <WaveText
            text="Start your FREE trial"
            frame={frame}
            waveHeight={12}
            waveSpeed={0.18}
            style={{ fontSize: 95, fontWeight: 900, color: "white" }}
          />
        )}
      </AnimatedScene>

      {/* Scene 37: 3700 - 3820 */}
      <AnimatedScene from={3700} duration={120} bg="white">
        {(frame) => (
          <SplitText
            text="Get started today."
            style={{ fontSize: 90, fontWeight: 900, color: BRAND.colors.primary }}
            duration={1.2}
          />
        )}
      </AnimatedScene>

      {/* Scene 38: 3800 - 3920 */}
      <AnimatedScene from={3800} duration={120}>
        {(frame) => (
          <GlassCard style={{ padding: 50 }}>
            <BlurText
              text="Free Trial Available."
              style={{ fontSize: 75, fontWeight: 700, color: BRAND.colors.accent }}
            />
          </GlassCard>
        )}
      </AnimatedScene>

      {/* Scene 39: Final URL: 3900 - 4100 */}
      <AnimatedScene from={3900} duration={200}>
        {(frame) => (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '30px' }}>
            <BlurText
              text="instantly.ai"
              style={{
                fontSize: 180,
                fontWeight: 900,
                background: 'linear-gradient(to right, #6366F1, #A855F7, #EC4899, #6366F1)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            />
            <SplitText
              text="THE #1 OUTREACH PLATFORM"
              style={{ fontSize: 40, fontWeight: 700, letterSpacing: '0.2em', color: 'rgba(255,255,255,0.6)' }}
              duration={1.5}
            />
          </div>
        )}
      </AnimatedScene>
    </AbsoluteFill>
  );
};

export const INSTANTLYAISALESENGAGEMENTLEADINTELLIGENCE_DURATION = 4100;
export default InstantlyaiSalesEngagementLeadIntelligence;
