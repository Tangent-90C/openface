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
for (const [, key] of app.matchAll(/\bt\("([^"]+)"/g)) keys.add(key);

// Catch unmarked English prose as well as missing dictionary keys.
assert.doesNotMatch(html, /<section[^>]*lang="en"/);
for (const [, tag, text] of html.matchAll(/<([a-z][^>]*)>([^<>]+)/g)) {
  if (tag.includes("data-i18n=") || tag.startsWith("code") || text === "UDP Tracker (BEP-15)") continue;
  assert.doesNotMatch(text, /[A-Za-z]+\s+[A-Za-z]+/, `Unmarked label: ${text.trim()}`);
}

const elements = { "#archive-queue-list": {}, "#queue-count": {}, "#results-summary": {}, "#active-filter-pills": {} };
const document = { documentElement: { lang: "zh-CN" }, querySelector: sel => elements[sel], addEventListener() {} };
const { translations, t, state, renderArchiveJobs, renderResultsMeta } = runInNewContext(
  `${read("i18n.js")}\n${app}\n({ translations, t, state, renderArchiveJobs, renderResultsMeta })`, { document }
);
assert.deepEqual(new Set(Object.keys(translations["zh-CN"])), keys);
assert.equal(t("home.search", "Search"), "搜索");
assert.equal(t("archive.count", "2 jobs", 2), "2 个任务");
assert.equal(t("repo.moreFiles", "", 5), "显示所有匹配的文件（还有 5 个）");
assert.equal(t("card.seederCount", "3 seeders", 3), "3 个做种节点");
assert.match(t("node.prompt", "", "https://example.org"), /得到我批准/);
assert.equal(t("missing", "Fallback"), "Fallback");
state.archiveJobs = [];
renderArchiveJobs();
assert.match(elements["#archive-queue-list"].innerHTML, /队列为空/);
state.archiveJobs = [{ repo_id: "org/demo", status: "indexing", repo_type: "dataset", revision: "main" }];
renderArchiveJobs();
assert.match(elements["#archive-queue-list"].innerHTML, /数据集 @ main[\s\S]*正在索引/);
state.q = "demo";
renderResultsMeta();
assert.match(elements["#results-summary"].textContent, /没有与“demo”匹配的结果/);
document.documentElement.lang = "en";
renderArchiveJobs();
assert.equal(elements["#queue-count"].textContent, "1 job");
assert.match(elements["#archive-queue-list"].innerHTML, /dataset @ main[\s\S]*indexing/);
assert.equal(t("home.search", "Search"), "Search");
