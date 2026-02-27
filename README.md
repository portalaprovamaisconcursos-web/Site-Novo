# +QApostilas - Plataforma de Apostilas para Concursos Públicos

Site profissional e moderno para venda de apostilas digitais para concursos públicos, com sistema de administração completo.

![Next.js](https://img.shields.io/badge/Next.js-14.2-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)
![Supabase](https://img.shields.io/badge/Supabase-Latest-3ECF8E)

## 🚀 Funcionalidades

### Frontend (Vitrine)
- ✅ **Homepage moderna** com banner hero, categorias e seções de produtos
- ✅ **Barra de pesquisa** inteligente por concurso, cargo, órgão, estado ou cidade
- ✅ **Categorias organizadas**: Prefeituras, Área Policial, Área Saúde, Bancos, Educação, Administrativo, Pré-venda
- ✅ **Seções estratégicas**: Lançamentos, Mais Vendidas, Destaques, Pré-venda
- ✅ **Páginas de produto completas** com descrição, conteúdo programático, avaliações
- ✅ **Depoimentos de alunos** com fotos e avaliações
- ✅ **Selos de conversão**: Novo, Mais Vendida, Destaque, Pré-venda
- ✅ **Dois tipos de botão de compra**: Hotmart e Site Oficial do Parceiro
- ✅ **Design responsivo** para mobile, tablet e desktop
- ✅ **Páginas institucionais**: Sobre Nós, Contato, Política de Privacidade, Termos de Uso

### Painel Administrativo
- ✅ **Autenticação segura** via Supabase Auth
- ✅ **Dashboard** com estatísticas e atalhos rápidos
- ✅ **Gestão completa de produtos** (criar, editar, excluir)
- ✅ **Gerenciamento de banners** da homepage
- ✅ **Moderação de depoimentos** com aprovação
- ✅ **Configurações do site**: logo, cores, contatos, textos
- ✅ **Conteúdo programático** dinâmico por matéria
- ✅ **Sistema de categorias** customizável

## 🛠️ Stack Tecnológica

- **Framework**: Next.js 14 (App Router)
- **Linguagem**: TypeScript
- **Estilização**: Tailwind CSS
- **Banco de Dados**: Supabase (PostgreSQL)
- **Autenticação**: Supabase Auth
- **Ícones**: Lucide React
- **Deploy**: Vercel

## 📋 Pré-requisitos

- Node.js 18+ instalado
- Conta no Supabase (gratuita)
- Conta no GitHub
- Conta no Vercel (gratuita)

## 🔧 Instalação e Configuração

### 1. Clone o Repositório

```bash
git clone <seu-repositorio>
cd qapostilas
```

### 2. Instale as Dependências

```bash
npm install
```

### 3. Configure o Supabase

#### 3.1. Crie um Projeto no Supabase
1. Acesse [https://supabase.com](https://supabase.com)
2. Crie uma nova conta ou faça login
3. Clique em "New Project"
4. Escolha um nome e senha para o banco de dados

#### 3.2. Execute o Schema SQL
1. No dashboard do Supabase, vá em **SQL Editor**
2. Clique em "New Query"
3. Copie todo o conteúdo do arquivo `supabase/schema.sql`
4. Cole no editor e clique em "Run"
5. Isso criará todas as tabelas, inserirá categorias e configurações padrão

#### 3.3. Configure a Autenticação
1. No Supabase, vá em **Authentication** → **Providers**
2. Habilite "Email" provider
3. Em **Authentication** → **Users**, clique em "Add User"
4. Crie um usuário admin com email e senha

### 4. Configure as Variáveis de Ambiente

Crie um arquivo `.env.local` na raiz do projeto:

```bash
cp .env.local.example .env.local
```

O arquivo já contém as credenciais fornecidas:

```env
NEXT_PUBLIC_SUPABASE_URL=https://cjawxciaybhgabxrrtdh.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_FxH-lFqnf-q0n_mq8sGqTg_eXN23k3Z
```

### 5. Execute o Projeto Localmente

```bash
npm run dev
```

Acesse: [http://localhost:3000](http://localhost:3000)

## 🎨 Personalização Inicial

### 1. Acesse o Painel Admin
- URL: `http://localhost:3000/admin`
- Faça login com o usuário criado no Supabase

### 2. Configure as Informações do Site
- Vá em **Configurações**
- Adicione a URL da logo
- Configure WhatsApp e email
- Personalize cores e textos

### 3. Adicione Banners
- Vá em **Banners**
- Adicione imagens de banner (use links de imagens do Google Drive ou CDN)
- Configure título, subtítulo e ordem

### 4. Cadastre Produtos
- Vá em **Produtos** → **Novo Produto**
- Preencha todas as informações
- Adicione URL da capa (mockup da apostila)
- Configure links de compra (Hotmart ou Parceiro)
- Adicione conteúdo programático por matérias

### 5. Adicione Depoimentos
- Vá em **Depoimentos**
- Adicione depoimentos de alunos
- Inclua foto, nome, avaliação e texto

## 🚀 Deploy no Vercel

### 1. Prepare o GitHub
```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Deploy no Vercel
1. Acesse [https://vercel.com](https://vercel.com)
2. Faça login com GitHub
3. Clique em "New Project"
4. Importe seu repositório
5. Configure as variáveis de ambiente:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Clique em "Deploy"

### 3. Configure Domínio Personalizado (Opcional)
1. No Vercel, vá em **Settings** → **Domains**
2. Adicione seu domínio personalizado
3. Configure os DNS conforme instruções

## 📂 Estrutura do Projeto

```
qapostilas/
├── src/
│   ├── app/                      # Páginas Next.js (App Router)
│   │   ├── admin/               # Painel administrativo
│   │   │   ├── login/          # Login admin
│   │   │   ├── produtos/       # Gestão de produtos
│   │   │   ├── banners/        # Gestão de banners
│   │   │   ├── depoimentos/    # Gestão de depoimentos
│   │   │   └── configuracoes/  # Configurações do site
│   │   ├── apostilas/[slug]/   # Página de produto
│   │   ├── categoria/[slug]/   # Página de categoria
│   │   ├── busca/              # Página de busca
│   │   ├── sobre/              # Sobre nós
│   │   ├── contato/            # Contato
│   │   ├── politica-de-privacidade/
│   │   ├── termos-de-uso/
│   │   ├── layout.tsx          # Layout global
│   │   ├── page.tsx            # Homepage
│   │   └── globals.css         # Estilos globais
│   ├── components/
│   │   ├── layout/             # Header, Footer
│   │   ├── home/               # Componentes da homepage
│   │   ├── product/            # Componentes de produto
│   │   └── ui/                 # Componentes UI reutilizáveis
│   ├── lib/
│   │   ├── supabase.ts         # Cliente Supabase
│   │   └── utils.ts            # Funções utilitárias
│   └── types/
│       └── index.ts            # Tipos TypeScript
├── supabase/
│   └── schema.sql              # Schema do banco de dados
├── .env.local.example          # Exemplo de variáveis de ambiente
├── next.config.js              # Configuração do Next.js
├── tailwind.config.ts          # Configuração do Tailwind
└── package.json                # Dependências
```

## 🎯 Funcionalidades Implementadas

### ✅ Cadastro de Produtos
- Título, slug, categoria
- Órgão, cargo, estado, cidade
- Descrição completa
- URL da capa (mockup)
- Número de páginas
- Preço e preço original
- URLs de compra (Hotmart e/ou Parceiro)
- Tipo de botão de compra
- Destaques (Novo, Mais Vendida, Destaque, Pré-venda)
- Edital atualizado (badge)
- Conteúdo programático por matérias
- Status ativo/inativo

### ✅ Página de Produto
- Layout em 2 colunas
- Imagem grande da capa
- Todas as informações do produto
- Badges de destaque
- Avaliação com estrelas
- Preço com desconto
- Botões de compra configuráveis
- Descrição completa
- Conteúdo programático organizado
- Aviso de material 100% digital

### ✅ Sistema de Busca
- Busca por título, órgão, cargo, estado, cidade
- Resultados em tempo real
- Grid responsivo de produtos

### ✅ Categorias
- 7 categorias pré-configuradas
- Ícones e cores customizáveis
- Páginas de categoria com filtro

### ✅ Depoimentos
- Nome, foto, avaliação (estrelas)
- Texto do depoimento
- Produto relacionado
- Sistema de aprovação

## 📱 Páginas Públicas

| Rota | Descrição |
|------|-----------|
| `/` | Homepage com banner, busca, categorias, produtos |
| `/apostilas/[slug]` | Página detalhada do produto |
| `/categoria/[slug]` | Produtos por categoria |
| `/busca?q=termo` | Resultados de busca |
| `/sobre` | Sobre a empresa |
| `/contato` | Formulário de contato |
| `/politica-de-privacidade` | Política de privacidade |
| `/termos-de-uso` | Termos de uso |

## 🔐 Páginas Admin (Protegidas)

| Rota | Descrição |
|------|-----------|
| `/admin/login` | Login do administrador |
| `/admin` | Dashboard com estatísticas |
| `/admin/produtos` | Lista de produtos |
| `/admin/produtos/novo` | Cadastrar novo produto |
| `/admin/produtos/[id]` | Editar produto |
| `/admin/banners` | Gerenciar banners |
| `/admin/depoimentos` | Gerenciar depoimentos |
| `/admin/configuracoes` | Configurações do site |

## 🎨 Identidade Visual

### Cores Padrão
- **Primária**: `#2563EB` (Azul)
- **Secundária**: `#0EA5E9` (Ciano)
- **Acento**: `#F97316` (Laranja)
- **Fundo**: `#FFFFFF` (Branco)
- **Texto**: `#111827` (Preto)

### Badges
- **Novo**: Verde `#10B981`
- **Mais Vendida**: Laranja `#F97316`
- **Destaque**: Azul `#2563EB`
- **Pré-venda**: Roxo `#7C3AED`

Todas as cores podem ser alteradas no painel de configurações.

## 🔒 Segurança

- Autenticação via Supabase Auth
- Row Level Security (RLS) no banco de dados
- Rotas admin protegidas
- Validação de dados no frontend e backend
- Tokens JWT para sessões

## 📝 Próximos Passos Recomendados

1. **Adicionar mais produtos** no painel admin
2. **Configurar domínio próprio** no Vercel
3. **Adicionar mais banners** para rotação na homepage
4. **Coletar depoimentos** de alunos aprovados
5. **Integrar analytics** (Google Analytics, Vercel Analytics)
6. **Configurar SEO** personalizado por página
7. **Adicionar newsletter** (integração com serviços de email)
8. **Implementar sistema de cupons** de desconto
9. **Adicionar página de FAQ** (Perguntas Frequentes)
10. **Integrar chat** (WhatsApp Web Widget)

## 🐛 Troubleshooting

### Erro: "Invalid API Key"
- Verifique se as variáveis de ambiente estão corretas
- Certifique-se de que o arquivo `.env.local` existe
- Reinicie o servidor de desenvolvimento

### Erro: "Authentication required"
- Verifique se você criou um usuário admin no Supabase
- Limpe o cache do navegador e tente novamente
- Verifique as políticas RLS no Supabase

### Erro ao executar schema.sql
- Execute o SQL em pequenas partes
- Verifique se não há erros de sintaxe
- Certifique-se de estar usando PostgreSQL

## 📄 Licença

Este projeto é proprietário e de uso exclusivo para +QApostilas.

## 🤝 Suporte

Para dúvidas e suporte:
- Email: [seu-email@exemplo.com]
- WhatsApp: [seu-numero]

---

**Desenvolvido com ❤️ para +QApostilas**
