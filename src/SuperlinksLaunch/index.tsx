/**
 * SUPERLINKS LAUNCH VIDEO - STORYMOTION VERSION
 * ==============================================
 * Premium launch video using storytelling-driven approach
 *
 * NARRATIVE ARC (hero-journey):
 * 1. HOOK → Attention grab with bold statement
 * 2. EMPATHY → "We understand your struggle"
 * 3. CONFLICT → Show the chaos of scattered tools
 * 4. TENSION → Build anticipation for solution
 * 5. REVELATION → Introduce Superlinks with dramatic reveal
 * 6. TRANSFORMATION → Before/after with platform screenshot
 * 7. FEATURES → Showcase capabilities (varied layouts)
 * 8. CELEBRATION → Success metrics and social proof
 * 9. CTA → Turn Knowledge Into Income
 */

import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig, Img, staticFile, spring } from "remotion";
import { COLORS, TYPOGRAPHY, getSceneFrames } from "./designSystem";

// StoryMotion imports
import {
    KineticText,
    ClipPathReveal,
    DrawingCheckmark,
    DrawingUnderline,
    Transform3D,
} from "../StoryMotion/primitives";

// ============================================
// SCENE COMPONENTS
// ============================================

/**
 * SCENE 1: HOOK
 * Bold statement to grab attention
 */
const HookScene: React.FC<{ start: number; end: number }> = ({ start, end }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < start || frame > end) return null;

    const progress = spring({
        frame: frame - start,
        fps,
        config: { damping: 12, stiffness: 100 },
    });

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
            {/* Gradient accent */}
            <div
                style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 600,
                    height: 600,
                    background: `radial-gradient(circle, ${COLORS.primary}20 0%, transparent 70%)`,
                    opacity: progress,
                }}
            />

            {/* Main hook text - Kinetic cascade */}
            <KineticText
                text="Your expertise"
                startFrame={start + 5}
                exitFrame={end - 15}
                mode="cascade"
                fontSize={TYPOGRAPHY.headline}
                fontWeight={TYPOGRAPHY.bold}
                color={COLORS.text}
                y={-60}
                characterDelay={2}
            />

            <KineticText
                text="is worth more."
                startFrame={start + 25}
                exitFrame={end - 15}
                mode="wave"
                fontSize={TYPOGRAPHY.headline}
                fontWeight={TYPOGRAPHY.bold}
                gradient={COLORS.gradientPrimary}
                y={40}
                characterDelay={2}
            />
        </AbsoluteFill>
    );
};

/**
 * SCENE 2: EMPATHY
 * "We understand the struggle"
 */
const EmpathyScene: React.FC<{ start: number; end: number }> = ({ start, end }) => {
    const frame = useCurrentFrame();

    if (frame < start || frame > end) return null;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
            {/* Muted gradient for empathy mood */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: `linear-gradient(135deg, ${COLORS.backgroundLight} 0%, ${COLORS.background} 100%)`,
                }}
            />

            {/* Tag */}
            <ClipPathReveal
                type="wipe"
                direction="down"
                startFrame={start}
                exitFrame={end - 20}
            >
                <div
                    style={{
                        position: "absolute",
                        top: "25%",
                        left: "50%",
                        transform: "translateX(-50%)",
                        padding: "12px 28px",
                        backgroundColor: `${COLORS.chaos}30`,
                        borderRadius: 9999,
                        border: `1px solid ${COLORS.chaos}50`,
                    }}
                >
                    <span style={{ color: COLORS.textMuted, fontSize: TYPOGRAPHY.tag, fontWeight: TYPOGRAPHY.semibold, letterSpacing: 2 }}>
                        THE CREATOR'S DILEMMA
                    </span>
                </div>
            </ClipPathReveal>

            {/* Empathy message */}
            <KineticText
                text="You have the knowledge."
                startFrame={start + 15}
                exitFrame={end - 15}
                mode="reveal"
                fontSize={TYPOGRAPHY.subheadline}
                fontWeight={TYPOGRAPHY.semibold}
                color={COLORS.text}
                y={-20}
                characterDelay={1}
            />

            <KineticText
                text="But monetizing it feels impossible."
                startFrame={start + 40}
                exitFrame={end - 15}
                mode="typewriter"
                fontSize={TYPOGRAPHY.body}
                color={COLORS.textMuted}
                y={50}
                characterDelay={1}
            />
        </AbsoluteFill>
    );
};

/**
 * SCENE 3: CONFLICT
 * Show the chaos of scattered tools
 */
