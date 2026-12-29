import { useState } from "react";
import { Sparkles, ShieldCheck, Zap, Braces, AlertTriangle, RotateCcw } from "lucide-react";
import CodeInput from "../components/CodeInput.jsx";
import ScoreCard from "../components/ScoreCard.jsx";
import ComplexityCard from "../components/ComplexityCard.jsx";
import BugList from "../components/BugList.jsx";
import SuggestionList from "../components/SuggestionList.jsx";
import { reviewCode, saveReview } from "../api/reviewApi.js";

export default function Home() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("python");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleReview() {
    if (!code.trim()) { setError("Please paste some code before starting the review."); return; }
    if (code.length > 20000) { setError("Code must be 20,000 characters or fewer."); return; }
    setLoading(true); setError(""); setResult(null);
    try {
      const data = await reviewCode({ code, language });
      setResult(data);
      saveReview(data, language, code);
    } catch (err) {
      const detail = err.response?.data?.detail;
      setError(Array.isArray(detail) ? detail.map((x) => x.msg).join(", ") : typeof detail === "string" ? detail : "Something went wrong. Please check the backend and try again.");
    } finally { setLoading(false); }
  }

  return (
    <div className="space-y-10">
      <section className="mx-auto max-w-3xl text-center">
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-3 py-1.5 text-xs font-medium text-violet-200"><Sparkles size={13} /> Your AI-powered code companion</div>
        <h1 className="text-4xl font-bold leading-tight tracking-[-.04em] sm:text-5xl lg:text-[3.5rem]">Ship better code.<br /><span className="gradient-text">One review at a time.</span></h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">Get instant feedback on code quality, complexity, potential bugs, and practical ways to improve your code.</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5"><ShieldCheck size={14} className="text-emerald-300" /> Actionable insights</span>
          <span className="inline-flex items-center gap-1.5"><Zap size={14} className="text-amber-300" /> Fast analysis</span>
          <span className="inline-flex items-center gap-1.5"><Braces size={14} className="text-violet-300" /> 4 languages</span>
        </div>
      </section>

      <div className="mx-auto grid max-w-5xl gap-5">
        <CodeInput {...{ code, setCode, language, setLanguage, loading }} onReview={handleReview} />
        {error && <div role="alert" className="flex items-start gap-3 rounded-xl border border-rose-400/20 bg-rose-400/[0.07] p-4 text-sm text-rose-200"><AlertTriangle size={17} className="mt-0.5 shrink-0" />{error}</div>}
        {result && <section className="space-y-4 animate-in">
          <div className="flex flex-wrap items-center justify-between gap-3 pt-4"><div><p className="text-xs font-semibold uppercase tracking-[.18em] text-violet-300">Analysis report</p><h2 className="mt-1 text-2xl font-bold">Your code, reviewed.</h2></div><button onClick={() => { setResult(null); setError(""); }} className="secondary-button"><RotateCcw size={14} /> New review</button></div>
          <div className="grid gap-4 md:grid-cols-[1fr_1.4fr]"><ScoreCard score={result.score} /><ComplexityCard complexity={result.complexity} /></div>
          <div className="glass-card p-5"><p className="mb-2 text-xs font-semibold uppercase tracking-[.14em] text-slate-500">Executive summary</p><p className="text-sm leading-7 text-slate-300">{result.summary}</p></div>
          <div className="grid gap-4 md:grid-cols-2"><BugList bugs={result.bugs} /><SuggestionList suggestions={result.suggestions} /></div>
          <p className="text-center text-[11px] text-slate-600">AI-generated feedback can be imperfect. Review suggestions before applying changes.</p>
        </section>}
      </div>
    </div>
  );
}