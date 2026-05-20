const state = {
  data: null,
  analysis: null,
  selectedWorkflow: null,
  tools: [],
  facets: null,
  adminLoaded: false
};

const labels = {
  region: {
    cn: "中国大陆优先",
    global: "国际工具"
  },
  cost: {
    free: "免费",
    low: "低",
    medium: "中",
    high: "高"
  },
  risk: {
    low: "低",
    medium: "中",
    high: "高"
  }
};

const sensitiveKeywords = [
  "合同",
  "协议",
  "客户",
  "手机号",
  "身份证",
  "隐私",
  "订单",
  "价格表",
  "成本",
  "源代码",
  "密钥",
  "token",
  "api key",
  "数据库",
  "商业机密",
  "内部",
  "财务",
  "法务"
];

const taskSignalDictionaries = {
  task_types: [
    { id: "写作", label: "写作", keywords: ["写", "文案", "标题", "文章", "脚本", "话术", "总结", "报告", "公众号", "小红书"] },
    { id: "设计", label: "设计", keywords: ["图片", "主图", "封面", "视觉", "海报", "素材", "设计", "配色", "logo", "品牌视觉"] },
    { id: "视频", label: "视频", keywords: ["视频", "短视频", "分镜", "口播", "剪辑", "抖音", "视频号", "B站", "直播"] },
    { id: "编程", label: "编程", keywords: ["代码", "报错", "bug", "构建", "接口", "api", "日志", "debug", "Next.js", "React", "数据库", "测试"] },
    { id: "法律", label: "法律", keywords: ["合同", "协议", "条款", "法务", "律师", "违约", "合作协议", "审阅"] },
    { id: "运营", label: "运营", keywords: ["推广", "引流", "获客", "账号", "上新", "投放", "复盘", "客服", "转化", "增长"] },
    { id: "办公", label: "办公", keywords: ["PPT", "表格", "汇报", "简历", "会议", "文档", "计划", "周报", "方案"] },
    { id: "产品", label: "产品", keywords: ["PRD", "产品需求", "原型", "功能", "用户流程", "MVP", "验收标准", "需求文档"] },
    { id: "数据", label: "数据", keywords: ["数据", "指标", "分析", "看板", "复盘", "转化率", "点击率", "留存"] }
  ],
  industries: [
    { id: "电商", label: "电商", keywords: ["淘宝", "天猫", "京东", "拼多多", "电商", "商品", "详情页", "主图", "SKU", "带货", "店铺"] },
    { id: "本地生活", label: "本地生活", keywords: ["门店", "本地", "同城", "附近", "探店", "咖啡店", "瑜伽馆", "餐厅", "美甲", "美容", "健身房"] },
    { id: "品牌", label: "品牌", keywords: ["品牌", "定位", "主理人", "品牌名", "市场验证", "内容矩阵", "创业", "新品牌"] },
    { id: "软件产品", label: "软件产品", keywords: ["产品", "工具", "SaaS", "系统", "应用", "网页", "小程序", "后台", "平台"] },
    { id: "法律商务", label: "法律商务", keywords: ["合同", "协议", "合作", "付款", "违约", "保密", "法务", "商务"] },
    { id: "内容媒体", label: "内容媒体", keywords: ["小红书", "抖音", "视频号", "B站", "公众号", "账号", "内容", "选题"] }
  ],
  output_forms: [
    { id: "文字", label: "文字", keywords: ["文案", "标题", "文章", "报告", "总结", "脚本", "话术", "PRD", "需求文档", "详情页"] },
    { id: "图片", label: "图片", keywords: ["图片", "主图", "封面", "海报", "视觉", "素材", "配图", "详情页"] },
    { id: "视频", label: "视频", keywords: ["视频", "短视频", "分镜", "口播", "剪辑", "直播"] },
    { id: "代码", label: "代码", keywords: ["代码", "bug", "报错", "构建", "接口", "测试", "组件"] },
    { id: "PPT", label: "PPT", keywords: ["PPT", "幻灯片", "汇报"] },
    { id: "表格", label: "表格", keywords: ["表格", "数据表", "看板", "清单", "排期"] }
  ],
  platforms: [
    { id: "小红书", label: "小红书", keywords: ["小红书", "笔记", "薯店"] },
    { id: "抖音", label: "抖音", keywords: ["抖音", "直播", "短视频"] },
    { id: "视频号", label: "视频号", keywords: ["视频号"] },
    { id: "B站", label: "B站", keywords: ["B站", "bilibili"] },
    { id: "淘宝", label: "淘宝", keywords: ["淘宝", "天猫", "详情页", "主图"] },
    { id: "京东", label: "京东", keywords: ["京东"] },
    { id: "拼多多", label: "拼多多", keywords: ["拼多多"] }
  ],
  workflow_stages: [
    { id: "从0到1", label: "从 0 到 1", keywords: ["从0到1", "启动", "新开", "新品牌", "做一个", "搭建", "开始", "上新"] },
    { id: "生成产出", label: "生成产出", keywords: ["写", "生成", "制作", "输出", "设计", "整理"] },
    { id: "审阅分析", label: "审阅分析", keywords: ["分析", "看看", "审阅", "审核", "有没有风险", "总结", "评估"] },
    { id: "排查修复", label: "排查修复", keywords: ["排查", "报错", "失败", "修复", "debug", "定位"] },
    { id: "优化复盘", label: "优化复盘", keywords: ["优化", "复盘", "提升", "转化", "增长", "改进"] }
  ],
  budget_preferences: [
    { id: "免费优先", label: "免费优先", keywords: ["免费", "低成本", "省钱", "不要花钱"] },
    { id: "高质量", label: "高质量", keywords: ["高质量", "正式", "专业", "精修", "重要"] },
    { id: "企业合规", label: "企业合规", keywords: ["企业", "合规", "公司", "内部", "私有化", "网关"] }
  ]
};

