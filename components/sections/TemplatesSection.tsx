/**
 * TemplatesSection Component
 * Resume template showcase
 */
'use client';

import React, { useState, useEffect } from 'react';
import { FileText, Download, Eye, Star } from 'lucide-react';
import { Card, CardContent } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { templatesAPI } from '@/services/api';

// Default templates if API fails
const defaultTemplates = [
    {
        id: '1',
        name: 'Professional',
        description: 'Clean and modern design perfect for corporate roles',
        category: 'Business',
        downloads: 15420,
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=400&h=500&fit=crop',
    },
    {
        id: '2',
        name: 'Creative',
        description: 'Stand out with a unique design for creative industries',
        category: 'Design',
        downloads: 12350,
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=400&h=500&fit=crop',
    },
    {
        id: '3',
        name: 'Executive',
        description: 'Sophisticated template for senior-level positions',
        category: 'Executive',
        downloads: 8920,
        rating: 4.7,
        image: 'https://images.unsplash.com/photo-1601132359864-c974e79890ac?w=400&h=500&fit=crop',
    },
    {
        id: '4',
        name: 'Tech',
        description: 'Optimized for software engineers and tech roles',
        category: 'Technology',
        downloads: 21500,
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1544717297-fa95b6ee9643?w=400&h=500&fit=crop',
    },
];

export function TemplatesSection() {
    const [templates, setTemplates] = useState(defaultTemplates);
    const [selectedCategory, setSelectedCategory] = useState('All');

    useEffect(() => {
        // Try to fetch templates from API
        templatesAPI.getAll()
            .then(data => {
                if (data && data.length > 0) {
                    setTemplates(data);
                }
            })
            .catch(() => {
                // Use default templates on error
            });
    }, []);

    const categories = ['All', ...new Set(templates.map(t => t.category))];
    const filteredTemplates = selectedCategory === 'All'
        ? templates
        : templates.filter(t => t.category === selectedCategory);

    return (
        <section id="templates-section" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 bg-purple-100 text-purple-600 rounded-full text-sm font-medium mb-4">
            Resume Templates
          </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Professional Templates for Every Career
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Choose from our collection of ATS-optimized templates designed by hiring experts.
                    </p>
                </div>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-2 mb-10">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setSelectedCategory(category)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                selectedCategory === category
                                    ? 'bg-blue-600 text-white'
                                    : 'bg-white text-gray-600 hover:bg-gray-100'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Templates Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredTemplates.map(template => (
                        <Card key={template.id} hover className="group overflow-hidden">
                            <div className="relative aspect-[3/4] bg-gray-100 overflow-hidden">
                                <img
                                    src={template.image}
                                    alt={template.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-4 gap-2">
                                    <Button variant="secondary" size="sm">
                                        <Eye className="w-4 h-4 mr-1" /> Preview
                                    </Button>
                                    <Button variant="primary" size="sm">
                                        <Download className="w-4 h-4 mr-1" /> Use
                                    </Button>
                                </div>
                            </div>
                            <CardContent className="p-4">
                                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                    {template.category}
                  </span>
                                    <div className="flex items-center text-yellow-500">
                                        <Star className="w-4 h-4 fill-current" />
                                        <span className="text-sm ml-1 text-gray-600">{template.rating}</span>
                                    </div>
                                </div>
                                <h3 className="font-semibold text-gray-900">{template.name}</h3>
                                <p className="text-sm text-gray-500 mt-1">{template.description}</p>
                                <p className="text-xs text-gray-400 mt-2">
                                    <Download className="w-3 h-3 inline mr-1" />
                                    {template.downloads?.toLocaleString()} downloads
                                </p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default TemplatesSection;
