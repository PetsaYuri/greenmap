ALTER TABLE users
  ADD COLUMN refresh_token text NOT NULL UNIQUE,
  ADD COLUMN refresh_token_expires_at timestamptz NOT NULL;
