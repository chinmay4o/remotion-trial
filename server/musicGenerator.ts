/**
 * LYRIA REALTIME MUSIC GENERATOR
 * ==============================
 * Generates background music for videos using Google's Lyria RealTime API.
 * Analyzes video scenes and creates matching music prompts.
 */

import { GoogleGenAI } from "@google/genai";
import * as fs from "fs";
import * as path from "path";

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY || "",
    apiVersion: "v1alpha",
});

// Music generation config
export interface MusicConfig {
    bpm?: number;
    scale?: string;
    density?: number;
    brightness?: number;
    temperature?: number;
    durationSeconds: number;
}

// Scene music mapping
export interface SceneMusicPrompt {
    sceneIndex: number;
    startFrame: number;
    endFrame: number;
    mood: string;
    prompts: Array<{ text: string; weight: number }>;
}

// Video script scene for analysis
export interface VideoScene {
    index: number;
    name: string;
    description?: string;
    startFrame: number;
    durationInFrames: number;
    type?: string;
}

/**
 * Analyze video scenes and generate music prompts for each section
 */
export function analyzeScenesMusicPrompts(
    scenes: VideoScene[],
    brandName: string,
    productType: string
): SceneMusicPrompt[] {
    const musicPrompts: SceneMusicPrompt[] = [];

    // Group scenes into musical sections based on narrative arc
    // Typical video structure: Intro/Hook → Problem → Solution → Features → Social Proof → CTA

    for (const scene of scenes) {
        const name = scene.name.toLowerCase();
        const desc = (scene.description || "").toLowerCase();

        let mood = "upbeat";
        let prompts: Array<{ text: string; weight: number }> = [];

        // Pain point / Problem scenes - tense, building
        if (name.includes("pain") || name.includes("problem") || name.includes("struggling") ||
            name.includes("exhausting") || name.includes("conflict") || desc.includes("pain")) {
            mood = "tension";
            prompts = [
                { text: "Minimal Techno", weight: 0.8 },
                { text: "Ominous Drone", weight: 0.6 },
                { text: "Subdued Melody", weight: 0.5 },
                { text: "Deep Bass", weight: 0.7 },
            ];
        }
        // Question / Transition scenes - mysterious, building anticipation
        else if (name.includes("question") || name.includes("what if") || name.includes("transition") ||
                 name.includes("search") || desc.includes("searching")) {
            mood = "anticipation";
            prompts = [
                { text: "Ambient", weight: 0.9 },
                { text: "Ethereal Ambience", weight: 0.7 },
                { text: "Synth Pads", weight: 0.6 },
                { text: "Dreamy", weight: 0.5 },
            ];
        }
        // Brand reveal / Solution reveal - triumphant, powerful
        else if (name.includes("reveal") || name.includes("meet") || name.includes("introducing") ||
                 name.includes("brand") || desc.includes("reveal")) {
            mood = "triumphant";
            prompts = [
                { text: "EDM", weight: 0.8 },
                { text: "Huge Drop", weight: 0.7 },
                { text: "Upbeat", weight: 0.9 },
                { text: "Bright Tones", weight: 0.6 },
            ];
        }
        // Tagline / Value prop - energetic, memorable
        else if (name.includes("tagline") || name.includes("value") || name.includes("headline") ||
                 desc.includes("tagline")) {
            mood = "energetic";
            prompts = [
                { text: "Synthpop", weight: 0.8 },
                { text: "Danceable", weight: 0.7 },
                { text: "Bright Tones", weight: 0.6 },
                { text: "Fat Beats", weight: 0.5 },
            ];
        }
        // UI / Dashboard / Feature showcase - modern, tech-forward
        else if (name.includes("ui") || name.includes("dashboard") || name.includes("mockup") ||
                 name.includes("feature") || name.includes("laptop") || name.includes("phone") ||
                 desc.includes("interface") || desc.includes("app")) {
            mood = "tech";
            prompts = [
                { text: "Lo-Fi Hip Hop", weight: 0.7 },
                { text: "Chillout", weight: 0.6 },
                { text: "Smooth Pianos", weight: 0.5 },
                { text: "Rhodes Piano", weight: 0.4 },
            ];
        }
        // Analytics / Growth / Numbers - progressive, building
        else if (name.includes("analytics") || name.includes("chart") || name.includes("growth") ||
                 name.includes("revenue") || name.includes("progress") || desc.includes("metrics")) {
            mood = "progressive";
            prompts = [
                { text: "Deep House", weight: 0.7 },
                { text: "Tight Groove", weight: 0.6 },
                { text: "Funky", weight: 0.5 },
                { text: "Danceable", weight: 0.6 },
            ];
        }
        // Social proof / Testimonials - warm, trustworthy
        else if (name.includes("testimonial") || name.includes("social") || name.includes("proof") ||
                 name.includes("creator") || name.includes("audience") || desc.includes("quote")) {
            mood = "warm";
            prompts = [
                { text: "Acoustic Instruments", weight: 0.8 },
                { text: "Warm Acoustic Guitar", weight: 0.7 },
                { text: "Emotional", weight: 0.6 },
                { text: "Chill", weight: 0.5 },
            ];
        }
        // Success / Payment / Celebration - uplifting, rewarding
        else if (name.includes("success") || name.includes("payment") || name.includes("celebration") ||
                 name.includes("notification") || desc.includes("success")) {
            mood = "celebration";
            prompts = [
                { text: "Funk Metal", weight: 0.5 },
                { text: "Upbeat", weight: 0.9 },
                { text: "Bright Tones", weight: 0.7 },
                { text: "Disco Funk", weight: 0.6 },
            ];
        }
        // Comparison scenes - dynamic contrast
        else if (name.includes("comparison") || name.includes("vs") || name.includes("old way") ||
                 desc.includes("versus")) {
            mood = "dynamic";
            prompts = [
                { text: "Electro Swing", weight: 0.7 },
                { text: "Danceable", weight: 0.6 },
                { text: "Funky", weight: 0.5 },
                { text: "Fat Beats", weight: 0.6 },
            ];
        }
        // CTA / Final scenes - powerful, urgent, memorable
        else if (name.includes("cta") || name.includes("trial") || name.includes("final") ||
                 name.includes("logo") || name.includes("url") || scene.index >= scenes.length - 3) {
            mood = "powerful";
            prompts = [
                { text: "EDM", weight: 0.9 },
                { text: "Huge Drop", weight: 0.8 },
                { text: "Trance", weight: 0.6 },
                { text: "Upbeat", weight: 0.7 },
            ];
        }
        // Default - upbeat, professional
        else {
            mood = "upbeat";
            prompts = [
                { text: "Indie Electronic", weight: 0.7 },
                { text: "Chillout", weight: 0.6 },
                { text: "Bright Tones", weight: 0.5 },
                { text: "Synth Pads", weight: 0.5 },
            ];
        }

        musicPrompts.push({
            sceneIndex: scene.index,
            startFrame: scene.startFrame,
            endFrame: scene.startFrame + scene.durationInFrames,
            mood,
            prompts,
        });
    }

    return musicPrompts;
}

