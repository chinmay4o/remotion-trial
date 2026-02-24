/**
 * VIDEO GENERATION SERVER (Bun Native)
 * =====================================
 * Bun HTTP server that handles video generation and editing requests using Claude API.
 *
 * Usage: bun run server
 */

import { runPipeline, scrapeWebsite, editVideoPipeline, synthesizePrompt, generateScript } from "./pipeline/index";
import { getPipelineManager, ProgressEvent } from "./pipelineManager";
import { polishExistingProject } from "./framePolisher";
import { serverLog, startTimer } from "./logger";
import * as fs from "fs";
import * as path from "path";

const PORT = process.env.PORT || 3001;

// Initialize Pipeline Manager
const pipelineManager = getPipelineManager();

// Active SSE connections for pipeline progress
const sseConnections: Map<string, Set<ReadableStreamDefaultController>> = new Map();

// Helper function to parse Root.tsx and extract active compositions
function getActiveCompositionsFromRoot(): Record<string, { name: string; filePath: string }> {
    const rootPath = path.join(process.cwd(), "src", "Root.tsx");
    const compositions: Record<string, { name: string; filePath: string }> = {};

    try {
        const rootContent = fs.readFileSync(rootPath, "utf-8");

        // Parse imports to build a map of component name -> file path
        // Handle both default imports and named imports with aliases
        const importMap: Record<string, string> = {};
        const importRegex = /import\s+(?:([A-Za-z_][A-Za-z0-9_]*)\s*,?\s*)?(?:\{([^}]*)\})?\s+from\s+["']\.\/([^"']+)["']/g;
        let importMatch;
        while ((importMatch = importRegex.exec(rootContent)) !== null) {
            const defaultImport = importMatch[1];
            const namedImports = importMatch[2];
            const importPath = importMatch[3];

            // Map default import
            if (defaultImport) {
                importMap[defaultImport] = importPath;
            }

            // Map named imports (handle aliases like "Foo as Bar")
            if (namedImports) {
                const imports = namedImports.split(',');
                for (const imp of imports) {
                    const trimmed = imp.trim();
                    if (!trimmed || trimmed.includes('DURATION')) continue;

                    // Check for alias: "OriginalName as AliasName"
                    const asMatch = trimmed.match(/([A-Za-z_][A-Za-z0-9_]*)\s+as\s+([A-Za-z_][A-Za-z0-9_]*)/);
                    if (asMatch) {
                        // Use the alias name as the key
                        importMap[asMatch[2]] = importPath;
                    } else {
                        // No alias, use the original name
                        const nameMatch = trimmed.match(/^([A-Za-z_][A-Za-z0-9_]*)/);
                        if (nameMatch) {
                            importMap[nameMatch[1]] = importPath;
                        }
                    }
                }
            }
        }

        // Find all active (non-commented) Composition elements
        // Remove block comments first
        const withoutBlockComments = rootContent.replace(/\{\/\*[\s\S]*?\*\/\}/g, '');
        // Remove single line comments
        const withoutComments = withoutBlockComments.replace(/\/\/.*$/gm, '');

        // Match Composition elements with their IDs
        const compositionRegex = /<Composition[^>]*\sid=["']([^"']+)["'][^>]*component=\{([^}]+)\}/g;
        let compMatch;
        while ((compMatch = compositionRegex.exec(withoutComments)) !== null) {
            const compositionId = compMatch[1];
            const componentName = compMatch[2].trim();

            // Find the file path for this component
            let filePath = importMap[componentName];
            if (filePath) {
                // Check if it's a directory or a file
                const fullPathWithIndex = path.join(process.cwd(), "src", filePath, "index.tsx");
                const fullPathDirect = path.join(process.cwd(), "src", filePath + ".tsx");

                if (fs.existsSync(fullPathWithIndex)) {
                    filePath = `src/${filePath}/index.tsx`;
                } else if (fs.existsSync(fullPathDirect)) {
                    filePath = `src/${filePath}.tsx`;
                } else {
                    // Try the import path directly
                    filePath = `src/${filePath}`;
                }
            } else {
                // Default to folder with index.tsx
                filePath = `src/${compositionId}/index.tsx`;
            }

            // Create display name from composition ID
            const displayName = compositionId
                .replace(/-\d{8}-\d{6}$/, '') // Remove timestamp suffixes
                .replace(/([a-z])([A-Z])/g, '$1 $2') // Add space before capitals
                .replace(/-/g, ' ') // Replace hyphens with spaces
                .replace(/\s+/g, ' ') // Normalize spaces
                .trim();

            compositions[compositionId] = {
                name: displayName,
                filePath: filePath,
            };
        }

        serverLog.info({ count: Object.keys(compositions).length }, "Loaded compositions from Root.tsx");
    } catch (error: any) {
        serverLog.error({ err: error }, "Failed to parse Root.tsx for compositions");
    }

    return compositions;
}

