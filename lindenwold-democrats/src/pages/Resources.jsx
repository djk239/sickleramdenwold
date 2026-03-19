import { ExternalLink } from 'lucide-react'

const sections = [
  {
    id: 'voting',
    icon: '🗳️',
    title: 'Voting Information',
    links: [
      { label: 'Register to Vote (NJ)', url: 'https://voter.svrs.nj.gov/register' },
      { label: 'Check Your Registration', url: 'https://voter.svrs.nj.gov/registration-check' },
      { label: 'Find Your Polling Place', url: 'https://www.state.nj.us/state/elections/voter-registration.shtml' },
      { label: 'NJ Division of Elections', url: 'https://www.nj.gov/state/elections/' },
    ],
  },
  {
    id: 'family',
    icon: '👨‍👩‍👧',
    title: 'Child & Family Resources',
    links: [
      { label: 'Camden County Social Services', url: 'https://www.camdencounty.com/service/human-services/' },
      { label: 'NJ Family Care (Health Insurance)', url: 'https://www.njfamilycare.org/' },
      { label: 'NJ 211 (Community Resources Hotline)', url: 'https://www.nj211.org/' },
      { label: 'Food Pantry Locator (NJ)', url: 'https://www.foodpantries.org/st/new_jersey' },
    ],
  },
  {
    id: 'council',
    icon: '🏛️',
    title: 'Town Council Meetings',
    links: [
      { label: 'Borough of Lindenwold Official Site', url: 'https://lindenwold.net/' },
      { label: 'Council Meeting Schedule', url: 'https://lindenwold.net/' },
      { label: 'Submit a Comment to Council', url: 'https://lindenwold.net/' },
    ],
  },
]

export default function Resources() {
  return (
    <main className="pt-20">
      <div className="bg-navy-950 py-20 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-3">
            <span className="w-8 h-px bg-gold-500" />
            <span className="text-gold-400 text-xs tracking-widest uppercase">Resources</span>
          </div>
          <h1 className="font-display text-white text-4xl lg:text-5xl font-bold">
            Community Resources
          </h1>
          <p className="text-navy-300 mt-3 max-w-md">
            Helpful links and information for Lindenwold residents.
          </p>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {sections.map((s) => (
              <div key={s.id} id={s.id} className="bg-navy-50 rounded-2xl p-7 border border-navy-100">
                <div className="text-3xl mb-3">{s.icon}</div>
                <h2 className="font-display text-navy-900 text-xl font-bold mb-5">{s.title}</h2>
                <ul className="space-y-3">
                  {s.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-navy-700 hover:text-gold-700 text-sm transition-colors group"
                      >
                        <ExternalLink size={12} className="flex-shrink-0 text-gold-500 group-hover:text-gold-600" />
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
