-- 第一批作品與技術標籤。介紹文章和封面圖在後面的階段補上。
INSERT INTO tech_categories (id, name, sort_order) VALUES
  ('language', '語言', 1),
  ('frontend', '前端', 2),
  ('backend', '後端與資料庫', 3),
  ('mobile', '行動裝置', 4),
  ('ai', '影像與 AI', 5),
  ('game', '遊戲', 6),
  ('tool', '工具與桌面', 7);

INSERT INTO techs (id, name, category) VALUES
  ('python', 'Python', 'language'),
  ('javascript', 'JavaScript', 'language'),
  ('kotlin', 'Kotlin', 'language'),
  ('gdscript', 'GDScript', 'language'),
  ('html', 'HTML', 'frontend'),
  ('css', 'CSS', 'frontend'),
  ('canvas', 'Canvas', 'frontend'),
  ('webrtc', 'WebRTC', 'frontend'),
  ('peerjs', 'PeerJS', 'frontend'),
  ('web-extension', '瀏覽器擴充功能', 'frontend'),
  ('nodejs', 'Node.js', 'backend'),
  ('sqlite', 'SQLite', 'backend'),
  ('android', 'Android', 'mobile'),
  ('camerax', 'CameraX', 'mobile'),
  ('opencv', 'OpenCV', 'ai'),
  ('numpy', 'NumPy', 'ai'),
  ('mediapipe', 'MediaPipe', 'ai'),
  ('ollama', 'Ollama', 'ai'),
  ('godot', 'Godot', 'game'),
  ('npm', 'npm', 'tool'),
  ('electron', 'Electron', 'tool'),
  ('tkinter', 'Tkinter', 'tool'),
  ('matplotlib', 'Matplotlib', 'tool');

INSERT INTO tech_links (from_id, to_id) VALUES
  ('html', 'css'),
  ('html', 'canvas'),
  ('javascript', 'canvas'),
  ('javascript', 'webrtc'),
  ('webrtc', 'peerjs'),
  ('javascript', 'nodejs'),
  ('nodejs', 'npm'),
  ('nodejs', 'electron'),
  ('html', 'electron'),
  ('javascript', 'web-extension'),
  ('html', 'javascript'),
  ('kotlin', 'android'),
  ('android', 'camerax'),
  ('camerax', 'mediapipe'),
  ('python', 'numpy'),
  ('numpy', 'opencv'),
  ('numpy', 'matplotlib'),
  ('python', 'tkinter'),
  ('python', 'sqlite'),
  ('python', 'ollama'),
  ('gdscript', 'godot'),
  ('python', 'opencv');

INSERT INTO works (slug, title, summary, version, status, date, repo_url, demo_url, download_url, package_url, sort_order, published) VALUES
  ('pool-8ball', '8 號球線上對戰', '把邀請碼傳給朋友就能連線對打的撞球遊戲，手機和電腦都能玩，不需要伺服器。', 'v1.0.0', 'released', '2026-10-29', 'https://github.com/smashcldew/pool_8ball', 'https://smashcldew.github.io/pool_8ball/', '', '', 10, 1),
  ('echeck-cli', 'echeck', '檢查 .env、私鑰等機密有沒有被保護好的指令工具，避免不小心推上 GitHub。', 'v1.1.1', 'released', '2026-11-20', 'https://github.com/smashcldew/echeck-cli', '', '', 'https://www.npmjs.com/package/echeck-cli', 20, 1),
  ('md-reader', 'MD 閱讀器', '預設唯讀的 Markdown 桌面閱讀器，可以一次匯入整個資料夾慢慢看。', 'v1.0.0', 'released', '2026-11-26', 'https://github.com/smashcldew/MD_Reader', '', '', '', 30, 1),
  ('tech-cloud', '科技脈絡圖', '用會飄動的節點圖，看 174 項科技如何一層一層建立起來。', 'v1.2.1', 'released', '2026-11-13', 'https://github.com/smashcldew/tech_cloud', 'https://smashcldew.github.io/tech_cloud/', '', '', 40, 1),
  ('ascii-cam', 'ASCII 攝影機', '把攝影機畫面即時轉成字元畫，還能當成虛擬攝影機用在視訊軟體。', 'v1.0.0', 'released', '2026-11-14', 'https://github.com/smashcldew/ASCII_cam', '', '', '', 50, 1),
  ('hand-gesture-control', '手勢控制', '用前鏡頭辨識手勢，不碰螢幕就能操作 Android 手機。', 'v0.1.0', 'released', '2026-12-04', 'https://github.com/smashcldew/HandGestureControl', '', '', '', 60, 1),
  ('local-agent', 'Maverick 本地 AI 助理', '在自己電腦上執行的 AI 助理，有長期記憶、上下文壓縮和工具呼叫。', 'v0.1.0', 'released', '2026-11-27', 'https://github.com/smashcldew/local_agent', '', '', '', 70, 1),
  ('video-counter', '短影片計數器', '統計每天看了幾支 Shorts、Reels 和影片的瀏覽器擴充功能。', 'v0.2.0', 'released', '2026-10-28', 'https://github.com/smashcldew/video_counter', '', '', '', 80, 1),
  ('stockfollower', '台股追蹤工具', '查詢台股歷史價格和走勢圖的桌面程式，資料存在自己的電腦。', 'v0.1.0', 'developing', '2026-11-03', 'https://github.com/smashcldew/stockfollower', '', '', '', 90, 1),
  ('chill-life', 'Chill_life', '掛在桌面上的像素風放置遊戲，在湖邊釣魚、收集圖鑑、換裝。', '', 'developing', '2026-12-27', 'https://github.com/smashcldew/Chill_life', '', '', '', 100, 1);

