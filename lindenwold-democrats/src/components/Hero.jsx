import { Link } from 'react-router-dom'
import { ArrowRight, Facebook } from 'lucide-react'

// Star SVG for decoration
const Star = ({ className = '' }) => (
  <svg viewBox="0 0 20 20" className={className} fill="currentColor">
    <path d="M10 1l2.39 6.26L19 7.64l-5 4.73 1.18 6.63L10 15.52l-5.18 3.48L6 12.37 1 7.64l6.61-.38z" />
  </svg>
)

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-navy-950 overflow-hidden flex flex-col">
      {/* Background texture overlay */}
      <div className="absolute inset-0 bg-hero-pattern opacity-100" />

      {/* Diagonal accent shape */}
      <div
        className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-bl from-navy-800/40 to-transparent"
        aria-hidden
      />

      {/* Gold glow blob */}
      <div
        className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-gold-500/5 blur-3xl pointer-events-none"
        aria-hidden
      />

      {/* Decorative stars */}
      <div className="absolute top-32 left-8 lg:left-16 star-pulse" style={{ animationDelay: '0s' }}>
        <Star className="w-4 h-4 text-gold-500/40" />
      </div>
      <div className="absolute top-48 left-24 lg:left-40 star-pulse" style={{ animationDelay: '1s' }}>
        <Star className="w-2.5 h-2.5 text-gold-500/25" />
      </div>
      <div className="absolute bottom-48 right-16 star-pulse" style={{ animationDelay: '1.5s' }}>
        <Star className="w-3 h-3 text-gold-500/30" />
      </div>

      {/* Main content */}
      <div className="relative flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-16">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left: Text */}
            <div>
              {/* Eyebrow label */}
              <div className="flex items-center gap-3 mb-8 animate-fade-up opacity-0" style={{ animationFillMode: 'forwards' }}>
                <span className="rule-gold w-10 h-px bg-gold-500 block" />
                <span className="text-gold-400 text-xs tracking-[0.3em] uppercase font-medium">
                  Lindenwold, NJ · Since 2018
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-display text-white leading-[1.05] mb-6 animate-fade-up opacity-0 delay-100" style={{ animationFillMode: 'forwards' }}>
                <span className="block text-5xl sm:text-6xl lg:text-7xl font-black">Working</span>
                <span className="block text-5xl sm:text-6xl lg:text-7xl font-black italic text-gold-400">
                  For You.
                </span>
              </h1>

              <p className="text-navy-200 text-lg leading-relaxed max-w-md mb-10 animate-fade-up opacity-0 delay-200" style={{ animationFillMode: 'forwards' }}>
                The Lindenwold Democrat Club is dedicated to serving every resident of our community —
                fighting for fair representation, local services, and a better Lindenwold for all.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap gap-4 mb-12 animate-fade-up opacity-0 delay-300" style={{ animationFillMode: 'forwards' }}>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold rounded transition-all duration-200 hover:shadow-lg hover:shadow-gold-500/25 group"
                >
                  Meet Ray Morrisey
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="https://voter.svrs.nj.gov/register"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-white/20 hover:border-white/50 text-white font-medium rounded transition-all duration-200"
                >
                  Register to Vote
                </a>
              </div>

              {/* Social */}
              <div className="flex items-center gap-4 animate-fade-up opacity-0 delay-400" style={{ animationFillMode: 'forwards' }}>
                <a
                  href="https://www.facebook.com/lindenwolddemocratclub"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-white/50 hover:text-white transition-colors text-sm"
                >
                  <Facebook size={16} />
                  <span>Follow us on Facebook</span>
                </a>
              </div>
            </div>

            {/* Right: Candidate card */}
            <div className="flex justify-center lg:justify-end animate-fade-up opacity-0 delay-300" style={{ animationFillMode: 'forwards' }}>
              <div className="relative">
                {/* Card glow */}
                <div className="absolute -inset-4 bg-gold-500/10 rounded-2xl blur-xl" />

                <div className="relative bg-navy-900 border border-navy-700 rounded-2xl overflow-hidden shadow-2xl shadow-navy-950/80 max-w-xs w-full">
                  {/* Endorsement badge */}
                  <div className="bg-gold-500 px-4 py-2 text-center">
                    <p className="text-navy-950 text-xs font-bold tracking-[0.2em] uppercase">
                      ★ Official Endorsement ★
                    </p>
                  </div>

                  {/* Candidate photo placeholder */}
                  <div className="aspect-[4/5] bg-gradient-to-br from-navy-800 to-navy-950 relative overflow-hidden">
                    <img
                      src="https://static.wixstatic.com/media/ddabec_a2c67abbf60349dcbf4890d2e4bfc818~mv2.jpg/v1/fill/w_478,h_616,al_c,lg_1,q_80,enc_avif,quality_auto/ddabec_a2c67abbf60349dcbf4890d2e4bfc818~mv2.jpg"
                      alt="Councilman Raymond Morrisey"
                      className="w-full h-full object-cover object-top"
                      onError={(e) => {
                        e.target.style.display = 'none'
                      }}
                    />
                    {/* Overlay gradient at bottom */}
                    <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-navy-900 to-transparent" />
                  </div>

                  {/* Card footer */}
                  <div className="px-5 py-4">
                    <p className="text-gold-400 text-xs tracking-widest uppercase font-medium mb-1">
                      Councilman
                    </p>
                    <h2 className="font-display text-white text-xl font-bold leading-tight">
                      Raymond "Ray" Morrisey
                    </h2>
                    <p className="text-navy-300 text-sm mt-1">Lindenwold Council · Re-election</p>
                    <div className="mt-3 pt-3 border-t border-navy-700 flex items-center justify-between">
                      <span className="text-navy-400 text-xs">44+ years in Lindenwold</span>
                      <span className="text-gold-500 text-xs font-semibold">★★★</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Bottom tagline bar */}
      <div className="relative border-t border-navy-800/80 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-navy-400 tracking-[0.4em] text-xs uppercase font-medium">
            Greater Is Within Us
          </p>
        </div>
      </div>
    </section>
  )
}
