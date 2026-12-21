PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS tracks (
  id TEXT PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  artist_name TEXT NOT NULL DEFAULT 'Sound Of Truth',
  description TEXT,
  genre TEXT,
  mood TEXT,
  bpm INTEGER,
  language TEXT,
  rights_status TEXT NOT NULL DEFAULT 'pending',
  ai_disclosure TEXT NOT NULL DEFAULT 'not_disclosed',
  preview_object_key TEXT,
  master_object_key TEXT,
  cover_object_key TEXT,
  is_published INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_tracks_published ON tracks(is_published, created_at);
CREATE INDEX IF NOT EXISTS idx_tracks_genre ON tracks(genre);
CREATE INDEX IF NOT EXISTS idx_tracks_slug ON tracks(slug);

CREATE TABLE IF NOT EXISTS license_types (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT,
  requires_manual_approval INTEGER NOT NULL DEFAULT 0,
  is_active INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS license_orders (
  id TEXT PRIMARY KEY,
  track_id TEXT NOT NULL REFERENCES tracks(id),
  license_type_id TEXT NOT NULL REFERENCES license_types(id),
  customer_email TEXT NOT NULL,
  customer_name TEXT,
  usage_description TEXT,
  territory TEXT,
  term_months INTEGER,
  exclusivity TEXT NOT NULL DEFAULT 'non_exclusive',
  quoted_amount_minor INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'EUR',
  payment_status TEXT NOT NULL DEFAULT 'pending',
  paypal_order_id TEXT,
  paypal_capture_id TEXT,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS rights_contributions (
  id TEXT PRIMARY KEY,
  track_id TEXT NOT NULL REFERENCES tracks(id),
  contributor_name TEXT NOT NULL,
  contribution_type TEXT NOT NULL,
  ownership_percent REAL,
  notes TEXT
);

CREATE TABLE IF NOT EXISTS royalty_terms (
  id TEXT PRIMARY KEY,
  track_id TEXT NOT NULL REFERENCES tracks(id),
  license_type_id TEXT REFERENCES license_types(id),
  royalty_percent REAL NOT NULL,
  basis TEXT NOT NULL,
  notes TEXT,
  is_active INTEGER NOT NULL DEFAULT 1
);

INSERT OR IGNORE INTO license_types (id, code, name, description, requires_manual_approval)
VALUES
('lic-live', 'LIVE_PERFORMANCE', 'Live Performance', 'Permission to perform the composition live, subject to venue and collecting-society requirements.', 0),
('lic-cover', 'COVER_RECORDING', 'Cover Recording', 'Permission to make and commercially release a new recording, subject to all required composition and master rights.', 1),
('lic-remix', 'REMIX_ADAPTATION', 'Remix & Adaptation', 'Permission to create an approved remix or adaptation using specified protected material.', 1),
('lic-film', 'FILM_MEDIA', 'Film & Media', 'Synchronization use in film, television, documentary and online audiovisual productions.', 1),
('lic-ad', 'ADVERTISING', 'Advertising', 'Commercial advertising and promotional campaigns.', 1),
('lic-game', 'GAMING', 'Gaming', 'Use in games and interactive media.', 1);
