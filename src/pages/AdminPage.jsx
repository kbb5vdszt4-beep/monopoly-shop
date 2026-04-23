import { useState, useEffect, useCallback } from 'react'
import {
  LayoutDashboard, Package, FolderTree, Settings2,
  Plus, Edit3, Trash2, Check, X, Eye, EyeOff,
  ChevronRight, LogOut, Save, Upload, ToggleLeft, ToggleRight,
  Search
} from 'lucide-react'
import { supabase, supabaseAdmin } from '../lib/supabase'
import { useSettings } from '../context/SettingsContext'
import { slugify } from '../lib/utils'

// ─── Password Gate ────────────────────────────────────────────────────────────
function PasswordGate({ onAuth }) {
  const [pw, setPw] = useState('')
  const [error, setError] = useState('')
  const [showPw, setShowPw] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const correct = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123'
    if (pw === correct) {
      sessionStorage.setItem('ms_admin', '1')
      onAuth()
    } else {
      setError('Incorrect password. Please try again.')
      setPw('')
    }
  }

  return (
    <div className="min-h-screen bg-charcoal flex items-center justify-center px-6">
      <div className="bg-white w-full max-w-md p-10">
        <div className="text-center mb-10">
          <h1 className="font-serif text-ink text-3xl font-bold tracking-wide mb-2">MONOPOLY SHOP</h1>
          <p className="text-muted text-xs tracking-ultra uppercase font-sans">Admin Panel</p>
        </div>

        <form onSubmit={submit} className="space-y-5">
          <div className="relative">
            <input
              type={showPw ? 'text' : 'password'}
              value={pw}
              onChange={(e) => { setPw(e.target.value); setError('') }}
              placeholder="Admin password"
              className="w-full border border-gray-200 px-4 py-3 text-sm font-sans focus:outline-none focus:border-gold pr-10"
              required
              autoFocus
            />
            <button
              type="button"
              onClick={() => setShowPw(!showPw)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
            >
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {error && <p className="text-red-500 text-xs font-sans">{error}</p>}

          <button type="submit" className="btn-gold w-full text-center">
            Enter Admin Panel
          </button>
        </form>
      </div>
    </div>
  )
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
const SECTIONS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'products', label: 'Products', icon: Package },
  { id: 'categories', label: 'Categories', icon: FolderTree },
  { id: 'settings', label: 'Settings', icon: Settings2 },
]

