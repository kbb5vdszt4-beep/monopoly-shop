import { Link } from 'react-router-dom'
import { Instagram, MessageCircle } from 'lucide-react'
import { useSettings } from '../../context/SettingsContext'
import { buildWhatsAppURL } from '../../lib/utils'

export default function Footer() {
  const { settings } = useSettings()

  return (
    <footer className="bg-charcoal text-white/60 mt-20">
      {/* Main footer */}
      <div className="max-w-screen-xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* Brand */}
        <div className="md:col-span-1">
          <Link to="/" className="font-serif text-white text-xl tracking-ultra font-bold block mb-4 hover:text-gold transition-colors">
            MONOPOLY SHOP
          </Link>
          <p className="text-sm font-sans leading-relaxed text-white/50">
            Premium designer fashion & accessories. Curated luxury delivered directly to you.
          </p>
          <div className="flex gap-4 mt-6">
            <a
              href="#"
              className="text-white/40 hover:text-gold transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={20} />
            </a>
            <a
              href={buildWhatsAppURL(settings.whatsapp_number, '')}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-[#25D366] transition-colors"
              aria-label="WhatsApp"
            >
              <MessageCircle size={20} />
            </a>
          </div>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-white text-xs tracking-ultra uppercase font-sans font-semibold mb-5">
            Shop
          </h4>
          <ul className="space-y-2.5 text-sm font-sans">
            {['Clothing', 'Footwear', 'Bags', 'Watches', 'Jewelry', 'Accessories'].map((cat) => (
              <li key={cat}>
                <Link
                  to={`/category/${cat.toLowerCase()}`}
                  className="hover:text-gold transition-colors"
                >
                  {cat}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* More links */}
        <div>
          <h4 className="text-white text-xs tracking-ultra uppercase font-sans font-semibold mb-5">
            More
          </h4>
          <ul className="space-y-2.5 text-sm font-sans">
            {[
              { label: 'Sunglasses', slug: 'sunglasses' },
              { label: 'Wallets', slug: 'wallets' },
              { label: 'Belts', slug: 'belts' },
              { label: 'Luggages', slug: 'luggages' },
              { label: 'Winter Clothing', slug: 'winter-clothing' },
            ].map(({ label, slug }) => (
              <li key={slug}>
                <Link to={`/category/${slug}`} className="hover:text-gold transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white text-xs tracking-ultra uppercase font-sans font-semibold mb-5">
            Contact
          </h4>
          <p className="text-sm font-sans mb-4 text-white/50">
            All orders are placed directly via WhatsApp. We respond promptly.
          </p>
          <a
            href={buildWhatsAppURL(settings.whatsapp_number, 'General inquiry')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#25D366] hover:text-[#20BD5C] text-sm font-sans font-medium transition-colors"
          >
            <MessageCircle size={16} />
            Chat on WhatsApp
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-screen-xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-sans text-white/30">
          <span>© {new Date().getFullYear()} Monopoly Shop. All rights reserved.</span>
          <span className="tracking-widest uppercase">Luxury · Curated · Delivered</span>
        </div>
      </div>
    </footer>
  )
}
