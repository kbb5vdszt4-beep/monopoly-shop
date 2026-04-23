-- ============================================================
-- MONOPOLY SHOP — Seed Data
-- Run AFTER schema.sql
-- ============================================================

-- ─── CATEGORIES ─────────────────────────────────────────────

-- Top Level
INSERT INTO categories (id, name, slug, parent_id, sort_order) VALUES
  ('11000000-0000-0000-0000-000000000001', 'Clothing',       'clothing',       NULL, 1),
  ('11000000-0000-0000-0000-000000000002', 'Footwear',       'footwear',       NULL, 2),
  ('11000000-0000-0000-0000-000000000003', 'Bags',           'bags',           NULL, 3),
  ('11000000-0000-0000-0000-000000000004', 'Wallets',        'wallets',        NULL, 4),
  ('11000000-0000-0000-0000-000000000005', 'Belts',          'belts',          NULL, 5),
  ('11000000-0000-0000-0000-000000000006', 'Sunglasses',     'sunglasses',     NULL, 6),
  ('11000000-0000-0000-0000-000000000007', 'Watches',        'watches',        NULL, 7),
  ('11000000-0000-0000-0000-000000000008', 'Jewelry',        'jewelry',        NULL, 8),
  ('11000000-0000-0000-0000-000000000009', 'Accessories',    'accessories',    NULL, 9),
  ('11000000-0000-0000-0000-000000000010', 'Luggages',       'luggages',       NULL, 10),
  ('11000000-0000-0000-0000-000000000011', 'Winter Clothing','winter-clothing', NULL, 11)
ON CONFLICT (slug) DO NOTHING;

-- Clothing subcategories
INSERT INTO categories (id, name, slug, parent_id, sort_order) VALUES
  ('12000000-0000-0000-0000-000000000001', 'Men''s Clothing',   'clothing-mens',   '11000000-0000-0000-0000-000000000001', 1),
  ('12000000-0000-0000-0000-000000000002', 'Women''s Clothing', 'clothing-womens', '11000000-0000-0000-0000-000000000001', 2),
  ('12000000-0000-0000-0000-000000000003', 'Kids Clothing',     'clothing-kids',   '11000000-0000-0000-0000-000000000001', 3)
ON CONFLICT (slug) DO NOTHING;

-- Footwear subcategories
INSERT INTO categories (id, name, slug, parent_id, sort_order) VALUES
  ('13000000-0000-0000-0000-000000000001', 'Men''s Sneakers',         'footwear-mens-sneakers',  '11000000-0000-0000-0000-000000000002', 1),
  ('13000000-0000-0000-0000-000000000002', 'Men''s Sandals & Slides', 'footwear-mens-sandals',   '11000000-0000-0000-0000-000000000002', 2),
  ('13000000-0000-0000-0000-000000000003', 'Men''s Loafers',          'footwear-mens-loafers',   '11000000-0000-0000-0000-000000000002', 3),
  ('13000000-0000-0000-0000-000000000004', 'Women''s Sneakers & Flats','footwear-womens-sneakers','11000000-0000-0000-0000-000000000002', 4),
  ('13000000-0000-0000-0000-000000000005', 'Women''s Sandals & Slides','footwear-womens-sandals', '11000000-0000-0000-0000-000000000002', 5),
  ('13000000-0000-0000-0000-000000000006', 'Women''s Heels',          'footwear-womens-heels',   '11000000-0000-0000-0000-000000000002', 6),
  ('13000000-0000-0000-0000-000000000007', 'Women''s Loafers',        'footwear-womens-loafers', '11000000-0000-0000-0000-000000000002', 7)
ON CONFLICT (slug) DO NOTHING;

-- Bags subcategories
INSERT INTO categories (id, name, slug, parent_id, sort_order) VALUES
  ('14000000-0000-0000-0000-000000000001', 'Men''s Bags',   'bags-mens',   '11000000-0000-0000-0000-000000000003', 1),
  ('14000000-0000-0000-0000-000000000002', 'Women''s Bags', 'bags-womens', '11000000-0000-0000-0000-000000000003', 2)
ON CONFLICT (slug) DO NOTHING;

