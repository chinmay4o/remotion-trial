import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, spring } from "remotion";
import { BlurText } from '../components/ReactBits';

const BRAND = {
    name: "Instantly.ai",
    primary: "rgb(255, 255, 255)",
    secondary: "#e94560",
    accent: "#0f3460",
    url: "https://instantly.ai/"
};

// ============ BACKGROUND SYSTEM ============

const GridBackground: React.FC<{frame: number}> = ({ frame }) => (
    <AbsoluteFill>
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, #000 0%, ${BRAND.accent}40 100%)` }} />
        <div style={{
            position: 'absolute',
            inset: -500,
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
            transform: `translate(${frame * 0.5}px, ${frame * 0.5}px) rotate(5deg)`
        }} />
    </AbsoluteFill>
);

const DepthLayer: React.FC<{frame: number}> = ({ frame }) => (
    <div style={{ position: 'absolute', top: '15%', left: '-5%', fontSize: 350, fontWeight: 900, opacity: 0.04, color: BRAND.primary, transform: 'rotate(-10deg)', whiteSpace: 'nowrap', pointerEvents: 'none' }}>
        INSTANTLY
    </div>
);

const CornerBadge: React.FC<{frame: number}> = ({ frame }) => (
    <div style={{ position: 'absolute', bottom: 40, right: 40, width: 180, height: 180, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ position: 'absolute', width: '100%', height: '100%', border: '1px dashed rgba(255,255,255,0.2)', borderRadius: '50%', transform: `rotate(${frame * 0.5}deg)` }} />
        <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: 2, color: BRAND.primary }}>INSTANTLY</div>
    </div>
);

// ============ UI COMPONENTS ============

