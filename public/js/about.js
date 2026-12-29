// 關於我：依分區列出用過的技術，用到越多作品的排越前面。
import { workUrl } from "./cards.js";
import { element, getJson } from "./dom.js";
import { api, t } from "./i18n.js";

function createWorkLinks(works) {
  const cell = element("dd");
  works.forEach((work, index) => {
    const link = element("a", "", work.title);
    link.href = workUrl(work);
    cell.append(...(index ? [t("separator"), link] : [link]));
  });
  return cell;
}

function createCategory(category, techs) {
  const section = element("section", "skill-group");
  const list = element("dl");
  techs.sort((a, b) => b.works.length - a.works.length || a.name.localeCompare(b.name));
  for (const tech of techs) {
    const row = element("div");
    row.append(
      element("dt", "", tech.name),
      createWorkLinks(tech.works),
    );
    list.append(row);
  }
  section.append(element("h3", "", category.name), list);
  return section;
}

const container = document.getElementById("skills");
const message = document.getElementById("message");

try {
  const { categories, techs } = await getJson(api("/api/skills"));
  container.append(...categories.map((category) =>
    createCategory(category, techs.filter((tech) => tech.category === category.id))));
  message.textContent = techs.length ? "" : t("noSkills");
} catch (error) {
  console.error(error);
  message.textContent = t("loadFailed");
} finally {
  container.removeAttribute("aria-busy");
}
