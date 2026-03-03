// Types for the Video Generator UI

export type StepStatus = 'pending' | 'active' | 'complete' | 'error';

export interface Step {
    id: string;
    label: string;
    status: StepStatus;
}

export interface BrandData {
    name: string;
    url: string;
    tagline?: string;
    headline?: string;
    features?: string[];
    benefits?: string[];
    primaryColor?: string;
    secondaryColor?: string;
    logo?: string;
    screenshots?: {
        hero?: string;
        fullPage?: string;
    };
}

export interface ScriptScene {
    id: number;
    name: string;
    type: string;
    startFrame: number;
    endFrame: number;
    duration: number;
    headline: string;
    subtitle?: string;
    svgConcept?: string;
}

export interface GeneratedScript {
    brandName: string;
    totalFrames: number;
    totalDuration: number;
    fps: number;
    frames: ScriptScene[];
}

export interface ValidationResult {
    item: string;
    status: 'pass' | 'fail' | 'fixed';
    description?: string;
}

export interface AppState {
    currentStep: number;
    projectName: string | null;
    brandData: BrandData | null;
    refinedPrompt: string;
    script: GeneratedScript | null;
    validationResults: ValidationResult[];
    isLoading: boolean;
    loadingMessage: string;
    error: string | null;
    elapsedTime: number;
}

export type AppAction =
    | { type: 'SET_STEP'; step: number }
    | { type: 'SET_PROJECT_NAME'; name: string }
    | { type: 'SET_BRAND_DATA'; data: BrandData }
    | { type: 'SET_REFINED_PROMPT'; prompt: string }
    | { type: 'SET_SCRIPT'; script: GeneratedScript }
    | { type: 'SET_VALIDATION_RESULTS'; results: ValidationResult[] }
    | { type: 'SET_LOADING'; isLoading: boolean; message?: string }
    | { type: 'SET_ERROR'; error: string | null }
    | { type: 'UPDATE_ELAPSED_TIME'; time: number }
    | { type: 'RESET' };
