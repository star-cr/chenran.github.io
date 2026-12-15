const translations = {
  zh: {
    "nav.about": "关于",
    "nav.research": "研究",
    "nav.publications": "成果",
    "nav.background": "履历",
    "nav.contact": "联系",
    "nav.ai": "AI 问答",
    "hero.affiliation": "中国科学院 · 心理学理学硕士",
    "hero.subtitle": "计算心理语言学 · 交际效率 · 信息论与文化传递",
    "hero.bio": "我关注人类的认知压力和社会因素如何塑造语言的普遍性和多样性",
    "hero.aiBtn": "向 AI 了解我的研究",
    "hero.pubBtn": "浏览论文成果",
    "hero.copyEmail": "复制邮箱",
    "hero.interestsLabel": "核心研究兴趣",
    "interest.1": "语言加工与适应",
    "interest.2": "交际效率",
    "interest.3": "信息论",
    "interest.4": "语言学习与演变",
    "interest.5": "计算与实验研究方法",
    "stat.pubTitle": "学术论文与会议",
    "stat.pubDesc": "含 Psychological Review 在线优先发表",
    "stat.projTitle": "核心科研课题",
    "stat.projDesc": "语料库计算、叙事传递与情绪整合",
    "stat.gpaTitle": "硕士学业 GPA / 4.0",
    "stat.gpaDesc": "中国科学院 · 2023–2026",
    "research.kicker": "01 / RESEARCH",
    "research.title": "代表性科研项目与学位论文",
    "research.askAi": "问 AI 解读",
    "label.aims": "研究目标",
    "label.methods": "研究方法",
    "label.findings": "核心发现",
    "proj1.type": "硕士学位论文",
    "proj1.collab": "导师：李赢 研究员",
    "proj1.aims": "探究交际压力如何影响自然语言中的信息内容分布。",
    "proj1.methods":
      "利用 COHA 历时语料库开展大规模分析；结合 GPT-2 与分年代 3-gram 语言模型计算词惊奇度（Word Surprisal）等信息论指标；借助词向量量化语义相似度并追踪历时语义演变；设计并实施了语言传递（Language Transmission）行为实验。",
    "proj1.findings":
      "揭示了词长、词频与信息量之间的系统性关联；证明在语言演变过程中词汇可预测性发生变化，且在更高交际压力下信息分布更加均匀。",
    "proj3.type": "在研合作项目",
    "proj3.collab": "合作者：Prof. Ying Li, Prof. Fritz Breithaupt, Dr. Devin Wright",
    "proj3.aims": "探究年龄相关的认知差异如何影响叙事传递过程中信息的保留、转化与组织。",
    "proj3.methods":
      "构建了多维分析框架，在词汇、语义和情绪三个层面上量化信息转化；应用自然语言处理、语义嵌入和语言模型测算信息保留度与多样性；构建信息论指标以刻画叙事结构特征。",
    "proj3.findings":
      "（1）信息保留：老年人的复述文本更长，在词汇和语义层面保留了更多原始信息，并更好地保留了情绪内容，同时并未引入更高比例的新增信息。（2）语言风格：在词汇多样性与平均惊奇度上未发现显著的年龄差异。",
    "proj2.type": "本科学位论文",
    "proj2.collab": "合作导师：李赢 研究员",
    "proj2.funding": "中国科学院心理研究所本科生科研资助（¥6,000）",
    "proj2.aims":
      "探究个体如何将日常情绪体验整合为整体评价，以及这一过程与主观幸福感和抑郁情绪的关系。",
    "proj2.methods":
      "结合经验取样法（ESM）、情绪回忆任务与纵向数据分析，考察个体在连续两天内整合日常情绪体验并形成整体评价的机制。",
    "proj2.findings":
      "在情绪评价中发现了峰终效应（Peak-End Effect），并揭示了情绪整合方式上的个体差异与抑郁严重程度相关。",
    "pub.kicker": "02 / PUBLICATIONS",
    "pub.title": "发表论文与学术会议",
    "pub.filterAll": "全部 (5)",
    "pub.filterPapers": "期刊与手稿 (3)",
    "pub.filterConf": "学术会议 (2)",
    "pub.advance": "在线优先发表",
    "pub.firstAuthor": "第一作者",
    "pub.inPrep": "手稿准备中",
    "pub.confTag": "会议报告",
    "pub.copyCite": "复制引用",
    "pub.askAi": "AI 速读",
    "bg.kicker": "03 / BACKGROUND",
    "bg.title": "教育履历、荣誉奖项与技术栈",
    "edu.title": "教育背景",
    "edu.cas": "中国科学院",
    "edu.casDegree": "心理学理学硕士",
    "edu.beijing": "中国 · 北京",
    "edu.nnu": "南京师范大学",
    "edu.nnuDegree": "心理学理学学士",
    "edu.nanjing": "中国 · 南京",
    "edu.modules": "核心课程与成绩",
    "awards.title": "奖学金与荣誉",
    "award.1": "二等学业奖学金",
    "award.1org": "中国科学院",
    "award.2": "一等学业奖学金",
    "award.2org": "南京师范大学",
    "award.3": "二等学业奖学金",
    "award.3org": "南京师范大学",
    "skills.title": "专业技能与语言",
    "skills.progTitle": "编程与数据分析",
    "skills.progDesc":
      "熟练使用 Python 与 R 进行数据分析与可视化；熟练使用 E-prime 进行心理学行为实验编程。",
    "skills.langTitle": "语言能力",
    "skills.zh": "中文（母语）",
    "skills.en": "英语（流利 · 雅思 7 分）",
    "contact.kicker": "04 / CONTACT",
    "contact.title": "欢迎科研合作与学术交流",
    "contact.desc":
      "如果你对语言加工、交际效率、叙事传递或计算心理语言学感兴趣，欢迎通过邮件与我联系，或直接向页面上的 AI 助手了解我的研究。",
    "contact.copy": "复制邮箱地址",
    "footer.note": "心理学 · 语言加工 · 信息论 · Powered by Gemini 4",
    "ai.fab": "问 AI 关于我的研究",
    "ai.title": "研究问答助手",
    "ai.starter1": "用 30 秒概括你的核心研究方向",
    "ai.starter2": "老年人和年轻人的叙事传递有何不同？",
    "ai.starter3": "你在语言模型与实验方法上有哪些技能？",
    "ai.placeholder": "输入关于论文、研究方法或学术合作的问题...",
    "ai.welcome":
      "你好！我是 Chenran Shenzhang 的学术研究助手。你可以向我了解她的科研课题、论文成果、技术背景，或者点击下方快捷问题开始对话。",
    "ai.statusOnline": "Gemini 4 Hydrogen · 实时流式在线",
    "ai.statusNoKey": "本地服务已运行 · 未设置 GEMINI_API_KEY",
    "ai.statusStatic": "研究问答 · 快速导览",
    "toast.email": "已复制邮箱地址到剪贴板。",
    "toast.citation": "已复制引用格式到剪贴板。",
    "toast.reset": "已开启新对话。"
  },
  en: {
    "nav.about": "About",
    "nav.research": "Research",
    "nav.publications": "Publications",
    "nav.background": "Background",
    "nav.contact": "Contact",
    "nav.ai": "Ask AI",
    "hero.affiliation": "Chinese Academy of Sciences · M.Sc. in Psychology",
    "hero.subtitle": "Computational Psycholinguistics · Communicative Efficiency · Information Theory",
    "hero.bio":
      "I investigate how human cognitive pressures and social factors shape linguistic universals and diversity.",
    "hero.aiBtn": "Ask AI About My Research",
    "hero.pubBtn": "View Publications",
    "hero.copyEmail": "Copy Email",
    "hero.interestsLabel": "Research Interests",
    "interest.1": "Language Processing & Adaptation",
    "interest.2": "Communicative Efficiency",
    "interest.3": "Information Theory",
    "interest.4": "Language Learning & Change",
    "interest.5": "Computational & Experimental Approaches",
    "stat.pubTitle": "Publications & Talks",
    "stat.pubDesc": "Incl. Psychological Review advance online",
    "stat.projTitle": "Core Research Projects",
    "stat.projDesc": "Diachronic corpora, narrative transmission & affect",
    "stat.gpaTitle": "M.Sc. GPA / 4.0",
    "stat.gpaDesc": "Chinese Academy of Sciences · 2023–2026",
    "research.kicker": "01 / RESEARCH",
    "research.title": "Selected Research & Theses",
    "research.askAi": "Ask AI",
    "label.aims": "Aims",
    "label.methods": "Methods",
    "label.findings": "Findings",
    "proj1.type": "Master's Thesis",
    "proj1.collab": "Supervisor: Prof. Ying Li",
    "proj1.aims":
      "To study how communicative pressure influences information content distribution in natural language.",
    "proj1.methods":
      "Conducted large-scale diachronic corpus analyses using COHA; applied information-theoretic measures of word surprisal using GPT-2 and decade-specific 3-gram language models; employed word embeddings to quantify semantic similarity and track semantic change over time; designed and conducted a language transmission experiment.",
    "proj1.findings":
      "Identified systematic relationships between word length, frequency, and information content; demonstrated changes in lexical predictability during language evolution and more uniform information distribution under increased communicative pressure.",
    "proj3.type": "Ongoing Research Project",
    "proj3.collab":
      "In collaboration with Prof. Ying Li, Prof. Fritz Breithaupt, Dr. Devin Wright",
    "proj3.aims":
      "To investigate how age-related cognitive differences influence the preservation, transformation, and organization of information during narrative transmission.",
    "proj3.methods":
      "Developed a multidimensional analytical framework to quantify information transformation at lexical, semantic, and emotional levels. Applied natural language processing, semantic embeddings, and language models to measure information preservation and diversity. Developed information-theoretic measures to characterize narrative structure.",
    "proj3.findings":
      "(1) Information retention: Older adults produce longer retellings, retain more original information at both lexical and semantic levels, and better preserve emotional content, without introducing a higher proportion of new information. (2) Language style: No significant age-related differences were found in lexical diversity or average surprisal.",
    "proj2.type": "Bachelor's Thesis",
    "proj2.collab": "In collaboration with Prof. Ying Li",
    "proj2.funding": "CAS Undergraduate Research Grant (¥6,000)",
    "proj2.aims":
      "To study how individuals aggregate daily affective experiences into overall evaluations, and how this process relates to subjective well-being and depression.",
    "proj2.methods":
      "Combined experience sampling, emotional recall tasks, and longitudinal analyses to investigate how individuals integrate daily affective experiences into overall evaluations over two consecutive days.",
    "proj2.findings":
      "Identified peak-end effects in affective evaluations and individual differences in emotional aggregation associated with depression severity.",
    "pub.kicker": "02 / PUBLICATIONS",
    "pub.title": "Publications & Conferences",
    "pub.filterAll": "All (5)",
    "pub.filterPapers": "Articles & Manuscripts (3)",
    "pub.filterConf": "Conferences (2)",
    "pub.advance": "Advance Online Publication",
    "pub.firstAuthor": "First Author",
    "pub.inPrep": "Manuscript in preparation",
    "pub.confTag": "Conference Presentation",
    "pub.copyCite": "Copy Citation",
    "pub.askAi": "AI Summary",
    "bg.kicker": "03 / BACKGROUND",
    "bg.title": "Education, Honors & Toolkit",
    "edu.title": "Education",
    "edu.cas": "Chinese Academy of Sciences",
    "edu.casDegree": "Master of Science in Psychology",
    "edu.beijing": "Beijing, China",
    "edu.nnu": "Nanjing Normal University",
    "edu.nnuDegree": "Bachelor of Science in Psychology",
    "edu.nanjing": "Nanjing, China",
    "edu.modules": "Core Modules",
    "awards.title": "Awards & Honors",
    "award.1": "Second-Class Academic Scholarship",
    "award.1org": "Chinese Academy of Sciences",
    "award.2": "First-Class Academic Scholarship",
    "award.2org": "Nanjing Normal University",
    "award.3": "Second-Class Academic Scholarship",
    "award.3org": "Nanjing Normal University",
    "skills.title": "Skills & Languages",
    "skills.progTitle": "Programming & Data Analysis",
    "skills.progDesc":
      "Proficient in Python and R for data analysis and visualization; proficient in experimental programming with E-prime.",
    "skills.langTitle": "Languages",
    "skills.zh": "Chinese (Native)",
    "skills.en": "English (Fluent · IELTS 7)",
    "contact.kicker": "04 / CONTACT",
    "contact.title": "Open to Research Collaborations & Discussions",
    "contact.desc":
      "If you are interested in language processing, communicative efficiency, narrative transmission, or computational psycholinguistics, feel free to email me or ask the AI assistant.",
    "contact.copy": "Copy Address",
    "footer.note": "Psychology · Language Processing · Information Theory · Powered by Gemini 4",
    "ai.fab": "Ask AI About My Research",
    "ai.title": "Research Assistant",
    "ai.starter1": "Summarize Chenran's research in 30 seconds",
    "ai.starter2": "How do younger and older adults differ in narrative transmission?",
    "ai.starter3": "What computational and experimental skills does she use?",
    "ai.placeholder": "Ask about papers, methods, or collaborations...",
    "ai.welcome":
      "Hi! I'm Chenran Shenzhang's research assistant. Ask me anything about her projects, publications, or methods—or pick a prompt below.",
    "ai.statusOnline": "Gemini 4 Hydrogen · Live Streaming",
    "ai.statusNoKey": "Local server running · Set GEMINI_API_KEY for Gemini 4",
    "ai.statusStatic": "Research Q&A · Quick Guide",
    "toast.email": "Email address copied to clipboard.",
    "toast.citation": "Citation copied to clipboard.",
    "toast.reset": "Started a new conversation."
  }
};

