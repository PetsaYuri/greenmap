CREATE TABLE tree_species (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name_uk text NOT NULL UNIQUE,
  name_latin text NOT NULL UNIQUE,
  bark_group text NOT NULL CHECK (bark_group IN ('acidic', 'subneutral'))
);

INSERT INTO tree_species (name_uk, name_latin, bark_group)
VALUES
  ('Липа серцелиста', 'Tilia cordata', 'subneutral'),
  ('Клен гостролистий', 'Acer platanoides', 'subneutral'),
  ('Ясен звичайний', 'Fraxinus excelsior', 'subneutral'),
  ('Тополя чорна', 'Populus nigra', 'subneutral'),
  ('Горіх грецький', 'Juglans regia', 'subneutral'),
  ('Гіркокаштан звичайний', 'Aesculus hippocastanum', 'subneutral'),
  ('Береза повисла', 'Betula pendula', 'acidic'),
  ('Дуб звичайний', 'Quercus robur', 'acidic'),
  ('Вільха чорна', 'Alnus glutinosa', 'acidic'),
  ('Сосна звичайна', 'Pinus sylvestris', 'acidic');

CREATE TABLE bio_observations (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id integer NOT NULL REFERENCES users (id) ON DELETE CASCADE,
  city_id integer NOT NULL REFERENCES city (id),
  tree_species_id integer NOT NULL REFERENCES tree_species (id),
  trunk_girth_cm integer NOT NULL CHECK (trunk_girth_cm > 0),
  location geometry(Point, 4326) NOT NULL,
  location_m geometry(Point, 32634)
    GENERATED ALWAYS AS (ST_Transform(location, 32634)) STORED,
  accuracy_meters double precision NOT NULL CHECK (accuracy_meters > 0),
  observed_on date NOT NULL,
  organism_group text NOT NULL CHECK (organism_group IN ('lichens', 'mosses')),
  lichen_species jsonb NOT NULL DEFAULT '[]',
  moss_squares integer CHECK (moss_squares >= 0),
  status text NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'confirmed', 'rejected')),
  is_near_border boolean NOT NULL,
  is_possible_duplicate boolean NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK ((organism_group = 'mosses') = (moss_squares IS NOT NULL))
);

CREATE INDEX bio_observations_user_id_idx
  ON bio_observations (user_id);

CREATE INDEX bio_observations_location_m_idx
  ON bio_observations USING gist (location_m);
