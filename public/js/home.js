// 首頁：讀取作品列表並畫成卡片。
import { createActions, createBadges, createCover, techText, workUrl } from "./cards.js";
import { element, getJson } from "./dom.js";
import { api, t } from "./i18n.js";

function createCard(work, index) {
  const card = element("li", "card");
  const body = element("div", "card-body");

  const title = element("h2");
  const titleLink = element("a", "card-link", work.title);
  titleLink.href = workUrl(work);
  title.append(titleLink);

  const heading = element("div", "card-heading");
  heading.append(title, ...createBadges(work));

  body.append(
    heading,
    element("p", "focus", work.focus),
    element("p", "summary", work.summary),
    element("p", "techs", techText(work)),
    createActions(work),
  );
  // 前三張一開始就看得到，其他捲到附近再載入
  card.append(createCover(work, { lazy: index > 2 }), body);
  return card;
}

const list = document.getElementById("works");
const message = document.getElementById("message");

try {
  const { works } = await getJson(api("/api/works"));
  list.append(...works.map(createCard));
  message.textContent = works.length ? "" : t("noWorks");
} catch (error) {
  console.error(error);
  message.textContent = t("loadFailed");
} finally {
  list.removeAttribute("aria-busy");
}
