export default function CTA() {
  return (
    <section className="py-24 bg-gray-900/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-gradient-to-br from-blue-900/40 via-gray-900 to-violet-900/40 border border-blue-500/20 rounded-3xl p-12 sm:p-16 text-center overflow-hidden">
          {/* Background glows */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-600/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-violet-600/20 rounded-full blur-3xl" />

          <div className="relative z-10">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
              Ready to ship faster?
            </h2>
            <p className="text-gray-400 text-xl max-w-xl mx-auto mb-10">
              Join over 10,000 teams already using Nexus to build and deploy with confidence.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#pricing"
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-semibold text-lg px-10 py-4 rounded-xl transition-all duration-200 shadow-lg shadow-blue-600/30 hover:shadow-blue-500/40 hover:-translate-y-0.5"
              >
                Start for Free
              </a>
              <a
                href="#"
                className="w-full sm:w-auto bg-gray-800/60 hover:bg-gray-700/60 border border-gray-700 text-white font-semibold text-lg px-10 py-4 rounded-xl transition-all duration-200 hover:-translate-y-0.5"
              >
                Book a Demo
              </a>
            </div>

            <p className="text-gray-500 text-sm mt-6">No credit card required &bull; 14-day free trial &bull; Cancel anytime</p>
          </div>
        </div>
      </div>
    </section>
  );
}
