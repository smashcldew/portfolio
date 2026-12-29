// Markdown → 安全的網頁內容，並處理錨點。
import DOMPurify from "../vendor/purify.js";
import { marked } from "../vendor/marked.js";
import { element, openInNewTab } from "./dom.js";

const HEADING_ID = /\s*\{#([\w-]+)\}\s*$/;
const ANCHOR_LINE = /^\{#([\w-]+)(?:\|(.+))?\}$/;

/** 標題沒有自訂名稱時，用標題文字當錨點，中文也可以 */
const slugify = (text) => text.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "section";

function uniqueId(name, used) {
  let id = name;
  for (let number = 2; used.has(id) || document.getElementById(id); number += 1) id = `${name}-${number}`;
  used.add(id);
  return id;
}

/**
 * 回傳 { content, anchors }：
 * content 是可以直接放進頁面的內容，anchors 是浮動島要列出的錨點。
 */
export function renderMarkdown(markdown) {
  const content = DOMPurify.sanitize(marked.parse(markdown), {
    RETURN_DOM_FRAGMENT: true,
    FORBID_TAGS: ["style", "form", "input", "button", "textarea", "select"],
    FORBID_ATTR: ["style", "id", "class", "name"],
    ADD_ATTR: ["data-language"],
  });
  const anchors = [];
  const used = new Set();

  for (const node of content.querySelectorAll("h2, h3, p")) {
    if (node.tagName === "P") {
      const match = node.textContent.trim().match(ANCHOR_LINE);
      if (!match) continue;
      const anchor = element("span", "anchor");
      anchor.id = uniqueId(match[1], used);
      node.replaceWith(anchor);
      if (match[2]) anchors.push({ id: anchor.id, label: match[2], level: 3 });
      continue;
    }
    const custom = node.textContent.match(HEADING_ID)?.[1];
    if (custom) node.lastChild.textContent = node.lastChild.textContent.replace(HEADING_ID, "");
    node.id = uniqueId(custom ?? slugify(node.textContent), used);
    anchors.push({ id: node.id, label: node.textContent, level: Number(node.tagName[1]) });
  }

  // 站內連結和錨點留在原本的分頁，外部網站另開分頁
  for (const link of content.querySelectorAll("a[href]")) {
    if (/^(https?:)?\/\//i.test(link.getAttribute("href"))) openInNewTab(link);
  }
  // 表格包一層，手機上只捲動表格，不會撐開整個頁面
  for (const table of content.querySelectorAll("table")) {
    const wrapper = element("div", "table-scroll");
    table.replaceWith(wrapper);
    wrapper.append(table);
  }
  for (const code of content.querySelectorAll("pre code[data-language]")) highlight(code);
  return { content, anchors };
}

function highlight(code) {
  const { Prism } = window;
  const name = { js: "javascript", py: "python", sh: "bash", html: "markup" }[code.dataset.language] ?? code.dataset.language;
  const grammar = Prism?.languages[name];
  // Prism 會先把程式碼跳脫再加上顏色標籤，所以這裡可以用 innerHTML
  if (grammar) code.innerHTML = Prism.highlight(code.textContent, grammar, name);
}

marked.use({
  renderer: {
    code({ text, lang }) {
      const escape = (value) => value.replace(/[&<>"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[char]);
      const language = (lang ?? "").match(/^[\w-]+/)?.[0] ?? "";
      return `<pre tabindex="0"><code data-language="${language}">${escape(text)}</code></pre>`;
    },
  },
});
