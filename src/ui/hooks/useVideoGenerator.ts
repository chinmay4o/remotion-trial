import { useReducer, useCallback, useRef, useEffect } from 'react';
import type { AppState, AppAction, BrandData, GeneratedScript, ValidationResult } from '../types';

const initialState: AppState = {
    currentStep: 1,
    projectName: null,
    brandData: null,
    refinedPrompt: '',
    script: null,
    validationResults: [],
    isLoading: false,
    loadingMessage: '',
    error: null,
    elapsedTime: 0,
};

function reducer(state: AppState, action: AppAction): AppState {
    switch (action.type) {
        case 'SET_STEP':
            return { ...state, currentStep: action.step, error: null };
        case 'SET_PROJECT_NAME':
            return { ...state, projectName: action.name };
        case 'SET_BRAND_DATA':
            return { ...state, brandData: action.data };
        case 'SET_REFINED_PROMPT':
            return { ...state, refinedPrompt: action.prompt };
        case 'SET_SCRIPT':
            return { ...state, script: action.script };
        case 'SET_VALIDATION_RESULTS':
            return { ...state, validationResults: action.results };
        case 'SET_LOADING':
            return {
                ...state,
                isLoading: action.isLoading,
                loadingMessage: action.message || '',
                elapsedTime: action.isLoading ? 0 : state.elapsedTime,
            };
        case 'SET_ERROR':
            return { ...state, error: action.error, isLoading: false };
        case 'UPDATE_ELAPSED_TIME':
            return { ...state, elapsedTime: action.time };
        case 'RESET':
            return initialState;
        default:
            return state;
    }
}

// Generate a unique project name from brand name
function generateProjectName(brandName: string): string {
    const cleanName = brandName.replace(/[^a-zA-Z0-9]/g, '');
    const suffix = Math.random().toString(36).substring(2, 7);
    return `${cleanName}${suffix}`;
}