const ConflictScene: React.FC<{ start: number; end: number }> = ({ start, end }) => {
    const frame = useCurrentFrame();

    if (frame < start || frame > end) return null;

    // Chaotic elements that scatter
    const chaosItems = [
        { text: "Landing pages", x: -400, y: -150, delay: 0 },
        { text: "Email tools", x: 350, y: -120, delay: 5 },
        { text: "Payment processors", x: -320, y: 80, delay: 10 },
        { text: "Analytics", x: 400, y: 140, delay: 15 },
        { text: "Course platforms", x: -150, y: 200, delay: 20 },
        { text: "Social links", x: 200, y: -200, delay: 25 },
    ];

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
            {/* Dark chaotic background */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: `radial-gradient(circle at 30% 30%, ${COLORS.chaosBg} 0%, ${COLORS.background} 70%)`,
                }}
            />

            {/* Scattered tool names */}
            {chaosItems.map((item, i) => (
                <KineticText
                    key={i}
                    text={item.text}
                    startFrame={start + item.delay}
                    exitFrame={end - 20}
                    mode="scatter"
                    fontSize={24}
                    fontWeight={TYPOGRAPHY.regular}
                    color={COLORS.textDim}
                    x={item.x}
                    y={item.y}
                    scatterRadius={100}
                    characterDelay={0}
                />
            ))}

            {/* Central pain point */}
            <KineticText
                text="10+ tools"
                startFrame={start + 35}
                exitFrame={end - 15}
                mode="glitch"
                fontSize={TYPOGRAPHY.headline}
                fontWeight={TYPOGRAPHY.bold}
                color={COLORS.chaos}
                y={-30}
                glitchIntensity={15}
            />

            <KineticText
                text="Zero cohesion"
                startFrame={start + 50}
                exitFrame={end - 15}
                mode="cascade"
                fontSize={TYPOGRAPHY.subheadline}
                color={COLORS.textDim}
                y={50}
            />
        </AbsoluteFill>
    );
};

/**
 * SCENE 4: TENSION
 * Build anticipation
 */
const TensionScene: React.FC<{ start: number; end: number }> = ({ start, end }) => {
    const frame = useCurrentFrame();

    if (frame < start || frame > end) return null;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
            {/* Building gradient tension */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: `radial-gradient(circle at 50% 50%, ${COLORS.primary}10 0%, transparent 60%)`,
                    opacity: Math.min(1, (frame - start) / 30),
                }}
            />

            <KineticText
                text="What if..."
                startFrame={start + 5}
                exitFrame={end - 10}
                mode="typewriter"
                fontSize={TYPOGRAPHY.headline}
                fontWeight={TYPOGRAPHY.bold}
                color={COLORS.text}
                characterDelay={4}
            />
        </AbsoluteFill>
    );
};

/**
 * SCENE 5: REVELATION
 * Introduce Superlinks with dramatic reveal
 */
const RevelationScene: React.FC<{ start: number; end: number }> = ({ start, end }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < start || frame > end) return null;

    const revealProgress = spring({
        frame: Math.max(0, frame - start - 20),
        fps,
        config: { damping: 15, stiffness: 80 },
    });

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
            {/* Energetic gradient background */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: `
                        radial-gradient(circle at 30% 40%, ${COLORS.primary}25 0%, transparent 50%),
                        radial-gradient(circle at 70% 60%, ${COLORS.accent}20 0%, transparent 50%)
                    `,
                    opacity: revealProgress,
                }}
            />

            {/* Circle reveal for brand */}
            <ClipPathReveal
                type="circle"
                circleOrigin={{ x: 50, y: 50 }}
                startFrame={start}
                exitFrame={end - 15}
            >
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    {/* Tag */}
                    <div
                        style={{
                            padding: "12px 28px",
                            backgroundColor: `${COLORS.primary}15`,
                            borderRadius: 9999,
                            border: `1px solid ${COLORS.primary}30`,
                            marginBottom: 40,
                        }}
                    >
                        <span style={{ color: COLORS.primary, fontSize: TYPOGRAPHY.tag, fontWeight: TYPOGRAPHY.semibold, letterSpacing: 2 }}>
                            INTRODUCING
                        </span>
                    </div>

                    {/* Brand name with gradient */}
                    <KineticText
                        text="Superlinks"
                        startFrame={start + 15}
                        exitFrame={end - 10}
                        mode="bounce"
                        fontSize={TYPOGRAPHY.hero}
                        fontWeight={TYPOGRAPHY.black}
                        gradient={COLORS.gradientPrimary}
                        characterDelay={3}
                    />

                    {/* Tagline */}
                    <KineticText
                        text="One platform. Infinite possibilities."
                        startFrame={start + 50}
                        exitFrame={end - 10}
                        mode="reveal"
                        fontSize={TYPOGRAPHY.body}
                        color={COLORS.textMuted}
                        y={80}
                        characterDelay={1}
                    />
                </div>
            </ClipPathReveal>

            {/* Decorative underline */}
            <DrawingUnderline
                width={400}
                curved
                startFrame={start + 60}
                exitFrame={end - 10}
                color={COLORS.primary}
                y={45}
            />
        </AbsoluteFill>
    );
};