function Sidebar({ active, onChange, onLogout }) {
  return (
    <aside className="w-60 bg-charcoal min-h-screen flex flex-col">
      <div className="px-6 py-8 border-b border-white/10">
        <p className="font-serif text-white text-sm tracking-ultra font-bold">MONOPOLY SHOP</p>
        <p className="text-white/30 text-xs font-sans mt-1">Admin Panel</p>
      </div>

      <nav className="flex-1 py-6">
        {SECTIONS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={`w-full flex items-center gap-3 px-6 py-3.5 text-xs tracking-widest uppercase font-sans transition-all ${active === id
              ? 'text-gold bg-white/5 border-l-2 border-gold'
              : 'text-white/50 hover:text-white hover:bg-white/5'
              }`}
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </nav>

      <div className="px-6 py-6 border-t border-white/10">
        <button
          onClick={onLogout}
          className="flex items-center gap-2 text-white/30 hover:text-white text-xs font-sans transition-colors"
        >
          <LogOut size={14} />
          Sign Out
        </button>
      </div>
    </aside>
  )
}

// ─── Dashboard ────────────────────────────────────────────────────────────────
function Dashboard() {
  const [stats, setStats] = useState({ products: 0, categories: 0, featured: 0, outOfStock: 0 })

  useEffect(() => {
    async function load() {
      const [{ count: products }, { count: categories }, { count: featured }, { count: outOfStock }] = await Promise.all([
        supabase.from('products').select('*', { count: 'exact', head: true }),
        supabase.from('categories').select('*', { count: 'exact', head: true }),
        supabase.from('products').select('*', { count: 'exact', head: true }).eq('featured', true),
        supabase.from('products').select('*', { count: 'exact', head: true }).eq('in_stock', false),
      ])
      setStats({ products: products || 0, categories: categories || 0, featured: featured || 0, outOfStock: outOfStock || 0 })
    }
    load()
  }, [])

  const cards = [
    { label: 'Total Products', value: stats.products, color: 'text-ink' },
    { label: 'Categories', value: stats.categories, color: 'text-ink' },
    { label: 'Featured / New', value: stats.featured, color: 'text-gold' },
    { label: 'Out of Stock', value: stats.outOfStock, color: 'text-red-500' },
  ]

  return (
    <div>
      <h2 className="font-serif text-ink text-2xl font-semibold mb-8">Dashboard</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {cards.map(({ label, value, color }) => (
          <div key={label} className="bg-white border border-gray-100 p-6 shadow-sm">
            <p className="text-muted text-xs font-sans tracking-widest uppercase mb-2">{label}</p>
            <p className={`font-serif text-4xl font-bold ${color}`}>{value}</p>
          </div>
        ))}
      </div>

      <div className="bg-gold/5 border border-gold/20 p-6">
        <h3 className="font-serif text-ink text-lg font-semibold mb-2">Quick Tips</h3>
        <ul className="space-y-2 text-sm font-sans text-muted">
          <li className="flex items-start gap-2"><ChevronRight size={14} className="text-gold mt-0.5 flex-shrink-0" /> Add products from the Products section. Toggle "Featured" to show in New Arrivals.</li>
          <li className="flex items-start gap-2"><ChevronRight size={14} className="text-gold mt-0.5 flex-shrink-0" /> Create categories first — products are organized by category.</li>
          <li className="flex items-start gap-2"><ChevronRight size={14} className="text-gold mt-0.5 flex-shrink-0" /> Update your WhatsApp number from Settings — all order buttons update instantly.</li>
          <li className="flex items-start gap-2"><ChevronRight size={14} className="text-gold mt-0.5 flex-shrink-0" /> All changes are live immediately — no need to redeploy the site.</li>
        </ul>
      </div>
    </div>
  )
}

// ─── Product Form ─────────────────────────────────────────────────────────────
function ProductForm({ product, categories, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: product?.name || '',
    slug: product?.slug || '',
    brand: product?.brand || '',
    description: product?.description || '',
    price: product?.price || '',
    category_id: product?.category_id || '',
    sizes: product?.sizes?.join(', ') || '',
    images: product?.images?.join('\n') || '',
    in_stock: product?.in_stock ?? true,
    featured: product?.featured ?? false,
    whatsapp_override: product?.whatsapp_override || '',
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }))

  useEffect(() => {
    if (!product && form.name) {
      update('slug', slugify(form.name))
    }
  }, [form.name])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')

    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim() || slugify(form.name),
      brand: form.brand.trim(),
      description: form.description.trim(),
      price: form.price.trim(),
      category_id: form.category_id || null,
      sizes: form.sizes ? form.sizes.split(',').map(s => s.trim()).filter(Boolean) : [],
      images: form.images ? form.images.split('\n').map(s => s.trim()).filter(Boolean) : [],
      in_stock: form.in_stock,
      featured: form.featured,
      whatsapp_override: form.whatsapp_override.trim() || null,
    }

    const client = supabaseAdmin
    let err
    if (product) {
      ;({ error: err } = await client.from('products').update(payload).eq('id', product.id))
    } else {
      ;({ error: err } = await client.from('products').insert([payload]))
    }

    if (err) {
      setError(err.message)
    } else {
      onSave()
    }
    setSaving(false)
  }

  const inputCls = "w-full border border-gray-200 px-3 py-2.5 text-sm font-sans focus:outline-none focus:border-gold"
  const labelCls = "block text-xs tracking-widest uppercase font-sans text-muted mb-1.5"

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-gray-100 p-8 max-w-2xl">
      <h3 className="font-serif text-ink text-xl font-semibold mb-6">
        {product ? 'Edit Product' : 'Add New Product'}
      </h3>

      {error && <p className="text-red-500 text-xs font-sans mb-4 p-3 bg-red-50">{error}</p>}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <label className={labelCls}>Product Name *</label>
          <input required className={inputCls} value={form.name} onChange={e => update('name', e.target.value)} placeholder="e.g. Gucci GG Canvas Tote" />
        </div>

        <div>
          <label className={labelCls}>Slug (auto-generated)</label>
          <input className={inputCls} value={form.slug} onChange={e => update('slug', e.target.value)} placeholder="gucci-gg-canvas-tote" />
        </div>

        <div>
          <label className={labelCls}>Brand</label>
          <input className={inputCls} value={form.brand} onChange={e => update('brand', e.target.value)} placeholder="e.g. Gucci" />
        </div>

        <div>
          <label className={labelCls}>Price (or leave blank for "DM for Price")</label>
          <input className={inputCls} value={form.price} onChange={e => update('price', e.target.value)} placeholder="e.g. $1,200 or DM for Price" />
        </div>

        <div>
          <label className={labelCls}>Category</label>
          <select className={inputCls} value={form.category_id} onChange={e => update('category_id', e.target.value)}>
            <option value="">— Select Category —</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.parent_name ? `${cat.parent_name} → ` : ''}{cat.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelCls}>Sizes (comma-separated)</label>
          <input className={inputCls} value={form.sizes} onChange={e => update('sizes', e.target.value)} placeholder="XS, S, M, L, XL or 38, 39, 40" />
        </div>

        <div className="md:col-span-2">
          <label className={labelCls}>Description</label>
          <textarea className={inputCls} rows={3} value={form.description} onChange={e => update('description', e.target.value)} placeholder="Product description..." />
        </div>

        <div className="md:col-span-2">
          <label className={labelCls}>Image URLs (one per line — first is primary, second is hover)</label>
          <textarea className={inputCls} rows={3} value={form.images} onChange={e => update('images', e.target.value)} placeholder={"https://example.com/image1.jpg\nhttps://example.com/image2.jpg"} />
          <p className="text-muted text-xs font-sans mt-1">Upload images to Supabase Storage and paste the public URLs here.</p>
        </div>

        <div>
          <label className={labelCls}>WhatsApp Override (optional)</label>
          <input className={inputCls} value={form.whatsapp_override} onChange={e => update('whatsapp_override', e.target.value)} placeholder="Leave blank to use store default" />
        </div>

        <div className="flex flex-col gap-4 pt-2">
          <label className="flex items-center gap-3 cursor-pointer">
            <button type="button" onClick={() => update('in_stock', !form.in_stock)} className={`transition-colors ${form.in_stock ? 'text-green-500' : 'text-gray-300'}`}>
              {form.in_stock ? <ToggleRight size={28} /> : <ToggleLeft size={28} />}
            </button>
            <span className="text-sm font-sans text-ink">In Stock</span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer">
            <button type="button" onClick={() => update('featured', !form.featured)} className={`transition-colors ${form.featured ? 'text-gold' : 'text-gray-300'}`}>
              {form.featured ? <ToggleRight size={28} /> : <ToggleLeft size={28} />}
            </button>
            <span className="text-sm font-sans text-ink">Featured / New Arrival</span>
          </label>
        </div>
      </div>

      <div className="flex gap-3 mt-8">
        <button type="submit" disabled={saving} className="btn-gold flex items-center gap-2">
          {saving ? 'Saving…' : <><Save size={15} />{product ? 'Update Product' : 'Add Product'}</>}
        </button>
        <button type="button" onClick={onCancel} className="btn-ghost">Cancel</button>
      </div>
    </form>
  )
}

