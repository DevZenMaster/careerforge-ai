/**
 * PricingSection Component
 * Pricing plans display
 */
import React from 'react';
import { Check, Sparkles, Zap, Crown } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { Card, CardContent } from '@/components/common/Card';

const plans = [
    {
        name: 'Free',
        icon: Zap,
        price: '$0',
        period: 'forever',
        description: 'Get started with basic features',
        features: [
            '3 Resume analyses per month',
            '1 Basic template',
            'ATS score check',
            'Email support',
        ],
        cta: 'Get Started',
        variant: 'outline' as const,
        popular: false,
    },
    {
        name: 'Pro',
        icon: Sparkles,
        price: '$19',
        period: 'per month',
        description: 'Perfect for active job seekers',
        features: [
            'Unlimited resume analyses',
            'All premium templates',
            'AI-powered job matching',
            'Priority support',
            'Cover letter generator',
            'LinkedIn optimization',
        ],
        cta: 'Start Free Trial',
        variant: 'primary' as const,
        popular: true,
    },
    {
        name: 'Enterprise',
        icon: Crown,
        price: '$49',
        period: 'per month',
        description: 'For teams and organizations',
        features: [
            'Everything in Pro',
            'Team management',
            'Custom templates',
            'API access',
            'Dedicated account manager',
            'Custom integrations',
            'Analytics dashboard',
        ],
        cta: 'Contact Sales',
        variant: 'outline' as const,
        popular: false,
    },
];

export function PricingSection() {
    return (
        <section id="pricing" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-yellow-100 text-yellow-600 rounded-full text-sm font-medium mb-4">
            Pricing
          </span>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Choose the plan that fits your needs
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Start free and upgrade as you grow. All plans include our core AI features.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {plans.map((plan, index) => (
                        <Card
                            key={index}
                            className={`relative ${
                                plan.popular
                                    ? 'border-2 border-blue-500 scale-105 shadow-xl'
                                    : 'border border-gray-200'
                            }`}
                        >
                            {plan.popular && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-blue-600 text-white text-sm font-medium px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                                </div>
                            )}
                            <CardContent className="p-8">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                                        plan.popular ? 'bg-blue-100' : 'bg-gray-100'
                                    }`}>
                                        <plan.icon className={`w-5 h-5 ${
                                            plan.popular ? 'text-blue-600' : 'text-gray-600'
                                        }`} />
                                    </div>
                                    <h3 className="text-xl font-semibold text-gray-900">{plan.name}</h3>
                                </div>

                                <div className="mb-4">
                                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                                    <span className="text-gray-500 ml-2">/{plan.period}</span>
                                </div>

                                <p className="text-gray-600 mb-6">{plan.description}</p>

                                <ul className="space-y-3 mb-8">
                                    {plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-center gap-2">
                                            <Check className={`w-5 h-5 ${
                                                plan.popular ? 'text-blue-600' : 'text-green-500'
                                            }`} />
                                            <span className="text-gray-700">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <Button
                                    variant={plan.variant}
                                    className="w-full"
                                    size="lg"
                                >
                                    {plan.cta}
                                </Button>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default PricingSection;
