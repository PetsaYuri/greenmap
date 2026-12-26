ALTER TABLE bio_observations
  ADD COLUMN photos text[] NOT NULL DEFAULT '{}';