/**
 * Get overall music style based on brand/product type
 */
export function getBrandMusicStyle(brandName: string, productDescription: string): {
    basePrompts: Array<{ text: string; weight: number }>;
    bpm: number;
    scale: string;
} {
    const desc = productDescription.toLowerCase();

    // Tech/SaaS products - modern, professional
    if (desc.includes("ai") || desc.includes("saas") || desc.includes("platform") ||
        desc.includes("software") || desc.includes("tech") || desc.includes("automation")) {
        return {
            basePrompts: [
                { text: "Minimal Techno", weight: 0.5 },
                { text: "Chill", weight: 0.4 },
                { text: "Synth Pads", weight: 0.3 },
            ],
            bpm: 110,
            scale: "C_MAJOR_A_MINOR",
        };
    }
    // Creative/Design tools - artistic, inspiring
    else if (desc.includes("design") || desc.includes("creative") || desc.includes("art") ||
             desc.includes("video") || desc.includes("content")) {
        return {
            basePrompts: [
                { text: "Lo-Fi Hip Hop", weight: 0.6 },
                { text: "Dreamy", weight: 0.4 },
                { text: "Indie Electronic", weight: 0.5 },
            ],
            bpm: 95,
            scale: "G_MAJOR_E_MINOR",
        };
    }
    // Finance/Business - professional, trustworthy
    else if (desc.includes("finance") || desc.includes("business") || desc.includes("money") ||
             desc.includes("income") || desc.includes("revenue")) {
        return {
            basePrompts: [
                { text: "Deep House", weight: 0.5 },
                { text: "Upbeat", weight: 0.6 },
                { text: "Tight Groove", weight: 0.4 },
            ],
            bpm: 120,
            scale: "D_MAJOR_B_MINOR",
        };
    }
    // Education/Learning - inspiring, motivational
    else if (desc.includes("learn") || desc.includes("course") || desc.includes("education") ||
             desc.includes("knowledge") || desc.includes("teach")) {
        return {
            basePrompts: [
                { text: "Indie Pop", weight: 0.6 },
                { text: "Bright Tones", weight: 0.5 },
                { text: "Upbeat", weight: 0.7 },
            ],
            bpm: 115,
            scale: "E_FLAT_MAJOR_C_MINOR",
        };
    }
    // Default - energetic, modern
    else {
        return {
            basePrompts: [
                { text: "Synthpop", weight: 0.5 },
                { text: "Upbeat", weight: 0.6 },
                { text: "Danceable", weight: 0.4 },
            ],
            bpm: 118,
            scale: "C_MAJOR_A_MINOR",
        };
    }
}

