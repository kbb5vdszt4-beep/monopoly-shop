# MONOPOLY SHOP

Premium luxury fashion boutique — React + Vite + Tailwind + Supabase.

---

## Quick Setup

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and create a free project
2. Note your **Project URL** and **anon key** (Settings → API)
3. Also copy the **service_role key** (Settings → API → Service Role)

### 2. Run the Database Schema

In the Supabase **SQL Editor**, run `supabase/schema.sql` in full.

### 3. Seed the Database

In the Supabase **SQL Editor**, run `supabase/seed.sql` in full.
This inserts all categories and ~75 realistic product listings.

### 4. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
VITE_SUPABASE_SERVICE_KEY=your-service-role-key
VITE_ADMIN_PASSWORD=choose-a-strong-password
VITE_WHATSAPP_NUMBER=15551234567
```

> **Note:** `VITE_SUPABASE_SERVICE_KEY` is used only in the admin panel for write operations. It is not exposed to public users.

### 5. Install & Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

Admin panel: [http://localhost:3000/admin](http://localhost:3000/admin)

---

## Deploy to Netlify

### Option A — Netlify UI (Recommended)

1. Push this repo to GitHub
2. In Netlify, click "Add new site" → "Import an existing project"
3. Connect your GitHub repo
4. Build settings are already in `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Add your environment variables in **Site Settings → Environment Variables**
6. Deploy!

### Option B — Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify deploy --build --prod
```

---

## Admin Panel

Visit `/admin` on your deployed site.

**What you can do:**
- **Dashboard** — See total products, categories, featured items, and out-of-stock count
- **Products** — Add, edit, delete products. Toggle in_stock and featured. Upload image URLs from Supabase Storage.
- **Categories** — Create a tree of top-level and sub-categories. Products are assigned to categories.
- **Settings** — Update WhatsApp number, store name, and hero tagline. Changes are live instantly.

**Image uploads:**
1. Go to your Supabase project → Storage → Create a bucket called `product-images` (set to public)
2. Upload images via the Supabase Storage UI
3. Copy the public URL and paste it into the product form in the admin panel

---

## WhatsApp Integration

All orders are placed via WhatsApp. No checkout system is needed.

- Every product card has a hover-reveal WhatsApp button
- Every product detail page has a full-width "Order via WhatsApp" button
- A floating WhatsApp bubble is visible on all pages
- Messages are pre-filled with the product name
- The WhatsApp number is stored in Supabase `settings` table and is editable from the admin panel

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite 5 |
| Styling | Tailwind CSS 3 |
| Routing | React Router 6 |
| Backend | Supabase (Postgres + Storage) |
| Hosting | Netlify |
| Fonts | Google Fonts (Playfair Display + DM Sans) |

---

## Supabase RLS Notes

- `anon` role: **SELECT only** on all tables
- `service_role`: **Full access** (INSERT/UPDATE/DELETE) — used in admin panel via `VITE_SUPABASE_SERVICE_KEY`
- Never expose the service role key in client-side code outside the admin panel

---

## File Structure

```
src/
  components/
    layout/       Navbar (mega-menu), Footer, FloatingWhatsApp
    ui/           ProductCard, CategoryTile
  context/        SettingsContext (WhatsApp number, tagline)
  lib/            supabase.js, utils.js, categories.js (nav structure)
  pages/
    HomePage.jsx
    CategoryPage.jsx
    ProductPage.jsx
    AdminPage.jsx
    NotFoundPage.jsx
supabase/
  schema.sql      Run first
  seed.sql        Run second
```
