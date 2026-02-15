---
name: section-templates
description: Templates for common SaaS video sections with element layouts and animations
metadata:
  tags: sections, templates, layout, structure
---

# Section Templates

This document defines templates for common SaaS demo video sections. **Use these as blueprints when generating section code.**

## Section Overview

| Section | Duration | Purpose | Emotion |
|---------|----------|---------|---------|
| Intro | 3-4 sec | Hook viewer, introduce brand | Confident |
| Problem | 3-4 sec | Identify pain points | Frustrated |
| Solution | 2-3 sec | Present the answer | Relief |
| Feature | 2-3 sec each | Highlight capabilities | Impressive |
| Benefits | 3-4 sec | Show value/outcomes | Trust |
| Integrations | 2-3 sec | Show ecosystem | Convenient |
| CTA | 3-4 sec | Call to action | Exciting |

---

## INTRO Section

**Purpose**: Hook the viewer, introduce brand, establish credibility

### Elements

| Element | Position (Y) | Typography | Animation |
|---------|-------------|------------|-----------|
| Tag | -140 | `label` | `slideDown` → `fadeUp` |
| Headline | 0 | `display` or `h1` | `scaleIn` → `fadeUp` |
| Subtitle | 70 | `bodyLarge` | `slideUp` → `fadeUp` |
| Icons | corners | 48-64px | `popBounce` → `shrink` |

### Code Template

```tsx
const IntroSection: React.FC<{ section: SectionTiming }> = ({ section }) => {
    const s = section.startFrame;
    const e = section.contentExitStart;

    return (
        <Section startFrame={section.startFrame} endFrame={section.endFrame}>
            {/* Background accent */}
            <GradientOrb startFrame={s} exitFrame={e} x={-400} y={-150} size={350} />

            {/* Tag - product category */}
            <Tag startFrame={s + 5} exitFrame={e} y={-140}
                enterAnimation="slideDown" exitAnimation="fadeUp">
                AI-Powered SEO Platform
            </Tag>

            {/* Main headline - product name or tagline */}
            <FlyingText startFrame={s + 12} exitFrame={e}
                variant="display" color={COLORS.black} y={0}
                enterAnimation="scaleIn" exitAnimation="fadeUp">
                Outrank.so
            </FlyingText>

            {/* Subtitle - value proposition */}
            <FlyingText startFrame={s + 24} exitFrame={e}
                variant="bodyLarge" color={COLORS.gray} y={80}
                enterAnimation="slideUp" exitAnimation="fadeUp">
                Write SEO content that actually ranks
            </FlyingText>

            {/* Decorative icons - staggered */}
            <FloatingIcon icon="rocket" startFrame={s + 18} exitFrame={e - 5}
                x={-520} y={-200} enterAnimation="popBounce" exitAnimation="shrink" />
            <FloatingIcon icon="trending" startFrame={s + 24} exitFrame={e - 5}
                x={520} y={-180} enterAnimation="popBounce" exitAnimation="shrink" />
            <FloatingIcon icon="target" startFrame={s + 30} exitFrame={e - 5}
                x={-480} y={220} enterAnimation="popBounce" exitAnimation="shrink" />
        </Section>
    );
};
```

### Variations

- **Bold intro**: Use `display` variant for headline, hero-sized icons
- **Subtle intro**: Use `h1` variant, smaller decorative elements
- **Product-focused**: Show product name prominently with gradient text

---

## PROBLEM Section

**Purpose**: Identify pain points the audience faces, create empathy

### Elements

| Element | Position (Y) | Typography | Animation |
|---------|-------------|------------|-----------|
| Tag | -140 | `label` | `slideDown` → `fadeUp` |
| Pain Point 1 | -40 | `h2` or `h3` | `slideLeft` → `collapse` |
| Pain Point 2 | 40 | `h2` or `h3` | `slideRight` → `collapse` |
| Pain Point 3 | 120 | `h2` or `h3` | `slideLeft` → `collapse` |
| Icons | far sides | muted color | `fadeIn` → `blur` |

### Code Template

