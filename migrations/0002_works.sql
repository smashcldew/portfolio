-- 作品、技術標籤，以及兩者的對應
CREATE TABLE works (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  summary TEXT NOT NULL DEFAULT '',
  cover TEXT NOT NULL DEFAULT '',
  content_md TEXT NOT NULL DEFAULT '',
  version TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'developing' CHECK (status IN ('developing', 'released')),
  date TEXT NOT NULL DEFAULT '',
  repo_url TEXT NOT NULL DEFAULT '',
  demo_url TEXT NOT NULL DEFAULT '',
  download_url TEXT NOT NULL DEFAULT '',
  package_url TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  published INTEGER NOT NULL DEFAULT 0 CHECK (published IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tech_categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE techs (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL REFERENCES tech_categories (id),
  description TEXT NOT NULL DEFAULT ''
);

CREATE TABLE work_techs (
  work_id INTEGER NOT NULL REFERENCES works (id) ON DELETE CASCADE,
  tech_id TEXT NOT NULL REFERENCES techs (id) ON DELETE CASCADE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (work_id, tech_id)
);

CREATE INDEX idx_work_techs_tech ON work_techs (tech_id);

-- 技能樹的連線，from 是基礎，to 是延伸
CREATE TABLE tech_links (
  from_id TEXT NOT NULL REFERENCES techs (id) ON DELETE CASCADE,
  to_id TEXT NOT NULL REFERENCES techs (id) ON DELETE CASCADE,
  PRIMARY KEY (from_id, to_id)
);
