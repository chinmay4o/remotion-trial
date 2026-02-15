import React from "react";
import { Sequence, useCurrentFrame, interpolate, Easing, spring, useVideoConfig } from "remotion";
import { COLORS, MotionStage, PremiumText, CodeWindow, useMotionTiming, FloatingParticle } from "./PremiumComponents";

const SceneWrapper: React.FC<{ children: React.ReactNode; stagger?: number }> = ({ children, stagger = 0 }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();
    const entry = spring({ frame: frame - stagger, fps, config: { stiffness: 60, damping: 15 } });

    return (
        <div style={{
            opacity: entry,
            transform: `scale(${interpolate(entry, [0, 1], [0.95, 1])}) translateY(${interpolate(entry, [0, 1], [20, 0])}px)`,
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            flexDirection: "column",
        }}>
            {children}
        </div>
    );
};

const IntroScene: React.FC = () => {
    return (
        <SceneWrapper>
            {Array.from({ length: 20 }).map((_, i) => (
                <FloatingParticle key={i} x={Math.random() * 100} y={Math.random() * 100} delay={i * 10} />
            ))}
            <PremiumText
                text="CodeBuddy"
                style={{ fontSize: "140px", fontWeight: 900, color: COLORS.primary, letterSpacing: "-4px" }}
            />
        </SceneWrapper>
    );
};

const PainPointScene: React.FC = () => {
    const buggyCode = `function processOrder(order) {
  const data = fetchOrderData(order.id);
  // Missing null check
  if (data.status === 'PAID') {
    shipOrder(order);
  }
}`;

    return (
        <SceneWrapper>
            <CodeWindow
                title="order_processor.js"
                code={buggyCode}
                highlights={[3]}
                style={{ transform: "rotate(-1deg)", marginBottom: "40px" }}
            />
            <PremiumText
                text="Finding bugs in production"
                style={{ fontSize: "70px", fontWeight: 800, color: "#FFFFFF" }}
                delay={20}
            />
        </SceneWrapper>
    );
};

const HardScene: React.FC = () => {
    const frame = useCurrentFrame();
    const shake = Math.sin(frame * 0.8) * 4;

    return (
        <SceneWrapper>
            <div style={{ transform: `translateX(${shake}px) rotate(-3deg) scale(1.1)` }}>
                <div style={{
                    fontSize: "180px",
                    fontWeight: 900,
                    color: COLORS.error,
                    textTransform: "uppercase",
                    letterSpacing: "-8px",
                    filter: "drop-shadow(0 0 40px rgba(255,77,77,0.4))"
                }}>
                    IS HAAARD!
                </div>
            </div>
        </SceneWrapper>
    );
};

const ProblemScene: React.FC = () => {
    return (
        <SceneWrapper>
            <PremiumText
                text="Code reviews take forever"
                style={{ fontSize: "100px", fontWeight: 900, color: "#FFFFFF", maxWidth: "1200px" }}
            />
        </SceneWrapper>
    );
};

const HookScene: React.FC = () => {
    return (
        <SceneWrapper>
            <PremiumText
                text="What if you could..."
                style={{ fontSize: "85px", fontWeight: 700, color: "rgba(255,255,255,0.8)" }}
            />
        </SceneWrapper>
    );
};

const CatchScene: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <SceneWrapper>
            <div style={{ position: "relative" }}>
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                    <div key={i} style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        width: "400px",
                        height: "2px",
                        background: COLORS.primary,
                        transform: `translate(-50%, -50%) rotate(${angle}deg) translateX(${200 + Math.sin(frame * 0.1 + i) * 30}px)`,
                        opacity: 0.2
                    }} />
                ))}
                <div style={{
                    fontSize: "240px",
                    fontWeight: 900,
                    color: COLORS.primary,
                    textTransform: "uppercase",
                    letterSpacing: "-12px",
                    filter: `drop-shadow(0 0 50px ${COLORS.primary}88)`
                }}>
                    catch
                </div>
            </div>
        </SceneWrapper>
    );
};

const ValuePropScene: React.FC = () => {
    return (
        <SceneWrapper>
            <PremiumText
                text="every bug before it hits production?"
                style={{ fontSize: "80px", fontWeight: 800, color: "#FFFFFF", textAlign: "center", maxWidth: "1400px" }}
            />
        </SceneWrapper>
    );
};

const AIPrecisionScene: React.FC = () => {
    const { glowPulse } = useMotionTiming();
    return (
        <SceneWrapper>
            <div style={{
                padding: "30px 60px",
                borderRadius: "100px",
                background: COLORS.cardBackground,
                border: `1px solid ${COLORS.secondary}${Math.round(glowPulse * 50).toString(16)}`,
                boxShadow: `0 0 30px ${COLORS.secondary}11`
            }}>
                <PremiumText
                    text="With AI-powered precision"
                    style={{ fontSize: "65px", fontWeight: 800, color: COLORS.secondary }}
                />
            </div>
        </SceneWrapper>
    );
};