/**
 * Generate music using Lyria RealTime
 * Captures audio chunks and saves to WAV file
 *
 * NOTE: Lyria RealTime is experimental. If it fails, returns null.
 */
export async function generateMusic(
    scenes: VideoScene[],
    brandName: string,
    productDescription: string,
    outputPath: string,
    config: MusicConfig
): Promise<string | null> {
    console.log(`\n🎵 Generating music with Lyria RealTime...`);
    console.log(`   Duration: ${config.durationSeconds}s`);
    console.log(`   Output: ${outputPath}`);
    console.log(`   Note: Lyria RealTime is experimental and may not be available.`);

    // Get brand-appropriate music style
    const brandStyle = getBrandMusicStyle(brandName, productDescription);
    const scenePrompts = analyzeScenesMusicPrompts(scenes, brandName, productDescription);

    console.log(`   BPM: ${config.bpm || brandStyle.bpm}`);
    console.log(`   Scale: ${config.scale || brandStyle.scale}`);
    console.log(`   Scene sections: ${scenePrompts.length}`);

    // Collect audio chunks
    const audioChunks: Buffer[] = [];
    let totalBytesReceived = 0;
    const targetBytes = config.durationSeconds * 48000 * 2 * 2; // 48kHz, 16-bit stereo

    return new Promise(async (resolve, reject) => {
        try {
            const session = await (ai as any).live.music.connect({
                model: "models/lyria-realtime-exp",
                callbacks: {
                    onmessage: (message: any) => {
                        if (message.serverContent?.audioChunks) {
                            for (const chunk of message.serverContent.audioChunks) {
                                const audioBuffer = Buffer.from(chunk.data, "base64");
                                audioChunks.push(audioBuffer);
                                totalBytesReceived += audioBuffer.length;

                                // Progress logging
                                const progress = Math.min(100, Math.round((totalBytesReceived / targetBytes) * 100));
                                if (progress % 10 === 0) {
                                    process.stdout.write(`\r   Progress: ${progress}%`);
                                }
                            }
                        }
                    },
                    onerror: (error: any) => {
                        console.error("\n   Music generation error:", error);
                        reject(error);
                    },
                    onclose: () => {
                        console.log("\n   Lyria stream closed");
                    },
                },
            });

            // Set initial prompts - blend brand style with first scene
            const initialPrompts = [
                ...brandStyle.basePrompts,
                ...(scenePrompts[0]?.prompts || []),
            ];

            await session.setWeightedPrompts({
                weightedPrompts: initialPrompts,
            });

            await session.setMusicGenerationConfig({
                musicGenerationConfig: {
                    bpm: config.bpm || brandStyle.bpm,
                    scale: config.scale || brandStyle.scale,
                    temperature: config.temperature || 1.0,
                    density: config.density || 0.6,
                    brightness: config.brightness || 0.7,
                    audioFormat: "pcm16",
                    sampleRateHz: 48000,
                    musicGenerationMode: "QUALITY",
                },
            });

            // Start playback
            await session.play();

            // Schedule prompt changes based on scene timing
            const fps = 30;
            let currentSceneIndex = 0;

            const promptInterval = setInterval(async () => {
                const elapsedMs = totalBytesReceived / (48000 * 2 * 2) * 1000;
                const currentFrame = Math.floor((elapsedMs / 1000) * fps);

                // Find current scene
                for (let i = currentSceneIndex; i < scenePrompts.length; i++) {
                    if (currentFrame >= scenePrompts[i].startFrame &&
                        currentFrame < scenePrompts[i].endFrame) {
                        if (i !== currentSceneIndex) {
                            currentSceneIndex = i;
                            // Update prompts for new scene
                            const newPrompts = [
                                ...brandStyle.basePrompts.map(p => ({ ...p, weight: p.weight * 0.5 })),
                                ...scenePrompts[i].prompts,
                            ];

                            try {
                                await session.setWeightedPrompts({
                                    weightedPrompts: newPrompts,
                                });
                            } catch (e) {
                                // Ignore prompt update errors
                            }
                        }
                        break;
                    }
                }
            }, 2000); // Check every 2 seconds

            // Wait for enough audio
            const checkComplete = setInterval(async () => {
                if (totalBytesReceived >= targetBytes) {
                    clearInterval(checkComplete);
                    clearInterval(promptInterval);

                    try {
                        await session.stop();
                    } catch (e) {
                        // Ignore stop errors
                    }

                    // Save audio to WAV file
                    const audioData = Buffer.concat(audioChunks);
                    const wavBuffer = createWavFile(audioData, 48000, 2, 16);

                    // Ensure output directory exists
                    const outputDir = path.dirname(outputPath);
                    if (!fs.existsSync(outputDir)) {
                        fs.mkdirSync(outputDir, { recursive: true });
                    }

                    fs.writeFileSync(outputPath, wavBuffer);
                    console.log(`\n✅ Music saved: ${outputPath}`);
                    console.log(`   Size: ${(wavBuffer.length / 1024 / 1024).toFixed(2)} MB`);

                    resolve(outputPath);
                }
            }, 500);

            // Timeout after reasonable time
            setTimeout(() => {
                clearInterval(checkComplete);
                clearInterval(promptInterval);

                if (audioChunks.length > 0) {
                    // Save what we have
                    const audioData = Buffer.concat(audioChunks);
                    const wavBuffer = createWavFile(audioData, 48000, 2, 16);

                    const outputDir = path.dirname(outputPath);
                    if (!fs.existsSync(outputDir)) {
                        fs.mkdirSync(outputDir, { recursive: true });
                    }

                    fs.writeFileSync(outputPath, wavBuffer);
                    console.log(`\n⚠️ Music generation timed out, saved partial: ${outputPath}`);
                    resolve(outputPath);
                } else {
                    console.log(`\n⚠️ Lyria RealTime did not return audio - API may not be available`);
                    resolve(null);
                }
            }, (config.durationSeconds + 30) * 1000); // Allow extra time

        } catch (error: any) {
            console.error("\n⚠️ Lyria RealTime not available:", error.message);
            console.log("   Music generation skipped.");
            resolve(null);
        }
    });
}

