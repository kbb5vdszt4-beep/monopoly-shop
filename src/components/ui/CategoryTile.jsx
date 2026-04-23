import { Link } from 'react-router-dom'

export default function CategoryTile({ label, slug, image }) {
  return (
    <Link
      to={`/category/${slug}`}
      className="group relative overflow-hidden aspect-[3/4] block bg-gray-200"
    >
      {/* Background image */}
      <img
        src={image}
        alt={label}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-all duration-300 group-hover:from-black/90" />

      {/* Label */}
      <div className="absolute inset-x-0 bottom-0 p-5 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="text-white font-serif text-xl font-semibold tracking-wide mb-2">
          {label}
        </h3>
        <span className="text-gold text-xs tracking-ultra uppercase font-sans font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          Shop Now →
        </span>
      </div>

      {/* Gold border on hover */}
      <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold/40 transition-colors duration-300" />
    </Link>
  )
}
