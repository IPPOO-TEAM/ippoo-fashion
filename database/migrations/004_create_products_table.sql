-- Migration: Create products table
-- Description: Produits de la marketplace

CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  boutique_id UUID NOT NULL REFERENCES boutiques(id) ON DELETE CASCADE,

  -- Informations produit
  name VARCHAR(300) NOT NULL,
  slug VARCHAR(300) NOT NULL,
  description TEXT,
  short_description VARCHAR(500),

  -- Prix
  price DECIMAL(10, 2) NOT NULL,
  old_price DECIMAL(10, 2),
  currency VARCHAR(10) DEFAULT 'FCFA',
  cost_price DECIMAL(10, 2), -- Prix de revient (privé)

  -- Stock
  stock_quantity INT DEFAULT 0,
  sku VARCHAR(100) UNIQUE,
  barcode VARCHAR(100),
  track_stock BOOLEAN DEFAULT true,

  -- Catégorisation
  category VARCHAR(100),
  subcategory VARCHAR(100),
  tags TEXT[], -- Ex: ['wax', 'ankara', 'traditionnel']

  -- Variantes
  has_variants BOOLEAN DEFAULT false,
  variants JSONB, -- Ex: [{"size": "M", "color": "Rouge", "stock": 5}]

  -- Images
  images JSONB NOT NULL, -- Ex: ["url1", "url2", "url3"]
  featured_image TEXT,

  -- Dimensions & Poids (pour shipping)
  weight DECIMAL(10, 2), -- en kg
  length DECIMAL(10, 2), -- en cm
  width DECIMAL(10, 2),
  height DECIMAL(10, 2),

  -- SEO
  meta_title VARCHAR(200),
  meta_description VARCHAR(500),

  -- Statistiques
  view_count INT DEFAULT 0,
  sales_count INT DEFAULT 0,
  rating DECIMAL(3, 2) DEFAULT 0.00,
  review_count INT DEFAULT 0,

  -- Status
  status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'out_of_stock', 'archived')),
  featured BOOLEAN DEFAULT false,

  -- Timestamps
  published_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP WITH TIME ZONE
);

-- Indexes
CREATE INDEX idx_products_boutique_id ON products(boutique_id);
CREATE INDEX idx_products_slug ON products(slug);
CREATE INDEX idx_products_sku ON products(sku);
CREATE INDEX idx_products_status ON products(status);
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_featured ON products(featured);
CREATE INDEX idx_products_price ON products(price);
CREATE INDEX idx_products_created_at ON products(created_at);
CREATE INDEX idx_products_tags ON products USING GIN(tags);

-- Trigger
CREATE TRIGGER update_products_updated_at BEFORE UPDATE ON products
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

COMMENT ON TABLE products IS 'Produits de la marketplace';
COMMENT ON COLUMN products.variants IS 'Variantes du produit (tailles, couleurs, etc.)';
