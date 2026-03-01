/**
 * JobMatchSection Component
 * AI-powered job matching interface
 */
'use client';

import React, { useState } from 'react';
import { Target, Upload, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Card, CardContent, CardHeader } from '@/components/common/Card';
import { jobMatchAPI } from '@/services/api';

export function JobMatchSection() {
    const [resumeText, setResumeText] = useState('');
    const [jobDescription, setJobDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<{
        score: number;
        feedback: string;
        improvements: string[];
    } | null>(null);
    const [error, setError] = useState('');

    const handleAnalyze = async () => {
        if (!resumeText.trim() || !jobDescription.trim()) {
            setError('Please enter both resume text and job description');
            return;
        }

        setLoading(true);
        setError('');
        setResult(null);

        try {
            const data = await jobMatchAPI.getATSScore(resumeText, jobDescription);
            setResult(data);
        } catch (err: any) {
            setError(err.message || 'Failed to analyze. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section id="job-match-section" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium mb-4">
            AI Job Matching
          </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Get Your ATS Compatibility Score
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Paste your resume and job description to get instant AI-powered analysis
                        and improvement suggestions.
                    </p>
                </div>

                {/* Main Content */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Input Section */}
                    <div className="space-y-6">
                        <Card>
                            <CardHeader>
                                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                                    <Upload className="w-5 h-5 text-blue-600" />
                                    Your Resume
                                </h3>
                            </CardHeader>
                            <CardContent>
                <textarea
                    value={resumeText}
                    onChange={(e) => setResumeText(e.target.value)}
                    placeholder="Paste your resume text here..."
                    className="w-full h-48 p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
                            </CardContent>
                        </Card>

                        <Card>
                            <CardHeader>
                                <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                                    <Target className="w-5 h-5 text-green-600" />
                                    Job Description
                                </h3>
                            </CardHeader>
                            <CardContent>
                <textarea
                    value={jobDescription}
                    onChange={(e) => setJobDescription(e.target.value)}
                    placeholder="Paste the job description here..."
                    className="w-full h-48 p-4 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
                            </CardContent>
                        </Card>

                        <Button
                            onClick={handleAnalyze}
                            loading={loading}
                            className="w-full"
                            size="lg"
                        >
                            {loading ? 'Analyzing...' : 'Analyze Match'}
                        </Button>

                        {error && (
                            <div className="flex items-center gap-2 p-4 bg-red-50 text-red-600 rounded-lg">
                                <AlertCircle className="w-5 h-5" />
                                {error}
                            </div>
                        )}
                    </div>

                    {/* Results Section */}
                    <div>
                        <Card className={result ? 'border-2 border-blue-500' : ''}>
                            <CardHeader>
                                <h3 className="font-semibold text-gray-900">Analysis Results</h3>
                            </CardHeader>
                            <CardContent>
                                {loading ? (
                                    <div className="flex flex-col items-center justify-center py-12">
                                        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mb-4" />
                                        <p className="text-gray-600">AI is analyzing your resume...</p>
                                    </div>
                                ) : result ? (
                                    <div className="space-y-6">
                                        {/* Score */}
                                        <div className="text-center">
                                            <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 mb-4">
                                                <span className="text-4xl font-bold text-white">{result.score}%</span>
                                            </div>
                                            <p className="text-lg font-medium text-gray-900">ATS Compatibility Score</p>
                                        </div>

                                        {/* Feedback */}
                                        <div className="p-4 bg-blue-50 rounded-lg">
                                            <h4 className="font-medium text-gray-900 mb-2">AI Feedback</h4>
                                            <p className="text-gray-700">{result.feedback}</p>
                                        </div>

                                        {/* Improvements */}
                                        <div>
                                            <h4 className="font-medium text-gray-900 mb-3">Suggested Improvements</h4>
                                            <ul className="space-y-2">
                                                {result.improvements.map((improvement, index) => (
                                                    <li key={index} className="flex items-start gap-2">
                                                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                                        <span className="text-gray-700">{improvement}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="text-center py-12 text-gray-500">
                                        <Target className="w-16 h-16 mx-auto mb-4 opacity-20" />
                                        <p>Enter your resume and job description, then click "Analyze Match" to get your score.</p>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default JobMatchSection;
