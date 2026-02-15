/**
 * OUTRANK MOTION - MAIN COMPOSITION
 * ===================================
 * Premium motion graphics video for Outrank.so
 * Using the design system and timeline system for consistent animations.
 */

import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { COLORS, SPACING } from "./OutrankMotion/designSystem";
import {
    createOutrankTimeline,
    getSection,
    getElementTiming,
    getStaggeredTiming,
    SectionTiming,
} from "./OutrankMotion/timeline";
import {
    FlyingText,
    AnimatedLine,
    BenefitCard,
    Tag,
    MorphingWord,
    Section,
} from "./OutrankMotion/components";
import {
    FloatingIcon,
    IconBadge,
    AnimatedRing,
    GradientOrb,
    ConnectorLine,
} from "./OutrankMotion/ProfessionalElements";

// ============================================
// SECTION COMPONENTS
// ============================================

// --- INTRO SECTION ---
const IntroSection: React.FC<{ section: SectionTiming }> = ({ section }) => {
    const { startFrame, contentExitStart } = section;
    const s = startFrame;
    const e = contentExitStart;

    return (
        <Section startFrame={section.startFrame} endFrame={section.endFrame}>
            {/* Background gradient orbs */}
            <GradientOrb startFrame={s} exitFrame={e} x={-450} y={-180} size={400} color={COLORS.primary} secondaryColor={COLORS.accent} />
            <GradientOrb startFrame={s + 5} exitFrame={e} x={480} y={200} size={350} color={COLORS.accent} secondaryColor={COLORS.primary} />

            {/* Animated rings - far corners */}
            <AnimatedRing startFrame={s + 8} exitFrame={e - 5} x={-550} y={-250} size={100} />
            <AnimatedRing startFrame={s + 12} exitFrame={e - 5} x={580} y={260} size={80} />

            {/* Professional icons - convey SEO/growth message - SAFE ZONES */}
            <FloatingIcon icon="rocket" startFrame={s + 15} exitFrame={e - 5} x={-520} y={-230} size={56} filled pulse />
            <FloatingIcon icon="trending" startFrame={s + 20} exitFrame={e - 5} x={540} y={-210} size={52} />
            <FloatingIcon icon="target" startFrame={s + 25} exitFrame={e - 5} x={-480} y={250} size={48} color={COLORS.accent} />
            <FloatingIcon icon="barChart" startFrame={s + 30} exitFrame={e - 5} x={520} y={240} size={50} filled />

            {/* Content */}
            <Tag startFrame={s + 5} exitFrame={e} y={-140}>
                AI-Powered SEO Platform
            </Tag>

            <FlyingText
                startFrame={s + 12}
                exitFrame={e}
                variant="display"
                color={COLORS.black}
                y={0}
            >
                Outrank
            </FlyingText>

            <AnimatedLine startFrame={s + 20} exitFrame={e - 5} y={70} width={160} />

            <FlyingText
                startFrame={s + 28}
                exitFrame={e}
                variant="bodyLarge"
                color={COLORS.gray}
                y={130}
            >
                Scale organic traffic effortlessly
            </FlyingText>
        </Section>
    );
};

// --- PROBLEM SECTION ---
const ProblemSection: React.FC<{ section: SectionTiming }> = ({ section }) => {
    const { startFrame, contentExitStart } = section;
    const s = startFrame;
    const e = contentExitStart;

    return (
        <Section startFrame={section.startFrame} endFrame={section.endFrame}>
            {/* Background elements */}
            <AnimatedRing startFrame={s + 5} exitFrame={e - 5} x={-540} y={-230} size={90} color={COLORS.gray} />
            <AnimatedRing startFrame={s + 10} exitFrame={e - 5} x={560} y={250} size={70} color={COLORS.gray} />

            {/* Icons representing problems - SAFE ZONES */}
            <FloatingIcon icon="search" startFrame={s + 18} exitFrame={e - 5} x={-520} y={-240} size={52} color={COLORS.gray} />
            <FloatingIcon icon="fileText" startFrame={s + 28} exitFrame={e - 5} x={550} y={-220} size={48} color={COLORS.gray} />
            <FloatingIcon icon="settings" startFrame={s + 38} exitFrame={e - 5} x={-500} y={250} size={50} color={COLORS.gray} spin />

            <Tag startFrame={s + 5} exitFrame={e} y={-160}>
                The Old Way
            </Tag>

            <FlyingText
                startFrame={s + 15}
                exitFrame={e}
                variant="h2"
                color={COLORS.black}
                y={-50}
                fromDirection="left"
            >
                Hours of keyword research
            </FlyingText>

            <FlyingText
                startFrame={s + 25}
                exitFrame={e}
                variant="h2"
                color={COLORS.black}
                y={30}
                fromDirection="right"
            >
                Inconsistent content quality
            </FlyingText>

            <FlyingText
                startFrame={s + 35}
                exitFrame={e}
                variant="h2"
                color={COLORS.black}
                y={110}
                fromDirection="left"
            >
                Manual publishing workflows
            </FlyingText>
        </Section>
    );
};

