/**
 * VIDEO ANALYSIS SCRIPT - LEARN FROM PROFESSIONAL VIDEOS
 * =======================================================
 * Analyzes YouTube videos using Google Gemini to extract:
 * - Text animation techniques and timing
 * - Motion graphics principles
 * - Scene composition and transitions
 * - Pacing and rhythm patterns
 * - Typography in motion
 * - Color usage and visual hierarchy
 *
 * Usage:
 *   Single video:  bun run scripts/analyzeVideos.ts <youtube-url>
 *   Multiple:      bun run scripts/analyzeVideos.ts <url1> <url2> <url3>
 *   From file:     bun run scripts/analyzeVideos.ts --file videos.json
 *
 * Output:
 *   - analysis/raw/<video-id>.json     (raw Gemini response)
 *   - analysis/raw/<video-id>.md       (formatted analysis)
 */

import { GoogleGenAI } from "@google/genai";
import * as fs from "fs";
import * as path from "path";

// Load environment variables
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
    console.error("Error: GEMINI_API_KEY not found in environment");
    console.error("Make sure .env.local contains GEMINI_API_KEY=your_key");
    process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

// Analysis prompt - comprehensive video editing analysis
const ANALYSIS_PROMPT = `You are a professional motion graphics analyst and video editor with 20+ years of experience in After Effects, Premiere Pro, and modern video editing.

Analyze this video in EXTREME DETAIL for the purpose of teaching an AI how to create similar high-quality SaaS promotional videos using code (Remotion/React).

## ANALYSIS REQUIREMENTS

### 1. OVERALL VIDEO STRUCTURE
- Total duration and pacing rhythm
- Number of distinct scenes/sections
- Narrative arc (how does the story flow?)
- Energy curve (where are the peaks and valleys?)

### 2. TEXT ANIMATIONS (CRITICAL - BE EXTREMELY DETAILED)
For EVERY text animation you see, describe:
- Entry animation (how does it appear?)
- Duration of the animation (in seconds)
- Easing type (linear, ease-in, ease-out, bounce, elastic, etc.)
- Character-by-character vs word-by-word vs line-by-line
- Position changes during animation
- Scale changes during animation
- Rotation if any
- Blur/focus effects
- Color transitions
- Exit animation (how does it leave?)
- Timing relative to other elements

### 3. TRANSITIONS BETWEEN SCENES
- Types of transitions used (cut, fade, wipe, zoom, morph, etc.)
- Duration of each transition
- Any motion blur or effects during transition
- How elements carry over between scenes

### 4. TYPOGRAPHY CHOICES
- Font styles observed (bold, thin, condensed, etc.)
- Text hierarchy (headlines vs body vs tags)
- Text placement patterns
- Text effects (gradients, shadows, outlines, glow)
- Capitalization patterns

### 5. COMPOSITION & LAYOUT
- Screen regions used (center, thirds, edges)
- Asymmetric vs symmetric layouts
- Use of negative space
- Layering and depth
- Motion direction patterns

### 6. COLOR & VISUAL TREATMENT
- Color palette observed
- Gradient usage
- Background treatments
- Visual effects (blur, glow, shadows)
- Contrast techniques

### 7. TIMING & RHYTHM
- Beat/rhythm of the cuts
- Hold durations for text (how long is text readable?)
- Acceleration/deceleration patterns
- Sync with audio (if present)

### 8. MOTION GRAPHICS TECHNIQUES
- Kinetic typography techniques
- Icon/graphic animations
- UI element animations
- Particle effects or decorative motion
- Masking and reveal techniques

### 9. FRAME-BY-FRAME BREAKDOWN
Provide timestamps (MM:SS) for key moments:
- 00:00 - What happens
- 00:03 - What happens
- etc.

### 10. REPLICABLE PATTERNS
List specific animation patterns that can be coded:
- Pattern name
- When to use it
- Technical description of how to implement
- Parameters (duration, easing, delays)

Be as technical and specific as possible. This analysis will be used to generate code that replicates these professional techniques.`;

interface VideoAnalysis {
    videoId: string;
    videoUrl: string;
    title: string;
    analyzedAt: string;
    rawResponse: string;
    sections: {
        structure?: string;
        textAnimations?: string;
        transitions?: string;
        typography?: string;
        composition?: string;
        color?: string;
        timing?: string;
        motionGraphics?: string;
        frameByFrame?: string;
        patterns?: string;
    };
}

