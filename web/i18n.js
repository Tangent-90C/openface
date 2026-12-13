// Add a locale here and a matching /i18n/<code>.json file.
const locales = [
  { code: "en", label: "English" },
  { code: "zh-CN", label: "简体中文" },
];
const dictionaries = new Map();

function preferredLanguage() {
  try {
    const saved = localStorage.getItem("openface-language");
    if (locales.some(l => l.code === saved)) return saved;
  } catch {}

  const language = navigator.language || "en";
  const exact = locales.find(l => l.code.toLowerCase() === language.toLowerCase());
  if (exact) return exact.code;
  // Match regional variants without treating different scripts as interchangeable.
  let preferred;
  try { preferred = new Intl.Locale(language).maximize(); } catch { return "en"; }
  return locales.find(({ code }) => {
    const locale = new Intl.Locale(code).maximize();
    return locale.language === preferred.language && locale.script === preferred.script;
  })?.code || "en";
}

async function loadDictionary(code) {
  if (dictionaries.has(code)) return;
  try {
    const response = await fetch(`/i18n/${code}.json`);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("Invalid dictionary");
    dictionaries.set(code, data);
  } catch (err) {
    console.warn(`Could not load ${code} translations`, err);
  }
}

function t(key, vars = {}) {
  const value = dictionaries.get(document.documentElement.lang)?.[key];
  const text = typeof value === "string" ? value : dictionaries.get("en")?.[key];
  if (typeof text !== "string") return key;
  return text.replace(/\{(\w+)\}/g, (token, name) => Object.hasOwn(vars, name) ? vars[name] : token);
}

function applyLanguage(code) {
  document.documentElement.lang = code;
  for (const attr of ["", "placeholder", "title", "aria-label", "alt"]) {
    const marker = attr ? `data-i18n-${attr}` : "data-i18n";
    for (const el of document.querySelectorAll(`[${marker}]`)) {
      const key = el.getAttribute(marker);
      const text = t(key);
      if (text === key) continue;
      if (attr) el.setAttribute(attr, text);
      else el.textContent = text;
    }
  }
}

async function initLanguage(onChange) {
  const select = document.getElementById("language-select");
  const preferred = preferredLanguage();
  await Promise.all([...new Set(["en", preferred])].map(loadDictionary));
  for (const { code, label } of locales) {
    const option = document.createElement("option");
    option.value = option.lang = code;
    option.textContent = label;
    select.append(option);
  }
  select.value = dictionaries.has(preferred) ? preferred : "en";
  applyLanguage(select.value);
  select.addEventListener("change", async () => {
    const code = select.value;
    await loadDictionary(code);
    if (select.value !== code) return;
    if (!dictionaries.has(code)) {
      select.value = document.documentElement.lang;
      return;
    }
    applyLanguage(code);
    try { localStorage.setItem("openface-language", code); } catch {}
    onChange();
  });
}
