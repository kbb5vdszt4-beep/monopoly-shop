import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Shield, MessageCircle, Zap } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { useSettings } from '../context/SettingsContext'
import { buildWhatsAppURL } from '../lib/utils'
import ProductCard from '../components/ui/ProductCard'
import CategoryTile from '../components/ui/CategoryTile'
import { CATEGORY_TILES } from '../lib/categories'

export default function HomePage() {
  const { settings } = useSettings()
  const [featured, setFeatured] = useState([])
  const [loading, setLoading] = useState(true)
  const sliderRef = useRef(null)

  useEffect(() => {
    async function loadFeatured() {
      try {
        const { data } = await supabase
          .from('products')
          .select('*')
          .eq('featured', true)
          .eq('in_stock', true)
          .order('created_at', { ascending: false })
          .limit(16)
        setFeatured(data || [])
      } catch {
        setFeatured([])
      } finally {
        setLoading(false)
      }
    }
    loadFeatured()
  }, [])

  const scrollSlider = (dir) => {
    const el = sliderRef.current
    if (!el) return
    el.scrollBy({ left: dir * 320, behavior: 'smooth' })
  }

  return (
    <div className="page-enter">
      {/* ── HERO ── */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1800&h=1000&fit=crop&auto=format"
          alt="Luxury fashion hero"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        {/* Dark gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <p className="text-gold text-xs tracking-ultra uppercase font-sans font-medium mb-6 animate-fade-in">
            Premium Designer Reseller
          </p>
          <h1 className="font-serif text-white text-5xl md:text-7xl font-bold leading-tight tracking-wide mb-6">
            {settings.hero_tagline || 'LUXURY. CURATED. DELIVERED.'}
          </h1>
          <p className="text-white/70 font-sans text-base md:text-lg mb-10 font-light">
            Exclusive designer pieces handpicked for the discerning collector.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/category/clothing" className="btn-gold">
              Shop Now
            </Link>
            <a
              href={buildWhatsAppURL(settings.whatsapp_number, 'General inquiry')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
          <span className="text-xs tracking-widest uppercase font-sans">Scroll</span>
          <div className="w-px h-8 bg-white/30 animate-pulse" />
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <section className="bg-charcoal py-8">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            {[
              { icon: Shield, label: 'Premium Authenticity', desc: 'Every piece carefully verified' },
              { icon: MessageCircle, label: 'WhatsApp Ordering', desc: 'Instant response, personal service' },
              { icon: Zap, label: 'Fast Response', desc: 'Same-day order confirmation' },
            ].map(({ icon: Icon, label, desc }) => (
              <div key={label} className="flex flex-col items-center gap-2 py-4">
                <Icon size={22} className="text-gold" />
                <h3 className="text-white text-xs tracking-widest uppercase font-sans font-semibold">{label}</h3>
                <p className="text-white/40 text-xs font-sans">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SHOP BY CATEGORY ── */}
      <section className="max-w-screen-xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <p className="label-gold mb-3">Explore</p>
          <h2 className="section-title">Shop by Category</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORY_TILES.map((tile) => (
            <CategoryTile key={tile.slug} {...tile} />
          ))}
        </div>
      </section>

      {/* ── NEW ARRIVALS STRIP ── */}
      <section className="py-16 bg-white">
        <div className="max-w-screen-xl mx-auto px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="label-gold mb-2">Just In</p>
              <h2 className="section-title">New Arrivals</h2>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => scrollSlider(-1)}
                className="border border-gold/30 hover:border-gold text-gold p-2.5 transition-colors"
                aria-label="Scroll left"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => scrollSlider(1)}
                className="border border-gold/30 hover:border-gold text-gold p-2.5 transition-colors"
                aria-label="Scroll right"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex gap-4 overflow-hidden">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex-shrink-0 w-64 bg-gray-100 animate-pulse" style={{ height: 380 }} />
              ))}
            </div>
          ) : featured.length === 0 ? (
            <div className="text-center py-16 text-muted">
              <p className="font-sans">No featured products yet. Add them from the admin panel.</p>
            </div>
          ) : (
            <div
              ref={sliderRef}
              className="flex gap-4 overflow-x-auto pb-4 scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {featured.map((product) => (
                <div key={product.id} className="flex-shrink-0 w-64 md:w-72">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-10">
            <Link to="/category/clothing" className="btn-ghost">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* ── WHATSAPP BANNER ── */}
      <section className="bg-charcoal py-16 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <p className="label-gold mb-4">Personal Shopping</p>
          <h2 className="font-serif text-white text-3xl md:text-4xl font-semibold mb-4 tracking-wide">
            Order Directly via WhatsApp
          </h2>
          <p className="text-white/50 font-sans text-sm md:text-base mb-8 leading-relaxed">
            No checkout friction. Browse, find what you love, then message us directly.
            We'll confirm availability, arrange sizing, and handle delivery personally.
          </p>
          <a
            href={buildWhatsAppURL(settings.whatsapp_number, 'I would like to browse your collection')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp inline-flex"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Start Chatting
          </a>
        </div>
      </section>

      {/* ── BRAND TICKER ── */}
      <section className="py-10 border-y border-gold/10 overflow-hidden bg-cream">
        <div className="flex gap-16 whitespace-nowrap animate-[spin_30s_linear_infinite]" style={{
          animation: 'scroll 30s linear infinite',
        }}>
          <style>{`@keyframes scroll { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
          {[
            'Gucci', 'Prada', 'Dior', 'Balenciaga', 'Hermes', 'Chanel',
            'Loewe', 'Burberry', 'Celine', 'Miu Miu', 'Fendi', 'Valentino',
            'Givenchy', 'Bottega Veneta', 'Saint Laurent', 'Rick Owens',
            'Gucci', 'Prada', 'Dior', 'Balenciaga', 'Hermes', 'Chanel',
            'Loewe', 'Burberry', 'Celine', 'Miu Miu', 'Fendi', 'Valentino',
            'Givenchy', 'Bottega Veneta', 'Saint Laurent', 'Rick Owens',
          ].map((brand, i) => (
            <span key={i} className="text-muted/40 text-xs tracking-ultra uppercase font-sans">
              {brand}
            </span>
          ))}
        </div>
      </section>
    </div>
  )
}