const workflowSignalWeights = {
  "local-xiaohongshu-growth": {
    task_types: { 运营: 20, 写作: 14, 设计: 8, 视频: 10 },
    industries: { 本地生活: 26, 内容媒体: 18 },
    output_forms: { 文字: 10, 图片: 8, 视频: 8 },
    platforms: { 小红书: 28 },
    workflow_stages: { 从0到1: 8, 生成产出: 8, 优化复盘: 8 },
    budget_preferences: { 免费优先: 4 }
  },
  "ecommerce-product-launch": {
    task_types: { 运营: 22, 写作: 12, 设计: 12, 视频: 10, 数据: 8 },
    industries: { 电商: 32, 品牌: 8 },
    output_forms: { 文字: 10, 图片: 10, 视频: 10, 表格: 6 },
    platforms: { 淘宝: 26, 京东: 22, 拼多多: 22, 抖音: 8 },
    workflow_stages: { 从0到1: 10, 生成产出: 10, 优化复盘: 6 },
    budget_preferences: { 免费优先: 3, 高质量: 5 }
  },
  "contract-risk-review": {
    task_types: { 法律: 36, 办公: 8 },
    industries: { 法律商务: 30 },
    output_forms: { 文字: 10, 表格: 8 },
    platforms: {},
    workflow_stages: { 审阅分析: 22 },
    budget_preferences: { 企业合规: 12, 高质量: 8 }
  },
  "code-debugging": {
    task_types: { 编程: 38 },
    industries: { 软件产品: 10 },
    output_forms: { 代码: 28, 文字: 5 },
    platforms: {},
    workflow_stages: { 排查修复: 28, 优化复盘: 4 },
    budget_preferences: { 企业合规: 5, 高质量: 4 }
  },
  "prd-writing": {
    task_types: { 产品: 34, 办公: 12, 写作: 10, 编程: 4 },
    industries: { 软件产品: 20, 品牌: 4 },
    output_forms: { 文字: 14, 表格: 8, PPT: 4 },
    platforms: {},
    workflow_stages: { 从0到1: 10, 生成产出: 12, 审阅分析: 4 },
    budget_preferences: { 高质量: 6, 企业合规: 5 }
  },
  "brand-launch": {
    task_types: { 运营: 18, 写作: 12, 设计: 10 },
    industries: { 品牌: 30, 电商: 8, 内容媒体: 8 },
    output_forms: { 文字: 10, 图片: 8 },
    platforms: { 小红书: 6, 抖音: 5 },
    workflow_stages: { 从0到1: 18, 生成产出: 6, 优化复盘: 6 },
    budget_preferences: { 高质量: 5 }
  },
  "short-video-account": {
    task_types: { 视频: 30, 运营: 18, 写作: 10 },
    industries: { 内容媒体: 20, 电商: 5, 品牌: 5 },
    output_forms: { 视频: 24, 文字: 8, 图片: 4 },
    platforms: { 抖音: 22, 视频号: 20, B站: 18, 小红书: 8 },
    workflow_stages: { 从0到1: 12, 生成产出: 12, 优化复盘: 8 },
    budget_preferences: { 免费优先: 3 }
  }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

async function loadStaticData() {
  if (state.data) return state.data;
  const [tools, workflows, stages, rules] = await Promise.all([
    fetchJson("../data/tools.json"),
    fetchJson("../data/workflows.json"),
    fetchJson("../data/stages.json"),
    fetchJson("../data/routing-rules.json")
  ]);

  state.data = {
    tools,
    workflows,
    stages,
    rules,
    feedback: readLocalFeedback(),
    toolById: new Map(tools.map((tool) => [tool.id, tool])),
    workflowById: new Map(workflows.map((workflow) => [workflow.id, workflow]))
  };
  return state.data;
}

async function fetchJson(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`无法读取静态数据：${path}`);
  return response.json();
}

