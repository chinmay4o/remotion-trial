import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring } from "remotion";
import { BlurText } from '../components/ReactBits';

const BRAND = {
    name: "TypeFrames - AI Video Creation",
    primary: "#00FFAA",
    accent: "#00FFAA",
    url: "http://typeframes.com/",
    bg: "#080808"
};

// --- Shared Components ---

const GridBackground: React.FC<{ frame: number; color?: string }> = ({ frame, color = BRAND.accent }) => (
    <AbsoluteFill style={{ backgroundColor: BRAND.bg }}>
        <div style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at center, ${color}15 0%, transparent 70%)`
        }} />
        <div style={{
            position: 'absolute',
            inset: -500,
            backgroundImage: `linear-gradient(${color}10 1px, transparent 1px), linear-gradient(90deg, ${color}10 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
            transform: `translate(${frame * 0.5}px, ${frame * 0.5}px) rotate(5deg)`
        }} />
    </AbsoluteFill>
);

const DepthLayer: React.FC<{ frame: number; text: string }> = ({ frame, text }) => (
    <div style={{
        position: 'absolute',
        top: '10%',
        left: '-5%',
        fontSize: 320,
        fontWeight: 900,
        opacity: 0.04,
        color: '#fff',
        whiteSpace: 'nowrap',
        pointerEvents: 'none'
    }}>
        {text}
    </div>
);

const CornerBadge: React.FC<{ frame: number }> = ({ frame }) => (
    <div style={{ position: 'absolute', bottom: 40, right: 40, zIndex: 100 }}>
        <div style={{
            width: 120,
            height: 120,
            borderRadius: '50%',
            border: `1px dashed ${BRAND.accent}40`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(0,0,0,0.5)',
            backdropFilter: 'blur(10px)',
            transform: `rotate(${frame * 0.5}deg)`
        }}>
            <div style={{ fontSize: 10, fontWeight: 900, color: BRAND.accent, textAlign: 'center' }}>
                TYPEFRAMES
            </div>
        </div>
    </div>
);

const KineticFrame: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = BRAND.accent }) => (
    <div style={{
        padding: '60px 100px',
        borderRadius: 30,
        background: 'rgba(255,255,255,0.02)',
        border: `1px solid ${color}30`,
        boxShadow: `0 0 80px ${color}15`,
        backdropFilter: 'blur(20px)',
        position: 'relative',
        overflow: 'hidden'
    }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: 2, background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />
        {children}
    </div>
);

// --- Scene Components ---

const Scene1_BlackIntro: React.FC = () => <AbsoluteFill style={{ backgroundColor: '#000' }} />;

const Scene2_HookProblem: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} color="#FF4444" />
            <DepthLayer frame={frame} text="EXPENSIVE" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <KineticFrame color="#FF4444">
                    <BlurText text="Creating studio-grade videos" frame={frame} animateBy="words" style={{ fontSize: 70, fontWeight: 800, color: '#fff' }} />
                    <BlurText text="is expensive and complex" frame={frame - 20} style={{ fontSize: 40, color: '#FF4444', marginTop: 20 }} />
                </KineticFrame>
            </div>
        </AbsoluteFill>
    );
};

const Scene3_PainAmplifier: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} color="#FF0000" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 40, padding: 100, alignItems: 'center', height: '100%' }}>
                {['High costs', 'Technical barriers', 'Time consuming'].map((text, i) => (
                    <div key={i} style={{ padding: 40, background: 'rgba(255,0,0,0.1)', border: '1px solid #FF000040', borderRadius: 20 }}>
                        <BlurText text={text} frame={frame - (i * 10)} animateBy="words" style={{ fontSize: 40, fontWeight: 700, color: '#fff' }} />
                    </div>
                ))}
            </div>
        </AbsoluteFill>
    );
};

