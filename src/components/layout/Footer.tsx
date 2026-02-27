'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Mail, Phone, Facebook, Instagram } from 'lucide-react'
import { supabase } from '@/lib/supabase'

export function Footer() {
  const [settings, setSettings] = useState<Record<string, string>>({})

  useEffect(() => {
    loadSettings()
  }, [])

  async function loadSettings() {
    const { data } = await supabase
      .from('site_settings')
      .select('*')

    if (data) {
      const settingsMap: Record<string, string> = {}
      data.forEach(setting => {
        settingsMap[setting.key] = setting.value || ''
      })
      setSettings(settingsMap)
    }
  }

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo e Descrição */}
          <div className="col-span-1 md:col-span-2">
            {settings.logo_url ? (
              <Image 
                src={settings.logo_url} 
                alt={settings.site_name || '+QApostilas'} 
                width={150} 
                height={40}
                className="h-10 w-auto mb-4"
              />
            ) : (
              <h3 className="text-2xl font-bold mb-4">{settings.site_name || '+QApostilas'}</h3>
            )}
            <p className="text-gray-400 mb-4">
              {settings.site_description || 'Apostilas digitais para concursos públicos'}
            </p>
            <p className="text-sm text-gray-500">
              Este site atua como vitrine. A finalização da compra é realizada diretamente na plataforma do parceiro.
            </p>
          </div>

          {/* Links Úteis */}
          <div>
            <h4 className="font-bold mb-4">Links Úteis</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/sobre" className="text-gray-400 hover:text-white transition">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/contato" className="text-gray-400 hover:text-white transition">
                  Contato
                </Link>
              </li>
              <li>
                <Link href="/politica-de-privacidade" className="text-gray-400 hover:text-white transition">
                  Política de Privacidade
                </Link>
              </li>
              <li>
                <Link href="/termos-de-uso" className="text-gray-400 hover:text-white transition">
                  Termos de Uso
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="font-bold mb-4">Contato</h4>
            <ul className="space-y-3">
              {settings.whatsapp && (
                <li>
                  <a 
                    href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition"
                  >
                    <Phone size={18} />
                    WhatsApp
                  </a>
                </li>
              )}
              {settings.email && (
                <li>
                  <a 
                    href={`mailto:${settings.email}`}
                    className="flex items-center gap-2 text-gray-400 hover:text-white transition"
                  >
                    <Mail size={18} />
                    {settings.email}
                  </a>
                </li>
              )}
            </ul>

            {/* Redes Sociais */}
            <div className="flex gap-4 mt-6">
              {settings.instagram && (
                <a
                  href={settings.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition"
                >
                  <Instagram size={24} />
                </a>
              )}
              {settings.facebook && (
                <a
                  href={settings.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition"
                >
                  <Facebook size={24} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} {settings.site_name || '+QApostilas'}. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
