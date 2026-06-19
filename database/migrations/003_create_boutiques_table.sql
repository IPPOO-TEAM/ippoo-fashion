-- Migration: Create boutiques table
-- Description: Boutiques des vendeurs sur la marketplace

CREATE TABLE IF NOT EXISTS boutiques (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  -- Informations boutique
  name VARCHAR(200) NOT NULL,
  slug VARCHAR(200) UNIQUE NOT NULL,
  description TEXT,
  logo_url TEXT,
  banner_url TEXT,

  -- Contact
  email VARCHAR(255),
  phone VARCHAR(20),
  whatsapp VARCHAR(20),

  -- Adresse
  address VARCHAR(255),
  city VARCHAR(100),
  region VARCHAR(100),
  country VARCHAR(100) DEFAULT 'Sénégal',

  -- Réseaux sociaux
  instagram_handle VARCHAR(100),
  facebook_url TEXT,
  website_url TEXT,

  -- Statistiques
  total_products INT DEFAULT 0,
  total_sales INT DEFAULT 0,
  rating DECIMAL(3, 2) DEFAULT 0.00,
  total_reviews INT DEFAULT 0,

  -- Status
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'suspended', 'closed')),
  verified BOOLEAN DEFAULT false,
  verified_at TIMESTAMP WITH TIME ZONE,

  -- Paramètres
  accepts_returns BOOLEAN DEFAULT true,
  return_days INT DEFAULT 14,
  shipping_zones JSONB, -- Ex: ["Dakar", "Thiès", "National"]

  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP WITH TIME ZONE
);

-- Indexes
CREATE INDEX idx_boutiques_owner_id ON boutiques(owner_id);
CREATE INDEX idx_boutiques_slug ON boutiques(slug);
CREATE INDEX idx_boutiques_status ON boutiques(status);
CREATE INDEX idx_boutiques_verified ON boutiques(verified);
CREATE INDEX idx_boutiques_created_at ON boutiques(created_at);

-- Trigger
CREATE TRIGGER update_boutiques_updated_at BEFORE UPDATE ON boutiques
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

COMMENT ON TABLE boutiques IS 'Boutiques des vendeurs';
COMMENT ON COLUMN boutiques.status IS 'Status: pending (en attente validation), active, suspended, closed';
