/**
 * VIDEO GENERATION SERVER V2 (Bun Native)
 * ========================================
 * Simplified server for the new V2 flow where Claude Code generates video code directly.
 * This server handles:
 * - Website scraping for brand data
 * - Prompt refinement with AI
 * - 11-scene script generation
 * - Serving the wizard UI
 *
 * Usage: bun run server
 */

import { scrapeWebsite, synthesizePrompt, generateScript } from "./pipeline/index";
import { serverLog } from "./logger";
import * as fs from "fs";
import * as path from "path";
import Anthropic from "@anthropic-ai/sdk";

// Initialize Anthropic client
const anthropic = new Anthropic({
    apiKey: process.env.ANTHROPIC_API_KEY,
});

// Reference images folder path
const REFERENCE_IMAGES_FOLDER = "reference-images-master-prompt";

const PORT = process.env.PORT || 3001;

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

        // Serve React UI app
        if (pathname === "/" || pathname === "/index.html") {
            const uiPath = path.join(process.cwd(), "public", "ui.html");
            const file = Bun.file(uiPath);
            if (await file.exists()) {
                return new Response(file, {
                    headers: { "Content-Type": "text/html" },
                });
            }
            return new Response("Not found", { status: 404 });
        }

        // Serve React UI bundle and assets from /ui/
        if (pathname.startsWith("/ui/")) {
            const filePath = path.join(process.cwd(), "public", pathname);
            const file = Bun.file(filePath);
            if (await file.exists()) {
                const ext = pathname.split('.').pop();
                const mimeTypes: Record<string, string> = {
                    js: 'application/javascript',
                    css: 'text/css',
                    map: 'application/json',
                };
                return new Response(file, {
                    headers: {
                        "Content-Type": mimeTypes[ext || 'js'] || 'application/octet-stream',
                        ...corsHeaders
                    },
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

        // Create project folder with assets and prompt.txt
        // This is Step 7-8 of the V2 flow
        if (pathname === "/api/create-project" && req.method === "POST") {
            try {
                const body = await req.json();
                const { projectName, brandData, script, refinedPrompt } = body;

                if (!projectName || !script) {
                    return jsonResponse({ success: false, error: "projectName and script are required" }, 400);
                }

                serverLog.info({ projectName }, "Creating project folder");

                // Create project folder
                const projectFolder = path.join(process.cwd(), "src", projectName);
                if (!fs.existsSync(projectFolder)) {
                    fs.mkdirSync(projectFolder, { recursive: true });
                }

                // Create public/{projectName}/ folder for Remotion staticFile() access
                const publicProjectDir = path.join(process.cwd(), "public", projectName);
                if (!fs.existsSync(publicProjectDir)) {
                    fs.mkdirSync(publicProjectDir, { recursive: true });
                }

                // 1. Copy hero.png to public/{projectName}/hero.png
                // Scraper saves to public/screenshots/{domain}-hero.png
                if (brandData?.screenshots?.hero) {
                    const heroSource = brandData.screenshots.hero;
                    if (heroSource.startsWith('/') || heroSource.startsWith('./')) {
                        const heroSourcePath = path.join(process.cwd(), "public", heroSource.replace(/^\//, ''));
                        const heroDestPath = path.join(publicProjectDir, "hero.png");
                        if (fs.existsSync(heroSourcePath)) {
                            fs.copyFileSync(heroSourcePath, heroDestPath);
                            serverLog.info({ heroSourcePath, heroDestPath }, "Copied hero.png to public project folder");
                        } else {
                            serverLog.warn({ heroSourcePath }, "hero.png not found - scraper may have failed");
                        }
                    }
                }

                // 2. Copy logo.png to public/{projectName}/logo.png
                // Scraper saves to public/screenshots/{domain}-logo.{ext}
                if (brandData?.logo) {
                    const logoSource = brandData.logo;
                    if (logoSource.startsWith('/') || logoSource.startsWith('./')) {
                        const logoSourcePath = path.join(process.cwd(), "public", logoSource.replace(/^\//, ''));
                        const logoDestPath = path.join(publicProjectDir, "logo.png");
                        if (fs.existsSync(logoSourcePath)) {
                            fs.copyFileSync(logoSourcePath, logoDestPath);
                            serverLog.info({ logoSourcePath, logoDestPath }, "Copied logo.png to public project folder");
                        } else {
                            serverLog.warn({ logoSourcePath }, "logo.png not found - scraper may have failed");
                        }
                    }
                } else {
                    serverLog.warn("No logo found in brandData");
                }

                // 3. Save script.json
                const scriptPath = path.join(projectFolder, "script.json");
                fs.writeFileSync(scriptPath, JSON.stringify(script, null, 2));
                serverLog.info({ scriptPath }, "Saved script.json");

                // 4. Build and save prompt.txt
                const promptPath = path.join(projectFolder, "prompt.txt");
                const promptContent = buildPromptTxt(brandData, script, refinedPrompt, projectName);
                fs.writeFileSync(promptPath, promptContent);
                serverLog.info({ promptPath }, "Saved prompt.txt");

                // 5. Create initial state.json with scrape, prompt, script completed
                const now = new Date().toISOString();
                const initialState: ProjectState = {
                    projectName,
                    createdAt: now,
                    updatedAt: now,
                    currentStep: "video",
                    steps: {
                        scrape: { completed: true, completedAt: now },
                        prompt: { completed: true, completedAt: now },
                        script: { completed: true, completedAt: now },
                        video: { completed: false },
                        register: { completed: false },
                        validate: { completed: false }
                    },
                    brandData,
                    refinedPrompt,
                    script
                };
                saveProjectState(projectName, initialState);

                return jsonResponse({
                    success: true,
                    projectFolder: `src/${projectName}`,
                    files: [
                        "script.json",
                        "prompt.txt",
                        "state.json",
                        brandData?.screenshots?.hero ? "hero.png" : null,
                        brandData?.logo ? "logo.png" : null
                    ].filter(Boolean),
                    message: `Project folder created at src/${projectName}`,
                });

            } catch (error: any) {
                serverLog.error({ err: error }, "Failed to create project");
                return jsonResponse({ success: false, error: error.message || "Failed to create project" }, 500);
            }
        }

        // Generate video using Claude SDK with reference images
        // Step 9-10: Claude generates video code with reference images attached
        if (pathname === "/api/generate-video" && req.method === "POST") {
            const startTime = Date.now();

            try {
                const body = await req.json();
                const { projectName } = body;

                if (!projectName) {
                    return jsonResponse({ success: false, error: "projectName is required" }, 400);
                }

                const projectFolder = path.join(process.cwd(), "src", projectName);
                const promptPath = path.join(projectFolder, "prompt.txt");

                if (!fs.existsSync(promptPath)) {
                    return jsonResponse({ success: false, error: "prompt.txt not found. Create project first." }, 400);
                }

                serverLog.info({ projectName }, "Generating video with Claude SDK + reference images");

                // 1. Read reference images from folder
                const referenceImages = readReferenceImages();
                serverLog.info({ imageCount: referenceImages.length }, "Loaded reference images");

                // 2. Read prompt.txt (the complete master prompt with AI refined prompt + script)
                const promptText = fs.readFileSync(promptPath, "utf-8");

                // 3. Build multimodal content array (images BEFORE text as per best practices)
                const contentArray: Anthropic.MessageCreateParams["messages"][0]["content"] = [];

                // Add reference images first with labels
                referenceImages.forEach((img, index) => {
                    contentArray.push({
                        type: "text",
                        text: `Reference Frame ${index + 1} (${img.filename}):`
                    });
                    contentArray.push({
                        type: "image",
                        source: {
                            type: "base64",
                            media_type: img.mediaType as "image/png" | "image/jpeg" | "image/gif" | "image/webp",
                            data: img.base64
                        }
                    });
                });

                // Add instruction text after images
                contentArray.push({
                    type: "text",
                    text: `The images above are REFERENCE FRAMES showing the ideal design style for video frames.
Study them carefully for:
- Layout patterns (centered flexbox)
- Typography (DM Sans, Title Case headlines)
- SVG animations style (thin strokes, subtle glows)
- Color usage and spacing

Now generate a Remotion video component based on the following master prompt:

---

${promptText}

---

OUTPUT REQUIREMENTS:
1. Generate ONLY the TypeScript/React code for the Remotion component
2. Export the main component as default AND export a DURATION constant
3. Code must be complete and self-contained (all 11 scenes in one file)
4. Match the visual style from the reference frames exactly
5. Use the exact same layout pattern (centered flexbox), typography, and animation timing

Return ONLY the code, no explanations or markdown.`
                });

                // 4. Call Claude SDK with streaming (required for long operations)
                serverLog.info("Starting Claude SDK stream...");

                let responseText = "";
                const stream = await anthropic.messages.stream({
                    model: "claude-sonnet-4-20250514",
                    max_tokens: 32000,
                    messages: [{
                        role: "user",
                        content: contentArray
                    }]
                });

                // Collect streamed response
                for await (const event of stream) {
                    if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
                        responseText += event.delta.text;
                    }
                }

                serverLog.info({ responseLength: responseText.length }, "Claude SDK stream complete");

                // 5. Extract code from response
                const code = extractCodeFromResponse(responseText);

                if (!code) {
                    throw new Error("Failed to extract valid code from Claude response");
                }

                // 6. Save generated code to project folder
                const indexPath = path.join(projectFolder, "index.tsx");
                fs.writeFileSync(indexPath, code);
                serverLog.info({ indexPath }, "Saved generated video code");

                // 7. Update project state - mark video step completed
                updateProjectStep(projectName, "video");

                const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
                serverLog.info({ duration: elapsed, projectName }, "Video code generated");

                return jsonResponse({
                    success: true,
                    projectFolder: `src/${projectName}`,
                    filePath: `src/${projectName}/index.tsx`,
                    message: `Video code generated at src/${projectName}/index.tsx`,
                    duration: `${elapsed}s`,
                    referenceImagesUsed: referenceImages.length
                });

            } catch (error: any) {
                serverLog.error({ err: error }, "Video generation failed");
                return jsonResponse({ success: false, error: error.message || "Video generation failed" }, 500);
            }
        }

        // Validate video using Claude SDK with checklist
        // NON-DESTRUCTIVE: Only reports issues, does NOT auto-fix
        // User must explicitly call /api/apply-fix to apply any changes
        if (pathname === "/api/validate-video" && req.method === "POST") {
            const startTime = Date.now();

            try {
                const body = await req.json();
                const { projectName } = body;

                if (!projectName) {
                    return jsonResponse({ success: false, error: "projectName is required" }, 400);
                }

                const projectFolder = path.join(process.cwd(), "src", projectName);
                const indexPath = path.join(projectFolder, "index.tsx");

                if (!fs.existsSync(indexPath)) {
                    return jsonResponse({ success: false, error: "index.tsx not found. Generate video first." }, 400);
                }

                serverLog.info({ projectName }, "Validating video (report-only mode)");

                // Read the generated code
                const generatedCode = fs.readFileSync(indexPath, "utf-8");

                // Fixed 13-item checklist
                const checklist = `CHECKLIST TO VERIFY (13 ITEMS):
1. [ ] FLEXBOX layout (not absolute positioning) - scenes use display:flex, not position:absolute for main layout
2. [ ] Equal top/bottom margins - content is vertically centered with justifyContent:'center'
3. [ ] Small gap (~50px) between text and SVG - marginTop on SVG container is around 50-60px
4. [ ] Continuous frame flow (no slides) - scenes have fade transitions, not hard cuts
5. [ ] SVG animations relate to content - SVGs visualize the headline concept, not generic shapes
6. [ ] Text animations 20-30 frames - opacity/transform transitions happen over 20-30 frames
7. [ ] DM Sans font - loadFont from @remotion/google-fonts/DMSans is imported and used
8. [ ] Title Case headlines + subtitles - headlines use Title Case Like This, not ALL CAPS or lowercase
9. [ ] 50s duration / 11 scenes / 1500 frames - total duration is 1500 frames, 11 Sequence components
10. [ ] Brand colors match - uses brand primary/secondary colors from BRAND constant
11. [ ] No emoji in SVGs - SVG code uses path/circle/rect elements, NOT emoji characters
12. [ ] Ascending interpolate() ranges - all interpolate() calls have ascending input like [0,30] not [30,0]
13. [ ] No "frame - startFrame" - inside Sequence, uses frame directly, NOT frame - startFrame`;

                serverLog.info("Starting Claude SDK validation (report-only)...");

                let responseText = "";
                const stream = await anthropic.messages.stream({
                    model: "claude-sonnet-4-20250514",
                    max_tokens: 8000,  // Reduced - we only need the checklist, not full code
                    messages: [{
                        role: "user",
                        content: `You are a code validator for Remotion video components.

TASK: Analyze the code against the checklist. For EACH of the 13 items:
1. Check if the code satisfies it
2. Mark it as [PASS] or [FAIL]
3. If FAIL, explain the specific issue briefly

${checklist}

CODE TO VALIDATE:
\`\`\`typescript
${generatedCode}
\`\`\`

RESPONSE FORMAT - Output ONLY the checklist results:
---CHECKLIST_START---
[PASS] or [FAIL] Item 1: FLEXBOX layout - explanation
[PASS] or [FAIL] Item 2: Equal margins - explanation
[PASS] or [FAIL] Item 3: SVG gap - explanation
[PASS] or [FAIL] Item 4: Frame flow - explanation
[PASS] or [FAIL] Item 5: SVG relevance - explanation
[PASS] or [FAIL] Item 6: Text animations - explanation
[PASS] or [FAIL] Item 7: DM Sans font - explanation
[PASS] or [FAIL] Item 8: Title Case - explanation
[PASS] or [FAIL] Item 9: Duration/scenes - explanation
[PASS] or [FAIL] Item 10: Brand colors - explanation
[PASS] or [FAIL] Item 11: No emoji SVGs - explanation
[PASS] or [FAIL] Item 12: Ascending ranges - explanation
[PASS] or [FAIL] Item 13: No frame-startFrame - explanation
---CHECKLIST_END---

IMPORTANT:
- Do NOT output any fixed code
- Do NOT rewrite the component
- ONLY report what passes and what fails
- Be lenient on subjective items (4, 5, 6) - if it's close enough, mark PASS`
                    }]
                });

                // Collect streamed response
                for await (const event of stream) {
                    if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
                        responseText += event.delta.text;
                    }
                }

                serverLog.info({ responseLength: responseText.length }, "Claude SDK validation complete");

                // Parse the response - ONLY checklist results
                const checklistMatch = responseText.match(/---CHECKLIST_START---([\s\S]*?)---CHECKLIST_END---/);
                const checklistResults = checklistMatch ? checklistMatch[1].trim() : responseText;
                const passCount = (checklistResults.match(/\[PASS\]/gi) || []).length;
                const failCount = (checklistResults.match(/\[FAIL\]/gi) || []).length;
                const allPassed = failCount === 0;

                const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
                serverLog.info({ duration: elapsed, passCount, failCount }, "Validation report complete");

                // Update project state - mark validate step completed
                updateProjectStep(projectName, "validate");

                return jsonResponse({
                    success: true,
                    projectName,
                    checklistResults,
                    passCount,
                    failCount,
                    allPassed,
                    codeWasFixed: false,  // Never auto-fix
                    duration: `${elapsed}s`,
                    message: allPassed
                        ? "All 13 checks passed! Your video is ready."
                        : `${passCount}/13 passed, ${failCount} issues found. Use "Fix with Claude" to address specific issues.`
                });

            } catch (error: any) {
                serverLog.error({ err: error }, "Video validation failed");
                return jsonResponse({ success: false, error: error.message || "Video validation failed" }, 500);
            }
        }

        // Fix video based on user feedback
        // SAFE: Always creates backup before making changes
        // TARGETED: Asks Claude to make minimal changes, preserve existing code
        if (pathname === "/api/fix-video" && req.method === "POST") {
            const startTime = Date.now();

            try {
                const body = await req.json();
                const { projectName, feedback } = body;

                if (!projectName) {
                    return jsonResponse({ success: false, error: "projectName is required" }, 400);
                }

                if (!feedback || feedback.trim().length === 0) {
                    return jsonResponse({ success: false, error: "Please describe the issue or change you want" }, 400);
                }

                const projectFolder = path.join(process.cwd(), "src", projectName);
                const indexPath = path.join(projectFolder, "index.tsx");

                if (!fs.existsSync(indexPath)) {
                    return jsonResponse({ success: false, error: "Video code not found. Generate video first." }, 400);
                }

                serverLog.info({ projectName, feedbackLength: feedback.length }, "Fixing video with Claude SDK (with backup)");

                // Read the current video code
                const currentCode = fs.readFileSync(indexPath, "utf-8");

                // ALWAYS create backup FIRST before any changes
                const timestamp = Date.now();
                const backupPath = path.join(projectFolder, `index.backup-${timestamp}.tsx`);
                fs.writeFileSync(backupPath, currentCode);
                serverLog.info({ backupPath }, "Created backup before fix");

                // Read the script.json for context
                const scriptPath = path.join(projectFolder, "script.json");
                let scriptContext = "";
                if (fs.existsSync(scriptPath)) {
                    const script = JSON.parse(fs.readFileSync(scriptPath, "utf-8"));
                    scriptContext = `\n\nOriginal Script (for reference):\n${JSON.stringify(script, null, 2)}`;
                }

                // Build the fix prompt - EMPHASIZE minimal changes
                const fixPrompt = `You are making a TARGETED FIX to a Remotion video component.

## User's Feedback:
${feedback}

## Current Video Code:
\`\`\`typescript
${currentCode}
\`\`\`
${scriptContext}

## CRITICAL INSTRUCTIONS:

### PRESERVE EXISTING CODE:
- Keep ALL existing SVG components exactly as they are
- Keep ALL existing scene components exactly as they are
- Keep the PremiumBackground component unchanged
- Keep all animation timings that are working
- Keep all styles and colors that are working
- ONLY change what the user specifically asked to fix

### DO NOT:
- Rewrite the entire component
- Remove or simplify SVG animations
- Change scene structure unless specifically asked
- Modify working animations
- Change brand colors unless asked
- Remove any features that are working

### TECHNICAL RULES:
1. Inside <Sequence>, useCurrentFrame() returns local frame (0 to duration) - NEVER do "frame - startFrame"
2. interpolate() input range MUST be ascending: [0, 30] not [30, 0]
3. Use FLEXBOX layout with justifyContent: 'center'
4. NO emoji in SVGs - use path/circle/rect elements
5. Keep DM Sans font import

### YOUR TASK:
1. Identify the SPECIFIC issue from user feedback
2. Make the MINIMAL change needed to fix it
3. Keep everything else exactly the same
4. Return the complete code with only the targeted fix applied

Return the complete fixed component code wrapped in \`\`\`typescript ... \`\`\``;

                // Call Claude SDK
                const stream = await anthropic.messages.stream({
                    model: "claude-sonnet-4-20250514",
                    max_tokens: 32000,
                    messages: [{
                        role: "user",
                        content: fixPrompt
                    }]
                });

                // Collect streamed response
                let responseText = "";
                for await (const event of stream) {
                    if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
                        responseText += event.delta.text;
                    }
                }

                // Extract code from response
                const fixedCode = extractCodeFromResponse(responseText);
                if (!fixedCode) {
                    throw new Error("Claude did not return valid code. Your original code is preserved.");
                }

                // Save fixed code
                fs.writeFileSync(indexPath, fixedCode);
                serverLog.info({ indexPath }, "Saved fixed video code");

                const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
                serverLog.info({ duration: elapsed, projectName }, "Video fix complete");

                return jsonResponse({
                    success: true,
                    projectName,
                    message: `Video fixed. Backup saved at ${backupPath}. Refresh Remotion Studio to see changes.`,
                    duration: `${elapsed}s`,
                    backupPath: `src/${projectName}/index.backup-${timestamp}.tsx`,
                    canRevert: true
                });

            } catch (error: any) {
                serverLog.error({ err: error }, "Video fix failed");
                return jsonResponse({ success: false, error: error.message || "Video fix failed" }, 500);
            }
        }

        // Revert to backup - restore previous version
        if (pathname === "/api/revert-video" && req.method === "POST") {
            try {
                const body = await req.json();
                const { projectName, backupFile } = body;

                if (!projectName) {
                    return jsonResponse({ success: false, error: "projectName is required" }, 400);
                }

                const projectFolder = path.join(process.cwd(), "src", projectName);
                const indexPath = path.join(projectFolder, "index.tsx");

                // Find the most recent backup if not specified
                let backupPath: string;
                if (backupFile) {
                    backupPath = path.join(projectFolder, backupFile);
                } else {
                    // Find most recent backup
                    const files = fs.readdirSync(projectFolder);
                    const backups = files
                        .filter(f => f.startsWith("index.backup-") && f.endsWith(".tsx"))
                        .sort()
                        .reverse();

                    if (backups.length === 0) {
                        return jsonResponse({ success: false, error: "No backup files found" }, 400);
                    }
                    backupPath = path.join(projectFolder, backups[0]);
                }

                if (!fs.existsSync(backupPath)) {
                    return jsonResponse({ success: false, error: "Backup file not found" }, 400);
                }

                // Read backup and restore
                const backupCode = fs.readFileSync(backupPath, "utf-8");
                fs.writeFileSync(indexPath, backupCode);

                serverLog.info({ projectName, backupPath }, "Reverted to backup");

                return jsonResponse({
                    success: true,
                    projectName,
                    message: `Reverted to backup. Refresh Remotion Studio to see changes.`,
                    restoredFrom: backupPath
                });

            } catch (error: any) {
                serverLog.error({ err: error }, "Revert failed");
                return jsonResponse({ success: false, error: error.message || "Revert failed" }, 500);
            }
        }

        // List backups for a project
        if (pathname === "/api/list-backups" && req.method === "POST") {
            try {
                const body = await req.json();
                const { projectName } = body;

                if (!projectName) {
                    return jsonResponse({ success: false, error: "projectName is required" }, 400);
                }

                const projectFolder = path.join(process.cwd(), "src", projectName);

                if (!fs.existsSync(projectFolder)) {
                    return jsonResponse({ success: false, error: "Project not found" }, 400);
                }

                const files = fs.readdirSync(projectFolder);
                const backups = files
                    .filter(f => f.startsWith("index.backup-") && f.endsWith(".tsx"))
                    .map(f => {
                        const timestamp = f.match(/backup-(\d+)/)?.[1];
                        return {
                            filename: f,
                            timestamp: timestamp ? new Date(parseInt(timestamp)).toISOString() : "unknown"
                        };
                    })
                    .sort((a, b) => b.filename.localeCompare(a.filename));

                return jsonResponse({
                    success: true,
                    projectName,
                    backups,
                    count: backups.length
                });

            } catch (error: any) {
                serverLog.error({ err: error }, "List backups failed");
                return jsonResponse({ success: false, error: error.message || "List backups failed" }, 500);
            }
        }

        // Register video in Root.tsx
        // Adds the composition to Root.tsx so it appears in Remotion Studio
        if (pathname === "/api/register-video" && req.method === "POST") {
            try {
                const body = await req.json();
                const { projectName } = body;

                if (!projectName) {
                    return jsonResponse({ success: false, error: "projectName is required" }, 400);
                }

                const projectFolder = path.join(process.cwd(), "src", projectName);
                const indexPath = path.join(projectFolder, "index.tsx");

                if (!fs.existsSync(indexPath)) {
                    return jsonResponse({ success: false, error: "index.tsx not found." }, 400);
                }

                serverLog.info({ projectName }, "Registering video in Root.tsx");

                // Read Root.tsx
                const rootPath = path.join(process.cwd(), "src", "Root.tsx");
                let rootContent = fs.readFileSync(rootPath, "utf-8");

                // Check if already registered
                if (rootContent.includes(`id="${projectName}"`)) {
                    return jsonResponse({
                        success: true,
                        message: `${projectName} is already registered in Root.tsx`,
                        alreadyRegistered: true
                    });
                }

                // Read the generated code to find the DURATION constant
                const generatedCode = fs.readFileSync(indexPath, "utf-8");
                const durationMatch = generatedCode.match(/export\s+const\s+(\w*DURATION\w*)\s*=\s*(\d+)/);
                const durationConstant = durationMatch ? durationMatch[1] : "DURATION";
                const durationValue = durationMatch ? durationMatch[2] : "1500";

                // Add import statement after the last import
                const importStatement = `import ${projectName}, { ${durationConstant} as ${projectName}_DURATION } from "./${projectName}";`;

                // Find the last import line
                const importLines = rootContent.match(/^import .+ from .+;$/gm) || [];
                const lastImport = importLines[importLines.length - 1];

                if (lastImport) {
                    rootContent = rootContent.replace(
                        lastImport,
                        `${lastImport}\n${importStatement}`
                    );
                }

                // Add Composition before the closing </> or last Composition
                const compositionCode = `
      <Composition
        id="${projectName}"
        component={${projectName}}
        durationInFrames={${projectName}_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />`;

                // Find the closing fragment tag and insert before it
                rootContent = rootContent.replace(
                    /(\s*<\/>)/,
                    `${compositionCode}\n    $1`
                );

                // Save Root.tsx
                fs.writeFileSync(rootPath, rootContent);
                serverLog.info({ projectName }, "Registered in Root.tsx");

                // Update project state - mark register step completed
                updateProjectStep(projectName, "register");

                return jsonResponse({
                    success: true,
                    message: `${projectName} added to Root.tsx. Refresh Remotion Studio to see it.`,
                    projectName
                });

            } catch (error: any) {
                serverLog.error({ err: error }, "Video registration failed");
                return jsonResponse({ success: false, error: error.message || "Video registration failed" }, 500);
            }
        }

        // Get project state - load state.json for a project
        // GET /api/project/:projectName
        const projectMatch = pathname.match(/^\/api\/project\/([a-zA-Z0-9]+)$/);
        if (projectMatch && req.method === "GET") {
            const projectName = projectMatch[1];
            serverLog.info({ projectName }, "Loading project state");

            try {
                const state = loadProjectState(projectName);

                if (!state) {
                    return jsonResponse({
                        success: false,
                        error: "Project not found",
                        exists: false
                    }, 404);
                }

                // Also check what files exist to verify state
                const projectFolder = path.join(process.cwd(), "src", projectName);
                const publicFolder = path.join(process.cwd(), "public", projectName);

                const files = {
                    scriptJson: fs.existsSync(path.join(projectFolder, "script.json")),
                    promptTxt: fs.existsSync(path.join(projectFolder, "prompt.txt")),
                    indexTsx: fs.existsSync(path.join(projectFolder, "index.tsx")),
                    heroPng: fs.existsSync(path.join(publicFolder, "hero.png")),
                    logoPng: fs.existsSync(path.join(publicFolder, "logo.png"))
                };

                // Check if registered in Root.tsx
                const rootPath = path.join(process.cwd(), "src", "Root.tsx");
                const rootContent = fs.readFileSync(rootPath, "utf-8");
                const isRegistered = rootContent.includes(`id="${projectName}"`);

                // Load script.json if exists
                let script = state.script;
                if (!script && files.scriptJson) {
                    try {
                        script = JSON.parse(fs.readFileSync(path.join(projectFolder, "script.json"), "utf-8"));
                    } catch (e) {
                        // Ignore
                    }
                }

                return jsonResponse({
                    success: true,
                    exists: true,
                    state: {
                        ...state,
                        script
                    },
                    files,
                    isRegistered
                });
            } catch (error: any) {
                serverLog.error({ projectName, error }, "Failed to load project state");
                return jsonResponse({
                    success: false,
                    error: error.message || "Failed to load project"
                }, 500);
            }
        }

        // SPA fallback: serve ui.html for project name routes (e.g., /Superlinksx7k2m?step=register)
        // Only if pathname is alphanumeric (project name) and not an API route
        if (!pathname.startsWith("/api/") && /^\/[a-zA-Z0-9]+$/.test(pathname)) {
            const uiPath = path.join(process.cwd(), "public", "ui.html");
            const file = Bun.file(uiPath);
            if (await file.exists()) {
                return new Response(file, {
                    headers: { "Content-Type": "text/html", ...corsHeaders },
                });
            }
        }

        // Not found
        return new Response("Not found", { status: 404, headers: corsHeaders });
    },
});

// Read reference images from the master prompt folder
function readReferenceImages(): Array<{ filename: string; base64: string; mediaType: string }> {
    const folderPath = path.join(process.cwd(), REFERENCE_IMAGES_FOLDER);
    const images: Array<{ filename: string; base64: string; mediaType: string }> = [];

    if (!fs.existsSync(folderPath)) {
        serverLog.warn({ folderPath }, "Reference images folder not found");
        return images;
    }

    const files = fs.readdirSync(folderPath);
    const imageExtensions = [".png", ".jpg", ".jpeg", ".gif", ".webp"];

    for (const file of files) {
        const ext = path.extname(file).toLowerCase();
        if (imageExtensions.includes(ext)) {
            const filePath = path.join(folderPath, file);
            const fileBuffer = fs.readFileSync(filePath);
            const base64 = fileBuffer.toString("base64");

            const mediaTypeMap: Record<string, string> = {
                ".png": "image/png",
                ".jpg": "image/jpeg",
                ".jpeg": "image/jpeg",
                ".gif": "image/gif",
                ".webp": "image/webp"
            };

            images.push({
                filename: file,
                base64: base64,
                mediaType: mediaTypeMap[ext] || "image/png"
            });
        }
    }

    // Sort by filename to ensure consistent ordering
    images.sort((a, b) => a.filename.localeCompare(b.filename));

    return images;
}

// Extract code from Claude response - robust extraction with multiple fallbacks
function extractCodeFromResponse(response: string): string | null {
    // Pattern 1: Standard markdown code block with language
    const patterns = [
        /```(?:tsx?|typescript|javascript|jsx)\s*\n([\s\S]*?)```/,  // ```tsx\n...```
        /```(?:tsx?|typescript|javascript|jsx)\r?\n([\s\S]*?)```/,  // Windows line endings
        /```(?:tsx?|typescript|javascript|jsx)([\s\S]*?)```/,       // No newline after lang
        /```\s*\n([\s\S]*?)```/,                                     // No language specified
        /```([\s\S]*?)```/,                                          // Minimal code block
    ];

    for (const pattern of patterns) {
        const match = response.match(pattern);
        if (match && match[1]) {
            const code = match[1].trim();
            // Verify it looks like React/Remotion code
            if (code.includes("import") && (code.includes("React") || code.includes("remotion") || code.includes("export"))) {
                serverLog.info({ extractMethod: "codeBlock", codeLength: code.length }, "Extracted code from code block");
                return code;
            }
        }
    }

    // Pattern 2: Look for code that starts with import statements
    // Find the first "import" and extract from there
    const importIndex = response.indexOf("import ");
    if (importIndex !== -1) {
        let code = response.substring(importIndex);

        // If there's a closing ``` after the code, trim it
        const closingFenceIndex = code.lastIndexOf("```");
        if (closingFenceIndex !== -1) {
            code = code.substring(0, closingFenceIndex);
        }

        // Verify it has exports (valid React component)
        if (code.includes("export")) {
            serverLog.info({ extractMethod: "importScan", codeLength: code.trim().length }, "Extracted code from import scan");
            return code.trim();
        }
    }

    // Pattern 3: Check if entire response is code (no markdown)
    const trimmed = response.trim();
    if (trimmed.startsWith("import") && trimmed.includes("export")) {
        serverLog.info({ extractMethod: "rawCode", codeLength: trimmed.length }, "Response is raw code");
        return trimmed;
    }

    // Log failure details for debugging
    serverLog.error({
        responseLength: response.length,
        startsWithImport: response.trim().startsWith("import"),
        hasExport: response.includes("export"),
        hasCodeBlock: response.includes("```"),
        first200Chars: response.substring(0, 200)
    }, "Failed to extract code - no valid pattern matched");

    return null;
}

// Build prompt.txt from VideoGenPrompt4.txt template (SaaS-optimized)
// Inserts: AI refined prompt after "Website for reference: [URL]"
// Inserts: Script JSON after "### 5. TYPOGRAPHY" section
// Inserts: Asset paths for staticFile() usage
function buildPromptTxt(brandData: any, script: any, refinedPrompt: string, projectName: string): string {
    const templatePath = path.join(process.cwd(), "VideoGenPrompt4.txt");
    let template = fs.readFileSync(templatePath, "utf-8");

    // Calculate values for placeholders
    const totalDuration = script.totalDuration || 50;
    const totalFrames = script.totalFrames || 1500;
    const brandName = brandData?.name || "Product";
    const brandUrl = brandData?.url || "";

    // Add asset paths section at the beginning
    const assetPathsSection = `
================================================================================
ASSET PATHS (IMPORTANT)
================================================================================
This project's assets are located at: public/${projectName}/
Use staticFile() with the project folder prefix:

- Hero screenshot: staticFile('${projectName}/hero.png')
- Logo: staticFile('${projectName}/logo.png')

Example usage in Scene 3:
<Img src={staticFile('${projectName}/hero.png')} style={{ width: 800 }} />

`;

    // Prepend asset paths section to template
    template = assetPathsSection + template;

    // Replace placeholders in PART 3
    template = template.replace("[X]-second", `${Math.round(totalDuration)}-second`);
    template = template.replace("[TOTAL_FRAMES]", String(totalFrames));
    template = template.replace("[BRAND]", brandName);
    template = template.replace("[PRODUCT]", brandData?.tagline || brandData?.headline || "Product");
    template = template.replace("[URL]", brandUrl);

    // Replace ALL [PROJECT_NAME] placeholders with actual project name
    template = template.replace(/\[PROJECT_NAME\]/g, projectName);

    // Insert AI refined prompt at marker
    const refinedPromptSection = `## AI REFINED PROMPT (Product Brief):
${refinedPrompt}`;
    template = template.replace(
        "<!-- AI_REFINED_PROMPT_MARKER -->",
        refinedPromptSection
    );

    // Build script JSON
    const scriptJson = {
        brand: {
            name: brandName,
            primary: brandData?.colors?.primary || "#9B5DE5",
            secondary: brandData?.colors?.secondary || "#00D9FF",
            dark: "#0a0a0f",
            url: brandUrl,
            tagline: brandData?.tagline || ""
        },
        video: {
            duration: Math.round(totalDuration),
            fps: 30,
            totalFrames: totalFrames
        },
        scenes: script.frames.map((frame: any, i: number) => ({
            id: i + 1,
            name: frame.sceneName || `Scene ${i + 1}`,
            type: frame.sceneType || "feature",
            duration: frame.durationFrames || 136,
            headline: frame.textContent || "",
            subtitle: frame.subText || "",
            svgConcept: frame.visualConcept || frame.motionConcept || "",
            background: "default"
        }))
    };

    // Insert script JSON at marker
    const scriptSection = `## GENERATED SCRIPT (11 Scenes):
\`\`\`json
${JSON.stringify(scriptJson, null, 2)}
\`\`\``;
    template = template.replace(
        "<!-- SCRIPT_JSON_MARKER -->",
        scriptSection
    );

    return template;
}

// ============================================================================
// PROJECT STATE MANAGEMENT
// ============================================================================

interface ProjectStep {
    completed: boolean;
    completedAt?: string;
}

interface ProjectState {
    projectName: string;
    createdAt: string;
    updatedAt: string;
    currentStep: string;
    steps: {
        scrape: ProjectStep;
        prompt: ProjectStep;
        script: ProjectStep;
        video: ProjectStep;
        register: ProjectStep;
        validate: ProjectStep;
    };
    brandData?: any;
    refinedPrompt?: string;
    script?: any;
}

function getStatePath(projectName: string): string {
    return path.join(process.cwd(), "src", projectName, "state.json");
}

function loadProjectState(projectName: string): ProjectState | null {
    const statePath = getStatePath(projectName);
    if (fs.existsSync(statePath)) {
        try {
            return JSON.parse(fs.readFileSync(statePath, "utf-8"));
        } catch (e) {
            serverLog.error({ projectName, error: e }, "Failed to load project state");
            return null;
        }
    }
    return null;
}

function saveProjectState(projectName: string, state: ProjectState): void {
    const projectFolder = path.join(process.cwd(), "src", projectName);
    if (!fs.existsSync(projectFolder)) {
        fs.mkdirSync(projectFolder, { recursive: true });
    }
    const statePath = getStatePath(projectName);
    state.updatedAt = new Date().toISOString();
    fs.writeFileSync(statePath, JSON.stringify(state, null, 2));
    serverLog.info({ projectName, currentStep: state.currentStep }, "Project state saved");
}

function createInitialState(projectName: string): ProjectState {
    return {
        projectName,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        currentStep: "scrape",
        steps: {
            scrape: { completed: false },
            prompt: { completed: false },
            script: { completed: false },
            video: { completed: false },
            register: { completed: false },
            validate: { completed: false }
        }
    };
}

function updateProjectStep(
    projectName: string,
    step: keyof ProjectState["steps"],
    data?: Partial<Pick<ProjectState, "brandData" | "refinedPrompt" | "script">>
): ProjectState {
    let state = loadProjectState(projectName) || createInitialState(projectName);

    // Mark step as completed
    state.steps[step] = {
        completed: true,
        completedAt: new Date().toISOString()
    };

    // Update current step to next pending step
    const stepOrder: Array<keyof ProjectState["steps"]> = ["scrape", "prompt", "script", "video", "register", "validate"];
    const currentIndex = stepOrder.indexOf(step);
    if (currentIndex < stepOrder.length - 1) {
        state.currentStep = stepOrder[currentIndex + 1];
    } else {
        state.currentStep = "done";
    }

    // Merge additional data
    if (data) {
        if (data.brandData) state.brandData = data.brandData;
        if (data.refinedPrompt) state.refinedPrompt = data.refinedPrompt;
        if (data.script) state.script = data.script;
    }

    saveProjectState(projectName, state);
    return state;
}

serverLog.info({ port: server.port, url: `http://localhost:${server.port}` }, "Video Generation Server started");

// Print human-readable startup info
console.log(`
Video Generation Server running on http://localhost:${server.port}

Endpoints:
  GET  /                        - Video Generator UI
  GET  /:projectName            - Resume project (SPA route)
  GET  /api/compositions        - List available compositions
  GET  /api/project/:name       - Get project state (for resuming)
  POST /api/scrape              - Scrape website only
  POST /api/synthesize-prompt   - Synthesize/refine prompt with AI
  POST /api/generate-script     - Generate 11-scene script
  POST /api/create-project      - Create project folder with assets
  POST /api/generate-video      - Generate video code with Claude SDK + reference images
  POST /api/validate-video      - Validate code (REPORT ONLY - no auto-fix)
  POST /api/fix-video           - Fix video based on user feedback (creates backup first)
  POST /api/revert-video        - Revert to a previous backup
  POST /api/list-backups        - List all backups for a project
  POST /api/register-video      - Add video to Root.tsx
  GET  /health                  - Health check
`);
