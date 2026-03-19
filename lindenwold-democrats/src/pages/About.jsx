import AboutRay from '../components/AboutRay'

export default function About() {
  return (
    <main className="pt-20">
      {/* Page header */}
      <div className="bg-navy-950 py-20 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-3">
            <span className="w-8 h-px bg-gold-500" />
            <span className="text-gold-400 text-xs tracking-widest uppercase">About</span>
          </div>
          <h1 className="font-display text-white text-4xl lg:text-5xl font-bold">
            About the Club
          </h1>
        </div>
      </div>

      {/* Club overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <p className="text-navy-700 text-lg leading-relaxed mb-6">
            The Lindenwold Democrat Club was founded in 2018 with a simple mission: to represent and serve
            every resident of Lindenwold, NJ. We are a grassroots organization rooted in Camden County,
            dedicated to civic engagement, local advocacy, and community building.
          </p>
          <p className="text-navy-600 leading-relaxed">
            Our members are your neighbors — people who shop at the same stores, attend the same events,
            and care deeply about the future of this town. Whether you're a lifelong Democrat, curious
            about local politics, or just want to get more involved, you're welcome here.
          </p>
        </div>
      </section>

      <AboutRay />
    </main>
  )
}
