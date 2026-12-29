// 中英文切換。決定語言的順序：網址的 ?lang= → 上次的選擇 → 瀏覽器語言。
// 作品資料的翻譯放在資料庫，這裡只有介面文字。HTML 本身是中文，英文在載入時替換。
import { load } from "./storage.js";

const TEXT = {
  // 頁面
  skipWorks: ["跳到作品", "Skip to works"],
  skipSkills: ["跳到技術", "Skip to skills"],
  skipArticle: ["跳到內文", "Skip to article"],
  mainNav: ["主要導覽", "Main navigation"],
  works: ["作品", "Works"],
  about: ["關於我", "About"],
  source: ["這個網站的原始碼", "Source code of this site"],
  loading: ["載入中…", "Loading…"],
  loadFailed: ["載入失敗，請重新整理頁面。", "Could not load. Please refresh the page."],
  homeTitle: ["Cldew 的作品集", "Cldew's Portfolio"],
  homeHeading: ["為了弄懂技術而做的作品", "Projects built to understand how things work"],
  homeIntro: [
    "涵蓋點對點連線、遊戲引擎、即時影像處理與 AI 代理，每個作品各處理一個技術主題。",
    "Peer-to-peer networking, game engines, real-time image processing and AI agents. Each project takes on one technical topic.",
  ],
  noWorks: ["目前還沒有公開的作品。", "No public works yet."],
  aboutTitle: ["關於我 - Cldew", "About - Cldew"],
  aboutIntro: [
    "我是 Cldew，就讀國立金門大學資訊工程系二年級。目前先打好軟體工程的基礎，之後想往資訊安全發展。",
    "I'm Cldew, a second-year Computer Science and Information Engineering student at National Quemoy University in Taiwan. I'm building a foundation in software engineering and plan to move into information security.",
  ],
  skillsHeading: ["用過的技術", "Technologies I've used"],
  skillsNote: ["只列出作品裡實際用到的，右邊是用到它的作品。", "Only what my projects actually use, listed with those projects."],
  noSkills: ["目前還沒有資料。", "Nothing here yet."],
  notFoundTitle: ["找不到頁面 - Cldew", "Page not found - Cldew"],
  notFoundHeading: ["找不到這個頁面", "Page not found"],
  notFoundText: ["網址可能打錯了，或頁面已經移走。", "The address may be wrong, or the page has moved. "],
  backToWorks: ["回到作品列表", "Back to works"],
  contents: ["本文目錄", "Contents"],
  otherWorks: ["其他作品", "Other works"],
  more: ["看更多", "See all"],
  pager: ["上一個與下一個作品", "Previous and next work"],
  previous: ["上一個", "Previous"],
  next: ["下一個", "Next"],
  noArticle: ["詳細的文章還在寫，可以先到 GitHub 看說明和原始碼。", "The full article is still being written. The README and source code are on GitHub."],
  chineseOnly: ["", "This article is only available in Chinese."],
  // 卡片
  developing: ["開發中", "In development"],
  screenshot: ["{title}的畫面", "Screenshot of {title}"],
  demo: ["線上開啟", "Open online"],
  download: ["下載", "Download"],
  linkLabel: ["{title}：{label}", "{title}: {label}"],
  linkLabelNewTab: ["{title}：{label}（另開分頁）", "{title}: {label} (opens in a new tab)"],
  separator: ["、", ", "],
  // 主題
  themeSystem: ["主題：跟隨系統", "Theme: system"],
  themeLight: ["主題：淺色", "Theme: light"],
  themeDark: ["主題：深色", "Theme: dark"],
};

function detect() {
  for (const value of [new URLSearchParams(location.search).get("lang"), load("lang")]) {
    if (value === "zh" || value === "en") return value;
  }
  return navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

export const lang = detect();

/** 取得介面文字，{名稱} 會換成 values 裡的內容 */
export function t(key, values = {}) {
  const text = TEXT[key][lang === "en" ? 1 : 0];
  return text.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? "");
}

/** API 網址加上目前的語言 */
export const api = (path) => `${path}?lang=${lang}`;

document.documentElement.lang = lang === "en" ? "en" : "zh-Hant";
if (lang === "en") {
  for (const node of document.querySelectorAll("[data-i18n]")) node.textContent = t(node.dataset.i18n);
  for (const node of document.querySelectorAll("[data-i18n-label]")) node.setAttribute("aria-label", t(node.dataset.i18nLabel));
}
