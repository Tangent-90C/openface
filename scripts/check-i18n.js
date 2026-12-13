// Run with node scripts/check-i18n.js. No dependencies or build step required.
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { runInNewContext } = require("node:vm");

const read = file => readFileSync(join(__dirname, "../web", file), "utf8");
const html = read("index.html").split("<body>")[1];
const app = read("app.js");
const keys = new Set();
for (const [, key] of html.matchAll(/data-i18n(?:-[a-z-]+)?="([^"]+)"/g)) keys.add(key);
for (const [, key] of app.matchAll(/\b(?:t|ht|richText)\("([^"]+)"/g)) keys.add(key);

// Catch unmarked English prose as well as missing dictionary keys.
assert.doesNotMatch(html, /<section[^>]*lang="en"/);
for (const [, tag, text] of html.matchAll(/<([a-z][^>]*)>([^<>]+)/g)) {
  if (tag.includes("data-i18n=") || tag.startsWith("code") || text === "UDP Tracker (BEP-15)") continue;
  assert.doesNotMatch(text, /[A-Za-z]+\s+[A-Za-z]+/, `Unmarked label: ${text.trim()}`);
}

const elements = { "#archive-queue-list": {}, "#queue-count": {}, "#results-summary": {}, "#active-filter-pills": {} };
const document = { documentElement: { lang: "zh-CN" }, querySelector: sel => elements[sel], addEventListener() {} };
const navigator = { language: "zh-CN" };
let saved;
const { locales, dictionaries, preferredLanguage, t, richText, state, renderArchiveJobs, renderResultsMeta } = runInNewContext(
  `${read("i18n.js")}\n${app}\n({ locales, dictionaries, preferredLanguage, t, richText, state, renderArchiveJobs, renderResultsMeta })`,
  { document, navigator, localStorage: { getItem: () => saved } }
);
for (const { code } of locales) dictionaries.set(code, JSON.parse(read(`i18n/${code}.json`)));
const en = dictionaries.get("en");
assert.deepEqual(new Set(Object.keys(en)), keys);
const placeholders = text => (text.match(/\{\w+\}/g) || []).sort();
for (const [code, messages] of dictionaries) {
  for (const [key, text] of Object.entries(messages)) {
    assert.ok(keys.has(key) && typeof text === "string" && text.length, `${code}: ${key}`);
    assert.deepEqual(placeholders(text), placeholders(en[key]), `${code}: ${key}`);
    for (const token of en[key].match(/BEP-\d+|Ed25519|SHA-256|\b[A-Z]+_[A-Z_]+\b|--[a-z-]+|BitTorrent|WebSeed|MIT|`[^`]+`/g) || []) {
      assert.ok(text.includes(token), `${code}: ${key} missing ${token}`);
    }
  }
}
assert.deepEqual(new Set(Object.keys(dictionaries.get("zh-CN"))), keys);
assert.equal(preferredLanguage(), "zh-CN");
saved = "en";
assert.equal(preferredLanguage(), "en");
saved = "unsupported";
assert.equal(preferredLanguage(), "zh-CN");
navigator.language = "zh-Hant-TW";
assert.equal(preferredLanguage(), "en");
assert.equal(t("home.search"), "搜索");
assert.equal(t("archive.count", { count: 2 }), "2 个任务");
assert.equal(t("repo.moreFiles", { count: 5 }), "显示所有匹配的文件（还有 5 个）");
assert.equal(t("card.seederCount", { count: 3 }), "3 个做种节点");
assert.match(t("node.prompt", { url: "https://example.org" }), /得到我批准/);
state.archiveJobs = [];
renderArchiveJobs();
assert.match(elements["#archive-queue-list"].innerHTML, /队列为空/);
state.archiveJobs = [{ repo_id: "org/demo", status: "indexing", repo_type: "dataset", revision: "main" }];
renderArchiveJobs();
assert.match(elements["#archive-queue-list"].innerHTML, /数据集 @ main[\s\S]*正在索引/);
state.q = "demo";
renderResultsMeta();
assert.match(elements["#results-summary"].textContent, /没有与“demo”匹配的结果/);
document.documentElement.lang = "test";
dictionaries.set("test", { "archive.empty": "<example> & {label}", "test.rich": "`{value}`" });
assert.equal(t("archive.count", { count: 0 }), "0 jobs");
assert.equal(richText("test.rich", { value: '<abc>"' }), "<code>&lt;abc&gt;&quot;</code>");
state.archiveJobs = [];
renderArchiveJobs();
assert.match(elements["#archive-queue-list"].innerHTML, /&lt;example&gt; &amp; \{label\}/);
state.archiveJobs = [{ repo_id: "org/demo", status: "indexing", repo_type: "dataset", revision: "main" }];
document.documentElement.lang = "en";
renderArchiveJobs();
assert.equal(elements["#queue-count"].textContent, "1 job");
assert.match(elements["#archive-queue-list"].innerHTML, /dataset @ main[\s\S]*indexing/);
assert.equal(t("home.search"), "Search");
