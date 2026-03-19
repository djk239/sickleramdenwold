import { Mail, Phone, ExternalLink } from 'lucide-react'

const stats = [
  { value: '44+', label: 'Years in Lindenwold' },
  { value: '2018', label: 'Club Founded' },
  { value: '5', label: 'Days/week volunteering' },
]

export default function AboutRay() {
  return (
    <section id="about-ray" className="py-24 lg:py-32 bg-white relative overflow-hidden">
      {/* Decorative left column accent */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-gold-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <span className="w-10 h-px bg-gold-500 block" />
            <span className="text-gold-600 text-xs tracking-[0.3em] uppercase font-medium">
              Our Endorsed Candidate
            </span>
          </div>
          <h2 className="font-display text-navy-900 text-4xl lg:text-5xl font-bold leading-tight max-w-xl">
            Meet Councilman
            <span className="italic text-navy-700"> Ray Morrisey</span>
          </h2>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 lg:gap-8 mb-16 max-w-lg">
          {stats.map((s) => (
            <div key={s.label} className="text-center lg:text-left">
              <p className="font-display text-3xl lg:text-4xl font-black text-navy-900">{s.value}</p>
              <p className="text-navy-400 text-xs mt-1 leading-tight">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Content grid */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-start">

          {/* Bio text */}
          <div className="lg:col-span-3 space-y-5">
            <p className="text-navy-700 text-lg leading-relaxed border-l-4 border-gold-400 pl-5 italic font-display">
              "A proud Lindenwold resident for over 44 years, committed to serving every person in our community."
            </p>

            <p className="text-navy-600 leading-relaxed">
              Councilman Raymond ("Ray") Morrisey is a Rutgers College graduate whose dedication to public service
              began during his college years through volunteer work with a national service organization. He built
              a distinguished 40-year career in retail management, earning wide recognition for his leadership.
            </p>

            <p className="text-navy-600 leading-relaxed">
              On the Lindenwold Council, Ray serves as the Fire Department liaison and has contributed to the
              Public Events Committee. His civic involvement spans multiple local organizations, and he has
              worked as an Election Day boardworker.
            </p>

            <p className="text-navy-600 leading-relaxed">
              Ray is deeply committed to community service — volunteering for food pantry initiatives and
              cleanup projects. Currently, he dedicates five days a week to collecting and delivering donated
              food to individuals, organizations, and food banks. He also proudly supports the Walk to Defeat ALS.
            </p>

            {/* Contact info */}
            <div className="mt-8 p-5 bg-navy-50 rounded-xl border border-navy-100">
              <p className="text-navy-800 font-semibold text-sm mb-3 tracking-wide uppercase text-xs">
                Contact Councilman Morrisey
              </p>
              <div className="space-y-2.5">
                <a
                  href="mailto:rmorrisey@lindenwold.net"
                  className="flex items-center gap-3 text-navy-600 hover:text-navy-900 transition-colors group text-sm"
                >
                  <Mail size={15} className="text-gold-500 flex-shrink-0" />
                  <span className="group-hover:underline">rmorrisey@lindenwold.net</span>
                </a>
                <a
                  href="tel:8566313289"
                  className="flex items-center gap-3 text-navy-600 hover:text-navy-900 transition-colors group text-sm"
                >
                  <Phone size={15} className="text-gold-500 flex-shrink-0" />
                  <span>(856) 631-3289</span>
                </a>
              </div>
            </div>

            {/* Register CTA */}
            <div className="mt-6 flex items-start gap-4 p-5 bg-gold-50 border border-gold-200 rounded-xl">
              <div className="mt-0.5 text-2xl">🗳️</div>
              <div>
                <p className="font-semibold text-navy-800 text-sm">Make Your Voice Heard</p>
                <p className="text-navy-600 text-sm mt-0.5 mb-3">
                  Ensure you're registered before the next election.
                </p>
                <a
                  href="https://voter.svrs.nj.gov/register"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-gold-700 font-semibold text-sm hover:underline"
                >
                  Register at voter.svrs.nj.gov
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          </div>

          {/* Role highlights */}
          <div className="lg:col-span-2 space-y-4">
            <p className="text-xs tracking-widest uppercase text-navy-400 font-medium mb-6">Roles & Service</p>
            {[
              { icon: '🚒', title: 'Fire Department Liaison', desc: 'Council representative supporting Lindenwold firefighters' },
              { icon: '🎪', title: 'Public Events Committee', desc: 'Helping organize community events throughout the year' },
              { icon: '🥫', title: 'Food Pantry Volunteer', desc: 'Delivers donated food 5 days a week to those in need' },
              { icon: '🎗️', title: 'Walk to Defeat ALS', desc: 'Active supporter of the ALS Association' },
              { icon: '🗳️', title: 'Election Day Boardworker', desc: 'Ensuring fair and accessible elections for all residents' },
            ].map((item) => (
              <div
                key={item.title}
                className="flex gap-4 p-4 rounded-xl border border-navy-100 hover:border-gold-300 hover:bg-gold-50/50 transition-all duration-200 group"
              >
                <span className="text-xl flex-shrink-0 mt-0.5">{item.icon}</span>
                <div>
                  <p className="font-semibold text-navy-800 text-sm group-hover:text-navy-900">{item.title}</p>
                  <p className="text-navy-500 text-xs mt-0.5 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
