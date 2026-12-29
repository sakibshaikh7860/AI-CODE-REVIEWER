import { useEffect, useState } from "react";
import { Clock3, Code2, Trash2, ArrowUpRight, History as HistoryIcon } from "lucide-react";
import { getMockHistory } from "../api/reviewApi";

export default function History() {
  const [items, setItems] = useState([]);
  useEffect(() => setItems(getMockHistory()), []);
  function clearHistory() {
    localStorage.removeItem("codelens-history");
    setItems([]);
  }
  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[.16em] text-violet-300"><HistoryIcon size={14} /> Your workspace</div><h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Review history</h1><p className="mt-2 text-sm text-slate-400">A record of the code you've analyzed on this device.</p></div>
        {items.length > 0 && <button onClick={clearHistory} className="secondary-button text-rose-300 hover:border-rose-400/30"><Trash2 size={14} /> Clear history</button>}
      </div>
      {items.length === 0 ? <div className="glass-card flex min-h-[300px] flex-col items-center justify-center px-6 text-center"><span className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-violet-500/10 text-violet-300"><Clock3 size={25} /></span><h2 className="text-lg font-semibold">No reviews yet</h2><p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">Your completed code reviews will show up here. Head back to the reviewer and analyze your first snippet.</p><a href="/" className="primary-button mt-6">Start a review <ArrowUpRight size={15} /></a></div> :
        <div className="space-y-3">{items.map((item) => <article key={item.id} className="glass-card flex flex-wrap items-center gap-4 p-5"><span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500/10 text-violet-300"><Code2 size={18} /></span><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="font-semibold capitalize">{item.language === "cpp" ? "C++" : item.language} review</h3><span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] text-slate-400">{item.code.length.toLocaleString()} chars</span></div><p className="mt-1 truncate text-sm text-slate-400">{item.summary}</p><p className="mt-2 text-xs text-slate-600">{new Date(item.createdAt).toLocaleString()}</p></div><div className="text-right"><p className="text-2xl font-bold">{item.score}<span className="text-xs text-slate-500">/100</span></p><p className="text-[10px] uppercase tracking-wider text-slate-500">Quality score</p></div></article>)}</div>}
    </div>
  );
}