export function useVideoGenerator() {
    const [state, dispatch] = useReducer(reducer, initialState);
    const timerRef = useRef<NodeJS.Timeout | null>(null);
    const startTimeRef = useRef<number>(0);

    // Start loading timer
    const startLoading = useCallback((message: string) => {
        dispatch({ type: 'SET_LOADING', isLoading: true, message });
        startTimeRef.current = Date.now();

        timerRef.current = setInterval(() => {
            const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);
            dispatch({ type: 'UPDATE_ELAPSED_TIME', time: elapsed });
        }, 1000);
    }, []);

    // Stop loading timer
    const stopLoading = useCallback(() => {
        if (timerRef.current) {
            clearInterval(timerRef.current);
            timerRef.current = null;
        }
        dispatch({ type: 'SET_LOADING', isLoading: false });
    }, []);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };
    }, []);

    // API: Scrape website (just fetches brand data)
    const scrapeWebsite = useCallback(async (brandName: string, websiteUrl: string) => {
        startLoading('Analyzing website and extracting brand data...');

        try {
            const response = await fetch('/api/scrape', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url: websiteUrl }),
            });

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error || 'Failed to scrape website');
            }

            // Generate project name from brand name
            const projectName = generateProjectName(brandName);

            // Merge brand name into brand data
            const brandData = {
                ...result.brandData,
                name: brandName,
            };

            dispatch({ type: 'SET_BRAND_DATA', data: brandData });
            dispatch({ type: 'SET_PROJECT_NAME', name: projectName });
            stopLoading();

            return { ...result, brandData, projectName };
        } catch (error: any) {
            stopLoading();
            dispatch({ type: 'SET_ERROR', error: error.message });
            throw error;
        }
    }, [startLoading, stopLoading]);

    // API: Synthesize prompt
    const synthesizePrompt = useCallback(async () => {
        if (!state.brandData) {
            throw new Error('No brand data available');
        }

        startLoading('AI is crafting the perfect video brief...');

        try {
            // Generate a default prompt for the video
            const defaultPrompt = `Create a premium 50-second SaaS launch video for ${state.brandData.name}.
Focus on their key value proposition: ${state.brandData.headline || state.brandData.tagline || 'powerful features'}.
Make it visually stunning with smooth animations and professional typography.`;

            const response = await fetch('/api/synthesize-prompt', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    brandData: state.brandData,
                    prompt: defaultPrompt,
                }),
            });

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error || 'Failed to synthesize prompt');
            }

            dispatch({ type: 'SET_REFINED_PROMPT', prompt: result.refinedPrompt });
            stopLoading();

            return result;
        } catch (error: any) {
            stopLoading();
            dispatch({ type: 'SET_ERROR', error: error.message });
            throw error;
        }
    }, [state.brandData, startLoading, stopLoading]);

    // API: Generate script (uses /api/generate-script which does scrape + synthesize + script in one)
    const generateScript = useCallback(async () => {
        if (!state.brandData) {
            throw new Error('No brand data available');
        }

        startLoading('Generating 11-scene video script...');

        try {
            const defaultPrompt = `Create a premium 50-second SaaS launch video for ${state.brandData.name}.
Focus on their key value proposition: ${state.brandData.headline || state.brandData.tagline || 'powerful features'}.
Make it visually stunning with smooth animations and professional typography.`;

            const response = await fetch('/api/generate-script', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    url: state.brandData.url,
                    brandName: state.brandData.name,
                    prompt: defaultPrompt,
                }),
            });

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error || 'Failed to generate script');
            }

            // Update state with results from generate-script
            if (result.brandData) {
                dispatch({ type: 'SET_BRAND_DATA', data: result.brandData });
            }
            if (result.refinedPrompt) {
                dispatch({ type: 'SET_REFINED_PROMPT', prompt: result.refinedPrompt });
            }
            dispatch({ type: 'SET_SCRIPT', script: result.script });
            stopLoading();

            return result;
        } catch (error: any) {
            stopLoading();
            dispatch({ type: 'SET_ERROR', error: error.message });
            throw error;
        }
    }, [state.brandData, startLoading, stopLoading]);

    // API: Create project
    const createProject = useCallback(async () => {
        if (!state.projectName) {
            throw new Error('No project name');
        }

        startLoading('Creating project folder and copying assets...');

        try {
            const response = await fetch('/api/create-project', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    projectName: state.projectName,
                    brandData: state.brandData,
                    script: state.script,
                    refinedPrompt: state.refinedPrompt,
                }),
            });

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error || 'Failed to create project');
            }

            stopLoading();
            return result;
        } catch (error: any) {
            stopLoading();
            dispatch({ type: 'SET_ERROR', error: error.message });
            throw error;
        }
    }, [state.projectName, state.brandData, state.script, state.refinedPrompt, startLoading, stopLoading]);

    // API: Generate video code
    const generateVideo = useCallback(async () => {
        if (!state.projectName) {
            throw new Error('No project name');
        }

        startLoading('Claude is generating premium video code...');

        try {
            const response = await fetch('/api/generate-video', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ projectName: state.projectName }),
            });

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error || 'Failed to generate video');
            }

            stopLoading();
            return result;
        } catch (error: any) {
            stopLoading();
            dispatch({ type: 'SET_ERROR', error: error.message });
            throw error;
        }
    }, [state.projectName, startLoading, stopLoading]);

    // API: Register video
    const registerVideo = useCallback(async () => {
        if (!state.projectName) {
            throw new Error('No project name');
        }

        startLoading('Registering video in Root.tsx...');

        try {
            const response = await fetch('/api/register-video', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ projectName: state.projectName }),
            });

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error || 'Failed to register video');
            }

            stopLoading();
            return result;
        } catch (error: any) {
            stopLoading();
            dispatch({ type: 'SET_ERROR', error: error.message });
            throw error;
        }
    }, [state.projectName, startLoading, stopLoading]);

    // API: Validate video
    const validateVideo = useCallback(async () => {
        if (!state.projectName) {
            throw new Error('No project name');
        }

        startLoading('Claude is validating your video code...');

        try {
            const response = await fetch('/api/validate-video', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ projectName: state.projectName }),
            });

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error || 'Validation failed');
            }

            // Parse validation results
            const results: ValidationResult[] = [];
            const lines = result.checklistResults.split('\n').filter((l: string) => l.trim());

            lines.forEach((line: string) => {
                const isPASS = line.includes('[PASS]');
                const isFAIL = line.includes('[FAIL]');

                if (isPASS || isFAIL) {
                    const cleanLine = line.replace(/\[PASS\]|\[FAIL\]/g, '').trim();
                    results.push({
                        item: cleanLine.split(' - ')[0] || cleanLine,
                        status: isPASS ? 'pass' : 'fail',
                        description: cleanLine.split(' - ')[1] || '',
                    });
                }
            });

            dispatch({ type: 'SET_VALIDATION_RESULTS', results });
            stopLoading();

            return { ...result, parsedResults: results };
        } catch (error: any) {
            stopLoading();
            dispatch({ type: 'SET_ERROR', error: error.message });
            throw error;
        }
    }, [state.projectName, startLoading, stopLoading]);

    // API: Fix video
    const fixVideo = useCallback(async (feedback: string) => {
        if (!state.projectName) {
            throw new Error('No project name');
        }

        startLoading('Claude is fixing your video...');

        try {
            const response = await fetch('/api/fix-video', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    projectName: state.projectName,
                    feedback,
                }),
            });

            const result = await response.json();

            if (!result.success) {
                throw new Error(result.error || 'Fix failed');
            }

            stopLoading();
            return result;
        } catch (error: any) {
            stopLoading();
            dispatch({ type: 'SET_ERROR', error: error.message });
            throw error;
        }
    }, [state.projectName, startLoading, stopLoading]);

    // Navigation
    const nextStep = useCallback(() => {
        dispatch({ type: 'SET_STEP', step: state.currentStep + 1 });
    }, [state.currentStep]);

    const prevStep = useCallback(() => {
        dispatch({ type: 'SET_STEP', step: Math.max(1, state.currentStep - 1) });
    }, [state.currentStep]);

    const goToStep = useCallback((step: number) => {
        dispatch({ type: 'SET_STEP', step });
    }, []);

    const reset = useCallback(() => {
        dispatch({ type: 'RESET' });
    }, []);

    const clearError = useCallback(() => {
        dispatch({ type: 'SET_ERROR', error: null });
    }, []);

    return {
        state,
        actions: {
            scrapeWebsite,
            synthesizePrompt,
            generateScript,
            createProject,
            generateVideo,
            registerVideo,
            validateVideo,
            fixVideo,
            nextStep,
            prevStep,
            goToStep,
            reset,
            clearError,
        },
    };
}
