interface ScoreGaugeProps {
  score: number;
  level: string;
}

export function ScoreGauge({ score, level }: ScoreGaugeProps) {
  const circumference = 2 * Math.PI * 54;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="flex items-center gap-5 rounded-xl border border-slate-200/90 bg-white p-5 shadow-sm">
      <div className="relative h-32 w-32 shrink-0">
        <svg viewBox="0 0 128 128" className="h-32 w-32 rotate-[-90deg]">
          <circle
            cx="64"
            cy="64"
            r="54"
            strokeWidth="12"
            className="fill-none stroke-slate-100"
          />
          <circle
            cx="64"
            cy="64"
            r="54"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="fill-none stroke-teal-500 transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-black text-ink">{score}</span>
          <span className="text-xs font-semibold text-slate-500">/ 100</span>
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold text-teal-700">Match Score</p>
        <h3 className="mt-1 text-2xl font-black text-ink">{level}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          分数根据 JD 中出现的技能关键词权重和简历命中情况计算。
        </p>
      </div>
    </div>
  );
}
