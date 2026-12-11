ALTER TABLE bio_observations
  ADD COLUMN rejection_reason text NOT NULL DEFAULT '',
  ADD COLUMN previous_versions jsonb NOT NULL DEFAULT '[]';
