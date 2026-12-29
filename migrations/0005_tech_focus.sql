-- 首頁改成以技術為主：新增「技術重點」，並改寫介紹
ALTER TABLE works ADD COLUMN focus TEXT NOT NULL DEFAULT '';

UPDATE works SET focus = '點對點多人連線', updated_at = CURRENT_TIMESTAMP,
  summary = '兩個瀏覽器用 WebRTC 直接對戰，中間沒有遊戲伺服器。物理用固定時間步長模擬，由房主端判定規則並校正對方的畫面。'
WHERE slug = 'pool-8ball';

UPDATE works SET focus = 'npm 套件與機密掃描', updated_at = CURRENT_TIMESTAMP,
  summary = '不依賴任何套件的指令工具。檢查 .env、私鑰有沒有被 ignore 規則擋住，並掃描寫死在程式裡的金鑰。'
WHERE slug = 'echeck-cli';

UPDATE works SET focus = '桌面程式與安全隔離', updated_at = CURRENT_TIMESTAMP,
  summary = '用 Electron 把介面和檔案存取分開執行，並過濾文件裡的惡意 HTML。可以匯入整個資料夾，預設唯讀。'
WHERE slug = 'md-reader';

UPDATE works SET focus = '不靠套件的力導向圖', updated_at = CURRENT_TIMESTAMP,
  summary = '沒有用任何套件，在 Canvas 上計算 174 個節點的排斥、牽引和飄動，畫出科技之間的關聯。'
WHERE slug = 'tech-cloud';

UPDATE works SET focus = '即時影像處理', updated_at = CURRENT_TIMESTAMP,
  summary = '用 NumPy 查表，一次拼出整張字元畫，1280×720 每格約 10 毫秒，還能輸出成虛擬攝影機。'
WHERE slug = 'ascii-cam';

UPDATE works SET focus = '手勢辨識與背景服務', updated_at = CURRENT_TIMESTAMP,
  summary = '用 MediaPipe 追蹤手部 21 個關鍵點，再透過無障礙服務模擬觸控，切到其他 App 也能操作手機。'
WHERE slug = 'hand-gesture-control';

UPDATE works SET focus = 'AI 代理的記憶與上下文', updated_at = CURRENT_TIMESTAMP,
  summary = '在本機執行的 AI 代理：跨對話的長期記憶、支援中文的全文搜尋、上下文壓縮和工具呼叫，模型可以替換。'
WHERE slug = 'local-agent';

UPDATE works SET focus = '可擴充的瀏覽器外掛架構', updated_at = CURRENT_TIMESTAMP,
  summary = '每個平台各有一個轉接器，核心只負責計數和計時，新增平台不用改核心。目前支援 YouTube 和 Instagram。'
WHERE slug = 'video-counter';

UPDATE works SET focus = '公開資料串接與本地儲存', updated_at = CURRENT_TIMESTAMP,
  summary = '串接證交所和櫃買中心的公開資料，存進 SQLite 減少重複下載，再畫成 K 線和 KDJ 圖。'
WHERE slug = 'stockfollower';

UPDATE works SET focus = '遊戲引擎', updated_at = CURRENT_TIMESTAMP,
  summary = '用 Godot 做一款完整的釣魚放置遊戲：邏輯和畫面分離、水面倒影著色器、存檔保護和自動測試。'
WHERE slug = 'chill-life';
