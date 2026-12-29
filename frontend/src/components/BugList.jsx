import { Bug, CircleAlert } from "lucide-react";

export default function BugList({ bugs = [] }) {
  return (
    <section className="glass-card p-5">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2"><Bug size={17} className="text-rose-300" /><h3 className="font-semibold">Potential issues</h3></div>
        <span className="rounded-full bg-rose-400/10 px-2.5 py-1 text-xs font-semibold text-rose-300">{bugs.length} found</span>
      </div>
      {bugs.length ? <ul className="space-y-3">{bugs.map((bug, i) => <li key={i} className="flex gap-3 text-sm leading-6 text-slate-300"><CircleAlert className="mt-1 shrink-0 text-rose-300" size={15} /><span>{bug}</span></li>)}</ul> : <p className="text-sm text-slate-400">No issues found.</p>}
    </section>
  );
}