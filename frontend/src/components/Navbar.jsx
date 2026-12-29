import { Code2, History, Sparkles } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="relative z-20 border-b border-white/[0.07] bg-[#090d18]/75 backdrop-blur-xl">
      <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <NavLink to="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-500/15 text-violet-300 ring-1 ring-violet-400/25">
            <Code2 size={21} />
          </span>
          <span className="text-lg font-bold tracking-tight">Code<span className="text-violet-300">Reviewer</span><span className="ml-1.5 align-top text-[9px] font-semibold uppercase tracking-[.18em] text-slate-500">AI</span></span>
        </NavLink>
        <div className="flex items-center gap-2">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}>
            <Sparkles size={15} /> Review
          </NavLink>
          <NavLink to="/history" className={({ isActive }) => `nav-link ${isActive ? "nav-link-active" : ""}`}>
            <History size={15} /> History
          </NavLink>
        </div>
      </nav>
    </header>
  );
}