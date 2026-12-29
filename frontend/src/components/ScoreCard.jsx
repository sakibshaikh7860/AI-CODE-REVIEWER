import { Award, CheckCircle2 } from "lucide-react";

export default function ScoreCard({ score }) {
  const safeScore = Math.max(0, Math.min(100, Number(score) || 0));
  return (
    <section className="glass-card flex flex-col items-center justify-center p-6 text-center sm:flex-row sm:justify-start sm:gap-6 sm:text-left">
      <div className="score-ring" style={{ "--score": `${safeScore * 3.6}deg` }}>
        <div className="score-inner">
          <span className="text-4xl font-bold tracking-tight">{safeScore}</span>
          <span className="text-[10px] font-semibold uppercase tracking-[.16em] text-slate-500">out of 100</span>
        </div>
      </div>
      <div className="mt-4 sm:mt-0">
        <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-400/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
          <CheckCircle2 size={12} /> Review complete
        </div>
        <h3 className="text-lg font-semibold">Code quality score</h3>
        <p className="mt-1 max-w-xs text-sm leading-6 text-slate-400">{safeScore >= 80 ? "Great work. Your code is in good shape." : safeScore >= 60 ? "A solid start. A few improvements are recommended." : "There is room to improve. Start with the findings below."}</p>
      </div>
      <Award className="ml-auto hidden text-violet-300/70 sm:block" size={28} />
    </section>
  );
}