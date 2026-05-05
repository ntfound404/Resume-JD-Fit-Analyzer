import type { AnalysisResult, MatchedSkill, SkillKeyword } from '../types/analysis';

const skillKeywords: SkillKeyword[] = [
  { label: 'React', aliases: ['react', 'react.js', 'reactjs', 'hooks'], category: 'frontend', weight: 10 },
  { label: 'TypeScript', aliases: ['typescript', 'ts'], category: 'frontend', weight: 9 },
  { label: 'Vite', aliases: ['vite'], category: 'engineering', weight: 6 },
  { label: 'Tailwind CSS', aliases: ['tailwind', 'tailwind css'], category: 'frontend', weight: 6 },
  { label: '响应式布局', aliases: ['响应式', 'responsive', '移动端适配'], category: 'frontend', weight: 5 },
  { label: '组件设计', aliases: ['组件化', '组件设计', '可复用组件', 'component'], category: 'engineering', weight: 8 },
  { label: '状态管理', aliases: ['状态管理', 'redux', 'zustand', 'mobx', 'context'], category: 'frontend', weight: 5 },
  { label: '性能优化', aliases: ['性能优化', '首屏', '缓存', '懒加载', '渲染优化'], category: 'engineering', weight: 7 },
  { label: 'REST API', aliases: ['rest api', 'restful', '接口联调', 'api'], category: 'backend', weight: 6 },
  { label: 'Node.js', aliases: ['node.js', 'nodejs', 'node', 'express', 'koa'], category: 'backend', weight: 5 },
  { label: '数据可视化', aliases: ['数据可视化', '图表', 'echarts', 'dashboard', '看板'], category: 'product', weight: 5 },
  { label: '用户体验', aliases: ['用户体验', 'ux', '交互体验', '易用性'], category: 'product', weight: 5 },
  { label: 'AI 产品', aliases: ['ai 产品', 'ai求职', '人工智能产品', '智能推荐'], category: 'ai', weight: 8 },
  { label: 'Prompt Engineering', aliases: ['prompt', 'prompt engineering', '提示词'], category: 'ai', weight: 7 },
  { label: 'OpenAI API', aliases: ['openai', 'openai api', 'gpt'], category: 'ai', weight: 7 },
  { label: 'DeepSeek', aliases: ['deepseek', '深度求索'], category: 'ai', weight: 5 },
  { label: 'LLM', aliases: ['llm', '大语言模型', '大模型'], category: 'ai', weight: 7 },
  { label: 'NLP', aliases: ['nlp', '自然语言处理'], category: 'ai', weight: 5 },
];

const categoryText: Record<MatchedSkill['category'], string> = {
  frontend: '前端能力',
  engineering: '工程能力',
  ai: 'AI 产品能力',
  backend: '接口与后端协作',
  product: '产品体验能力',
};

const normalize = (text: string) => text.toLowerCase().replace(/\s+/g, ' ');

const includesAlias = (source: string, aliases: string[]) =>
  aliases.some((alias) => source.includes(alias.toLowerCase()));

const extractSkills = (text: string): MatchedSkill[] => {
  const source = normalize(text);

  return skillKeywords
    .filter((skill) => includesAlias(source, skill.aliases))
    .map(({ label, category, weight }) => ({ label, category, weight }));
};

const uniqueByLabel = (skills: MatchedSkill[]) =>
  Array.from(new Map(skills.map((skill) => [skill.label, skill])).values());

const buildLevel = (score: number) => {
  if (score >= 85) return '高度匹配';
  if (score >= 70) return '较强匹配';
  if (score >= 50) return '部分匹配';
  return '需要明显补强';
};

const buildSummary = (score: number, matched: MatchedSkill[], missing: MatchedSkill[]) => {
  if (score >= 85) {
    return `简历与 JD 的核心要求高度一致，已覆盖 ${matched.length} 个关键能力点，可重点强化量化成果与 AI 场景表达。`;
  }

  if (score >= 70) {
    return `简历已覆盖主要技术栈，但仍有 ${missing.length} 个 JD 加分项表达不足，建议补充相关项目语境。`;
  }

  if (score >= 50) {
    return `简历具备部分基础匹配度，不过 JD 中的关键差异点还不够突出，需要围绕缺失技能补充证据。`;
  }

  return `当前简历与 JD 的关键词重合度偏低，建议先补齐目标岗位最看重的技术栈与项目描述。`;
};