// --- SOLUTION SECTION ---
const SolutionSection: React.FC<{ section: SectionTiming }> = ({ section }) => {
    const { startFrame, contentExitStart } = section;
    const s = startFrame;
    const e = contentExitStart;

    return (
        <Section startFrame={section.startFrame} endFrame={section.endFrame}>
            {/* Background gradient orbs */}
            <GradientOrb startFrame={s} exitFrame={e} x={-420} y={-100} size={350} color={COLORS.accent} />
            <GradientOrb startFrame={s + 3} exitFrame={e} x={450} y={150} size={320} color={COLORS.primary} />

            {/* Animated rings */}
            <AnimatedRing startFrame={s + 8} exitFrame={e - 5} x={-540} y={-220} size={90} />
            <AnimatedRing startFrame={s + 12} exitFrame={e - 5} x={560} y={240} size={70} />

            {/* Solution icons - SAFE ZONES */}
            <FloatingIcon icon="sparkles" startFrame={s + 15} exitFrame={e - 5} x={-520} y={240} size={60} filled pulse />
            <FloatingIcon icon="check" startFrame={s + 20} exitFrame={e - 5} x={540} y={-220} size={56} color={COLORS.accent} filled />
            <FloatingIcon icon="zap" startFrame={s + 25} exitFrame={e - 5} x={-480} y={-230} size={48} />

            <Tag startFrame={s + 5} exitFrame={e} y={-120}>
                Meet Outrank
            </Tag>

            <FlyingText
                startFrame={s + 15}
                exitFrame={e}
                variant="h1"
                color={COLORS.black}
                y={0}
            >
                One Platform. Total Control.
            </FlyingText>

            <AnimatedLine startFrame={s + 25} exitFrame={e - 5} y={55} width={240} color={COLORS.accent} />
        </Section>
    );
};

// --- FEATURE SECTION (reusable) ---
interface FeatureSectionProps {
    section: SectionTiming;
    number: string;
    title: string;
    subtitle: string;
    icon1: "search" | "target" | "trending" | "barChart" | "lineChart" | "fileText" | "pen" | "sparkles" | "globe" | "zap" | "link" | "brain" | "cpu" | "database";
    icon2: "search" | "target" | "trending" | "barChart" | "lineChart" | "fileText" | "pen" | "sparkles" | "globe" | "zap" | "link" | "brain" | "cpu" | "database";
}

const FeatureSection: React.FC<FeatureSectionProps> = ({
    section,
    number,
    title,
    subtitle,
    icon1,
    icon2,
}) => {
    const { startFrame, contentExitStart } = section;
    const s = startFrame;
    const e = contentExitStart;

    return (
        <Section startFrame={section.startFrame} endFrame={section.endFrame}>
            {/* Background elements */}
            <GradientOrb startFrame={s} exitFrame={e} x={-500} y={0} size={280} color={COLORS.primary} />
            <AnimatedRing startFrame={s + 5} exitFrame={e - 5} x={550} y={-220} size={70} />
            <AnimatedRing startFrame={s + 8} exitFrame={e - 5} x={-520} y={240} size={60} />

            {/* Feature icons - SAFE ZONES */}
            <FloatingIcon icon={icon1} startFrame={s + 15} exitFrame={e - 5} x={-520} y={-230} size={56} filled pulse />
            <FloatingIcon icon={icon2} startFrame={s + 22} exitFrame={e - 5} x={540} y={240} size={52} filled />

            <Tag startFrame={s + 5} exitFrame={e} y={-140}>
                {number}
            </Tag>

            <FlyingText
                startFrame={s + 12}
                exitFrame={e}
                variant="h1"
                color={COLORS.black}
                y={-10}
            >
                {title}
            </FlyingText>

            <FlyingText
                startFrame={s + 22}
                exitFrame={e}
                variant="bodyLarge"
                color={COLORS.gray}
                y={70}
            >
                {subtitle}
            </FlyingText>
        </Section>
    );
};

