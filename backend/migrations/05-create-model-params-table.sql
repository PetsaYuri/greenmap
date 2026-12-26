CREATE TABLE model_params (
  key text PRIMARY KEY,
  value double precision NOT NULL,
  min_value double precision,
  max_value double precision,
  description text NOT NULL,
  CHECK (
    (min_value IS NULL AND max_value IS NULL)
    OR (min_value IS NOT NULL AND max_value IS NOT NULL)
  ),
  CHECK (value BETWEEN min_value AND max_value)
);