-- Wallets subcategories
INSERT INTO categories (id, name, slug, parent_id, sort_order) VALUES
  ('15000000-0000-0000-0000-000000000001', 'Men''s Wallets',   'wallets-mens',   '11000000-0000-0000-0000-000000000004', 1),
  ('15000000-0000-0000-0000-000000000002', 'Women''s Wallets', 'wallets-womens', '11000000-0000-0000-0000-000000000004', 2)
ON CONFLICT (slug) DO NOTHING;

-- Belts subcategories
INSERT INTO categories (id, name, slug, parent_id, sort_order) VALUES
  ('16000000-0000-0000-0000-000000000001', 'Men''s Belts',   'belts-mens',   '11000000-0000-0000-0000-000000000005', 1),
  ('16000000-0000-0000-0000-000000000002', 'Women''s Belts', 'belts-womens', '11000000-0000-0000-0000-000000000005', 2)
ON CONFLICT (slug) DO NOTHING;

-- Sunglasses subcategories
INSERT INTO categories (id, name, slug, parent_id, sort_order) VALUES
  ('17000000-0000-0000-0000-000000000001', 'Men''s Sunglasses',   'sunglasses-mens',   '11000000-0000-0000-0000-000000000006', 1),
  ('17000000-0000-0000-0000-000000000002', 'Women''s Sunglasses', 'sunglasses-womens', '11000000-0000-0000-0000-000000000006', 2)
ON CONFLICT (slug) DO NOTHING;

-- Watches subcategories
INSERT INTO categories (id, name, slug, parent_id, sort_order) VALUES
  ('18000000-0000-0000-0000-000000000001', 'Private Customization', 'watches-custom', '11000000-0000-0000-0000-000000000007', 1),
  ('18000000-0000-0000-0000-000000000002', 'Factory Stock',         'watches-stock',  '11000000-0000-0000-0000-000000000007', 2)
ON CONFLICT (slug) DO NOTHING;

-- Jewelry subcategories
INSERT INTO categories (id, name, slug, parent_id, sort_order) VALUES
  ('19000000-0000-0000-0000-000000000001', 'Men''s Jewelry',   'jewelry-mens',   '11000000-0000-0000-0000-000000000008', 1),
  ('19000000-0000-0000-0000-000000000002', 'Women''s Jewelry', 'jewelry-womens', '11000000-0000-0000-0000-000000000008', 2)
ON CONFLICT (slug) DO NOTHING;

-- Winter Clothing subcategories
INSERT INTO categories (id, name, slug, parent_id, sort_order) VALUES
  ('20000000-0000-0000-0000-000000000001', 'Winter Jackets', 'winter-jackets', '11000000-0000-0000-0000-000000000011', 1)
ON CONFLICT (slug) DO NOTHING;

-- ─── PRODUCTS ────────────────────────────────────────────────
-- MEN'S CLOTHING (12 products, 5 featured)
INSERT INTO products (name, slug, brand, description, price, category_id, sizes, images, in_stock, featured) VALUES

('Loewe Graphic Print T-Shirt',
 'loewe-graphic-print-tshirt',
 'Loewe',
 'Iconic Loewe graphic tee in premium 100% Egyptian cotton. Oversized fit with the signature LOEWE wordmark printed across the chest. A modern wardrobe essential.',
 'DM for Price',
 '12000000-0000-0000-0000-000000000001',
 ARRAY['S','M','L','XL'],
 ARRAY['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&h=750&fit=crop'],
 true, true),

('Gucci GG Wool Blend Hoodie',
 'gucci-gg-wool-blend-hoodie',
 'Gucci',
 'Luxurious hoodie in a soft wool-cotton blend. Features the iconic GG pattern woven into the fabric with a drawstring hood and kangaroo pocket.',
 '$1,850',
 '12000000-0000-0000-0000-000000000001',
 ARRAY['S','M','L','XL','XXL'],
 ARRAY['https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=750&fit=crop'],
 true, true),

('Dior Oblique Denim Jacket',
 'dior-oblique-denim-jacket',
 'Dior',
 'Crafted in Italy from the finest Japanese selvedge denim, this jacket features the iconic Dior Oblique motif across the chest and sleeves.',
 'DM for Price',
 '12000000-0000-0000-0000-000000000001',
 ARRAY['S','M','L','XL'],
 ARRAY['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&h=750&fit=crop'],
 true, true),

