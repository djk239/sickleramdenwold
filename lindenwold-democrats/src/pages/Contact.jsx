import { Mail, Phone, Facebook, MapPin } from 'lucide-react'

export default function Contact() {
  return (
    <main className="pt-20">
      <div className="bg-navy-950 py-20 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-3">
            <span className="w-8 h-px bg-gold-500" />
            <span className="text-gold-400 text-xs tracking-widest uppercase">Get in Touch</span>
          </div>
          <h1 className="font-display text-white text-4xl lg:text-5xl font-bold">Contact Us</h1>
          <p className="text-navy-300 mt-3 max-w-md">
            We'd love to hear from you. Reach out with questions, event ideas, or to get involved.
          </p>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">

            {/* Contact info */}
            <div className="space-y-6">
              <h2 className="font-display text-navy-900 text-2xl font-bold">Direct Contact</h2>

              {[
                {
                  icon: <Mail size={20} />,
                  label: 'Email',
                  value: 'rmorrisey@lindenwold.net',
                  href: 'mailto:rmorrisey@lindenwold.net',
                },
                {
                  icon: <Phone size={20} />,
                  label: 'Phone',
                  value: '(856) 631-3289',
                  href: 'tel:8566313289',
                },
                {
                  icon: <Facebook size={20} />,
                  label: 'Facebook',
                  value: '@lindenwolddemocratclub',
                  href: 'https://www.facebook.com/lindenwolddemocratclub',
                },
                {
                  icon: <MapPin size={20} />,
                  label: 'Location',
                  value: 'Lindenwold, NJ — Camden County',
                  href: null,
                },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 items-start p-4 rounded-xl border border-navy-100 hover:border-gold-200 transition-colors">
                  <div className="w-9 h-9 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-600 flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-navy-400 text-xs uppercase tracking-wide mb-0.5">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="text-navy-800 font-medium hover:text-gold-700 transition-colors"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-navy-800 font-medium">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Message form */}
            <div>
              <h2 className="font-display text-navy-900 text-2xl font-bold mb-6">Send a Message</h2>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-navy-700 text-sm font-medium mb-1.5">First name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 border border-navy-200 rounded-lg text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-300 transition"
                      placeholder="Jane"
                    />
                  </div>
                  <div>
                    <label className="block text-navy-700 text-sm font-medium mb-1.5">Last name</label>
                    <input
                      type="text"
                      className="w-full px-4 py-2.5 border border-navy-200 rounded-lg text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-300 transition"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-navy-700 text-sm font-medium mb-1.5">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2.5 border border-navy-200 rounded-lg text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-300 transition"
                    placeholder="jane@example.com"
                  />
                </div>
                <div>
                  <label className="block text-navy-700 text-sm font-medium mb-1.5">Message</label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-2.5 border border-navy-200 rounded-lg text-sm focus:outline-none focus:border-gold-400 focus:ring-1 focus:ring-gold-300 transition resize-none"
                    placeholder="How can we help?"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-navy-900 hover:bg-navy-800 text-white font-semibold rounded-lg transition-colors text-sm tracking-wide"
                >
                  Send Message
                </button>
                <p className="text-navy-400 text-xs text-center">
                  Or email us directly at{' '}
                  <a href="mailto:rmorrisey@lindenwold.net" className="text-gold-600 underline">
                    rmorrisey@lindenwold.net
                  </a>
                </p>
              </form>
            </div>

          </div>
        </div>
      </section>
    </main>
  )
}
