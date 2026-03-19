const posts = [
  {
    date: 'March 2025',
    title: 'Ray Morrisey Announces Re-election Bid',
    excerpt:
      'Councilman Raymond Morrisey formally announced his campaign for re-election to the Lindenwold Council, citing ongoing priorities around public safety, community services, and local economic growth.',
    tag: 'Election',
  },
  {
    date: 'February 2025',
    title: 'Food Pantry Initiative Expands',
    excerpt:
      "Thanks to generous donations from Lindenwold residents and local businesses, Ray's weekly food delivery efforts have expanded to reach two additional neighborhoods this winter.",
    tag: 'Community',
  },
  {
    date: 'January 2025',
    title: 'New Year, New Commitments to Lindenwold',
    excerpt:
      'The Lindenwold Democrat Club outlined its priorities for 2025, including increased community outreach, voter registration drives, and continued support for small businesses.',
    tag: 'Club News',
  },
]

export default function Blog() {
  return (
    <main className="pt-20">
      <div className="bg-navy-950 py-20 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-3">
            <span className="w-8 h-px bg-gold-500" />
            <span className="text-gold-400 text-xs tracking-widest uppercase">News & Updates</span>
          </div>
          <h1 className="font-display text-white text-4xl lg:text-5xl font-bold">Blog</h1>
          <p className="text-navy-300 mt-3 max-w-md">
            The latest news, updates, and stories from the Lindenwold Democrat Club.
          </p>
        </div>
      </div>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article
                key={post.title}
                className="bg-white rounded-2xl border border-navy-100 overflow-hidden hover:border-gold-300 hover:shadow-md transition-all duration-300 group cursor-pointer"
              >
                {/* Top bar */}
                <div className="h-1.5 bg-gradient-to-r from-navy-800 to-navy-600 group-hover:from-gold-500 group-hover:to-gold-400 transition-all duration-500" />
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-2.5 py-1 bg-navy-50 text-navy-500 text-xs font-medium rounded-full">{post.tag}</span>
                    <span className="text-navy-400 text-xs">{post.date}</span>
                  </div>
                  <h2 className="font-display text-navy-900 text-xl font-bold leading-snug mb-3 group-hover:text-navy-700 transition-colors">
                    {post.title}
                  </h2>
                  <p className="text-navy-500 text-sm leading-relaxed">{post.excerpt}</p>
                  <div className="mt-5 pt-4 border-t border-navy-100 flex items-center justify-between">
                    <span className="text-gold-600 text-xs font-semibold tracking-wide group-hover:underline">
                      Read More →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center p-8 bg-navy-50 rounded-2xl border border-navy-100">
            <p className="text-navy-500 text-sm mb-3">
              Follow us on Facebook for the most up-to-date news and announcements.
            </p>
            <a
              href="https://www.facebook.com/lindenwolddemocratclub"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1877F2] hover:bg-[#166fe5] text-white text-sm font-semibold rounded-lg transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              Follow on Facebook
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
