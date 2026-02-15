/**
 * SYNTHESIZE GUIDELINES FROM VIDEO ANALYSIS
 * ==========================================
 * Takes raw Gemini video analysis and generates:
 * - Skill files for Claude/AI assistants
 * - Animation pattern libraries
 * - Technical implementation guides
 *
 * This script ONLY uses information from Gemini analysis.
 * No assumptions or external knowledge - purely data-driven.
 *
 * Usage: bun run scripts/synthesizeGuidelines.ts
 *
 * Input:  analysis/raw/*.json
 * Output: .agents/skills/remotion-best-practices/rules/*.md
 */

import { GoogleGenAI } from "@google/genai";
import * as fs from "fs";
import * as path from "path";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
    console.error("Error: GEMINI_API_KEY not found in environment");
    process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

interface VideoAnalysis {
    videoId: string;
    videoUrl: string;
    title: string;
    analyzedAt: string;
    rawResponse: string;
    sections: Record<string, string>;
}

const SYNTHESIS_PROMPTS = {
    textAnimations: `You are a technical documentation expert. Based on the following video analyses, create a comprehensive guide for TEXT ANIMATIONS in SaaS promotional videos.

The guide must be:
1. Purely based on the analysis data provided - no external assumptions
2. Technical and specific enough for implementation in code (Remotion/React)
3. Include timing values, easing functions, and specific parameters
4. Organized by animation type/use case

Format the output as a markdown file that can be used as a skill/reference guide.

VIDEO ANALYSES:
{ANALYSES}

Create the TEXT ANIMATIONS guide:`,

    transitions: `You are a technical documentation expert. Based on the following video analyses, create a comprehensive guide for SCENE TRANSITIONS in SaaS promotional videos.

The guide must be:
1. Purely based on the analysis data provided
2. Include specific transition types observed
3. Include duration ranges and timing
4. Describe implementation approach for each transition type

VIDEO ANALYSES:
{ANALYSES}

Create the SCENE TRANSITIONS guide:`,

    composition: `You are a technical documentation expert. Based on the following video analyses, create a comprehensive guide for VISUAL COMPOSITION in SaaS promotional videos.

The guide must be:
1. Based on actual patterns observed in the videos
2. Include layout rules and positioning
3. Cover screen regions, spacing, and visual hierarchy
4. Be implementable in CSS/React

VIDEO ANALYSES:
{ANALYSES}

Create the VISUAL COMPOSITION guide:`,

    timing: `You are a technical documentation expert. Based on the following video analyses, create a comprehensive guide for TIMING AND PACING in SaaS promotional videos.

The guide must be:
1. Include specific duration values for different elements
2. Cover rhythm and beat patterns
3. Address scene hold times and transitions
4. Be specific enough for frame-accurate implementation at 30fps

VIDEO ANALYSES:
{ANALYSES}

Create the TIMING AND PACING guide:`,

    patterns: `You are a technical documentation expert. Based on the following video analyses, create a comprehensive ANIMATION PATTERNS LIBRARY for SaaS promotional videos.

The library must be:
1. List each replicable pattern identified
2. Include technical parameters for each pattern
3. Provide code-implementable specifications
4. Cover when/where to use each pattern

VIDEO ANALYSES:
{ANALYSES}

Create the ANIMATION PATTERNS LIBRARY:`,

    masterGuide: `You are a senior motion graphics technical director. Based on ALL the following video analyses, create a MASTER GUIDE for creating premium SaaS promotional videos.

This is the PRIMARY reference document that will guide ALL video generation.

The guide must synthesize everything learned from the videos into:
1. Overall video structure and narrative flow
2. Key principles for professional quality
3. Technical specifications for implementation
4. Common mistakes to avoid
5. Quality checklist

Be extremely specific and technical. This guide will be used to generate code.

VIDEO ANALYSES:
{ANALYSES}

Create the MASTER VIDEO PRODUCTION GUIDE:`,
};

async function loadAnalyses(): Promise<VideoAnalysis[]> {
    const rawDir = path.join(process.cwd(), "analysis", "raw");

    if (!fs.existsSync(rawDir)) {
        console.error(`Error: No analysis directory found at ${rawDir}`);
        console.error("Run 'bun run scripts/analyzeVideos.ts' first to analyze videos.");
        process.exit(1);
    }

    const files = fs.readdirSync(rawDir).filter((f) => f.endsWith(".json") && !f.startsWith("_"));

    if (files.length === 0) {
        console.error("Error: No analysis files found.");
        console.error("Run 'bun run scripts/analyzeVideos.ts' first.");
        process.exit(1);
    }

    const analyses: VideoAnalysis[] = [];

    for (const file of files) {
        const filePath = path.join(rawDir, file);
        const content = fs.readFileSync(filePath, "utf-8");
        analyses.push(JSON.parse(content));
    }

    return analyses;
}

