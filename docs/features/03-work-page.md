# 作品頁與文章

- 日期：2026-12-29
- 相關檔案：`public/work.html`、`public/js/work.js`、`public/js/markdown.js`、`public/css/work.css`、`src/index.js`、`content/`、`scripts/`

## 目標

每個作品有自己的網址，文章裡可以混用文字、圖片和程式碼，並能從左側目錄跳到任何段落。

## 設計與取捨

- **所有作品共用一個 `work.html`**：後端只負責換掉標題和簡介，把連結貼到 Discord 等地方時，預覽才會是該作品的內容。
- **文章先寫成 `content/*.md`**：可以用 git 看修改紀錄。執行 `content:local` 或 `content:remote` 時寫進資料庫，做好後台之後再改成線上編輯。
- **第三方套件放在 `public/vendor`**：不依賴外部網站，CSP 也不用開放其他網域。
- **先清理再加錨點**：Markdown 轉換後先用 DOMPurify 清掉危險內容，錨點名稱由自己的程式產生。

## 遇到的問題

從帶錨點的網址進來時，停的位置會偏掉。原因是圖片比較晚載入，把下面的內容往下推。解法是圖片載入後再對準一次；讀者自己開始捲動後就不再調整，避免畫面被拉走。

## 驗證方式

- `npm test`：文章都對應到公開作品，用到的圖片都存在
- 用 Chrome 檢查：目錄跳轉、捲動標示、直接打開錨點網址、手機版目錄、找不到作品時回傳 404
- 貼入 `<script>`、`onerror`、`javascript:` 連結，確認都不會執行