```tsx
const ProblemSection: React.FC<{ section: SectionTiming }> = ({ section }) => {
    const s = section.startFrame;
    const e = section.contentExitStart;

    return (
        <Section startFrame={section.startFrame} endFrame={section.endFrame}>
            {/* Tag */}
            <Tag startFrame={s + 5} exitFrame={e} y={-160}
                enterAnimation="slideDown" exitAnimation="fadeUp">
                The Old Way
            </Tag>

            {/* Pain points - alternating directions */}
            <FlyingText startFrame={s + 15} exitFrame={e}
                variant="h3" color={COLORS.gray} y={-40}
                enterAnimation="slideLeft" exitAnimation="collapse">
                Hours researching keywords manually
            </FlyingText>

            <FlyingText startFrame={s + 25} exitFrame={e}
                variant="h3" color={COLORS.gray} y={40}
                enterAnimation="slideRight" exitAnimation="collapse">
                Content that never ranks
            </FlyingText>

            <FlyingText startFrame={s + 35} exitFrame={e}
                variant="h3" color={COLORS.gray} y={120}
                enterAnimation="slideLeft" exitAnimation="collapse">
                Publishing is a nightmare
            </FlyingText>

            {/* Muted icons - problems */}
            <FloatingIcon icon="search" startFrame={s + 12} exitFrame={e - 5}
                x={-550} y={-100} color={COLORS.lightGray}
                enterAnimation="fadeIn" exitAnimation="blur" />
            <FloatingIcon icon="fileText" startFrame={s + 20} exitFrame={e - 5}
                x={550} y={50} color={COLORS.lightGray}
                enterAnimation="fadeIn" exitAnimation="blur" />
        </Section>
    );
};
```

### Key Points

- Use **muted colors** (gray, lightGray) for problem statements
- Alternate `slideLeft` / `slideRight` for visual variety
- Exit with `collapse` to "dismiss" the problems
- Keep brief - don't dwell on negatives

---

## SOLUTION Section

**Purpose**: Transition from problem to solution, moment of relief

### Elements

| Element | Position (Y) | Typography | Animation |
|---------|-------------|------------|-----------|
| Tag | -140 | `label` | `slideDown` → `fadeUp` |
| Headline | 0 | `h1` | `expand` → `fadeUp` |
| Subtitle | 70 | `bodyLarge` | `slideUp` → `fadeUp` |
| Icons | corners | primary color | `popBounce` → `shrink` |

### Code Template

```tsx
const SolutionSection: React.FC<{ section: SectionTiming }> = ({ section }) => {
    const s = section.startFrame;
    const e = section.contentExitStart;

    return (
        <Section startFrame={section.startFrame} endFrame={section.endFrame}>
            {/* Positive background glow */}
            <GradientOrb startFrame={s} exitFrame={e} x={0} y={0} size={500}
                color={COLORS.primary} secondaryColor={COLORS.accent} />

            {/* Tag */}
            <Tag startFrame={s + 5} exitFrame={e} y={-140}
                enterAnimation="slideDown" exitAnimation="fadeUp">
                The Solution
            </Tag>

            {/* Main headline - use expand for "reveal" feeling */}
            <FlyingText startFrame={s + 12} exitFrame={e}
                variant="h1" color={COLORS.black} y={0}
                enterAnimation="expand" exitAnimation="fadeUp">
                Meet Outrank
            </FlyingText>

            {/* Subtitle */}
            <FlyingText startFrame={s + 24} exitFrame={e}
                variant="bodyLarge" color={COLORS.gray} y={70}
                enterAnimation="slideUp" exitAnimation="fadeUp">
                AI-powered SEO content, from research to publish
            </FlyingText>

            {/* Positive icons */}
            <FloatingIcon icon="sparkles" startFrame={s + 18} exitFrame={e - 5}
                x={-500} y={-150} enterAnimation="popBounce" exitAnimation="shrink" />
            <FloatingIcon icon="check" startFrame={s + 25} exitFrame={e - 5}
                x={500} y={-120} enterAnimation="popBounce" exitAnimation="shrink" />
            <FloatingIcon icon="zap" startFrame={s + 32} exitFrame={e - 5}
                x={-450} y={180} enterAnimation="popBounce" exitAnimation="shrink" />
        </Section>
    );
};
```

---

## FEATURE Section

**Purpose**: Highlight specific features (repeat for each feature)

### Elements

| Element | Position (Y) | Typography | Animation |
|---------|-------------|------------|-----------|
| Tag | -140 | `label` | `slideDown` → `fadeUp` |
| Feature Title | -20 | `h2` | `scaleIn` → `fadeUp` |
| Description | 60 | `bodyLarge` | `slideUp` → `fadeUp` |
| Feature Icon | side | 56-64px | `popBounce` → `shrink` |
| Underline | 95 | 160px wide | draw animation |

