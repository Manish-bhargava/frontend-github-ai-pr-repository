// src/components/UI.jsx
// ─── Reusable primitive components used across pages ───────────

import { AlertCircle, Loader2, RefreshCw } from "lucide-react";

// ── Loading spinner ─────────────────────────────────────────────
export function LoadingSpinner({ message = "Loading…" }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-3">
      <Loader2 size={28} className="text-indigo-400 animate-spin" />
      <p className="text-sm text-gray-500">{message}</p>
    </div>
  );
}

// ── Error state ──────────────────────────────────────────────────
export function ErrorState({ message = "Something went wrong", onRetry }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
      <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
        <AlertCircle size={22} className="text-red-400" />
      </div>
      <div className="text-center">
        <p className="text-sm font-medium text-white">Failed to load</p>
        <p className="text-xs text-gray-500 mt-1 max-w-xs">{message}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm text-gray-300 transition-colors"
        >
          <RefreshCw size={13} />
          Try again
        </button>
      )}
    </div>
  );
}

// ── Empty state ──────────────────────────────────────────────────
export function EmptyState({ icon: Icon, title, description }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      {Icon && (
        <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
          <Icon size={20} className="text-gray-500" />
        </div>
      )}
      <p className="text-sm font-medium text-white">{title}</p>
      {description && (
        <p className="text-xs text-gray-500 text-center max-w-xs">
          {description}
        </p>
      )}
    </div>
  );
}

// ── Status badge ─────────────────────────────────────────────────
export function StatusBadge({ status }) {
  const map = {
    active: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    completed: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    open: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
    closed: "bg-gray-500/10 text-gray-400 border-gray-500/20",
    pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    failed: "bg-red-500/10 text-red-400 border-red-500/20",
    inactive: "bg-gray-500/10 text-gray-400 border-gray-500/20",
  };
  const cls = map[status?.toLowerCase()] ?? map.inactive;
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium border ${cls}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 opacity-80" />
      {status}
    </span>
  );
}

// ── Stat card ────────────────────────────────────────────────────
export function StatCard({ icon: Icon, label, value, accent = "indigo" }) {
  const accents = {
    indigo: "text-indigo-400 bg-indigo-500/10",
    emerald: "text-emerald-400 bg-emerald-500/10",
    amber: "text-amber-400 bg-amber-500/10",
    sky: "text-sky-400 bg-sky-500/10",
  };
  const cls = accents[accent] ?? accents.indigo;
  return (
    <div className="bg-[#111827] border border-white/5 rounded-xl p-5 flex items-center gap-4">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${cls}`}>
        <Icon size={18} />
      </div>
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wider">{label}</p>
        <p className="text-2xl font-bold text-white font-mono mt-0.5">
          {value ?? "—"}
        </p>
      </div>
    </div>
  );
}

// ── Page header ──────────────────────────────────────────────────
export function PageHeader({ title, subtitle, action }) {
  return (
    <div className="flex items-start justify-between gap-4 mb-8">
      <div>
        <h1 className="text-xl font-semibold text-white">{title}</h1>
        {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

// ── Section card wrapper ─────────────────────────────────────────
export function Card({ title, children, className = "" }) {
  return (
    <div
      className={`bg-[#111827] border border-white/5 rounded-xl overflow-hidden ${className}`}
    >
      {title && (
        <div className="px-5 py-4 border-b border-white/5">
          <h2 className="text-sm font-medium text-white">{title}</h2>
        </div>
      )}
      {children}
    </div>
  );
}
