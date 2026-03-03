import React, { useState } from 'react';

interface SuccessPanelProps {
    projectName: string;
    onFix: (feedback: string) => Promise<void>;
    onValidate: () => void;
    onNewVideo: () => void;
    isLoading: boolean;
    elapsedTime: number;
}

export const SuccessPanel: React.FC<SuccessPanelProps> = ({
    projectName,
    onFix,
    onValidate,
    onNewVideo,
    isLoading,
    elapsedTime,
}) => {
    const [feedback, setFeedback] = useState('');
    const [fixStatus, setFixStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [fixMessage, setFixMessage] = useState('');

    const formatTime = (seconds: number): string => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
    };

    const handleFix = async () => {
        if (!feedback.trim()) {
            setFixStatus('error');
            setFixMessage('Please describe the issue or change you want');
            return;
        }

        setFixStatus('idle');
        setFixMessage('');

        try {
            await onFix(feedback);
            setFixStatus('success');
            setFixMessage('Fix applied successfully! Refresh Remotion Studio to see changes.');
            setFeedback('');
        } catch (err: any) {
            setFixStatus('error');
            setFixMessage(err.message);
        }
    };

    const remotionUrl = `http://localhost:3000/${projectName}`;

    return (
        <div className="success-panel">
            <div className="success-header">
                <div className="success-icon">✓</div>
                <h2>Video Generated!</h2>
                <p className="project-name">{projectName}</p>
            </div>

            <div className="success-actions">
                <a
                    href={remotionUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="action-card primary"
                >
                    <span className="action-icon">▶</span>
                    <div className="action-text">
                        <strong>Open in Remotion Studio</strong>
                        <span>Preview and render your video</span>
                    </div>
                </a>

                <button className="action-card" onClick={onValidate}>
                    <span className="action-icon">☑</span>
                    <div className="action-text">
                        <strong>Run Validation</strong>
                        <span>Check code against checklist</span>
                    </div>
                </button>

                <button className="action-card" onClick={onNewVideo}>
                    <span className="action-icon">+</span>
                    <div className="action-text">
                        <strong>Create New Video</strong>
                        <span>Start a fresh project</span>
                    </div>
                </button>
            </div>

            <div className="fix-section">
                <h3>Fix with Claude</h3>
                <p>Describe any changes or issues you want fixed</p>

                <textarea
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="e.g., Make the SVG animations larger, change the headline color to blue..."
                    rows={4}
                    disabled={isLoading}
                />

                {fixStatus !== 'idle' && (
                    <div className={`fix-message ${fixStatus}`}>
                        {fixMessage}
                    </div>
                )}

                <button
                    className="submit-button"
                    onClick={handleFix}
                    disabled={isLoading || !feedback.trim()}
                >
                    {isLoading ? (
                        <>
                            <span className="spinner" />
                            Fixing... ({formatTime(elapsedTime)})
                        </>
                    ) : (
                        'Fix with Claude →'
                    )}
                </button>

                {isLoading && (
                    <p className="loading-hint">
                        Claude is making targeted fixes to your video code. A backup is created automatically.
                    </p>
                )}
            </div>
        </div>
    );
};