/**
 * SCENE 6: TRANSFORMATION
 * Before/after with platform screenshot
 */
const TransformationScene: React.FC<{ start: number; end: number }> = ({ start, end }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < start || frame > end) return null;

    const screenshotProgress = spring({
        frame: Math.max(0, frame - start - 30),
        fps,
        config: { damping: 20, stiffness: 60 },
    });

    const exitProgress = frame > end - 30
        ? spring({ frame: frame - (end - 30), fps, config: { damping: 20, stiffness: 100 } })
        : 0;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
            {/* Gradient background */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: `linear-gradient(180deg, ${COLORS.backgroundLight} 0%, ${COLORS.background} 100%)`,
                }}
            />

            {/* "Everything in one place" text at top */}
            <KineticText
                text="Everything in one place"
                startFrame={start + 5}
                exitFrame={end - 25}
                mode="cascade"
                fontSize={TYPOGRAPHY.subheadline}
                fontWeight={TYPOGRAPHY.bold}
                color={COLORS.text}
                y={-350}
                characterDelay={1}
            />

            {/* Hero screenshot with 3D tilt reveal */}
            <Transform3D
                startFrame={start + 30}
                exitFrame={end - 20}
                mode="tilt"
                tiltX={15}
                tiltY={-10}
                y={30}
            >
                <div
                    style={{
                        transform: `scale(${0.8 + screenshotProgress * 0.2}) translateY(${(1 - screenshotProgress) * 50}px)`,
                        opacity: screenshotProgress * (1 - exitProgress),
                        borderRadius: 16,
                        overflow: "hidden",
                        boxShadow: `
                            0 25px 80px rgba(59, 130, 246, 0.3),
                            0 0 0 1px rgba(59, 130, 246, 0.2)
                        `,
                    }}
                >
                    <Img
                        src={staticFile("screenshots/superlinks-hero.png")}
                        style={{
                            width: 900,
                            height: "auto",
                        }}
                    />
                </div>
            </Transform3D>

            {/* Checkmark indicator */}
            <DrawingCheckmark
                size={50}
                startFrame={start + 80}
                exitFrame={end - 20}
                color={COLORS.success}
                x={-500}
                y={-280}
            />
        </AbsoluteFill>
    );
};

/**
 * SCENE 7: FEATURES
 * Showcase capabilities with varied layouts
 */