('Amiri Bones Destroyed Jeans',
 'amiri-bones-destroyed-jeans',
 'Amiri',
 'The signature Amiri MX1 jeans with hand-distressed detailing and leather patch inserts at the knee. Made in Los Angeles.',
 '$1,200',
 '12000000-0000-0000-0000-000000000001',
 ARRAY['28','30','32','34','36'],
 ARRAY['https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&h=750&fit=crop'],
 true, true),

('Balenciaga BB Paris Logo Tee',
 'balenciaga-bb-paris-logo-tee',
 'Balenciaga',
 'Oversized cotton jersey T-shirt with the iconic BB Paris script logo print in glossy ink. Dropped shoulders for a relaxed silhouette.',
 '$550',
 '12000000-0000-0000-0000-000000000001',
 ARRAY['XS','S','M','L','XL','XXL'],
 ARRAY['https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=750&fit=crop'],
 true, true),

('Prada Re-Nylon Track Pants',
 'prada-re-nylon-track-pants',
 'Prada',
 'Tailored track pants in Prada Re-Nylon, the brand''s signature recycled nylon. Features an elastic waistband, side pockets, and a subtle Prada logo patch.',
 '$1,100',
 '12000000-0000-0000-0000-000000000001',
 ARRAY['XS','S','M','L','XL'],
 ARRAY['https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&h=750&fit=crop'],
 true, false),

('Casablanca L''Arche de Noe Silk Shirt',
 'casablanca-larche-de-noe-silk-shirt',
 'Casablanca',
 'Printed silk twill shirt from Casablanca''s signature printed series. Features the brand''s iconic scenic illustration in vivid hues. Cuban collar, relaxed fit.',
 'DM for Price',
 '12000000-0000-0000-0000-000000000001',
 ARRAY['S','M','L','XL'],
 ARRAY['https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=750&fit=crop'],
 true, false),

('Rick Owens DRKSHDW Cargo Shorts',
 'rick-owens-drkshdw-cargo-shorts',
 'Rick Owens',
 'Signature Rick Owens DRKSHDW heavyweight denim cargo shorts. Features multiple pockets, a zip fly, and the architectural silhouette the brand is known for.',
 '$890',
 '12000000-0000-0000-0000-000000000001',
 ARRAY['XS','S','M','L','XL'],
 ARRAY['https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=600&h=750&fit=crop'],
 true, false),

('Moncler Grenoble Down Vest',
 'moncler-grenoble-down-vest',
 'Moncler',
 'Technical down vest from Moncler Grenoble''s ski-ready line. 750-fill-power down insulation in a premium ripstop shell. Lightweight and packable.',
 '$1,450',
 '12000000-0000-0000-0000-000000000001',
 ARRAY['S','M','L','XL','XXL'],
 ARRAY['https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600&h=750&fit=crop'],
 true, false),

('Vetements Logo Crewneck Sweatshirt',
 'vetements-logo-crewneck-sweatshirt',
 'Vetements',
 'Classic Vetements oversized crewneck in heavy fleece-back jersey. Features the DHL-inspired Vetements logo print. Made in Portugal.',
 '$750',
 '12000000-0000-0000-0000-000000000001',
 ARRAY['XS','S','M','L','XL'],
 ARRAY['https://images.unsplash.com/photo-1544441893-675973e31985?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=750&fit=crop'],
 true, false)

ON CONFLICT (slug) DO NOTHING;

-- WOMEN'S CLOTHING (8 products)
INSERT INTO products (name, slug, brand, description, price, category_id, sizes, images, in_stock, featured) VALUES

('Chanel Classic Tweed Jacket',
 'chanel-classic-tweed-jacket',
 'Chanel',
 'The iconic Chanel bouclé tweed jacket with contrast trim and signature CC button closures. A timeless investment piece handcrafted in Chanel''s Parisian ateliers.',
 'DM for Price',
 '12000000-0000-0000-0000-000000000002',
 ARRAY['34','36','38','40','42'],
 ARRAY['https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&h=750&fit=crop'],
 true, true),

('Valentino VLogo Silk Blouse',
 'valentino-vlogo-silk-blouse',
 'Valentino',
 'Fluid silk satin blouse with the bold Valentino VLogo print across the front. Relaxed silhouette with an elegant drape perfect for day-to-evening wear.',
 '$1,650',
 '12000000-0000-0000-0000-000000000002',
 ARRAY['XS','S','M','L'],
 ARRAY['https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=750&fit=crop'],
 true, true),