function readLocalFeedback() {
  try {
    return JSON.parse(localStorage.getItem("ai_task_triage_feedback") || "[]");
  } catch {
    return [];
  }
}

function saveLocalFeedback(feedback) {
  const records = [feedback, ...readLocalFeedback()].slice(0, 100);
  localStorage.setItem("ai_task_triage_feedback", JSON.stringify(records));
  if (state.data) state.data.feedback = records;
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function riskClass(level) {
  if (level === "高" || level === "high") return "risk-high";
  if (level === "中" || level === "medium") return "risk-medium";
  return "risk-low";
}

function setRiskPill(element, level) {
  element.className = `risk-pill ${riskClass(level)}`;
  element.textContent = `风险 ${level}`;
}

function toolFit(tool) {
  const tags = tool.tags.slice(0, 3).join("、");
  return `适合${tags || tool.category}任务，${tool.enterprise_ready ? "可进入企业合规方案。" : "适合个人或小团队按风险控制使用。"}`;
}

function renderToolCard(tool) {
  const template = $("#tool-card-template");
  const node = template.content.firstElementChild.cloneNode(true);
  $("h3", node).textContent = tool.name;
  $(".tool-category", node).textContent = tool.category;
  $(".region-badge", node).textContent = labels.region[tool.region] || tool.region;
  $(".tool-fit", node).textContent = toolFit(tool);
  $(".tag-row", node).innerHTML = tool.tags.slice(0, 5).map((tag) => `<span>${escapeHtml(tag)}</span>`).join("");
  $(".cost", node).textContent = labels.cost[tool.cost_level] || tool.cost_level;
  $(".risk", node).textContent = labels.risk[tool.risk_level] || tool.risk_level;
  $(".api", node).textContent = tool.supports_api ? "是" : "否";
  $(".enterprise", node).textContent = tool.enterprise_ready ? "是" : "谨慎";
  $(".open-link", node).href = tool.url;
  return node;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function keywordScore(task, keywords) {
  const normalizedTask = task.toLowerCase();
  return keywords.reduce((score, keyword) => {
    const normalizedKeyword = keyword.toLowerCase();
    if (normalizedTask.includes(normalizedKeyword)) {
      return score + Math.max(12, Math.min(28, normalizedKeyword.length * 4));
    }
    return score;
  }, 0);
}

function findSignals(task, dictionary) {
  const normalizedTask = task.toLowerCase();
  return dictionary
    .map((entry) => {
      const hits = entry.keywords.filter((keyword) => normalizedTask.includes(keyword.toLowerCase()));
      if (hits.length === 0) return null;
      return {
        id: entry.id,
        label: entry.label,
        confidence: Math.min(100, 46 + hits.length * 18 + Math.min(20, hits.join("").length)),
        hits
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.confidence - a.confidence);
}

function detectRisk(task, baseRisk) {
  const hits = sensitiveKeywords.filter((keyword) => task.toLowerCase().includes(keyword.toLowerCase()));
  if (baseRisk === "高" || hits.length >= 3) return { level: "高", hits };
  if (baseRisk === "中" || hits.length > 0) return { level: "中", hits };
  return { level: "低", hits };
}

function parseTaskProfile(task) {
  const profile = Object.fromEntries(
    Object.entries(taskSignalDictionaries).map(([dimension, dictionary]) => [dimension, findSignals(task, dictionary)])
  );
  const legalOrBusinessSensitive = profile.task_types.some((signal) => signal.id === "法律")
    || profile.industries.some((signal) => signal.id === "法律商务");
  const risk = detectRisk(task, legalOrBusinessSensitive ? "高" : "低");
  const hasMultipleOutputForms = profile.output_forms.length > 1;
  const hasMultipleStrongScenes = profile.industries.length > 1 || profile.platforms.length > 1;

  return {
    ...profile,
    risk,
    complexity: hasMultipleOutputForms || hasMultipleStrongScenes || task.length > 36 ? "复杂" : task.length > 14 ? "中等" : "简单",
    summary: buildProfileSummary(profile, risk)
  };
}

function buildProfileSummary(profile, risk) {
  const pick = (dimension, emptyLabel) => {
    const values = profile[dimension].slice(0, 3).map((item) => item.label);
    return values.length > 0 ? values.join(" / ") : emptyLabel;
  };

  return {
    task_types: pick("task_types", "未明确"),
    industries: pick("industries", "未明确"),
    output_forms: pick("output_forms", "未明确"),
    platforms: pick("platforms", "未明确"),
    workflow_stages: pick("workflow_stages", "未明确"),
    budget_preferences: pick("budget_preferences", "未明确"),
    risk_level: risk.level,
    risk_hits: risk.hits
  };
}

function profileDimensionScore(profile, workflowId) {
  const weights = workflowSignalWeights[workflowId] || {};
  const breakdown = [];
  let total = 0;

  for (const [dimension, signalWeights] of Object.entries(weights)) {
    const signals = profile[dimension] || [];
    for (const signal of signals) {
      const weight = signalWeights[signal.id] || 0;
      if (weight > 0) {
        const contribution = Math.round(weight * (0.78 + signal.confidence / 450));
        total += contribution;
        breakdown.push({
          dimension,
          label: signal.label,
          weight,
          contribution,
          hits: signal.hits
        });
      }
    }
  }

  return { total, breakdown };
}

function scoreRule(rule, task, profile) {
  const keyword = keywordScore(task, rule.keywords);
  const profileScore = profileDimensionScore(profile, rule.workflow_id);
  const ruleTypeBoost = rule.task_types.reduce((sum, type) => {
    const matched = profile.task_types.find((signal) => signal.id === type);
    return sum + (matched ? Math.round(5 + matched.confidence / 12) : 0);
  }, 0);
  const ruleOutputBoost = rule.output_forms.reduce((sum, output) => {
    const matched = profile.output_forms.find((signal) => signal.id === output);
    return sum + (matched ? Math.round(4 + matched.confidence / 15) : 0);
  }, 0);
  const riskBoost = rule.risk_level === "高" && profile.risk.level === "高" ? 12 : 0;
  const score = keyword + profileScore.total + ruleTypeBoost + ruleOutputBoost + riskBoost;

  return {
    rule,
    score,
    score_breakdown: {
      keyword,
      profile: profileScore.total,
      rule_type: ruleTypeBoost,
      output: ruleOutputBoost,
      risk: riskBoost,
      signals: profileScore.breakdown.slice(0, 8)
    }
  };
}

function confidenceFromScore(score, index, topScore = score) {
  const relative = topScore > 0 ? score / topScore : 0;
  return Math.round(Math.min(97, Math.max(38, 38 + relative * 46 + Math.log10(score + 1) * 8 - index * 4)));
}

function workflowDetail(workflow, data) {
  const workflowStages = workflow.stage_ids
    .map((stageId) => data.stages.find((stage) => stage.id === stageId))
    .filter(Boolean)
    .sort((a, b) => a.order - b.order)
    .map((stage) => ({
      ...stage,
      recommended_tools: stage.recommended_tool_ids.map((id) => data.toolById.get(id)).filter(Boolean),
      alternative_tools: stage.alternative_tool_ids.map((id) => data.toolById.get(id)).filter(Boolean)
    }));

  return {
    ...workflow,
    stages: workflowStages
  };
}

function buildScenario(rule, workflow, task, score, index, topScore, scoreBreakdown) {
  const risk = detectRisk(task, rule.risk_level);
  const confidence = confidenceFromScore(score, index, topScore);
  const signalReasons = scoreBreakdown.signals
    .slice(0, 3)
    .map((item) => `${item.label}(${item.hits.slice(0, 2).join("、")})`);

  return {
    id: rule.id,
    scene_name: rule.scene_name,
    confidence,
    score,
    score_breakdown: scoreBreakdown,
    reason: signalReasons.length > 0
      ? `${rule.reason} 命中的关键画像：${signalReasons.join("、")}。`
      : `${rule.reason} 当前输入较泛，建议先确认是否匹配该流程。`,
    risk_level: risk.level,
    risk_hits: risk.hits,
    risk_note: risk.level === "低" ? "该任务以公开内容为主，可优先使用低成本工具。" : rule.risk_note,
    recommended_workflow_id: rule.workflow_id,
    recommended_workflow_name: workflow?.name || "未配置流程",
    task_types: rule.task_types,
    output_forms: rule.output_forms
  };
}

function buildClarifyingQuestion(scenarios, profile) {
  if (scenarios.length < 2) return null;

  const [first, second] = scenarios;
  const confidenceGap = first.confidence - second.confidence;
  const multiIntent = profile.output_forms.length >= 2 || profile.task_types.length >= 2 || profile.industries.length >= 2;
  const needsConfirmation = first.confidence < 72 || confidenceGap <= 10 || (multiIntent && (first.confidence < 86 || confidenceGap <= 16));

  if (!needsConfirmation) return null;

  return {
    prompt: "这个任务可能同时跨多个场景，你更想优先完成哪类工作？",
    reason: confidenceGap <= 10
      ? "前两个场景分数接近，建议人工确认后再进入流程。"
      : "输入中包含多个任务意图，建议先确认主流程。",
    options: scenarios.slice(0, 4).map((scenario) => ({
      label: scenario.scene_name,
      workflow_id: scenario.recommended_workflow_id,
      workflow_name: scenario.recommended_workflow_name
    }))
  };
}

async function analyzeTask(task) {
  const data = await loadStaticData();
  const cleanTask = task.trim();
  const profile = parseTaskProfile(cleanTask);
  const rawMatches = data.rules
    .map((rule) => scoreRule(rule, cleanTask, profile))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  const matches = rawMatches.length > 0
    ? rawMatches
    : data.rules
        .filter((rule) => ["brand", "prd", "research-office"].includes(rule.id))
        .map((rule, index) => ({
          rule,
          score: 14 - index * 2,
          score_breakdown: {
            keyword: 0,
            profile: 0,
            rule_type: 0,
            output: 0,
            risk: 0,
            signals: []
          }
        }));

  const topScore = matches[0]?.score || 1;
  const scenarios = matches.slice(0, 5).map(({ rule, score, score_breakdown }, index) => {
    const workflow = data.workflowById.get(rule.workflow_id);
    return buildScenario(rule, workflow, cleanTask, score, index, topScore, score_breakdown);
  });

  const selected = scenarios[0];
  const selectedWorkflow = data.workflowById.get(selected.recommended_workflow_id);

  return {
    analysis_id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    task_profile: profile.summary,
    clarifying_question: buildClarifyingQuestion(scenarios, profile),
    scenarios,
    suggested_workflow: workflowDetail(selectedWorkflow, data),
    recommendation_layers: buildRecommendationLayers(selectedWorkflow, data)
  };
}

function buildRecommendationLayers(workflow, data) {
  if (!workflow) return [];

  const usedToolIds = new Set();
  workflow.stage_ids.forEach((stageId) => {
    const stage = data.stages.find((item) => item.id === stageId);
    stage?.recommended_tool_ids.forEach((toolId) => usedToolIds.add(toolId));
  });

  const tools = [...usedToolIds].map((id) => data.toolById.get(id)).filter(Boolean);
  return [
    {
      id: "low-cost",
      name: "免费/低成本方案",
      description: "适合个人测试、公开资料和低风险内容。",
      tools: tools.filter((tool) => ["free", "low"].includes(tool.cost_level)).slice(0, 5)
    },
    {
      id: "quality",
      name: "高质量方案",
      description: "适合正式产出、复杂分析和重要内容。",
      tools: tools.filter((tool) => ["medium", "high"].includes(tool.cost_level) || tool.tags.includes("高质量")).slice(0, 5)
    },
    {
      id: "compliance",
      name: "合规/公司方案",
      description: "适合客户数据、内部文档、商业机密和企业项目。",
      tools: tools.filter((tool) => tool.enterprise_ready || tool.supports_api).slice(0, 5)
    }
  ].filter((layer) => layer.tools.length > 0);
}

function filterTools(tools, filters) {
  return tools.filter((tool) => {
    if (tool.status !== "active") return false;
    if (filters.category && tool.category !== filters.category) return false;
    if (filters.region && tool.region !== filters.region) return false;
    if (filters.cost && tool.cost_level !== filters.cost) return false;
    if (filters.risk && tool.risk_level !== filters.risk) return false;
    if (filters.api && String(tool.supports_api) !== filters.api) return false;
    if (filters.enterprise && String(tool.enterprise_ready) !== filters.enterprise) return false;
    if (filters.q) {
      const haystack = `${tool.name} ${tool.category} ${tool.tags.join(" ")}`.toLowerCase();
      if (!haystack.includes(filters.q.toLowerCase())) return false;
    }
    return true;
  });
}

function setActiveView(viewName) {
  $$(".nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === viewName);
  });
  $$(".view").forEach((view) => view.classList.remove("active"));
  $(`#view-${viewName}`).classList.add("active");

  if (viewName === "tools" && state.tools.length === 0) {
    loadTools();
  }

  if (viewName === "admin" && !state.adminLoaded) {
    loadAdmin();
  }
}

function renderAnalysis(analysis) {
  state.analysis = analysis;
  state.selectedWorkflow = analysis.suggested_workflow;

  $("#empty-state").classList.add("hidden");
  $("#analysis-state").classList.remove("hidden");
  $("#workflow-section").classList.remove("hidden");

  const selectedScenario = analysis.scenarios[0];
  $("#suggested-workflow-name").textContent = analysis.suggested_workflow.name;
  setRiskPill($("#global-risk"), selectedScenario.risk_level);
  $("#risk-note").textContent = selectedScenario.risk_note;

  renderProfile(analysis.task_profile);
  renderClarifyingQuestion(analysis.clarifying_question);
  renderScenarios(analysis.scenarios, selectedScenario.recommended_workflow_id);
  renderLayers(analysis.recommendation_layers);
  renderWorkflow(analysis.suggested_workflow);
}

function renderProfile(profile) {
  const grid = $("#profile-grid");
  if (!profile) {
    grid.innerHTML = "";
    return;
  }

  const items = [
    ["任务类型", profile.task_types],
    ["行业场景", profile.industries],
    ["输出目标", profile.output_forms],
    ["平台/渠道", profile.platforms],
    ["流程阶段", profile.workflow_stages],
    ["预算倾向", profile.budget_preferences],
    ["风险信号", profile.risk_hits?.length ? profile.risk_hits.join(" / ") : profile.risk_level]
  ];

  grid.innerHTML = items
    .map(([label, value]) => `
      <div class="profile-item">
        <span>${escapeHtml(label)}</span>
        <strong>${escapeHtml(value || "未明确")}</strong>
      </div>
    `)
    .join("");
}

function renderClarifyingQuestion(question) {
  const section = $("#clarify-section");
  if (!question) {
    section.classList.add("hidden");
    $("#clarify-options").innerHTML = "";
    return;
  }

  section.classList.remove("hidden");
  $("#clarify-title").textContent = question.prompt;
  $("#clarify-reason").textContent = question.reason;
  const options = $("#clarify-options");
  options.innerHTML = "";
  question.options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "clarify-button";
    button.textContent = option.label;
    button.addEventListener("click", () => {
      const scenario = state.analysis.scenarios.find((item) => item.recommended_workflow_id === option.workflow_id);
      if (scenario) selectScenario(scenario);
    });
    options.appendChild(button);
  });
}

function renderScenarios(scenarios, activeWorkflowId) {
  const list = $("#scenario-list");
  list.innerHTML = "";

  scenarios.forEach((scenario) => {
    const scoreText = scenario.score_breakdown
      ? `关键词 ${scenario.score_breakdown.keyword} / 画像 ${scenario.score_breakdown.profile} / 输出 ${scenario.score_breakdown.output}`
      : "";
    const card = document.createElement("button");
    card.type = "button";
    card.className = `scenario-card ${scenario.recommended_workflow_id === activeWorkflowId ? "active" : ""}`;
    card.innerHTML = `
      <div class="scenario-card-top">
        <div>
          <h4>${escapeHtml(scenario.scene_name)}</h4>
        </div>
        <div class="confidence" aria-label="置信度 ${scenario.confidence}">
          <span>${scenario.confidence}%</span>
          <div class="confidence-bar"><span style="width: ${scenario.confidence}%"></span></div>
        </div>
      </div>
      <p>${escapeHtml(scenario.reason)}</p>
      <p><strong>推荐流程：</strong>${escapeHtml(scenario.recommended_workflow_name)}</p>
      ${scoreText ? `<p class="score-breakdown">${escapeHtml(scoreText)}</p>` : ""}
    `;
    card.addEventListener("click", () => selectScenario(scenario));
    list.appendChild(card);
  });
}

async function selectScenario(scenario) {
  const data = await loadStaticData();
  const workflow = workflowDetail(data.workflowById.get(scenario.recommended_workflow_id), data);
  state.selectedWorkflow = workflow;
  $("#suggested-workflow-name").textContent = workflow.name;
  setRiskPill($("#global-risk"), scenario.risk_level);
  $("#risk-note").textContent = scenario.risk_note;
  renderScenarios(state.analysis.scenarios, scenario.recommended_workflow_id);
  renderWorkflow(workflow);
  $("#workflow-section").scrollIntoView({ behavior: "smooth", block: "start" });
  showToast(`已切换到「${workflow.name}」`);
}

function renderLayers(layers) {
  const list = $("#layer-list");
  list.innerHTML = "";
  layers.forEach((layer) => {
    const card = document.createElement("article");
    card.className = "layer-card";
    card.innerHTML = `
      <h4>${escapeHtml(layer.name)}</h4>
      <p>${escapeHtml(layer.description)}</p>
      <div class="mini-tool-row">
        ${layer.tools.map((tool) => `<span class="mini-tool">${escapeHtml(tool.name)}</span>`).join("")}
      </div>
    `;
    list.appendChild(card);
  });
}

function renderWorkflow(workflow) {
  $("#workflow-title").textContent = workflow.name;
  $("#workflow-description").textContent = workflow.description;
  $("#workflow-scene").textContent = workflow.scene;
  $("#workflow-target").textContent = workflow.target_user;

  const list = $("#stage-list");
  list.innerHTML = "";

  workflow.stages.forEach((stage) => {
    const article = document.createElement("article");
    article.className = "stage-card";
    const prompt = stage.prompt_template.replaceAll("{用户资料}", $("#task-input").value.trim() || "请在这里粘贴你的任务背景");
    article.innerHTML = `
      <div class="stage-index">${stage.order}</div>
      <div class="stage-content">
        <div class="stage-title-row">
          <h3>${escapeHtml(stage.name)}</h3>
          <span class="status-badge ${riskClass(stage.privacy_risk)}">隐私 ${labels.risk[stage.privacy_risk] || stage.privacy_risk}</span>
          <span class="status-badge ${costClass(stage.cost_level)}">成本 ${labels.cost[stage.cost_level] || stage.cost_level}</span>
        </div>
        <p class="stage-goal">${escapeHtml(stage.goal)}</p>
        <div class="stage-tools">
          ${stage.recommended_tools.map((tool) => toolChip(tool, "推荐")).join("")}
          ${stage.alternative_tools.map((tool) => toolChip(tool, "替代")).join("")}
        </div>
        <div class="prompt-box">
          <pre>${escapeHtml(prompt)}</pre>
        </div>
        <div class="stage-actions">
          <p class="stage-risk">${escapeHtml(stage.risk_note)}</p>
          <button class="copy-button" type="button" data-prompt="${escapeHtml(prompt)}">
            <span class="icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M8 8h10v12H8zM6 16H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" /></svg>
            </span>
            <span>复制 prompt</span>
          </button>
        </div>
      </div>
    `;
    list.appendChild(article);
  });

  $$(".copy-button", list).forEach((button) => {
    button.addEventListener("click", () => copyPrompt(button.dataset.prompt));
  });

  const feedbackRow = document.createElement("div");
  feedbackRow.className = "feedback-row";
  feedbackRow.innerHTML = `
    <button class="feedback-button" type="button" data-rating="useful">有用</button>
    <button class="feedback-button" type="button" data-rating="not_useful">不太有用</button>
  `;
  list.appendChild(feedbackRow);
  $$(".feedback-button", feedbackRow).forEach((button) => {
    button.addEventListener("click", () => sendFeedback(button.dataset.rating));
  });
}

function toolChip(tool, kind) {
  return `
    <a class="tool-chip" href="${escapeHtml(tool.url)}" target="_blank" rel="noreferrer" title="${escapeHtml(kind)}工具：${escapeHtml(tool.name)}">
      <span>${escapeHtml(tool.name)}</span>
      <span>↗</span>
    </a>
  `;
}

function costClass(level) {
  if (level === "free" || level === "low") return "risk-low";
  if (level === "medium") return "risk-medium";
  return "risk-high";
}

async function copyPrompt(prompt) {
  await navigator.clipboard.writeText(prompt);
  showToast("Prompt 已复制");
}

async function sendFeedback(rating) {
  if (!state.analysis) return;
  saveLocalFeedback({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    analysis_id: state.analysis.analysis_id,
    rating,
    created_at: new Date().toISOString()
  });
  showToast(rating === "useful" ? "已记录在本地：有用" : "已记录在本地：不太有用");
}

async function analyze(event) {
  event.preventDefault();
  const input = $("#task-input");
  const task = input.value.trim();
  if (task.length < 2) {
    showToast("先输入一段任务描述");
    input.focus();
    return;
  }

  const button = $(".primary-button");
  button.disabled = true;
  button.querySelector("span:last-child").textContent = "分析中";

  try {
    const analysis = await analyzeTask(task);
    renderAnalysis(analysis);
    $("#workflow-section").scrollIntoView({ behavior: "smooth", block: "start" });
  } catch (error) {
    showToast(error.message);
  } finally {
    button.disabled = false;
    button.querySelector("span:last-child").textContent = "分析任务";
  }
}

async function loadTools() {
  const data = await loadStaticData();
  const filters = {
    q: $("#tool-q")?.value.trim(),
    category: $("#tool-category")?.value,
    region: $("#tool-region")?.value,
    cost: $("#tool-cost")?.value,
    risk: $("#tool-risk")?.value,
    api: $("#tool-api")?.value,
    enterprise: $("#tool-enterprise")?.value
  };

  const tools = filterTools(data.tools, filters);
  const facets = {
    categories: [...new Set(data.tools.map((tool) => tool.category))],
    regions: ["cn", "global"],
    costs: ["free", "low", "medium", "high"],
    risks: ["low", "medium", "high"]
  };

  state.tools = tools;
  state.facets = facets;
  populateToolFacets(facets);
  renderTools(tools);
}

function populateToolFacets(facets) {
  const select = $("#tool-category");
  if (select.dataset.ready) return;
  select.innerHTML = `<option value="">全部</option>${facets.categories.map((category) => `<option value="${escapeHtml(category)}">${escapeHtml(category)}</option>`).join("")}`;
  select.dataset.ready = "true";
}

function renderTools(tools) {
  $("#tool-count").textContent = `${tools.length} 个工具`;
  const grid = $("#tool-grid");
  grid.innerHTML = "";
  tools.forEach((tool) => grid.appendChild(renderToolCard(tool)));
}

async function loadAdmin() {
  const data = await loadStaticData();
  state.adminLoaded = true;
  renderMetrics({
    tools: data.tools.length,
    workflows: data.workflows.length,
    stages: data.stages.length,
    routing_rules: data.rules.length,
    feedback: readLocalFeedback().length
  });
  renderAdminTables(data);
}

function renderMetrics(counts) {
  const labelsMap = {
    tools: "工具",
    workflows: "流程",
    stages: "阶段",
    routing_rules: "规则",
    feedback: "本地反馈"
  };

  $("#metric-grid").innerHTML = Object.entries(counts)
    .map(([key, value]) => `
      <div class="metric-card">
        <strong>${value}</strong>
        <span>${labelsMap[key] || key}</span>
      </div>
    `)
    .join("");
}

function renderAdminTables(data) {
  renderTable($("#admin-tools-table"), ["工具", "类型", "地区", "成本", "风险", "API", "合规"], data.tools.map((tool) => [
    tool.name,
    tool.category,
    labels.region[tool.region] || tool.region,
    labels.cost[tool.cost_level] || tool.cost_level,
    labels.risk[tool.risk_level] || tool.risk_level,
    tool.supports_api ? "是" : "否",
    tool.enterprise_ready ? "是" : "谨慎"
  ]));

  renderTable($("#admin-workflows-table"), ["流程", "场景", "目标用户", "阶段数"], data.workflows.map((workflow) => [
    workflow.name,
    workflow.scene,
    workflow.target_user,
    workflow.stage_ids.length
  ]));

  renderTable($("#admin-rules-table"), ["规则", "场景", "风险", "流程", "关键词"], data.rules.map((rule) => [
    rule.id,
    rule.scene_name,
    rule.risk_level,
    rule.workflow_id,
    rule.keywords.slice(0, 8).join("、")
  ]));
}

function renderTable(table, headers, rows) {
  table.innerHTML = `
    <thead>
      <tr>${headers.map((header) => `<th>${escapeHtml(header)}</th>`).join("")}</tr>
    </thead>
    <tbody>
      ${rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}
    </tbody>
  `;
}

function resetAnalysis() {
  $("#task-input").value = "";
  state.analysis = null;
  state.selectedWorkflow = null;
  $("#empty-state").classList.remove("hidden");
  $("#analysis-state").classList.add("hidden");
  $("#workflow-section").classList.add("hidden");
  $("#task-input").focus();
}

function bindEvents() {
  $$(".nav-item").forEach((button) => {
    button.addEventListener("click", () => setActiveView(button.dataset.view));
  });

  $("#task-form").addEventListener("submit", analyze);
  $("#reset-button").addEventListener("click", resetAnalysis);

  $$(".examples button").forEach((button) => {
    button.addEventListener("click", () => {
      $("#task-input").value = button.textContent;
      $("#task-input").focus();
    });
  });

  ["#tool-q", "#tool-category", "#tool-region", "#tool-cost", "#tool-risk", "#tool-api", "#tool-enterprise"].forEach((selector) => {
    $(selector).addEventListener("input", loadTools);
  });

  $("#clear-tool-filters").addEventListener("click", () => {
    ["#tool-q", "#tool-category", "#tool-region", "#tool-cost", "#tool-risk", "#tool-api", "#tool-enterprise"].forEach((selector) => {
      $(selector).value = "";
    });
    loadTools();
  });
}

bindEvents();
loadStaticData().catch((error) => showToast(error.message));
