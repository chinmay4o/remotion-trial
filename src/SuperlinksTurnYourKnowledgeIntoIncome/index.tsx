import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, Easing, spring, useVideoConfig } from "remotion";
import { COLORS, GlowBackground, PremiumText, PhoneFrame, BrowserFrame, useMotionTiming, GrowthGraph, ThreeDStage, GlassCard, MorphingWigglyStream, AmbientParticles } from "./PremiumComponents";
import { BackgroundMusic } from "../components/BackgroundMusic";

const SceneWrapper: React.FC<{ children: React.ReactNode; stagger?: number }> = ({ children, stagger = 0 }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const entry = spring({ frame: frame - stagger, fps, config: { stiffness: 60, damping: 15 } });
    const { driftScale } = useMotionTiming();

    return (
        <div style={{
            opacity: entry,
            transform: `scale(${interpolate(entry, [0, 1], [0.95, 1]) * driftScale}) translateY(${interpolate(entry, [0, 1], [20, 0])}px)`,
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
            position: "relative",
            zIndex: 10
        }}>
            {children}
        </div>
    );
};

// --- GLOBAL STAGE ---
const GlobalStage: React.FC = () => {
    return (
        <AbsoluteFill style={{ zIndex: 0 }}>
            <AmbientParticles count={80} />
            <MorphingWigglyStream />
        </AbsoluteFill>
    );
};

// --- SCENE IMPLEMENTATIONS ---

const Scene1_PainPoint: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground />
        <SceneWrapper>
            <PremiumText
                text="Struggling to monetize your expertise?"
                style={{ fontSize: "100px", fontWeight: 900, color: "#FFFFFF", textAlign: "center", maxWidth: "1300px", lineHeight: 1.1 }}
            />
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene2_AmplifyPain: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const pop = spring({ frame, fps, config: { stiffness: 200, damping: 10 } });
    const shake = Math.sin(frame * 0.8) * 8;

    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            <div style={{
                transform: `translateX(${shake}px) rotate(-3deg) scale(${interpolate(pop, [0, 1], [0.8, 1.1])})`,
                width: "100%",
                height: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            }}>
                <div style={{
                    fontSize: "140px",
                    fontWeight: 900,
                    color: COLORS.primary,
                    letterSpacing: "-6px",
                    fontFamily: "Outfit",
                    textTransform: "uppercase",
                    textShadow: "0 0 40px rgba(245, 107, 61, 0.3)"
                }}>
                    IT'S EXHAUSTING!
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene3_RestateProblem: React.FC = () => {
    const frame = useCurrentFrame();
    // Subtle typewriter effect for the first objective
    const text1 = "Too many tools.";
    const progress1 = Math.floor(interpolate(frame, [0, 20], [0, text1.length], { extrapolateRight: 'clamp' }));

    return (
        <AbsoluteFill>
            <GlowBackground inverted />
            <ThreeDStage zoomOutAt={60}>
                <div style={{ display: "flex", flexDirection: "column", gap: "20px", alignItems: "center" }}>
                    <div style={{ fontSize: "80px", fontWeight: 400, color: "rgba(0,0,0,0.5)", height: "100px" }}>
                        {text1.slice(0, progress1)}
                        {frame < 25 && frame % 10 < 5 && "|"}
                    </div>
                    <PremiumText text="Zero growth." style={{ fontSize: "140px", fontWeight: 900, color: "#000000" }} startFrame={25} />
                </div>
            </ThreeDStage>
        </AbsoluteFill>
    );
};

