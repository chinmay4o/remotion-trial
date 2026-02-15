/**
 * VIDEO GENERATION SERVER (Bun Native)
 * =====================================
 * Bun HTTP server that handles video generation and editing requests using Claude API.
 *
 * Usage: bun run server
 */

import { REMOTION_SYSTEM_PROMPT, REMOTION_EDIT_PROMPT } from "./systemPrompt";
import { runPipeline, scrapeWebsite, validateCode, autoFixCode, editVideoPipeline } from "./pipeline";
import { getPipelineManager, ProgressEvent } from "./pipelineManager";
import * as fs from "fs";
import * as path from "path";

const PORT = process.env.PORT || 3001;

// Initialize Pipeline Manager (no longer needs Anthropic - uses Gemini internally)
const pipelineManager = getPipelineManager();

// Active SSE connections for pipeline progress
const sseConnections: Map<string, Set<ReadableStreamDefaultController>> = new Map();

// Composition mapping (id -> file path)
const COMPOSITIONS: Record<string, { name: string; filePath: string }> = {
    OutrankStyle: {
        name: "Outrank Style (Full Video)",
        filePath: "src/OutrankStyle/index.tsx",
    },
    SuperlinksLaunch: {
        name: "Superlinks Launch",
        filePath: "src/SuperlinksLaunch/index.tsx",
    },
    OutrankMotion: {
        name: "Outrank Motion",
        filePath: "src/OutrankMotion/index.tsx",
    },
    OutrankLaunch: {
        name: "Outrank Launch",
        filePath: "src/OutrankLaunch/index.tsx",
    },
    PremiumLaunch: {
        name: "Premium Launch",
        filePath: "src/PremiumLaunch/index.tsx",
    },
};

// CORS headers
const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
};

// JSON response helper
function jsonResponse(data: any, status = 200) {
    return new Response(JSON.stringify(data), {
        status,
        headers: { "Content-Type": "application/json", ...corsHeaders },
    });
}

