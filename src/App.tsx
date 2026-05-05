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
    <main className="min-h-screen bg-[#f4f7f8] text-ink">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal-600 text-white">
                  <WandSparkles size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold text-teal-700">Resume JD Fit Analyzer</p>
                  <h1 className="text-2xl font-black tracking-normal text-ink md:text-3xl">
                    JD 匹配分析与简历优化建议
                  </h1>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs font-semibold text-slate-600">
              <span className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 px-2.5">
                <BriefcaseBusiness size={15} />
                求职场景
              </span>
              <span className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 px-2.5">
                <Layers3 size={15} />
                规则 MVP
              </span>
              <span className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 px-2.5">
                <ShieldCheck size={15} />
                稳定可跑
              </span>
            </div>
          </div>
          <p className="max-w-3xl text-sm leading-6 text-slate-600">
            这是一个面向求职编程题的前端 MVP：用关键词识别和加权规则模拟 AI 分析，帮助用户快速判断简历与岗位 JD 的匹配度，并生成可执行的优化方向。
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