let currentLang = "zh";
let previousInteractionId = null;
let backendStatus = { online: false, mode: "static", model: "gemini-4-hydrogen" };
let isSending = false;

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

function copyText(text, toastKey) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(translations[currentLang][toastKey]);
    });
  } else {
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    document.execCommand("copy");
    document.body.removeChild(area);
    showToast(translations[currentLang][toastKey]);
  }
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem("cs-theme", theme);
  } catch (_) {}
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
  document.title =
    lang === "zh"
      ? "Chenran Shenzhang — 心理学与语言研究"
      : "Chenran Shenzhang — Psychology & Language Research";

  const dict = translations[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) {
      if (key === "hero.bio") {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) {
      el.setAttribute("placeholder", dict[key]);
    }
  });

  document.querySelectorAll("[data-lang-label]").forEach((el) => {
    el.classList.toggle("lang-active", el.getAttribute("data-lang-label") === lang);
  });

  renderStatusIndicator();

  // Refresh welcome message if conversation hasn't started yet
  const messagesEl = document.getElementById("ai-messages");
  if (messagesEl && messagesEl.children.length === 1 && messagesEl.firstElementChild.dataset.welcome === "true") {
    messagesEl.firstElementChild.textContent = dict["ai.welcome"];
  }
}

function renderStatusIndicator() {
  const dot = document.getElementById("ai-status-dot");
  const text = document.getElementById("ai-status-text");
  if (!dot || !text) return;

  const dict = translations[currentLang];
  dot.classList.remove("online", "preview");

  if (backendStatus.online) {
    dot.classList.add("online");
    text.textContent = dict["ai.statusOnline"];
  } else if (backendStatus.mode === "no_key") {
    dot.classList.add("preview");
    text.textContent = dict["ai.statusNoKey"];
  } else {
    dot.classList.add("preview");
    text.textContent = dict["ai.statusStatic"];
  }
}