const Scene4_Transition: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground color={COLORS.accent} />
        <SceneWrapper>
            <PremiumText text="What if you could automate it all?" style={{ fontSize: "80px", fontWeight: 700, color: "#FFFFFF", maxWidth: "1100px" }} />
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene5_SearchUI: React.FC = () => {
    const frame = useCurrentFrame();
    const text = "Best way to sell my knowledge";
    const chars = Math.floor(interpolate(frame, [10, 60], [0, text.length], { extrapolateRight: 'clamp' }));
    return (
        <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
            <SceneWrapper>
                <div style={{ width: "950px", padding: "40px 80px", background: "rgba(255,255,255,0.02)", borderRadius: "100px", border: `1px solid ${COLORS.border}`, display: "flex", alignItems: "center", gap: "30px", boxShadow: "0 30px 60px rgba(0,0,0,0.5)" }}>
                    <div style={{ fontSize: "40px", opacity: 0.5 }}>🔍</div>
                    <div style={{ fontSize: "52px", color: "#FFFFFF", fontWeight: 500, fontFamily: "Inter" }}>
                        {text.slice(0, chars)}
                        {frame % 20 < 10 && <span style={{ color: COLORS.primary }}>|</span>}
                    </div>
                </div>
            </SceneWrapper>
        </AbsoluteFill>
    );
};

const Scene6_MeetBrand: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground />
        <SceneWrapper>
            <GlassCard style={{ padding: "100px 150px" }}>
                <h1 style={{ fontSize: "150px", fontWeight: 900, color: "#FFFFFF", margin: 0, letterSpacing: "-6px", fontFamily: "Outfit" }}>
                    Meet <span style={{ color: COLORS.primary }}>Superlinks.</span>
                </h1>
            </GlassCard>
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene7_Tagline: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground color={COLORS.accent} />
        <SceneWrapper>
            <div style={{ padding: "40px 100px", background: COLORS.primary, borderRadius: "100px", boxShadow: `0 0 50px ${COLORS.primary}44` }}>
                <h2 style={{ fontSize: "70px", fontWeight: 900, color: "#000", margin: 0, textTransform: "uppercase", letterSpacing: "-2px" }}>
                    Turn Knowledge Into Income.
                </h2>
            </div>
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene8_AIDashboard: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground />
        <SceneWrapper>
            <BrowserFrame title="AI Content Engine">
                <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "30px", height: "100%" }}>
                    <div style={{ borderRight: "1px solid rgba(255,255,255,0.1)", padding: "20px" }}>
                        {[...Array(6)].map((_, i) => (
                            <div key={i} style={{ height: "40px", background: i === 0 ? COLORS.primary : "rgba(255,255,255,0.05)", borderRadius: "8px", marginBottom: "15px" }} />
                        ))}
                    </div>
                    <div style={{ padding: "20px" }}>
                        <div style={{ height: "20px", background: COLORS.primary, width: "200px", marginBottom: "30px", borderRadius: "10px" }} />
                        <div style={{ height: "300px", background: "rgba(255,255,255,0.02)", borderRadius: "16px", border: "1px solid rgba(255,255,255,0.05)", position: "relative", overflow: "hidden" }}>
                            <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", fontSize: "100px", opacity: 0.1 }}>🤖</div>
                        </div>
                    </div>
                </div>
            </BrowserFrame>
            <div style={{ marginTop: "40px" }}>
                <PremiumText text="AI-Powered Content Generation" style={{ fontSize: "50px", fontWeight: 700, color: COLORS.primary }} />
            </div>
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene9_CourseGen: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill style={{ backgroundColor: "#000" }}>
            <SceneWrapper>
                <div style={{ width: "800px", padding: "40px", background: "rgba(255,255,255,0.03)", borderRadius: "24px", border: "1px solid rgba(255,255,255,0.1)" }}>
                    {[...Array(4)].map((_, i) => {
                        const progress = spring({ frame: frame - (i * 10), fps: 30, config: { stiffness: 100, damping: 12 } });
                        return (
                            <div key={i} style={{ height: "60px", background: COLORS.primary, marginBottom: "20px", borderRadius: "12px", opacity: progress, transform: `translateX(${interpolate(progress, [0, 1], [-50, 0])}px)`, display: "flex", alignItems: "center", padding: "0 25px", fontWeight: 700, fontSize: "24px", color: "#000" }}>
                                {i === 0 ? "Building Curriculum..." : i === 1 ? "Generating Lessons..." : i === 2 ? "Optimizing Quizzes..." : "Ready to Launch!"}
                            </div>
                        );
                    })}
                </div>
            </SceneWrapper>
        </AbsoluteFill>
    );
};