// --- INTEGRATIONS SECTION ---
const IntegrationsSection: React.FC<{ section: SectionTiming }> = ({ section }) => {
    const { startFrame, contentExitStart } = section;
    const s = startFrame;
    const e = contentExitStart;

    return (
        <Section startFrame={section.startFrame} endFrame={section.endFrame}>
            <Tag startFrame={s + 5} exitFrame={e} y={-160}>
                Seamless Publishing
            </Tag>

            <FlyingText
                startFrame={s + 12}
                exitFrame={e}
                variant="h1"
                color={COLORS.black}
                y={-50}
            >
                Publish Everywhere
            </FlyingText>

            <BenefitCard emoji="🌐" text="WordPress" startFrame={s + 25} exitFrame={e - 5} x={-180} y={60} />
            <BenefitCard emoji="⚡" text="Webflow" startFrame={s + 35} exitFrame={e - 5} x={180} y={60} />
            <BenefitCard emoji="🔗" text="API Access" startFrame={s + 45} exitFrame={e - 5} x={0} y={150} />
        </Section>
    );
};

// --- BENEFITS SECTION ---
const BenefitsSection: React.FC<{ section: SectionTiming }> = ({ section }) => {
    const { startFrame, contentExitStart } = section;
    const s = startFrame;
    const e = contentExitStart;

    return (
        <Section startFrame={section.startFrame} endFrame={section.endFrame}>
            <Tag startFrame={s + 5} exitFrame={e} y={-180}>
                Why Teams Love Outrank
            </Tag>

            <BenefitCard emoji="⚡" text="10x Faster Content" startFrame={s + 15} exitFrame={e - 5} x={-200} y={-60} />
            <BenefitCard emoji="📈" text="Higher Rankings" startFrame={s + 25} exitFrame={e - 5} x={200} y={-60} />
            <BenefitCard emoji="🎯" text="Brand Consistency" startFrame={s + 35} exitFrame={e - 5} x={-200} y={40} />
            <BenefitCard emoji="🔄" text="Auto Publishing" startFrame={s + 45} exitFrame={e - 5} x={200} y={40} />
            <BenefitCard emoji="💰" text="Scale Affordably" startFrame={s + 55} exitFrame={e - 5} x={0} y={140} />
        </Section>
    );
};

// --- AUDIENCE SECTION (morphing words) ---
const AudienceSection: React.FC<{ section: SectionTiming }> = ({ section }) => {
    const { startFrame, endFrame, contentExitStart } = section;
    const s = startFrame;
    const e = contentExitStart;

    return (
        <Section startFrame={section.startFrame} endFrame={section.endFrame}>
            <FlyingText
                startFrame={s + 5}
                exitFrame={e}
                variant="bodyLarge"
                color={COLORS.black}
                y={-80}
            >
                Built for
            </FlyingText>

            <MorphingWord
                words={["Founders", "Marketers", "Growth Teams", "Agencies", "Startups"]}
                frameDuration={50}
                startFrame={s + 12}
                endFrame={e - 10}
                y={20}
                variant="h1"
                color={COLORS.primary}
            />

            <AnimatedLine startFrame={s + 18} exitFrame={e - 5} y={80} width={200} />
        </Section>
    );
};

