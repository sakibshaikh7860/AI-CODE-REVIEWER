import { Code2, FileCode2 } from "lucide-react";

const languages = ["python", "javascript", "java", "cpp"];

export default function CodeInput({ code, setCode, language, setLanguage, onReview, loading }) {
  return (
    <section className="glass-card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] px-5 py-4">
        <div className="flex items-center gap-2.5"><span className="grid h-8 w-8 place-items-center rounded-lg bg-violet-500/15 text-violet-300"><FileCode2 size={16} /></span><div><h2 className="text-sm font-semibold">Your source code</h2><p className="text-xs text-slate-500">Paste a snippet to get started</p></div></div>
        <label className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-slate-400">
          <Code2 size={14} />
          <select value={language} onChange={(e) => setLanguage(e.target.value)} className="bg-transparent font-medium capitalize text-slate-200 outline-none">
            {languages.map((lang) => <option className="bg-slate-900" value={lang} key={lang}>{lang === "cpp" ? "C++" : lang}</option>)}
          </select>
        </label>
      </div>
      <div className="relative">
        <div className="pointer-events-none absolute left-0 top-0 flex h-full w-12 flex-col items-center border-r border-white/[0.05] pt-5 font-mono text-xs leading-[1.75rem] text-slate-700">
          {Array.from({ length: Math.max(8, Math.min(code.split("\n").length, 30)) }, (_, i) => <span key={i}>{i + 1}</span>)}
        </div>
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          maxLength={20000}
          spellCheck="false"
          placeholder={"// Paste your code here...\n\nfunction greet(name) {\n  return `Hello, ${name}!`;\n}\n\nconsole.log(greet('World'));"}
          className="code-editor min-h-[270px] w-full resize-y bg-transparent py-5 pl-[4.25rem] pr-5 font-mono text-[13px] leading-[1.75rem] text-slate-200 outline-none placeholder:text-slate-700"
        />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] px-5 py-4">
        <span className={`text-xs ${code.length > 19000 ? "text-amber-300" : "text-slate-500"}`}>{code.length.toLocaleString()} / 20,000 characters</span>
        <button onClick={onReview} disabled={loading || !code.trim()} className="primary-button">
          {loading ? <><span className="spinner" /> Analyzing code...</> : <><Code2 size={16} /> Review my code <span aria-hidden="true">→</span></>}
        </button>
      </div>
    </section>
  );
}