const BrowserMockup: React.FC<{frame: number, title: string, content?: React.ReactNode}> = ({ frame, title, content }) => {
    const scale = spring({ frame, fps: 30, config: { stiffness: 100, damping: 15 } });
    return (
        <div style={{ width: 850, height: 520, borderRadius: 16, background: '#0a0a0a', border: '1px solid #333', overflow: 'hidden', boxShadow: `0 30px 80px rgba(0,0,0,0.8)`, transform: `scale(${scale})` }}>
            <div style={{ height: 40, background: '#1a1a1a', display: 'flex', alignItems: 'center', padding: '0 16px', gap: 10, borderBottom: '1px solid #222' }}>
                <div style={{ display: 'flex', gap: 6 }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ff5f57' }} />
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ffbd2e' }} />
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#28ca41' }} />
                </div>
                <div style={{ flex: 1, height: 24, background: '#050505', borderRadius: 4, display: 'flex', alignItems: 'center', padding: '0 12px', fontSize: 10, color: '#666' }}>{BRAND.url}</div>
            </div>
            <div style={{ padding: 30, height: 'calc(100% - 40px)', background: '#050505' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#fff', marginBottom: 20 }}>{title}</div>
                {content || (
                    <div style={{ display: 'flex', gap: 20 }}>
                        <div style={{ width: 220, height: 300, background: '#111', borderRadius: 12, padding: 20 }}>
                            <div style={{ width: '100%', height: 10, background: BRAND.secondary, borderRadius: 5, marginBottom: 15 }} />
                            {[1,2,3,4,5].map(i => <div key={i} style={{ width: '80%', height: 6, background: '#222', borderRadius: 3, marginBottom: 10 }} />)}
                        </div>
                        <div style={{ flex: 1, height: 300, background: '#111', borderRadius: 12, padding: 20 }}>
                            <div style={{ width: '100%', height: 160, background: `linear-gradient(135deg, ${BRAND.accent} 0%, #000 100%)`, borderRadius: 8, marginBottom: 20 }} />
                            <div style={{ width: '60%', height: 12, background: '#333', borderRadius: 6 }} />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

const PhoneMockup: React.FC<{frame: number, children: React.ReactNode}> = ({ frame, children }) => {
    const scale = spring({ frame, fps: 30, config: { stiffness: 80, damping: 12 } });
    return (
        <div style={{ width: 300, height: 600, borderRadius: 45, background: '#1a1a1a', border: '6px solid #333', padding: 12, boxShadow: `0 40px 100px rgba(0,0,0,0.9)`, transform: `scale(${scale})` }}>
            <div style={{ width: 80, height: 25, background: '#1a1a1a', borderRadius: '0 0 15px 15px', position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', zIndex: 10 }} />
            <div style={{ background: '#000', borderRadius: 35, height: '100%', width: '100%', overflow: 'hidden', position: 'relative' }}>
                {children}
            </div>
        </div>
    );
};

// ============ SCENE COMPONENTS ============

const Scene1: React.FC = () => <AbsoluteFill style={{ background: '#000' }} />;

const Scene2: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ padding: '60px 100px', borderRadius: 30, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}>
                    <BlurText animateBy="words" text="SALES TEAMS ARE DROWNING" frame={frame} style={{ fontSize: 90, fontWeight: 900, color: '#fff', textAlign: 'center' }} />
                </div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

const Scene3: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <DepthLayer frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '0 100px' }}>
                <div style={{ display: 'flex', gap: 30, marginBottom: 50 }}>
                    {['⚠️', '🛑', '📉'].map((emoji, i) => (
                        <div key={i} style={{ fontSize: 80, transform: `translateY(${Math.sin(frame * 0.1 + i) * 20}px)` }}>{emoji}</div>
                    ))}
                </div>
                <BlurText text="Manual prospecting is killing your growth" frame={frame} style={{ fontSize: 60, fontWeight: 700, color: '#fff', textAlign: 'center' }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene4: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ width: 1000, height: 400, border: '2px solid rgba(255,255,255,0.1)', borderRadius: 24, position: 'relative', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(90deg, transparent, ${BRAND.secondary}20, transparent)`, transform: `translateX(${(frame * 10) % 1500 - 500}px)` }} />
                    <div style={{ position: 'relative', zIndex: 1, padding: 60 }}>
                        <BlurText animateBy="words" text="Competitors dominate with automated systems..." frame={frame} style={{ fontSize: 50, fontWeight: 600, color: '#fff' }} />
                    </div>
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene5: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <BrowserMockup frame={frame} title="The Growth Gap" content={
                    <div style={{ display: 'flex', alignItems: 'flex-end', gap: 20, height: 250 }}>
                        {[40, 60, 45, 90, 120, 180, 250].map((h, i) => (
                            <div key={i} style={{ flex: 1, background: i === 6 ? BRAND.secondary : '#222', height: spring({ frame: frame - (i * 5), fps: 30, config: { stiffness: 100 } }) * h, borderRadius: '8px 8px 0 0' }} />
                        ))}
                    </div>
                } />
            </div>
        </AbsoluteFill>
    );
};

const Scene6: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ transform: `scale(${1 + frame * 0.002})` }}>
                    <BlurText animateBy="words" text="INTRODUCING THE SOLUTION" frame={frame} style={{ fontSize: 80, fontWeight: 900, color: '#fff' }} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene7: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ width: 200, height: 200, background: '#fff', borderRadius: 40, marginBottom: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${frame}deg)` }}>
                    <div style={{ width: 100, height: 100, background: '#000', borderRadius: '50%' }} />
                </div>
                <BlurText animateBy="words" text="Instantly.ai" frame={frame} style={{ fontSize: 100, fontWeight: 900, color: '#fff' }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene8: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ padding: 60, border: `4px solid ${BRAND.primary}`, borderRadius: 4 }}>
                    <BlurText text="FIND • CONTACT • CLOSE" frame={frame} style={{ fontSize: 70, fontWeight: 800, color: '#fff', letterSpacing: 10 }} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene9: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', height: '100%', padding: '0 100px' }}>
                <div style={{ width: 400 }}>
                    <BlurText animateBy="words" text="Automated Outreach" frame={frame} style={{ fontSize: 60, fontWeight: 800, color: '#fff' }} />
                </div>
                <PhoneMockup frame={frame}>
                    <div style={{ padding: 20 }}>
                        <div style={{ height: 40, background: BRAND.secondary, borderRadius: 8, marginBottom: 20 }} />
                        {[1,2,3,4,5,6,7,8].map(i => (
                            <div key={i} style={{ height: 40, background: '#111', borderRadius: 8, marginBottom: 10, display: 'flex', alignItems: 'center', padding: '0 10px' }}>
                                <div style={{ width: 20, height: 20, borderRadius: '50%', background: BRAND.accent, marginRight: 10 }} />
                                <div style={{ width: '60%', height: 8, background: '#222', borderRadius: 4 }} />
                            </div>
                        ))}
                    </div>
                </PhoneMockup>
            </div>
        </AbsoluteFill>
    );
};

const Scene10: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 30, marginBottom: 50 }}>
                    {['Agencies', 'Sellers', 'Teams'].map((text, i) => (
                        <div key={i} style={{ padding: '20px 40px', background: BRAND.accent, borderRadius: 12, color: '#fff', fontWeight: 700, fontSize: 30 }}>{text}</div>
                    ))}
                </div>
                <BlurText text="The All-In-One Growth Engine" frame={frame} style={{ fontSize: 50, fontWeight: 600, color: '#fff' }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene11: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <BrowserMockup frame={frame} title="Unlimited Email Accounts" content={
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 15 }}>
                        {Array(12).fill(0).map((_, i) => (
                            <div key={i} style={{ height: 60, background: '#111', borderRadius: 8, border: '1px solid #222', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <div style={{ width: 30, height: 30, borderRadius: '50%', background: `hsl(${i * 30}, 70%, 50%)` }} />
                            </div>
                        ))}
                    </div>
                } />
            </div>
        </AbsoluteFill>
    );
};