async function synthesizeGuide(
    guideType: keyof typeof SYNTHESIS_PROMPTS,
    analyses: VideoAnalysis[]
): Promise<string> {
    console.log(`\n📝 Synthesizing: ${guideType}`);

    // Prepare the analysis content based on guide type
    let analysisContent = "";

    for (const analysis of analyses) {
        analysisContent += `\n\n--- VIDEO: ${analysis.videoId} ---\n`;

        if (guideType === "masterGuide") {
            // Include full response for master guide
            analysisContent += analysis.rawResponse;
        } else {
            // Include relevant section + patterns for specific guides
            const relevantKey = guideType === "textAnimations" ? "textAnimations" : guideType;
            if (analysis.sections[relevantKey]) {
                analysisContent += analysis.sections[relevantKey];
            }
            if (analysis.sections.patterns) {
                analysisContent += "\n\nReplicable Patterns:\n" + analysis.sections.patterns;
            }
        }
    }

    const prompt = SYNTHESIS_PROMPTS[guideType].replace("{ANALYSES}", analysisContent);

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.0-flash",
            contents: [
                {
                    role: "user",
                    parts: [{ text: prompt }],
                },
            ],
        });

        const result = response.text || "";
        console.log(`   ✅ Generated (${result.length} characters)`);
        return result;
    } catch (error) {
        console.error(`   ❌ Error synthesizing ${guideType}:`, error);
        throw error;
    }
}

function saveGuide(name: string, content: string, outputDir: string): void {
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    const filePath = path.join(outputDir, `${name}.md`);
    fs.writeFileSync(filePath, content);
    console.log(`   💾 Saved: ${filePath}`);
}

async function main() {
    console.log(`
╔══════════════════════════════════════════════════════════════╗
║         SYNTHESIZE GUIDELINES FROM VIDEO ANALYSIS             ║
╠══════════════════════════════════════════════════════════════╣
║                                                               ║
║  Generating skill files from Gemini video analysis...         ║
║                                                               ║
╚══════════════════════════════════════════════════════════════╝
`);

    // Load all analyses
    const analyses = await loadAnalyses();
    console.log(`📊 Loaded ${analyses.length} video analyses`);

    const outputDir = path.join(process.cwd(), ".agents", "skills", "remotion-best-practices", "rules");

    // Archive existing rules
    const archiveDir = path.join(outputDir, "_archived_" + Date.now());
    if (fs.existsSync(outputDir)) {
        const existingFiles = fs.readdirSync(outputDir).filter((f) => f.endsWith(".md"));
        if (existingFiles.length > 0) {
            fs.mkdirSync(archiveDir, { recursive: true });
            for (const file of existingFiles) {
                fs.renameSync(path.join(outputDir, file), path.join(archiveDir, file));
            }
            console.log(`📦 Archived ${existingFiles.length} existing files to ${archiveDir}`);
        }
    }

    // Generate each guide
    const guides = [
        { type: "textAnimations" as const, name: "text-animations" },
        { type: "transitions" as const, name: "scene-transitions" },
        { type: "composition" as const, name: "visual-composition" },
        { type: "timing" as const, name: "timing-and-pacing" },
        { type: "patterns" as const, name: "animation-patterns" },
        { type: "masterGuide" as const, name: "master-video-guide" },
    ];

    for (const guide of guides) {
        try {
            const content = await synthesizeGuide(guide.type, analyses);
            saveGuide(guide.name, content, outputDir);

            // Rate limiting
            await new Promise((resolve) => setTimeout(resolve, 1000));
        } catch (error) {
            console.error(`Failed to generate ${guide.name}:`, error);
        }
    }

    // Update SKILL.md to reference new guides
    const skillMdPath = path.join(process.cwd(), ".agents", "skills", "remotion-best-practices", "SKILL.md");
    const skillMdContent = `# Remotion Best Practices Skill

This skill provides comprehensive guidelines for creating premium SaaS promotional videos using Remotion.

## Guidelines (Generated from Professional Video Analysis)

All guidelines below were generated by analyzing professional SaaS promotional videos with Google Gemini. They represent real-world techniques extracted from top-tier video production.

### Core References

1. **[Master Video Guide](./rules/master-video-guide.md)** - PRIMARY REFERENCE
   - Overall video structure
   - Quality principles
   - Technical specifications

2. **[Text Animations](./rules/text-animations.md)**
   - Entry/exit animations
   - Kinetic typography
   - Timing and easing

3. **[Scene Transitions](./rules/scene-transitions.md)**
   - Transition types
   - Duration guidelines
   - Implementation patterns

4. **[Visual Composition](./rules/visual-composition.md)**
   - Layout rules
   - Screen regions
   - Visual hierarchy

5. **[Timing and Pacing](./rules/timing-and-pacing.md)**
   - Scene durations
   - Rhythm patterns
   - Hold times

6. **[Animation Patterns](./rules/animation-patterns.md)**
   - Reusable patterns library
   - Technical parameters
   - Use case mapping

## How to Use

When generating a video:
1. Read the Master Video Guide first
2. Reference specific guides for implementation details
3. Follow the patterns library for animations
4. Use timing guide for frame calculations

## Source

These guidelines were generated from professional video analysis on: ${new Date().toISOString().split("T")[0]}
`;

    fs.writeFileSync(skillMdPath, skillMdContent);
    console.log(`\n📋 Updated SKILL.md`);

    console.log(`
${"=".repeat(60)}
SYNTHESIS COMPLETE
${"=".repeat(60)}

Generated guides:
${guides.map((g) => `  - ${g.name}.md`).join("\n")}

Location: ${outputDir}

These guides are now ready to be used for video generation.
The previous skill files have been archived.
`);
}

main().catch(console.error);
