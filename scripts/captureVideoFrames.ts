/**
 * CAPTURE VIDEO FRAMES
 * =====================
 * Downloads a YouTube video and captures frames every 0.5 seconds
 * Then uses Gemini to analyze each frame for precise documentation
 *
 * Usage: bun run scripts/captureVideoFrames.ts <youtube-url>
 */

import puppeteer from "puppeteer";
import * as fs from "fs";
import * as path from "path";
import { exec } from "child_process";
import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
    console.error("Error: GEMINI_API_KEY not found");
    process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

// Helper to run shell commands
function runCommand(cmd: string): Promise<string> {
    return new Promise((resolve, reject) => {
        exec(cmd, { maxBuffer: 50 * 1024 * 1024 }, (error, stdout, stderr) => {
            if (error) {
                reject(new Error(`${error.message}\n${stderr}`));
            } else {
                resolve(stdout.trim());
            }
        });
    });
}

function extractVideoId(url: string): string {
    const patterns = [
        /(?:youtube\.com\/watch\?v=)([a-zA-Z0-9_-]{11})/,
        /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    ];
    for (const pattern of patterns) {
        const match = url.match(pattern);
        if (match) return match[1];
    }
    return url.replace(/[^a-zA-Z0-9]/g, "").slice(-11);
}

async function downloadVideo(url: string, outputDir: string): Promise<string> {
    const videoId = extractVideoId(url);
    const outputPath = path.join(outputDir, `${videoId}.mp4`);

    if (fs.existsSync(outputPath)) {
        console.log(`   📁 Using cached video: ${outputPath}`);
        return outputPath;
    }

    console.log(`   ⬇️  Downloading video...`);
    const cmd = `yt-dlp -f "best[ext=mp4]/best" -o "${outputPath}" "${url}"`;
    await runCommand(cmd);
    console.log(`   ✅ Downloaded: ${outputPath}`);
    return outputPath;
}

async function extractFrames(videoPath: string, outputDir: string, intervalSeconds: number = 0.5): Promise<string[]> {
    const framesDir = path.join(outputDir, "frames");
    if (!fs.existsSync(framesDir)) {
        fs.mkdirSync(framesDir, { recursive: true });
    }

    console.log(`   🎬 Extracting frames every ${intervalSeconds}s...`);

    // Use ffmpeg to extract frames
    // fps=1/interval means 1 frame every 'interval' seconds
    const fps = 1 / intervalSeconds;
    const outputPattern = path.join(framesDir, "frame_%04d.png");

    const cmd = `ffmpeg -i "${videoPath}" -vf "fps=${fps}" -q:v 2 "${outputPattern}" -y 2>&1`;

    try {
        await runCommand(cmd);
    } catch (error) {
        // ffmpeg often writes to stderr even on success
        console.log(`   ⚠️  ffmpeg completed (check frames directory)`);
    }

    // Get list of extracted frames
    const frames = fs.readdirSync(framesDir)
        .filter(f => f.endsWith(".png"))
        .sort()
        .map(f => path.join(framesDir, f));

    console.log(`   ✅ Extracted ${frames.length} frames`);
    return frames;
}

async function analyzeFrame(imagePath: string, frameNumber: number, timestamp: string): Promise<string> {
    const imageData = fs.readFileSync(imagePath);
    const base64Image = imageData.toString("base64");

    const prompt = `You are analyzing frame ${frameNumber} at timestamp ${timestamp} of a SaaS promotional video.

Describe EXACTLY what you see in this frame with extreme precision for video replication:

1. **TEXT CONTENT**: What text is visible? Exact words.

2. **TEXT STYLING**:
   - Font size (estimate: small/medium/large/hero)
   - Font weight (thin/regular/bold/black)
   - Color (hex if possible, or describe)
   - Position on screen (center/left/right, top/middle/bottom)

3. **TEXT ANIMATION STATE**:
   - Is text mid-animation? (fading in, sliding, scaling, rotating?)
   - Estimated progress of animation (0-100%)
   - Any blur or motion effects visible?

4. **BACKGROUND**:
   - Color/gradient
   - Any visual elements (shapes, icons, images)?

5. **LAYOUT**:
   - How are elements positioned?
   - Any UI elements visible (buttons, cards, screenshots)?

6. **VISUAL EFFECTS**:
   - Glow, shadow, blur?
   - Any particle effects or decorative elements?

Be extremely specific. This will be used to replicate this exact frame in code.`;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.0-flash",
            contents: [
                {
                    role: "user",
                    parts: [
                        {
                            inlineData: {
                                mimeType: "image/png",
                                data: base64Image,
                            },
                        },
                        { text: prompt },
                    ],
                },
            ],
        });

        return response.text || "No analysis available";
    } catch (error) {
        console.error(`   ❌ Error analyzing frame ${frameNumber}:`, error);
        return `Error analyzing frame: ${error}`;
    }
}

