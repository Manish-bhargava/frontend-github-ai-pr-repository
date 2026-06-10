// src/pages/Landing.jsx
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  GitPullRequest,
  ShieldCheck,
  Zap,
  MessageSquareCode,
  History,
  BarChart3,
  ArrowRight,
  Github,
  Check,
} from "lucide-react";
import { getGitHubInstallUrl } from "../api/services";

// ── Animated diff lines in hero ──────────────────────────────────
const DIFF_LINES = [
  { type: "meta", text: "src/auth/middleware.js  +47 -12" },
  { type: "remove", text: "  if (token) {" },
  { type: "remove", text: "    return true;" },
  { type: "remove", text: "  }" },
  { type: "add", text: "  if (!token || isExpired(token)) {" },
  { type: "add", text: "    throw new AuthError('Token invalid');" },
  { type: "add", text: "  }" },
  { type: "add", text: "  return verifySignature(token, SECRET);" },
  { type: "comment", text: "⚠ AI: Missing token expiry check" },
  { type: "comment", text: "⚠ AI: Validate input before auth" },
];

function DiffLine({ line, visible }) {
  const styles = {
    meta: "text-gray-500 font-mono text-xs",
    remove: "text-red-400 font-mono text-xs bg-red-500/5",
    add: "text-emerald-400 font-mono text-xs bg-emerald-500/5",
    comment: "text-indigo-300 text-xs italic",
  };
  const prefix = { remove: "- ", add: "+ ", meta: "  ", comment: "  " };

  return (
    <div
      className={`px-3 py-0.5 rounded transition-all duration-500 ${styles[line.type]} ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
      }`}
    >
      <span className="select-none opacity-40 mr-1">{prefix[line.type]}</span>
      {line.text}
    </div>
  );
}

// ── Feature cards ────────────────────────────────────────────────
const FEATURES = [
  {
    icon: GitPullRequest,
    title: "Automated PR Reviews",
    desc: "Every pull request gets an AI review the moment it's opened — no setup per repo needed.",
    accent: "indigo",
  },
  {
    icon: ShieldCheck,
    title: "Security Analysis",
    desc: "Detect SQL injection, XSS, exposed secrets, and common CVEs before they merge.",
    accent: "emerald",
  },
  {
    icon: Zap,
    title: "Performance Recommendations",
    desc: "Catch N+1 queries, memory leaks, and algorithmic inefficiencies in review.",
    accent: "amber",
  },
  {
    icon: MessageSquareCode,
    title: "GitHub Native Comments",
    desc: "Feedback appears inline on the diff — developers never leave their workflow.",
    accent: "sky",
  },
  {
    icon: History,
    title: "Review History",
    desc: "Track every review, score, and finding across all your repositories over time.",
    accent: "indigo",
  },
  {
    icon: BarChart3,
    title: "Repository Insights",
    desc: "Understand code quality trends and which PRs need the most attention.",
    accent: "emerald",
  },
];

const accentMap = {
  indigo: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  amber: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  sky: "text-sky-400 bg-sky-500/10 border-sky-500/20",
};

// ── Steps ────────────────────────────────────────────────────────
const STEPS = [
  "Connect your GitHub account",
  "Install the GitHub App on your org or personal account",
  "Select which repositories to monitor",
  "Open a Pull Request as normal",
  "Receive AI-powered review comments directly inside GitHub",
];

