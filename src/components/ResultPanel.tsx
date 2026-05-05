import { Brain, CheckCircle2, FilePenLine, HelpCircle, Target, XCircle } from 'lucide-react';
import type { ReactNode } from 'react';
import type { AnalysisResult } from '../types/analysis';
import { ScoreGauge } from './ScoreGauge';
import { SkillPill } from './SkillPill';

interface ResultPanelProps {
  result: AnalysisResult;
  hasAnalyzed: boolean;
}

function AdviceBlock({
  title,
  icon,
  items,
}: {
  title: string;
  icon: ReactNode;
  items: string[];
}) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="flex items-center gap-2">
        <span className="text-teal-700">{icon}</span>
        <h3 className="text-base font-bold text-ink">{title}</h3>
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
    <section className="min-h-0 rounded-lg border border-slate-200 bg-slate-50 shadow-panel">
      <div className="border-b border-slate-200 bg-white px-5 py-4">
        <p className="text-sm font-semibold text-teal-700">AI Analysis</p>
        <h2 className="mt-1 text-xl font-bold text-ink">匹配分析结果</h2>
      </div>

      <div className="space-y-4 p-5">
        <ScoreGauge score={result.score} level={result.level} />

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="flex items-start gap-3">
            <Target className="mt-0.5 text-teal-700" size={20} />
            <div>
              <h3 className="font-bold text-ink">分析摘要</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{result.summary}</p>
              {hasAnalyzed && result.jdSkills.length > 0 && (
                <p className="mt-3 text-xs font-semibold text-slate-500">
                  已从 JD 中识别 {result.jdSkills.length} 个关键能力点
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="mb-4 flex items-center gap-2">
              <CheckCircle2 className="text-emerald-600" size={19} />
              <h3 className="font-bold text-ink">已匹配技能</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {result.matchedSkills.length > 0 ? (
                result.matchedSkills.map((skill) => <SkillPill key={skill.label} skill={skill} />)
              ) : (
                <p className="text-sm text-slate-500">暂无命中技能</p>
              )}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-5">
            <div className="mb-4 flex items-center gap-2">
              <XCircle className="text-rose-600" size={19} />
              <h3 className="font-bold text-ink">缺失技能</h3>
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

        <AdviceBlock
          title="简历优化建议"
          icon={<Brain size={19} />}
          items={result.resumeSuggestions}
        />
        <AdviceBlock
          title="项目经历改写建议"
          icon={<FilePenLine size={19} />}
          items={result.projectRewriteSuggestions}
        />
        <AdviceBlock
          title="面试准备问题"
          icon={<HelpCircle size={19} />}
          items={result.interviewQuestions}
        />
      </div>
    </section>
  );
}
