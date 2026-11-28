ALTER TABLE model_params
  ALTER COLUMN key TYPE varchar(64),
  ALTER COLUMN description TYPE varchar(255),
  ALTER COLUMN description DROP NOT NULL,
  ADD CONSTRAINT model_params_value_limits
    CHECK (value >= 0 AND value < 'Infinity'),
  ADD CONSTRAINT model_params_range_limits
    CHECK (min_value >= 0 AND max_value < 'Infinity');
