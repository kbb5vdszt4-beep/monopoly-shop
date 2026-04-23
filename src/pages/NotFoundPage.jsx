import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center page-enter">
      <p className="label-gold mb-4">404</p>
      <h1 className="font-serif text-ink text-4xl md:text-5xl font-semibold mb-4">Page Not Found</h1>
      <p className="text-muted font-sans text-base mb-10 max-w-md">
        The page you're looking for doesn't exist. It may have been moved or the URL is incorrect.
      </p>
      <div className="flex gap-4 flex-wrap justify-center">
        <Link to="/" className="btn-gold">Back to Home</Link>
        <Link to="/category/clothing" className="btn-ghost">Browse Clothing</Link>
      </div>
    </div>
  )
}
