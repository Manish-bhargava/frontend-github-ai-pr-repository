// src/components/Navbar.jsx
import { Link, useLocation } from "react-router-dom";
import { GitPullRequest, LayoutDashboard, Code2 } from "lucide-react";

export function Navbar() {
  const { pathname } = useLocation();

  const links = [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  ];

  return (
    <nav className="fixed top-0 inset-x-0 z-50 border-b border-white/5 bg-[#0A0F1E]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-lg bg-indigo-500 flex items-center justify-center">
            <GitPullRequest size={15} className="text-white" />
          </div>
          <span className="font-semibold text-sm text-white tracking-tight">
            PR<span className="text-indigo-400">Reviewer</span>
          </span>
        </Link>

        <div className="flex items-center gap-1">
          {links.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                pathname.startsWith(to)
                  ? "bg-indigo-500/15 text-indigo-400"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon size={14} />
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