async function checkBackendHealth() {
  if (window.location.protocol === "file:") {
    backendStatus = { online: false, mode: "static", model: "gemini-4-hydrogen" };
    renderStatusIndicator();
    return;
  }

  try {
    const res = await fetch("/api/health", { cache: "no-store" });
    if (!res.ok) throw new Error("Health endpoint unavailable");
    const data = await res.json();
    if (data.api_key_configured && data.sdk_installed) {
      backendStatus = { online: true, mode: "live", model: data.model || "gemini-4-hydrogen" };
    } else {
      backendStatus = { online: false, mode: "no_key", model: data.model || "gemini-4-hydrogen" };
    }
  } catch (_) {
    backendStatus = { online: false, mode: "static", model: "gemini-4-hydrogen" };
  }
  renderStatusIndicator();
}

function openAiDrawer(prefillPrompt = null) {
  const drawer = document.getElementById("ai-drawer");
  const backdrop = document.getElementById("ai-backdrop");
  const input = document.getElementById("ai-input");
  if (!drawer || !backdrop) return;

  drawer.classList.add("open");
  backdrop.classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  backdrop.setAttribute("aria-hidden", "false");

  if (prefillPrompt) {
    sendAiMessage(prefillPrompt);
  } else if (input) {
    setTimeout(() => input.focus(), 220);
  }
}

