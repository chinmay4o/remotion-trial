import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig, Img, staticFile } from "remotion";
import { BlurText, SplitText, TypewriterText, WaveText, ShinyText, RotatingText, FallingText } from '../components/ReactBits';

const BRAND = {
    name: "Groq",
    primary: "rgb(244, 62, 1)",
    url: "https://groq.com/",
    heroScreenshot: "/screenshots/groq-hero.png",
    fullScreenshot: "/screenshots/groq-full.png",
    logo: "/screenshots/groq-logo.svg"
};

// --- Global Styled Components ---

const GridBackground: React.FC<{ frame: number }> = ({ frame }) => (
    <AbsoluteFill>
        <div style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at center, ${BRAND.primary}15 0%, #000 100%)`
        }} />
        <div style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
            transform: `translate(${frame * 0.4}px, ${frame * 0.4}px)`,
            opacity: 0.5
        }} />
    </AbsoluteFill>
);

const CornerBadge: React.FC<{ frame: number }> = ({ frame }) => (
    <div style={{ position: 'absolute', bottom: -60, right: -60, width: 220, height: 220, opacity: 0.5 }}>
        <RotatingText
            texts={[BRAND.name, "FAST", "AI", "LPUs"]}
            frame={frame}
            rotationInterval={1500}
            style={{ fontSize: 14, fontWeight: 900, color: BRAND.primary, letterSpacing: 2 }}
        />
    </div>
);

const BrowserFrame: React.FC<{ children: React.ReactNode, title: string }> = ({ children, title }) => (
    <div style={{
        width: '85%',
        height: '70%',
        background: '#1a1a1a',
        borderRadius: '12px',
        overflow: 'hidden',
        boxShadow: '0 30px 60px rgba(0,0,0,0.8)',
        border: '1px solid rgba(255,255,255,0.1)',
        display: 'flex',
        flexDirection: 'column'
    }}>
        <div style={{ height: '40px', background: '#2a2a2a', display: 'flex', alignItems: 'center', padding: '0 15px', gap: '8px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#27c93f' }} />
            <div style={{ marginLeft: '20px', color: '#888', fontSize: '12px', fontFamily: 'monospace' }}>{title}</div>
        </div>
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>{children}</div>
    </div>
);

// --- Scene Components ---

