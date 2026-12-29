// 把第三方套件複製到 public/vendor，網站就不用依賴外部網址。更新套件後執行：npm run vendor
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const vendor = new URL("public/vendor/", root);
const modules = new URL("node_modules/", root);
mkdirSync(vendor, { recursive: true });

for (const [from, to] of [["marked/lib/marked.esm.js", "marked.js"], ["dompurify/dist/purify.es.mjs", "purify.js"]]) {
  const code = readFileSync(new URL(from, modules), "utf8");
  // 沒有一起放 source map，所以拿掉指向它的註解
  writeFileSync(new URL(to, vendor), `${code.replace(/^\/\/# sourceMappingURL=.*$/m, "").trimEnd()}\n`);
}

// 後面的語言會用到前面的，順序不能換
const languages = ["core", "markup", "css", "clike", "javascript", "python", "java", "kotlin", "sql", "bash", "json", "gdscript"];
const prism = languages.map((name) =>
  readFileSync(new URL(`prismjs/components/prism-${name}.min.js`, modules), "utf8"));
writeFileSync(new URL("prism.js", vendor), `${prism.join("\n")}\n`);

const licenses = ["marked/LICENSE", "dompurify/LICENSE", "prismjs/LICENSE"].map((path) =>
  `===== ${path.split("/")[0]} =====\n\n${readFileSync(new URL(path, modules), "utf8")}`);
writeFileSync(new URL("LICENSES.txt", vendor), licenses.join("\n"));
