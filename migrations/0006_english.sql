-- 英文版內容。沒有填英文的欄位，網站會改顯示中文
ALTER TABLE works ADD COLUMN title_en TEXT NOT NULL DEFAULT '';
ALTER TABLE works ADD COLUMN focus_en TEXT NOT NULL DEFAULT '';
ALTER TABLE works ADD COLUMN summary_en TEXT NOT NULL DEFAULT '';
ALTER TABLE works ADD COLUMN content_en_md TEXT NOT NULL DEFAULT '';
ALTER TABLE techs ADD COLUMN name_en TEXT NOT NULL DEFAULT '';
ALTER TABLE tech_categories ADD COLUMN name_en TEXT NOT NULL DEFAULT '';

UPDATE works SET title_en = '8-Ball Pool Online', focus_en = 'Peer-to-peer multiplayer',
  summary_en = 'Two browsers play directly over WebRTC with no game server in between. Physics runs on a fixed time step, and the host decides the rules and corrects the other player''s table.'
WHERE slug = 'pool-8ball';

UPDATE works SET title_en = 'echeck', focus_en = 'npm package and secret scanning',
  summary_en = 'A command-line tool with zero dependencies. It checks whether .env files and private keys are covered by ignore rules, and scans code for hard-coded keys.'
WHERE slug = 'echeck-cli';

UPDATE works SET title_en = 'MD Reader', focus_en = 'Desktop app with security isolation',
  summary_en = 'Built with Electron, it keeps the interface separate from file access and strips malicious HTML from documents. Opens whole folders, read-only by default.'
WHERE slug = 'md-reader';

UPDATE works SET title_en = 'Tech Map', focus_en = 'Force-directed graph without libraries',
  summary_en = 'Repulsion, attraction and drift for 174 nodes, computed and drawn on a Canvas with no libraries, showing how technologies relate to each other.'
WHERE slug = 'tech-cloud';

UPDATE works SET title_en = 'ASCII Camera', focus_en = 'Real-time image processing',
  summary_en = 'Builds each character frame in one pass with NumPy lookup tables, about 10 ms per 1280×720 frame, and can output to a virtual camera.'
WHERE slug = 'ascii-cam';

UPDATE works SET title_en = 'Hand Gesture Control', focus_en = 'Gesture recognition in a background service',
  summary_en = 'MediaPipe tracks 21 hand landmarks, and an accessibility service simulates the touches, so it keeps working while other apps are open.'
WHERE slug = 'hand-gesture-control';

UPDATE works SET title_en = 'Maverick, a Local AI Agent', focus_en = 'Memory and context for AI agents',
  summary_en = 'An AI agent that runs on your own computer: long-term memory across chats, full-text search that supports Chinese, context compression, tool calling and swappable models.'
WHERE slug = 'local-agent';

UPDATE works SET title_en = 'Short Video Counter', focus_en = 'Extensible browser extension',
  summary_en = 'Each platform has its own adapter while the core only counts and times, so adding a platform never touches the core. Supports YouTube and Instagram.'
WHERE slug = 'video-counter';

UPDATE works SET title_en = 'Taiwan Stock Tracker', focus_en = 'Public data and local storage',
  summary_en = 'Pulls public data from Taiwan''s two stock exchanges, stores it in SQLite to avoid repeat downloads, and draws candlestick and KDJ charts.'
WHERE slug = 'stockfollower';

UPDATE works SET title_en = 'Chill_life', focus_en = 'Game engine',
  summary_en = 'A complete idle fishing game in Godot: logic separated from visuals, a water reflection shader, protected save files and automated tests.'
WHERE slug = 'chill-life';

UPDATE tech_categories SET name_en = 'Languages' WHERE id = 'language';
UPDATE tech_categories SET name_en = 'Frontend' WHERE id = 'frontend';
UPDATE tech_categories SET name_en = 'Backend and databases' WHERE id = 'backend';
UPDATE tech_categories SET name_en = 'Mobile' WHERE id = 'mobile';
UPDATE tech_categories SET name_en = 'Imaging and AI' WHERE id = 'ai';
UPDATE tech_categories SET name_en = 'Games' WHERE id = 'game';
UPDATE tech_categories SET name_en = 'Tools and desktop' WHERE id = 'tool';

UPDATE techs SET name_en = 'Browser extension' WHERE id = 'web-extension';
