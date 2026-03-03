import React, { useState } from 'react';

interface InputStepProps {
    onSubmit: (brandName: string, websiteUrl: string) => Promise<void>;
    isLoading: boolean;
}

export const InputStep: React.FC<InputStepProps> = ({ onSubmit, isLoading }) => {
    const [brandName, setBrandName] = useState('');
    const [websiteUrl, setWebsiteUrl] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!brandName.trim()) {
            setError('Please enter a brand name');
            return;
        }

        if (!websiteUrl.trim()) {
            setError('Please enter a website URL');
            return;
        }

        // Validate URL format
        let url = websiteUrl.trim();
        if (!url.startsWith('http://') && !url.startsWith('https://')) {
            url = 'https://' + url;
        }

        try {
            await onSubmit(brandName.trim(), url);
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <div className="input-step">
            <div className="step-header">
                <h2>Create Your Video</h2>
                <p>Enter the brand details to generate a premium SaaS launch video</p>
            </div>

            <form onSubmit={handleSubmit} className="input-form">
                <div className="form-group">
                    <label htmlFor="brandName">Brand Name</label>
                    <input
                        id="brandName"
                        type="text"
                        value={brandName}
                        onChange={(e) => setBrandName(e.target.value)}
                        placeholder="e.g., Superlinks"
                        disabled={isLoading}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="websiteUrl">Website URL</label>
                    <input
                        id="websiteUrl"
                        type="text"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        placeholder="e.g., superlinks.ai"
                        disabled={isLoading}
                    />
                </div>

                {error && (
                    <div className="form-error">{error}</div>
                )}

                <button
                    type="submit"
                    className="submit-button"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <span className="spinner" />
                            Analyzing...
                        </>
                    ) : (
                        'Start Generation →'
                    )}
                </button>
            </form>
        </div>
    );
};
