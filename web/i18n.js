const translations = {
  "zh-CN": {
    "nav.logo": "OpenFace 标志",
    "nav.primary": "主导航",
    "nav.home": "首页",
    "nav.models": "模型",
    "nav.datasets": "数据集",
    "nav.swarm": "节点群",
    "nav.archive": "提交归档",
    "nav.node": "运行节点",
    "nav.search": "搜索…",
    "nav.searchTip": "搜索目录 (/)",
    "nav.github": "在 GitHub 上查看 OpenFace",
    "nav.githubTip": "OpenFace 的 GitHub 仓库（MIT）",
    "nav.language": "语言",
    "nav.dark": "切换到深色主题",
    "nav.light": "切换到浅色主题",
    "nav.seed": "贡献存储空间",

    "home.title": "OpenFace · 开源 AI 永久档案库",
    "home.hero.title": "开源 AI 的永久档案库",
    "home.lead": "借助 BitTorrent v2 节点群、HTTP WebSeed 和可直接接入的",
    "home.mirrors": "镜像，长期保存开放模型和数据集。",
    "home.ethos": "采用 MIT 许可证，非商业运营，无需集中存储。任何人都可以搭建镜像。",
    "home.placeholder": "搜索模型和数据集（如 DeepSeek、Qwen、Wikipedia、FineWeb）…",
    "home.search": "搜索",
    "home.browse": "浏览：",
    "home.multimodal": "多模态",
    "home.gguf": "GGUF 量化模型",
    "home.featured": "精选归档",
    "home.featuredInfo": "这些开放权重模型已通过验证，网络中有活跃节点正在做种。",
    "home.explore": "浏览全部模型 →",
    "home.loadingFeatured": "正在加载精选归档…",
    "home.emptyFeatured": "暂无已验证的归档。",
    "home.endangered": "濒危 Tier-0 归档",
    "home.endangeredInfo": "这些高优先级归档的在线副本最少。贡献空闲磁盘空间，帮它们多留一份副本。",
    "home.pledge": "模拟存储贡献 →",
    "home.loadingEndangered": "正在加载濒危 Tier-0 归档…",
    "home.emptyEndangered": "暂无濒危 Tier-0 归档。",

    "stats.verified": "已验证归档",
    "stats.real": "含 .torrent 和 SHA-256",
    "stats.bytes": "已验证（.torrent）",
    "stats.run": "运行 openface index-hf",
    "stats.catalog": "目录总量",
    "stats.loading": "加载中…",
    "stats.models": "个模型",
    "stats.datasets": "个数据集",
    "stats.live": "在线做种节点",
    "stats.loadingSwarm": "正在加载节点信息…",
    "stats.nodes": "个自动做种节点",
    "stats.downloads": "个下载中",
    "stats.queued": "个排队中",
    "stats.tier0": "Tier-0 索引覆盖率",

    "start.title": "快速上手",
    "start.info": "下载并校验文件、加入社区做种，或搭建独立镜像。",
    "start.cache": "直接下载到 HF 缓存",
    "start.cacheInfo": "通过 BitTorrent 和 WebSeed 下载，经 SHA-256 校验后直接写入",
    "start.offline": "，无需代理即可离线使用。",
    "start.copy": "复制",
    "start.install": "安装 CLI →",
    "start.cross": "用已有权重跨源做种",
    "start.crossInfo": "按 SHA-256 匹配并共享 PirateFace、ModelScope、LM Studio、Ollama、ComfyUI、HF 缓存或 NAS 上已有的权重，不占额外磁盘空间。",
    "start.guide": "跨源做种指南 →",
    "start.mirror": "搭建独立镜像",
    "start.sync": "将完整的 JSONL 目录和",
    "start.index": "索引同步到小型 VPS 或 Tor",
    "start.onion": " 服务。",
    "start.mirrorGuide": "了解镜像和 .onion →",

    "card.official": "官方组织",
    "card.filter": "按组织筛选：",
    "card.model": "模型",
    "card.dataset": "数据集",
    "card.archive": "归档",
    "card.partition": "分区",
    "card.part": "部分",
    "card.partitions": n => `归档，已索引 ${n} 个分区`,
    "card.files": "个已验证文件",
    "card.pieces": "分片",
    "card.viewAll": n => `查看全部 ${n} 个已索引分区`,
    "card.subsets": "个子集",
    "card.subset": "子集：",
    "card.unverifiedTip": "不在官方组织白名单中",
    "card.unverified": "未验证组织",
    "card.pickle": "含旧版 PyTorch/Pickle 权重文件",
    "card.pythonTip": "含自定义 Python 文件（trust_remote_code）",
    "card.python": "自定义 .py",
    "card.needsIndex": "待索引",
    "card.pending": "等待索引",
    "card.unknown": "未知",
    "card.downloading": "下载中",
    "card.slices": "切片",
    "card.full": "完整做种",
    "card.partial": "切片做种",
    "card.seeders": "做种",
    "card.seederCount": n => `${n} 个做种节点`,
    "card.syncing": "同步中",
    "card.torrent": "下载规范化的 .torrent 文件",
    "card.magnet": "磁力链接",
    "card.cli": "用 CLI 索引",
    "card.queue": "加入索引队列",
    "toast.copied": "已复制到剪贴板",
    "toast.failed": "复制失败，请手动选择并复制",
    "toast.magnet": id => `已复制 ${id} 的磁力链接`,
    "toast.cli": id => `已复制 ${id} 的 CLI 索引命令`,
    "toast.queued": (id, job) => `${id} 已加入索引队列（任务 #${job}）`,
    "toast.error": "无法加入队列：",

    "footer.license": "· MIT 许可证 · 不集中存储模型文件",
    "footer.donate": "捐赠与赞助",
    "footer.terms": "服务条款",
    "footer.privacy": "隐私政策",
    "footer.takedown": "下架申请",
    "footer.mirrors": "镜像",
    "footer.tor": "无需 DNS 的欧洲 Tor v3 镜像",
    "footer.snapshot": "目录快照",
  },
};

function english(key, fallback) {
  return fallback;
}

function t(key, fallback, ...args) {
  const value = translations[document.documentElement.lang]?.[key];
  return typeof value === "function" ? value(...args) : value ?? fallback;
}

function initLanguage(onChange) {
  const select = document.getElementById("language-select");
  const labels = [];
  for (const attr of ["", "placeholder", "title", "aria-label", "alt"]) {
    const marker = attr ? `data-i18n-${attr}` : "data-i18n";
    for (const el of document.querySelectorAll(`[${marker}]`)) {
      const key = el.getAttribute(marker);
      const original = attr ? el.getAttribute(attr) : el.textContent;
      labels.push(() => {
        if (attr) el.setAttribute(attr, t(key, original));
        else el.textContent = t(key, original);
      });
    }
  }
  function apply() {
    document.documentElement.lang = select.value;
    for (const update of labels) update();
  }
  try {
    const saved = localStorage.getItem("openface-language");
    if (Object.hasOwn(translations, saved)) select.value = saved;
  } catch {}
  apply();
  select.addEventListener("change", () => {
    apply();
    try { localStorage.setItem("openface-language", select.value); } catch {}
    onChange();
  });
}