async function main() {
    const url = process.argv[2];

    if (!url) {
        console.log(`
Usage: bun run scripts/captureVideoFrames.ts <youtube-url>

Example:
  bun run scripts/captureVideoFrames.ts https://www.youtube.com/watch?v=NtVH-xWURk0
`);
        process.exit(0);
    }

    const videoId = extractVideoId(url);
    const outputDir = path.join(process.cwd(), "analysis", "frames", videoId);

    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    console.log(`\n${"=".repeat(60)}`);
    console.log(`FRAME-BY-FRAME VIDEO ANALYSIS`);
    console.log(`${"=".repeat(60)}`);
    console.log(`Video ID: ${videoId}`);
    console.log(`Output: ${outputDir}`);

    // Step 1: Download video
    console.log(`\n📥 Step 1: Download video`);
    const videoPath = await downloadVideo(url, outputDir);

    // Step 2: Extract frames
    console.log(`\n🎬 Step 2: Extract frames`);
    const frames = await extractFrames(videoPath, outputDir, 0.5);

    // Step 3: Analyze each frame with Gemini
    console.log(`\n🔍 Step 3: Analyze frames with Gemini`);
    console.log(`   This will take a while (${frames.length} frames to analyze)...`);

    const analyses: Array<{
        frameNumber: number;
        timestamp: string;
        imagePath: string;
        analysis: string;
    }> = [];

    for (let i = 0; i < frames.length; i++) {
        const framePath = frames[i];
        const timestamp = formatTimestamp(i * 0.5);

        console.log(`   [${i + 1}/${frames.length}] Analyzing frame at ${timestamp}...`);

        const analysis = await analyzeFrame(framePath, i + 1, timestamp);
        analyses.push({
            frameNumber: i + 1,
            timestamp,
            imagePath: framePath,
            analysis,
        });

        // Rate limiting
        if (i < frames.length - 1) {
            await new Promise(resolve => setTimeout(resolve, 500));
        }
    }

    // Step 4: Generate documentation
    console.log(`\n📝 Step 4: Generate documentation`);

    const docContent = generateDocumentation(videoId, url, analyses);
    const docPath = path.join(outputDir, "frame-analysis.md");
    fs.writeFileSync(docPath, docContent);
    console.log(`   ✅ Documentation saved: ${docPath}`);

    // Save JSON for programmatic access
    const jsonPath = path.join(outputDir, "frame-analysis.json");
    fs.writeFileSync(jsonPath, JSON.stringify(analyses, null, 2));
    console.log(`   ✅ JSON saved: ${jsonPath}`);

    console.log(`\n${"=".repeat(60)}`);
    console.log(`ANALYSIS COMPLETE`);
    console.log(`${"=".repeat(60)}`);
    console.log(`Frames analyzed: ${frames.length}`);
    console.log(`Output directory: ${outputDir}`);
}

function formatTimestamp(seconds: number): string {
    const mins = Math.floor(seconds / 60);
    const secs = (seconds % 60).toFixed(1);
    return `${mins}:${secs.padStart(4, '0')}`;
}

function generateDocumentation(
    videoId: string,
    url: string,
    analyses: Array<{ frameNumber: number; timestamp: string; imagePath: string; analysis: string }>
): string {
    let doc = `# Frame-by-Frame Video Analysis

**Video ID:** ${videoId}
**URL:** ${url}
**Frames Analyzed:** ${analyses.length}
**Frame Interval:** 0.5 seconds

---

## Frame Analysis

`;

    for (const { frameNumber, timestamp, imagePath, analysis } of analyses) {
        doc += `### Frame ${frameNumber} - ${timestamp}

**Image:** \`${path.basename(imagePath)}\`

${analysis}

---

`;
    }

    return doc;
}

main().catch(console.error);
