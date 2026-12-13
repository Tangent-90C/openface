// Run with node scripts/check-i18n.js. No dependencies or build step required.
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { runInNewContext } = require("node:vm");

const read = file => readFileSync(join(__dirname, "../web", file), "utf8");
const keys = new Set();
for (const [, key] of read("index.html").matchAll(/data-i18n(?:-[a-z-]+)?="([^"]+)"/g)) keys.add(key);
for (const [, key] of read("app.js").matchAll(/\b(?:t|tr|viewText)\("([^"]+)"/g)) keys.add(key);

const document = { documentElement: { lang: "zh-CN" } };
const { translations, t } = runInNewContext(read("i18n.js") + "\n({ translations, t })", { document });
assert.deepEqual(new Set(Object.keys(translations["zh-CN"])), keys);
assert.equal(t("home.search", "Search"), "搜索");
assert.equal(t("card.seederCount", "3 seeders", 3), "3 个做种节点");
assert.match(t("node.prompt", "", "https://example.org"), /得到我批准/);
assert.equal(t("missing", "Fallback"), "Fallback");
document.documentElement.lang = "en";
assert.equal(t("home.search", "Search"), "Search");
