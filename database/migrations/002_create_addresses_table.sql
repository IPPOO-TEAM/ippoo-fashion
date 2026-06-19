-- Migration: Create addresses table
-- Description: Adresses de livraison des utilisateurs

CREATE TABLE IF NOT EXISTS addresses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  -- Adresse
  label VARCHAR(100) NOT NULL, -- Ex: "Domicile", "Bureau"
  recipient_name VARCHAR(200) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  address_line1 VARCHAR(255) NOT NULL,
  address_line2 VARCHAR(255),
  city VARCHAR(100) NOT NULL,
  region VARCHAR(100),
  postal_code VARCHAR(20),
  country VARCHAR(100) NOT NULL DEFAULT 'Sénégal',

  -- Géolocalisation
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),

  -- Metadata
  is_default BOOLEAN DEFAULT false,
  delivery_instructions TEXT,

  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  deleted_at TIMESTAMP WITH TIME ZONE
);

-- Indexes
CREATE INDEX idx_addresses_user_id ON addresses(user_id);
CREATE INDEX idx_addresses_is_default ON addresses(is_default);
CREATE INDEX idx_addresses_deleted_at ON addresses(deleted_at);

-- Trigger
CREATE TRIGGER update_addresses_updated_at BEFORE UPDATE ON addresses
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Contrainte: un seul default par utilisateur
CREATE UNIQUE INDEX idx_addresses_user_default ON addresses(user_id)
  WHERE is_default = true AND deleted_at IS NULL;

COMMENT ON TABLE addresses IS 'Adresses de livraison des utilisateurs';
