# 🚀 Guia Rápido de Deploy - +QApostilas

## Passo a Passo Rápido para Colocar o Site no Ar

### 1️⃣ Preparar o Supabase (5 minutos)

1. Acesse [supabase.com](https://supabase.com) e faça login
2. O projeto já está criado: `https://cjawxciaybhgabxrrtdh.supabase.co`
3. Vá em **SQL Editor** → **New Query**
4. Copie e cole todo o conteúdo de `supabase/schema.sql`
5. Clique em **Run** para criar todas as tabelas

### 2️⃣ Criar Usuário Admin (2 minutos)

1. No Supabase, vá em **Authentication** → **Users**
2. Clique em **Add User** (manual)
3. Crie com:
   - Email: `admin@qapostilas.com` (ou outro de sua preferência)
   - Senha: `sua-senha-segura`
4. Confirme automaticamente o email

### 3️⃣ Subir para o GitHub (3 minutos)

```bash
# Na pasta do projeto
git init
git add .
git commit -m "Initial commit - +QApostilas"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/qapostilas.git
git push -u origin main
```

### 4️⃣ Deploy no Vercel (5 minutos)

1. Acesse [vercel.com](https://vercel.com)
2. Faça login com GitHub
3. Clique em **Add New...** → **Project**
4. Selecione o repositório `qapostilas`
5. Configure as **Environment Variables**:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://cjawxciaybhgabxrrtdh.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_FxH-lFqnf-q0n_mq8sGqTg_eXN23k3Z
   ```
6. Clique em **Deploy**
7. Aguarde 2-3 minutos

✅ **Pronto! Seu site está no ar!**

### 5️⃣ Configurar o Site (10 minutos)

1. Acesse `seu-site.vercel.app/admin`
2. Faça login com o usuário criado
3. Vá em **Configurações** e adicione:
   - URL da Logo (use Google Drive ou Imgur)
   - Nome do site: `+QApostilas`
   - WhatsApp, Email
   - Redes sociais

4. Vá em **Banners** e adicione pelo menos 1 banner:
   - Pegue uma imagem no Google Drive
   - Cole a URL compartilhável
   - Adicione título e subtítulo

5. Vá em **Produtos** → **Novo Produto**:
   - Cadastre a primeira apostila
   - Use imagens via URL (Google Drive, Imgur, etc)

### 6️⃣ Domínio Próprio (Opcional - 10 minutos)

Se você já tem um domínio:

1. No Vercel, vá em **Settings** → **Domains**
2. Adicione seu domínio (ex: `qapostilas.com.br`)
3. Configure no seu provedor de domínio:
   - Tipo: `CNAME`
   - Nome: `@` ou `www`
   - Valor: `cname.vercel-dns.com`
4. Aguarde propagação (até 24h, geralmente 1h)

## 📝 Checklist Pós-Deploy

- [ ] Site funcionando na URL do Vercel
- [ ] Login admin funcionando
- [ ] Configurações do site preenchidas
- [ ] Pelo menos 1 banner adicionado
- [ ] Pelo menos 3 produtos cadastrados
- [ ] Pelo menos 2 depoimentos adicionados
- [ ] Páginas testadas (Home, Produto, Busca, Contato)
- [ ] Teste no mobile

## 🆘 Problemas Comuns

### "Cannot connect to database"
- Verifique se as variáveis de ambiente estão corretas no Vercel
- Certifique-se de que executou o `schema.sql` no Supabase

### "Authentication failed"
- Verifique se criou o usuário admin no Supabase
- Tente fazer logout e login novamente
- Limpe o cache do navegador

### "Images não aparecem"
- Use URLs públicas de imagens (Google Drive em modo público, Imgur, etc)
- Evite links que expiram ou requerem login

### "Site muito lento"
- Normal na primeira visita (cold start do Vercel gratuito)
- Após alguns acessos, fica mais rápido
- Considere upgrade do plano Vercel se necessário

## 📱 URLs Importantes

- **Site**: `https://seu-projeto.vercel.app`
- **Admin**: `https://seu-projeto.vercel.app/admin`
- **Supabase**: `https://app.supabase.com/project/cjawxciaybhgabxrrtdh`
- **Vercel**: `https://vercel.com/seu-usuario/qapostilas`

## 🎯 Próximos Passos

1. Cadastre mais produtos (pelo menos 10-20)
2. Adicione mais banners (3-5 para rotação)
3. Colete depoimentos reais de alunos
4. Configure Google Analytics (opcional)
5. Divulgue o site nas redes sociais
6. Configure domínio próprio (se ainda não tiver)

## 💡 Dicas de Conteúdo

### Para adicionar imagens via Google Drive:
1. Faça upload no Google Drive
2. Clique direito → Compartilhar → Qualquer pessoa com o link
3. Copie o ID do link (parte entre `/d/` e `/view`)
4. Use: `https://drive.google.com/uc?export=view&id=SEU_ID_AQUI`

### Para hospedar imagens gratuitamente:
- [Imgur](https://imgur.com) - Fácil e rápido
- [Cloudinary](https://cloudinary.com) - Profissional
- Google Drive - Familiar

---

**🎉 Parabéns! Seu site está no ar!**

Qualquer dúvida, revise o README.md completo.
