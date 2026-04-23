import { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const SettingsContext = createContext({})

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState({
    whatsapp_number: import.meta.env.VITE_WHATSAPP_NUMBER || '1234567890',
    store_name: 'MONOPOLY SHOP',
    hero_tagline: 'LUXURY. CURATED. DELIVERED.',
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function load() {
      try {
        const { data } = await supabase.from('settings').select('key, value')
        if (data && data.length > 0) {
          const map = {}
          data.forEach(({ key, value }) => { map[key] = value })
          setSettings(prev => ({ ...prev, ...map }))
        }
      } catch {
        // Use defaults if Supabase is not connected
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  return (
    <SettingsContext.Provider value={{ settings, setSettings, loading }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  return useContext(SettingsContext)
}
