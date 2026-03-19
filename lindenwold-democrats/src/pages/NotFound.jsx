import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="min-h-screen bg-navy-950 flex items-center justify-center px-4">
      <div className="text-center">
        <p className="font-display text-gold-400 text-8xl font-black mb-4">404</p>
        <h1 className="font-display text-white text-3xl font-bold mb-3">Page Not Found</h1>
        <p className="text-navy-400 mb-8 max-w-sm mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gold-500 hover:bg-gold-400 text-navy-950 font-semibold rounded transition-colors"
        >
          ← Back to Home
        </Link>
      </div>
    </main>
  )
}
