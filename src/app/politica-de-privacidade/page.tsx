export default function PoliticaPrivacidadePage() {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Política de Privacidade</h1>

        <div className="max-w-4xl prose prose-lg">
          <p className="text-gray-600 mb-6">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">1. Informações que Coletamos</h2>
            <p>
              O +QApostilas coleta informações fornecidas por você ao navegar em nosso site,
              incluindo dados de navegação e preferências de produtos.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">2. Como Usamos Suas Informações</h2>
            <p>
              Utilizamos as informações coletadas para:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li>Melhorar sua experiência de navegação</li>
              <li>Exibir produtos relevantes aos seus interesses</li>
              <li>Processar solicitações de contato</li>
              <li>Enviar comunicações sobre nossos produtos (se autorizado)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">3. Compartilhamento de Informações</h2>
            <p>
              Este site atua como vitrine para produtos digitais. As compras são realizadas
              através de plataformas parceiras (Hotmart ou sites de parceiros), que possuem
              suas próprias políticas de privacidade.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">4. Cookies</h2>
            <p>
              Utilizamos cookies para melhorar sua experiência de navegação e analisar o
              tráfego do site. Você pode configurar seu navegador para recusar cookies, mas
              isso pode afetar algumas funcionalidades do site.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">5. Segurança</h2>
            <p>
              Implementamos medidas de segurança para proteger suas informações pessoais.
              No entanto, nenhum método de transmissão pela Internet é 100% seguro.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">6. Seus Direitos</h2>
            <p>
              Você tem o direito de:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li>Acessar suas informações pessoais</li>
              <li>Solicitar correção de dados incorretos</li>
              <li>Solicitar exclusão de suas informações</li>
              <li>Revogar consentimento a qualquer momento</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">7. Alterações nesta Política</h2>
            <p>
              Podemos atualizar esta Política de Privacidade periodicamente. Recomendamos
              que você revise esta página regularmente.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">8. Contato</h2>
            <p>
              Se você tiver dúvidas sobre esta Política de Privacidade, entre em contato
              através da nossa <a href="/contato" className="text-primary hover:underline">página de contato</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
