import React from 'react';
import type { Step } from '../types';

interface ProgressBarProps {
    steps: Step[];
    currentStep: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ steps, currentStep }) => {
    const completedSteps = steps.filter(s => s.status === 'complete').length;
    const progress = (completedSteps / steps.length) * 100;

    return (
        <div className="progress-container">
            <div className="progress-header">
                <span className="progress-label">BUILD IN PROGRESS</span>
                <span className="progress-percent">{Math.round(progress)}%</span>
            </div>

            <div className="progress-bar">
                <div
                    className="progress-fill"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <div className="progress-steps">
                {steps.map((step, index) => (
                    <div
                        key={step.id}
                        className={`progress-step ${step.status}`}
                    >
                        <div className="step-icon">
                            {step.status === 'complete' && '✓'}
                            {step.status === 'active' && <span className="spinner-small" />}
                            {step.status === 'error' && '!'}
                            {step.status === 'pending' && (index + 1)}
                        </div>
                        <span className="step-label">{step.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
