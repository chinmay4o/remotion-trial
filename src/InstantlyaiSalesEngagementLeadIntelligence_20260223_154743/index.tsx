import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring, useVideoConfig, Img, staticFile, Easing } from "remotion";
import { BlurText, RotatingText, CountingText, GradientText } from '../components/ReactBits';

const BRAND = {
    name: "Instantly.ai - Sales Engagement & Lead Intelligence",
    primary: "rgb(255, 255, 255)",
    url: "https://instantly.ai/",
    font: "Outfit, sans-serif",
    logo: "/screenshots/instantly-logo.svg",
    heroScreenshot: "/screenshots/instantly-hero.png",
    fullScreenshot: "/screenshots/instantly-full.png"
};

const GridBackground: React.FC<{frame: number}> = ({ frame }) => (
    <AbsoluteFill>
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, #000 0%, ${BRAND.primary}15 100%)` }} />
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)', backgroundSize: '60px 60px', transform: `translate(${frame * 0.2}px, ${frame * 0.2}px)` }} />
    </AbsoluteFill>
);

const CornerBadge: React.FC<{frame: number}> = ({ frame }) => (
    <div style={{ position: 'absolute', bottom: 40, right: 40, opacity: 0.6 }}>
        <RotatingText texts={["Instantly.ai", "★", "PREMIUM", "★"]} frame={frame} rotationInterval={900} style={{ fontSize: 12, fontWeight: 800, letterSpacing: 4, fontFamily: BRAND.font, color: BRAND.primary }} />
    </div>
);

const DepthLayer: React.FC<{frame: number}> = ({ frame }) => (
    <div style={{ position: 'absolute', top: '20%', left: '-10%', fontSize: 400, fontWeight: 900, opacity: 0.03, color: BRAND.primary, transform: 'rotate(-15deg)', fontFamily: BRAND.font }}>
        Instantly
    </div>
);