// Start Bun server
const server = Bun.serve({
    port: PORT,
    async fetch(req) {
        const url = new URL(req.url);
        const pathname = url.pathname;

        // Handle CORS preflight
        if (req.method === "OPTIONS") {
            return new Response(null, { headers: corsHeaders });
        }

        // Serve static files
        if (pathname === "/" || pathname === "/index.html") {
            const indexPath = path.join(process.cwd(), "public", "index.html");
            const file = Bun.file(indexPath);
            if (await file.exists()) {
                return new Response(file, {
                    headers: { "Content-Type": "text/html" },
                });
            }
            return new Response("Not found", { status: 404 });
        }

        // Health check
        if (pathname === "/health") {
            return jsonResponse({ status: "ok", timestamp: new Date().toISOString() });
        }

        // List compositions
        if (pathname === "/api/compositions" && req.method === "GET") {
            const compositions = Object.entries(COMPOSITIONS).map(([id, { name, filePath }]) => ({
                id,
                name,
                filePath,
            }));
            return jsonResponse({ compositions });
        }

        // Edit video - FULL PIPELINE
        if (pathname === "/api/edit-video" && req.method === "POST") {
            const startTime = Date.now();

            try {
                const body = await req.json();
                const { compositionId, prompt } = body;

                if (!compositionId || !prompt) {
                    return jsonResponse({ success: false, error: "Composition ID and prompt are required" }, 400);
                }

                const composition = COMPOSITIONS[compositionId];
                if (!composition) {
                    return jsonResponse({ success: false, error: `Composition "${compositionId}" not found` }, 404);
                }

                const filePath = path.join(process.cwd(), composition.filePath);

                if (!fs.existsSync(filePath)) {
                    return jsonResponse({ success: false, error: `File not found: ${composition.filePath}` }, 404);
                }

                const existingCode = fs.readFileSync(filePath, "utf-8");

                console.log(`\n✏️ Starting FULL EDIT PIPELINE for ${compositionId}`);
                console.log(`   Prompt: "${prompt.substring(0, 50)}..."`);

                // Run the full edit pipeline with:
                // - Structure validation (2700-3200 frames, 20-30 scenes)
                // - Frame capture & analysis
                // - Iterative refinement
                const result = await editVideoPipeline(
                    compositionId,
                    existingCode,
                    prompt,
                    filePath
                );

                const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
                console.log(`\n✅ Edit pipeline completed in ${elapsed}s`);

                if (result.success) {
                    return jsonResponse({
                        success: true,
                        message: `Updated ${composition.name} via full pipeline. Refresh Remotion Studio.`,
                        iterations: result.iterations,
                        totalFrames: result.script?.totalFrames,
                        duration: result.script?.totalDuration,
                        musicPath: result.musicPath,
                        frameAnalysis: result.frameAnalysis ? {
                            total: result.frameAnalysis.length,
                            matching: result.frameAnalysis.filter(a => a.matchesSpec).length,
                        } : undefined,
                    });
                } else {
                    return jsonResponse({
                        success: false,
                        error: result.error || "Edit pipeline failed",
                    }, 500);
                }

            } catch (error: any) {
                console.error("❌ Error editing video:", error.message);
                return jsonResponse({ success: false, error: error.message || "Failed to edit video" }, 500);
            }
        }

        // Create video - FULL PIPELINE
        // User provides: brief description
        // Pipeline does: Script → Code → Validate → Capture → Analyze → Refine
        if (pathname === "/api/create-video" && req.method === "POST") {
            const startTime = Date.now();

            try {
                const body = await req.json();
                const { projectName, prompt, url } = body;

                if (!projectName || !prompt) {
                    return jsonResponse({ success: false, error: "Project name and prompt are required" }, 400);
                }

                const sanitizedName = projectName
                    .replace(/[^a-zA-Z0-9]/g, "")
                    .replace(/^[a-z]/, (c: string) => c.toUpperCase());

                if (!sanitizedName) {
                    return jsonResponse({ success: false, error: "Invalid project name" }, 400);
                }

                console.log(`\n🎬 Starting FULL CREATE PIPELINE for "${sanitizedName}"`);
                console.log(`   User description: "${prompt.substring(0, 80)}..."`);
                console.log(`   URL: ${url || "none"}`);
                console.log(`\n   Pipeline will:`);
                console.log(`   1. Generate full script (20-30 scenes, 90-107 seconds)`);
                console.log(`   2. Generate video code following frame-by-frame spec`);
                console.log(`   3. Validate structure`);
                console.log(`   4. Capture frames with Puppeteer`);
                console.log(`   5. Analyze frames with Claude Vision`);
                console.log(`   6. Refine until video matches spec\n`);

                // Run the FULL pipeline
                const result = await runPipeline({
                    url: url || undefined,
                    brandName: sanitizedName,
                    prompt,
                });

                if (result.success && result.brandData) {
                    // Add to compositions
                    COMPOSITIONS[sanitizedName] = {
                        name: sanitizedName,
                        filePath: `src/${sanitizedName}/index.tsx`,
                    };
                }

                const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
                console.log(`\n✅ Create pipeline completed in ${elapsed}s`);

                if (result.success) {
                    return jsonResponse({
                        success: true,
                        message: `Created ${sanitizedName} via full pipeline. Add to Root.tsx to preview.`,
                        filePath: result.finalVideoPath,
                        musicPath: result.musicPath,
                        script: {
                            scenes: result.script?.frames.length,
                            totalFrames: result.script?.totalFrames,
                            duration: result.script?.totalDuration,
                        },
                        iterations: result.iterations,
                        frameAnalysis: result.frameAnalysis ? {
                            total: result.frameAnalysis.length,
                            matching: result.frameAnalysis.filter(a => a.matchesSpec).length,
                        } : undefined,
                    });
                } else {
                    return jsonResponse({
                        success: false,
                        error: result.error || "Create pipeline failed",
                    }, 500);
                }

            } catch (error: any) {
                console.error("❌ Error creating video:", error.message);
                return jsonResponse({ success: false, error: error.message || "Failed to create video" }, 500);
            }
        }

        // Full Pipeline: Scrape → Script → Generate → Analyze → Refine
        if (pathname === "/api/pipeline" && req.method === "POST") {
            const startTime = Date.now();

            try {
                const body = await req.json();
                const { url, brandName, prompt } = body;

                if (!prompt) {
                    return jsonResponse({ success: false, error: "Prompt is required" }, 400);
                }

                console.log(`\n🚀 Starting full pipeline...`);
                console.log(`   URL: ${url || "none"}`);
                console.log(`   Brand: ${brandName || "from scrape"}`);
                console.log(`   Prompt: "${prompt.substring(0, 50)}..."\n`);

                const result = await runPipeline({
                    url,
                    brandName,
                    prompt,
                });

                if (result.success && result.brandData) {
                    // Add to compositions for future edits
                    const componentName = result.brandData.name.replace(/[^a-zA-Z0-9]/g, "");
                    COMPOSITIONS[componentName] = {
                        name: componentName,
                        filePath: `src/${componentName}/index.tsx`,
                    };
                }

                const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
                console.log(`\n✅ Pipeline completed in ${elapsed}s`);

                return jsonResponse({
                    success: result.success,
                    message: result.success
                        ? `Created ${result.brandData?.name}. Add it to Root.tsx to see it in Remotion Studio.`
                        : result.error,
                    brandData: result.brandData,
                    script: result.script,
                    filePath: result.finalVideoPath,
                    musicPath: result.musicPath,
                    iterations: result.iterations,
                    error: result.error,
                });

            } catch (error: any) {
                console.error("❌ Pipeline failed:", error.message);
                return jsonResponse({ success: false, error: error.message || "Pipeline failed" }, 500);
            }
        }

        // Scrape website only
        if (pathname === "/api/scrape" && req.method === "POST") {
            try {
                const body = await req.json();
                const { url } = body;

                if (!url) {
                    return jsonResponse({ success: false, error: "URL is required" }, 400);
                }

                console.log(`\n🔍 Scraping ${url}...`);
                const brandData = await scrapeWebsite(url);

                return jsonResponse({
                    success: true,
                    brandData,
                });

            } catch (error: any) {
                console.error("❌ Scraping failed:", error.message);
                return jsonResponse({ success: false, error: error.message || "Scraping failed" }, 500);
            }
        }

        // Synthesize prompt only
        if (pathname === "/api/synthesize-prompt" && req.method === "POST") {
            try {
                const body = await req.json();
                const { brandData, prompt } = body;

                if (!prompt) {
                    return jsonResponse({ success: false, error: "Prompt is required" }, 400);
                }

                console.log(`\n🧠 Synthesizing prompt for ${brandData?.name || "unknown brand"}...`);
                
                // If brandData is provided, use the synthesizePrompt function from pipeline.ts
                // If not, we'll need a way to handle it. For now, let's assume brandData is sent.
                const { synthesizePrompt } = await import("./pipeline");
                const refinedPrompt = await synthesizePrompt(brandData || { name: "Product", headline: "", tagline: "", features: [], colors: { primary: "" } }, prompt);

                return jsonResponse({
                    success: true,
                    refinedPrompt,
                });

            } catch (error: any) {
                console.error("❌ Synthesis failed:", error.message);
                return jsonResponse({ success: false, error: error.message || "Synthesis failed" }, 500);
            }
        }

        // Generate music only (standalone) - ElevenLabs Eleven Music
        if (pathname === "/api/generate-music" && req.method === "POST") {
            const startTime = Date.now();

            try {
                const body = await req.json();
                const { compositionId, durationSeconds, description } = body;

                if (!compositionId || !durationSeconds) {
                    return jsonResponse({
                        success: false,
                        error: "compositionId and durationSeconds are required"
                    }, 400);
                }

                console.log(`\n🎵 Generating music with ElevenLabs for ${compositionId}...`);
                console.log(`   Duration: ${durationSeconds}s`);
                console.log(`   Description: ${description || "default"}`);

                const { generateMusicForVideo, VideoScene } = await import("./elevenLabsMusic");

                // Create basic scene structure
                const scenes: typeof VideoScene[] = [];
                const sceneDuration = 100; // ~3.3 seconds per scene
                const totalFrames = durationSeconds * 30;
                const numScenes = Math.ceil(totalFrames / sceneDuration);

                for (let i = 0; i < numScenes; i++) {
                    scenes.push({
                        index: i,
                        name: `Scene ${i + 1}`,
                        startFrame: i * sceneDuration,
                        durationInFrames: Math.min(sceneDuration, totalFrames - i * sceneDuration),
                    });
                }

                const musicPath = await generateMusicForVideo(
                    compositionId,
                    compositionId,
                    description || "Modern SaaS product video with energetic and professional feel",
                    scenes,
                    totalFrames,
                    30
                );

                const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
                console.log(`\n✅ Music generated in ${elapsed}s: ${musicPath}`);

                return jsonResponse({
                    success: true,
                    musicPath,
                    duration: durationSeconds,
                    message: `Music saved to ${musicPath}. Add <BackgroundMusic audioFile="${compositionId}.mp3" /> to your video.`,
                });

            } catch (error: any) {
                console.error("❌ Music generation failed:", error.message);
                return jsonResponse({
                    success: false,
                    error: error.message || "Music generation failed"
                }, 500);
            }
        }

        // ============================================
        // MANAGED PIPELINE ENDPOINTS (with progress)
        // ============================================

        // Start a managed pipeline (returns immediately with pipeline ID)
        if (pathname === "/api/pipeline/start" && req.method === "POST") {
            try {
                const body = await req.json();
                const { url, brandName, prompt } = body;

                if (!prompt) {
                    return jsonResponse({ success: false, error: "Prompt is required" }, 400);
                }

                const pipelineId = await pipelineManager.start({ url, brandName, prompt });

                console.log(`\n🚀 Started managed pipeline: ${pipelineId}`);

                return jsonResponse({
                    success: true,
                    pipelineId,
                    message: "Pipeline started. Use /api/pipeline/progress/:id for real-time updates.",
                });

            } catch (error: any) {
                console.error("❌ Failed to start pipeline:", error.message);
                return jsonResponse({ success: false, error: error.message }, 500);
            }
        }

        // Get pipeline status
        if (pathname.startsWith("/api/pipeline/status/") && req.method === "GET") {
            const pipelineId = pathname.replace("/api/pipeline/status/", "");
            const status = pipelineManager.getStatus(pipelineId);

            if (!status) {
                return jsonResponse({ success: false, error: "Pipeline not found" }, 404);
            }

            return jsonResponse({
                success: true,
                pipeline: status,
            });
        }

        // Resume a paused/failed pipeline
        if (pathname.startsWith("/api/pipeline/resume/") && req.method === "POST") {
            const pipelineId = pathname.replace("/api/pipeline/resume/", "");

            const resumed = await pipelineManager.resume(pipelineId);

            if (!resumed) {
                return jsonResponse({ success: false, error: "Pipeline not found or not resumable" }, 400);
            }

            return jsonResponse({
                success: true,
                message: "Pipeline resumed",
            });
        }

        // List all pipelines
        if (pathname === "/api/pipeline/list" && req.method === "GET") {
            const pipelines = pipelineManager.getAllPipelines();

            return jsonResponse({
                success: true,
                pipelines: pipelines.map(p => ({
                    id: p.id,
                    status: p.status,
                    currentStep: p.steps[p.currentStepIndex]?.name,
                    progress: `${p.currentStepIndex}/${p.steps.length}`,
                    createdAt: p.createdAt,
                    brandName: p.brandData?.name,
                })),
            });
        }

        // SSE endpoint for real-time pipeline progress
        if (pathname.startsWith("/api/pipeline/progress/") && req.method === "GET") {
            const pipelineId = pathname.replace("/api/pipeline/progress/", "");

            // Check if pipeline exists
            const status = pipelineManager.getStatus(pipelineId);
            if (!status) {
                return jsonResponse({ success: false, error: "Pipeline not found" }, 404);
            }

            // Create SSE stream
            const stream = new ReadableStream({
                start(controller) {
                    // Send initial status
                    const initialEvent = `data: ${JSON.stringify({
                        type: "connected",
                        pipelineId,
                        status: status.status,
                        currentStep: status.steps[status.currentStepIndex]?.name,
                        progress: `${status.currentStepIndex}/${status.steps.length}`,
                    })}\n\n`;
                    controller.enqueue(new TextEncoder().encode(initialEvent));

                    // Subscribe to pipeline events
                    const unsubscribe = pipelineManager.subscribe(pipelineId, (event: ProgressEvent) => {
                        try {
                            const sseData = `data: ${JSON.stringify(event)}\n\n`;
                            controller.enqueue(new TextEncoder().encode(sseData));

                            // Close stream when pipeline completes or fails
                            if (event.type === "pipeline_complete" || event.type === "pipeline_error") {
                                setTimeout(() => {
                                    try {
                                        controller.close();
                                    } catch (e) {
                                        // Already closed
                                    }
                                }, 1000);
                            }
                        } catch (e) {
                            // Stream closed
                        }
                    });

                    // Store connection for cleanup
                    if (!sseConnections.has(pipelineId)) {
                        sseConnections.set(pipelineId, new Set());
                    }
                    sseConnections.get(pipelineId)!.add(controller);

                    // Cleanup on close
                    return () => {
                        unsubscribe();
                        sseConnections.get(pipelineId)?.delete(controller);
                    };
                },
                cancel() {
                    // Client disconnected
                    console.log(`SSE client disconnected from pipeline ${pipelineId}`);
                },
            });

            return new Response(stream, {
                headers: {
                    "Content-Type": "text/event-stream",
                    "Cache-Control": "no-cache",
                    "Connection": "keep-alive",
                    ...corsHeaders,
                },
            });
        }

        // Not found
        return new Response("Not found", { status: 404, headers: corsHeaders });
    },
});

console.log(`\n🚀 Video Generation Server running on http://localhost:${server.port}`);
console.log(`\n   Endpoints:`);
console.log(`   GET  /                        - Video Generator UI`);
console.log(`   GET  /api/compositions        - List available compositions`);
console.log(`   POST /api/generate-music      - Generate music with Lyria`);
console.log(`   POST /api/edit-video          - Edit existing video`);
console.log(`   POST /api/create-video        - Create new video (simple)`);
console.log(`   POST /api/pipeline            - Full pipeline (sync, blocking)`);
console.log(`   POST /api/scrape              - Scrape website only`);
console.log(`   GET  /health                  - Health check`);
console.log(`   ---`);
console.log(`   POST /api/pipeline/start      - Start managed pipeline (async)`);
console.log(`   GET  /api/pipeline/status/:id - Get pipeline status`);
console.log(`   POST /api/pipeline/resume/:id - Resume failed pipeline`);
console.log(`   GET  /api/pipeline/list       - List all pipelines`);
console.log(`   GET  /api/pipeline/progress/:id - SSE progress stream\n`);