const Scene10_LinkInBio: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground color={COLORS.accent} />
        <SceneWrapper>
            <div style={{ display: "flex", gap: "80px", alignItems: "center" }}>
                <PhoneFrame>
                    <div style={{ padding: "60px 20px" }}>
                        <div style={{ width: "80px", height: "80px", background: COLORS.primary, borderRadius: "50%", margin: "0 auto 30px" }} />
                        <div style={{ height: "15px", width: "120px", background: "#FFF", borderRadius: "10px", margin: "0 auto 30px" }} />
                        {[...Array(6)].map((_, i) => (
                            <div key={i} style={{ height: "50px", background: "rgba(255,255,255,0.05)", borderRadius: "25px", marginBottom: "15px" }} />
                        ))}
                    </div>
                </PhoneFrame>
                <div style={{ maxWidth: "600px" }}>
                    <PremiumText text="Stunning Link-in-Bio Builder" style={{ fontSize: "80px", fontWeight: 900, color: "#FFFFFF", justifyContent: "flex-start", lineHeight: 1.1 }} />
                </div>
            </div>
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene11_Analytics: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground />
        <SceneWrapper>
            <div style={{ width: "1000px", height: "500px", position: "relative" }}>
                <GrowthGraph />
                <div style={{ position: "absolute", top: "10%", right: "10%", textAlign: "right" }}>
                    <div style={{ fontSize: "40px", color: COLORS.accent, fontWeight: 700 }}>REVENUE SCALE</div>
                    <div style={{ fontSize: "140px", fontWeight: 900, color: "#FFFFFF", letterSpacing: "-4px" }}>+482%</div>
                </div>
            </div>
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene12_EmailCampaigns: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground color={COLORS.primary} />
        <SceneWrapper>
            <BrowserFrame title="Email Automations">
                <div style={{ display: "flex", justifyContent: "space-between", height: "100%", alignItems: "center", padding: "0 50px" }}>
                    <div style={{ width: "200px", height: "150px", background: COLORS.primary, borderRadius: "20px" }} />
                    <div style={{ fontSize: "80px" }}>➡️</div>
                    <div style={{ width: "200px", height: "150px", background: COLORS.accent, borderRadius: "200px" }} />
                    <div style={{ fontSize: "80px" }}>➡️</div>
                    <div style={{ fontSize: "100px" }}>💰</div>
                </div>
            </BrowserFrame>
            <div style={{ marginTop: "40px" }}>
                <PremiumText text="AI-Powered Email Campaigns" style={{ fontSize: "50px", fontWeight: 700, color: "#FFF" }} />
            </div>
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene13_BuildList: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground color={COLORS.accent} />
        <SceneWrapper>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", maxWidth: "800px", justifyContent: "center" }}>
                {[...Array(15)].map((_, i) => (
                    <div key={i} style={{ width: "100px", height: "100px", background: i % 3 === 0 ? COLORS.primary : "rgba(255,255,255,0.1)", borderRadius: "50%", border: "2px solid rgba(255,255,255,0.1)" }} />
                ))}
            </div>
            <div style={{ marginTop: "60px" }}>
                <PremiumText text="Build & Own Your Email List" style={{ fontSize: "70px", fontWeight: 900, color: "#FFF" }} />
            </div>
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene14_Payments: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground />
        <SceneWrapper>
            <div style={{ width: "300px", height: "300px", borderRadius: "50%", border: `15px solid ${COLORS.primary}`, display: "flex", justifyContent: "center", alignItems: "center", background: "rgba(245, 107, 61, 0.1)", boxShadow: `0 0 100px ${COLORS.primary}22` }}>
                <div style={{ fontSize: "150px", color: COLORS.primary }}>✔️</div>
            </div>
            <div style={{ marginTop: "60px" }}>
                <PremiumText text="One-Click Payment Integration" style={{ fontSize: "70px", fontWeight: 900, color: "#FFF" }} />
            </div>
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene15_Workflows: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground color={COLORS.accent} />
        <SceneWrapper>
            <BrowserFrame title="Launch Playbooks">
                <div style={{ display: "flex", gap: "40px", alignItems: "center", justifyContent: "center", height: "100%" }}>
                    <div style={{ width: "200px", height: "120px", background: "rgba(255,255,255,0.05)", borderRadius: "15px", border: "1px solid rgba(255,255,255,0.1)" }} />
                    <div style={{ width: "100px", height: "4px", background: COLORS.primary }} />
                    <div style={{ width: "250px", height: "150px", background: COLORS.primary, borderRadius: "20px", color: "#000", display: "flex", justifyContent: "center", alignItems: "center", fontWeight: 900, fontSize: "32px" }}>LAUNCH</div>
                </div>
            </BrowserFrame>
            <div style={{ marginTop: "40px" }}>
                <PremiumText text="Smart Launch Workflows" style={{ fontSize: "50px", fontWeight: 700, color: "#FFF" }} />
            </div>
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene16_Audience1: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground color={COLORS.primary} />
        <SceneWrapper>
            <GlassCard style={{ padding: "80px 120px", transform: "rotate(2deg)" }}>
                <PremiumText text="Perfect for Coaches & Trainers" style={{ fontSize: "80px", fontWeight: 900, color: "#FFFFFF" }} />
            </GlassCard>
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene17_Audience2: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground color={COLORS.accent} />
        <SceneWrapper>
            <GlassCard style={{ padding: "80px 120px", transform: "rotate(-2deg)" }}>
                <PremiumText text="Designers, Artists & Writers" style={{ fontSize: "80px", fontWeight: 900, color: "#FFFFFF" }} />
            </GlassCard>
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene18_CreatorHub: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground />
        <SceneWrapper>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "40px" }}>
                {['📚', '📈', '💰', '📧', '🤖', '🤝'].map((emoji, i) => (
                    <GlassCard key={i} style={{ width: "200px", height: "200px", display: "flex", justifyContent: "center", alignItems: "center", fontSize: "100px" }}>
                        {emoji}
                    </GlassCard>
                ))}
            </div>
            <div style={{ marginTop: "60px" }}>
                <PremiumText text="Everything You Need to Succeed" style={{ fontSize: "70px", fontWeight: 900, color: "#FFF" }} />
            </div>
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene19_RevenueStats: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground color={COLORS.primary} />
        <SceneWrapper>
            <div style={{ width: "800px", height: "400px", display: "flex", alignItems: "flex-end", gap: "30px" }}>
                {[...Array(7)].map((_, i) => (
                    <div key={i} style={{ flex: 1, background: i === 6 ? COLORS.primary : "rgba(255,255,255,0.1)", height: `${40 + i * 40}px`, borderRadius: "10px 10px 0 0" }} />
                ))}
            </div>
            <div style={{ marginTop: "60px" }}>
                <PremiumText text="Watch Your Income Scale" style={{ fontSize: "70px", fontWeight: 900, color: "#FFF" }} />
            </div>
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene20_ProgressArc: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GlowBackground color={COLORS.accent} />
            <SceneWrapper>
                <div style={{ width: "400px", height: "400px", position: "relative", display: "flex", justifyContent: "center", alignItems: "center" }}>
                    <svg width="100%" height="100%" viewBox="0 0 100 100">
                        <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="10" />
                        <circle cx="50" cy="50" r="45" fill="none" stroke={COLORS.primary} strokeWidth="10" strokeDasharray="283" strokeDashoffset={interpolate(frame, [0, 100], [283, 40])} strokeLinecap="round" transform="rotate(-90 50 50)" />
                    </svg>
                    <div style={{ position: "absolute", fontSize: "80px", fontWeight: 900, color: "#FFF" }}>85%</div>
                </div>
                <div style={{ marginTop: "60px" }}>
                    <PremiumText text="Scaling Businesses Daily" style={{ fontSize: "70px", fontWeight: 900, color: "#FFF" }} />
                </div>
            </SceneWrapper>
        </AbsoluteFill>
    );
};