function closeAiDrawer() {
  const drawer = document.getElementById("ai-drawer");
  const backdrop = document.getElementById("ai-backdrop");
  if (!drawer || !backdrop) return;

  drawer.classList.remove("open");
  backdrop.classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  backdrop.setAttribute("aria-hidden", "true");
}

function appendMessage(role, content, { isWelcome = false, meta = "" } = {}) {
  const container = document.getElementById("ai-messages");
  if (!container) return null;

  const bubble = document.createElement("div");
  bubble.className = `msg msg-${role}`;
  if (isWelcome) bubble.dataset.welcome = "true";
  bubble.textContent = content;

  if (meta) {
    const metaEl = document.createElement("span");
    metaEl.className = "msg-meta";
    metaEl.textContent = meta;
    bubble.appendChild(metaEl);
  }

  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
  return bubble;
}

function resetConversation(notify = true) {
  previousInteractionId = null;
  const container = document.getElementById("ai-messages");
  if (container) {
    container.innerHTML = "";
    appendMessage("assistant", translations[currentLang]["ai.welcome"], { isWelcome: true });
  }
  if (notify) showToast(translations[currentLang]["toast.reset"]);
}

function buildOfflineReply(prompt) {
  const p = prompt.toLowerCase();
  const isZh = currentLang === "zh";
  const isLocalDev =
    window.location.hostname === "127.0.0.1" || window.location.hostname === "localhost";

  const setupHint = isLocalDev
    ? isZh
      ? "\n\n（本地提示：设置环境变量 GEMINI_API_KEY 后运行 python3 server.py 即可启用 Gemini 4 Hydrogen 实时对话）"
      : "\n\n(Local tip: export GEMINI_API_KEY and run python3 server.py for live Gemini 4 Hydrogen streaming.)"
    : "";

  if (p.includes("硕士") || p.includes("communicative") || p.includes("pressure") || p.includes("coha") || p.includes("surprisal")) {
    return (
      (isZh
        ? "硕士论文《How Do Communicative Pressures Shape Information Content in Natural Language》（导师：李赢研究员）利用 COHA 历时语料库，结合 GPT-2 与分年代 3-gram 语言模型测算词惊奇度（Word Surprisal），并辅以词向量语义演进分析与语言传递行为实验。研究揭示了词长、词频与信息量之间的系统性关系，并证明更高交际压力会促使自然语言中的信息分布更加均匀。"
        : "Chenran's Master's thesis 'How Do Communicative Pressures Shape Information Content in Natural Language' (Supervisor: Prof. Ying Li) combines diachronic COHA corpus analyses, GPT-2 and decade-specific 3-gram word surprisal models, word embeddings, and a language transmission behavioral experiment. It demonstrates systematic links among word length, frequency, and information content, and shows more uniform information distribution under higher communicative pressure.") +
      setupHint
    );
  }

  if (p.includes("叙事") || p.includes("narrative") || p.includes("older") || p.includes("老年")) {
    return (
      (isZh
        ? "在研合作项目《How Do Younger and Older Adults Differ in Narrative Transmission》（与 Prof. Ying Li、Prof. Fritz Breithaupt、Dr. Devin Wright 合作）从词汇、语义和情绪三个维度量化叙事传递中的信息保留。研究发现：老年人的复述文本更长，在词汇、语义与情绪层面保留了更多原始信息，且未引入更高比例的新增信息；而在词汇多样性与平均惊奇度上未见显著年龄差异。"
        : "In the ongoing collaboration 'How Do Younger and Older Adults Differ in Narrative Transmission' (with Prof. Ying Li, Prof. Fritz Breithaupt, and Dr. Devin Wright), Chenran quantifies lexical, semantic, and emotional preservation using NLP and embeddings. Older adults produce longer retellings that retain more original lexical, semantic, and emotional content without adding a higher proportion of novel material, while lexical diversity and average surprisal show no significant age differences.") +
      setupHint
    );
  }

  if (p.includes("情绪") || p.includes("affect") || p.includes("峰终") || p.includes("peak-end")) {
    return (
      (isZh
        ? "本科论文《How Do People Aggregate Their Affective Experiences》（获中国科学院心理研究所本科生科研资助 ¥6,000）结合经验取样法（ESM）、情绪回忆任务与纵向数据分析，研究了个体如何将连续两天的日常情绪体验整合为整体评价，发现了显著的峰终效应（Peak-End Effect），并揭示情绪整合方式的个体差异与抑郁严重程度相关。"
        : "Chenran's Bachelor's thesis 'How Do People Aggregate Their Affective Experiences' (funded by a ¥6,000 CAS Undergraduate Research Grant) used experience sampling (ESM), emotional recall, and longitudinal modeling over two consecutive days. It identified peak-end effects in affective evaluations and linked individual differences in emotional aggregation to depression severity.") +
      setupHint
    );
  }

  if (p.includes("技能") || p.includes("skill") || p.includes("python") || p.includes("方法")) {
    return (
      (isZh
        ? "Chenran 熟练掌握 Python 和 R 进行数据分析与可视化，使用 E-prime 编写心理学行为实验程序，并运用 GPT-2、3-gram 语言模型、语义嵌入（Word/Semantic Embeddings）以及 COHA 大规模历时语料库开展计算心理语言学研究。语言方面：中文为母语，英语流利（雅思 7 分）。"
        : "Chenran is proficient in Python and R for data analysis and visualization, E-prime for behavioral experiments, and computational NLP methods including GPT-2 surprisal, decade-specific 3-gram models, semantic embeddings, and large-scale diachronic corpus analysis (COHA). Languages: Native Chinese, Fluent English (IELTS 7).") +
      setupHint
    );
  }

  if (p.includes("psychological review") || p.includes("older yet faster")) {
    return (
      (isZh
        ? "《Older yet faster: Representational development explains accelerated semantic processing in older adults》（Li et al., 2026）已于 Psychological Review 在线优先发表（DOI: 10.1037/rev0000652），探讨表征发展如何解释老年人在语义加工中的加速现象，与她在认知老化及语义表征方向的研究高度契合。"
        : "'Older yet faster: Representational development explains accelerated semantic processing in older adults' (Li et al., 2026, Psychological Review, Advance online publication; DOI: 10.1037/rev0000652) examines how representational development accounts for accelerated semantic processing in older adults, complementing Chenran's work on cognitive aging and language.") +
      setupHint
    );
  }

  return (
    (isZh
      ? "Chenran Shenzhang 是中国科学院心理学理学硕士（GPA 3.95/4.0），本科毕业于南京师范大学心理学专业。她关注人类的认知压力和社会因素如何塑造语言的普遍性和多样性，代表性工作包括基于 COHA 语料库与语言模型的硕士论文（导师：李赢研究员）、老年人与年轻人叙事传递跨学科合作项目，以及在 Psychological Review 和 PsyCh Journal 发表的学术成果。如需进一步交流，可发送邮件至 shenzhangchenran@gmail.com。"
      : "Chenran Shenzhang is an M.Sc. candidate in Psychology at the Chinese Academy of Sciences (GPA 3.95/4.0; B.Sc. from Nanjing Normal University). She investigates how human cognitive pressures and social factors shape linguistic universals and diversity—with projects spanning diachronic corpus modeling, narrative transmission across aging, and publications in Psychological Review and PsyCh Journal. Reach her at shenzhangchenran@gmail.com.") +
    setupHint
  );
}