const Scene4_MorePain: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} color="#888" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <BlurText animateBy="words" text="Your creative vision stuck in plain English..." frame={frame} typeSpeed={3} style={{ fontSize: 60, fontWeight: 600, color: '#ccc', textAlign: 'center', maxWidth: 1000 }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene5_SolutionTransition: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} color={BRAND.accent} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <BlurText text="What if AI could transform words into motion?" frame={frame} style={{ fontSize: 80, fontWeight: 900, textAlign: 'center', color: '#fff' }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene6_BrandReveal: React.FC = () => {
    const frame = useCurrentFrame();
    const scale = spring({ frame, fps: 30, config: { stiffness: 100 } });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} color={BRAND.accent} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', transform: `scale(${scale})` }}>
                <div style={{ width: 150, height: 150, borderRadius: 40, background: BRAND.accent, marginBottom: 40, boxShadow: `0 0 100px ${BRAND.accent}` }} />
                <BlurText text="TypeFrames" frame={frame} style={{ fontSize: 120, fontWeight: 900, color: '#fff' }} />
                <BlurText text="AI Video Creation" frame={frame - 20} animateBy="words" style={{ fontSize: 40, color: BRAND.accent, letterSpacing: 10 }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene7_Tagline: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} color="#FFAA00" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <KineticFrame color="#FFAA00">
                    <BlurText text="Studio-grade videos from a single prompt" frame={frame} style={{ fontSize: 70, fontWeight: 800, color: '#fff', textAlign: 'center' }} />
                </KineticFrame>
            </div>
        </AbsoluteFill>
    );
};

const Scene8_ValueProp1: React.FC = () => {
    const frame = useCurrentFrame();
    const browserSpring = spring({ frame, fps: 30 });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', padding: '0 100px', gap: 60, height: '100%' }}>
                <div style={{ flex: 1, transform: `translateX(${interpolate(browserSpring, [0, 1], [-100, 0])}px)`, opacity: browserSpring }}>
                    <div style={{ width: '100%', height: 450, borderRadius: 20, background: '#111', border: '1px solid #333', overflow: 'hidden', boxShadow: '0 40px 100px rgba(0,0,0,0.5)' }}>
                        <div style={{ height: 40, background: '#222', display: 'flex', alignItems: 'center', padding: '0 20px', gap: 10 }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41' }} />
                        </div>
                        <div style={{ padding: 40 }}>
                            <div style={{ width: '100%', height: 20, background: '#333', borderRadius: 10, marginBottom: 20 }} />
                            <div style={{ width: '80%', height: 20, background: '#333', borderRadius: 10, marginBottom: 40 }} />
                            <div style={{ width: '100%', height: 180, background: `linear-gradient(45deg, ${BRAND.accent}20, transparent)`, borderRadius: 10, border: `1px dashed ${BRAND.accent}40` }} />
                        </div>
                    </div>
                </div>
                <div style={{ flex: 0.8 }}>
                    <BlurText text="Transform plain English into professional motion" frame={frame} animateBy="words" style={{ fontSize: 50, fontWeight: 800, color: '#fff' }} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene9_ValueProp2: React.FC = () => {
    const frame = useCurrentFrame();
    const phoneSpring = spring({ frame, fps: 30 });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} color="#00DDFF" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 80, height: '100%' }}>
                <div style={{ transform: `scale(${phoneSpring}) translateY(${interpolate(frame, [0, 100], [0, -20])}px)` }}>
                    <div style={{ width: 260, height: 520, borderRadius: 40, background: '#000', border: '4px solid #333', padding: 15, boxShadow: '0 50px 100px rgba(0,0,0,0.8)' }}>
                        <div style={{ width: 60, height: 5, background: '#333', borderRadius: 10, margin: '0 auto 20px' }} />
                        <div style={{ height: '90%', background: `linear-gradient(180deg, #111, ${BRAND.accent}10)`, borderRadius: 25, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                            <div style={{ width: 80, height: 80, borderRadius: '50%', background: BRAND.accent, opacity: 0.5 }} />
                        </div>
                    </div>
                </div>
                <div style={{ maxWidth: 500 }}>
                    <BlurText text="Cinematic effects and animations in seconds" frame={frame} style={{ fontSize: 60, fontWeight: 800, color: '#fff' }} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene10_FeatureFast: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} color="#FF6600" />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ fontSize: 180, marginBottom: 20 }}>⚡</div>
                <BlurText text="Lightning Fast" frame={frame} animateBy="words" style={{ fontSize: 100, fontWeight: 900, color: '#fff' }} />
                <BlurText animateBy="words" text="Rapid AI generation saves hours of manual work" frame={frame - 20} typeSpeed={2} style={{ fontSize: 40, color: '#fff', marginTop: 20 }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene11_FeatureEasy: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} color="#00FF88" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 40 }}>
                {[1, 2, 3].map((step) => (
                    <div key={step} style={{ width: 300, height: 300, background: 'rgba(255,255,255,0.05)', borderRadius: 30, border: '1px solid #00FF8840', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                        <div style={{ fontSize: 80, fontWeight: 900, color: '#00FF88', marginBottom: 20 }}>0{step}</div>
                        <div style={{ fontSize: 24, fontWeight: 700, color: '#fff' }}>{step === 1 ? 'Prompt' : step === 2 ? 'Generate' : 'Export'}</div>
                    </div>
                ))}
            </div>
            <div style={{ position: 'absolute', bottom: 100, width: '100%', textAlign: 'center' }}>
                <BlurText text="Effortlessly Easy Workflow" frame={frame} style={{ fontSize: 50, fontWeight: 800, color: '#fff' }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene12_FeaturePowerful: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} color="#AA00FF" />
            <DepthLayer frame={frame} text="4K RENDER" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <KineticFrame color="#AA00FF">
                    <BlurText text="Incredibly Powerful" frame={frame} animateBy="words" style={{ fontSize: 90, fontWeight: 900, color: '#fff' }} />
                    <BlurText text="4K renders with studio quality" frame={frame - 20} style={{ fontSize: 40, marginTop: 20, color: '#AA00FF' }} />
                </KineticFrame>
            </div>
        </AbsoluteFill>
    );
};

