'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { Menu, X, ChevronDown, Lock } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { SiteSetting, Category } from '@/types'

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false)
  const [logoUrl, setLogoUrl] = useState('')
  const [siteName, setSiteName] = useState('+QApostilas')
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    loadSettings()
    loadCategories()
  }, [])

  async function loadSettings() {
    const { data } = await supabase
      .from('site_settings')
      .select('*')
      .in('key', ['logo_url', 'site_name'])

    if (data) {
      const logo = data.find(s => s.key === 'logo_url')
      const name = data.find(s => s.key === 'site_name')
      if (logo?.value) setLogoUrl(logo.value)
      if (name?.value) setSiteName(name.value)
    }
  }

  async function loadCategories() {
    const { data } = await supabase
      .from('categories')
      .select('*')
      .eq('active', true)
      .order('order_index')

    if (data) setCategories(data)
  }

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            {logoUrl ? (
              <Image 
                src={logoUrl} 
                alt={siteName} 
                width={150} 
                height={40}
                className="h-10 w-auto"
              />
            ) : (
              <span className="text-2xl font-bold text-primary">{siteName}</span>
            )}
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-gray-700 hover:text-primary font-medium">
              Home
            </Link>
            
            <div 
              className="relative"
              onMouseEnter={() => setIsCategoriesOpen(true)}
              onMouseLeave={() => setIsCategoriesOpen(false)}
            >
              <button className="flex items-center gap-1 text-gray-700 hover:text-primary font-medium">
                Categorias
                <ChevronDown size={16} />
              </button>
              
              {isCategoriesOpen && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-lg py-2">
                  {categories.map(cat => (
                    <Link
                      key={cat.id}
                      href={`/categoria/${cat.slug}`}
                      className="block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-primary"
                    >
                      <span className="mr-2">{cat.icon}</span>
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/?section=lancamentos" className="text-gray-700 hover:text-primary font-medium">
              Lançamentos
            </Link>
            
            <Link href="/?section=mais-vendidas" className="text-gray-700 hover:text-primary font-medium">
              Mais Vendidas
            </Link>
            
            <Link href="/sobre" className="text-gray-700 hover:text-primary font-medium">
              Sobre Nós
            </Link>
            
            <Link href="/contato" className="text-gray-700 hover:text-primary font-medium">
              Contato
            </Link>

            <Link 
              href="/admin"
              className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 font-medium"
            >
              <Lock size={16} />
              Admin
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            <Link 
              href="/" 
              className="block py-2 text-gray-700 hover:text-primary font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            
            <div className="py-2">
              <button 
                className="flex items-center justify-between w-full text-gray-700 hover:text-primary font-medium"
                onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
              >
                Categorias
                <ChevronDown size={16} />
              </button>
              
              {isCategoriesOpen && (
                <div className="ml-4 mt-2 space-y-2">
                  {categories.map(cat => (
                    <Link
                      key={cat.id}
                      href={`/categoria/${cat.slug}`}
                      className="block py-1 text-gray-600 hover:text-primary"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <span className="mr-2">{cat.icon}</span>
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link 
              href="/?section=lancamentos" 
              className="block py-2 text-gray-700 hover:text-primary font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Lançamentos
            </Link>
            
            <Link 
              href="/?section=mais-vendidas" 
              className="block py-2 text-gray-700 hover:text-primary font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Mais Vendidas
            </Link>
            
            <Link 
              href="/sobre" 
              className="block py-2 text-gray-700 hover:text-primary font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Sobre Nós
            </Link>
            
            <Link 
              href="/contato" 
              className="block py-2 text-gray-700 hover:text-primary font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Contato
            </Link>

            <Link 
              href="/admin"
              className="flex items-center gap-2 mt-4 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 font-medium justify-center"
              onClick={() => setIsMenuOpen(false)}
            >
              <Lock size={16} />
              Admin
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}
