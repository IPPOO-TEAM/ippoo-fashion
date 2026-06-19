-- Migration: Create sessions table
-- Description: Sessions utilisateurs actives (pour sécurité)

CREATE TABLE IF NOT EXISTS sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,

  -- Session
  token VARCHAR(500) UNIQUE NOT NULL,
  device_name VARCHAR(200),
  device_type VARCHAR(50), -- Ex: "desktop", "mobile", "tablet"
  browser VARCHAR(100),
  os VARCHAR(100),

  -- Localisation
  ip_address INET NOT NULL,
  country VARCHAR(100),
  city VARCHAR(100),

  -- Activité
  last_activity_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP WITH TIME ZONE NOT NULL,

  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes
CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE INDEX idx_sessions_token ON sessions(token);
CREATE INDEX idx_sessions_expires_at ON sessions(expires_at);
CREATE INDEX idx_sessions_last_activity_at ON sessions(last_activity_at);

COMMENT ON TABLE sessions IS 'Sessions utilisateurs actives';
COMMENT ON COLUMN sessions.token IS 'Token de session JWT ou similaire';
