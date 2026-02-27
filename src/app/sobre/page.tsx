import { supabase } from '@/lib/supabase'

async function getAboutText() {
  const { data } = await supabase
    .from('site_settings')
    .select('value')
    .eq('key', 'about_text')
    .single()

  return data?.value || ''
}

export default async function SobrePage() {
  const aboutText = await getAboutText()

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8 text-center">Sobre Nós</h1>
        
        <div className="max-w-3xl mx-auto">
          <div className="prose prose-lg max-w-none mb-8">
            <p className="text-gray-700 text-lg leading-relaxed whitespace-pre-line">
              {aboutText}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-blue-50 rounded-xl p-6 text-center">
              <div className="text-4xl mb-3">🎯</div>
              <h3 className="font-bold text-lg mb-2">Nossa Missão</h3>
              <p className="text-gray-600 text-sm">
                Fornecer material de qualidade para aprovação em concursos públicos
              </p>
            </div>

            <div className="bg-blue-50 rounded-xl p-6 text-center">
              <div className="text-4xl mb-3">👁️</div>
              <h3 className="font-bold text-lg mb-2">Nossa Visão</h3>
              <p className="text-gray-600 text-sm">
                Ser referência em materiais para concursos públicos no Brasil
              </p>
            </div>

            <div className="bg-blue-50 rounded-xl p-6 text-center">
              <div className="text-4xl mb-3">💎</div>
              <h3 className="font-bold text-lg mb-2">Nossos Valores</h3>
              <p className="text-gray-600 text-sm">
                Qualidade, atualização constante e compromisso com o aluno
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-8 mt-12 text-center">
            <h2 className="text-2xl font-bold mb-4">
              Pronto para começar sua jornada?
            </h2>
            <p className="mb-6">
              Explore nossas apostilas e encontre o material perfeito para o seu concurso
            </p>
            <a
              href="/"
              className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Ver Apostilas
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