('Miu Miu Micro Mini Skirt',
 'miu-miu-micro-mini-skirt',
 'Miu Miu',
 'The season''s most iconic piece: Miu Miu''s ultra-low-rise micro mini skirt in premium washed denim with raw-edge hem. As seen on every major front row.',
 '$980',
 '12000000-0000-0000-0000-000000000002',
 ARRAY['24','25','26','27','28','29','30'],
 ARRAY['https://images.unsplash.com/photo-1548624313-0396a2a86dbb?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&h=750&fit=crop'],
 true, false),

('Saint Laurent Leather Blazer',
 'saint-laurent-leather-blazer',
 'Saint Laurent',
 'Structured blazer in buttery smooth lambskin leather. Peak lapels, single-button closure, and a sharp silhouette that defines the Saint Laurent woman.',
 'DM for Price',
 '12000000-0000-0000-0000-000000000002',
 ARRAY['34','36','38','40'],
 ARRAY['https://images.unsplash.com/photo-1580651315530-69c8e0026377?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1536766820879-059fec98ec0a?w=600&h=750&fit=crop'],
 true, false),

('Acne Studios Relaxed Wool Coat',
 'acne-studios-relaxed-wool-coat',
 'Acne Studios',
 'Oversized double-faced wool coat in Acne Studios'' signature relaxed silhouette. Notched lapels, two patch pockets, and a belt at the waist.',
 '$1,800',
 '12000000-0000-0000-0000-000000000002',
 ARRAY['XS','S','M','L','XL'],
 ARRAY['https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1548549557-dbe9946621da?w=600&h=750&fit=crop'],
 true, false)

ON CONFLICT (slug) DO NOTHING;

-- MEN'S SNEAKERS (10 products, 3 featured)
INSERT INTO products (name, slug, brand, description, price, category_id, sizes, images, in_stock, featured) VALUES

('Balenciaga Triple S Sneakers',
 'balenciaga-triple-s-sneakers',
 'Balenciaga',
 'The iconic Triple S in premium mesh, leather, and suede with an exaggerated triple-layered sole. The sneaker that defined the chunky shoe era.',
 '$995',
 '13000000-0000-0000-0000-000000000001',
 ARRAY['39','40','41','42','43','44','45','46'],
 ARRAY['https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1607522370275-f6fd69d56c4b?w=600&h=750&fit=crop'],
 true, true),

('Gucci Ace Leather Sneakers',
 'gucci-ace-leather-sneakers',
 'Gucci',
 'The Ace sneaker in off-white leather with the iconic green-red-green web stripe detail. A Gucci classic reimagined for the modern wardrobe.',
 '$750',
 '13000000-0000-0000-0000-000000000001',
 ARRAY['39','40','41','42','43','44','45'],
 ARRAY['https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=750&fit=crop'],
 true, true),

('Dior B23 High-Top Sneakers',
 'dior-b23-high-top-sneakers',
 'Dior',
 'The B23 high-top in Dior Oblique canvas with a smooth leather collar and translucent rubber sole. Signature CD patch at the side.',
 '$1,150',
 '13000000-0000-0000-0000-000000000001',
 ARRAY['39','40','41','42','43','44','45'],
 ARRAY['https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&h=750&fit=crop'],
 true, true),

('Golden Goose Superstar Sneakers',
 'golden-goose-superstar-sneakers',
 'Golden Goose',
 'The iconic Golden Goose Superstar in vintage-distressed leather with the signature gold star. Handcrafted in Italy with intentional wear details.',
 '$650',
 '13000000-0000-0000-0000-000000000001',
 ARRAY['36','37','38','39','40','41','42','43','44','45'],
 ARRAY['https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&h=750&fit=crop'],
 true, false),

('Prada America''s Cup Sneakers',
 'prada-americas-cup-sneakers',
 'Prada',
 'The Prada America''s Cup in Prax technical fabric and leather. A design that bridges performance sport and luxury fashion seamlessly.',
 '$890',
 '13000000-0000-0000-0000-000000000001',
 ARRAY['39','40','41','42','43','44','45'],
 ARRAY['https://images.unsplash.com/photo-1584735175315-9d5df23be620?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1590767950092-42b8362368da?w=600&h=750&fit=crop'],
 true, false),

