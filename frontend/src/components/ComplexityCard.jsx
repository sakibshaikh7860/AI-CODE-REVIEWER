import { Gauge } from "lucide-react";

export default function ComplexityCard({ complexity }) {
  return (
    <section className="glass-card p-5">
      <div className="mb-3 flex items-center gap-2 text-violet-300"><Gauge size={17} /><span className="text-xs font-semibold uppercase tracking-[.14em]">Complexity analysis</span></div>
      <p className="text-sm leading-7 text-slate-300">{complexity}</p>
    </section>
  );
}