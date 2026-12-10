ALTER TABLE green_area
  ADD COLUMN version integer NOT NULL DEFAULT 1,
  ADD COLUMN changed_at timestamptz NOT NULL DEFAULT 'epoch',
  ADD COLUMN valid_to timestamptz;

ALTER TABLE green_area
  ALTER COLUMN changed_at SET DEFAULT now();
