-- Migration: Create order_items table
-- Description: Lignes de commande (produits dans une commande)

CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  boutique_id UUID NOT NULL REFERENCES boutiques(id) ON DELETE RESTRICT,

  -- Snapshot du produit au moment de la commande
  product_name VARCHAR(300) NOT NULL,
  product_image TEXT,
  sku VARCHAR(100),

  -- Variante sélectionnée
  variant JSONB, -- Ex: {"size": "M", "color": "Rouge"}

  -- Prix et quantité
  unit_price DECIMAL(10, 2) NOT NULL,
  quantity INT NOT NULL CHECK (quantity > 0),
  subtotal DECIMAL(10, 2) NOT NULL, -- quantity * unit_price

  -- Status spécifique à cet item
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled', 'refunded')),

  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_order_items_order_id ON order_items(order_id);
CREATE INDEX idx_order_items_product_id ON order_items(product_id);
CREATE INDEX idx_order_items_boutique_id ON order_items(boutique_id);

-- Trigger
CREATE TRIGGER update_order_items_updated_at BEFORE UPDATE ON order_items
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

COMMENT ON TABLE order_items IS 'Lignes de commande';
COMMENT ON COLUMN order_items.product_name IS 'Snapshot du nom du produit au moment de la commande';
