import { Play, ExternalLink } from 'lucide-react'

const videos = [
  {
    id: '6ciocV_oki0',
    title: 'A & H African & Jamaican Restaurant',
    desc: 'A beloved local restaurant bringing authentic flavors to Lindenwold.',
    tag: 'Restaurant',
  },
  {
    id: '8MZs1njanbI',
    title: 'Prodigy Games LLP — 1 Year Anniversary',
    desc: 'Celebrating a milestone for this local gaming destination.',
    tag: 'Entertainment',
  },
  {
    id: '55RQvbbdOb4',
    title: 'Pullelas Pizza Parlor',
    desc: 'A neighborhood staple serving up delicious pizza to the community.',
    tag: 'Restaurant',
  },
  {
    id: 'gzbMZ2cIGAg',
    title: "Dalvin's Barbershop II",
    desc: 'Quality cuts and community connection in the heart of Lindenwold.',
    tag: 'Services',
  },
]

export default function SmallBusiness() {
  return (
    <section className="py-24 lg:py-32 bg-navy-950 relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 bg-hero-pattern opacity-100" />

      {/* Gold glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <span className="w-10 h-px bg-gold-500 block" />
              <span className="text-gold-400 text-xs tracking-[0.3em] uppercase font-medium">
                Community Spotlight
              </span>
            </div>
            <h2 className="font-display text-white text-4xl lg:text-5xl font-bold leading-tight">
              We Support Our
              <br />
              <span className="italic text-gold-400">Small Businesses</span>
            </h2>
          </div>
          <p className="text-navy-300 text-base max-w-sm leading-relaxed lg:text-right">
            Local businesses are the backbone of Lindenwold. We're proud to shine a spotlight on the people building our community.
          </p>
        </div>

        {/* Video grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {videos.map((v) => (
            <a
              key={v.id}
              href={`https://www.youtube.com/watch?v=${v.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-navy-900 rounded-xl overflow-hidden border border-navy-700 hover:border-gold-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-gold-500/10 hover:-translate-y-1"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`}
                  alt={v.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Dark overlay */}
                <div className="absolute inset-0 bg-navy-950/50 group-hover:bg-navy-950/30 transition-colors duration-300" />
                {/* Play button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-10 h-10 rounded-full bg-gold-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-200 shadow-lg">
                    <Play size={14} className="text-navy-950 ml-0.5" fill="currentColor" />
                  </div>
                </div>
                {/* Tag */}
                <div className="absolute top-2 left-2">
                  <span className="bg-navy-950/80 text-gold-400 text-xs px-2 py-0.5 rounded font-medium">
                    {v.tag}
                  </span>
                </div>
              </div>

              {/* Card body */}
              <div className="p-4">
                <h3 className="text-white font-semibold text-sm leading-snug mb-1.5 group-hover:text-gold-300 transition-colors">
                  {v.title}
                </h3>
                <p className="text-navy-400 text-xs leading-relaxed">{v.desc}</p>
                <div className="flex items-center gap-1 mt-3 text-navy-500 group-hover:text-gold-500 transition-colors text-xs">
                  <ExternalLink size={11} />
                  <span>Watch on YouTube</span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-navy-400 text-sm">
            Know a local business we should spotlight?{' '}
            <a
              href="https://www.facebook.com/lindenwolddemocratclub"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-400 hover:text-gold-300 underline underline-offset-2"
            >
              Reach out on Facebook
            </a>
          </p>
        </div>

      </div>
    </section>
  )
}
