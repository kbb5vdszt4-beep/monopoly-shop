/**
 * Static nav structure for mega-menu rendering.
 * Actual category data is stored in Supabase;
 * this mirrors it for fast nav rendering without a round-trip.
 */
export const NAV_STRUCTURE = [
  {
    label: 'Clothing',
    slug: 'clothing',
    sub: [
      {
        label: "Men's",
        slug: 'clothing-mens',
        brands: [
          'Ami', 'Amiri', "Arc'teryx", 'Acne Studios', 'Balenciaga', 'Burberry',
          'Bottega Veneta', 'Balmain', 'Brunello Cucinelli', 'Chrome Heart',
          'Celine', 'Casablanca', 'Dior', 'Dept Gallery', 'Dolce & Gabbana',
          'Gucci', 'Givenchy', 'Hermes', 'Loewe', 'Loro Piana',
          'Maison Margiela', 'Moncler', 'Miu Miu', 'Prada', 'Rick Owens',
          'Thom Browne', 'Versace', 'Vetements', 'Zegna',
        ],
      },
      {
        label: "Women's",
        slug: 'clothing-womens',
        brands: [
          'Alexander Wang', 'Acne Studios', 'Burberry', 'Chanel', 'Celine',
          'Dior', 'Fendi', 'Gucci', 'Loewe', 'MaxMara',
          'Miu Miu', 'Prada', 'Saint Laurent', 'Thom Browne', 'Valentino',
        ],
      },
      {
        label: 'Kids',
        slug: 'clothing-kids',
        brands: ['Boy', 'Girl'],
      },
    ],
  },
  {
    label: 'Footwear',
    slug: 'footwear',
    sub: [
      {
        label: "Men's Sneakers",
        slug: 'footwear-mens-sneakers',
        brands: [
          'Alexander McQueen', 'Amiri', 'Balenciaga', 'Burberry', 'Bottega Veneta',
          'Brunello Cucinelli', 'Christian Louboutin', 'Celine', 'Dior',
          'Dolce & Gabbana', 'Fendi', 'Gucci', 'Golden Goose', 'Givenchy',
          'Hermes', 'Loro Piana', 'Lanvin', 'Loewe', 'Maison Margiela',
          'Nike Collaborations', 'Off-White', 'Prada', 'Rick Owens', "Tod's",
          'Valentino', 'Zegna',
        ],
      },
      { label: "Men's Sandals & Slides", slug: 'footwear-mens-sandals', brands: [] },
      { label: "Men's Loafers", slug: 'footwear-mens-loafers', brands: [] },
      { label: "Women's Sneakers & Flats", slug: 'footwear-womens-sneakers', brands: [] },
      { label: "Women's Sandals & Slides", slug: 'footwear-womens-sandals', brands: [] },
      { label: "Women's Heels", slug: 'footwear-womens-heels', brands: [] },
      { label: "Women's Loafers", slug: 'footwear-womens-loafers', brands: [] },
    ],
  },
  {
    label: 'Bags',
    slug: 'bags',
    sub: [
      {
        label: "Men's",
        slug: 'bags-mens',
        brands: [
          'Balenciaga', 'Bottega Veneta', 'Burberry', 'Chrome Heart',
          'Dior', 'Fendi', 'Goyard', 'Gucci', 'Hermes', 'Loewe',
          'Prada', 'Rimowa', 'Saint Laurent',
        ],
      },
      {
        label: "Women's",
        slug: 'bags-womens',
        brands: [
          'Balenciaga', 'Bvlgari', 'Bottega Veneta', 'Burberry', 'Chanel',
          'Chrome Heart', 'Celine', 'Chloe', 'Dior', 'Delvaux',
          'Fendi', 'Gucci', 'Goyard', 'Hermes', 'Saint Laurent',
          'The Row', 'Loewe', 'Loro Piana', 'Miu Miu', 'Prada', 'Valentino',
        ],
      },
    ],
  },
  {
    label: 'Wallets',
    slug: 'wallets',
    sub: [
      { label: "Men's", slug: 'wallets-mens', brands: [] },
      { label: "Women's", slug: 'wallets-womens', brands: [] },
    ],
  },
  {
    label: 'Belts',
    slug: 'belts',
    sub: [
      { label: "Men's", slug: 'belts-mens', brands: [] },
      { label: "Women's", slug: 'belts-womens', brands: [] },
    ],
  },
  {
    label: 'Sunglasses',
    slug: 'sunglasses',
    sub: [
      {
        label: "Men's",
        slug: 'sunglasses-mens',
        brands: [
          'Bottega Veneta', 'Burberry', 'Balenciaga', 'Cartier', 'Chrome Heart',
          'Dior', 'Fendi', 'Gucci', 'Gentle Monster', 'Givenchy',
          'Loewe', 'Off-White', 'Prada', 'Saint Laurent', 'Thom Browne',
          'Tom Ford', 'Valentino', 'Versace',
        ],
      },
      {
        label: "Women's",
        slug: 'sunglasses-womens',
        brands: [
          'Bottega Veneta', 'Burberry', 'Balenciaga', 'Cartier', 'Chrome Heart',
          'Dior', 'Fendi', 'Gucci', 'Gentle Monster', 'Givenchy',
          'Loewe', 'Off-White', 'Prada', 'Saint Laurent', 'Thom Browne',
          'Tom Ford', 'Valentino', 'Versace',
        ],
      },
    ],
  },
  {
    label: 'Watches',
    slug: 'watches',
    sub: [
      { label: 'Private Customization', slug: 'watches-custom', brands: [] },
      {
        label: 'Factory Stock',
        slug: 'watches-stock',
        brands: ['AP', 'Breitling', 'Cartier', 'Hublot', 'Patek Philippe', 'Rolex', 'Watch Boxes'],
      },
    ],
  },
  {
    label: 'Jewelry',
    slug: 'jewelry',
    sub: [
      {
        label: "Men's",
        slug: 'jewelry-mens',
        brands: [
          'Bvlgari', 'Cartier', 'Chrome Heart', 'Chanel', 'Dior',
          'Fendi', 'Gucci', 'Hermes', 'Miu Miu', 'Prada',
          'Saint Laurent', 'Van Cleef & Arpels',
        ],
      },
      {
        label: "Women's",
        slug: 'jewelry-womens',
        brands: [
          'Bvlgari', 'Cartier', 'Chrome Heart', 'Chanel', 'Dior',
          'Fendi', 'Gucci', 'Hermes', 'Miu Miu', 'Prada',
          'Saint Laurent', 'Van Cleef & Arpels',
        ],
      },
    ],
  },
  {
    label: 'Accessories',
    slug: 'accessories',
    sub: [
      { label: 'Beanies', slug: 'accessories-beanies', brands: [] },
      { label: 'Gloves', slug: 'accessories-gloves', brands: [] },
      { label: 'Hats', slug: 'accessories-hats', brands: [] },
      { label: 'Hair Accessories', slug: 'accessories-hair', brands: [] },
      { label: 'Key Holders & Bag Charms', slug: 'accessories-keychains', brands: [] },
      { label: 'Scarves', slug: 'accessories-scarves', brands: [] },
      { label: 'Ties', slug: 'accessories-ties', brands: [] },
      { label: 'Others', slug: 'accessories-others', brands: [] },
    ],
  },
  { label: 'Luggages', slug: 'luggages', sub: [] },
  {
    label: 'Winter Clothing',
    slug: 'winter-clothing',
    sub: [
      { label: 'Winter Jackets', slug: 'winter-jackets', brands: [] },
    ],
  },
]

// Category tile images for homepage (Unsplash curated fashion)
export const CATEGORY_TILES = [
  {
    label: 'Clothing',
    slug: 'clothing',
    image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=600&h=750&fit=crop&auto=format',
  },
  {
    label: 'Footwear',
    slug: 'footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop&auto=format',
  },
  {
    label: 'Bags',
    slug: 'bags',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop&auto=format',
  },
  {
    label: 'Watches',
    slug: 'watches',
    image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&h=750&fit=crop&auto=format',
  },
  {
    label: 'Jewelry',
    slug: 'jewelry',
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=750&fit=crop&auto=format',
  },
  {
    label: 'Sunglasses',
    slug: 'sunglasses',
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=750&fit=crop&auto=format',
  },
  {
    label: 'Accessories',
    slug: 'accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=750&fit=crop&auto=format',
  },
  {
    label: 'Winter Clothing',
    slug: 'winter-clothing',
    image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&h=750&fit=crop&auto=format',
  },
]
