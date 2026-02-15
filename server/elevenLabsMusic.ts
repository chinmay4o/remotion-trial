/**
 * ELEVENLABS MUSIC GENERATOR
 * ==========================
 * Generates background music for videos using ElevenLabs Eleven Music API.
 * Analyzes video scenes and creates matching music prompts.
 *
 * API: POST https://api.elevenlabs.io/v1/music
 * Docs: https://elevenlabs.io/docs/api-reference/music/compose
 */

import * as fs from "fs";
import * as path from "path";

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY || "";
const ELEVENLABS_API_URL = "https://api.elevenlabs.io/v1/music";

export interface MusicGenerationConfig {
    durationMs: number;          // 3000 - 600000 (3s - 10min)
    forceInstrumental?: boolean; // No vocals
    outputFormat?: string;       // mp3_44100_128, wav_44100, etc.
}

export interface VideoScene {
    index: number;
    name: string;
    description?: string;
    startFrame: number;
    durationInFrames: number;
    type?: string;
}

/**
 * Analyze video scenes and generate a music prompt
 */
export function createMusicPromptFromScenes(
    scenes: VideoScene[],
    brandName: string,
    productDescription: string,
    durationSeconds: number
): string {
    const desc = productDescription.toLowerCase();

    // Determine genre based on product type
    let genre = "modern electronic";
    let mood = "upbeat and professional";
    let instruments = "synths, electronic drums, bass";

    if (desc.includes("ai") || desc.includes("saas") || desc.includes("tech")) {
        genre = "modern synthwave electronic";
        mood = "inspiring, innovative, and forward-thinking";
        instruments = "analog synths, arpeggiated sequences, punchy electronic drums, atmospheric pads";
    } else if (desc.includes("creative") || desc.includes("design") || desc.includes("art")) {
        genre = "indie electronic with ambient textures";
        mood = "creative, dreamy, and artistic";
        instruments = "soft synths, ambient pads, gentle percussion, piano accents";
    } else if (desc.includes("finance") || desc.includes("business") || desc.includes("income")) {
        genre = "corporate tech house";
        mood = "confident, professional, and successful";
        instruments = "deep house beats, clean synths, subtle bass, uplifting melodies";
    } else if (desc.includes("education") || desc.includes("course") || desc.includes("knowledge")) {
        genre = "uplifting indie pop electronic";
        mood = "inspiring, motivational, and empowering";
        instruments = "bright synths, acoustic guitar touches, upbeat drums, warm bass";
    }

    // Analyze scene structure for musical arc
    const hookScenes = scenes.filter(s =>
        s.name?.toLowerCase().includes("pain") ||
        s.name?.toLowerCase().includes("problem") ||
        s.type === "hook"
    );

    const revealScenes = scenes.filter(s =>
        s.name?.toLowerCase().includes("reveal") ||
        s.name?.toLowerCase().includes("meet") ||
        s.type === "reveal"
    );

    const ctaScenes = scenes.filter(s =>
        s.name?.toLowerCase().includes("cta") ||
        s.name?.toLowerCase().includes("trial") ||
        s.type === "cta"
    );

    // Build the prompt
    const prompt = `Create a ${durationSeconds} second ${genre} track for a premium SaaS product video.

MOOD: ${mood}
INSTRUMENTS: ${instruments}
BPM: 110-120

STRUCTURE:
- 0-10 seconds: Building tension with minimal elements, anticipation
- 10-20 seconds: Rising energy, add more layers
- 20-30 seconds: POWERFUL DROP - full energy reveal moment
- 30-70 seconds: Confident groove, steady driving rhythm, showcase energy
- 70-90 seconds: Building to finale, increasing intensity
- 90-${durationSeconds} seconds: TRIUMPHANT ENDING with memorable hook

STYLE NOTES:
- Clean, polished production quality
- Modern and premium feel
- No vocals, instrumental only
- Smooth transitions between sections
- Professional grade suitable for advertising

This is for ${brandName} - ${productDescription.slice(0, 200)}`;

    return prompt;
}

/**
 * Generate music using ElevenLabs Eleven Music API
 */
export async function generateMusicWithElevenLabs(
    prompt: string,
    outputPath: string,
    config: MusicGenerationConfig
): Promise<string> {
    if (!ELEVENLABS_API_KEY) {
        throw new Error("ELEVENLABS_API_KEY not set in environment variables");
    }

    console.log(`\n🎵 Generating music with ElevenLabs Eleven Music...`);
    console.log(`   Duration: ${config.durationMs / 1000}s`);
    console.log(`   Output: ${outputPath}`);
    console.log(`   Prompt preview: "${prompt.slice(0, 100)}..."`);

    const requestBody = {
        prompt,
        music_length_ms: config.durationMs,
        force_instrumental: config.forceInstrumental ?? true,
    };

    try {
        const response = await fetch(ELEVENLABS_API_URL, {
            method: "POST",
            headers: {
                "xi-api-key": ELEVENLABS_API_KEY,
                "Content-Type": "application/json",
            },
            body: JSON.stringify(requestBody),
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`ElevenLabs API error (${response.status}): ${errorText}`);
        }

        // Get audio data as buffer
        const audioBuffer = await response.arrayBuffer();

        // Ensure output directory exists
        const outputDir = path.dirname(outputPath);
        if (!fs.existsSync(outputDir)) {
            fs.mkdirSync(outputDir, { recursive: true });
        }

        // Save to file
        fs.writeFileSync(outputPath, Buffer.from(audioBuffer));

        const fileSizeMB = (audioBuffer.byteLength / 1024 / 1024).toFixed(2);
        console.log(`\n✅ Music saved: ${outputPath}`);
        console.log(`   Size: ${fileSizeMB} MB`);

        return outputPath;

    } catch (error: any) {
        console.error(`\n❌ ElevenLabs music generation failed:`, error.message);
        throw error;
    }
}

/**
 * Generate music for a video composition
 */
export async function generateMusicForVideo(
    componentName: string,
    brandName: string,
    productDescription: string,
    scenes: VideoScene[],
    durationInFrames: number,
    fps: number = 30
): Promise<string> {
    const durationSeconds = Math.ceil(durationInFrames / fps);
    const durationMs = durationSeconds * 1000;

    // ElevenLabs max is 600000ms (10 min), min is 3000ms (3s)
    const clampedDurationMs = Math.max(3000, Math.min(600000, durationMs));

    const outputDir = path.join(process.cwd(), "public", "audio");
    const outputPath = path.join(outputDir, `${componentName}.mp3`);

    // Create music prompt from video analysis
    const prompt = createMusicPromptFromScenes(
        scenes,
        brandName,
        productDescription,
        Math.ceil(clampedDurationMs / 1000)
    );

    console.log(`\n📝 Generated music prompt for ${brandName}:`);
    console.log(`   Scenes analyzed: ${scenes.length}`);
    console.log(`   Target duration: ${clampedDurationMs / 1000}s`);

    return generateMusicWithElevenLabs(prompt, outputPath, {
        durationMs: clampedDurationMs,
        forceInstrumental: true,
    });
}

/**
 * Quick music generation with a simple prompt
 */
export async function quickGenerateMusic(
    componentName: string,
    simplePrompt: string,
    durationSeconds: number
): Promise<string> {
    const outputDir = path.join(process.cwd(), "public", "audio");
    const outputPath = path.join(outputDir, `${componentName}.mp3`);

    const durationMs = Math.max(3000, Math.min(600000, durationSeconds * 1000));

    return generateMusicWithElevenLabs(simplePrompt, outputPath, {
        durationMs,
        forceInstrumental: true,
    });
}