('Maison Margiela Replica Sneakers',
 'maison-margiela-replica-sneakers',
 'Maison Margiela',
 'The Replica in smooth leather with the iconic tabi split-toe silhouette reference number stamped inside. Classic German Army Trainers aesthetic.',
 '$695',
 '13000000-0000-0000-0000-000000000001',
 ARRAY['39','40','41','42','43','44','45','46'],
 ARRAY['https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=750&fit=crop'],
 true, false),

('Alexander McQueen Oversized Sneakers',
 'alexander-mcqueen-oversized-sneakers',
 'Alexander McQueen',
 'The iconic McQueen Oversized Sneaker in off-white leather with a signature exaggerated sole unit. Cream sole, tonal stitching, McQueen embossed at heel.',
 '$590',
 '13000000-0000-0000-0000-000000000001',
 ARRAY['39','40','41','42','43','44','45','46'],
 ARRAY['https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1608667508764-33cf0726b13a?w=600&h=750&fit=crop'],
 true, false)

ON CONFLICT (slug) DO NOTHING;

-- WOMEN'S BAGS (10 products, 4 featured)
INSERT INTO products (name, slug, brand, description, price, category_id, sizes, images, in_stock, featured) VALUES

('Hermes Birkin 30 Togo Leather',
 'hermes-birkin-30-togo',
 'Hermes',
 'The Hermès Birkin 30 in Togo calfskin with palladium hardware. One of the world''s most coveted accessories. Each piece is handcrafted by a single artisan in France.',
 'DM for Price',
 '14000000-0000-0000-0000-000000000002',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=750&fit=crop'],
 true, true),

('Chanel Classic Flap Bag Medium',
 'chanel-classic-flap-bag-medium',
 'Chanel',
 'The medium Classic Flap in quilted lambskin with gold-toned hardware. Interlocking CC clasp, chain leather strap. The quintessential Chanel piece.',
 'DM for Price',
 '14000000-0000-0000-0000-000000000002',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=750&fit=crop'],
 true, true),

('Dior Saddle Bag',
 'dior-saddle-bag',
 'Dior',
 'The iconic Dior Saddle Bag reissued by creative director Maria Grazia Chiuri. In beige Dior Oblique canvas with a smooth calfskin flap and CD clasp.',
 '$3,200',
 '14000000-0000-0000-0000-000000000002',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&h=750&fit=crop'],
 true, true),

('Bottega Veneta Intrecciato Tote',
 'bottega-veneta-intrecciato-tote',
 'Bottega Veneta',
 'The Arco tote in Bottega''s signature intrecciato woven calfskin. Unlined, single compartment with reinforced handles. Understated luxury at its finest.',
 '$4,800',
 '14000000-0000-0000-0000-000000000002',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&h=750&fit=crop'],
 true, true),

('Prada Re-Edition 2005 Saffiano Bag',
 'prada-re-edition-2005-saffiano',
 'Prada',
 'Re-Edition of Prada''s 2005 nylon mini bag now crafted in Saffiano leather. The iconic triangular Prada logo metal plate. Detachable adjustable strap.',
 '$1,450',
 '14000000-0000-0000-0000-000000000002',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1605733513597-a8f8341084e6?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=600&h=750&fit=crop'],
 true, false),

('Saint Laurent Le 5 À 7 Bag',
 'saint-laurent-le-5-a-7-bag',
 'Saint Laurent',
 'The Le 5 à 7 mini in smooth calfskin — a refined mini hobo with a sculptural top handle. Named for the French concept of evening aperitif time.',
 '$1,950',
 '14000000-0000-0000-0000-000000000002',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1571751673-a7cf94f26ce2?w=600&h=750&fit=crop'],
 true, false),

('Celine Triomphe Canvas Bag',
 'celine-triomphe-canvas-bag',
 'Celine',
 'The Triomphe in Celine''s signature canvas with a calfskin trim and the iconic gold-tone Triomphe clasp. Simple, architectural, and immediately recognisable.',
 '$2,200',
 '14000000-0000-0000-0000-000000000002',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1591561954555-607968c989ab?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop'],
 true, false)

ON CONFLICT (slug) DO NOTHING;

-- MEN'S BAGS (5 products)
INSERT INTO products (name, slug, brand, description, price, category_id, sizes, images, in_stock, featured) VALUES

