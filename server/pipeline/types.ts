/**
 * PIPELINE TYPES
 * ==============
 * All TypeScript interfaces for the video generation pipeline
 */

export interface BrandData {
    url: string;
    name: string;
    tagline: string;
    headline: string;
    subheadline: string;
    ctaText: string;
    colors: {
        primary: string;
        secondary: string;
        accent: string;
        background: string;
        text: string;
    };
    features: Array<{ title: string; description: string }>;
    benefits: string[];
    screenshots: {
        hero: string;
        fullPage: string;
        additional: string[];
    };
    logo: string;
    videos: string[];
    rawContent: string;
}

export interface FrameSpec {
    frameStart: number;
    frameEnd: number;
    durationFrames: number;
    durationSeconds: number;
    sceneName: string;
    sceneType: "hook" | "problem" | "question" | "solution" | "feature" | "proof" | "cta";
    background: string;
    textContent: string;
    textStyle: {
        fontSize: number;
        fontWeight: number;
        color: string;
        position: "center" | "left" | "right";
    };
    animations: string[];
    continuousAnimations: string[];
}

export interface VideoScript {
    brandName: string;
    totalFrames: number;
    totalDuration: number;
    fps: number;
    frames: FrameSpec[];
}

export interface FrameAnalysis {
    frameNumber: number;
    timestamp: number;
    screenshotPath: string;
    issues: string[];
    matchesSpec: boolean;
    sceneExpected: string;
}

export interface PipelineResult {
    success: boolean;
    brandData?: BrandData;
    script?: VideoScript;
    videoCode?: string;
    frameAnalysis?: FrameAnalysis[];
    iterations: number;
    finalVideoPath?: string;
    musicPath?: string;
    projectName?: string;
    error?: string;
}

export type ContentTier = "MINIMAL" | "STANDARD" | "RICH";

export interface DurationConfig {
    tier: ContentTier;
    minDuration: number;
    maxDuration: number;
    targetDuration: number;
    minScenes: number;
    maxScenes: number;
    maxSceneDuration: number;
    fps: number;
    description: string;
}

export interface VideoCodeValidation {
    valid: boolean;
    totalFrames: number;
    sceneCount: number;
    longestScene: number;
    issues: string[];
}

export interface ValidationResult {
    valid: boolean;
    errors: Array<{ line: number; message: string }>;
    warnings: Array<{ line: number; message: string }>;
}

export interface ParsedCode {
    header: string;
    scenes: Array<{ name: string; code: string }>;
    footer: string;
}