function extractVideoId(url: string): string {
    // Handle various YouTube URL formats
    const patterns = [
        /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
        /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
        /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
        /(?:youtube\.com\/v\/)([a-zA-Z0-9_-]{11})/,
    ];

    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match) return match[1];
    }

    // If no pattern matches, use a hash of the URL
    return url.replace(/[^a-zA-Z0-9]/g, "").slice(-11);
}

async function analyzeVideoSegment(
    videoUrl: string,
    startOffset?: string,
    endOffset?: string
): Promise<string> {
    const parts: any[] = [];

    // Add video with optional clipping
    if (startOffset && endOffset) {
        parts.push({
            fileData: {
                fileUri: videoUrl,
            },
            videoMetadata: {
                startOffset: startOffset,
                endOffset: endOffset,
            },
        });
    } else {
        parts.push({
            fileData: {
                fileUri: videoUrl,
            },
        });
    }

    parts.push({
        text: ANALYSIS_PROMPT,
    });

    const response = await ai.models.generateContent({
        model: "gemini-2.0-flash",
        contents: [
            {
                role: "user",
                parts: parts,
            },
        ],
    });

    return response.text || "";
}

async function analyzeVideo(videoUrl: string): Promise<VideoAnalysis> {
    const videoId = extractVideoId(videoUrl);
    console.log(`\n🎬 Analyzing video: ${videoId}`);
    console.log(`   URL: ${videoUrl}`);
    console.log(`   🔍 Sending to Gemini for analysis...`);

    try {
        // Try full video first
        const rawResponse = await analyzeVideoSegment(videoUrl);

        console.log(`   ✅ Analysis complete (${rawResponse.length} characters)`);

        // Parse sections from the response
        const sections: VideoAnalysis["sections"] = {};

        // Try to extract sections based on headers
        const sectionPatterns = [
            { key: "structure", pattern: /#{1,3}\s*1\.\s*OVERALL VIDEO STRUCTURE([\s\S]*?)(?=#{1,3}\s*2\.|$)/i },
            { key: "textAnimations", pattern: /#{1,3}\s*2\.\s*TEXT ANIMATIONS([\s\S]*?)(?=#{1,3}\s*3\.|$)/i },
            { key: "transitions", pattern: /#{1,3}\s*3\.\s*TRANSITIONS([\s\S]*?)(?=#{1,3}\s*4\.|$)/i },
            { key: "typography", pattern: /#{1,3}\s*4\.\s*TYPOGRAPHY([\s\S]*?)(?=#{1,3}\s*5\.|$)/i },
            { key: "composition", pattern: /#{1,3}\s*5\.\s*COMPOSITION([\s\S]*?)(?=#{1,3}\s*6\.|$)/i },
            { key: "color", pattern: /#{1,3}\s*6\.\s*COLOR([\s\S]*?)(?=#{1,3}\s*7\.|$)/i },
            { key: "timing", pattern: /#{1,3}\s*7\.\s*TIMING([\s\S]*?)(?=#{1,3}\s*8\.|$)/i },
            { key: "motionGraphics", pattern: /#{1,3}\s*8\.\s*MOTION GRAPHICS([\s\S]*?)(?=#{1,3}\s*9\.|$)/i },
            { key: "frameByFrame", pattern: /#{1,3}\s*9\.\s*FRAME-BY-FRAME([\s\S]*?)(?=#{1,3}\s*10\.|$)/i },
            { key: "patterns", pattern: /#{1,3}\s*10\.\s*REPLICABLE PATTERNS([\s\S]*?)$/i },
        ];

        for (const { key, pattern } of sectionPatterns) {
            const match = rawResponse.match(pattern);
            if (match) {
                sections[key as keyof typeof sections] = match[1].trim();
            }
        }

        return {
            videoId,
            videoUrl,
            title: `Video ${videoId}`,
            analyzedAt: new Date().toISOString(),
            rawResponse,
            sections,
        };
    } catch (error) {
        console.error(`   ❌ Error analyzing video: ${error}`);
        throw error;
    }
}

function saveAnalysis(analysis: VideoAnalysis, outputDir: string): void {
    // Ensure output directory exists
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    // Save raw JSON
    const jsonPath = path.join(outputDir, `${analysis.videoId}.json`);
    fs.writeFileSync(jsonPath, JSON.stringify(analysis, null, 2));
    console.log(`   📄 Saved JSON: ${jsonPath}`);

    // Save formatted markdown
    const mdContent = `# Video Analysis: ${analysis.videoId}

**URL:** ${analysis.videoUrl}
**Analyzed:** ${analysis.analyzedAt}

---

${analysis.rawResponse}
`;

    const mdPath = path.join(outputDir, `${analysis.videoId}.md`);
    fs.writeFileSync(mdPath, mdContent);
    console.log(`   📝 Saved Markdown: ${mdPath}`);
}

async function main() {
    const args = process.argv.slice(2);

    if (args.length === 0) {
        console.log(`
╔══════════════════════════════════════════════════════════════╗
║           VIDEO ANALYSIS SCRIPT - GEMINI POWERED              ║
╠══════════════════════════════════════════════════════════════╣
║                                                               ║
║  Analyze YouTube videos to learn professional video editing   ║
║  techniques for SaaS promotional videos.                      ║
║                                                               ║
║  USAGE:                                                       ║
║    Single video:                                              ║
║      bun run scripts/analyzeVideos.ts <youtube-url>           ║
║                                                               ║
║    Multiple videos:                                           ║
║      bun run scripts/analyzeVideos.ts <url1> <url2> <url3>    ║
║                                                               ║
║    From JSON file:                                            ║
║      bun run scripts/analyzeVideos.ts --file videos.json      ║
║                                                               ║
║  OUTPUT:                                                      ║
║    analysis/raw/<video-id>.json  - Raw structured data        ║
║    analysis/raw/<video-id>.md    - Formatted analysis         ║
║                                                               ║
║  EXAMPLE:                                                     ║
║    bun run scripts/analyzeVideos.ts \\                         ║
║      https://www.youtube.com/watch?v=EXAMPLE_ID               ║
║                                                               ║
╚══════════════════════════════════════════════════════════════╝
`);
        process.exit(0);
    }

    let videoUrls: string[] = [];

    // Check if reading from file
    if (args[0] === "--file" && args[1]) {
        const filePath = args[1];
        if (!fs.existsSync(filePath)) {
            console.error(`Error: File not found: ${filePath}`);
            process.exit(1);
        }
        const fileContent = fs.readFileSync(filePath, "utf-8");
        const data = JSON.parse(fileContent);
        videoUrls = Array.isArray(data) ? data : data.videos || [];
    } else {
        // URLs passed as arguments
        videoUrls = args.filter((arg) => arg.includes("youtube") || arg.includes("youtu.be"));
    }

    if (videoUrls.length === 0) {
        console.error("Error: No valid YouTube URLs provided");
        process.exit(1);
    }

    console.log(`\n${"=".repeat(60)}`);
    console.log(`ANALYZING ${videoUrls.length} VIDEO(S)`);
    console.log(`${"=".repeat(60)}`);

    const outputDir = path.join(process.cwd(), "analysis", "raw");
    const results: VideoAnalysis[] = [];

    for (let i = 0; i < videoUrls.length; i++) {
        const url = videoUrls[i];
        console.log(`\n[${i + 1}/${videoUrls.length}] Processing...`);

        try {
            const analysis = await analyzeVideo(url);
            saveAnalysis(analysis, outputDir);
            results.push(analysis);
        } catch (error) {
            console.error(`   ❌ Failed to analyze ${url}:`, error);
        }

        // Rate limiting - wait between requests
        if (i < videoUrls.length - 1) {
            console.log("   ⏳ Waiting 2 seconds before next video...");
            await new Promise((resolve) => setTimeout(resolve, 2000));
        }
    }

    // Ensure output directory exists before saving summary
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    // Save summary of all analyses
    const summaryPath = path.join(outputDir, "_summary.json");
    fs.writeFileSync(
        summaryPath,
        JSON.stringify(
            {
                analyzedAt: new Date().toISOString(),
                totalVideos: results.length,
                videos: results.map((r) => ({
                    videoId: r.videoId,
                    url: r.videoUrl,
                    analyzedAt: r.analyzedAt,
                })),
            },
            null,
            2
        )
    );

    console.log(`\n${"=".repeat(60)}`);
    console.log(`ANALYSIS COMPLETE`);
    console.log(`${"=".repeat(60)}`);
    console.log(`✅ Analyzed: ${results.length} videos`);
    console.log(`📁 Output directory: ${outputDir}`);
    console.log(`📋 Summary: ${summaryPath}`);
    console.log(`\nNext step: Run 'bun run scripts/synthesizeGuidelines.ts' to generate skill files`);
}

main().catch(console.error);
