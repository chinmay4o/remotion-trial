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
  Easing,
} from "remotion";
import {
  Zap,
  Search,
  Globe,
  Mail,
  Rocket,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import {
  GrowthGraph,
  ThreeDStage,
  PhoneFrame,
  BrowserFrame,
  GlassCard,
  PremiumText,
} from "../SuperlinksTurnYourKnowledgeIntoIncome/PremiumComponents";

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

const SceneWrapper: React.FC<{ children: React.ReactNode; bg?: string; frame: number }> = ({ children, bg = BRAND.colors.secondary, frame }) => {
  const driftScale = 1 + (frame * 0.0001);
  return (
    <AbsoluteFill style={{ backgroundColor: bg, overflow: "hidden", fontFamily: "Outfit, sans-serif" }}>
      <AbsoluteFill style={{ transform: `scale(${driftScale})` }}>
        <BackgroundGrid />
        <AmbientParticles />
        <MorphingStream />
      </AbsoluteFill>
      <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        {children}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const MotionContent: React.FC<{ children: React.ReactNode; frame: number; duration: number }> = ({ children, frame, duration }) => {
  const { fps } = useVideoConfig();

  // Stabilized spring for smoother entry
  const entry = spring({
    frame,
    fps,
    config: { stiffness: 60, damping: 18 },
  });

  const exitProgress = interpolate(frame, [duration - 15, duration], [0, 1], { extrapolateLeft: 'clamp' });

  // Panning: Slide from -80px to 0, then to 80px out
  const translateX = interpolate(entry, [0, 1], [80, 0]) + interpolate(exitProgress, [0, 1], [0, -80]);
  const opacity = interpolate(entry, [0, 1], [0, 1]) * (1 - exitProgress);
  const scale = interpolate(entry, [0, 1], [0.98, 1]);

  return (
    <div style={{
      opacity,
      transform: `translateX(${translateX}px) scale(${scale})`,
      width: '100%',
      height: '100%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      position: 'relative'
    }}>
      {children}
    </div>
  );
};

const ContextualTraveler: React.FC<{ globalFrame: number }> = ({ globalFrame }) => {
  const appearance = interpolate(globalFrame, [150, 200], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cornerTransition = interpolate(globalFrame, [675, 750], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.33, 1, 0.68, 1) });

  const x = interpolate(cornerTransition, [0, 1], [960 - 50, 1920 - 150]);
  const y = interpolate(cornerTransition, [0, 1], [540 - 50, 100]);
  const scale = appearance * interpolate(cornerTransition, [0, 1], [1.2, 0.4]);
  const rotate = Math.sin(globalFrame * 0.04) * 15;

  if (globalFrame < 150 || globalFrame > 2950) return null;

  return (
    <div style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `scale(${scale}) rotate(${rotate}deg)`,
      zIndex: 1000,
      pointerEvents: 'none',
      filter: `drop-shadow(0 0 30px ${BRAND.colors.primary}55)`,
      background: 'rgba(255,255,255,0.05)',
      padding: 20,
      borderRadius: '50%',
      border: '1px solid rgba(255,255,255,0.1)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      {globalFrame < 1000 ? (
        <Rocket size={60} color={BRAND.colors.primary} fill={BRAND.colors.primary} fillOpacity={0.1} />
      ) : globalFrame < 2000 ? (
        <Globe size={60} color={BRAND.colors.accent} fill={BRAND.colors.accent} fillOpacity={0.1} />
      ) : (
        <Zap size={60} color="#F59E0B" fill="#F59E0B" fillOpacity={0.1} />
      )}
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
  const globalFrame = useCurrentFrame();

  const Scene: React.FC<{ children: React.ReactNode; bg?: string; from: number; duration: number }> = ({ children, bg, from, duration }) => (
    <Sequence from={from} durationInFrames={duration}>
      <SceneWrapper frame={globalFrame} bg={bg}>
        <MotionContent frame={useCurrentFrame()} duration={duration}>
          {children}
        </MotionContent>
      </SceneWrapper>
    </Sequence>
  );

  return (
    <AbsoluteFill>
      <ContextualTraveler globalFrame={globalFrame} />

      {/* 0-225: PROBLEM HOOKS */}
      <Scene from={0} duration={90}>
        <ThreeDStage zoomOutAt={90}>
          <PremiumText type="char" text="Struggling to scale outreach?" style={{ fontSize: 90, fontWeight: 900, color: "white", padding: "0 100px" }} />
        </ThreeDStage>
      </Scene>
      <Scene from={75} duration={90}>
        <div style={{ transform: "rotate(-2deg)" }}>
          <PremiumText type="char" text="LEADS ARE DRY!" style={{ fontSize: 130, fontWeight: 900, color: "#EF4444", padding: "0 100px" }} />
        </div>
      </Scene>
      <Scene from={150} duration={90} bg="#EF4444">
        <PremiumText type="char" text="Spam filters are killing you." style={{ fontSize: 75, fontWeight: 900, color: BRAND.colors.secondary, padding: "0 100px" }} />
      </Scene>

      {/* 225-315: SEARCH INTRO */}
      <Scene from={225} duration={90}>
        <SearchBarAnimation frame={useCurrentFrame()} />
      </Scene>

      {/* 300-675: THE PROPER SOLUTION */}
      <Scene from={300} duration={90}>
        <PremiumText type="char" text="Instantly.ai" style={{ fontSize: 130, fontWeight: 900, color: BRAND.colors.primary }} />
      </Scene>
      <Scene from={375} duration={90} bg="white">
        <PremiumText type="char" text="What if you could..." style={{ fontSize: 95, color: "black", fontWeight: 700 }} />
      </Scene>
      <Scene from={450} duration={90} bg={BRAND.colors.primary}>
        <PremiumText type="char" text="SPOT" style={{ fontSize: 220, fontWeight: 900, color: "white" }} />
      </Scene>
      <Scene from={525} duration={90}>
        <PremiumText type="char" text="Your ideal clients in seconds." style={{ fontSize: 80, color: "white", padding: "0 120px" }} />
      </Scene>
      <Scene from={600} duration={90} bg="white">
        <PremiumText type="char" text="Automate with surgical precision." style={{ fontSize: 75, fontWeight: 800, color: "black", padding: "0 100px" }} />
      </Scene>

      {/* 675-900: PLATFORM REVEAL */}
      <Scene from={675} duration={90} bg={BRAND.colors.primary}>
        <PremiumText type="char" text="Meet Instantly.ai" style={{ fontSize: 130, fontWeight: 900, color: "white" }} />
      </Scene>
      <Scene from={750} duration={90}>
        <BrowserFrame title="instantly.ai | Lead Intelligence">
          <Img src={staticFile("/screenshots/instantly-hero.png")} style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 12 }} />
        </BrowserFrame>
      </Scene>
      <Scene from={825} duration={90}>
        <PremiumText type="char" text="Find & Close Your Ideal Clients" style={{ fontSize: 80, color: "white", padding: "0 100px" }} />
      </Scene>

      {/* 900-1425: CORE FEATURES */}
      <Scene from={900} duration={90}>
        <GlassCard style={{ width: 1100, padding: 60 }}>
          <PremiumText type="char" text="Unlimited Email Accounts" style={{ fontSize: 85, fontWeight: 900, color: BRAND.colors.primary }} />
        </GlassCard>
      </Scene>
      <Scene from={975} duration={90}>
        <PhoneFrame>
          <AbsoluteFill style={{ background: "#09090b", padding: 40, paddingTop: 100 }}>
            <div style={{ color: BRAND.colors.primary, fontSize: 36, fontWeight: 900 }}>Lead Finder</div>
            <div style={{ color: "white", fontSize: 24, marginTop: 20 }}>Find anyone, anywhere.</div>
            <div style={{ marginTop: 40, height: 2, background: BRAND.colors.primary, opacity: 0.3 }} />
            {[1, 2, 3].map(i => (<div key={i} style={{ height: 60, background: "rgba(255,255,255,0.05)", borderRadius: 12, marginTop: 15 }} />))}
          </AbsoluteFill>
        </PhoneFrame>
      </Scene>
      <Scene from={1050} duration={90}>
        <PremiumText type="char" text="Automated Sending Rotation" style={{ fontSize: 85, fontWeight: 900, color: BRAND.colors.primary, padding: "0 100px" }} />
      </Scene>
      <Scene from={1125} duration={90}>
        <GlassCard style={{ padding: 60 }}>
          <PremiumText type="char" text="Deliverability Network" style={{ fontSize: 75, fontWeight: 900, color: "white" }} />
        </GlassCard>
      </Scene>
      <Scene from={1200} duration={90} bg={BRAND.colors.accent}>
        <PremiumText type="char" text="AI-Powered Inbox Manager" style={{ fontSize: 80, fontWeight: 900, color: "white", padding: "0 100px" }} />
      </Scene>
      <Scene from={1275} duration={90}>
        <BrowserFrame title="Campaign Analytics">
          <div style={{ padding: 40, textAlign: "center" }}>
            <div style={{ fontSize: 70, fontWeight: 900, color: BRAND.colors.primary }}>Pipeline Analytics</div>
            <div style={{ fontSize: 32, color: "white", marginTop: 20 }}>Everything in real-time.</div>
          </div>
        </BrowserFrame>
      </Scene>
      <Scene from={1350} duration={90}>
        <PremiumText type="char" text="600+ Templates & SOPs" style={{ fontSize: 85, color: BRAND.colors.primary, fontWeight: 800 }} />
      </Scene>

      {/* 1425-2250: ADVANCED SCALE */}
      <Scene from={1425} duration={90} bg="white">
        <PremiumText type="char" text="One-Click CRM Sync." style={{ fontSize: 90, color: BRAND.colors.primary, fontWeight: 900 }} />
      </Scene>
      <Scene from={1500} duration={90}>
        <PremiumText type="char" text="Unified Inbox Magic." style={{ fontSize: 85, color: 'white', padding: '0 100px' }} />
      </Scene>
      <Scene from={1575} duration={90} bg={BRAND.colors.accent}>
        <PremiumText type="char" text="Inbox Warmup Included." style={{ fontSize: 80, color: 'white', fontWeight: 800, padding: '0 100px' }} />
      </Scene>
      <Scene from={1650} duration={90}>
        <GlassCard style={{ padding: 60 }}>
          <PremiumText type="char" text="Verified Lead Data." style={{ fontSize: 85, color: BRAND.colors.primary, fontWeight: 900 }} />
        </GlassCard>
      </Scene>
      <Scene from={1725} duration={90}>
        <PremiumText type="char" text="Scaling to the Moon." style={{ fontSize: 100, fontWeight: 900, color: 'white' }} />
      </Scene>
      <Scene from={1800} duration={90} bg={BRAND.colors.primary}>
        <PremiumText type="char" text="B2B Lead Intelligence." style={{ fontSize: 90, fontWeight: 900, color: 'black' }} />
      </Scene>
      <Scene from={1875} duration={90}>
        <PremiumText type="char" text="Find: CMOs in London." style={{ fontSize: 80, color: BRAND.colors.primary, fontWeight: 700 }} />
      </Scene>
      <Scene from={1950} duration={90}>
        <GlassCard style={{ padding: 60 }}>
          <PremiumText type="char" text="Infinite Scalability." style={{ fontSize: 90, color: 'white', fontWeight: 900 }} />
        </GlassCard>
      </Scene>
      <Scene from={2025} duration={90} bg="#FFF">
        <PremiumText type="char" text="Trust the #1 Platform." style={{ fontSize: 95, color: BRAND.colors.primary, fontWeight: 900 }} />
      </Scene>
      <Scene from={2100} duration={90}>
        <PremiumText type="char" text="Automated Sequences." style={{ fontSize: 85, color: BRAND.colors.accent, fontWeight: 700 }} />
      </Scene>
      <Scene from={2175} duration={90} bg={BRAND.colors.primary}>
        <PremiumText type="char" text="Close More Deals." style={{ fontSize: 120, color: 'white', fontWeight: 900 }} />
      </Scene>

      {/* 2250-3000: PROOF & CTA */}
      <Scene from={2250} duration={90}>
        <div style={{ width: "100%", height: "100%", position: "relative" }}>
          <PremiumText type="char" text="20,000+ Growing Teams" style={{ fontSize: 100, fontWeight: 900, color: "white", position: "absolute", top: "25%", left: "50%", transform: "translateX(-50%)" }} />
          <GrowthGraph style={{ opacity: 0.4 }} />
        </div>
      </Scene>
      <Scene from={2325} duration={90} bg="white">
        <PremiumText type="char" text="4.8/5 Stars on G2" style={{ fontSize: 130, fontWeight: 900, color: BRAND.colors.primary }} />
      </Scene>
      <Scene from={2400} duration={90}>
        <PremiumText type="char" text="Proven ROI Accelerator." style={{ fontSize: 85, color: BRAND.colors.primary, fontWeight: 700 }} />
      </Scene>
      <Scene from={2475} duration={90} bg={BRAND.colors.primary}>
        <PremiumText type="char" text="+482% Revenue Growth." style={{ fontSize: 100, fontWeight: 900, color: 'black' }} />
      </Scene>
      <Scene from={2550} duration={90}>
        <PremiumText type="char" text="24/7 Expert Support." style={{ fontSize: 90, color: 'white', fontWeight: 700 }} />
      </Scene>

      <Scene from={2625} duration={90} bg={BRAND.colors.primary}>
        <PremiumText type="char" text="Start your FREE trial" style={{ fontSize: 110, fontWeight: 900, color: "white" }} />
      </Scene>
      <Scene from={2700} duration={90} bg="white">
        <PremiumText type="char" text="Get started today." style={{ fontSize: 100, fontWeight: 900, color: BRAND.colors.primary }} />
      </Scene>
      <Scene from={2775} duration={90}>
        <GlassCard style={{ padding: 60 }}>
          <PremiumText type="char" text="Free Trial Available." style={{ fontSize: 85, color: BRAND.colors.accent, fontWeight: 800 }} />
        </GlassCard>
      </Scene>
      <Scene from={2850} duration={165}>
        <PremiumText type="char" text="instantly.ai" style={{ fontSize: 180, fontWeight: 900, color: BRAND.colors.primary }} />
      </Scene>
    </AbsoluteFill>
  );
};

export const INSTANTLYAISALESENGAGEMENTLEADINTELLIGENCE_DURATION = 3000;
export default InstantlyaiSalesEngagementLeadIntelligence;