const Scene21_SocialProof: React.FC = () => {
    const frame = useCurrentFrame();
    const count = Math.floor(interpolate(frame, [0, 90], [6500, 10000], {
        easing: Easing.out(Easing.exp),
        extrapolateRight: "clamp"
    }));
    return (
        <AbsoluteFill>
            <GlowBackground />
            <SceneWrapper>
                <div style={{ fontSize: "180px", fontWeight: 900, color: COLORS.primary, letterSpacing: "-8px" }}>
                    {count.toLocaleString()}+
                </div>
                <div style={{ fontSize: "60px", color: "#FFF", fontWeight: 700, marginTop: "20px" }}>
                    KNOWLEDGE CREATORS
                </div>
            </SceneWrapper>
        </AbsoluteFill>
    );
};

const Testimonial: React.FC<{ quote: string; color: string }> = ({ quote, color }) => (
    <AbsoluteFill>
        <GlowBackground color={color} />
        <SceneWrapper>
            <div style={{ fontSize: "140px", color: color, marginBottom: "0", lineHeight: 0.5 }}>"</div>
            <PremiumText text={quote} style={{ fontSize: "70px", fontWeight: 800, color: "#FFFFFF", textAlign: "center", maxWidth: "1200px", fontStyle: "italic" }} />
            <div style={{ display: "flex", gap: "15px", marginTop: "40px" }}>
                {[...Array(5)].map((_, i) => <div key={i} style={{ color: color, fontSize: "50px" }}>★</div>)}
            </div>
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene24_ValueSummary: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground color={COLORS.primary} />
        <SceneWrapper>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <PremiumText text="Create. Link." style={{ fontSize: "100px", fontWeight: 900, color: "#FFF" }} />
                <PremiumText text="Sell. Automate." style={{ fontSize: "110px", fontWeight: 900, color: COLORS.primary }} delay={20} />
            </div>
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene25_OneLink: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground color={COLORS.accent} />
        <SceneWrapper>
            <PremiumText text="One simple link to rule them all." style={{ fontSize: "80px", fontWeight: 700, color: "#FFF", textAlign: "center", maxWidth: "1000px" }} />
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene27_FreeTrial: React.FC = () => {
    const { glowPulse } = useMotionTiming();
    return (
        <AbsoluteFill>
            <GlowBackground color={COLORS.primary} />
            <SceneWrapper>
                <PremiumText text="Start your FREE trial today." style={{ fontSize: "90px", fontWeight: 900, color: "#FFFFFF", marginBottom: "60px" }} />
                <div style={{ padding: "40px 100px", background: COLORS.primary, borderRadius: "100px", fontSize: "60px", fontWeight: 900, color: "#000", boxShadow: `0 0 ${glowPulse * 80}px ${COLORS.primary}88` }}>
                    GET STARTED
                </div>
            </SceneWrapper>
        </AbsoluteFill>
    );
};

const Scene29_LogoFinal: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground />
        <SceneWrapper>
            <h1 style={{ fontSize: "200px", fontWeight: 900, color: COLORS.primary, margin: 0, letterSpacing: "-10px", fontFamily: "Outfit" }}>
                Superlinks
            </h1>
        </SceneWrapper>
    </AbsoluteFill>
);