const Scene12: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 120, marginBottom: 20 }}>📥</div>
                    <BlurText animateBy="words" text="Reach Primary Inboxes" frame={frame} style={{ fontSize: 70, fontWeight: 900, color: '#fff' }} />
                    <div style={{ fontSize: 40, color: BRAND.secondary, marginTop: 20, opacity: Math.min(1, (frame - 20) / 20) }}>Unlimited Deliverability</div>
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene13: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <BrowserMockup frame={frame} title="Lead Intelligence" content={
                    <div style={{ padding: 10 }}>
                        <div style={{ height: 40, background: '#1a1a1a', borderRadius: 8, marginBottom: 20, display: 'flex', alignItems: 'center', padding: '0 15px' }}>
                            <div style={{ width: 100, height: 10, background: BRAND.accent, borderRadius: 5 }} />
                        </div>
                        <div style={{ display: 'flex', gap: 10 }}>
                            <div style={{ flex: 1, height: 200, background: '#111', borderRadius: 8 }} />
                            <div style={{ flex: 1, height: 200, background: '#111', borderRadius: 8 }} />
                        </div>
                    </div>
                } />
            </div>
        </AbsoluteFill>
    );
};

const Scene14: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ width: 800, padding: 60, background: 'rgba(255,255,255,0.02)', borderRadius: 30, border: '1px solid rgba(255,255,255,0.1)' }}>
                    <div style={{ color: BRAND.secondary, fontSize: 24, fontWeight: 800, marginBottom: 20 }}>AI POWERED</div>
                    <BlurText animateBy="words" text="Enrich and Personalize Leads with AI Prompts" frame={frame} style={{ fontSize: 50, fontWeight: 700, color: '#fff' }} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene15: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <PhoneMockup frame={frame}>
                    <div style={{ padding: 30, display: 'flex', flexDirection: 'column', height: '100%' }}>
                        <div style={{ flex: 1, background: '#111', borderRadius: 20, marginBottom: 20, padding: 20 }}>
                            <div style={{ width: '40%', height: 10, background: BRAND.secondary, borderRadius: 5, marginBottom: 20 }} />
                            <div style={{ width: '100%', height: 100, background: '#222', borderRadius: 10 }} />
                        </div>
                        <div style={{ height: 60, background: BRAND.accent, borderRadius: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800 }}>OPTIMIZE</div>
                    </div>
                </PhoneMockup>
            </div>
        </AbsoluteFill>
    );
};