export default function Landing() {
  const navigate = useNavigate();
  const [visibleLines, setVisibleLines] = useState(0);

  // Animate diff lines one by one
  useEffect(() => {
    if (visibleLines >= DIFF_LINES.length) return;
    const t = setTimeout(
      () => setVisibleLines((v) => v + 1),
      visibleLines === 0 ? 800 : 220
    );
    return () => clearTimeout(t);
  }, [visibleLines]);

  const handleConnectGitHub = async () => {
    try {
      const { url } = await getGitHubInstallUrl();
      window.location.href = url;
    } catch {
      // If API isn't live yet, fall back gracefully
      alert("Could not reach backend. Set VITE_API_BASE_URL in your .env file.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0F1E] text-white">
      {/* ── Navbar (inline, lightweight) ── */}
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-[#0A0F1E]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-500 flex items-center justify-center">
              <GitPullRequest size={15} className="text-white" />
            </div>
            <span className="font-semibold text-sm tracking-tight">
              PR<span className="text-indigo-400">Reviewer</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            {/* <Link
              to="/dashboard"
              className="px-3 py-1.5 text-sm text-gray-400 hover:text-white transition-colors"
            >
              Dashboard
            </Link> */}
            <a
    href="#how-it-works"
    className="px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-semibold text-gray-300 transition-all"
  >
    How It Works
  </a>
            <button
              onClick={handleConnectGitHub}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-sm font-medium text-white transition-colors"
            >
              <Github size={13} />
              Connect GitHub
            </button>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="pt-32 pb-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left copy */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 text-xs font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
              AI-powered · GitHub native
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight tracking-tight">
              AI GitHub{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-sky-400">
                PR Reviewer
              </span>
            </h1>
            <p className="mt-4 text-lg text-gray-400 leading-relaxed max-w-md">
              Automatically review Pull Requests using AI and receive feedback
              directly inside GitHub — without changing your workflow.
            </p>
            <div className="mt-8 flex items-center gap-3">
              <button
                onClick={handleConnectGitHub}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-sm font-semibold text-white transition-all shadow-lg shadow-indigo-500/20"
              >
                <Github size={15} />
                Connect GitHub
                <ArrowRight size={13} />
              </button>


            </div>
          </div>

          {/* Right — animated diff panel */}
          <div className="relative">
            <div className="bg-[#0D1117] border border-white/10 rounded-2xl overflow-hidden shadow-2xl">
              {/* Window chrome */}
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/5 bg-white/2">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
                <span className="ml-3 text-xs text-gray-600 font-mono">
                  PR #42 — Add authentication middleware
                </span>
              </div>
              <div className="p-4 space-y-0.5 min-h-[240px]">
                {DIFF_LINES.map((line, i) => (
                  <DiffLine key={i} line={line} visible={i < visibleLines} />
                ))}
              </div>
              <div className="px-4 py-3 border-t border-white/5 flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center">
                  <GitPullRequest size={10} className="text-white" />
                </div>
                <span className="text-xs text-gray-500">
                  PRReviewer posted 2 comments
                </span>
                <span className="ml-auto text-xs text-indigo-400 font-mono">
                  Score 6/10
                </span>
              </div>
            </div>
            {/* Glow */}
            <div className="absolute -inset-px rounded-2xl bg-gradient-to-br from-indigo-500/10 to-sky-500/5 pointer-events-none -z-10 blur-2xl" />
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-widest text-indigo-400 font-semibold mb-3">
            Capabilities
          </p>
          <h2 className="text-3xl font-bold text-white">
            Everything your code review needs
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(({ icon: Icon, title, desc, accent }) => (
            <div
              key={title}
              className="bg-[#111827] border border-white/5 rounded-xl p-5 hover:border-white/10 transition-colors"
            >
              <div
                className={`w-9 h-9 rounded-lg border flex items-center justify-center mb-4 ${accentMap[accent]}`}
              >
                <Icon size={16} />
              </div>
              <h3 className="text-sm font-semibold text-white mb-2">{title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How It Works ── */}
      <section  id="how-it-works" 
      className="py-20 px-4 sm:px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="text-center mb-12">
          <p className="text-xs uppercase tracking-widest text-indigo-400 font-semibold mb-3">
            Setup
          </p>
          <h2 className="text-3xl font-bold text-white">How it works</h2>
          <p className="text-gray-500 mt-2 text-sm">
            Up and running in under two minutes
          </p>
        </div>
        <div className="max-w-xl mx-auto space-y-3">
          {STEPS.map((step, i) => (
            <div
              key={i}
              className="flex items-start gap-4 p-4 bg-[#111827] border border-white/5 rounded-xl"
            >
              <div className="w-6 h-6 rounded-full bg-indigo-500/15 border border-indigo-500/30 text-indigo-400 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                {i + 1}
              </div>
              <p className="text-sm text-gray-300">{step}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto border-t border-white/5">
        <div className="bg-gradient-to-br from-indigo-500/10 to-sky-500/5 border border-indigo-500/20 rounded-2xl p-10 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">
            Start reviewing smarter
          </h2>
          <p className="text-gray-400 text-sm mb-6 max-w-sm mx-auto">
            Connect your GitHub account and get AI-powered reviews on your next
            pull request.
          </p>
          <button
            onClick={handleConnectGitHub}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-sm font-semibold text-white transition-all shadow-lg shadow-indigo-500/25"
          >
            <Github size={15} />
            Connect GitHub
            <ArrowRight size={13} />
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 py-8 px-4 sm:px-6 max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-indigo-500 flex items-center justify-center">
            <GitPullRequest size={11} className="text-white" />
          </div>
          <span className="text-xs text-gray-600 font-medium">PRReviewer</span>
        </div>
        <p className="text-xs text-gray-700">AI-powered code review for GitHub</p>
      </footer>
    </div>
  );
}
