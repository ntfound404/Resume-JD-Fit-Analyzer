import { Brain, CheckCircle2, FilePenLine, HelpCircle, Sparkles, Target, XCircle } from 'lucide-react';
import type { ReactNode } from 'react';
import { useCallback } from 'react';
import type { AnalysisResult } from '../types/analysis';
import { CopySectionButton } from './CopySectionButton';
import { ScoreGauge } from './ScoreGauge';
import { SkillPill } from './SkillPill';

interface ResultPanelProps {
  result: AnalysisResult;
  hasAnalyzed: boolean;
}

function formatListForCopy(title: string, items: string[]) {
  const lines = items.map((item, i) => `${i + 1}. ${item}`);
  return [title, '', ...lines].join('\n');
}

function AdviceBlock({
  title,
  icon,
  items,
  copyButtonLabel,
}: {
  title: string;
  icon: ReactNode;
  items: string[];
  copyButtonLabel: string;
}) {
  const getText = useCallback(() => formatListForCopy(title, items), [title, items]);

  return (
    <div className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="text-teal-700">{icon}</span>
          <h3 className="text-base font-bold text-ink">{title}</h3>
        </div>
        <CopySectionButton label={copyButtonLabel} getText={getText} />
      </div>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-slate-600">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ResultPanel({ result, hasAnalyzed }: ResultPanelProps) {
  return (
    <section className="min-h-0 overflow-hidden rounded-xl border border-slate-200/80 bg-gradient-to-b from-slate-50 to-white shadow-panel ring-1 ring-slate-900/5">
      <div className="border-b border-slate-200/90 bg-gradient-to-r from-slate-900 via-slate-800 to-teal-900 px-5 py-4 text-white">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-teal-100">
            <Sparkles size={12} />
            AI 分析
          </span>
          <span className="text-[11px] font-semibold text-white/70">规则引擎 MVP · 可解释匹配</span>
        </div>
        <h2 className="mt-2 text-xl font-bold tracking-tight">匹配分析结果</h2>
        <p className="mt-1 max-w-2xl text-sm text-white/80">
          匹配分、技能命中与建议均由当前输入动态生成；可复制各区块内容到笔记或简历编辑器。
        </p>
      </div>

      <div className="space-y-5 p-5">
        <div className="border-l-4 border-teal-500 pl-1">
          <p className="mb-2 pl-3 text-xs font-bold uppercase tracking-wider text-slate-500">匹配分</p>
          <ScoreGauge score={result.score} level={result.level} />
        </div>

        <div className="border-l-4 border-slate-400 pl-1">
          <p className="mb-2 pl-3 text-xs font-bold uppercase tracking-wider text-slate-500">分析摘要</p>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <Target className="mt-0.5 shrink-0 text-teal-700" size={20} />
              <div className="min-w-0">
                <h3 className="font-bold text-ink">摘要与 JD 能力识别</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{result.summary}</p>
                {hasAnalyzed && result.jdSkills.length > 0 && (
                  <p className="mt-3 text-xs font-semibold text-slate-500">
                    已从 JD 中识别 {result.jdSkills.length} 个关键能力点（用于缺口计算）
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="border-l-4 border-emerald-500 pl-1">
            <p className="mb-2 pl-3 text-xs font-bold uppercase tracking-wider text-slate-500">已匹配技能</p>
            <div className="rounded-xl border border-emerald-100 bg-emerald-50/40 p-5 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <CheckCircle2 className="text-emerald-600" size={19} />
                <h3 className="font-bold text-ink">简历已覆盖</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {result.matchedSkills.length > 0 ? (
                  result.matchedSkills.map((skill) => <SkillPill key={skill.label} skill={skill} />)
                ) : (
                  <p className="text-sm text-slate-500">暂无命中技能</p>
                )}
              </div>
            </div>
          </div>

          <div className="border-l-4 border-rose-500 pl-1">
            <p className="mb-2 pl-3 text-xs font-bold uppercase tracking-wider text-slate-500">缺失技能</p>
            <div className="rounded-xl border border-rose-100 bg-rose-50/35 p-5 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <XCircle className="text-rose-600" size={19} />
                <h3 className="font-bold text-ink">待补强能力</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {result.missingSkills.length > 0 ? (
                  result.missingSkills.map((skill) => <SkillPill key={skill.label} skill={skill} />)
                ) : (
                  <p className="text-sm text-slate-500">核心技能覆盖良好</p>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="border-l-4 border-violet-500 pl-1">
          <p className="mb-2 pl-3 text-xs font-bold uppercase tracking-wider text-slate-500">优化建议</p>
          <AdviceBlock
            title="简历优化建议"
            icon={<Brain size={19} />}
            items={result.resumeSuggestions}
            copyButtonLabel="复制优化建议"
          />
        </div>

        <div className="border-l-4 border-amber-500 pl-1">
          <p className="mb-2 pl-3 text-xs font-bold uppercase tracking-wider text-slate-500">项目改写</p>
          <AdviceBlock
            title="项目经历改写建议"
            icon={<FilePenLine size={19} />}
            items={result.projectRewriteSuggestions}
            copyButtonLabel="复制项目改写建议"
          />
        </div>

        <div className="border-l-4 border-sky-500 pl-1">
          <p className="mb-2 pl-3 text-xs font-bold uppercase tracking-wider text-slate-500">面试准备</p>
          <AdviceBlock
            title="面试准备问题"
            icon={<HelpCircle size={19} />}
            items={result.interviewQuestions}
            copyButtonLabel="复制面试问题"
          />
        </div>
      </div>
    </section>
  );
}
