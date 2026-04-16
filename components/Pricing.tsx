'use client';

import { useState } from 'react';

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: 'Starter',
      monthlyPrice: 0,
      annualPrice: 0,
      description: 'Perfect for small teams and side projects.',
      features: [
        'Up to 5 users',
        '3 projects',
        'Basic analytics',
        '1 GB storage',
        'Community support',
      ],
      notIncluded: ['CI/CD automation', 'SSO & SAML', 'AI insights', 'Priority support'],
      cta: 'Start for Free',
      highlight: false,
    },
    {
      name: 'Pro',
      monthlyPrice: 49,
      annualPrice: 39,
      description: 'For growing teams who need more power.',
      features: [
        'Up to 25 users',
        'Unlimited projects',
        'Advanced analytics',
        '50 GB storage',
        'CI/CD automation',
        'Priority support',
        'API access',
      ],
      notIncluded: ['SSO & SAML', 'AI insights'],
      cta: 'Start Pro Trial',
      highlight: true,
    },
    {
      name: 'Enterprise',
      monthlyPrice: 149,
      annualPrice: 119,
      description: 'For large teams with advanced security needs.',
      features: [
        'Unlimited users',
        'Unlimited projects',
        'AI-powered insights',
        'Unlimited storage',
        'CI/CD automation',
        'SSO & SAML',
        'Dedicated support',
        'Custom integrations',
      ],
      notIncluded: [],
      cta: 'Contact Sales',
      highlight: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-950/60 border border-blue-500/30 rounded-full px-4 py-1.5 mb-4">
            <span className="text-blue-300 text-sm font-medium">Pricing</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Simple, transparent pricing</h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            No hidden fees. No surprises. Cancel anytime.
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`text-sm font-medium ${!annual ? 'text-white' : 'text-gray-500'}`}>Monthly</span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${
                annual ? 'bg-blue-600' : 'bg-gray-700'
              }`}
              aria-label="Toggle annual billing"
            >
              <div
                className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-200 ${
                  annual ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${annual ? 'text-white' : 'text-gray-500'}`}>
              Annual
              <span className="ml-2 bg-green-900/50 text-green-400 text-xs px-2 py-0.5 rounded-full">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 flex flex-col ${
                plan.highlight
                  ? 'bg-blue-600/10 border-2 border-blue-500 shadow-xl shadow-blue-500/10'
                  : 'bg-gray-900/60 border border-gray-800'
              }`}
            >
              {plan.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-blue-600 text-white text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-gray-400 text-sm">{plan.description}</p>
              </div>

              <div className="mb-6">
                <div className="flex items-end gap-1">
                  <span className="text-4xl font-extrabold text-white">
                    ${annual ? plan.annualPrice : plan.monthlyPrice}
                  </span>
                  {(plan.annualPrice > 0 || plan.monthlyPrice > 0) && (
                    <span className="text-gray-400 text-sm mb-1">/mo</span>
                  )}
                </div>
                {annual && plan.annualPrice > 0 && (
                  <p className="text-gray-500 text-xs mt-1">Billed annually</p>
                )}
              </div>

              <a
                href="#"
                className={`block text-center font-semibold py-3 px-6 rounded-xl mb-8 transition-all duration-200 ${
                  plan.highlight
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30'
                    : 'bg-gray-800 hover:bg-gray-700 text-white border border-gray-700'
                }`}
              >
                {plan.cta}
              </a>

              <div className="flex-1 space-y-3">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <svg className="w-4 h-4 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </div>
                ))}
                {plan.notIncluded.map((feature) => (
                  <div key={feature} className="flex items-center gap-3 opacity-40">
                    <svg className="w-4 h-4 text-gray-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    <span className="text-gray-500 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Enterprise note */}
        <p className="text-center text-gray-500 text-sm mt-8">
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}
