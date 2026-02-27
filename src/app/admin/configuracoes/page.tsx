'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/Button'

export default function AdminConfiguracoesPage() {
  const [settings, setSettings] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    loadSettings()
  }, [])

  async function loadSettings() {
    const { data } = await supabase.from('site_settings').select('*')
    if (data) {
      const settingsMap: Record<string, string> = {}
      data.forEach(setting => {
        settingsMap[setting.key] = setting.value || ''
      })
      setSettings(settingsMap)
    }
    setLoading(false)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)

    try {
      for (const [key, value] of Object.entries(settings)) {
        await supabase
          .from('site_settings')
          .upsert({ key, value }, { onConflict: 'key' })
      }
      alert('Configurações salvas com sucesso!')
    } catch (error) {
      alert('Erro ao salvar configurações')
    } finally {
      setSaving(false)
    }
  }

  function updateSetting(key: string, value: string) {
    setSettings({ ...settings, [key]: value })
  }

  if (loading) {
    return <div>Carregando...</div>
  }

  return (
    <div className="max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">Configurações do Site</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
          <h2 className="text-xl font-bold">Informações Gerais</h2>

          <div>
            <label className="block text-sm font-medium mb-1">URL da Logo</label>
            <input
              type="url"
              value={settings.logo_url || ''}
              onChange={(e) => updateSetting('logo_url', e.target.value)}
              className="w-full px-3 py-2 border rounded-lg"
              placeholder="https://exemplo.com/logo.png"
            />
            <p className="text-xs text-gray-500 mt-1">URL da imagem da logo do site</p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Nome do Site</label>
            <input
              type="text"
              value={settings.site_name || ''}
              onChange={(e) => updateSetting('site_name', e.target.value)}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Descrição do Site</label>
            <textarea
              value={settings.site_description || ''}
              onChange={(e) => updateSetting('site_description', e.target.value)}
              rows={3}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Cor Primária</label>
            <input
              type="color"
              value={settings.primary_color || '#2563EB'}
              onChange={(e) => updateSetting('primary_color', e.target.value)}
              className="w-full h-12 px-3 py-2 border rounded-lg"
            />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
          <h2 className="text-xl font-bold">Contato</h2>

          <div>
            <label className="block text-sm font-medium mb-1">WhatsApp</label>
            <input
              type="text"
              value={settings.whatsapp || ''}
              onChange={(e) => updateSetting('whatsapp', e.target.value)}
              className="w-full px-3 py-2 border rounded-lg"
              placeholder="5511999999999"
            />
            <p className="text-xs text-gray-500 mt-1">Apenas números com código do país</p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              value={settings.email || ''}
              onChange={(e) => updateSetting('email', e.target.value)}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
          <h2 className="text-xl font-bold">Redes Sociais</h2>

          <div>
            <label className="block text-sm font-medium mb-1">Instagram</label>
            <input
              type="url"
              value={settings.instagram || ''}
              onChange={(e) => updateSetting('instagram', e.target.value)}
              className="w-full px-3 py-2 border rounded-lg"
              placeholder="https://instagram.com/seu_perfil"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Facebook</label>
            <input
              type="url"
              value={settings.facebook || ''}
              onChange={(e) => updateSetting('facebook', e.target.value)}
              className="w-full px-3 py-2 border rounded-lg"
              placeholder="https://facebook.com/sua_pagina"
            />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
          <h2 className="text-xl font-bold">Banner Hero (Homepage)</h2>

          <div>
            <label className="block text-sm font-medium mb-1">Título do Hero</label>
            <input
              type="text"
              value={settings.hero_title || ''}
              onChange={(e) => updateSetting('hero_title', e.target.value)}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Subtítulo do Hero</label>
            <input
              type="text"
              value={settings.hero_subtitle || ''}
              onChange={(e) => updateSetting('hero_subtitle', e.target.value)}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
          <h2 className="text-xl font-bold">Sobre Nós</h2>

          <div>
            <label className="block text-sm font-medium mb-1">Texto da Página "Sobre Nós"</label>
            <textarea
              value={settings.about_text || ''}
              onChange={(e) => updateSetting('about_text', e.target.value)}
              rows={6}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>
        </div>

        <Button type="submit" disabled={saving}>
          {saving ? 'Salvando...' : 'Salvar Configurações'}
        </Button>
      </form>
    </div>
  )
}