const Scene1_GridIntro: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene2_ProblemStatement: React.FC = () => {
    const frame = useCurrentFrame();
    const glow = Math.sin(frame * 0.08) * 0.3 + 0.7;
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '0 80px' }}>
                <div style={{ padding: '40px 80px', borderRadius: 24, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.1)', boxShadow: `0 0 ${60 * glow}px ${BRAND.primary}20` }}>
                    <BlurText text="Struggling to scale personalized outreach while maintaining inbox deliverability?" frame={frame} mode="words" animation="slideUp" style={{ fontSize: 72, fontWeight: 700, color: '#fff', fontFamily: BRAND.font, textAlign: 'center', lineHeight: 1.2 }} />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene3_PainAmplification: React.FC = () => {
    const frame = useCurrentFrame();
    const particles = Array.from({length: 8}, (_, i) => ({
        x: 200 + i * 150,
        y: 200 + (i % 3) * 200,
        delay: i * 10
    }));
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            {particles.map((particle, i) => {
                const opacity = interpolate(frame - particle.delay, [0, 30], [0, 0.15], {extrapolateRight: 'clamp'});
                const scale = interpolate(frame - particle.delay, [0, 60], [0.5, 1.5], {extrapolateRight: 'clamp'});
                return (
                    <div key={i} style={{ position: 'absolute', left: particle.x, top: particle.y, width: 4, height: 4, borderRadius: '50%', background: BRAND.primary, opacity, transform: `scale(${scale})` }} />
                );
            })}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <BlurText text="Manual outreach kills productivity" frame={frame} mode="words" style={{ fontSize: 64, fontWeight: 600, color: '#fff', fontFamily: BRAND.font, marginBottom: 40 }} />
                <BlurText text="Poor deliverability wastes your efforts" frame={frame - 30} mode="words" style={{ fontSize: 48, fontWeight: 400, color: 'rgba(255,255,255,0.8)', fontFamily: BRAND.font }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene4_Transition: React.FC = () => {
    const frame = useCurrentFrame();
    const scale = 1 + Math.sin(frame * 0.05) * 0.05;
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', transform: `scale(${scale})` }}>
                <BlurText text="There's a better way..." frame={frame} mode="chars" animation="slideUp" stagger={4} style={{ fontSize: 60, fontWeight: 500, color: '#fff', fontFamily: BRAND.font }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene5_BrandReveal: React.FC = () => {
    const frame = useCurrentFrame();
    const logoScale = spring({ frame: frame - 20, fps: 30, config: { stiffness: 100, damping: 15 } });
    const glow = Math.sin(frame * 0.06) * 0.4 + 0.6;
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ transform: `scale(${logoScale})`, marginBottom: 40, filter: `drop-shadow(0 0 ${40 * glow}px ${BRAND.primary})` }}>
                    <Img src={staticFile(BRAND.logo)} style={{ width: 200, height: 200, objectFit: 'contain' }} />
                </div>
                <BlurText text="Meet Instantly.ai" frame={frame} mode="words" style={{ fontSize: 90, fontWeight: 900, color: '#fff', fontFamily: BRAND.font, marginBottom: 20 }} />
                <BlurText text="Sales Engagement & Lead Intelligence" frame={frame - 25} mode="words" style={{ fontSize: 36, fontWeight: 400, color: 'rgba(255,255,255,0.8)', fontFamily: BRAND.font }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene6_Tagline: React.FC = () => {
    const frame = useCurrentFrame();
    const shimmer = Math.sin(frame * 0.1) * 0.5 + 0.5;
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ position: 'relative' }}>
                    <BlurText text="Find, Contact & Close Your Ideal Clients" frame={frame} mode="words" style={{ fontSize: 70, fontWeight: 700, color: '#fff', fontFamily: BRAND.font, textAlign: 'center' }} />
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: `linear-gradient(90deg, transparent ${shimmer * 100}%, rgba(255,255,255,0.3) ${shimmer * 100 + 10}%, transparent ${shimmer * 100 + 20}%)`, pointerEvents: 'none' }} />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene7_ValueProposition: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', textAlign: 'center' }}>
                <BlurText text="Instantly turns leads into clients" frame={frame} mode="words" style={{ fontSize: 80, fontWeight: 800, color: '#fff', fontFamily: BRAND.font, marginBottom: 30 }} />
                <BlurText text="with Automated Outreach, Deliverability Network, Lead Database & CRM" frame={frame - 30} mode="words" style={{ fontSize: 32, fontWeight: 400, color: 'rgba(255,255,255,0.8)', fontFamily: BRAND.font }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene8_Feature1: React.FC = () => {
    const frame = useCurrentFrame();
    const browserScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 80px' }}>
                <div style={{ flex: '0 0 55%', transform: `scale(${browserScale})` }}>
                    <div style={{ width: '100%', borderRadius: 12, background: '#1a1a1a', border: '1px solid #333', overflow: 'hidden', boxShadow: `0 20px 60px ${BRAND.primary}30` }}>
                        <div style={{ height: 36, background: '#0d0d0d', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8 }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41' }} />
                        </div>
                        <Img src={staticFile(BRAND.heroScreenshot)} style={{ width: '100%', display: 'block' }} />
                    </div>
                </div>
                <div style={{ flex: '0 0 40%', textAlign: 'left' }}>
                    <BlurText text="Scale Outreach with Unlimited Email Accounts" frame={frame} mode="words" style={{ fontSize: 52, fontWeight: 700, color: '#fff', fontFamily: BRAND.font, marginBottom: 20, lineHeight: 1.2 }} />
                    <BlurText text="Connect unlimited accounts that automatically rotate sending" frame={frame - 20} mode="words" style={{ fontSize: 24, color: 'rgba(255,255,255,0.7)', fontFamily: BRAND.font }} />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene9_Feature2: React.FC = () => {
    const frame = useCurrentFrame();
    const browserScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 80px' }}>
                <div style={{ flex: '0 0 40%', textAlign: 'left' }}>
                    <BlurText text="Reach Primary Inboxes with Unlimited Deliverability" frame={frame} mode="words" style={{ fontSize: 52, fontWeight: 700, color: '#fff', fontFamily: BRAND.font, marginBottom: 20, lineHeight: 1.2 }} />
                    <BlurText text="Enterprise-grade deliverability network ensures inbox placement" frame={frame - 20} mode="words" style={{ fontSize: 24, color: 'rgba(255,255,255,0.7)', fontFamily: BRAND.font }} />
                </div>
                <div style={{ flex: '0 0 55%', transform: `scale(${browserScale})` }}>
                    <div style={{ width: '100%', borderRadius: 12, background: '#1a1a1a', border: '1px solid #333', overflow: 'hidden', boxShadow: `0 20px 60px ${BRAND.primary}30` }}>
                        <div style={{ height: 36, background: '#0d0d0d', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8 }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41' }} />
                        </div>
                        <Img src={staticFile(BRAND.heroScreenshot)} style={{ width: '100%', display: 'block' }} />
                    </div>
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene10_Feature3: React.FC = () => {
    const frame = useCurrentFrame();
    const browserScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 80px' }}>
                <div style={{ flex: '0 0 55%', transform: `scale(${browserScale})` }}>
                    <div style={{ width: '100%', borderRadius: 12, background: '#1a1a1a', border: '1px solid #333', overflow: 'hidden', boxShadow: `0 20px 60px ${BRAND.primary}30` }}>
                        <div style={{ height: 36, background: '#0d0d0d', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8 }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41' }} />
                        </div>
                        <Img src={staticFile(BRAND.heroScreenshot)} style={{ width: '100%', display: 'block' }} />
                    </div>
                </div>
                <div style={{ flex: '0 0 40%', textAlign: 'left' }}>
                    <BlurText text="Find Warm Leads with Advanced Filters & Buying Signals" frame={frame} mode="words" style={{ fontSize: 48, fontWeight: 700, color: '#fff', fontFamily: BRAND.font, marginBottom: 20, lineHeight: 1.2 }} />
                    <BlurText text="Identify prospects based on technologies, headcount, and revenue" frame={frame - 20} mode="words" style={{ fontSize: 24, color: 'rgba(255,255,255,0.7)', fontFamily: BRAND.font }} />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene11_Feature4: React.FC = () => {
    const frame = useCurrentFrame();
    const browserScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 80px' }}>
                <div style={{ flex: '0 0 40%', textAlign: 'left' }}>
                    <BlurText text="Enrich and Personalize Leads with AI Prompts" frame={frame} mode="words" style={{ fontSize: 52, fontWeight: 700, color: '#fff', fontFamily: BRAND.font, marginBottom: 20, lineHeight: 1.2 }} />
                    <BlurText text="Craft personalized messaging and sequences for each prospect" frame={frame - 20} mode="words" style={{ fontSize: 24, color: 'rgba(255,255,255,0.7)', fontFamily: BRAND.font }} />
                </div>
                <div style={{ flex: '0 0 55%', transform: `scale(${browserScale})` }}>
                    <div style={{ width: '100%', borderRadius: 12, background: '#1a1a1a', border: '1px solid #333', overflow: 'hidden', boxShadow: `0 20px 60px ${BRAND.primary}30` }}>
                        <div style={{ height: 36, background: '#0d0d0d', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8 }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41' }} />
                        </div>
                        <Img src={staticFile(BRAND.heroScreenshot)} style={{ width: '100%', display: 'block' }} />
                    </div>
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene12_Feature5: React.FC = () => {
    const frame = useCurrentFrame();
    const browserScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 80px' }}>
                <div style={{ flex: '0 0 55%', transform: `scale(${browserScale})` }}>
                    <div style={{ width: '100%', borderRadius: 12, background: '#1a1a1a', border: '1px solid #333', overflow: 'hidden', boxShadow: `0 20px 60px ${BRAND.primary}30` }}>
                        <div style={{ height: 36, background: '#0d0d0d', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8 }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41' }} />
                        </div>
                        <Img src={staticFile(BRAND.heroScreenshot)} style={{ width: '100%', display: 'block' }} />
                    </div>
                </div>
                <div style={{ flex: '0 0 40%', textAlign: 'left' }}>
                    <BlurText text="Drive More Replies with AI-Powered Optimization" frame={frame} mode="words" style={{ fontSize: 52, fontWeight: 700, color: '#fff', fontFamily: BRAND.font, marginBottom: 20, lineHeight: 1.2 }} />
                    <BlurText text="Automatic A/Z testing with unlimited variations" frame={frame - 20} mode="words" style={{ fontSize: 24, color: 'rgba(255,255,255,0.7)', fontFamily: BRAND.font }} />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene13_Feature6: React.FC = () => {
    const frame = useCurrentFrame();
    const browserScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 80px' }}>
                <div style={{ flex: '0 0 40%', textAlign: 'left' }}>
                    <BlurText text="Optimize for Revenue with Campaign Pipeline Analytics" frame={frame} mode="words" style={{ fontSize: 48, fontWeight: 700, color: '#fff', fontFamily: BRAND.font, marginBottom: 20, lineHeight: 1.2 }} />
                    <BlurText text="Track opportunities, conversions, and actual revenue generated" frame={frame - 20} mode="words" style={{ fontSize: 24, color: 'rgba(255,255,255,0.7)', fontFamily: BRAND.font }} />
                </div>
                <div style={{ flex: '0 0 55%', transform: `scale(${browserScale})` }}>
                    <div style={{ width: '100%', borderRadius: 12, background: '#1a1a1a', border: '1px solid #333', overflow: 'hidden', boxShadow: `0 20px 60px ${BRAND.primary}30` }}>
                        <div style={{ height: 36, background: '#0d0d0d', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8 }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41' }} />
                        </div>
                        <Img src={staticFile(BRAND.heroScreenshot)} style={{ width: '100%', display: 'block' }} />
                    </div>
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene14_Feature7: React.FC = () => {
    const frame = useCurrentFrame();
    const browserScale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%', padding: '0 80px' }}>
                <div style={{ flex: '0 0 55%', transform: `scale(${browserScale})` }}>
                    <div style={{ width: '100%', borderRadius: 12, background: '#1a1a1a', border: '1px solid #333', overflow: 'hidden', boxShadow: `0 20px 60px ${BRAND.primary}30` }}>
                        <div style={{ height: 36, background: '#0d0d0d', display: 'flex', alignItems: 'center', padding: '0 12px', gap: 8 }}>
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ff5f57' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#ffbd2e' }} />
                            <div style={{ width: 12, height: 12, borderRadius: '50%', background: '#28ca41' }} />
                        </div>
                        <Img src={staticFile(BRAND.heroScreenshot)} style={{ width: '100%', display: 'block' }} />
                    </div>
                </div>
                <div style={{ flex: '0 0 40%', textAlign: 'left' }}>
                    <BlurText text="Eliminate Guesswork with Instantly Sales Accelerator" frame={frame} mode="words" style={{ fontSize: 48, fontWeight: 700, color: '#fff', fontFamily: BRAND.font, marginBottom: 20, lineHeight: 1.2 }} />
                    <BlurText text="50+ SOPs, 600+ email templates, 200+ proven outreach strategies" frame={frame - 20} mode="words" style={{ fontSize: 24, color: 'rgba(255,255,255,0.7)', fontFamily: BRAND.font }} />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene15_Feature8: React.FC = () => {
    const frame = useCurrentFrame();
    const icons = ['📊', '⚡', '🎯', '💼', '🚀', '✨'];
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20, marginBottom: 40 }}>
                    {icons.map((icon, i) => {
                        const delay = i * 8;
                        const iconScale = spring({ frame: Math.max(0, frame - delay), fps: 30, config: { stiffness: 200, damping: 15 } });
                        return (
                            <div key={i} style={{ width: 80, height: 80, borderRadius: 16, background: `${BRAND.primary}15`, border: `1px solid ${BRAND.primary}30`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, transform: `scale(${iconScale})` }}>
                                {icon}
                            </div>
                        );
                    })}
                </div>
                <BlurText text="See why thousands of agencies, sellers, freelancers, and teams love Instantly" frame={frame - 25} mode="words" style={{ fontSize: 48, fontWeight: 700, color: '#fff', fontFamily: BRAND.font, textAlign: 'center', marginBottom: 20 }} />
                <BlurText text="Trusted by sales professionals worldwide" frame={frame - 45} mode="words" style={{ fontSize: 28, color: 'rgba(255,255,255,0.7)', fontFamily: BRAND.font, textAlign: 'center' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene16_SocialProofStats: React.FC = () => {
    const frame = useCurrentFrame();
    const count = interpolate(frame, [0, 90], [0, 10000], {extrapolateRight: 'clamp', easing: Easing.out(Easing.ease)});
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', marginBottom: 40 }}>
                    <CountingText endValue={Math.floor(count)} frame={frame} style={{ fontSize: 120, fontWeight: 900, color: BRAND.primary, fontFamily: BRAND.font }} />
                    <span style={{ fontSize: 60, fontWeight: 700, color: '#fff', fontFamily: BRAND.font, marginLeft: 10 }}>+</span>
                </div>
                <BlurText text="Thousands of Users" frame={frame - 30} mode="words" style={{ fontSize: 72, fontWeight: 900, color: '#fff', fontFamily: BRAND.font, marginBottom: 30 }} />
                <BlurText text="Unlimited scalability • Guaranteed deliverability • AI-driven personalization" frame={frame - 60} mode="words" style={{ fontSize: 28, color: 'rgba(255,255,255,0.8)', fontFamily: BRAND.font, textAlign: 'center' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene17_Testimonial: React.FC = () => {
    const frame = useCurrentFrame();
    const testimonialScale = spring({ frame, fps: 30, config: { stiffness: 80, damping: 12 } });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', transform: `scale(${testimonialScale})` }}>
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: BRAND.primary, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, marginBottom: 40 }}>
                    👤
                </div>
                <BlurText text="Find, Contact & Close Your Ideal Clients" frame={frame} mode="words" style={{ fontSize: 64, fontWeight: 700, color: '#fff', fontFamily: BRAND.font, textAlign: 'center', marginBottom: 30 }} />
                <BlurText text="Empowering sales professionals to win new customers at scale" frame={frame - 30} mode="words" style={{ fontSize: 32, color: 'rgba(255,255,255,0.8)', fontFamily: BRAND.font, textAlign: 'center' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene18_Results: React.FC = () => {
    const frame = useCurrentFrame();
    const glow = Math.sin(frame * 0.08) * 0.4 + 0.6;
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ padding: '50px 100px', borderRadius: 30, background: 'rgba(255,255,255,0.04)', border: '2px solid rgba(255,255,255,0.1)', boxShadow: `0 0 ${80 * glow}px ${BRAND.primary}25` }}>
                    <BlurText text="Close More Deals Faster Than Ever Before" frame={frame} mode="words" style={{ fontSize: 72, fontWeight: 800, color: '#fff', fontFamily: BRAND.font, textAlign: 'center' }} />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene19_FinalCTA: React.FC = () => {
    const frame = useCurrentFrame();
    const ctaScale = 1 + Math.sin(frame * 0.1) * 0.02;
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', transform: `scale(${ctaScale})` }}>
                <BlurText text="Get Started Today" frame={frame} mode="words" style={{ fontSize: 90, fontWeight: 900, color: '#fff', fontFamily: BRAND.font, marginBottom: 40 }} />
                <BlurText text="Join thousands of sales professionals using Instantly.ai" frame={frame - 30} mode="words" style={{ fontSize: 36, color: 'rgba(255,255,255,0.8)', fontFamily: BRAND.font, textAlign: 'center' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene20_Urgency: React.FC = () => {
    const frame = useCurrentFrame();
    const urgencyPulse = Math.sin(frame * 0.15) * 0.3 + 0.7;
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ opacity: urgencyPulse }}>
                    <BlurText text="Start Scaling Your Outreach Now" frame={frame} mode="chars" animation="slideUp" stagger={2} style={{ fontSize: 70, fontWeight: 700, color: '#fff', fontFamily: BRAND.font, textAlign: 'center' }} />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene21_CTAScene: React.FC = () => {
    const frame = useCurrentFrame();
    const buttonScale = spring({ frame: frame - 20, fps: 30, config: { stiffness: 120, damping: 15 } });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ transform: `scale(${buttonScale})`, marginBottom: 40 }}>
                    <Img src={staticFile(BRAND.logo)} style={{ width: 120, height: 120, objectFit: 'contain', filter: `drop-shadow(0 0 40px ${BRAND.primary})` }} />
                </div>
                <div style={{ padding: '20px 60px', borderRadius: 50, background: `linear-gradient(135deg, ${BRAND.primary}20, rgba(255,255,255,0.1))`, border: `2px solid ${BRAND.primary}40`, marginBottom: 30 }}>
                    <BlurText text="Get Started" frame={frame} mode="words" style={{ fontSize: 64, fontWeight: 800, color: '#fff', fontFamily: BRAND.font }} />
                </div>
                <BlurText text="Visit instantly.ai to begin your free trial" frame={frame - 30} mode="words" style={{ fontSize: 28, color: 'rgba(255,255,255,0.8)', fontFamily: BRAND.font }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene22_URLDisplay: React.FC = () => {
    const frame = useCurrentFrame();
    const urlGlow = Math.sin(frame * 0.08) * 0.5 + 0.5;
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ padding: '40px 80px', borderRadius: 20, background: `rgba(255,255,255,0.05)`, border: `2px solid rgba(255,255,255,0.2)`, boxShadow: `0 0 ${100 * urlGlow}px ${BRAND.primary}30` }}>
                    <BlurText text="instantly.ai" frame={frame} mode="chars" animation="slideUp" stagger={4} style={{ fontSize: 120, fontWeight: 900, color: '#fff', fontFamily: BRAND.font }} />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene23_FinalHold: React.FC = () => {
    const frame = useCurrentFrame();
    const finalScale = spring({ frame, fps: 30, config: { stiffness: 60, damping: 20 } });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', transform: `scale(${finalScale})` }}>
                <div style={{ marginBottom: 50 }}>
                    <Img src={staticFile(BRAND.logo)} style={{ width: 150, height: 150, objectFit: 'contain', filter: `drop-shadow(0 0 50px ${BRAND.primary})` }} />
                </div>
                <BlurText text="Instantly.ai" frame={frame} mode="words" style={{ fontSize: 100, fontWeight: 900, color: '#fff', fontFamily: BRAND.font, marginBottom: 30 }} />
                <BlurText text="instantly.ai • Sales Engagement & Lead Intelligence" frame={frame - 30} mode="words" style={{ fontSize: 32, color: 'rgba(255,255,255,0.8)', fontFamily: BRAND.font, textAlign: 'center' }} />
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

export const InstantlyaiSalesEngagementLeadIntelligence: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: "#000000" }}>
            <Sequence from={0} durationInFrames={20}><Scene1_GridIntro /></Sequence>
            <Sequence from={20} durationInFrames={120}><Scene2_ProblemStatement /></Sequence>
            <Sequence from={140} durationInFrames={100}><Scene3_PainAmplification /></Sequence>
            <Sequence from={240} durationInFrames={80}><Scene4_Transition /></Sequence>
            <Sequence from={320} durationInFrames={100}><Scene5_BrandReveal /></Sequence>
            <Sequence from={420} durationInFrames={80}><Scene6_Tagline /></Sequence>
            <Sequence from={500} durationInFrames={120}><Scene7_ValueProposition /></Sequence>
            <Sequence from={620} durationInFrames={90}><Scene8_Feature1 /></Sequence>
            <Sequence from={710} durationInFrames={90}><Scene9_Feature2 /></Sequence>
            <Sequence from={800} durationInFrames={90}><Scene10_Feature3 /></Sequence>
            <Sequence from={890} durationInFrames={90}><Scene11_Feature4 /></Sequence>
            <Sequence from={980} durationInFrames={90}><Scene12_Feature5 /></Sequence>
            <Sequence from={1070} durationInFrames={90}><Scene13_Feature6 /></Sequence>
            <Sequence from={1160} durationInFrames={90}><Scene14_Feature7 /></Sequence>
            <Sequence from={1250} durationInFrames={90}><Scene15_Feature8 /></Sequence>
            <Sequence from={1340} durationInFrames={120}><Scene16_SocialProofStats /></Sequence>
            <Sequence from={1460} durationInFrames={100}><Scene17_Testimonial /></Sequence>
            <Sequence from={1560} durationInFrames={80}><Scene18_Results /></Sequence>
            <Sequence from={1640} durationInFrames={100}><Scene19_FinalCTA /></Sequence>
            <Sequence from={1740} durationInFrames={60}><Scene20_Urgency /></Sequence>
            <Sequence from={1800} durationInFrames={90}><Scene21_CTAScene /></Sequence>
            <Sequence from={1890} durationInFrames={90}><Scene22_URLDisplay /></Sequence>
            <Sequence from={1980} durationInFrames={120}><Scene23_FinalHold /></Sequence>
        </AbsoluteFill>
    );
};

export const INSTANTLYAISALESENGAGEMENTLEADINTELLIGENCE_DURATION = 2100;
export default InstantlyaiSalesEngagementLeadIntelligence;