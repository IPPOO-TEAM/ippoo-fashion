-- Migration: Create notifications table
-- Description: Notifications utilisateurs

CREATE TABLE IF NOT EXISTS notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  -- Type de notification
  type VARCHAR(100) NOT NULL, -- Ex: "order_confirmed", "product_shipped", "new_message"

  -- Contenu
  title VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  icon VARCHAR(100),

  -- Lien d'action
  action_url TEXT,
  action_label VARCHAR(100),

  -- Données contextuelles
  metadata JSONB, -- Ex: {"order_id": "...", "product_id": "..."}

  -- Status
  read BOOLEAN DEFAULT false,
  read_at TIMESTAMP WITH TIME ZONE,

  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_notifications_user_id ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(read);
CREATE INDEX idx_notifications_type ON notifications(type);
CREATE INDEX idx_notifications_created_at ON notifications(created_at);

COMMENT ON TABLE notifications IS 'Notifications utilisateurs';
COMMENT ON COLUMN notifications.metadata IS 'Données contextuelles (IDs, etc.)';
