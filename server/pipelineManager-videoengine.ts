/**
 * PIPELINE MANAGER - VIDEOENGINE
 * ==============================
 * Simplified pipeline using VideoEngine's pre-built scenes.
 * No Gemini code generation = consistent, professional output.
 */

import * as path from "path";
import {
    BrandData,
    scrapeWebsite,
    generateVideoEngineScript,
    createWrapperComponent,
    saveProject,
    registerInRoot,
    calculateVideoDuration,
} from "./pipeline-videoengine";
import { Script } from "../src/schema/Script";

// Pipeline Status
export type PipelineStatus = "queued" | "running" | "completed" | "failed";
export type StepStatus = "pending" | "running" | "completed" | "failed" | "skipped";

// Pipeline Step
export interface PipelineStep {
    id: string;
    name: string;
    status: StepStatus;
    startTime?: number;
    endTime?: number;
    error?: string;
    retries: number;
    maxRetries: number;
}

// Pipeline State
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
    script?: Script;
    projectName?: string;
    componentPath?: string;
    createdAt: number;
    updatedAt: number;
    error?: string;
}

// Progress Event
export interface ProgressEvent {
    pipelineId: string;
    type: "step_start" | "step_complete" | "step_error" | "pipeline_complete" | "pipeline_error";
    step?: string;
    stepIndex?: number;
    totalSteps?: number;
    message: string;
    timestamp: number;
    data?: any;
}

// Pipeline Manager Class
export class VideoEnginePipelineManager {
    private pipelines: Map<string, PipelineState> = new Map();
    private queue: string[] = [];
    private isProcessing: boolean = false;
    private listeners: Map<string, ((event: ProgressEvent) => void)[]> = new Map();

    // Generate unique pipeline ID
    private generateId(): string {
        return `ve_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    }

    // Define pipeline steps - SIMPLIFIED for VideoEngine
    private createSteps(): PipelineStep[] {
        return [
            { id: "scrape", name: "Scraping Website", status: "pending", retries: 0, maxRetries: 3 },
            { id: "script", name: "Generating Script", status: "pending", retries: 0, maxRetries: 2 },
            { id: "save", name: "Saving Project", status: "pending", retries: 0, maxRetries: 1 },
            { id: "register", name: "Registering Component", status: "pending", retries: 0, maxRetries: 1 },
        ];
    }

    // Emit progress event
    private emit(pipelineId: string, event: ProgressEvent): void {
        const listeners = this.listeners.get(pipelineId) || [];
        listeners.forEach(listener => {
            try { listener(event); } catch (e) { }
        });
        console.log(`[${pipelineId}] ${event.message}`);
    }

    // Subscribe to events
    subscribe(pipelineId: string, callback: (event: ProgressEvent) => void): () => void {
        if (!this.listeners.has(pipelineId)) {
            this.listeners.set(pipelineId, []);
        }
        this.listeners.get(pipelineId)!.push(callback);
        return () => {
            const list = this.listeners.get(pipelineId);
            if (list) {
                const idx = list.indexOf(callback);
                if (idx > -1) list.splice(idx, 1);
            }
        };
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

        this.emit(id, {
            pipelineId: id,
            type: "step_start",
            message: "Pipeline queued",
            timestamp: Date.now(),
        });

        this.processQueue();
        return id;
    }

    // Get pipeline status
    getStatus(pipelineId: string): PipelineState | undefined {
        return this.pipelines.get(pipelineId);
    }

    // Get all pipelines
    getAllPipelines(): PipelineState[] {
        return Array.from(this.pipelines.values());
    }

    // Process queue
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

    // Run pipeline
    private async runPipeline(state: PipelineState): Promise<void> {
        state.status = "running";
        state.updatedAt = Date.now();

        const totalSteps = state.steps.length;

        try {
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

                let success = false;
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
                        step.retries++;
                        if (step.retries > step.maxRetries) {
                            step.status = "failed";
                            step.error = error.message;
                            throw error;
                        }
                    }
                }
            }

            // Pipeline completed
            state.status = "completed";
            state.updatedAt = Date.now();

            this.emit(state.id, {
                pipelineId: state.id,
                type: "pipeline_complete",
                message: `Pipeline completed! Project: ${state.projectName}`,
                timestamp: Date.now(),
                data: {
                    brandName: state.brandData?.name,
                    projectName: state.projectName,
                    componentPath: state.componentPath,
                },
            });

        } catch (error: any) {
            state.status = "failed";
            state.error = error.message;
            state.updatedAt = Date.now();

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

                // Generate unique project name
                const domain = input.url
                    ? new URL(input.url).hostname.replace("www.", "").split(".")[0]
                    : (input.brandName || "project").toLowerCase().replace(/[^a-z0-9]/g, "");
                state.projectName = domain.charAt(0).toUpperCase() + domain.slice(1) + "_" + Date.now().toString(36);
                break;
            }

            case "script": {
                if (!state.brandData) throw new Error("Brand data not available");
                const config = calculateVideoDuration(state.brandData);
                state.script = await generateVideoEngineScript(state.brandData, input.prompt, config);
                break;
            }

            case "save": {
                if (!state.brandData || !state.script || !state.projectName) {
                    throw new Error("Dependencies not available");
                }

                const componentCode = createWrapperComponent(state.projectName, state.script);
                const projectDir = await saveProject(state.projectName, state.script, componentCode);
                state.componentPath = path.join(projectDir, "index.tsx");
                break;
            }

            case "register": {
                if (!state.projectName) throw new Error("Project name not available");
                await registerInRoot(state.projectName);
                break;
            }

            default:
                throw new Error(`Unknown step: ${step.id}`);
        }
    }
}

// Export singleton instance
export const videoEnginePipelineManager = new VideoEnginePipelineManager();
export default videoEnginePipelineManager;
