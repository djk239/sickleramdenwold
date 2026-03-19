const pillars = [
  {
    icon: '🏘️',
    title: 'Community First',
    desc: 'Every decision we make starts with asking: how does this serve the people of Lindenwold?',
  },
  {
    icon: '🗳️',
    title: 'Civic Engagement',
    desc: "We believe a healthy democracy depends on informed, active participation from every resident.",
  },
  {
    icon: '💼',
    title: 'Local Economy',
    desc: 'Supporting small businesses and working families who make Lindenwold thrive.',
  },
  {
    icon: '🤝',
    title: 'Inclusive Service',
    desc: 'Every neighbor — regardless of background — deserves a seat at the table and a voice in government.',
  },
]

export default function Mission() {
  return (
    <section className="py-24 lg:py-28 bg-navy-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="w-10 h-px bg-gold-500 block" />
            <span className="text-gold-600 text-xs tracking-[0.3em] uppercase font-medium">
              What We Stand For
            </span>
            <span className="w-10 h-px bg-gold-500 block" />
          </div>
          <h2 className="font-display text-navy-900 text-4xl lg:text-5xl font-bold leading-tight mb-4">
            Our Commitment to Lindenwold
          </h2>
          <p className="text-navy-500 leading-relaxed">
            The Lindenwold Democrat Club has been working for residents since 2018 — grassroots, local, and accountable to you.
          </p>
        </div>

        {/* Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className="bg-white rounded-2xl p-6 border border-navy-100 hover:border-gold-300 hover:shadow-md hover:shadow-gold-100 transition-all duration-300 group"
            >
              <div className="text-3xl mb-4">{p.icon}</div>
              <h3 className="font-display text-navy-900 text-lg font-bold mb-2 group-hover:text-navy-800">
                {p.title}
              </h3>
              <p className="text-navy-500 text-sm leading-relaxed">{p.desc}</p>
              <div className="mt-4 h-0.5 bg-gold-400/0 group-hover:bg-gold-400/60 rounded transition-all duration-300 w-8" />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
