/**
 * CareersSection Component
 * Open positions at CareerForge AI
 */
'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, Briefcase, Clock, DollarSign, ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { careersAPI } from '@/services/api';

const defaultCareers = [
    {
        id: '1',
        title: 'Senior Full Stack Engineer',
        department: 'Engineering',
        location: 'Remote',
        type: 'Full-time',
        salary: '$150k - $200k',
        description: 'Build the future of AI-powered career tools with our talented engineering team.',
    },
    {
        id: '2',
        title: 'Machine Learning Engineer',
        department: 'AI/ML',
        location: 'San Francisco, CA',
        type: 'Full-time',
        salary: '$170k - $220k',
        description: 'Develop cutting-edge ML models for resume analysis and job matching.',
    },
    {
        id: '3',
        title: 'Product Designer',
        department: 'Design',
        location: 'New York, NY',
        type: 'Full-time',
        salary: '$120k - $160k',
        description: 'Create beautiful, intuitive experiences that help millions land their dream jobs.',
    },
    {
        id: '4',
        title: 'Content Marketing Manager',
        department: 'Marketing',
        location: 'Remote',
        type: 'Full-time',
        salary: '$90k - $120k',
        description: 'Lead our content strategy and help job seekers succeed with expert career advice.',
    },
];

export function CareersSection() {
    const [careers, setCareers] = useState(defaultCareers);

    useEffect(() => {
        careersAPI.getAll()
            .then(data => {
                if (data && data.length > 0) {
                    setCareers(data);
                }
            })
            .catch(() => {});
    }, []);

    return (
        <section id="careers-section" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 bg-green-100 text-green-600 rounded-full text-sm font-medium mb-4">
            Careers
          </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Join Our Mission
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Help us transform how people find their dream careers. We're always looking for talented individuals.
                    </p>
                </div>

                {/* Jobs List */}
                <div className="space-y-4 max-w-4xl mx-auto">
                    {careers.map(job => (
                        <Card key={job.id} hover>
                            <CardContent className="p-6">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        {job.department}
                      </span>
                                        </div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{job.title}</h3>
                                        <p className="text-gray-600 mb-3">{job.description}</p>
                                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" /> {job.location}
                      </span>
                                            <span className="flex items-center gap-1">
                        <Briefcase className="w-4 h-4" /> {job.type}
                      </span>
                                            <span className="flex items-center gap-1">
                        <DollarSign className="w-4 h-4" /> {job.salary}
                      </span>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm">
                                        Apply Now
                                        <ArrowRight className="w-4 h-4 ml-2" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* CTA */}
                <div className="text-center mt-10">
                    <p className="text-gray-600 mb-4">Don't see a role that fits? We're always looking for great talent.</p>
                    <Button variant="secondary">
                        Send General Application
                    </Button>
                </div>
            </div>
        </section>
    );
}

export default CareersSection;