const Scene16: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <BrowserMockup frame={frame} title="Campaign Pipeline Analytics" content={
                    <div style={{ display: 'flex', gap: 20 }}>
                        <div style={{ flex: 1, height: 250, border: '1px solid #333', borderRadius: 12, padding: 15 }}>
                            <div style={{ width: 50, height: 50, borderRadius: '50%', border: `4px solid ${BRAND.secondary}`, borderTopColor: 'transparent', transform: `rotate(${frame * 5}deg)` }} />
                        </div>
                        <div style={{ flex: 1, height: 250, border: '1px solid #333', borderRadius: 12, padding: 15 }}>
                            <div style={{ width: '100%', height: 10, background: '#222', borderRadius: 5, marginBottom: 10 }} />
                            <div style={{ width: '70%', height: 10, background: '#222', borderRadius: 5 }} />
                        </div>
                    </div>
                } />
            </div>
        </AbsoluteFill>
    );
};

const Scene17: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ padding: 80, background: BRAND.accent, borderRadius: '50%', width: 600, height: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                    <BlurText animateBy="words" text="Sales Accelerator" frame={frame} style={{ fontSize: 70, fontWeight: 900, color: '#fff' }} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene18: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20 }}>
                    {Array(8).fill(0).map((_, i) => (
                        <div key={i} style={{ width: 150, height: 150, background: '#111', borderRadius: 20, border: '1px solid #333', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40, transform: `scale(${spring({ frame: frame - (i * 3), fps: 30 })})` }}>
                            {['⭐', '🔥', '💎', '🚀', '📈', '✅', '💰', '✨'][i]}
                        </div>
                    ))}
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene19: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ width: 900, height: 500, background: 'rgba(255,255,255,0.02)', borderRadius: 40, border: '1px solid rgba(255,255,255,0.1)', display: 'flex', overflow: 'hidden' }}>
                    <div style={{ flex: 1, padding: 60, borderRight: '1px solid rgba(255,255,255,0.1)' }}>
                        <div style={{ fontSize: 80, fontWeight: 900, color: BRAND.secondary }}>600+</div>
                        <div style={{ fontSize: 30, color: '#fff' }}>Templates</div>
                    </div>
                    <div style={{ flex: 1, padding: 60 }}>
                        <div style={{ fontSize: 80, fontWeight: 900, color: BRAND.primary }}>Expert</div>
                        <div style={{ fontSize: 30, color: '#fff' }}>SOPs</div>
                    </div>
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene20: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ display: 'flex', gap: -20, marginBottom: 40 }}>
                    {Array(5).fill(0).map((_, i) => (
                        <div key={i} style={{ width: 100, height: 100, borderRadius: '50%', background: '#333', border: '4px solid #000', marginLeft: -20, transform: `scale(${spring({ frame: frame - (i * 5), fps: 30 })})` }} />
                    ))}
                </div>
                <BlurText text="Trusted by THOUSANDS of agencies" frame={frame} style={{ fontSize: 50, fontWeight: 800, color: '#fff' }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene21: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ width: 800, height: 300, background: BRAND.secondary, borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${Math.sin(frame * 0.05) * 2}deg)` }}>
                    <BlurText animateBy="words" text="HIGH-CONVERSION MACHINE" frame={frame} style={{ fontSize: 60, fontWeight: 900, color: '#fff' }} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene22: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 150, marginBottom: 30 }}>🎯</div>
                    <BlurText animateBy="words" text="Unmatched Scale and Precision" frame={frame} style={{ fontSize: 60, fontWeight: 800, color: '#fff' }} />
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene23: React.FC = () => {
    const frame = useCurrentFrame();
    const buttonScale = spring({ frame: frame - 20, fps: 30, config: { stiffness: 100, damping: 12 } });
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ padding: '40px 80px', background: '#fff', borderRadius: 100, transform: `scale(${buttonScale})` }}>
                    <span style={{ fontSize: 60, fontWeight: 900, color: '#000' }}>GET STARTED NOW</span>
                </div>
            </div>
        </AbsoluteFill>
    );
};

const Scene24: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <BlurText animateBy="words" text="JOIN THE BEST" frame={frame} style={{ fontSize: 100, fontWeight: 900, color: '#fff' }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene25: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <BlurText text="Instantly.ai" frame={frame} style={{ fontSize: 120, fontWeight: 900, color: '#fff', marginBottom: 20 }} />
                <div style={{ height: 4, width: 200, background: BRAND.secondary, transform: `scaleX(${spring({ frame, fps: 30 })})` }} />
            </div>
        </AbsoluteFill>
    );
};

const Scene26: React.FC = () => {
    const frame = useCurrentFrame();
    return (
        <AbsoluteFill>
            <GridBackground frame={frame} />
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
                <div style={{ padding: 40, border: '1px solid rgba(255,255,255,0.2)', borderRadius: 20, background: 'rgba(0,0,0,0.5)' }}>
                    <BlurText text="instantly.ai" frame={frame} style={{ fontSize: 80, fontWeight: 900, color: '#fff' }} />
                </div>
                <div style={{ marginTop: 40, color: 'rgba(255,255,255,0.5)', fontSize: 24, letterSpacing: 4, opacity: Math.min(1, (frame - 30) / 20) }}>SALES ENGAGEMENT & LEAD INTELLIGENCE</div>
            </div>
            <CornerBadge frame={frame} />
        </AbsoluteFill>
    );
};

// ============ MAIN COMPONENT ============

export const InstantlyaiSalesEngagementLeadIntelligence: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: "#000000", fontFamily: "system-ui, -apple-system, sans-serif" }}>
            <Sequence from={0} durationInFrames={3}><Scene1 /></Sequence>
            <Sequence from={3} durationInFrames={47}><Scene2 /></Sequence>
            <Sequence from={50} durationInFrames={80}><Scene3 /></Sequence>
            <Sequence from={130} durationInFrames={80}><Scene4 /></Sequence>
            <Sequence from={210} durationInFrames={80}><Scene5 /></Sequence>
            <Sequence from={290} durationInFrames={80}><Scene6 /></Sequence>
            <Sequence from={370} durationInFrames={100}><Scene7 /></Sequence>
            <Sequence from={470} durationInFrames={80}><Scene8 /></Sequence>
            <Sequence from={550} durationInFrames={100}><Scene9 /></Sequence>
            <Sequence from={650} durationInFrames={80}><Scene10 /></Sequence>
            <Sequence from={730} durationInFrames={90}><Scene11 /></Sequence>
            <Sequence from={820} durationInFrames={80}><Scene12 /></Sequence>
            <Sequence from={900} durationInFrames={90}><Scene13 /></Sequence>
            <Sequence from={990} durationInFrames={80}><Scene14 /></Sequence>
            <Sequence from={1070} durationInFrames={90}><Scene15 /></Sequence>
            <Sequence from={1160} durationInFrames={80}><Scene16 /></Sequence>
            <Sequence from={1240} durationInFrames={90}><Scene17 /></Sequence>
            <Sequence from={1330} durationInFrames={90}><Scene18 /></Sequence>
            <Sequence from={1420} durationInFrames={80}><Scene19 /></Sequence>
            <Sequence from={1500} durationInFrames={100}><Scene20 /></Sequence>
            <Sequence from={1600} durationInFrames={100}><Scene21 /></Sequence>
            <Sequence from={1700} durationInFrames={100}><Scene22 /></Sequence>
            <Sequence from={1800} durationInFrames={100}><Scene23 /></Sequence>
            <Sequence from={1900} durationInFrames={60}><Scene24 /></Sequence>
            <Sequence from={1960} durationInFrames={80}><Scene25 /></Sequence>
            <Sequence from={2040} durationInFrames={100}><Scene26 /></Sequence>
        </AbsoluteFill>
    );
};

export const INSTANTLYAISALESENGAGEMENTLEADINTELLIGENCE_DURATION = 2140;
export default InstantlyaiSalesEngagementLeadIntelligence;