const Scene13_UseCase1: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 40, padding: 100, height: '100%' }}>
                <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 100 }}>📱</div>
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <BlurText text="Perfect for social media ads" frame={frame} style={{ fontSize: 60, fontWeight: 800, color: '#fff' }} />
                    <BlurText animateBy="words" text="Stop the scroll with high-impact visuals" frame={frame - 30} typeSpeed={2} style={{ fontSize: 30, color: BRAND.accent, marginTop: 20 }} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene14_UseCase2: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} color="#FFCC00" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ textAlign: 'center' }}>
                    <BlurText text="Logo animations and explainer videos" frame={frame} animateBy="words" style={{ fontSize: 60, fontWeight: 800, color: '#fff' }} />
                    <div style={{ height: 4, width: 200, background: '#FFCC00', margin: '40px auto' }} />
                    <BlurText text="Scale your content production" frame={frame - 30} style={{ fontSize: 40, color: '#FFCC00' }} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene15_TargetAudience: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} color="#00AAFF" />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ display: 'flex', gap: 20, marginBottom: 60 }}>
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} style={{ width: 100, height: 100, borderRadius: '50%', background: `rgba(0, 170, 255, ${0.1 * i})`, border: '2px solid #00AAFF' }} />
                    ))}
                </div>
                <BlurText text="Built for SaaS founders, marketing teams, and creators" frame={frame} animateBy="words" style={{ fontSize: 50, fontWeight: 700, color: '#fff', textAlign: 'center', maxWidth: 1000 }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene16_DemoContext: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} color="#FF00AA" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ position: 'relative' }}>
                    <div style={{ fontSize: 120, opacity: 0.2, position: 'absolute', top: -100, left: -100 }}>💭</div>
                    <div style={{ fontSize: 120, position: 'absolute', bottom: -100, right: -100 }}>🎬</div>
                    <KineticFrame color="#FF00AA">
                        <BlurText text="From abstract concept to professional production" frame={frame} style={{ fontSize: 60, fontWeight: 800, textAlign: 'center', color: '#fff' }} />
                    </KineticFrame>
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene17_ResultsPromise: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ padding: 100, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                <div style={{ width: '100%', height: 300, display: 'flex', alignItems: 'flex-end', gap: 20, marginBottom: 60 }}>
                    {[40, 70, 50, 90, 100].map((h, i) => (
                        <div key={i} style={{ flex: 1, background: BRAND.accent, height: `${spring({ frame: frame - (i * 5), fps: 30 }) * h}%`, borderRadius: '10px 10px 0 0' }} />
                    ))}
                </div>
                <BlurText text="Professional videos that capture attention and drive results" frame={frame} style={{ fontSize: 60, fontWeight: 800, color: '#fff' }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene18_WorkflowHighlight: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} color="#00FF66" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ width: 800, height: 10, background: 'rgba(255,255,255,0.1)', borderRadius: 5, position: 'relative' }}>
                    <div style={{ position: 'absolute', left: 0, top: -20, width: 40, height: 40, borderRadius: '50%', background: '#00FF66' }} />
                    <div style={{ position: 'absolute', left: '50%', top: -20, width: 40, height: 40, borderRadius: '50%', background: '#00FF66' }} />
                    <div style={{ position: 'absolute', right: 0, top: -20, width: 40, height: 40, borderRadius: '50%', background: '#00FF66' }} />
                </div>
                <div style={{ position: 'absolute', bottom: 200 }}>
                    <BlurText text="Streamlined workflow replaces complex editing" frame={frame} animateBy="words" style={{ fontSize: 50, fontWeight: 700, color: '#fff', textAlign: 'center' }} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene19_SocialProof: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} color="#FFAA44" />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ fontSize: 120, fontWeight: 900, color: '#fff', marginBottom: 20 }}>
                    {Math.floor(interpolate(frame, [0, 90], [1000, 5000]))}+
                </div>
                <BlurText text="Join thousands creating studio-grade content" frame={frame} style={{ fontSize: 50, fontWeight: 700, textAlign: 'center', maxWidth: 800, color: '#fff' }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene20_FinalCTA: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <KineticFrame>
                    <BlurText text="Scale your business with TypeFrames" frame={frame} style={{ fontSize: 80, fontWeight: 900, color: '#fff', textAlign: 'center' }} />
                </KineticFrame>
            </div>
        </AbsoluteFill>
    );
};

