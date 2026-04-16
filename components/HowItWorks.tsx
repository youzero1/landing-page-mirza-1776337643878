export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Connect your stack',
      description:
        'Integrate with your existing tools — GitHub, Jira, Slack, Figma, and 100+ more — in just a few clicks. No migrations needed.',
      visual: (
        <div className="grid grid-cols-3 gap-3">
          {['GitHub', 'Slack', 'Figma', 'Jira', 'Notion', 'Linear'].map((tool) => (
            <div key={tool} className="bg-gray-700/50 rounded-lg p-3 flex items-center justify-center text-xs text-gray-300 font-medium">
              {tool}
            </div>
          ))}
        </div>
      ),
    },
    {
      number: '02',
      title: 'Set up your workflows',
      description:
        'Use our visual workflow builder to automate repetitive tasks, set up approval chains, and create custom rules for your team.',
      visual: (
        <div className="space-y-3">
          {[
            { from: 'Code pushed', to: 'Run tests', color: 'blue' },
            { from: 'Tests pass', to: 'Deploy staging', color: 'violet' },
            { from: 'Review approved', to: 'Deploy prod', color: 'green' },
          ].map((flow) => (
            <div key={flow.from} className="flex items-center gap-2 text-sm">
              <div className="bg-gray-700/50 rounded-lg px-3 py-1.5 text-gray-300">{flow.from}</div>
              <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <div
                className={`rounded-lg px-3 py-1.5 text-sm ${
                  flow.color === 'blue'
                    ? 'bg-blue-900/50 text-blue-300'
                    : flow.color === 'violet'
                    ? 'bg-violet-900/50 text-violet-300'
                    : 'bg-green-900/50 text-green-300'
                }`}
              >
                {flow.to}
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      number: '03',
      title: 'Ship with confidence',
      description:
        'Monitor deployments in real-time, catch issues before they hit production, and roll back in seconds if something goes wrong.',
      visual: (
        <div className="space-y-2">
          {[
            { label: 'Build', status: 'success', time: '1m 24s' },
            { label: 'Test Suite', status: 'success', time: '3m 12s' },
            { label: 'Deploy', status: 'running', time: '...' },
            { label: 'Health Check', status: 'pending', time: '--' },
          ].map((step) => (
            <div key={step.label} className="flex items-center gap-3 bg-gray-700/30 rounded-lg px-3 py-2">
              <div
                className={`w-2 h-2 rounded-full ${
                  step.status === 'success'
                    ? 'bg-green-400'
                    : step.status === 'running'
                    ? 'bg-blue-400 animate-pulse'
                    : 'bg-gray-500'
                }`}
              />
              <span className="text-gray-300 text-sm flex-1">{step.label}</span>
              <span className="text-gray-500 text-xs">{step.time}</span>
            </div>
          ))}
        </div>
      ),
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-gray-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-950/60 border border-blue-500/30 rounded-full px-4 py-1.5 mb-4">
            <span className="text-blue-300 text-sm font-medium">How it Works</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Up and running in minutes</h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            No complex setup or migrations. Nexus fits into your existing workflow from day one.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className={`flex flex-col ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'
              } gap-8 lg:gap-16 items-center`}
            >
              {/* Text */}
              <div className="flex-1">
                <div className="text-blue-500 text-6xl font-black opacity-30 mb-3">{step.number}</div>
                <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                <p className="text-gray-400 text-lg leading-relaxed">{step.description}</p>
              </div>
              {/* Visual */}
              <div className="flex-1 w-full">
                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 shadow-xl">
                  {step.visual}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
