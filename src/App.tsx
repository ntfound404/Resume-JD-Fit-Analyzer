import { useState } from 'react';
import { BriefcaseBusiness, Layers3, ShieldCheck, WandSparkles } from 'lucide-react';
import { InputPanel } from './components/InputPanel';
import { ResultPanel } from './components/ResultPanel';
import { sampleJd, sampleResume } from './data/sampleData';
import { analyzeResumeFit } from './utils/analyzer';

function App() {
  const [resumeText, setResumeText] = useState('');
  const [jdText, setJdText] = useState('');
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [result, setResult] = useState(() => analyzeResumeFit('', ''));

  const handleAnalyze = () => {
    setResult(analyzeResumeFit(resumeText, jdText));
    setHasAnalyzed(true);
  };

  const handleFillSample = () => {
    setResumeText(sampleResume);
    setJdText(sampleJd);
    setHasAnalyzed(false);
    setResult(analyzeResumeFit('', ''));
  };

  const handleClear = () => {
    setResumeText('');
    setJdText('');
    setHasAnalyzed(false);
    setResult(analyzeResumeFit('', ''));
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-100 via-[#f0f4f8] to-slate-100 text-ink">
      <header className="border-b border-slate-200/80 bg-white/90 shadow-sm backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-teal-700 text-white shadow-md shadow-teal-500/25">
                  <WandSparkles size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold text-teal-700">Resume JD Fit Analyzer</p>
                  <h1 className="text-2xl font-black tracking-tight text-ink md:text-3xl">
                    JD 匹配分析与简历优化建议
                  </h1>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-2 text-xs font-semibold text-slate-600 sm:grid-cols-3">
              <span className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50/80 px-2.5">
                <BriefcaseBusiness size={15} className="text-teal-600" />
                求职场景
              </span>
              <span className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50/80 px-2.5">
                <Layers3 size={15} className="text-indigo-600" />
                规则 MVP
              </span>
              <span className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50/80 px-2.5">
                <ShieldCheck size={15} className="text-emerald-600" />
                稳定可跑
              </span>
            </div>
          </div>
          <p className="max-w-3xl text-sm leading-6 text-slate-600">
            面向 AI 求职工作流的前端 MVP：用可解释的规则引擎模拟「JD 关键能力 → 简历能力 → 匹配缺口 → 行动建议」四步分析，帮助你在投递前看清差距与下一步修改点。
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-5 px-5 py-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <InputPanel
          resumeText={resumeText}
          jdText={jdText}
          onResumeChange={setResumeText}
          onJdChange={setJdText}
          onAnalyze={handleAnalyze}
          onFillSample={handleFillSample}
          onClear={handleClear}
        />
        <ResultPanel result={result} hasAnalyzed={hasAnalyzed} />
      </div>
    </main>
  );
}

export default App;