/**
 * Create WAV file from raw PCM data
 */
function createWavFile(
    pcmData: Buffer,
    sampleRate: number,
    channels: number,
    bitsPerSample: number
): Buffer {
    const byteRate = sampleRate * channels * (bitsPerSample / 8);
    const blockAlign = channels * (bitsPerSample / 8);
    const dataSize = pcmData.length;
    const fileSize = 36 + dataSize;

    const header = Buffer.alloc(44);

    // RIFF header
    header.write("RIFF", 0);
    header.writeUInt32LE(fileSize, 4);
    header.write("WAVE", 8);

    // fmt subchunk
    header.write("fmt ", 12);
    header.writeUInt32LE(16, 16); // Subchunk1Size (16 for PCM)
    header.writeUInt16LE(1, 20); // AudioFormat (1 for PCM)
    header.writeUInt16LE(channels, 22);
    header.writeUInt32LE(sampleRate, 24);
    header.writeUInt32LE(byteRate, 28);
    header.writeUInt16LE(blockAlign, 32);
    header.writeUInt16LE(bitsPerSample, 34);

    // data subchunk
    header.write("data", 36);
    header.writeUInt32LE(dataSize, 40);

    return Buffer.concat([header, pcmData]);
}

/**
 * Quick music generation with default settings for a video
 * Returns null if Lyria is not available
 */
export async function generateMusicForVideo(
    componentName: string,
    brandName: string,
    productDescription: string,
    durationInFrames: number,
    fps: number = 30
): Promise<string | null> {
    const durationSeconds = Math.ceil(durationInFrames / fps);
    const outputDir = path.join(process.cwd(), "public", "audio");
    const outputPath = path.join(outputDir, `${componentName}.wav`);

    // Create simple scene structure based on video duration
    const sceneDuration = 100; // 100 frames per scene
    const numScenes = Math.ceil(durationInFrames / sceneDuration);

    const scenes: VideoScene[] = [];
    for (let i = 0; i < numScenes; i++) {
        scenes.push({
            index: i,
            name: `Scene ${i + 1}`,
            startFrame: i * sceneDuration,
            durationInFrames: Math.min(sceneDuration, durationInFrames - i * sceneDuration),
        });
    }

    return generateMusic(
        scenes,
        brandName,
        productDescription,
        outputPath,
        { durationSeconds }
    );
}

/**
 * Parse video script to extract scene information for music generation
 */
export function parseVideoScriptForMusic(script: any): VideoScene[] {
    if (!script || !script.frames) {
        return [];
    }

    return script.frames.map((frame: any, index: number) => ({
        index,
        name: frame.sceneName || frame.description || `Scene ${index + 1}`,
        description: frame.elements?.join(", ") || "",
        startFrame: frame.startFrame || index * 100,
        durationInFrames: frame.durationInFrames || 100,
        type: frame.sectionType || "default",
    }));
}
