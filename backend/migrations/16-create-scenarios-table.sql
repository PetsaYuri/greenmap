CREATE TABLE scenarios (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id integer NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  baseline_version_id integer NOT NULL REFERENCES baseline_version (id),
  name text NOT NULL,
  plantings jsonb NOT NULL,
  forecast jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX scenarios_user_id_idx
  ON scenarios (user_id);