async function sendAiMessage(promptText) {
  const trimmed = promptText.trim();
  if (!trimmed || isSending) return;

  isSending = true;
  const inputEl = document.getElementById("ai-input");
  const sendBtn = document.getElementById("ai-send");
  if (inputEl) inputEl.value = "";
  if (sendBtn) sendBtn.disabled = true;

  appendMessage("user", trimmed);
  const assistantBubble = appendMessage("assistant", currentLang === "zh" ? "思考中..." : "Thinking...");

  if (!backendStatus.online) {
    await new Promise((r) => setTimeout(r, 260));
    assistantBubble.textContent = buildOfflineReply(trimmed);
    const messagesEl = document.getElementById("ai-messages");
    if (messagesEl) messagesEl.scrollTop = messagesEl.scrollHeight;
    isSending = false;
    if (sendBtn) sendBtn.disabled = false;
    return;
  }

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: trimmed,
        lang: currentLang,
        previous_interaction_id: previousInteractionId
      })
    });

    if (!response.ok || !response.body) {
      const errText = await response.text();
      throw new Error(errText || `HTTP ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let buffer = "";
    let fullText = "";

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() || "";

      for (const line of lines) {
        if (!line.startsWith("data:")) continue;
        const payloadStr = line.slice(5).trim();
        if (!payloadStr) continue;

        let evt;
        try {
          evt = JSON.parse(payloadStr);
        } catch (_) {
          continue;
        }

        if (evt.type === "meta" && evt.interaction_id) {
          previousInteractionId = evt.interaction_id;
        } else if (evt.type === "delta" && evt.text) {
          fullText += evt.text;
          assistantBubble.textContent = fullText;
          const messagesEl = document.getElementById("ai-messages");
          if (messagesEl) messagesEl.scrollTop = messagesEl.scrollHeight;
        } else if (evt.type === "error") {
          throw new Error(evt.message || "Gemini API error");
        }
      }
    }

    if (!fullText) {
      assistantBubble.textContent =
        currentLang === "zh" ? "未收到回复，请稍后重试。" : "No response received. Please try again.";
    }
  } catch (err) {
    assistantBubble.textContent =
      (currentLang === "zh" ? "请求 Gemini API 时出现错误：" : "Error calling Gemini API: ") +
      (err.message || String(err));
  } finally {
    isSending = false;
    if (sendBtn) sendBtn.disabled = false;
    if (inputEl) inputEl.focus();
  }
}

function setupScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link[data-section]");
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("data-section") === id);
          });
        }
      });
    },
    { rootMargin: "-30% 0px -58% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}

function setupRevealAnimations() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  items.forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  // Restore theme
  try {
    const savedTheme = localStorage.getItem("cs-theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      applyTheme(savedTheme);
    }
  } catch (_) {}

  // Theme toggle
  const themeToggle = document.getElementById("theme-toggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      applyTheme(current === "light" ? "dark" : "light");
    });
  }

  // Language toggle
  const langToggle = document.getElementById("lang-toggle");
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      applyLanguage(currentLang === "zh" ? "en" : "zh");
    });
  }

  // Publication filter tabs
  const filterBtns = document.querySelectorAll(".filter-btn");
  const pubCards = document.querySelectorAll(".pub-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      pubCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        card.classList.toggle("hidden", filter !== "all" && cat !== filter);
      });
    });
  });

  // Copy email buttons
  ["copy-email-hero", "copy-email-footer"].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener("click", () => {
        copyText("shenzhangchenran@gmail.com", "toast.email");
      });
    }
  });

  // Copy citation buttons
  document.querySelectorAll(".copy-cite-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const citation = btn.getAttribute("data-citation");
      if (citation) copyText(citation, "toast.citation");
    });
  });

  // AI drawer triggers
  ["open-ai-header", "open-ai-hero", "ai-fab"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => openAiDrawer());
  });

  document.querySelectorAll(".ask-card-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const prompt =
        currentLang === "zh"
          ? btn.getAttribute("data-ai-prompt-zh")
          : btn.getAttribute("data-ai-prompt-en");
      openAiDrawer(prompt);
    });
  });

  document.querySelectorAll(".starter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      sendAiMessage(chip.textContent || "");
    });
  });

  const aiClose = document.getElementById("ai-close");
  const aiBackdrop = document.getElementById("ai-backdrop");
  const aiReset = document.getElementById("ai-reset");
  const aiForm = document.getElementById("ai-form");
  const aiInput = document.getElementById("ai-input");

  if (aiClose) aiClose.addEventListener("click", closeAiDrawer);
  if (aiBackdrop) aiBackdrop.addEventListener("click", closeAiDrawer);
  if (aiReset) aiReset.addEventListener("click", () => resetConversation(true));

  if (aiForm && aiInput) {
    aiForm.addEventListener("submit", (e) => {
      e.preventDefault();
      sendAiMessage(aiInput.value);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAiDrawer();
  });

  applyLanguage("zh");
  resetConversation(false);
  checkBackendHealth();
  setupScrollSpy();
  setupRevealAnimations();
});