const Scene30_FinalTagline: React.FC = () => (
    <AbsoluteFill>
        <GlowBackground color={COLORS.accent} />
        <SceneWrapper>
            <PremiumText text="Turn Knowledge Into Income." style={{ fontSize: "80px", fontWeight: 900, color: "#FFFFFF" }} />
            <div style={{ marginTop: "40px", fontSize: "40px", color: "rgba(255,255,255,0.4)" }}>superlinks.ai</div>
        </SceneWrapper>
    </AbsoluteFill>
);

// --- MAIN COMPONENT ---

export const SuperlinksTurnYourKnowledgeIntoIncome: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: "#000000", fontFamily: "Outfit, sans-serif" }}>
            <GlobalStage />
            {/* Background Music - uncomment when audio file is added to public/audio/ */}
            {/* <BackgroundMusic
                audioFile="SuperlinksTurnYourKnowledgeIntoIncome.mp3"
                volume={0.7}
                fadeInFrames={30}
                fadeOutFrames={60}
            /> */}
            <Sequence from={0} durationInFrames={3}><AbsoluteFill style={{ backgroundColor: "#000" }} /></Sequence>
            <Sequence from={3} durationInFrames={47}><Scene1_PainPoint /></Sequence>
            <Sequence from={50} durationInFrames={80}><Scene2_AmplifyPain /></Sequence>
            <Sequence from={130} durationInFrames={60}><Scene3_RestateProblem /></Sequence>
            <Sequence from={190} durationInFrames={60}><Scene4_Transition /></Sequence>
            <Sequence from={250} durationInFrames={100}><Scene5_SearchUI /></Sequence>
            <Sequence from={350} durationInFrames={100}><Scene6_MeetBrand /></Sequence>
            <Sequence from={450} durationInFrames={100}><Scene7_Tagline /></Sequence>
            <Sequence from={550} durationInFrames={100}><Scene8_AIDashboard /></Sequence>
            <Sequence from={650} durationInFrames={100}><Scene9_CourseGen /></Sequence>
            <Sequence from={750} durationInFrames={100}><Scene10_LinkInBio /></Sequence>
            <Sequence from={850} durationInFrames={100}><Scene11_Analytics /></Sequence>
            <Sequence from={950} durationInFrames={100}><Scene12_EmailCampaigns /></Sequence>
            <Sequence from={1050} durationInFrames={100}><Scene13_BuildList /></Sequence>
            <Sequence from={1150} durationInFrames={100}><Scene14_Payments /></Sequence>
            <Sequence from={1250} durationInFrames={100}><Scene15_Workflows /></Sequence>
            <Sequence from={1350} durationInFrames={100}><Scene16_Audience1 /></Sequence>
            <Sequence from={1450} durationInFrames={100}><Scene17_Audience2 /></Sequence>
            <Sequence from={1550} durationInFrames={100}><Scene18_CreatorHub /></Sequence>
            <Sequence from={1650} durationInFrames={100}><Scene19_RevenueStats /></Sequence>
            <Sequence from={1750} durationInFrames={100}><Scene20_ProgressArc /></Sequence>
            <Sequence from={1850} durationInFrames={100}><Scene21_SocialProof /></Sequence>
            <Sequence from={1950} durationInFrames={100}><Testimonial quote="&quot;Superlinks doubled my course sales.&quot;" color={COLORS.primary} /></Sequence>
            <Sequence from={2050} durationInFrames={100}><Testimonial quote="&quot;Finally, a platform that just works.&quot;" color={COLORS.accent} /></Sequence>
            <Sequence from={2150} durationInFrames={100}><Scene24_ValueSummary /></Sequence>
            <Sequence from={2250} durationInFrames={100}><Scene25_OneLink /></Sequence>
            <Sequence from={2350} durationInFrames={200}><Scene27_FreeTrial /></Sequence>
            <Sequence from={2550} durationInFrames={100}>
                <AbsoluteFill style={{ backgroundColor: COLORS.primary }}>
                    <SceneWrapper>
                        <PremiumText text="GET STARTED" style={{ fontSize: "140px", fontWeight: 900, color: "#000" }} />
                    </SceneWrapper>
                </AbsoluteFill>
            </Sequence>
            <Sequence from={2650} durationInFrames={100}>
                <AbsoluteFill>
                    <GlowBackground />
                    <SceneWrapper>
                        <PremiumText text="superlinks.ai" style={{ fontSize: "110px", fontWeight: 800, color: "#FFF" }} />
                    </SceneWrapper>
                </AbsoluteFill>
            </Sequence>
            <Sequence from={2750} durationInFrames={100}><Scene29_LogoFinal /></Sequence>
            <Sequence from={2850} durationInFrames={100}><Scene30_FinalTagline /></Sequence>
            <Sequence from={2950} durationInFrames={7}><AbsoluteFill style={{ backgroundColor: "#000" }} /></Sequence>
        </AbsoluteFill>
    );
};

export default SuperlinksTurnYourKnowledgeIntoIncome;