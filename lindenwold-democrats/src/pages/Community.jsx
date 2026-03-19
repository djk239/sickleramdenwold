import SmallBusiness from '../components/SmallBusiness'

const events = [
  {
    date: 'Oct 2024',
    title: 'Community Food Drive',
    desc: 'Members volunteered to collect and distribute donated food across Lindenwold.',
    tag: 'Volunteer',
  },
  {
    date: 'Sep 2024',
    title: 'Walk to Defeat ALS',
    desc: "Ray and club members participated in the annual ALS walk in honor of those affected.",
    tag: 'Charity',
  },
  {
    date: 'Aug 2024',
    title: 'Prodigy Games 1-Year Anniversary',
    desc: 'We celebrated alongside local business Prodigy Games LLP on their milestone anniversary.',
    tag: 'Small Business',
  },
  {
    date: 'Jul 2024',
    title: 'Lindenwold Cleanup Day',
    desc: 'Volunteers hit the streets to clean up parks and public spaces throughout the borough.',
    tag: 'Community',
  },
]

export default function Community() {
  return (
    <main className="pt-20">
      <div className="bg-navy-950 py-20 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-3">
            <span className="w-8 h-px bg-gold-500" />
            <span className="text-gold-400 text-xs tracking-widest uppercase">In the Community</span>
          </div>
          <h1 className="font-display text-white text-4xl lg:text-5xl font-bold">Past Events</h1>
          <p className="text-navy-300 mt-3 max-w-md">
            A look at the community work and events the Lindenwold Democrats have been part of.
          </p>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-5 max-w-3xl">
            {events.map((ev) => (
              <div
                key={ev.title}
                className="flex gap-6 p-6 rounded-2xl border border-navy-100 hover:border-gold-200 hover:shadow-sm transition-all group"
              >
                <div className="flex-shrink-0 w-20 text-center">
                  <p className="text-gold-600 font-bold text-xs uppercase tracking-wide">{ev.date}</p>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1.5">
                    <h3 className="font-display text-navy-900 font-bold text-lg">{ev.title}</h3>
                    <span className="px-2 py-0.5 bg-navy-50 text-navy-500 text-xs rounded font-medium">{ev.tag}</span>
                  </div>
                  <p className="text-navy-500 text-sm leading-relaxed">{ev.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SmallBusiness />
    </main>
  )
}
