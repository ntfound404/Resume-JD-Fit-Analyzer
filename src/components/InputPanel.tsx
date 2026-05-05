import { ClipboardPaste, Eraser, Sparkles } from 'lucide-react';

interface InputPanelProps {
  resumeText: string;
  jdText: string;
  onResumeChange: (value: string) => void;
  onJdChange: (value: string) => void;
  onAnalyze: () => void;
  onFillSample: () => void;
  onClear: () => void;
}

export function InputPanel({
  resumeText,
  jdText,
  onResumeChange,
  onJdChange,
  onAnalyze,
  onFillSample,
  onClear,
}: InputPanelProps) {
  const canAnalyze = resumeText.trim().length > 0 && jdText.trim().length > 0;

  return (
    <section className="flex min-h-0 flex-col rounded-xl border border-slate-200/90 bg-white shadow-panel ring-1 ring-slate-900/5">
      <div className="border-b border-slate-200/90 px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold text-teal-700">Input Workspace</p>
            <h2 className="mt-1 text-xl font-bold text-ink">简历与 JD 输入</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onFillSample}
              className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-200 px-3 text-sm font-semibold text-slate-700 transition hover:border-teal-300 hover:bg-teal-50"
              title="填充示例数据"
            >
              <ClipboardPaste size={17} />
              示例
            </button>
            <button
              type="button"
              onClick={onClear}
              className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-200 px-3 text-sm font-semibold text-slate-700 transition hover:border-rose-300 hover:bg-rose-50"
              title="清空输入内容"
            >
              <Eraser size={17} />
              清空
            </button>
          </div>
        </div>
      </div>

      <div className="grid min-h-0 flex-1 gap-4 p-5">
        <label className="flex min-h-[230px] flex-col gap-2">
          <span className="text-sm font-semibold text-slate-700">简历内容</span>
          <textarea
            value={resumeText}
            onChange={(event) => onResumeChange(event.target.value)}
            placeholder="粘贴你的简历文本，建议包含技能、项目经历、成果指标..."
            className="min-h-0 flex-1 resize-none rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-100"
          />
        </label>

        <label className="flex min-h-[230px] flex-col gap-2">
          <span className="text-sm font-semibold text-slate-700">岗位 JD</span>
          <textarea
            value={jdText}
            onChange={(event) => onJdChange(event.target.value)}
            placeholder="粘贴目标岗位 JD，系统会从 JD 中识别技能关键词..."
            className="min-h-0 flex-1 resize-none rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-100"
          />
        </label>
      </div>

      <div className="border-t border-slate-200 p-5">
        <button
          type="button"
          onClick={onAnalyze}
          disabled={!canAnalyze}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-md bg-ink px-5 text-sm font-bold text-white shadow-sm transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          <Sparkles size={18} />
          开始匹配分析
        </button>
      </div>
    </section>
  );
}
