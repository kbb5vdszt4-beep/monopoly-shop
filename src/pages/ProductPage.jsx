import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useSettings } from '../context/SettingsContext'
import { buildWhatsAppURL, formatPrice } from '../lib/utils'
import ProductCard from '../components/ui/ProductCard'

function WhatsAppIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

export default function ProductPage() {
  const { id } = useParams()
  const { settings } = useSettings()
  const [product, setProduct] = useState(null)
  const [related, setRelated] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeImage, setActiveImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState(null)
  const [category, setCategory] = useState(null)

  useEffect(() => {
    async function load() {
      setLoading(true)
      setActiveImage(0)
      setSelectedSize(null)

      // Try slug first, then id
      const { data: bySlug } = await supabase
        .from('products')
        .select('*')
        .eq('slug', id)
        .maybeSingle()

      const { data: byId } = !bySlug
        ? await supabase.from('products').select('*').eq('id', id).maybeSingle()
        : { data: null }

      const p = bySlug || byId
      setProduct(p || null)

      if (p?.category_id) {
        const { data: cat } = await supabase
          .from('categories')
          .select('*')
          .eq('id', p.category_id)
          .maybeSingle()
        setCategory(cat || null)

        // Related products
        const { data: rel } = await supabase
          .from('products')
          .select('*')
          .eq('category_id', p.category_id)
          .neq('id', p.id)
          .eq('in_stock', true)
          .limit(4)
        setRelated(rel || [])
      }

      setLoading(false)
    }
    load()
  }, [id])

  if (loading) {
    return (
      <div className="max-w-screen-xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="animate-pulse bg-gray-200 aspect-[4/5]" />
          <div className="space-y-4 py-4">
            <div className="bg-gray-100 h-4 w-1/3" />
            <div className="bg-gray-200 h-8 w-2/3" />
            <div className="bg-gray-100 h-4 w-1/4" />
            <div className="bg-gray-100 h-20 w-full mt-6" />
          </div>
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 py-20 text-center">
        <div className="text-5xl mb-6">✦</div>
        <h1 className="font-serif text-ink text-2xl mb-3">Product Not Found</h1>
        <p className="text-muted font-sans text-sm mb-8">This item may no longer be available.</p>
        <Link to="/" className="btn-gold">Back to Home</Link>
      </div>
    )
  }

  const images = product.images && product.images.length > 0
    ? product.images
    : [`https://picsum.photos/seed/${product.id}/800/1000`]

  const waUrl = buildWhatsAppURL(
    product.whatsapp_override || settings.whatsapp_number,
    product.name + (selectedSize ? ` — Size: ${selectedSize}` : '')
  )

  return (
    <div className="page-enter">
      {/* Breadcrumb */}
      <div className="max-w-screen-xl mx-auto px-6 py-5">
        <nav className="flex items-center gap-2 text-xs font-sans text-muted">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <ChevronRight size={12} />
          {category && (
            <>
              <Link to={`/category/${category.slug}`} className="hover:text-gold transition-colors capitalize">
                {category.name}
              </Link>
              <ChevronRight size={12} />
            </>
          )}
          <span className="text-ink truncate max-w-[200px]">{product.name}</span>
        </nav>
      </div>

      {/* Main content */}
      <div className="max-w-screen-xl mx-auto px-6 pb-20">
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16">

          {/* Left: Image gallery */}
          <div>
            {/* Main image */}
            <div className="aspect-[4/5] overflow-hidden bg-gray-100 mb-4">
              <img
                src={images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-500"
              />
            </div>

            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto">
                {images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`flex-shrink-0 w-20 aspect-square overflow-hidden border-2 transition-colors ${i === activeImage ? 'border-gold' : 'border-transparent hover:border-gold/40'}`}
                  >
                    <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Product info */}
          <div className="py-4 md:py-8">
            {product.brand && (
              <p className="label-gold mb-3">{product.brand}</p>
            )}
            <h1 className="font-serif text-ink text-3xl md:text-4xl font-semibold leading-tight mb-4">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mb-6">
              <span className="font-serif text-2xl text-ink font-medium">
                {formatPrice(product.price)}
              </span>
            </div>

            {/* Description */}
            {product.description && (
              <div className="border-t border-b border-gold/10 py-6 mb-6">
                <p className="text-muted font-sans text-sm leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}

            {/* Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-8">
                <p className="text-xs tracking-widest uppercase font-sans text-muted mb-3">
                  Select Size {selectedSize && <span className="text-gold ml-2">— {selectedSize}</span>}
                </p>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(selectedSize === size ? null : size)}
                      className={`min-w-[48px] px-3 py-2 border text-xs tracking-wide font-sans uppercase transition-all duration-200 ${selectedSize === size
                        ? 'bg-charcoal text-white border-charcoal'
                        : 'border-gray-300 text-ink hover:border-gold hover:text-gold'
                        }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Stock status */}
            {!product.in_stock && (
              <div className="mb-6 bg-gray-50 border border-gray-200 px-4 py-3">
                <p className="text-muted text-xs font-sans tracking-widest uppercase">
                  Currently Out of Stock — Contact us to be notified
                </p>
              </div>
            )}

            {/* WhatsApp CTA */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full mb-4"
            >
              <WhatsAppIcon size={22} />
              Order via WhatsApp
            </a>

            <p className="text-center text-muted text-xs font-sans">
              DM us on WhatsApp to confirm availability, arrange sizing, and checkout
            </p>

            {/* Details */}
            <div className="mt-8 space-y-3 text-xs font-sans text-muted">
              {product.brand && (
                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="uppercase tracking-widest">Brand</span>
                  <span className="text-ink font-medium">{product.brand}</span>
                </div>
              )}
              {category && (
                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="uppercase tracking-widest">Category</span>
                  <Link to={`/category/${category.slug}`} className="text-ink hover:text-gold transition-colors capitalize">
                    {category.name}
                  </Link>
                </div>
              )}
              {product.sizes && product.sizes.length > 0 && (
                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="uppercase tracking-widest">Available Sizes</span>
                  <span className="text-ink">{product.sizes.join(', ')}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <section className="mt-20">
            <div className="text-center mb-10">
              <p className="label-gold mb-2">Discover More</p>
              <h2 className="section-title">You May Also Like</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