('Goyard Saint Louis Tote PM',
 'goyard-saint-louis-tote-pm',
 'Goyard',
 'The Goyard Saint Louis in the iconic hand-painted Goyardine canvas with natural cowhide leather trim. Reversible with an inner tote. The most recognisable tote on the planet.',
 'DM for Price',
 '14000000-0000-0000-0000-000000000001',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=600&h=750&fit=crop'],
 true, false),

('Rimowa Essential Cabin Aluminium',
 'rimowa-essential-cabin-aluminium',
 'Rimowa',
 'The original Rimowa Aluminium in cabin size. Multiwheel system, flex-divider packing system, and the iconic parallel grooves design. Made in Germany.',
 '$1,025',
 '14000000-0000-0000-0000-000000000001',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600&h=750&fit=crop'],
 true, false),

('Loewe Puzzle Bag Small',
 'loewe-puzzle-bag-small',
 'Loewe',
 'Jonathan Anderson''s architectural masterpiece: the Puzzle Bag in smooth calfskin. Geometric panels and an innovative structure that works as both a shoulder bag and top handle.',
 '$3,100',
 '14000000-0000-0000-0000-000000000001',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1584735175315-9d5df23be620?w=600&h=750&fit=crop'],
 true, false)

ON CONFLICT (slug) DO NOTHING;

-- WATCHES (6 products)
INSERT INTO products (name, slug, brand, description, price, category_id, sizes, images, in_stock, featured) VALUES

('Rolex Daytona Custom Panda Dial',
 'rolex-daytona-custom-panda',
 'Rolex',
 'Rolex Cosmograph Daytona in 904L stainless steel with a custom panda dial. Calibre 4130 movement, 72-hour power reserve, Oysterflex bracelet. Factory stock modification.',
 'DM for Price',
 '18000000-0000-0000-0000-000000000002',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1622434641406-a158123450f9?w=600&h=750&fit=crop'],
 true, true),

('Cartier Santos Large Steel',
 'cartier-santos-large-steel',
 'Cartier',
 'The Santos de Cartier in polished steel with the iconic exposed Roman numeral square dial and visible screws. Interchangeable quick-release bracelets.',
 'DM for Price',
 '18000000-0000-0000-0000-000000000002',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1548169874-53e85f753f1e?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=600&h=750&fit=crop'],
 true, false),

('AP Royal Oak 41mm Blue Dial',
 'ap-royal-oak-41mm-blue-dial',
 'AP',
 'Audemars Piguet Royal Oak in stainless steel with the iconic Grande Tapisserie blue dial. "Jumbo" 41mm case, integrated bracelet, calibre 4302 movement.',
 'DM for Price',
 '18000000-0000-0000-0000-000000000002',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&h=750&fit=crop'],
 true, false),

('Patek Philippe Nautilus 5711',
 'patek-philippe-nautilus-5711',
 'Patek Philippe',
 'The iconic Patek Philippe Nautilus ref. 5711 in stainless steel with a blue horizontal embossed dial. Designed by Gerald Genta in 1976. Calibre 26-330 S C movement.',
 'DM for Price',
 '18000000-0000-0000-0000-000000000002',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1622434641406-a158123450f9?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=600&h=750&fit=crop'],
 true, false),

('Hublot Big Bang Unico Ceramic',
 'hublot-big-bang-unico-ceramic',
 'Hublot',
 'The Big Bang Unico in all-black microblasted ceramic with a skeleton dial exposing the in-house HUB1242 column-wheel flyback chronograph movement.',
 'DM for Price',
 '18000000-0000-0000-0000-000000000002',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1527385352018-3c26dd6c3916?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1580169080538-3e53cdd8bdb8?w=600&h=750&fit=crop'],
 true, false)

ON CONFLICT (slug) DO NOTHING;

-- WALLETS (5 products)
INSERT INTO products (name, slug, brand, description, price, category_id, sizes, images, in_stock, featured) VALUES

('Bottega Veneta Intrecciato Bifold Wallet',
 'bottega-veneta-intrecciato-bifold-wallet',
 'Bottega Veneta',
 'Classic bifold in Bottega''s signature intrecciato woven calfskin. Eight card slots, two billfold compartments. No logo — the craftsmanship speaks for itself.',
 '$590',
 '15000000-0000-0000-0000-000000000001',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1627123424574-724758594785?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600&h=750&fit=crop'],
 true, false),