// ─── Products Section ─────────────────────────────────────────────────────────
function ProductsSection({ categories }) {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null) // null | 'new' | product obj
  const [search, setSearch] = useState('')
  const [deleting, setDeleting] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false })
    setProducts(data || [])
    setLoading(false)
  }, [])

  useEffect(() => { load() }, [load])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product? This cannot be undone.')) return
    setDeleting(id)
    await supabaseAdmin.from('products').delete().eq('id', id)
    setProducts(prev => prev.filter(p => p.id !== id))
    setDeleting(null)
  }

  const catMap = Object.fromEntries(categories.map(c => [c.id, c.name]))

  const filtered = products.filter(p =>
    !search || p.name?.toLowerCase().includes(search.toLowerCase()) || p.brand?.toLowerCase().includes(search.toLowerCase())
  )

  if (editing !== null) {
    return (
      <ProductForm
        product={editing === 'new' ? null : editing}
        categories={categories}
        onSave={() => { setEditing(null); load() }}
        onCancel={() => setEditing(null)}
      />
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
        <h2 className="font-serif text-ink text-2xl font-semibold">Products ({products.length})</h2>
        <button onClick={() => setEditing('new')} className="btn-gold flex items-center gap-2">
          <Plus size={15} /> Add Product
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-sm">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search by name or brand…"
          className="w-full border border-gray-200 pl-9 pr-4 py-2.5 text-sm font-sans focus:outline-none focus:border-gold"
        />
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => <div key={i} className="bg-gray-100 h-12 animate-pulse" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-muted font-sans">No products found.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Brand</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Featured</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td>
                    <div className="flex items-center gap-3">
                      {p.images?.[0] && (
                        <img src={p.images[0]} alt={p.name} className="w-10 h-10 object-cover flex-shrink-0 bg-gray-100" />
                      )}
                      <span className="font-medium line-clamp-1">{p.name}</span>
                    </div>
                  </td>
                  <td className="text-muted">{p.brand || '—'}</td>
                  <td className="text-muted">{catMap[p.category_id] || '—'}</td>
                  <td className="text-muted">{p.price || 'DM for Price'}</td>
                  <td>
                    <span className={`text-xs font-sans ${p.in_stock ? 'text-green-600' : 'text-red-400'}`}>
                      {p.in_stock ? '● In Stock' : '● Out of Stock'}
                    </span>
                  </td>
                  <td>
                    {p.featured ? <Check size={14} className="text-gold" /> : <span className="text-gray-200">—</span>}
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <button onClick={() => setEditing(p)} className="text-muted hover:text-gold transition-colors">
                        <Edit3 size={15} />
                      </button>
                      <button onClick={() => handleDelete(p.id)} disabled={deleting === p.id} className="text-muted hover:text-red-500 transition-colors">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

// ─── Categories Section ───────────────────────────────────────────────────────
function CategoryForm({ cat, parentOptions, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: cat?.name || '',
    slug: cat?.slug || '',
    parent_id: cat?.parent_id || '',
    sort_order: cat?.sort_order ?? 0,
  })
  const [saving, setSaving] = useState(false)

  const update = (k, v) => setForm(prev => ({ ...prev, [k]: v }))

  useEffect(() => {
    if (!cat && form.name) update('slug', slugify(form.name))
  }, [form.name])

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim() || slugify(form.name),
      parent_id: form.parent_id || null,
      sort_order: Number(form.sort_order) || 0,
    }
    if (cat) {
      await supabaseAdmin.from('categories').update(payload).eq('id', cat.id)
    } else {
      await supabaseAdmin.from('categories').insert([payload])
    }
    setSaving(false)
    onSave()
  }

  const inputCls = "w-full border border-gray-200 px-3 py-2.5 text-sm font-sans focus:outline-none focus:border-gold"
  const labelCls = "block text-xs tracking-widest uppercase font-sans text-muted mb-1.5"

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-gray-100 p-6 max-w-lg mb-6">
      <h3 className="font-serif text-ink text-lg font-semibold mb-5">
        {cat ? 'Edit Category' : 'New Category'}
      </h3>
      <div className="space-y-4">
        <div>
          <label className={labelCls}>Name *</label>
          <input required className={inputCls} value={form.name} onChange={e => update('name', e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Slug</label>
          <input className={inputCls} value={form.slug} onChange={e => update('slug', e.target.value)} />
        </div>
        <div>
          <label className={labelCls}>Parent Category (leave blank for top-level)</label>
          <select className={inputCls} value={form.parent_id} onChange={e => update('parent_id', e.target.value)}>
            <option value="">— Top Level —</option>
            {parentOptions.map(p => (
              <option key={p.id} value={p.id}>{p.name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>Sort Order</label>
          <input type="number" className={inputCls} value={form.sort_order} onChange={e => update('sort_order', e.target.value)} />
        </div>
      </div>
      <div className="flex gap-3 mt-6">
        <button type="submit" disabled={saving} className="btn-gold flex items-center gap-2">
          {saving ? 'Saving…' : <><Save size={14} />{cat ? 'Update' : 'Create'}</>}
        </button>
        <button type="button" onClick={onCancel} className="btn-ghost">Cancel</button>
      </div>
    </form>
  )
}

function CategoriesSection() {
  const [cats, setCats] = useState([])
  const [loading, setLoading] = useState(true)
  const [editing, setEditing] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    const { data } = await supabase.from('categories').select('*').order('sort_order')
    setCats(data || [])
    setLoading(false)
  }, [])

  useEffect(() => { load() }, [load])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this category? Products in it will lose their category assignment.')) return
    await supabaseAdmin.from('categories').delete().eq('id', id)
    setCats(prev => prev.filter(c => c.id !== id))
  }

  const topLevel = cats.filter(c => !c.parent_id)
  const byParent = (parentId) => cats.filter(c => c.parent_id === parentId)

  if (editing !== null) {
    const topLevelOnly = cats.filter(c => !c.parent_id)
    return (
      <CategoryForm
        cat={editing === 'new' ? null : editing}
        parentOptions={topLevelOnly}
        onSave={() => { setEditing(null); load() }}
        onCancel={() => setEditing(null)}
      />
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-serif text-ink text-2xl font-semibold">Categories ({cats.length})</h2>
        <button onClick={() => setEditing('new')} className="btn-gold flex items-center gap-2">
          <Plus size={15} /> Add Category
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[...Array(5)].map((_, i) => <div key={i} className="bg-gray-100 h-10 animate-pulse" />)}
        </div>
      ) : (
        <div className="space-y-1">
          {topLevel.map(cat => (
            <div key={cat.id}>
              <div className="flex items-center justify-between py-2.5 px-4 bg-white border border-gray-100 hover:border-gold/30 transition-colors">
                <span className="text-sm font-sans font-semibold text-ink">{cat.name}</span>
                <div className="flex gap-2">
                  <button onClick={() => setEditing(cat)} className="text-muted hover:text-gold"><Edit3 size={14} /></button>
                  <button onClick={() => handleDelete(cat.id)} className="text-muted hover:text-red-500"><Trash2 size={14} /></button>
                </div>
              </div>
              {byParent(cat.id).map(sub => (
                <div key={sub.id} className="flex items-center justify-between py-2 px-4 ml-6 bg-gray-50 border border-gray-50 hover:border-gold/20 transition-colors">
                  <span className="text-xs font-sans text-muted flex items-center gap-2">
                    <ChevronRight size={12} className="text-gold/40" />
                    {sub.name}
                  </span>
                  <div className="flex gap-2">
                    <button onClick={() => setEditing(sub)} className="text-muted hover:text-gold"><Edit3 size={13} /></button>
                    <button onClick={() => handleDelete(sub.id)} className="text-muted hover:text-red-500"><Trash2 size={13} /></button>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ─── Settings Section ─────────────────────────────────────────────────────────
function SettingsSection() {
  const { settings, setSettings } = useSettings()
  const [form, setForm] = useState(settings)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => { setForm(settings) }, [settings])

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true)
    const entries = Object.entries(form).map(([key, value]) => ({ key, value }))
    for (const { key, value } of entries) {
      await supabaseAdmin.from('settings').upsert({ key, value })
    }
    setSettings(form)
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const inputCls = "w-full border border-gray-200 px-3 py-2.5 text-sm font-sans focus:outline-none focus:border-gold"
  const labelCls = "block text-xs tracking-widest uppercase font-sans text-muted mb-1.5"

  return (
    <div>
      <h2 className="font-serif text-ink text-2xl font-semibold mb-8">Store Settings</h2>

      <form onSubmit={handleSave} className="bg-white border border-gray-100 p-8 max-w-lg space-y-5">
        <div>
          <label className={labelCls}>Store Name</label>
          <input className={inputCls} value={form.store_name || ''} onChange={e => setForm(p => ({ ...p, store_name: e.target.value }))} />
        </div>

        <div>
          <label className={labelCls}>WhatsApp Number (digits only, with country code)</label>
          <input className={inputCls} value={form.whatsapp_number || ''} onChange={e => setForm(p => ({ ...p, whatsapp_number: e.target.value }))} placeholder="e.g. 15551234567" />
          <p className="text-muted text-xs font-sans mt-1">Include country code. E.g. US: 15551234567, UK: 447700900123</p>
        </div>

        <div>
          <label className={labelCls}>Hero Tagline</label>
          <input className={inputCls} value={form.hero_tagline || ''} onChange={e => setForm(p => ({ ...p, hero_tagline: e.target.value }))} />
        </div>

        <button type="submit" disabled={saving} className="btn-gold flex items-center gap-2">
          {saved ? <><Check size={15} /> Saved!</> : saving ? 'Saving…' : <><Save size={15} /> Save Settings</>}
        </button>
      </form>
    </div>
  )
}

// ─── Main Admin Page ──────────────────────────────────────────────────────────
export default function AdminPage() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('ms_admin') === '1')
  const [section, setSection] = useState('dashboard')
  const [categories, setCategories] = useState([])
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false)

  useEffect(() => {
    if (authed) {
      supabase.from('categories').select('*, parent:parent_id(name)').order('sort_order')
        .then(({ data }) => {
          setCategories((data || []).map(c => ({
            ...c,
            parent_name: c.parent?.name || null,
          })))
        })
    }
  }, [authed, section])

  const logout = () => {
    sessionStorage.removeItem('ms_admin')
    setAuthed(false)
  }

  if (!authed) return <PasswordGate onAuth={() => setAuthed(true)} />

  const sectionComponent = {
    dashboard: <Dashboard />,
    products: <ProductsSection categories={categories} />,
    categories: <CategoriesSection />,
    settings: <SettingsSection />,
  }[section]

  return (
    <div className="min-h-screen bg-[#F4F4F4] flex">
      {/* Desktop sidebar */}
      <div className="hidden md:block">
        <Sidebar active={section} onChange={setSection} onLogout={logout} />
      </div>

      {/* Mobile sidebar */}
      {mobileSidebarOpen && (
        <>
          <div className="fixed inset-0 bg-black/60 z-40 md:hidden" onClick={() => setMobileSidebarOpen(false)} />
          <div className="fixed top-0 left-0 z-50 md:hidden">
            <Sidebar active={section} onChange={(s) => { setSection(s); setMobileSidebarOpen(false) }} onLogout={logout} />
          </div>
        </>
      )}

      {/* Main */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Mobile topbar */}
        <div className="md:hidden bg-charcoal px-4 py-4 flex items-center justify-between">
          <button onClick={() => setMobileSidebarOpen(true)} className="text-white">
            <LayoutDashboard size={20} />
          </button>
          <span className="font-serif text-white text-sm tracking-wide">Admin Panel</span>
          <button onClick={logout} className="text-white/50 hover:text-white"><LogOut size={18} /></button>
        </div>

        <div className="flex-1 p-6 md:p-10 overflow-auto">
          {sectionComponent}
        </div>
      </main>
    </div>
  )
}
