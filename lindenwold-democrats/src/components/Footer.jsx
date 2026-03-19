import { Link } from 'react-router-dom'
import { Facebook, Mail, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-navy-800">
      {/* Gold accent top */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none">
                <circle cx="18" cy="18" r="17" stroke="#f59e0b" strokeWidth="1.5" />
                <text x="18" y="23" textAnchor="middle" fontSize="16" fill="#f59e0b" fontFamily="serif">★</text>
              </svg>
              <div>
                <p className="font-display text-white font-bold text-base leading-tight">Lindenwold Democrats</p>
                <p className="text-gold-400 text-xs tracking-widest uppercase">Camden County, NJ</p>
              </div>
            </div>
            <p className="text-navy-400 text-sm leading-relaxed max-w-xs mb-6">
              Serving the people of Lindenwold since 2018. Grassroots, local, and accountable to you.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.facebook.com/lindenwolddemocratclub"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-navy-700 flex items-center justify-center text-navy-400 hover:text-white hover:border-gold-500 transition-all"
              >
                <Facebook size={15} />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-white text-xs tracking-widest uppercase font-semibold mb-4">Quick Links</p>
            <ul className="space-y-2.5">
              {[
                ['Home', '/'],
                ['About Us', '/about'],
                ['Resources', '/resources'],
                ['Community', '/community'],
                ['Blog', '/blog'],
                ['Contact', '/contact'],
              ].map(([label, to]) => (
                <li key={label}>
                  <Link
                    to={to}
                    className="text-navy-400 hover:text-gold-400 text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-white text-xs tracking-widest uppercase font-semibold mb-4">Contact</p>
            <ul className="space-y-3">
              <li>
                <a
                  href="mailto:rmorrisey@lindenwold.net"
                  className="flex items-center gap-2 text-navy-400 hover:text-gold-400 text-sm transition-colors"
                >
                  <Mail size={13} className="flex-shrink-0" />
                  rmorrisey@lindenwold.net
                </a>
              </li>
              <li>
                <a
                  href="tel:8566313289"
                  className="flex items-center gap-2 text-navy-400 hover:text-gold-400 text-sm transition-colors"
                >
                  <Phone size={13} className="flex-shrink-0" />
                  (856) 631-3289
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <a
                href="https://voter.svrs.nj.gov/register"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-4 py-2 bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-bold rounded tracking-wide transition-colors"
              >
                Register to Vote →
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-navy-800 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-navy-500 text-xs">
            © {new Date().getFullYear()} Lindenwold Democrat Club. All rights reserved.
          </p>
          <p className="text-navy-600 text-xs tracking-[0.2em] uppercase">
            Greater Is Within Us
          </p>
        </div>
      </div>
    </footer>
  )
}