### Code Template

```tsx
const FeatureSection: React.FC<{
    section: SectionTiming;
    featureNumber: number;
    title: string;
    description: string;
    icon: IconName;
}> = ({ section, featureNumber, title, description, icon }) => {
    const s = section.startFrame;
    const e = section.contentExitStart;

    return (
        <Section startFrame={section.startFrame} endFrame={section.endFrame}>
            {/* Feature number tag */}
            <Tag startFrame={s + 5} exitFrame={e} y={-140}
                enterAnimation="slideDown" exitAnimation="fadeUp">
                Feature 0{featureNumber}
            </Tag>

            {/* Feature title */}
            <FlyingText startFrame={s + 12} exitFrame={e}
                variant="h2" color={COLORS.black} y={-20}
                enterAnimation="scaleIn" exitAnimation="fadeUp">
                {title}
            </FlyingText>

            {/* Feature description */}
            <FlyingText startFrame={s + 24} exitFrame={e}
                variant="bodyLarge" color={COLORS.gray} y={60}
                enterAnimation="slideUp" exitAnimation="fadeUp">
                {description}
            </FlyingText>

            {/* Accent underline */}
            <AnimatedLine startFrame={s + 30} exitFrame={e - 5}
                y={95} width={180} color={COLORS.primary} />

            {/* Feature icon */}
            <FloatingIcon icon={icon} startFrame={s + 15} exitFrame={e - 5}
                x={-520} y={20} size={64} filled
                enterAnimation="popBounce" exitAnimation="shrink" />
        </Section>
    );
};
```

### Example Features for SEO SaaS

| Feature | Icon | Title | Description |
|---------|------|-------|-------------|
| Keyword Research | `search` | "Smart Keyword Research" | "AI finds high-value keywords in seconds" |
| Content Creation | `pen` | "AI-Powered Writing" | "Generate SEO-optimized content instantly" |
| SERP Analysis | `barChart` | "SERP Domination" | "Analyze competitors, outrank them all" |
| Publishing | `globe` | "One-Click Publishing" | "Push to WordPress, Webflow & more" |

---

## BENEFITS Section

**Purpose**: Show value and outcomes, build trust

### Elements

| Element | Position (Y) | Typography | Animation |
|---------|-------------|------------|-----------|
| Tag | -180 | `label` | `slideDown` → `fadeUp` |
| Benefit Cards | staggered grid | - | `scaleInSubtle` → `shrink` |

### Code Template

```tsx
const BenefitsSection: React.FC<{ section: SectionTiming }> = ({ section }) => {
    const s = section.startFrame;
    const e = section.contentExitStart;

    const benefits = [
        { icon: "zap", text: "10x Faster Content" },
        { icon: "trending", text: "Higher Rankings" },
        { icon: "check", text: "SEO Best Practices" },
        { icon: "rocket", text: "Instant Publishing" },
    ];

    return (
        <Section startFrame={section.startFrame} endFrame={section.endFrame}>
            {/* Tag */}
            <Tag startFrame={s + 5} exitFrame={e} y={-180}
                enterAnimation="slideDown" exitAnimation="fadeUp">
                Why Teams Love Outrank
            </Tag>

            {/* Benefit cards - 2x2 grid, staggered */}
            {benefits.map((benefit, i) => {
                const row = Math.floor(i / 2);
                const col = i % 2;
                const x = col === 0 ? -180 : 180;
                const y = row === 0 ? -40 : 80;
                const delay = i * 12; // Stagger by 12 frames

                return (
                    <IconBadge
                        key={i}
                        icon={benefit.icon}
                        label={benefit.text}
                        startFrame={s + 15 + delay}
                        exitFrame={e - 5}
                        x={x}
                        y={y}
                        enterAnimation="scaleInSubtle"
                        exitAnimation="shrink"
                    />
                );
            })}
        </Section>
    );
};
```

---

## INTEGRATIONS Section

**Purpose**: Show platform compatibility, ease of adoption

### Elements

Similar to Benefits section but with platform-specific icons

### Code Template

