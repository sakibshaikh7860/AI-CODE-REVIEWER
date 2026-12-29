import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import History from "./pages/History.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-ink text-slate-100">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <Navbar />
      <main className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-20 pt-9 sm:px-8 lg:px-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/history" element={<History />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="relative z-10 border-t border-white/[0.06] px-5 py-6 text-center text-xs text-slate-600">
        BUILT FOR BETTER CODE <span className="mx-2 text-violet-400">✳</span> Code Reviewer AI
      </footer>
    </div>
  );
}