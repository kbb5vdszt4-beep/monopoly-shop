-- ============================================================
-- MONOPOLY SHOP — Supabase Schema
-- Run this in the Supabase SQL Editor
-- ============================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── CATEGORIES ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS categories (
  id          uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name        text NOT NULL,
  slug        text UNIQUE NOT NULL,
  parent_id   uuid REFERENCES categories(id) ON DELETE SET NULL,
  sort_order  int DEFAULT 0,
  created_at  timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_categories_parent ON categories(parent_id);
CREATE INDEX IF NOT EXISTS idx_categories_slug   ON categories(slug);

-- ─── PRODUCTS ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS products (
  id                 uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name               text NOT NULL,
  slug               text UNIQUE NOT NULL,
  brand              text,
  description        text,
  price              text,
  category_id        uuid REFERENCES categories(id) ON DELETE SET NULL,
  sizes              text[] DEFAULT '{}',
  images             text[] DEFAULT '{}',
  whatsapp_override  text,
  in_stock           boolean DEFAULT true,
  featured           boolean DEFAULT false,
  created_at         timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_products_category  ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_products_featured  ON products(featured);
CREATE INDEX IF NOT EXISTS idx_products_slug      ON products(slug);
CREATE INDEX IF NOT EXISTS idx_products_brand     ON products(brand);

-- ─── SETTINGS ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS settings (
  key    text PRIMARY KEY,
  value  text NOT NULL DEFAULT ''
);

-- ─── ROW LEVEL SECURITY ─────────────────────────────────────

-- Categories: public read
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read categories"
  ON categories FOR SELECT
  USING (true);

CREATE POLICY "Service role can manage categories"
  ON categories FOR ALL
  USING (auth.role() = 'service_role');

-- Products: public read
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read products"
  ON products FOR SELECT
  USING (true);

CREATE POLICY "Service role can manage products"
  ON products FOR ALL
  USING (auth.role() = 'service_role');

-- Settings: public read
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read settings"
  ON settings FOR SELECT
  USING (true);

CREATE POLICY "Service role can manage settings"
  ON settings FOR ALL
  USING (auth.role() = 'service_role');

-- ─── DEFAULT SETTINGS ────────────────────────────────────────
INSERT INTO settings (key, value) VALUES
  ('store_name',    'MONOPOLY SHOP'),
  ('hero_tagline',  'LUXURY. CURATED. DELIVERED.'),
  ('whatsapp_number', '15551234567')
ON CONFLICT (key) DO NOTHING;