// --- CTA SECTION ---
const CTASection: React.FC<{ section: SectionTiming }> = ({ section }) => {
    const { startFrame, contentExitStart } = section;
    const s = startFrame;
    const e = contentExitStart;

    return (
        <Section startFrame={section.startFrame} endFrame={section.endFrame}>
            {/* Background gradient orbs */}
            <GradientOrb startFrame={s} exitFrame={e} x={-350} y={-100} size={450} color={COLORS.primary} secondaryColor={COLORS.accent} />
            <GradientOrb startFrame={s + 5} exitFrame={e} x={380} y={150} size={400} color={COLORS.accent} secondaryColor={COLORS.primary} />

            {/* Animated rings - corners */}
            <AnimatedRing startFrame={s + 10} exitFrame={e - 5} x={-550} y={-240} size={100} />
            <AnimatedRing startFrame={s + 15} exitFrame={e - 5} x={560} y={260} size={80} />
            <AnimatedRing startFrame={s + 12} exitFrame={e - 5} x={540} y={-220} size={60} color={COLORS.accent} />

            {/* Professional icons - SAFE ZONES - convey growth/success */}
            <FloatingIcon icon="rocket" startFrame={s + 20} exitFrame={e - 5} x={-520} y={-230} size={64} filled pulse />
            <FloatingIcon icon="trophy" startFrame={s + 25} exitFrame={e - 5} x={540} y={-210} size={56} color={COLORS.accent} filled />
            <FloatingIcon icon="star" startFrame={s + 30} exitFrame={e - 5} x={-500} y={250} size={52} />
            <FloatingIcon icon="arrowUp" startFrame={s + 35} exitFrame={e - 5} x={520} y={240} size={48} filled />

            {/* Content */}
            <Tag startFrame={s + 5} exitFrame={e} y={-140}>
                Ready to Scale?
            </Tag>

            <FlyingText
                startFrame={s + 15}
                exitFrame={e}
                variant="display"
                gradient
                y={0}
            >
                outrank.so
            </FlyingText>

            <AnimatedLine startFrame={s + 25} exitFrame={e - 5} y={70} width={220} color={COLORS.primary} />

            <FlyingText
                startFrame={s + 35}
                exitFrame={e}
                variant="body"
                color={COLORS.gray}
                y={130}
            >
                Start ranking today
            </FlyingText>
        </Section>
    );
};

// ============================================
// MAIN COMPOSITION
// ============================================

export const OutrankMotion: React.FC = () => {
    const { fps } = useVideoConfig();

    // Create timeline with automatic frame calculations
    const timeline = createOutrankTimeline(fps);

    // Get each section's timing
    const intro = getSection(timeline, "intro")!;
    const problem = getSection(timeline, "problem")!;
    const solution = getSection(timeline, "solution")!;
    const feature1 = getSection(timeline, "feature1")!;
    const feature2 = getSection(timeline, "feature2")!;
    const feature3 = getSection(timeline, "feature3")!;
    const integrations = getSection(timeline, "integrations")!;
    const benefits = getSection(timeline, "benefits")!;
    const audience = getSection(timeline, "audience")!;
    const cta = getSection(timeline, "cta")!;

    return (
        <AbsoluteFill
            style={{
                backgroundColor: COLORS.white,
                fontFamily: "Inter, system-ui, sans-serif",
            }}
        >
            {/* Subtle grid background */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: `
                        linear-gradient(rgba(87, 13, 248, 0.02) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(87, 13, 248, 0.02) 1px, transparent 1px)
                    `,
                    backgroundSize: "48px 48px",
                }}
            />

            {/* All sections */}
            <IntroSection section={intro} />
            <ProblemSection section={problem} />
            <SolutionSection section={solution} />

            <FeatureSection
                section={feature1}
                number="Feature 01"
                title="AI Keyword Research"
                subtitle="Find high-intent keywords instantly"
                icon1="search"
                icon2="target"
            />

            <FeatureSection
                section={feature2}
                number="Feature 02"
                title="SERP Analysis"
                subtitle="Understand what ranks and why"
                icon1="barChart"
                icon2="trending"
            />

            <FeatureSection
                section={feature3}
                number="Feature 03"
                title="Long-Form Content"
                subtitle="SEO-optimized articles in your brand voice"
                icon1="pen"
                icon2="fileText"
            />

            <IntegrationsSection section={integrations} />
            <BenefitsSection section={benefits} />
            <AudienceSection section={audience} />
            <CTASection section={cta} />
        </AbsoluteFill>
    );
};
