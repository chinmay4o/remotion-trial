/**
 * PIPELINE MANAGER
 * ================
 * Handles pipeline lifecycle, progress tracking, retries, and checkpointing.
 * Ensures pipelines complete reliably even with failures.
 */

import * as fs from "fs";
import * as path from "path";
import {
    BrandData,
    VideoScript,
    PipelineResult,
    scrapeWebsite,
    generateScript,
    generateVideoCode,
    saveVideo,
    generateUniqueProjectName,
    registerInRoot,
    validateCode,
    autoFixCode,
} from "./pipeline/index";
import { validateAndFixVideo, cleanupTempFolder } from "./frameValidator";

// Check if frame validation is enabled (defaults to true)
const isFrameValidationEnabled = (): boolean => {
    return process.env.ENABLE_FRAME_VALIDATION !== 'false';
};

// Pipeline Status
export type PipelineStatus =
    | "queued"
    | "running"
    | "completed"
    | "failed"
    | "paused";

export type StepStatus =
    | "pending"
    | "running"
    | "completed"
    | "failed"
    | "skipped";

// Pipeline Step Definition
export interface PipelineStep {
    id: string;
    name: string;
    status: StepStatus;
    startTime?: number;
    endTime?: number;
    error?: string;
    retries: number;
    maxRetries: number;
    result?: any;
}

// Pipeline State (for checkpointing)
export interface PipelineState {
    id: string;
    status: PipelineStatus;
    input: {
        url?: string;
        brandName?: string;
        prompt: string;
    };
    steps: PipelineStep[];
    currentStepIndex: number;
    brandData?: BrandData;
    script?: VideoScript;
    videoCode?: string;
    finalVideoPath?: string;
    projectName?: string;  // Unique project name for each video
    createdAt: number;
    updatedAt: number;
    completedAt?: number;
    error?: string;
}

// Progress Event
export interface ProgressEvent {
    pipelineId: string;
    type: "step_start" | "step_complete" | "step_error" | "step_retry" | "pipeline_complete" | "pipeline_error";
    step?: string;
    stepIndex?: number;
    totalSteps?: number;
    message: string;
    timestamp: number;
    data?: any;
}

// Pipeline Manager Class
export class PipelineManager {
    private pipelines: Map<string, PipelineState> = new Map();
    private queue: string[] = [];
    private isProcessing: boolean = false;
    private maxConcurrent: number = 1;
    private checkpointDir: string;
    private listeners: Map<string, ((event: ProgressEvent) => void)[]> = new Map();

    constructor() {
        this.checkpointDir = path.join(process.cwd(), "temp", "checkpoints");

        // Ensure checkpoint directory exists
        if (!fs.existsSync(this.checkpointDir)) {
            fs.mkdirSync(this.checkpointDir, { recursive: true });
        }

        // Load any existing checkpoints on startup
        this.loadCheckpoints();
    }

