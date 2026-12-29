// 各頁共用的小工具。文字一律用 textContent 放入，不會被當成 HTML 執行。
export function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

/** noopener：避免打開的網站反過來控制這個分頁 */
export function openInNewTab(link) {
  link.target = "_blank";
  link.rel = "noopener";
}

export async function getJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}