const FeaturesScene: React.FC<{ start: number; end: number }> = ({ start, end }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < start || frame > end) return null;

    const features = [
        {
            title: "Create",
            subtitle: "Digital Products",
            description: "AI-powered content generation",
            color: COLORS.primary,
        },
        {
            title: "Launch",
            subtitle: "Link-in-Bio",
            description: "Beautiful landing pages",
            color: COLORS.accent,
        },
        {
            title: "Monetize",
            subtitle: "Instant Payments",
            description: "Real-time revenue dashboards",
            color: COLORS.success,
        },
    ];

    const featureDuration = 60;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
            {features.map((feature, index) => {
                const featureStart = start + index * featureDuration;
                const featureEnd = featureStart + featureDuration + 20;

                if (frame < featureStart || frame > featureEnd) return null;

                const featureProgress = spring({
                    frame: frame - featureStart,
                    fps,
                    config: { damping: 15, stiffness: 80 },
                });

                const exitFeatureProgress = frame > featureEnd - 20
                    ? spring({ frame: frame - (featureEnd - 20), fps, config: { damping: 20, stiffness: 100 } })
                    : 0;

                // Alternate layout positions
                const isLeft = index % 2 === 0;
                const xOffset = isLeft ? -250 : 250;

                return (
                    <AbsoluteFill key={index}>
                        {/* Accent gradient */}
                        <div
                            style={{
                                position: "absolute",
                                left: isLeft ? "20%" : "60%",
                                top: "30%",
                                width: 400,
                                height: 400,
                                background: `radial-gradient(circle, ${feature.color}20 0%, transparent 70%)`,
                                opacity: featureProgress * (1 - exitFeatureProgress),
                            }}
                        />

                        {/* Feature tag */}
                        <ClipPathReveal
                            type="wipe"
                            direction={isLeft ? "left" : "right"}
                            startFrame={featureStart}
                            exitFrame={featureEnd - 15}
                        >
                            <div
                                style={{
                                    position: "absolute",
                                    top: "30%",
                                    left: "50%",
                                    transform: `translateX(calc(-50% + ${xOffset}px))`,
                                    padding: "10px 24px",
                                    backgroundColor: `${feature.color}15`,
                                    borderRadius: 9999,
                                    border: `1px solid ${feature.color}30`,
                                }}
                            >
                                <span style={{ color: feature.color, fontSize: TYPOGRAPHY.tag, fontWeight: TYPOGRAPHY.semibold, letterSpacing: 2 }}>
                                    {feature.title.toUpperCase()}
                                </span>
                            </div>
                        </ClipPathReveal>

                        {/* Feature headline */}
                        <KineticText
                            text={feature.subtitle}
                            startFrame={featureStart + 10}
                            exitFrame={featureEnd - 10}
                            mode={index === 0 ? "cascade" : index === 1 ? "wave" : "bounce"}
                            fontSize={TYPOGRAPHY.headline}
                            fontWeight={TYPOGRAPHY.bold}
                            gradient={`linear-gradient(135deg, ${feature.color} 0%, ${COLORS.text} 100%)`}
                            x={xOffset}
                            y={0}
                            characterDelay={2}
                        />

                        {/* Description */}
                        <KineticText
                            text={feature.description}
                            startFrame={featureStart + 25}
                            exitFrame={featureEnd - 10}
                            mode="reveal"
                            fontSize={TYPOGRAPHY.body}
                            color={COLORS.textMuted}
                            x={xOffset}
                            y={70}
                            characterDelay={1}
                        />

                        {/* Animated underline */}
                        <DrawingUnderline
                            width={300}
                            startFrame={featureStart + 35}
                            exitFrame={featureEnd - 10}
                            color={feature.color}
                            x={xOffset}
                            y={30}
                        />
                    </AbsoluteFill>
                );
            })}
        </AbsoluteFill>
    );
};

/**
 * SCENE 8: CELEBRATION
 * Success metrics
 */
const CelebrationScene: React.FC<{ start: number; end: number }> = ({ start, end }) => {
    const frame = useCurrentFrame();

    if (frame < start || frame > end) return null;

    const metrics = [
        { value: "5 min", label: "Setup Time" },
        { value: "100%", label: "Ownership" },
        { value: "24/7", label: "AI Support" },
    ];

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
            {/* Celebration gradient */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: `
                        radial-gradient(circle at 25% 35%, ${COLORS.primary}15 0%, transparent 40%),
                        radial-gradient(circle at 75% 65%, ${COLORS.success}15 0%, transparent 40%),
                        radial-gradient(circle at 50% 50%, ${COLORS.accent}10 0%, transparent 50%)
                    `,
                }}
            />

            {/* Metrics display */}
            {metrics.map((metric, index) => {
                const metricStart = start + index * 15;
                const xPos = (index - 1) * 350;

                return (
                    <ClipPathReveal
                        key={index}
                        type="circle"
                        circleOrigin={{ x: 50 + (index - 1) * 20, y: 50 }}
                        startFrame={metricStart}
                        exitFrame={end - 15}
                    >
                        <div
                            style={{
                                position: "absolute",
                                left: `calc(50% + ${xPos}px)`,
                                top: "50%",
                                transform: "translate(-50%, -50%)",
                                textAlign: "center",
                            }}
                        >
                            <div
                                style={{
                                    fontSize: TYPOGRAPHY.display,
                                    fontWeight: TYPOGRAPHY.black,
                                    background: COLORS.gradientPrimary,
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    marginBottom: 8,
                                }}
                            >
                                {metric.value}
                            </div>
                            <div
                                style={{
                                    fontSize: TYPOGRAPHY.caption,
                                    color: COLORS.textMuted,
                                    fontWeight: TYPOGRAPHY.semibold,
                                }}
                            >
                                {metric.label}
                            </div>
                        </div>
                    </ClipPathReveal>
                );
            })}
        </AbsoluteFill>
    );
};

/**
 * SCENE 9: CTA
 * Turn Knowledge Into Income
 */
