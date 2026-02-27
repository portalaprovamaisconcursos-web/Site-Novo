export default function TermosUsoPage() {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Termos de Uso</h1>

        <div className="max-w-4xl prose prose-lg">
          <p className="text-gray-600 mb-6">
            Última atualização: {new Date().toLocaleDateString('pt-BR')}
          </p>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">1. Aceitação dos Termos</h2>
            <p>
              Ao acessar e usar o site +QApostilas, você concorda em cumprir estes Termos de Uso.
              Se você não concordar com algum dos termos, não deve usar nosso site.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">2. Descrição do Serviço</h2>
            <p>
              O +QApostilas é uma plataforma de divulgação de materiais digitais (apostilas)
              para concursos públicos. Este site atua como vitrine, e as compras são
              processadas por plataformas terceiras (Hotmart ou sites parceiros).
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">3. Processo de Compra</h2>
            <p>
              Importante:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li>Este site <strong>não processa pagamentos diretamente</strong></li>
              <li>Ao clicar em "Comprar", você será redirecionado para a plataforma do parceiro</li>
              <li>O pagamento, entrega e suporte são de responsabilidade da plataforma parceira</li>
              <li>Verifique a política de reembolso e garantia na plataforma do parceiro</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">4. Propriedade Intelectual</h2>
            <p>
              Todo o conteúdo deste site, incluindo textos, imagens, logotipos e design,
              é propriedade do +QApostilas ou de seus parceiros e está protegido por leis
              de direitos autorais.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">5. Uso Aceitável</h2>
            <p>
              Você concorda em não:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li>Usar o site para fins ilegais ou não autorizados</li>
              <li>Tentar acessar áreas restritas do site</li>
              <li>Copiar ou reproduzir conteúdo sem autorização</li>
              <li>Interferir no funcionamento do site</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">6. Isenção de Responsabilidade</h2>
            <p>
              O +QApostilas não se responsabiliza por:
            </p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li>Problemas com transações realizadas em plataformas parceiras</li>
              <li>Qualidade ou atualização dos materiais vendidos pelos parceiros</li>
              <li>Interrupções ou erros no funcionamento do site</li>
              <li>Resultados obtidos pelos usuários em concursos públicos</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">7. Links para Sites Externos</h2>
            <p>
              Nosso site contém links para sites externos (parceiros e plataformas de pagamento).
              Não nos responsabilizamos pelo conteúdo ou práticas desses sites.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">8. Modificações dos Termos</h2>
            <p>
              Reservamos o direito de modificar estes Termos de Uso a qualquer momento.
              As alterações entram em vigor imediatamente após a publicação no site.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">9. Lei Aplicável</h2>
            <p>
              Estes Termos de Uso são regidos pelas leis da República Federativa do Brasil.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-bold mb-4">10. Contato</h2>
            <p>
              Para questões sobre estes Termos de Uso, entre em contato através da nossa{' '}
              <a href="/contato" className="text-primary hover:underline">página de contato</a>.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
