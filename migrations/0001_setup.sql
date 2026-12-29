-- 確認資料庫有接上。作品的資料表等 plan.md 確認後再加。
CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);

INSERT INTO settings (key, value) VALUES ('setup', 'ok');