// Dynamically loaded compositions from Root.tsx (cached, refresh on each API call)
let COMPOSITIONS: Record<string, { name: string; filePath: string }> = {};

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
    idleTimeout: 255, // Max allowed in older Bun versions (like 1.3.5) - ~4.25 minutes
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

        // Serve static assets (images, css, js) from public folder
        if (pathname.match(/\.(png|jpg|jpeg|gif|svg|ico|css|js|woff|woff2|ttf)$/)) {
            const filePath = path.join(process.cwd(), "public", pathname);
            const file = Bun.file(filePath);
            if (await file.exists()) {
                const ext = pathname.split('.').pop();
                const mimeTypes: Record<string, string> = {
                    png: 'image/png',
                    jpg: 'image/jpeg',
                    jpeg: 'image/jpeg',
                    gif: 'image/gif',
                    svg: 'image/svg+xml',
                    ico: 'image/x-icon',
                    css: 'text/css',
                    js: 'application/javascript',
                    woff: 'font/woff',
                    woff2: 'font/woff2',
                    ttf: 'font/ttf',
                };
                return new Response(file, {
                    headers: {
                        "Content-Type": mimeTypes[ext || 'png'] || 'application/octet-stream',
                        ...corsHeaders
                    },
                });
            }
            return new Response("Not found", { status: 404 });
        }

        // Health check
        if (pathname === "/health") {
            return jsonResponse({ status: "ok", timestamp: new Date().toISOString() });
        }

        // List compositions - parse Root.tsx to get active compositions
        if (pathname === "/api/compositions" && req.method === "GET") {
            try {
                // Refresh compositions from Root.tsx on each request
                COMPOSITIONS = getActiveCompositionsFromRoot();

                const compositions = Object.entries(COMPOSITIONS)
                    .map(([id, comp]) => ({
                        id,
                        name: comp.name,
                        filePath: comp.filePath,
                    }))
                    .sort((a, b) => a.name.localeCompare(b.name));

                return jsonResponse({ compositions });
            } catch (error: any) {
                serverLog.error({ err: error }, "Error listing compositions");
                return jsonResponse({ compositions: [], error: "Failed to list projects" });
            }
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

                serverLog.info({ compositionId, prompt: prompt.substring(0, 50) }, "Starting FULL EDIT PIPELINE");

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
                serverLog.info({ duration: elapsed, compositionId }, "Edit pipeline completed");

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
                serverLog.error({ err: error }, "Error editing video");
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

                serverLog.info({
                    projectName: sanitizedName,
                    prompt: prompt.substring(0, 80),
                    url: url || "none"
                }, "Starting FULL CREATE PIPELINE");

                // Run the FULL pipeline
                const result = await runPipeline({
                    url: url || undefined,
                    brandName: sanitizedName,
                    prompt,
                });

                if (result.success && result.projectName) {
                    // Add to compositions using unique project name
                    COMPOSITIONS[result.projectName] = {
                        name: result.projectName,
                        filePath: `src/${result.projectName}/index.tsx`,
                    };
                }

                const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
                serverLog.info({
                    duration: elapsed,
                    projectName: result.projectName || sanitizedName,
                    success: result.success
                }, "Create pipeline completed");

                if (result.success) {
                    return jsonResponse({
                        success: true,
                        message: `Created ${result.projectName || sanitizedName} via full pipeline. Add to Root.tsx to preview.`,
                        filePath: result.finalVideoPath,
                        musicPath: result.musicPath,
                        projectName: result.projectName,  // Unique project name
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
                serverLog.error({ err: error }, "Error creating video");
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

                serverLog.info({ url: url || "none", brandName: brandName || "from scrape", prompt: prompt.substring(0, 50) }, "Starting full pipeline");

                const result = await runPipeline({
                    url,
                    brandName,
                    prompt,
                });

                if (result.success && result.projectName) {
                    // Add to compositions using unique project name
                    COMPOSITIONS[result.projectName] = {
                        name: result.projectName,
                        filePath: `src/${result.projectName}/index.tsx`,
                    };
                }

                const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
                serverLog.info({ duration: elapsed, projectName: result.projectName }, "Pipeline completed");

                return jsonResponse({
                    success: result.success,
                    message: result.success
                        ? `Created ${result.projectName || result.brandData?.name}. Add it to Root.tsx to see it in Remotion Studio.`
                        : result.error,
                    brandData: result.brandData,
                    script: result.script,
                    filePath: result.finalVideoPath,
                    musicPath: result.musicPath,
                    projectName: result.projectName,  // Unique project name for frontend
                    iterations: result.iterations,
                    error: result.error,
                });

            } catch (error: any) {
                serverLog.error({ err: error }, "Pipeline failed");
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

                serverLog.info({ url }, "Scraping website");
                const brandData = await scrapeWebsite(url);

                return jsonResponse({
                    success: true,
                    brandData,
                });

            } catch (error: any) {
                serverLog.error({ err: error }, "Scraping failed");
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

                serverLog.info({ brandName: brandData?.name || "unknown" }, "Synthesizing prompt");

                const refinedPrompt = await synthesizePrompt(brandData || { name: "Product", headline: "", tagline: "", features: [], colors: { primary: "" } }, prompt);

                return jsonResponse({
                    success: true,
                    refinedPrompt,
                });

            } catch (error: any) {
                serverLog.error({ err: error }, "Synthesis failed");
                return jsonResponse({ success: false, error: error.message || "Synthesis failed" }, 500);
            }
        }

        // Generate script only (without generating video code)
        // Returns the 11-frame script structure for preview/editing
        if (pathname === "/api/generate-script" && req.method === "POST") {
            const startTime = Date.now();

            try {
                const body = await req.json();
                const { url, brandName, prompt } = body;

                if (!prompt) {
                    return jsonResponse({ success: false, error: "Prompt is required" }, 400);
                }

                serverLog.info({ url: url || "none", brandName: brandName || "from scrape" }, "Generating script only");

                // Step 1: Get brand data (scrape if URL provided, or use minimal data)
                let brandData;
                if (url) {
                    brandData = await scrapeWebsite(url);
                } else {
                    brandData = {
                        name: brandName || "Product",
                        headline: "",
                        tagline: "",
                        features: [],
                        colors: { primary: "#9B5DE5" },
                        url: "",
                    };
                }

                // Step 2: Synthesize the prompt with brand context
                const refinedPrompt = await synthesizePrompt(brandData, prompt);

                // Step 3: Generate the script (exactly 11 frames)
                const script = await generateScript(brandData, refinedPrompt);

                const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
                serverLog.info({
                    duration: elapsed,
                    brandName: brandData.name,
                    frames: script.frames.length,
                    totalDuration: script.totalDuration
                }, "Script generated");

                return jsonResponse({
                    success: true,
                    script,
                    brandData,
                    refinedPrompt,
                    message: `Generated ${script.frames.length}-frame script for ${brandData.name}`,
                });

            } catch (error: any) {
                serverLog.error({ err: error }, "Script generation failed");
                return jsonResponse({ success: false, error: error.message || "Script generation failed" }, 500);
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

                serverLog.info({ compositionId, durationSeconds, description: description || "default" }, "Generating music with ElevenLabs");

                const { generateMusicForVideo } = await import("./elevenLabsMusic");

                // Create basic scene structure
                const scenes: Array<{ index: number; name: string; startFrame: number; durationInFrames: number }> = [];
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
                serverLog.info({ duration: elapsed, musicPath }, "Music generated");

                return jsonResponse({
                    success: true,
                    musicPath,
                    duration: durationSeconds,
                    message: `Music saved to ${musicPath}. Add <BackgroundMusic audioFile="${compositionId}.mp3" /> to your video.`,
                });

            } catch (error: any) {
                serverLog.error({ err: error }, "Music generation failed");
                return jsonResponse({
                    success: false,
                    error: error.message || "Music generation failed"
                }, 500);
            }
        }

        // ============================================
        // FRAME VALIDATION / POLISH ENDPOINT
        // Validates and fixes visual issues in existing projects
        // Uses Puppeteer screenshots + Gemini Vision + Claude
        // ============================================
        if (pathname === "/api/validate-frames" && req.method === "POST") {
            const startTime = Date.now();

            try {
                const body = await req.json();
                const { projectName } = body;

                if (!projectName) {
                    return jsonResponse({ success: false, error: "projectName is required" }, 400);
                }

                // Look up composition from COMPOSITIONS (parsed from Root.tsx)
                // Refresh compositions first
                COMPOSITIONS = getActiveCompositionsFromRoot();
                const composition = COMPOSITIONS[projectName];

                // Check if project exists - try folder first, then direct file
                let projectPath: string;
                if (composition) {
                    projectPath = path.join(process.cwd(), composition.filePath);
                } else {
                    // Fallback: try folder then direct file
                    const folderPath = path.join(process.cwd(), "src", projectName, "index.tsx");
                    const directPath = path.join(process.cwd(), "src", projectName + ".tsx");
                    if (fs.existsSync(folderPath)) {
                        projectPath = folderPath;
                    } else if (fs.existsSync(directPath)) {
                        projectPath = directPath;
                    } else {
                        return jsonResponse({
                            success: false,
                            error: `Project "${projectName}" not found. Checked: src/${projectName}/index.tsx and src/${projectName}.tsx`
                        }, 404);
                    }
                }

                if (!fs.existsSync(projectPath)) {
                    return jsonResponse({
                        success: false,
                        error: `Project "${projectName}" file not found at ${projectPath}`
                    }, 404);
                }

                serverLog.info({ projectName, projectPath }, "Starting frame validation");

                const result = await polishExistingProject(projectName, undefined, projectPath);

                const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
                serverLog.info({ duration: elapsed, projectName, scenesFixed: result.scenesFixed.length }, "Frame validation completed");

                return jsonResponse({
                    success: true,
                    message: `Validated and polished ${projectName}. ${result.scenesFixed.length} scenes fixed.`,
                    result: {
                        projectName: result.projectName,
                        framesAnalyzed: result.framesAnalyzed,
                        issuesFound: result.issuesFound,
                        issuesFixed: result.issuesFixed,
                        scenesFixed: result.scenesFixed,
                        beforeScore: result.beforeScore,
                        afterScore: result.afterScore,
                    },
                    duration: `${elapsed}s`,
                });

            } catch (error: any) {
                serverLog.error({ err: error }, "Frame validation failed");
                return jsonResponse({
                    success: false,
                    error: error.message || "Frame validation failed"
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

                serverLog.info({ pipelineId }, "Started managed pipeline");

                return jsonResponse({
                    success: true,
                    pipelineId,
                    message: "Pipeline started. Use /api/pipeline/progress/:id for real-time updates.",
                });

            } catch (error: any) {
                serverLog.error({ err: error }, "Failed to start pipeline");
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
                    let heartbeatInterval: ReturnType<typeof setInterval> | null = null;
                    let isStreamClosed = false;

                    // Send initial status
                    const initialEvent = `data: ${JSON.stringify({
                        type: "connected",
                        pipelineId,
                        status: status.status,
                        currentStep: status.steps[status.currentStepIndex]?.name,
                        progress: `${status.currentStepIndex}/${status.steps.length}`,
                    })}\n\n`;
                    controller.enqueue(new TextEncoder().encode(initialEvent));

                    // Start heartbeat to keep connection alive
                    heartbeatInterval = setInterval(() => {
                        if (isStreamClosed) return;
                        try {
                            const heartbeat = `: heartbeat\n\n`;
                            controller.enqueue(new TextEncoder().encode(heartbeat));
                        } catch (e) {
                            if (heartbeatInterval) clearInterval(heartbeatInterval);
                        }
                    }, 15000);

                    // Subscribe to pipeline events
                    const unsubscribe = pipelineManager.subscribe(pipelineId, (event: ProgressEvent) => {
                        if (isStreamClosed) return;
                        try {
                            const sseData = `data: ${JSON.stringify(event)}\n\n`;
                            controller.enqueue(new TextEncoder().encode(sseData));

                            if (event.type === "pipeline_complete" || event.type === "pipeline_error") {
                                isStreamClosed = true;
                                if (heartbeatInterval) clearInterval(heartbeatInterval);
                                setTimeout(() => {
                                    try { controller.close(); } catch (e) {}
                                }, 1000);
                            }
                        } catch (e) {
                            isStreamClosed = true;
                            if (heartbeatInterval) clearInterval(heartbeatInterval);
                        }
                    });

                    // Store connection for cleanup
                    if (!sseConnections.has(pipelineId)) {
                        sseConnections.set(pipelineId, new Set());
                    }
                    sseConnections.get(pipelineId)!.add(controller);

                    return () => {
                        isStreamClosed = true;
                        if (heartbeatInterval) clearInterval(heartbeatInterval);
                        unsubscribe();
                        sseConnections.get(pipelineId)?.delete(controller);
                    };
                },
                cancel() {
                    serverLog.debug({ pipelineId }, "SSE client disconnected");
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

serverLog.info({ port: server.port, url: `http://localhost:${server.port}` }, "Video Generation Server started");

// Also print human-readable startup info
console.log(`
Video Generation Server running on http://localhost:${server.port}

Endpoints:
  GET  /                        - Video Generator UI
  GET  /api/compositions        - List available compositions
  POST /api/generate-script     - Generate 11-frame script only (preview)
  POST /api/generate-music      - Generate music with Lyria
  POST /api/edit-video          - Edit existing video
  POST /api/create-video        - Create new video (simple)
  POST /api/pipeline            - Full pipeline (sync, blocking)
  POST /api/scrape              - Scrape website only
  POST /api/synthesize-prompt   - Synthesize detailed prompt
  POST /api/validate-frames     - Validate & polish existing project frames
  GET  /health                  - Health check
  ---
  POST /api/pipeline/start      - Start managed pipeline (async, with progress)
  GET  /api/pipeline/status/:id - Get pipeline status
  POST /api/pipeline/resume/:id - Resume paused pipeline
  GET  /api/pipeline/list       - List all pipelines
  GET  /api/pipeline/progress/:id - SSE progress stream
`);