const Scene21_ActionButton: React.FC = () => {
    const frame = useCurrentFrame();
    const btnScale = spring({ frame, fps: 30, config: { stiffness: 200 } });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} color="#00FF00" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{
                    padding: '40px 80px',
                    background: BRAND.accent,
                    borderRadius: 20,
                    transform: `scale(${btnScale})`,
                    boxShadow: `0 0 100px ${BRAND.accent}60`
                }}>
                    <BlurText text="GENERATE VIDEO NOW" frame={frame} animateBy="words" style={{ fontSize: 60, fontWeight: 900, color: '#000' }} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene22_URLDisplay: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <BlurText animateBy="words" text="typeframes.com" frame={frame} typeSpeed={2} style={{ fontSize: 100, fontWeight: 900, color: '#fff' }} />
                <div style={{ width: 400, height: 2, background: BRAND.accent, marginTop: 20 }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene23_FinalHold: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} text="TYPEFRAMES" />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ textAlign: 'center' }}>
                    <BlurText text="typeframes.com" frame={frame} style={{ fontSize: 120, fontWeight: 900, color: '#fff' }} />
                    <div style={{ marginTop: 40, opacity: 0.6 }}>
                        <BlurText text="START CREATING TODAY" frame={frame} animateBy="words" style={{ fontSize: 30, color: '#fff', letterSpacing: 10 }} />
                    </div>
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

// --- Main Composition ---

export const DURATION = 1740;

export const TypeFramesAIVideoCreation: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: "#000" }}>
            <Sequence from={0} durationInFrames={3}><Scene1_BlackIntro /></Sequence>
            <Sequence from={3} durationInFrames={72}><Scene2_HookProblem /></Sequence>
            <Sequence from={75} durationInFrames={60}><Scene3_PainAmplifier /></Sequence>
            <Sequence from={135} durationInFrames={60}><Scene4_MorePain /></Sequence>
            <Sequence from={195} durationInFrames={75}><Scene5_SolutionTransition /></Sequence>
            <Sequence from={270} durationInFrames={75}><Scene6_BrandReveal /></Sequence>
            <Sequence from={345} durationInFrames={60}><Scene7_Tagline /></Sequence>
            <Sequence from={405} durationInFrames={75}><Scene8_ValueProp1 /></Sequence>
            <Sequence from={480} durationInFrames={75}><Scene9_ValueProp2 /></Sequence>
            <Sequence from={555} durationInFrames={75}><Scene10_FeatureFast /></Sequence>
            <Sequence from={630} durationInFrames={75}><Scene11_FeatureEasy /></Sequence>
            <Sequence from={705} durationInFrames={75}><Scene12_FeaturePowerful /></Sequence>
            <Sequence from={780} durationInFrames={75}><Scene13_UseCase1 /></Sequence>
            <Sequence from={855} durationInFrames={75}><Scene14_UseCase2 /></Sequence>
            <Sequence from={930} durationInFrames={90}><Scene15_TargetAudience /></Sequence>
            <Sequence from={1020} durationInFrames={90}><Scene16_DemoContext /></Sequence>
            <Sequence from={1110} durationInFrames={90}><Scene17_ResultsPromise /></Sequence>
            <Sequence from={1200} durationInFrames={90}><Scene18_WorkflowHighlight /></Sequence>
            <Sequence from={1290} durationInFrames={90}><Scene19_SocialProof /></Sequence>
            <Sequence from={1380} durationInFrames={90}><Scene20_FinalCTA /></Sequence>
            <Sequence from={1470} durationInFrames={90}><Scene21_ActionButton /></Sequence>
            <Sequence from={1560} durationInFrames={90}><Scene22_URLDisplay /></Sequence>
            <Sequence from={1650} durationInFrames={90}><Scene23_FinalHold /></Sequence>
        </AbsoluteFill>
    );
};

export default TypeFramesAIVideoCreation;
