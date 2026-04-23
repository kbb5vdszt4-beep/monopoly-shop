import { useEffect, useState, useMemo } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import { ChevronRight, SlidersHorizontal, X } from 'lucide-react'
import { supabase } from '../lib/supabase'
import ProductCard from '../components/ui/ProductCard'
import { NAV_STRUCTURE } from '../lib/categories'

function flattenCats(nav) {
  const result = []
  for (const top of nav) {
    result.push({ label: top.label, slug: top.slug, parent: null })
    for (const sub of top.sub || []) {
      result.push({ label: sub.label, slug: sub.slug, parent: top.label, brands: sub.brands })
    }
  }
  return result
}

const ALL_CATS = flattenCats(NAV_STRUCTURE)

export default function CategoryPage() {
  const { slug } = useParams()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeBrand = searchParams.get('brand') || ''

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [dbCategory, setDbCategory] = useState(null)
  const [filterOpen, setFilterOpen] = useState(false)

  const navCat = ALL_CATS.find((c) => c.slug === slug)

  // Load category from DB
  useEffect(() => {
    async function loadCategory() {
      const { data } = await supabase
        .from('categories')
        .select('*')
        .eq('slug', slug)
        .single()
      setDbCategory(data || null)
    }
    loadCategory()
  }, [slug])

  // Load products
  useEffect(() => {
    async function loadProducts() {
      setLoading(true)
      try {
        let query = supabase.from('products').select('*').eq('in_stock', true)

        if (dbCategory) {
          query = query.eq('category_id', dbCategory.id)
        }

        const { data } = await query.order('created_at', { ascending: false })
        setProducts(data || [])
      } catch {
        setProducts([])
      } finally {
        setLoading(false)
      }
    }
    loadProducts()
  }, [dbCategory])

  // Available brands from loaded products
  const availableBrands = useMemo(() => {
    const brands = [...new Set(products.map((p) => p.brand).filter(Boolean))]
    return brands.sort()
  }, [products])

  // Filtered products
  const filtered = useMemo(() => {
    if (!activeBrand) return products
    return products.filter((p) => p.brand === activeBrand)
  }, [products, activeBrand])

  const categoryLabel = navCat?.label || dbCategory?.name || slug?.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())

  // Subcategories of this top-level category for quick nav
  const topCat = NAV_STRUCTURE.find((c) => c.slug === slug)
  const subCats = topCat?.sub || []

  const clearBrand = () => {
    const next = new URLSearchParams(searchParams)
    next.delete('brand')
    setSearchParams(next)
  }

  const setBrand = (brand) => {
    const next = new URLSearchParams(searchParams)
    if (brand) next.set('brand', brand)
    else next.delete('brand')
    setSearchParams(next)
  }

  return (
    <div className="page-enter min-h-screen">
      {/* Category hero banner */}
      <div className="bg-charcoal py-12 px-6 text-center">
        {navCat?.parent && (
          <p className="text-gold/60 text-xs tracking-ultra uppercase font-sans mb-2">{navCat.parent}</p>
        )}
        <h1 className="font-serif text-white text-3xl md:text-5xl font-semibold tracking-wide">
          {categoryLabel}
        </h1>
        {/* Breadcrumb */}
        <nav className="flex items-center justify-center gap-2 mt-4 text-xs font-sans text-white/40">
          <Link to="/" className="hover:text-gold transition-colors">Home</Link>
          <ChevronRight size={12} />
          <span className="text-white/60">{categoryLabel}</span>
        </nav>
      </div>

      {/* Subcategory quick nav */}
      {subCats.length > 0 && (
        <div className="border-b border-gold/10 bg-white overflow-x-auto">
          <div className="max-w-screen-xl mx-auto px-6">
            <div className="flex gap-6 py-4 whitespace-nowrap">
              <Link
                to={`/category/${slug}`}
                className={`text-xs tracking-widest uppercase font-sans transition-colors ${!navCat?.parent ? 'text-gold border-b-2 border-gold' : 'text-muted hover:text-ink'}`}
              >
                All
              </Link>
              {subCats.map((sub) => (
                <Link
                  key={sub.slug}
                  to={`/category/${sub.slug}`}
                  className="text-xs tracking-widest uppercase font-sans text-muted hover:text-ink transition-colors"
                >
                  {sub.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="max-w-screen-xl mx-auto px-6 py-10">
        {/* Filter bar */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-3 flex-wrap">
            {activeBrand && (
              <span className="flex items-center gap-2 bg-gold/10 border border-gold/30 text-gold text-xs tracking-widest uppercase font-sans px-3 py-1.5 rounded-sm">
                {activeBrand}
                <button onClick={clearBrand} className="hover:text-gold-light">
                  <X size={12} />
                </button>
              </span>
            )}
            <span className="text-muted text-sm font-sans">
              {filtered.length} {filtered.length === 1 ? 'item' : 'items'}
            </span>
          </div>

          {availableBrands.length > 0 && (
            <button
              onClick={() => setFilterOpen(!filterOpen)}
              className="flex items-center gap-2 text-xs tracking-widest uppercase font-sans text-ink hover:text-gold transition-colors border border-gold/20 hover:border-gold px-4 py-2"
            >
              <SlidersHorizontal size={14} />
              Filter by Brand
            </button>
          )}
        </div>

        {/* Brand filter panel */}
        {filterOpen && availableBrands.length > 0 && (
          <div className="bg-white border border-gold/10 p-6 mb-8 animate-slide-down">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => { clearBrand(); setFilterOpen(false) }}
                className={`text-xs tracking-widest uppercase font-sans px-4 py-2 border transition-colors ${!activeBrand ? 'bg-charcoal text-white border-charcoal' : 'border-gray-200 text-muted hover:border-gold hover:text-gold'}`}
              >
                All Brands
              </button>
              {availableBrands.map((brand) => (
                <button
                  key={brand}
                  onClick={() => { setBrand(brand); setFilterOpen(false) }}
                  className={`text-xs tracking-widest uppercase font-sans px-4 py-2 border transition-colors ${activeBrand === brand ? 'bg-charcoal text-white border-charcoal' : 'border-gray-200 text-muted hover:border-gold hover:text-gold'}`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Product grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-gray-200 aspect-[4/5] mb-3" />
                <div className="bg-gray-100 h-3 w-2/3 mb-2" />
                <div className="bg-gray-100 h-3 w-1/2" />
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-6">✦</div>
            <h2 className="font-serif text-ink text-2xl font-semibold mb-3">Coming Soon</h2>
            <p className="text-muted font-sans text-sm mb-8">
              We're curating the finest pieces for this category. Check back soon or reach us directly.
            </p>
            <Link to="/" className="btn-ghost">
              Back to Home
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
