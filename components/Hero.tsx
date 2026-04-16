'use client';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950" />

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-600/20 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-2xl" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(rgba(59,130,246,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-blue-950/60 border border-blue-500/30 rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
          <span className="text-blue-300 text-sm font-medium">Now in Public Beta — Join 10,000+ teams</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
          Build the Future,
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-violet-400 to-blue-400 bg-clip-text text-transparent">
            Ship Faster.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl sm:text-2xl text-gray-400 max-w-3xl mx-auto mb-10 leading-relaxed">
          Nexus is the all-in-one platform that helps modern teams collaborate, automate, and ship products at the speed of thought.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="#pricing"
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-semibold text-lg px-8 py-4 rounded-xl transition-all duration-200 shadow-lg shadow-blue-600/30 hover:shadow-blue-500/40 hover:-translate-y-0.5"
          >
            Start for Free
          </a>
          <a
            href="#how-it-works"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gray-800/60 hover:bg-gray-700/60 border border-gray-700 text-white font-semibold text-lg px-8 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
          >
            <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
            Watch Demo
          </a>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12">
          {[
            { value: '10K+', label: 'Teams using Nexus' },
            { value: '99.9%', label: 'Uptime SLA' },
            { value: '3x', label: 'Faster shipping' },
            { value: '4.9/5', label: 'Average rating' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-extrabold text-white">{stat.value}</div>
              <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Hero visual */}
        <div className="mt-20 relative max-w-5xl mx-auto">
          <div className="bg-gray-900/80 border border-gray-700/50 rounded-2xl overflow-hidden shadow-2xl shadow-black/50 backdrop-blur-sm">
            {/* Fake browser bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-gray-800/80 border-b border-gray-700/50">
              <div className="w-3 h-3 bg-red-500 rounded-full" />
              <div className="w-3 h-3 bg-yellow-500 rounded-full" />
              <div className="w-3 h-3 bg-green-500 rounded-full" />
              <div className="flex-1 mx-4 bg-gray-700/50 rounded-md h-6 flex items-center px-3">
                <span className="text-gray-400 text-xs">app.nexus.io/dashboard</span>
              </div>
            </div>
            {/* Dashboard preview */}
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Sidebar */}
              <div className="hidden md:block bg-gray-800/50 rounded-xl p-4 space-y-3">
                {['Dashboard', 'Projects', 'Analytics', 'Team', 'Settings'].map((item, i) => (
                  <div
                    key={item}
                    className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${
                      i === 0 ? 'bg-blue-600/30 text-blue-300' : 'text-gray-500'
                    }`}
                  >
                    <div className="w-4 h-4 bg-current rounded opacity-60" />
                    {item}
                  </div>
                ))}
              </div>
              {/* Main content */}
              <div className="md:col-span-2 space-y-4">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { label: 'Active Projects', value: '24', color: 'blue' },
                    { label: 'Tasks Done', value: '1,284', color: 'violet' },
                    { label: 'Team Members', value: '48', color: 'green' },
                  ].map((card) => (
                    <div key={card.label} className="bg-gray-800/50 rounded-xl p-3">
                      <div className="text-gray-500 text-xs mb-1">{card.label}</div>
                      <div
                        className={`text-xl font-bold ${
                          card.color === 'blue'
                            ? 'text-blue-400'
                            : card.color === 'violet'
                            ? 'text-violet-400'
                            : 'text-green-400'
                        }`}
                      >
                        {card.value}
                      </div>
                    </div>
                  ))}
                </div>
                {/* Chart mockup */}
                <div className="bg-gray-800/50 rounded-xl p-4">
                  <div className="text-gray-400 text-sm mb-3 font-medium">Team Velocity</div>
                  <div className="flex items-end gap-2 h-24">
                    {[40, 65, 50, 80, 60, 90, 75, 95, 70, 100, 85, 110].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-gradient-to-t from-blue-600 to-violet-500 rounded-t opacity-80"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Glow under card */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-blue-600/20 blur-2xl rounded-full" />
        </div>
      </div>
    </section>
  );
}