const AnalysisScene: React.FC = () => {
    const frame = useCurrentFrame();
    const progress = Math.min(100, (frame / 70) * 100);

    return (
        <SceneWrapper>
            <div style={{ width: "900px", position: "relative" }}>
                <div style={{ height: "6px", width: "100%", background: "rgba(255,255,255,0.05)", borderRadius: "3px", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${progress}%`, background: COLORS.secondary, boxShadow: `0 0 30px ${COLORS.secondary}44` }} />
                </div>
                <div style={{ marginTop: "40px", textAlign: "center", color: COLORS.secondary, fontFamily: "monospace", fontSize: "32px", letterSpacing: "4px", fontWeight: 900 }}>
                    ANALYZING LOGIC... {Math.floor(progress)}%
                </div>
            </div>
        </SceneWrapper>
    );
};

const BrandRevealScene: React.FC = () => {
    return (
        <SceneWrapper>
            <div style={{
                padding: "60px 100px",
                background: "rgba(255,255,255,0.03)",
                borderRadius: "32px",
                border: `1px solid ${COLORS.border}`,
                backdropFilter: "blur(20px)"
            }}>
                <PremiumText
                    text="CodeBuddy"
                    style={{ fontSize: "140px", fontWeight: 900, color: "#FFFFFF", letterSpacing: "-4px" }}
                />
            </div>
        </SceneWrapper>
    );
};

const GitHubIntegrationScene: React.FC = () => {
    const prCode = `@@ -12,4 +12,4 @@
- if (user.authenticated) {
+ if (user?.authenticated) {
    return true;
  }`;

    return (
        <SceneWrapper>
            <div style={{ position: "absolute", top: "100px", left: "100px" }}>
                <PremiumText text="GitHub Integration" style={{ fontSize: "40px", color: "rgba(255,255,255,0.4)", fontWeight: 700 }} />
            </div>
            <CodeWindow
                title="Pull Request #842"
                code={prCode}
                style={{ transform: "scale(1.1)" }}
            />
            <div style={{ marginTop: "40px", color: COLORS.success, fontWeight: 900, fontSize: "36px", letterSpacing: "2px" }}>
                PASSED ALL CHECKS
            </div>
        </SceneWrapper>
    );
};

const StatsScene: React.FC = () => {
    const frame = useCurrentFrame();
    const count = Math.floor(interpolate(frame, [0, 80], [0, 50000], { easing: Easing.out(Easing.cubic) }));

    return (
        <SceneWrapper>
            <div style={{ fontSize: "180px", fontWeight: 900, color: "#FFFFFF", letterSpacing: "-8px" }}>
                {count.toLocaleString()}+
            </div>
            <div style={{ fontSize: "40px", color: COLORS.primary, fontWeight: 700, marginTop: "20px" }}>
                DEVELOPERS TRUST CODEBUDDY
            </div>
        </SceneWrapper>
    );
};

const FeatureScene: React.FC<{ text: string, color: string }> = ({ text, color }) => {
    return (
        <SceneWrapper>
            <div style={{
                padding: "40px 80px",
                background: `${color}11`,
                borderRadius: "24px",
                border: `1px solid ${color}44`,
                boxShadow: `0 0 40px ${color}11`
            }}>
                <PremiumText text={text} style={{ fontSize: "100px", fontWeight: 900, color: color }} />
            </div>
        </SceneWrapper>
    );
};

const CTAScene: React.FC = () => {
    const { glowPulse } = useMotionTiming();
    return (
        <SceneWrapper>
            <PremiumText text="Get Started Today" style={{ fontSize: "90px", fontWeight: 900, color: "#FFFFFF", marginBottom: "60px" }} />
            <div style={{
                padding: "30px form-control80px",
                background: COLORS.primary,
                borderRadius: "100px",
                fontSize: "50px",
                fontWeight: 900,
                color: "#FFFFFF",
                boxShadow: `0 0 ${glowPulse * 60}px ${COLORS.primary}`,
                cursor: "pointer"
            }}>
                codebuddy.ai
            </div>
        </SceneWrapper>
    );
};

export const CodeBuddy: React.FC = () => {
    return (
        <MotionStage>
            <Sequence from={0} durationInFrames={50}><IntroScene /></Sequence>
            <Sequence from={50} durationInFrames={80}><PainPointScene /></Sequence>
            <Sequence from={130} durationInFrames={40}><HardScene /></Sequence>
            <Sequence from={170} durationInFrames={70}><ProblemScene /></Sequence>
            <Sequence from={240} durationInFrames={60}><HookScene /></Sequence>
            <Sequence from={300} durationInFrames={70}><CatchScene /></Sequence>
            <Sequence from={370} durationInFrames={90}><ValuePropScene /></Sequence>
            <Sequence from={460} durationInFrames={70}><AIPrecisionScene /></Sequence>
            <Sequence from={530} durationInFrames={90}><AnalysisScene /></Sequence>
            <Sequence from={620} durationInFrames={100}><BrandRevealScene /></Sequence>

            {/* Extended Features */}
            <Sequence from={720} durationInFrames={120}><GitHubIntegrationScene /></Sequence>
            <Sequence from={840} durationInFrames={100}><StatsScene /></Sequence>

            {/* Quick Feature Hits */}
            <Sequence from={940} durationInFrames={40}><FeatureScene text="FAST" color={COLORS.primary} /></Sequence>
            <Sequence from={980} durationInFrames={40}><FeatureScene text="EASY" color={COLORS.secondary} /></Sequence>
            <Sequence from={1020} durationInFrames={40}><FeatureScene text="POWERFUL" color={COLORS.accent} /></Sequence>

            {/* Conclusion */}
            <Sequence from={1060} durationInFrames={120}><CTAScene /></Sequence>
            <Sequence from={1180} durationInFrames={CODEBUDDY_DURATION - 1180}>
                <SceneWrapper>
                    <div style={{ fontSize: "120px", fontWeight: 900, color: "rgba(255,255,255,0.1)" }}>THANK YOU</div>
                </SceneWrapper>
            </Sequence>
        </MotionStage>
    );
};

export const CODEBUDDY_DURATION = 1400; // Adjusted for a punchier 45s version
export default CodeBuddy;