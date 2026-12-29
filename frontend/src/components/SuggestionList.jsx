import { Lightbulb, ArrowUpRight } from "lucide-react";

export default function SuggestionList({ suggestions = [] }) {
  return (
    <section className="glass-card p-5">
      <div className="mb-4 flex items-center gap-2"><Lightbulb size={17} className="text-amber-300" /><h3 className="font-semibold">Suggestions</h3></div>
      {suggestions.length ? <ul className="space-y-3">{suggestions.map((item, i) => <li key={i} className="flex gap-3 text-sm leading-6 text-slate-300"><ArrowUpRight className="mt-1 shrink-0 text-emerald-300" size={15} /><span>{item}</span></li>)}</ul> : <p className="text-sm text-slate-400">No suggestions available.</p>}
    </section>
  );
}