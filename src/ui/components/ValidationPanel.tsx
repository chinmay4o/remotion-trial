import React from 'react';
import type { ValidationResult } from '../types';

interface ValidationPanelProps {
    results: ValidationResult[];
    isLoading: boolean;
    elapsedTime: number;
    onValidate: () => void;
    onContinue: () => void;
}

export const ValidationPanel: React.FC<ValidationPanelProps> = ({
    results,
    isLoading,
    elapsedTime,
    onValidate,
    onContinue,
}) => {
    const passCount = results.filter(r => r.status === 'pass').length;
    const failCount = results.filter(r => r.status === 'fail').length;
    const hasResults = results.length > 0;

    const formatTime = (seconds: number): string => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
    };

    const checklistItems = [
        'FLEXBOX layout (not absolute positioning)',
        'Equal top/bottom margins',
        'Small gap (~50px) between text and SVG',
        'Continuous frame flow (no slides)',
        'SVG animations relate to content',
        'Text animations 20-30 frames',
        'DM Sans font',
        'Title Case headlines + subtitles',
        '50s duration / 11 scenes / 1500 frames',
        'Brand colors match',
        'No emoji in SVGs',
        'Ascending interpolate() ranges',
        'No "frame - startFrame"',
    ];

    return (
        <div className="validation-panel">
            <div className="panel-header">
                <h3>Final Validation Checklist</h3>
                <span className="meta">
                    {hasResults ? `${passCount}/${results.length} passed` : '13 items'}
                </span>
            </div>

            <div className="checklist">
                {checklistItems.map((item, index) => {
                    const result = results[index];
                    const status = result?.status || 'pending';

                    return (
                        <div
                            key={index}
                            className={`checklist-item ${status}`}
                        >
                            <span className="item-icon">
                                {status === 'pass' && '✓'}
                                {status === 'fail' && '🔧'}
                                {status === 'pending' && '○'}
                            </span>
                            <span className="item-text">
                                {status === 'fail' ? `FIXED: ${item}` : item}
                            </span>
                        </div>
                    );
                })}
            </div>

            <div className="panel-actions">
                {!hasResults ? (
                    <button
                        className="submit-button"
                        onClick={onValidate}
                        disabled={isLoading}
                    >
                        {isLoading ? (
                            <>
                                <span className="spinner" />
                                Validating... ({formatTime(elapsedTime)})
                            </>
                        ) : (
                            'Validate with Claude SDK →'
                        )}
                    </button>
                ) : (
                    <button
                        className="submit-button success"
                        onClick={onContinue}
                    >
                        Continue to Success →
                    </button>
                )}

                {isLoading && (
                    <p className="loading-hint">
                        Claude is analyzing your code against the checklist. This typically takes 30-60 seconds.
                    </p>
                )}
            </div>
        </div>
    );
};
