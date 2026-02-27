-- Tabela de configurações do site
CREATE TABLE site_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  key TEXT UNIQUE NOT NULL,
  value TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de banners
CREATE TABLE banners (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  image_url TEXT NOT NULL,
  title TEXT,
  subtitle TEXT,
  link_url TEXT,
  order_index INTEGER DEFAULT 0,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de categorias
CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  icon TEXT,
  color TEXT,
  order_index INTEGER DEFAULT 0,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de produtos (apostilas)
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category_id UUID REFERENCES categories(id),
  organ TEXT,
  position TEXT,
  state TEXT,
  city TEXT,
  description TEXT,
  cover_image TEXT,
  pages_count INTEGER,
  price DECIMAL(10,2),
  original_price DECIMAL(10,2),
  hotmart_url TEXT,
  partner_url TEXT,
  button_type TEXT DEFAULT 'hotmart' CHECK (button_type IN ('hotmart', 'partner', 'both')),
  is_featured BOOLEAN DEFAULT false,
  is_launch BOOLEAN DEFAULT false,
  is_bestseller BOOLEAN DEFAULT false,
  is_presale BOOLEAN DEFAULT false,
  edital_updated BOOLEAN DEFAULT true,
  programmatic_content JSONB,
  rating DECIMAL(3,2) DEFAULT 5.0,
  rating_count INTEGER DEFAULT 0,
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tabela de depoimentos
CREATE TABLE testimonials (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  photo TEXT,
  text TEXT NOT NULL,
  rating INTEGER DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  product_name TEXT,
  approved BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert categorias padrão
INSERT INTO categories (name, slug, icon, color, order_index) VALUES
('Prefeituras', 'prefeituras', '🏛️', '#3B82F6', 1),
('Área Policial', 'area-policial', '👮', '#1E40AF', 2),
('Área Saúde', 'area-saude', '🏥', '#0EA5E9', 3),
('Bancos', 'bancos', '🏦', '#0369A1', 4),
('Educação', 'educacao', '📚', '#2563EB', 5),
('Administrativo', 'administrativo', '📋', '#1D4ED8', 6),
('Pré-venda', 'pre-venda', '⭐', '#7C3AED', 7);

-- Insert configurações padrão
INSERT INTO site_settings (key, value) VALUES
('logo_url', ''),
('site_name', '+QApostilas'),
('site_description', 'Apostilas digitais para concursos públicos'),
('primary_color', '#2563EB'),
('whatsapp', ''),
('email', ''),
('instagram', ''),
('facebook', ''),
('about_text', 'Somos especialistas em materiais para concursos públicos.'),
('hero_title', 'Sua aprovação começa aqui!'),
('hero_subtitle', 'Apostilas atualizadas com o último edital para você passar no concurso');

-- RLS Policies
ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE banners ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- Public read access
CREATE POLICY "Public read site_settings" ON site_settings FOR SELECT USING (true);
CREATE POLICY "Public read banners" ON banners FOR SELECT USING (active = true);
CREATE POLICY "Public read categories" ON categories FOR SELECT USING (active = true);
CREATE POLICY "Public read products" ON products FOR SELECT USING (active = true);
CREATE POLICY "Public read testimonials" ON testimonials FOR SELECT USING (approved = true);

-- Admin write access (authenticated users)
CREATE POLICY "Admin all site_settings" ON site_settings FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin all banners" ON banners FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin all categories" ON categories FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin all products" ON products FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin all testimonials" ON testimonials FOR ALL USING (auth.role() = 'authenticated');