('Gucci GG Canvas Card Case',
 'gucci-gg-canvas-card-case',
 'Gucci',
 'Compact card holder in Gucci''s iconic GG Supreme canvas with beige and ebony colouring. Three card slots, one centre compartment. Gold-toned metal corner detail.',
 '$320',
 '15000000-0000-0000-0000-000000000001',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1614094082869-cd4e4b2905c7?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1627123424574-724758594785?w=600&h=750&fit=crop'],
 true, false),

('Louis Vuitton Zippy Wallet Monogram',
 'lv-zippy-wallet-monogram',
 'Louis Vuitton',
 'The iconic Zippy Wallet in Monogram canvas with a polished brass zip. Twelve card slots, three billfold compartments, zip coin pouch. A Louis Vuitton essential.',
 '$780',
 '15000000-0000-0000-0000-000000000002',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1591561954555-607968c989ab?w=600&h=750&fit=crop'],
 true, false)

ON CONFLICT (slug) DO NOTHING;

-- BELTS (4 products)
INSERT INTO products (name, slug, brand, description, price, category_id, sizes, images, in_stock, featured) VALUES

('Gucci GG Buckle Leather Belt',
 'gucci-gg-buckle-leather-belt',
 'Gucci',
 'The iconic Gucci belt in black smooth leather with the interlocking GG gold-toned buckle. A fashion staple that transcends seasons.',
 '$420',
 '16000000-0000-0000-0000-000000000001',
 ARRAY['75','80','85','90','95','100'],
 ARRAY['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=600&h=750&fit=crop'],
 true, false),

('Hermes H Buckle Reversible Belt',
 'hermes-h-buckle-reversible-belt',
 'Hermes',
 'The classic Hermès H belt in 32mm reversible calfskin — black on one side, tan on the other. Brushed palladium H-buckle. Made in France.',
 'DM for Price',
 '16000000-0000-0000-0000-000000000001',
 ARRAY['70','75','80','85','90','95','100'],
 ARRAY['https://images.unsplash.com/photo-1559563458-527698bf5295?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=750&fit=crop'],
 true, false),

('Balenciaga BB Monogram Belt',
 'balenciaga-bb-monogram-belt',
 'Balenciaga',
 'All-over BB monogram in smooth calfskin with a polished square silver buckle. A bold statement piece from Balenciaga''s accessories collection.',
 '$595',
 '16000000-0000-0000-0000-000000000001',
 ARRAY['75','80','85','90','95'],
 ARRAY['https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&h=750&fit=crop'],
 true, false)

ON CONFLICT (slug) DO NOTHING;

-- SUNGLASSES (5 products)
INSERT INTO products (name, slug, brand, description, price, category_id, sizes, images, in_stock, featured) VALUES

('Tom Ford FT0248 Sunglasses',
 'tom-ford-ft0248-sunglasses',
 'Tom Ford',
 'The Tom Ford Cyrille in oversized acetate with tinted mineral lenses and gold metal detail. UV400 protection. Iconic Tom Ford signature on the temples.',
 '$450',
 '17000000-0000-0000-0000-000000000001',
 ARRAY['One Size'],
 ARRAY['https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&h=750&fit=crop'],
 true, false),

('Gentle Monster Hailey Sunglasses',
 'gentle-monster-hailey-sunglasses',
 'Gentle Monster',
 'The Hailey collaboration frame from Gentle Monster. Futuristic oval design in acetate with a tinted gradient lens. Lightweight titanium temple inserts.',
 '$280',
 '17000000-0000-0000-0000-000000000002',
 ARRAY['One Size'],
 ARRAY['https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=750&fit=crop'],
 true, false),

('Celine CL40130I Sunglasses',
 'celine-cl40130i-sunglasses',
 'Celine',
 'Geometric cat-eye frames in glossy acetate with gradient smoke lenses. Engraved CELINE PARIS on the temples. A sleek silhouette with retro elegance.',
 '$395',
 '17000000-0000-0000-0000-000000000002',
 ARRAY['One Size'],
 ARRAY['https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1508296695146-257a814070b4?w=600&h=750&fit=crop'],
 true, false)

ON CONFLICT (slug) DO NOTHING;

