// 作品頁：文章、左側浮動島、右側其他作品
import "../vendor/prism.js";
import { createActions, createBadges, createCover, techText, workUrl } from "./cards.js";
import { element, getJson } from "./dom.js";
import { api, lang, t } from "./i18n.js";
import { renderMarkdown } from "./markdown.js";

const article = document.getElementById("article");
const message = document.getElementById("message");
const OTHERS_COUNT = 5;

function createHeader(work) {
  const header = element("header", "article-header");
  const meta = element("p", "article-meta");
  const date = element("time", "", work.date);
  date.dateTime = work.date;
  meta.append(...createBadges(work), date);
  header.append(
    element("p", "focus", work.focus),
    element("h1", "", work.title),
    meta,
    element("p", "article-summary", work.summary),
    element("p", "techs", techText(work)),
    createActions(work),
  );
  return header;
}

function createPager(works, index) {
  const pager = element("nav", "pager");
  pager.setAttribute("aria-label", t("pager"));
  for (const [work, key] of [[works[index - 1], "previous"], [works[index + 1], "next"]]) {
    if (!work) continue;
    const link = element("a", key === "next" ? "next" : "");
    link.href = workUrl(work);
    link.append(element("span", "", t(key)), element("strong", "", work.title));
    pager.append(link);
  }
  return pager;
}

function showOthers(works, index) {
  // 從目前這個的下一個開始排，排到最後再接回開頭
  const others = [...works.slice(index + 1), ...works.slice(0, index)].slice(0, OTHERS_COUNT);
  if (!others.length) return;
  document.getElementById("others-list").append(...others.map((work) => {
    const item = element("li");
    const link = element("a");
    const text = element("div");
    link.href = workUrl(work);
    text.append(element("strong", "", work.title), element("span", "", work.focus));
    link.append(createCover(work, { lazy: true }), text);
    item.append(link);
    return item;
  }));
  document.getElementById("others").hidden = false;
}

function showIsland(anchors) {
  if (anchors.length < 2) return;
  const island = document.getElementById("island");
  const button = document.getElementById("island-button");
  const links = new Map();

  document.getElementById("island-nav").append(...anchors.map(({ id, label, level }) => {
    const link = element("a", level === 3 ? "sub" : "", label);
    link.href = `#${encodeURIComponent(id)}`;
    links.set(id, link);
    return link;
  }));
  island.hidden = false;

  // 手機上目錄收成按鈕
  const toggle = (open) => {
    island.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
  };
  button.addEventListener("click", () => toggle(!island.classList.contains("open")));
  island.addEventListener("click", (event) => { if (event.target.closest("a")) toggle(false); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") toggle(false); });
  document.addEventListener("click", (event) => { if (!island.contains(event.target)) toggle(false); });

  // 標示目前讀到哪一段：最後一個已經捲過畫面上方的錨點
  const targets = anchors.map(({ id }) => document.getElementById(id));
  let current;
  let waiting = false;
  function update() {
    waiting = false;
    const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
    const passed = targets.filter((target) => target.getBoundingClientRect().top <= 120);
    const id = (atBottom ? targets.at(-1) : passed.at(-1) ?? targets[0]).id;
    if (id === current) return;
    links.get(current)?.removeAttribute("aria-current");
    links.get(id).setAttribute("aria-current", "true");
    current = id;
  }
  addEventListener("scroll", () => {
    if (!waiting) {
      waiting = true;
      requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

/** 內容是後來才放進來的，所以網址帶錨點時要自己捲過去。圖片載入會把內容往下推，要再對準一次。 */
function followHash() {
  if (!location.hash) return;
  const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (!target) return;
  const jump = () => target.scrollIntoView({ behavior: "instant" });
  jump();

  // 讀者自己開始捲動之後，就不再拉回來
  const stop = new AbortController();
  for (const type of ["wheel", "touchstart", "keydown", "pointerdown"]) {
    addEventListener(type, () => stop.abort(), { once: true, passive: true, signal: stop.signal });
  }
  for (const image of article.querySelectorAll("img")) {
    if (!image.complete) image.addEventListener("load", jump, { once: true, signal: stop.signal });
  }
}

try {
  const slug = location.pathname.split("/").filter(Boolean)[1] ?? "";
  const [{ work }, { works }] = await Promise.all([getJson(api(`/api/works/${slug}`)), getJson(api("/api/works"))]);
  const index = works.findIndex((item) => item.slug === work.slug);

  document.title = `${work.title} - Cldew`;
  const body = element("div", "article-body");
  let anchors = [];
  if (work.content) {
    if (work.contentLang !== lang) {
      body.lang = "zh-Hant";
      const notice = element("p", "article-empty", t("chineseOnly"));
      notice.lang = "en";
      body.append(notice);
    }
    const rendered = renderMarkdown(work.content);
    body.append(rendered.content);
    ({ anchors } = rendered);
  } else {
    body.append(element("p", "article-empty", t("noArticle")));
  }

  message.remove();
  article.append(createHeader(work), ...(work.cover ? [createCover(work)] : []), body, createPager(works, index));
  showIsland(anchors);
  showOthers(works, index);

  followHash();
} catch (error) {
  console.error(error);
  message.textContent = t("loadFailed");
} finally {
  article.removeAttribute("aria-busy");
}
