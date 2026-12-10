ALTER TABLE scenarios
  ADD COLUMN is_published boolean NOT NULL DEFAULT false,
  ADD COLUMN public_code uuid NOT NULL DEFAULT gen_random_uuid() UNIQUE;

CREATE INDEX scenarios_published_created_at_idx
  ON scenarios (created_at DESC)
  WHERE is_published;
