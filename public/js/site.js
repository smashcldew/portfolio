// 每一頁都有的功能：主題按鈕與語言按鈕
import { lang, t } from "./i18n.js";
import { save } from "./storage.js";

// 主題依序切換「跟隨系統 → 淺色 → 深色」
const THEMES = [["system", "themeSystem"], ["light", "themeLight"], ["dark", "themeDark"]];
const themeButton = document.getElementById("theme-button");
const root = document.documentElement;
let current = Math.max(0, THEMES.findIndex(([name]) => name === root.dataset.theme));

const showTheme = () => { themeButton.textContent = t(THEMES[current][1]); };
showTheme();
themeButton.addEventListener("click", () => {
  current = (current + 1) % THEMES.length;
  const [name] = THEMES[current];
  if (name === "system") delete root.dataset.theme;
  else root.dataset.theme = name;
  save("theme", name);
  showTheme();
});

// 按鈕顯示的是「要切換過去」的語言，並用該語言書寫，看不懂目前語言的人才找得到
const langButton = document.getElementById("lang-button");
const other = lang === "en" ? "zh" : "en";
langButton.textContent = other === "en" ? "English" : "中文";
langButton.lang = other === "en" ? "en" : "zh-Hant";
langButton.addEventListener("click", () => {
  save("lang", other);
  // 語言留在網址上，複製連結給別人時會看到同一個語言
  const url = new URL(location.href);
  url.searchParams.set("lang", other);
  location.assign(url);
});
