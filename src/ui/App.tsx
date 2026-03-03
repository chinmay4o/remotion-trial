import React, { useEffect } from 'react';
import { useVideoGenerator } from './hooks/useVideoGenerator';
import {
    ProgressBar,
    LoadingOverlay,
    InputStep,
    ScriptPreview,
    ValidationPanel,
    SuccessPanel,
} from './components';
import type { Step } from './types';
// CSS is loaded via HTML link tag

const STEPS: Step[] = [
    { id: 'scrape', label: 'SCRAPE', status: 'pending' },
    { id: 'script', label: 'SCRIPT', status: 'pending' },
    { id: 'code', label: 'CODE', status: 'pending' },
    { id: 'register', label: 'REGISTER', status: 'pending' },
    { id: 'validate', label: 'VALIDATE', status: 'pending' },
    { id: 'done', label: 'DONE', status: 'pending' },
];

export const App: React.FC = () => {
    const { state, actions } = useVideoGenerator();

    // Derive step statuses from current step
    const steps: Step[] = STEPS.map((step, index) => {
        let status: Step['status'] = 'pending';
        if (index < state.currentStep - 1) status = 'complete';
        if (index === state.currentStep - 1) status = 'active';
        if (state.error && index === state.currentStep - 1) status = 'error';
        return { ...step, status };
    });

    // Handle full generation flow for steps 1-4
    const handleInitialSubmit = async (brandName: string, websiteUrl: string) => {
        try {
            // Step 1: Scrape
            await actions.scrapeWebsite(brandName, websiteUrl);
            actions.nextStep();

            // Step 2: Synthesize
            await actions.synthesizePrompt();

            // Step 3: Generate Script
            await actions.generateScript();
            actions.nextStep();
        } catch (err) {
            // Error is handled in the hook
        }
    };

    // Handle video generation (steps 4-6)
    const handleGenerateVideo = async () => {
        try {
            // Step 4: Create Project
            await actions.createProject();
            actions.nextStep();

            // Step 5: Generate Video
            await actions.generateVideo();
            actions.nextStep();

            // Step 6: Register Video
            await actions.registerVideo();
            actions.nextStep();

            // Go to success panel
            actions.goToStep(6);
        } catch (err) {
            // Error is handled in the hook
        }
    };

    // Handle validation
    const handleValidate = async () => {
        try {
            await actions.validateVideo();
        } catch (err) {
            // Error is handled in the hook
        }
    };

    // Handle fix
    const handleFix = async (feedback: string) => {
        await actions.fixVideo(feedback);
    };

    // Render current step content
    const renderStepContent = () => {
        // Step 1: Input form
        if (state.currentStep === 1) {
            return (
                <InputStep
                    onSubmit={handleInitialSubmit}
                    isLoading={state.isLoading}
                />
            );
        }

        // Step 2-3: Script Preview
        if (state.currentStep === 2 || state.currentStep === 3) {
            if (state.script) {
                return (
                    <ScriptPreview
                        script={state.script}
                        onContinue={handleGenerateVideo}
                        isLoading={state.isLoading}
                    />
                );
            }
            return null;
        }

        // Step 4-5: Generating video (show progress only)
        if (state.currentStep === 4 || state.currentStep === 5) {
            return (
                <div className="generating-status">
                    <h3>Generating Your Video</h3>
                    <p>{state.loadingMessage}</p>
                </div>
            );
        }

        // Step 6: Success / Validation
        if (state.currentStep >= 6) {
            if (state.validationResults.length > 0 || state.isLoading) {
                // Show validation panel if validating or has results
                return (
                    <ValidationPanel
                        results={state.validationResults}
                        isLoading={state.isLoading}
                        elapsedTime={state.elapsedTime}
                        onValidate={handleValidate}
                        onContinue={() => actions.goToStep(7)}
                    />
                );
            }

            // Show success panel
            return (
                <SuccessPanel
                    projectName={state.projectName || ''}
                    onFix={handleFix}
                    onValidate={handleValidate}
                    onNewVideo={actions.reset}
                    isLoading={state.isLoading}
                    elapsedTime={state.elapsedTime}
                />
            );
        }

        return null;
    };

    return (
        <div className="app-container">
            {/* Left: Branding */}
            <div className="branding-side">
                <div className="branding-content">
                    <h1 className="brand-title">
                        How AI-Powered Video<br />
                        <span className="highlight">Frames Works</span>
                    </h1>
                    <p className="brand-description">
                        Generate premium SaaS launch videos with AI. High-impact, frame-by-frame motion graphics that transform features into a compelling visual story.
                    </p>
                    <div className="brand-features">
                        <div className="feature">
                            <span className="feature-icon">⚡</span>
                            <span>50-second premium videos</span>
                        </div>
                        <div className="feature">
                            <span className="feature-icon">🎨</span>
                            <span>11 cinematic scenes</span>
                        </div>
                        <div className="feature">
                            <span className="feature-icon">✨</span>
                            <span>Premium SVG animations</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right: Generator */}
            <div className="generator-side">
                <div className="generator-content">
                    <div className="generator-header">
                        <h2>Video Generator</h2>
                        <p>Experience the future of automated video production.</p>
                    </div>

                    {/* Progress Bar */}
                    {state.currentStep > 1 && (
                        <ProgressBar
                            steps={steps}
                            currentStep={state.currentStep}
                        />
                    )}

                    {/* Error Display */}
                    {state.error && (
                        <div className="error-banner">
                            <span className="error-icon">⚠</span>
                            <span className="error-text">{state.error}</span>
                            <button
                                className="error-dismiss"
                                onClick={actions.clearError}
                            >
                                ×
                            </button>
                        </div>
                    )}

                    {/* Step Content */}
                    <div className="step-content">
                        {renderStepContent()}
                    </div>
                </div>
            </div>

            {/* Loading Overlay */}
            <LoadingOverlay
                isLoading={state.isLoading}
                message={state.loadingMessage}
                elapsedTime={state.elapsedTime}
            />
        </div>
    );
};

export default App;