const CTAScene: React.FC<{ start: number; end: number }> = ({ start, end }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    if (frame < start || frame > end) return null;

    const progress = spring({
        frame: frame - start,
        fps,
        config: { damping: 12, stiffness: 80 },
    });

    // Pulse effect for urgency
    const pulse = 1 + Math.sin((frame - start) * 0.1) * 0.02;

    return (
        <AbsoluteFill style={{ backgroundColor: COLORS.background }}>
            {/* Energetic gradient background */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: `
                        radial-gradient(circle at 30% 30%, ${COLORS.primary}25 0%, transparent 50%),
                        radial-gradient(circle at 70% 70%, ${COLORS.accent}20 0%, transparent 50%),
                        radial-gradient(circle at 50% 50%, ${COLORS.success}15 0%, transparent 60%)
                    `,
                    opacity: progress,
                }}
            />

            {/* Tag */}
            <ClipPathReveal
                type="wipe"
                direction="down"
                startFrame={start}
                exitFrame={end}
            >
                <div
                    style={{
                        position: "absolute",
                        top: "28%",
                        left: "50%",
                        transform: "translateX(-50%)",
                        padding: "12px 28px",
                        backgroundColor: `${COLORS.success}15`,
                        borderRadius: 9999,
                        border: `1px solid ${COLORS.success}30`,
                    }}
                >
                    <span style={{ color: COLORS.success, fontSize: TYPOGRAPHY.tag, fontWeight: TYPOGRAPHY.semibold, letterSpacing: 2 }}>
                        START FREE TODAY
                    </span>
                </div>
            </ClipPathReveal>

            {/* Main CTA headline */}
            <div
                style={{
                    position: "absolute",
                    left: "50%",
                    top: "50%",
                    transform: `translate(-50%, -50%) scale(${pulse})`,
                }}
            >
                <KineticText
                    text="Turn Knowledge"
                    startFrame={start + 10}
                    exitFrame={end}
                    mode="cascade"
                    fontSize={TYPOGRAPHY.hero}
                    fontWeight={TYPOGRAPHY.black}
                    color={COLORS.text}
                    y={-60}
                    characterDelay={2}
                />

                <KineticText
                    text="Into Income"
                    startFrame={start + 35}
                    exitFrame={end}
                    mode="bounce"
                    fontSize={TYPOGRAPHY.hero}
                    fontWeight={TYPOGRAPHY.black}
                    gradient={COLORS.gradientPrimary}
                    y={60}
                    characterDelay={3}
                />
            </div>

            {/* URL */}
            <KineticText
                text="superlinks.ai"
                startFrame={start + 70}
                exitFrame={end}
                mode="reveal"
                fontSize={TYPOGRAPHY.subheadline}
                fontWeight={TYPOGRAPHY.semibold}
                color={COLORS.primary}
                y={200}
                characterDelay={2}
            />

            {/* Checkmark for completion */}
            <DrawingCheckmark
                size={60}
                startFrame={start + 90}
                exitFrame={end}
                color={COLORS.success}
                x={280}
                y={200}
            />
        </AbsoluteFill>
    );
};

// ============================================
// MAIN COMPOSITION
// ============================================

export const SuperlinksLaunch: React.FC = () => {
    const scenes = getSceneFrames();

    return (
        <AbsoluteFill
            style={{
                fontFamily: TYPOGRAPHY.fontFamily,
                overflow: "hidden",
            }}
        >
            {/* Scene 1: Hook */}
            <HookScene start={scenes.hook.start} end={scenes.hook.end} />

            {/* Scene 2: Empathy */}
            <EmpathyScene start={scenes.empathy.start} end={scenes.empathy.end} />

            {/* Scene 3: Conflict */}
            <ConflictScene start={scenes.conflict.start} end={scenes.conflict.end} />

            {/* Scene 4: Tension */}
            <TensionScene start={scenes.tension.start} end={scenes.tension.end} />

            {/* Scene 5: Revelation */}
            <RevelationScene start={scenes.revelation.start} end={scenes.revelation.end} />

            {/* Scene 6: Transformation */}
            <TransformationScene start={scenes.transformation.start} end={scenes.transformation.end} />

            {/* Scene 7: Features */}
            <FeaturesScene start={scenes.features.start} end={scenes.features.end} />

            {/* Scene 8: Celebration */}
            <CelebrationScene start={scenes.celebration.start} end={scenes.celebration.end} />

            {/* Scene 9: CTA */}
            <CTAScene start={scenes.cta.start} end={scenes.cta.end} />
        </AbsoluteFill>
    );
};

export default SuperlinksLaunch;
