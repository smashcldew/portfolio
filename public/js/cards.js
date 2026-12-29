// 首頁和作品頁共用的封面、標題列與按鈕
import { element, openInNewTab } from "./dom.js";
import { t } from "./i18n.js";

const LINKS = [
  ["demo", t("demo")],
  ["download", t("download")],
  ["package", "npm"],
  ["repo", "GitHub"],
];

export const workUrl = (work) => `/works/${work.slug}`;

export function createCover(work, { lazy = false } = {}) {
  const cover = element("div", "cover");
  if (work.cover) {
    const image = element("img");
    if (lazy) image.loading = "lazy";
    image.src = work.cover;
    image.alt = t("screenshot", { title: work.title });
    image.width = 960;
    image.height = 640;
    cover.append(image);
  } else {
    // 還沒有截圖的作品，先用主要技術名稱當封面
    cover.classList.add("cover-text");
    cover.setAttribute("aria-hidden", "true");
    for (const tech of work.techs.slice(0, 3)) cover.append(element("span", "", tech.name));
  }
  return cover;
}

/** 標題旁邊的版本號與「開發中」 */
export function createBadges(work) {
  const badges = [];
  if (work.version) badges.push(element("span", "version", work.version));
  if (work.status === "developing") badges.push(element("span", "developing", t("developing")));
  return badges;
}

export const techText = (work) => work.techs.map((tech) => tech.name).join(t("separator"));

export function createActions(work) {
  const actions = element("div", "actions");
  for (const [key, label] of LINKS) {
    const url = work.links[key];
    if (!url?.startsWith("https://")) continue;
    const link = element("a", "", label);
    link.href = url;
    // 下載不會離開目前頁面，其他的另開分頁
    if (key === "download") {
      link.setAttribute("aria-label", t("linkLabel", { title: work.title, label }));
    } else {
      openInNewTab(link);
      link.setAttribute("aria-label", t("linkLabelNewTab", { title: work.title, label }));
    }
    actions.append(link);
  }
  return actions;
}