    // Generate unique pipeline ID
    private generateId(): string {
        return `pipeline_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    // Define pipeline steps
    private createSteps(): PipelineStep[] {
        return [
            { id: "scrape", name: "Scraping Website", status: "pending", retries: 0, maxRetries: 3 },
            { id: "script", name: "Generating Script", status: "pending", retries: 0, maxRetries: 2 },
            { id: "code", name: "Generating Video Code", status: "pending", retries: 0, maxRetries: 2 },
            { id: "validate", name: "Validating Code", status: "pending", retries: 0, maxRetries: 3 },
            { id: "save", name: "Saving Video", status: "pending", retries: 0, maxRetries: 2 },
            { id: "frame_validate", name: "Validating Frames", status: "pending", retries: 0, maxRetries: 1 },
        ];
    }

    // Emit progress event
    private emit(pipelineId: string, event: ProgressEvent): void {
        const pipelineListeners = this.listeners.get(pipelineId) || [];
        const globalListeners = this.listeners.get("*") || [];

        [...pipelineListeners, ...globalListeners].forEach(listener => {
            try {
                listener(event);
            } catch (e) {
                console.error("Error in progress listener:", e);
            }
        });

        // Also log to console
        console.log(`[${pipelineId}] ${event.message}`);
    }

    // Subscribe to pipeline events
    subscribe(pipelineId: string, callback: (event: ProgressEvent) => void): () => void {
        if (!this.listeners.has(pipelineId)) {
            this.listeners.set(pipelineId, []);
        }
        this.listeners.get(pipelineId)!.push(callback);

        // Return unsubscribe function
        return () => {
            const listeners = this.listeners.get(pipelineId);
            if (listeners) {
                const index = listeners.indexOf(callback);
                if (index > -1) {
                    listeners.splice(index, 1);
                }
            }
        };
    }

    // Save checkpoint
    private saveCheckpoint(state: PipelineState): void {
        const checkpointPath = path.join(this.checkpointDir, `${state.id}.json`);
        fs.writeFileSync(checkpointPath, JSON.stringify(state, null, 2));
    }

    // Load checkpoints on startup
    private loadCheckpoints(): void {
        if (!fs.existsSync(this.checkpointDir)) return;

        const files = fs.readdirSync(this.checkpointDir);
        for (const file of files) {
            if (file.endsWith(".json")) {
                try {
                    const content = fs.readFileSync(path.join(this.checkpointDir, file), "utf-8");
                    const state: PipelineState = JSON.parse(content);

                    // Only load incomplete pipelines
                    if (state.status === "running" || state.status === "paused") {
                        state.status = "paused"; // Mark as paused for resume
                        this.pipelines.set(state.id, state);
                        console.log(`📋 Loaded checkpoint: ${state.id} (paused at step ${state.currentStepIndex})`);
                    }
                } catch (e) {
                    console.error(`Failed to load checkpoint ${file}:`, e);
                }
            }
        }
    }

    // Delete checkpoint
    private deleteCheckpoint(pipelineId: string): void {
        const checkpointPath = path.join(this.checkpointDir, `${pipelineId}.json`);
        if (fs.existsSync(checkpointPath)) {
            fs.unlinkSync(checkpointPath);
        }
    }

    // Start a new pipeline
    async start(input: { url?: string; brandName?: string; prompt: string }): Promise<string> {
        const id = this.generateId();

        const state: PipelineState = {
            id,
            status: "queued",
            input,
            steps: this.createSteps(),
            currentStepIndex: 0,
            createdAt: Date.now(),
            updatedAt: Date.now(),
        };

        this.pipelines.set(id, state);
        this.queue.push(id);
        this.saveCheckpoint(state);

        this.emit(id, {
            pipelineId: id,
            type: "step_start",
            message: "Pipeline queued",
            timestamp: Date.now(),
        });

        // Start processing if not already
        this.processQueue();

        return id;
    }

    // Resume a paused pipeline
    async resume(pipelineId: string): Promise<boolean> {
        const state = this.pipelines.get(pipelineId);
        if (!state || state.status !== "paused") {
            return false;
        }

        state.status = "queued";
        state.updatedAt = Date.now();
        this.queue.push(pipelineId);
        this.saveCheckpoint(state);

        this.emit(pipelineId, {
            pipelineId,
            type: "step_start",
            message: `Pipeline resumed from step ${state.currentStepIndex}`,
            timestamp: Date.now(),
        });

        this.processQueue();
        return true;
    }

    // Get pipeline status
    getStatus(pipelineId: string): PipelineState | undefined {
        return this.pipelines.get(pipelineId);
    }

    // Get all pipelines
    getAllPipelines(): PipelineState[] {
        return Array.from(this.pipelines.values());
    }

    // Process the queue
    private async processQueue(): Promise<void> {
        if (this.isProcessing) return;
        if (this.queue.length === 0) return;

        this.isProcessing = true;

        while (this.queue.length > 0) {
            const pipelineId = this.queue.shift()!;
            const state = this.pipelines.get(pipelineId);

            if (!state) continue;

            try {
                await this.runPipeline(state);
            } catch (error: any) {
                console.error(`Pipeline ${pipelineId} failed:`, error.message);
            }
        }

        this.isProcessing = false;
    }

    // Run a single pipeline
    private async runPipeline(state: PipelineState): Promise<void> {
        state.status = "running";
        state.updatedAt = Date.now();
        this.saveCheckpoint(state);

        const totalSteps = state.steps.length;

        try {
            // Execute each step starting from currentStepIndex
            for (let i = state.currentStepIndex; i < totalSteps; i++) {
                const step = state.steps[i];
                state.currentStepIndex = i;

                this.emit(state.id, {
                    pipelineId: state.id,
                    type: "step_start",
                    step: step.name,
                    stepIndex: i,
                    totalSteps,
                    message: `Starting: ${step.name}`,
                    timestamp: Date.now(),
                });

                step.status = "running";
                step.startTime = Date.now();
                this.saveCheckpoint(state);

                let success = false;
                let lastError: Error | null = null;

                // Retry loop
                while (step.retries <= step.maxRetries && !success) {
                    try {
                        await this.executeStep(state, step);
                        success = true;
                        step.status = "completed";
                        step.endTime = Date.now();

                        this.emit(state.id, {
                            pipelineId: state.id,
                            type: "step_complete",
                            step: step.name,
                            stepIndex: i,
                            totalSteps,
                            message: `Completed: ${step.name} (${((step.endTime - step.startTime!) / 1000).toFixed(1)}s)`,
                            timestamp: Date.now(),
                        });

                    } catch (error: any) {
                        lastError = error;
                        step.retries++;

                        if (step.retries <= step.maxRetries) {
                            this.emit(state.id, {
                                pipelineId: state.id,
                                type: "step_retry",
                                step: step.name,
                                stepIndex: i,
                                totalSteps,
                                message: `Retrying: ${step.name} (attempt ${step.retries}/${step.maxRetries}) - ${error.message}`,
                                timestamp: Date.now(),
                            });

                            // Wait before retry (exponential backoff)
                            await this.sleep(1000 * Math.pow(2, step.retries - 1));
                        }
                    }
                }

                if (!success) {
                    step.status = "failed";
                    step.error = lastError?.message;
                    step.endTime = Date.now();

                    this.emit(state.id, {
                        pipelineId: state.id,
                        type: "step_error",
                        step: step.name,
                        stepIndex: i,
                        totalSteps,
                        message: `Failed: ${step.name} after ${step.maxRetries} retries - ${lastError?.message}`,
                        timestamp: Date.now(),
                    });

                    throw lastError;
                }

                this.saveCheckpoint(state);
            }

            // Pipeline completed successfully
            state.status = "completed";
            state.completedAt = Date.now();
            state.updatedAt = Date.now();
            this.saveCheckpoint(state);

            this.emit(state.id, {
                pipelineId: state.id,
                type: "pipeline_complete",
                message: `Pipeline completed successfully!`,
                timestamp: Date.now(),
                data: {
                    brandName: state.brandData?.name,
                    projectName: state.projectName,
                    videoPath: state.finalVideoPath,
                    duration: state.script?.totalDuration,
                },
            });

            // Clean up checkpoint after successful completion
            this.deleteCheckpoint(state.id);

        } catch (error: any) {
            state.status = "failed";
            state.error = error.message;
            state.updatedAt = Date.now();
            this.saveCheckpoint(state);

            this.emit(state.id, {
                pipelineId: state.id,
                type: "pipeline_error",
                message: `Pipeline failed: ${error.message}`,
                timestamp: Date.now(),
            });
        }
    }

    // Execute a single step
    private async executeStep(state: PipelineState, step: PipelineStep): Promise<void> {
        const { input } = state;

        switch (step.id) {
            case "scrape": {
                if (input.url) {
                    state.brandData = await scrapeWebsite(input.url);
                } else {
                    // Create minimal brand data
                    state.brandData = {
                        url: "",
                        name: input.brandName || "Brand",
                        tagline: "",
                        headline: "",
                        subheadline: "",
                        ctaText: "Get Started",
                        colors: {
                            primary: "#9B5DE5",
                            secondary: "#EC4899",
                            accent: "#14B8A6",
                            background: "#000000",
                            text: "#FFFFFF",
                        },
                        features: [],
                        benefits: [],
                        screenshots: { hero: "", fullPage: "", additional: [] },
                        logo: "",
                        videos: [],
                        rawContent: input.prompt,
                    };
                    step.status = "skipped";
                }
                // Generate unique project name for this video
                state.projectName = generateUniqueProjectName(state.brandData!.name);
                step.result = state.brandData;
                break;
            }

            case "script": {
                if (!state.brandData) throw new Error("Brand data not available");
                state.script = await generateScript(state.brandData, input.prompt);
                step.result = { scenes: state.script.frames.length, duration: state.script.totalDuration };
                break;
            }

            case "code": {
                if (!state.brandData || !state.script) throw new Error("Dependencies not available");
                state.videoCode = await generateVideoCode(state.brandData, state.script);
                step.result = { length: state.videoCode.length };
                break;
            }

            case "validate": {
                if (!state.videoCode || !state.brandData || !state.projectName) throw new Error("Code not available");

                const componentName = state.projectName;
                let code = state.videoCode;
                let attempts = 0;
                const maxAttempts = 5; // Increased from 3 - keep trying until it compiles
                let lastValidation: { valid: boolean; errors: string[]; warnings: string[] } | null = null;

                console.log("\n🔍 Starting TypeScript validation loop (max " + maxAttempts + " attempts)...");

                // Create temp directory for TypeScript validation
                const tempDir = path.join(__dirname, "..", "src", ".temp-validate");
                if (!fs.existsSync(tempDir)) {
                    fs.mkdirSync(tempDir, { recursive: true });
                }
                const tempFilePath = path.join(tempDir, "index.tsx");

                while (attempts < maxAttempts) {
                    attempts++;
                    console.log(`\n   Attempt ${attempts}/${maxAttempts}...`);

                    // Save code to temp file for TypeScript validation
                    fs.writeFileSync(tempFilePath, code, "utf-8");

                    // Run validation including TypeScript check
                    const validation = await validateCode(code, componentName, tempFilePath);
                    lastValidation = {
                        valid: validation.valid,
                        errors: validation.errors.map(e => `Line ${e.line}: ${e.message}`),
                        warnings: validation.warnings.map(w => `Line ${w.line}: ${w.message}`)
                    };

                    if (validation.valid) {
                        console.log(`   ✅ Code validation PASSED on attempt ${attempts}`);
                        state.videoCode = code;
                        step.result = { valid: true, attempts };
                        break;
                    }

                    // Log current errors
                    console.log(`   ❌ Found ${validation.errors.length} errors:`);
                    validation.errors.slice(0, 5).forEach(e => console.log(`      - Line ${e.line}: ${e.message}`));
                    if (validation.errors.length > 5) {
                        console.log(`      ... and ${validation.errors.length - 5} more`);
                    }

                    if (attempts < maxAttempts) {
                        console.log(`   🔧 Attempting auto-fix...`);
                        code = await autoFixCode(code, validation, componentName);
                    }
                }

                // Cleanup temp file
                try {
                    if (fs.existsSync(tempFilePath)) fs.unlinkSync(tempFilePath);
                    if (fs.existsSync(tempDir)) fs.rmdirSync(tempDir);
                } catch (e) { /* ignore cleanup errors */ }

                // After all attempts, check if we have critical failures
                if (lastValidation && !lastValidation.valid) {
                    // Check for critical errors that would make the code completely unusable
                    const criticalErrors = lastValidation.errors.filter(err =>
                        err.includes("No Sequence components") ||
                        err.includes("No default export") ||
                        err.includes("Missing default export") || // New check
                        err.includes("Missing duration export") || // New check
                        err.includes("Syntax error") ||
                        err.includes("starts with markdown") ||
                        err.includes("code fence") ||
                        // TypeScript errors that will crash at runtime
                        err.includes("Cannot find name") ||
                        err.includes("is not defined") ||
                        err.includes("TS2304") || // Cannot find name
                        err.includes("TS2552") || // Cannot find name (did you mean)
                        err.includes("TS2554") || // Expected X arguments
                        err.includes("TS2305") || // has no exported member
                        err.includes("TS2307") || // Cannot find module
                        err.includes("motion.") || // framer-motion usage
                        err.includes("animated.") || // react-spring usage
                        err.includes("Extrapolate.") // old Remotion API
                    );

                    if (criticalErrors.length > 0) {
                        console.log(`\n❌ Code validation FAILED with critical errors after ${attempts} attempts:`);
                        criticalErrors.forEach(err => console.log(`   - ${err}`));
                        throw new Error(
                            `Code validation failed with critical errors: ${criticalErrors.join("; ")}. ` +
                            `The generated code is not usable and would break Remotion Studio.`
                        );
                    }

                    // Non-critical errors: warn but continue with best-effort code
                    console.log(`\n⚠️ Code has ${lastValidation.errors.length} non-critical issues after ${attempts} attempts`);
                    console.log(`   Continuing with best-effort code...`);
                    state.videoCode = code;
                    step.result = { valid: false, attempts, issues: lastValidation.errors.length };
                }
                break;
            }

            case "save": {
                if (!state.brandData || !state.videoCode || !state.script || !state.projectName) {
                    throw new Error("Dependencies not available");
                }

                const filePath = await saveVideo(state.brandData, state.videoCode, state.script, state.projectName);
                state.finalVideoPath = filePath;

                // Register the new video in Root.tsx so it appears in Remotion Studio
                const durationInFrames = Math.round(state.script.totalDuration * 30);
                registerInRoot(state.projectName, durationInFrames, 30);

                step.result = { path: filePath, projectName: state.projectName };
                break;
            }

            case "frame_validate": {
                // Check if frame validation is disabled via env variable
                if (!isFrameValidationEnabled()) {
                    console.log("\n" + "=".repeat(60));
                    console.log("⏭️  STEP 6: FRAME VALIDATION (SKIPPED)");
                    console.log("=".repeat(60));
                    console.log("   ENABLE_FRAME_VALIDATION=false - skipping frame validation\n");

                    step.status = "skipped";
                    step.result = { skipped: true, reason: "ENABLE_FRAME_VALIDATION=false" };
                    break;
                }

                if (!state.projectName || !state.script || !state.finalVideoPath) {
                    throw new Error("Video must be saved before frame validation");
                }

                console.log("\n" + "=".repeat(60));
                console.log("🎬 STEP 6: FRAME VALIDATION (CLI + Claude Vision)");
                console.log("=".repeat(60) + "\n");

                // Build scene contexts from script
                const sceneContexts: Array<{
                    startFrame: number;
                    endFrame: number;
                    type: string;
                    message: string;
                    duration: number;
                }> = [];

                let currentFrame = 0;
                for (const frame of state.script.frames) {
                    sceneContexts.push({
                        startFrame: frame.frameStart,
                        endFrame: frame.frameEnd,
                        type: frame.sceneType || "unknown",
                        message: frame.textContent || frame.sceneName || "",
                        duration: frame.durationFrames,
                    });
                    currentFrame = frame.frameEnd;
                }

                const totalFrames = state.script.totalFrames || currentFrame;

                // Run frame validation with 3 enhancement iterations per frame
                const validationResult = await validateAndFixVideo(
                    state.projectName,
                    totalFrames,
                    state.finalVideoPath,
                    sceneContexts,
                    (msg) => {
                        this.emit(state.id, {
                            pipelineId: state.id,
                            type: "step_start",
                            message: msg,
                            timestamp: Date.now(),
                        });
                    }
                );

                // Clean up temp screenshots
                cleanupTempFolder(state.projectName);

                // CHECK FOR VALIDATION FAILURE
                // If 0 frames were analyzed, the composition doesn't exist or couldn't be captured
                if (validationResult.analyzedFrames === 0) {
                    console.log(`\n❌ Frame validation FAILED:`);
                    console.log(`   0 frames could be captured - composition "${state.projectName}" may not exist in Root.tsx`);
                    console.log(`   Or Remotion Studio isn't running on expected port`);
                    console.log(`   Temp screenshots cleaned up`);

                    throw new Error(
                        `Frame validation failed: Could not capture any frames. ` +
                        `Composition "${state.projectName}" may not exist or has invalid syntax. ` +
                        `Check that: 1) Remotion Studio is running, 2) The composition ID is valid (no underscores), ` +
                        `3) The component compiles without errors.`
                    );
                }

                console.log(`\n✅ Frame validation complete:`);
                console.log(`   Overall score: ${validationResult.overallScore}/100`);
                console.log(`   Frames analyzed: ${validationResult.analyzedFrames}`);
                console.log(`   Issues found: ${validationResult.issues.length}`);
                console.log(`   Corrections applied: ${validationResult.corrections.length}`);
                console.log(`   Temp screenshots cleaned up`);

                step.result = {
                    overallScore: validationResult.overallScore,
                    analyzedFrames: validationResult.analyzedFrames,
                    issuesFound: validationResult.issues.length,
                    correctionsApplied: validationResult.corrections.length,
                };
                break;
            }

            default:
                throw new Error(`Unknown step: ${step.id}`);
        }
    }

    // Helper: sleep
    private sleep(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Singleton instance
let managerInstance: PipelineManager | null = null;

export function getPipelineManager(): PipelineManager {
    if (!managerInstance) {
        managerInstance = new PipelineManager();
    }
    return managerInstance;
}