const Scene1: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <WaveText text="GROQ" frame={frame} amplitude={20} style={{ fontSize: 180, fontWeight: 900, color: BRAND.primary, opacity: 0.1 }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene2: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <SplitText text="AI shouldn't be slow." frame={frame} splitType="words" direction="up" style={{ fontSize: 90, fontWeight: 800, color: '#fff', textAlign: 'center' }} />
                <BlurText text="The speed of thought is here." frame={frame - 30} style={{ fontSize: 40, color: BRAND.primary, marginTop: 20 }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene3: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill style={{ background: BRAND.primary }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <SplitText text="WAITING..." frame={frame} splitType="chars" style={{ fontSize: 150, fontWeight: 900, color: '#000' }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene4: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ padding: '0 100px', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <WaveText text="GPUs are hitting the wall." frame={frame} style={{ fontSize: 75, fontWeight: 700, color: '#fff', textAlign: 'center' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene5: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <BlurText text="Latency kills the experience." frame={frame} style={{ fontSize: 65, fontWeight: 400, color: BRAND.primary, textAlign: 'center' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene6: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <SplitText text="Stop waiting. Start building." frame={frame} splitType="words" style={{ fontSize: 80, fontWeight: 800, color: '#fff', textAlign: 'center' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene7: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <BlurText text="Meet Groq" frame={frame} style={{ fontSize: 140, fontWeight: 900, color: BRAND.primary }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene8: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <ShinyText text="Scale your business" frame={frame} style={{ fontSize: 70, fontWeight: 600, color: '#fff' }} />
                <SplitText text="with Groq" frame={frame - 20} style={{ fontSize: 90, fontWeight: 800, color: BRAND.primary }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene9: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ padding: '0 150px', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <SplitText text="Fast, low cost inference that doesn’t flake." frame={frame} style={{ fontSize: 55, fontWeight: 700, color: '#fff', textAlign: 'center' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene10: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill style={{ background: BRAND.primary }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <WaveText text="REAL TIME" frame={frame} style={{ fontSize: 130, fontWeight: 900, color: '#000' }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene11: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <TypewriterText text="Redefining AI Infrastructure" frame={frame} typeSpeed={2} style={{ fontSize: 70, fontWeight: 800, color: '#fff' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene12: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ padding: '0 100px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <SplitText text="Others rely on GPUs alone." frame={frame} style={{ fontSize: 50, fontWeight: 600, color: '#fff' }} />
                <TypewriterText text="Our edge? Custom silicon." frame={frame - 40} style={{ fontSize: 50, fontWeight: 800, color: BRAND.primary, marginTop: 20 }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene13: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <SplitText text="Instant intelligence." frame={frame} style={{ fontSize: 70, fontWeight: 700, color: BRAND.primary }} />
                <BlurText text="Deployed worldwide." frame={frame - 30} style={{ fontSize: 50, color: '#fff' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene14: React.FC = () => {
    const frame = useCurrentFrame();
    const scale = spring({ frame, fps: 30, config: { stiffness: 60 } });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', transform: `scale(${scale})` }}>
                <BrowserFrame title="groq.com/console">
                    <Img src={staticFile(BRAND.heroScreenshot)} style={{ width: '100%' }} />
                </BrowserFrame>
                <div style={{ marginTop: 40 }}>
                    <BlurText text="GroqCloud Developer Console" frame={frame - 20} style={{ fontSize: 35, color: '#fff' }} />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene15: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ padding: '0 120px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <SplitText text="The McLaren Formula 1 Team" frame={frame} style={{ fontSize: 50, fontWeight: 700, color: '#fff', textAlign: 'center' }} />
                <TypewriterText text="chooses Groq for inference." frame={frame - 40} style={{ fontSize: 40, color: BRAND.primary, marginTop: 20 }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene16: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <ShinyText text="FEATURED" frame={frame} style={{ fontSize: 130, fontWeight: 900, color: BRAND.primary }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene17: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ padding: '0 100px', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <TypewriterText text="Groq Raises $750 Million as Inference Demand Surges" frame={frame} style={{ fontSize: 45, fontWeight: 600, color: '#fff', textAlign: 'center' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene18: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <SplitText text="Day Zero Support for OpenAI Open Models" frame={frame} style={{ fontSize: 45, fontWeight: 700, color: '#fff', textAlign: 'center' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene19: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <WaveText text="Optimized for MoE" frame={frame} style={{ fontSize: 60, fontWeight: 800, color: BRAND.primary }} />
                <TypewriterText text="& Other Large Models" frame={frame - 30} style={{ fontSize: 40, color: '#fff', marginTop: 10 }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene20: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ padding: '0 100px', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <SplitText text="The McLaren F1 Team chooses Groq for inference globally." frame={frame} style={{ fontSize: 45, fontWeight: 700, color: '#fff', textAlign: 'center' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene21: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <SplitText text="7x Chat Speed" frame={frame} style={{ fontSize: 100, fontWeight: 900, color: BRAND.primary }} />
                <ShinyText text="INCREASE" frame={frame - 30} style={{ fontSize: 80, fontWeight: 800, color: '#fff' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene22: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <TypewriterText text="89% Cost Reductions" frame={frame} style={{ fontSize: 80, fontWeight: 900, color: '#fff' }} />
                <BlurText text="Efficiency redefined." frame={frame - 50} style={{ fontSize: 40, color: BRAND.primary }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene23: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ padding: '0 120px', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <BlurText text="Beyond static benchmarks to real-world global workloads." frame={frame} style={{ fontSize: 45, fontWeight: 400, color: '#fff', textAlign: 'center' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene24: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <WaveText text="Transforming the" frame={frame} style={{ fontSize: 60, fontWeight: 700, color: BRAND.primary }} />
                <SplitText text="developer experience." frame={frame - 20} style={{ fontSize: 60, fontWeight: 700, color: '#fff' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene25: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <SplitText text="3 Million" frame={frame} style={{ fontSize: 130, fontWeight: 900, color: '#fff' }} />
                <BlurText text="Developers" frame={frame - 30} style={{ fontSize: 80, fontWeight: 800, color: BRAND.primary }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene26: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ padding: '0 100px', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <TypewriterText text="High-stakes enterprises rely on Groq." frame={frame} style={{ fontSize: 50, fontWeight: 600, color: '#fff', textAlign: 'center' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene27: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <BlurText text="Real-time insights." frame={frame} style={{ fontSize: 70, fontWeight: 800, color: BRAND.primary }} />
                <SplitText text="Winning cost." frame={frame - 30} style={{ fontSize: 60, fontWeight: 700, color: '#fff' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene28: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <WaveText text="A stack literally born for this." frame={frame} style={{ fontSize: 55, fontWeight: 700, color: '#fff', textAlign: 'center' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene29: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <BlurText text="When performance" frame={frame} style={{ fontSize: 60, color: '#fff' }} />
                <ShinyText text="matters most." frame={frame - 30} style={{ fontSize: 80, fontWeight: 900, color: BRAND.primary }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene30: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <SplitText text="LPU:" frame={frame} style={{ fontSize: 100, fontWeight: 900, color: BRAND.primary }} />
                <BlurText text="High-speed hardware cartridge." frame={frame - 20} style={{ fontSize: 45, fontWeight: 600, color: '#fff' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene31: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <ShinyText text="Start Building" frame={frame} style={{ fontSize: 110, fontWeight: 900, color: BRAND.primary }} />
                <SplitText text="The future is fast." frame={frame - 40} style={{ fontSize: 40, color: '#fff' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene32: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <WaveText text="Redefine your AI today." frame={frame} style={{ fontSize: 60, fontWeight: 600, color: '#fff' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene33: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <RotatingText texts={["groq.com", "JOIN US", "BUILD FAST"]} frame={frame} rotationInterval={1000} style={{ fontSize: 90, fontWeight: 900, color: BRAND.primary }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

// --- Main Composition ---

export const Groq: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: "#000000", fontFamily: "system-ui, -apple-system, sans-serif" }}>
            <Sequence from={0} durationInFrames={20}><Scene1 /></Sequence>
            <Sequence from={20} durationInFrames={100}><Scene2 /></Sequence>
            <Sequence from={120} durationInFrames={20}><Scene3 /></Sequence>
            <Sequence from={140} durationInFrames={100}><Scene4 /></Sequence>
            <Sequence from={240} durationInFrames={80}><Scene5 /></Sequence>
            <Sequence from={320} durationInFrames={80}><Scene6 /></Sequence>
            <Sequence from={400} durationInFrames={100}><Scene7 /></Sequence>
            <Sequence from={500} durationInFrames={80}><Scene8 /></Sequence>
            <Sequence from={580} durationInFrames={100}><Scene9 /></Sequence>
            <Sequence from={680} durationInFrames={20}><Scene10 /></Sequence>
            <Sequence from={700} durationInFrames={100}><Scene11 /></Sequence>
            <Sequence from={800} durationInFrames={90}><Scene12 /></Sequence>
            <Sequence from={890} durationInFrames={90}><Scene13 /></Sequence>
            <Sequence from={980} durationInFrames={90}><Scene14 /></Sequence>
            <Sequence from={1070} durationInFrames={90}><Scene15 /></Sequence>
            <Sequence from={1160} durationInFrames={90}><Scene16 /></Sequence>
            <Sequence from={1250} durationInFrames={90}><Scene17 /></Sequence>
            <Sequence from={1340} durationInFrames={90}><Scene18 /></Sequence>
            <Sequence from={1430} durationInFrames={90}><Scene19 /></Sequence>
            <Sequence from={1520} durationInFrames={90}><Scene20 /></Sequence>
            <Sequence from={1610} durationInFrames={90}><Scene21 /></Sequence>
            <Sequence from={1700} durationInFrames={90}><Scene22 /></Sequence>
            <Sequence from={1790} durationInFrames={90}><Scene23 /></Sequence>
            <Sequence from={1880} durationInFrames={90}><Scene24 /></Sequence>
            <Sequence from={1970} durationInFrames={90}><Scene25 /></Sequence>
            <Sequence from={2060} durationInFrames={90}><Scene26 /></Sequence>
            <Sequence from={2150} durationInFrames={90}><Scene27 /></Sequence>
            <Sequence from={2240} durationInFrames={90}><Scene28 /></Sequence>
            <Sequence from={2330} durationInFrames={90}><Scene29 /></Sequence>
            <Sequence from={2420} durationInFrames={80}><Scene30 /></Sequence>
            <Sequence from={2500} durationInFrames={100}><Scene31 /></Sequence>
            <Sequence from={2600} durationInFrames={60}><Scene32 /></Sequence>
            <Sequence from={2660} durationInFrames={40}><Scene33 /></Sequence>
        </AbsoluteFill>
    );
};

export const GROQ_DURATION = 2700;
export default Groq;