```tsx
const IntegrationsSection: React.FC<{ section: SectionTiming }> = ({ section }) => {
    const s = section.startFrame;
    const e = section.contentExitStart;

    return (
        <Section startFrame={section.startFrame} endFrame={section.endFrame}>
            <Tag startFrame={s + 5} exitFrame={e} y={-160}
                enterAnimation="slideDown" exitAnimation="fadeUp">
                Seamless Publishing
            </Tag>

            <FlyingText startFrame={s + 12} exitFrame={e}
                variant="h2" color={COLORS.black} y={-60}
                enterAnimation="scaleIn" exitAnimation="fadeUp">
                Publish Everywhere
            </FlyingText>

            {/* Integration badges */}
            <IconBadge icon="globe" label="WordPress" x={-200} y={60}
                startFrame={s + 20} exitFrame={e - 5}
                enterAnimation="scaleInSubtle" exitAnimation="shrink" />
            <IconBadge icon="link" label="Webflow" x={200} y={60}
                startFrame={s + 28} exitFrame={e - 5}
                enterAnimation="scaleInSubtle" exitAnimation="shrink" />
            <IconBadge icon="share" label="Ghost" x={0} y={140}
                startFrame={s + 36} exitFrame={e - 5}
                enterAnimation="scaleInSubtle" exitAnimation="shrink" />
        </Section>
    );
};
```

---

## CTA Section

**Purpose**: Call to action, memorable close

### Elements

| Element | Position (Y) | Typography | Animation |
|---------|-------------|------------|-----------|
| Tag | -140 | `label` | `slideDown` → `fadeUp` |
| URL/Brand | 0 | `display` gradient | `scaleIn` + pulse → `hold` |
| Action phrase | 80 | `bodyLarge` | `slideUp` → `fadeUp` |
| Icons | corners | celebratory | `popBounce` → slow exit |

### Code Template

```tsx
const CTASection: React.FC<{ section: SectionTiming }> = ({ section }) => {
    const s = section.startFrame;
    const e = section.contentExitStart;

    return (
        <Section startFrame={section.startFrame} endFrame={section.endFrame}>
            {/* Celebration background */}
            <GradientOrb startFrame={s} exitFrame={e + 30} x={0} y={0} size={600}
                color={COLORS.primary} secondaryColor={COLORS.accent} />

            {/* Tag */}
            <Tag startFrame={s + 5} exitFrame={e + 20} y={-140}
                enterAnimation="slideDown" exitAnimation="fadeUp">
                Get Started Today
            </Tag>

            {/* Main URL/Brand - stays visible longer */}
            <FlyingText startFrame={s + 12} exitFrame={e + 30}
                variant="display" y={0} gradient
                enterAnimation="scaleIn" exitAnimation="hold" pulse>
                outrank.so
            </FlyingText>

            {/* Action phrase */}
            <FlyingText startFrame={s + 24} exitFrame={e + 25}
                variant="bodyLarge" color={COLORS.gray} y={90}
                enterAnimation="slideUp" exitAnimation="fadeUp">
                Start ranking in minutes
            </FlyingText>

            {/* Celebratory icons - stay longer */}
            <FloatingIcon icon="rocket" startFrame={s + 18} exitFrame={e + 20}
                x={-500} y={-180} enterAnimation="popBounce" exitAnimation="shrink" />
            <FloatingIcon icon="trophy" startFrame={s + 25} exitFrame={e + 20}
                x={500} y={-160} enterAnimation="popBounce" exitAnimation="shrink" />
            <FloatingIcon icon="star" startFrame={s + 32} exitFrame={e + 20}
                x={-450} y={200} enterAnimation="popBounce" exitAnimation="shrink" />
            <FloatingIcon icon="star" startFrame={s + 38} exitFrame={e + 20}
                x={480} y={180} enterAnimation="popBounce" exitAnimation="shrink" />
        </Section>
    );
};
```

### Key Points for CTA

- URL/Brand should use `gradient={true}` for visual pop
- Use `exitAnimation="hold"` so URL stays on screen
- Extend exit frames beyond section end for memorable close
- More celebratory icons than other sections

---

## Section Checklist

- [ ] Every section has a Tag at the top
- [ ] Headline uses appropriate variant (`display`, `h1`, `h2`)
- [ ] Body text uses `bodyLarge` or `body`
- [ ] Icons match section emotion (positive/negative)
- [ ] Animations match content type (see animation-vocabulary.md)
- [ ] Elements are staggered (8-15 frames apart)
- [ ] Exit frames use `contentExitStart`, not `endFrame`
- [ ] CTA section elements stay visible longer
