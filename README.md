# portfolio

繁體中文 | [English](README.en.md)

Cldew 的作品集網站，用技術來介紹每個作品：它在處理什麼問題、用了哪些技術、怎麼做到的。

**網站：<https://portfolio.cldew20070210.workers.dev>**

## 功能

- **作品卡片牆**：首頁就能看到每個作品的技術重點、版本和使用技術
- **作品文章**：用 Markdown 撰寫，圖片和程式碼可以放在任何位置，左側目錄會標示讀到哪裡
- **中英雙語**：介面和作品介紹有中英文，文章以中文為主
- **深淺色主題**：預設跟著系統，也可以手動切換
- **支援手機**

## 架構

```
瀏覽器
  │
  ▼
Cloudflare Workers（src/）
  ├─ 靜態檔案（public/）   網頁、樣式、圖片
  ├─ /api/*               作品資料
  └─ /works/*             作品頁，並填入各作品的標題和預覽文字
        │
        ▼
Cloudflare D1（SQLite）    作品、技術標籤、文章
```

- **沒有前端框架，也不用編譯**：直接使用瀏覽器支援的 JavaScript 模組。
- **文章經過過濾才顯示**：marked 轉換 Markdown，DOMPurify 移除危險的 HTML，再加上 CSP 限制可以執行的程式。

## 使用技術

`JavaScript` `HTML` `CSS` `Cloudflare Workers` `Cloudflare D1` `SQL` `marked` `DOMPurify` `Prism`

## 在本機執行

需要 [Node.js](https://nodejs.org/) 22 以上，不用 Cloudflare 帳號。

```bash
git clone https://github.com/smashcldew/portfolio.git
cd portfolio
npm install
npm run dev
```

`npm run dev` 會先建立本機資料庫、放入文章，再啟動網站。

| 指令 | 用途 |
| --- | --- |
| `npm run dev` | 在本機執行 |
| `npm test` | 執行測試 |
| `npm run release` | 更新線上資料庫和文章，然後部署 |

想部署到自己的帳號，要先用 `npx wrangler d1 create portfolio_db` 建立資料庫，再把 `wrangler.jsonc` 的 `database_id` 換成自己的。

## 新增文章

在 `content/` 新增 `作品代號.md`，檔名要和資料庫裡的作品代號相同，下次執行 `npm run dev` 或 `npm run release` 就會更新。

## 專案結構

| 路徑 | 內容 |
| --- | --- |
| `src/` | Worker：API 和作品頁 |
| `public/` | 網頁、樣式、前端程式 |
| `content/` | 作品文章 |
| `migrations/` | 資料表和作品資料 |
| `scripts/` | 同步文章、複製前端套件 |
| `tests/` | API 測試 |
| `docs/` | 各功能的設計紀錄和遇到的 bug |
| `plan.md` | 開發計畫和進度 |