-- JEWELRY (5 products)
INSERT INTO products (name, slug, brand, description, price, category_id, sizes, images, in_stock, featured) VALUES

('Chrome Hearts Rolling Ring Silver',
 'chrome-hearts-rolling-ring-silver',
 'Chrome Heart',
 'The iconic Chrome Hearts rolling ring in .925 sterling silver. Three interlocking bands, each engraved with the signature cross fleur-de-lis motif. Handcrafted in LA.',
 'DM for Price',
 '19000000-0000-0000-0000-000000000001',
 ARRAY['6','7','8','9','10','11','12'],
 ARRAY['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1573408301185-9519f94bf289?w=600&h=750&fit=crop'],
 true, false),

('Cartier Love Bracelet Yellow Gold',
 'cartier-love-bracelet-yellow-gold',
 'Cartier',
 'The iconic Cartier Love bracelet in 18K yellow gold. Oval-shaped bangle with signature screw motifs, designed to be fastened with the signature Cartier screwdriver.',
 'DM for Price',
 '19000000-0000-0000-0000-000000000002',
 ARRAY['16','17','18','19','20','21'],
 ARRAY['https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=750&fit=crop'],
 true, false),

('Van Cleef & Arpels Alhambra Necklace',
 'van-cleef-arpels-alhambra-necklace',
 'Van Cleef & Arpels',
 'The Vintage Alhambra long necklace in 18K yellow gold with 20 mother-of-pearl lucky charm motifs. A Van Cleef icon since 1968.',
 'DM for Price',
 '19000000-0000-0000-0000-000000000002',
 ARRAY[],
 ARRAY['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1573408301185-9519f94bf289?w=600&h=750&fit=crop'],
 true, false)

ON CONFLICT (slug) DO NOTHING;

-- ACCESSORIES (3 products)
INSERT INTO products (name, slug, brand, description, price, category_id, sizes, images, in_stock, featured) VALUES

('Gucci GG Cashmere Scarf',
 'gucci-gg-cashmere-scarf',
 'Gucci',
 'Luxuriously soft scarf in cashmere with the iconic GG motif woven throughout. Finished with hand-rolled edges and the Gucci logo tag.',
 '$490',
 '11000000-0000-0000-0000-000000000009',
 ARRAY['One Size'],
 ARRAY['https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=600&h=750&fit=crop'],
 true, false),

('Dior Bob Hat Oblique',
 'dior-bob-hat-oblique',
 'Dior',
 'Bucket hat in Dior Oblique canvas with a grosgrain band and embroidered CD icon. A summer essential from the Dior accessories collection.',
 '$650',
 '11000000-0000-0000-0000-000000000009',
 ARRAY['S/M','L/XL'],
 ARRAY['https://images.unsplash.com/photo-1521369909029-2afed882baee?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1472334184872-1067959f372a?w=600&h=750&fit=crop'],
 true, false)

ON CONFLICT (slug) DO NOTHING;

-- WINTER JACKETS (3 products)
INSERT INTO products (name, slug, brand, description, price, category_id, sizes, images, in_stock, featured) VALUES

('Moncler Maya Short Down Jacket',
 'moncler-maya-short-down-jacket',
 'Moncler',
 'The iconic Moncler Maya in a short silhouette. 750-fill-power grey duck down, bonded nylon shell, adjustable hood. The definitive luxury puffer jacket.',
 '$1,650',
 '20000000-0000-0000-0000-000000000001',
 ARRAY['XS','S','M','L','XL','XXL'],
 ARRAY['https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600&h=750&fit=crop'],
 true, false),

('Canada Goose Expedition Parka',
 'canada-goose-expedition-parka',
 'Canada Goose',
 'The Canada Goose Expedition Parka, rated to -30°C. White Duck Down with a fur-trimmed adjustable hood. Arctic Tech shell, rib-knit inner cuffs.',
 '$1,395',
 '20000000-0000-0000-0000-000000000001',
 ARRAY['XS','S','M','L','XL','XXL'],
 ARRAY['https://images.unsplash.com/photo-1544441893-675973e31985?w=600&h=750&fit=crop','https://images.unsplash.com/photo-1548549557-dbe9946621da?w=600&h=750&fit=crop'],
 true, false)

ON CONFLICT (slug) DO NOTHING;
