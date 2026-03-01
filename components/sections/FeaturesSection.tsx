/**
 * FeaturesSection Component
 * Showcases AI-powered features
 */
import React from 'react';
import { FileCheck, Target, Zap, Brain, Shield, BarChart3 } from 'lucide-react';
import { Card, CardContent } from '@/components/common/Card';

const features = [
    {
        icon: FileCheck,
        title: 'ATS Score Analysis',
        description: 'Get instant feedback on how your resume performs against Applicant Tracking Systems.',
        color: 'bg-blue-500',
    },
    {
        icon: Target,
        title: 'Smart Job Matching',
        description: 'AI-powered matching that finds the perfect job opportunities for your skills.',
        color: 'bg-green-500',
    },
    {
        icon: Brain,
        title: 'AI Resume Analysis',
        description: 'Deep learning algorithms analyze your resume and provide actionable improvements.',
        color: 'bg-purple-500',
    },
    {
        icon: Zap,
        title: 'Instant Optimization',
        description: 'One-click improvements to make your resume stand out to recruiters.',
        color: 'bg-yellow-500',
    },
    {
        icon: Shield,
        title: 'Privacy First',
        description: 'Your data is encrypted and never shared. Complete privacy guaranteed.',
        color: 'bg-red-500',
    },
    {
        icon: BarChart3,
        title: 'Analytics Dashboard',
        description: 'Track your applications, views, and success rate with detailed analytics.',
        color: 'bg-indigo-500',
    },
];

export function FeaturesSection() {
    return (
        <section id="features" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-4">
            Powerful Features
          </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Everything you need to land your dream job
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Our AI-powered platform provides comprehensive tools to optimize your resume,
                        match with perfect jobs, and accelerate your career.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <Card key={index} hover className="group">
                            <CardContent className="p-6">
                                <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <feature.icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600">
                                    {feature.description}
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FeaturesSection;
