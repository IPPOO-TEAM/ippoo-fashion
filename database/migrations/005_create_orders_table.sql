-- Migration: Create orders table
-- Description: Commandes des clients

CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number VARCHAR(50) UNIQUE NOT NULL, -- Ex: "CMD-2026-4521"
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,

  -- Montants
  subtotal DECIMAL(10, 2) NOT NULL,
  shipping_cost DECIMAL(10, 2) DEFAULT 0,
  tax DECIMAL(10, 2) DEFAULT 0,
  discount DECIMAL(10, 2) DEFAULT 0,
  total DECIMAL(10, 2) NOT NULL,
  currency VARCHAR(10) DEFAULT 'FCFA',

  -- Adresse de livraison
  shipping_address JSONB NOT NULL, -- Copie de l'adresse au moment de la commande

  -- Facturation
  billing_address JSONB,

  -- Contact
  customer_email VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(20),

  -- Livraison
  shipping_method VARCHAR(100),
  tracking_number VARCHAR(200),
  estimated_delivery_date DATE,
  delivered_at TIMESTAMP WITH TIME ZONE,

  -- Paiement
  payment_method VARCHAR(100) NOT NULL, -- Ex: "orange_money", "wave", "carte_bancaire"
  payment_status VARCHAR(50) DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  paid_at TIMESTAMP WITH TIME ZONE,
  transaction_id VARCHAR(200),

  -- Status
  status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded')),

  -- Notes
  customer_notes TEXT,
  admin_notes TEXT,

  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  cancelled_at TIMESTAMP WITH TIME ZONE,
  deleted_at TIMESTAMP WITH TIME ZONE
);

-- Indexes
CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_order_number ON orders(order_number);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_payment_status ON orders(payment_status);
CREATE INDEX idx_orders_created_at ON orders(created_at);

-- Trigger
CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

COMMENT ON TABLE orders IS 'Commandes des clients';
COMMENT ON COLUMN orders.shipping_address IS 'Copie snapshot de l\'adresse de livraison';
