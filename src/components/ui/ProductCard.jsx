import { Link } from 'react-router-dom'
import { formatPrice, buildWhatsAppURL } from '../../lib/utils'
import { useSettings } from '../../context/SettingsContext'

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

export default function ProductCard({ product }) {
  const { settings } = useSettings()
  const img1 = product.images?.[0] || `https://picsum.photos/seed/${product.id}/600/750`
  const img2 = product.images?.[1] || img1

  const waUrl = buildWhatsAppURL(
    product.whatsapp_override || settings.whatsapp_number,
    product.name
  )

  return (
    <div className="product-card group">
      {/* Image wrapper */}
      <Link to={`/product/${product.slug || product.id}`} className="block relative overflow-hidden aspect-[4/5] bg-gray-100">
        {/* Primary image */}
        <img
          src={img1}
          alt={product.name}
          className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
          loading="lazy"
        />
        {/* Hover image */}
        <img
          src={img2}
          alt={`${product.name} — alternate view`}
          className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          loading="lazy"
        />

        {/* Zoom overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-300" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.featured && (
            <span className="bg-gold text-charcoal text-[10px] tracking-widest uppercase font-sans font-semibold px-2.5 py-1">
              New
            </span>
          )}
          {!product.in_stock && (
            <span className="bg-charcoal text-white/70 text-[10px] tracking-widest uppercase font-sans px-2.5 py-1">
              Sold Out
            </span>
          )}
        </div>

        {/* WhatsApp CTA — appears on hover */}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="absolute bottom-3 right-3 bg-[#25D366] text-white rounded-full p-2.5 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-[#20BD5C] shadow-lg"
          aria-label={`Order ${product.name} via WhatsApp`}
        >
          <WhatsAppIcon />
        </a>
      </Link>

      {/* Card body */}
      <div className="p-4">
        {product.brand && (
          <p className="label-gold mb-1">{product.brand}</p>
        )}
        <Link to={`/product/${product.slug || product.id}`}>
          <h3 className="text-ink font-sans text-sm font-medium leading-snug hover:text-gold transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between mt-2">
          <span className="text-muted text-sm font-sans">
            {formatPrice(product.price)}
          </span>
          {product.sizes && product.sizes.length > 0 && (
            <span className="text-[10px] text-muted/60 font-sans uppercase tracking-wide">
              {product.sizes.slice(0, 3).join(' · ')}
              {product.sizes.length > 3 ? ' …' : ''}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