const buildResumeSuggestions = (missing: MatchedSkill[], matched: MatchedSkill[]) => {
  const suggestions = [
    '在简历开头增加 2-3 行求职摘要，直接对齐 JD 中的岗位方向、技术栈和业务场景。',
  ];

  if (matched.length > 0) {
    suggestions.push(
      `将已具备的 ${matched.slice(0, 3).map((skill) => skill.label).join('、')} 放到技能区靠前位置，并补充使用年限或项目结果。`,
    );
  }

  missing.slice(0, 5).forEach((skill) => {
    suggestions.push(
      `补充 ${skill.label} 相关经历：说明你在${categoryText[skill.category]}中的具体任务、工具选择和可验证产出。`,
    );
  });

  if (missing.some((skill) => skill.category === 'ai')) {
    suggestions.push('增加 AI 产品协作经历，例如 Prompt 设计、模型接口接入、文本分析规则或智能推荐流程。');
  }

  return suggestions;
};

const buildProjectRewriteSuggestions = (missing: MatchedSkill[], matched: MatchedSkill[]) => {
  const anchor = matched[0]?.label ?? '前端技术栈';
  const missingText = missing.slice(0, 3).map((skill) => skill.label).join('、') || '岗位核心要求';

  return [
    `将项目描述从“负责页面开发”改为“基于 ${anchor} 搭建核心模块，围绕 ${missingText} 优化业务流程，并沉淀可复用组件”。`,
    '每段项目经历补充“问题 - 行动 - 结果”：例如处理了什么复杂场景、如何拆解方案、最终提升了什么指标。',
    '如果没有真实 AI 项目，可以诚实描述个人 MVP、课程项目或 Demo，并强调文本分析、规则引擎、模型接入预案等可迁移能力。',
  ];
};

const buildInterviewQuestions = (matched: MatchedSkill[], missing: MatchedSkill[]) => {
  const questions = [
    '请介绍一个你主导的前端模块，从需求拆解到上线验证的完整过程。',
    '如果要把这个 JD 匹配功能接入真实大模型，你会如何设计前后端边界和异常兜底？',
  ];

  matched.slice(0, 3).forEach((skill) => {
    questions.push(`你在项目中如何使用 ${skill.label}？遇到过哪些工程问题？`);
  });

  missing.slice(0, 3).forEach((skill) => {
    questions.push(`JD 提到 ${skill.label}，如果你经验有限，会如何快速补齐并落地到项目？`);
  });

  return questions;
};

export const analyzeResumeFit = (resumeText: string, jdText: string): AnalysisResult => {
  const resumeSkills = uniqueByLabel(extractSkills(resumeText));
  const jdSkills = uniqueByLabel(extractSkills(jdText));

  if (!resumeText.trim() || !jdText.trim() || jdSkills.length === 0) {
    return {
      score: 0,
      level: '等待分析',
      summary: '请输入简历内容和岗位 JD，系统会根据 JD 中的技能关键词动态计算匹配度。',
      matchedSkills: [],
      missingSkills: [],
      resumeSuggestions: ['填写完整的简历和 JD 后，可以获得更准确的优化建议。'],
      projectRewriteSuggestions: ['项目经历建议会结合 JD 技能要求动态生成。'],
      interviewQuestions: ['面试准备问题会在分析后生成。'],
      jdSkills: [],
    };
  }

  const resumeLabels = new Set(resumeSkills.map((skill) => skill.label));
  const matchedSkills = jdSkills.filter((skill) => resumeLabels.has(skill.label));
  const missingSkills = jdSkills.filter((skill) => !resumeLabels.has(skill.label));
  const totalWeight = jdSkills.reduce((sum, skill) => sum + skill.weight, 0);
  const matchedWeight = matchedSkills.reduce((sum, skill) => sum + skill.weight, 0);
  const score = Math.round((matchedWeight / totalWeight) * 100);

  return {
    score,
    level: buildLevel(score),
    summary: buildSummary(score, matchedSkills, missingSkills),
    matchedSkills,
    missingSkills,
    resumeSuggestions: buildResumeSuggestions(missingSkills, matchedSkills),
    projectRewriteSuggestions: buildProjectRewriteSuggestions(missingSkills, matchedSkills),
    interviewQuestions: buildInterviewQuestions(matchedSkills, missingSkills),
    jdSkills,
  };
};
