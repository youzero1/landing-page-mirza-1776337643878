'use client';

import { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: 'Is there a free trial available?',
      answer:
        'Yes! All paid plans come with a 14-day free trial, no credit card required. You can explore all features before committing.',
    },
    {
      question: 'Can I switch plans later?',
      answer:
        'Absolutely. You can upgrade or downgrade your plan at any time. Upgrades take effect immediately and downgrades at the end of your billing cycle.',
    },
    {
      question: 'How does the team pricing work?',
      answer:
        'Pricing is per workspace, not per user (beyond the included limits). The Pro plan includes up to 25 users, and Enterprise is unlimited.',
    },
    {
      question: 'What integrations do you support?',
      answer:
        'Nexus integrates with GitHub, GitLab, Bitbucket, Jira, Linear, Slack, Figma, Notion, and 100+ more tools via our REST API and webhooks.',
    },
    {
      question: 'Is my data secure?',
      answer:
        'Security is our top priority. We are SOC 2 Type II certified, use AES-256 encryption at rest and TLS in transit, and undergo annual third-party security audits.',
    },
    {
      question: 'Can I self-host Nexus?',
      answer:
        'Self-hosting is available on our Enterprise plan. Contact our sales team for details on deployment options, including on-premise and private cloud setups.',
    },
  ];

  return (
    <section id="faq" className="py-24 bg-gray-950">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-950/60 border border-blue-500/30 rounded-full px-4 py-1.5 mb-4">
            <span className="text-blue-300 text-sm font-medium">FAQ</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Frequently asked questions</h2>
          <p className="text-gray-400 text-xl">
            Have more questions? <a href="#" className="text-blue-400 hover:text-blue-300 underline underline-offset-2">Chat with our team</a>.
          </p>
        </div>

        {/* FAQ items */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-900/60 border border-gray-800 rounded-2xl overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-white font-semibold text-sm sm:text-base pr-4">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-45' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <p className="text-gray-400 text-sm leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
