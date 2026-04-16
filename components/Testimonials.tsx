export default function Testimonials() {
  const testimonials = [
    {
      quote:
        "Nexus cut our release cycle from two weeks to two days. The automation alone saved us 20+ hours per week across the team.",
      author: 'Sarah Chen',
      role: 'CTO at Luminary',
      avatar: 'SC',
      avatarColor: 'from-blue-500 to-violet-500',
    },
    {
      quote:
        "We evaluated 6 platforms before choosing Nexus. The collaboration features and the analytics are genuinely best-in-class.",
      author: 'Marcus Williams',
      role: 'VP Engineering at Dataflow',
      avatar: 'MW',
      avatarColor: 'from-green-500 to-cyan-500',
    },
    {
      quote:
        "The onboarding was seamless. Our team of 40 engineers was fully productive on Nexus within the first week.",
      author: 'Priya Patel',
      role: 'Head of Product at Rocket',
      avatar: 'PP',
      avatarColor: 'from-orange-500 to-pink-500',
    },
    {
      quote:
        "Our deployment confidence has never been higher. The rollback feature alone has saved us from multiple incidents.",
      author: 'James Torres',
      role: 'Lead DevOps at Meridian',
      avatar: 'JT',
      avatarColor: 'from-violet-500 to-pink-500',
    },
    {
      quote:
        "Nexus AI insights have helped us identify three major bottlenecks we didn't even know existed. Game changer.",
      author: 'Elena Rossi',
      role: 'Engineering Manager at Pulse',
      avatar: 'ER',
      avatarColor: 'from-cyan-500 to-blue-500',
    },
    {
      quote:
        "The pricing is incredibly fair for what you get. We replaced four separate tools with Nexus and saved money doing it.",
      author: 'David Kim',
      role: 'Founder at Stackflow',
      avatar: 'DK',
      avatarColor: 'from-pink-500 to-red-500',
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-950/60 border border-blue-500/30 rounded-full px-4 py-1.5 mb-4">
            <span className="text-blue-300 text-sm font-medium">Testimonials</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Loved by engineering teams
          </h2>
          <p className="text-gray-400 text-xl max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what real teams have to say.
          </p>
        </div>

        {/* Stars */}
        <div className="flex items-center justify-center gap-1 mb-12">
          {Array.from({ length: 5 }).map((_, i) => (
            <svg key={i} className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
          <span className="ml-2 text-gray-400 text-sm">4.9/5 from 2,000+ reviews</span>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 hover:border-gray-700 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              {/* Quote */}
              <p className="text-gray-300 text-sm leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{t.author}</div>
                  <div className="text-gray-500 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