INSERT INTO work_techs (work_id, tech_id, sort_order)
SELECT works.id, techs.id, CASE techs.id WHEN 'javascript' THEN 1 WHEN 'html' THEN 2 WHEN 'css' THEN 3 WHEN 'canvas' THEN 4 WHEN 'webrtc' THEN 5 WHEN 'peerjs' THEN 6 END
FROM works, techs WHERE works.slug = 'pool-8ball' AND techs.id IN ('javascript', 'html', 'css', 'canvas', 'webrtc', 'peerjs');

INSERT INTO work_techs (work_id, tech_id, sort_order)
SELECT works.id, techs.id, CASE techs.id WHEN 'javascript' THEN 1 WHEN 'nodejs' THEN 2 WHEN 'npm' THEN 3 END
FROM works, techs WHERE works.slug = 'echeck-cli' AND techs.id IN ('javascript', 'nodejs', 'npm');

INSERT INTO work_techs (work_id, tech_id, sort_order)
SELECT works.id, techs.id, CASE techs.id WHEN 'javascript' THEN 1 WHEN 'html' THEN 2 WHEN 'css' THEN 3 WHEN 'electron' THEN 4 WHEN 'nodejs' THEN 5 END
FROM works, techs WHERE works.slug = 'md-reader' AND techs.id IN ('javascript', 'html', 'css', 'electron', 'nodejs');

INSERT INTO work_techs (work_id, tech_id, sort_order)
SELECT works.id, techs.id, CASE techs.id WHEN 'javascript' THEN 1 WHEN 'html' THEN 2 WHEN 'css' THEN 3 WHEN 'canvas' THEN 4 END
FROM works, techs WHERE works.slug = 'tech-cloud' AND techs.id IN ('javascript', 'html', 'css', 'canvas');

INSERT INTO work_techs (work_id, tech_id, sort_order)
SELECT works.id, techs.id, CASE techs.id WHEN 'python' THEN 1 WHEN 'opencv' THEN 2 WHEN 'numpy' THEN 3 END
FROM works, techs WHERE works.slug = 'ascii-cam' AND techs.id IN ('python', 'opencv', 'numpy');

INSERT INTO work_techs (work_id, tech_id, sort_order)
SELECT works.id, techs.id, CASE techs.id WHEN 'kotlin' THEN 1 WHEN 'android' THEN 2 WHEN 'camerax' THEN 3 WHEN 'mediapipe' THEN 4 END
FROM works, techs WHERE works.slug = 'hand-gesture-control' AND techs.id IN ('kotlin', 'android', 'camerax', 'mediapipe');

INSERT INTO work_techs (work_id, tech_id, sort_order)
SELECT works.id, techs.id, CASE techs.id WHEN 'python' THEN 1 WHEN 'ollama' THEN 2 WHEN 'sqlite' THEN 3 END
FROM works, techs WHERE works.slug = 'local-agent' AND techs.id IN ('python', 'ollama', 'sqlite');

INSERT INTO work_techs (work_id, tech_id, sort_order)
SELECT works.id, techs.id, CASE techs.id WHEN 'javascript' THEN 1 WHEN 'html' THEN 2 WHEN 'css' THEN 3 WHEN 'web-extension' THEN 4 END
FROM works, techs WHERE works.slug = 'video-counter' AND techs.id IN ('javascript', 'html', 'css', 'web-extension');

INSERT INTO work_techs (work_id, tech_id, sort_order)
SELECT works.id, techs.id, CASE techs.id WHEN 'python' THEN 1 WHEN 'tkinter' THEN 2 WHEN 'sqlite' THEN 3 WHEN 'matplotlib' THEN 4 END
FROM works, techs WHERE works.slug = 'stockfollower' AND techs.id IN ('python', 'tkinter', 'sqlite', 'matplotlib');

INSERT INTO work_techs (work_id, tech_id, sort_order)
SELECT works.id, techs.id, CASE techs.id WHEN 'gdscript' THEN 1 WHEN 'godot' THEN 2 WHEN 'python' THEN 3 END
FROM works, techs WHERE works.slug = 'chill-life' AND techs.id IN ('gdscript', 'godot', 'python');
