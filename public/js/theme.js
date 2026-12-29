// 放在 <head>，畫面出現前就先套用上次選的主題，避免閃一下錯的顏色。
// 按鈕的切換邏輯在 site.js。
try {
  const theme = localStorage.getItem("theme");
  if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
} catch {
  // 無痕模式等情況讀不到，就跟隨系統
}
