// src/pages/Dashboard.jsx
import { useNavigate } from "react-router-dom";
import {
  Database,
  GitPullRequest,
  FileText,
  GitBranch,
  RefreshCw,
  ExternalLink,
  Github,
} from "lucide-react";
import { Navbar } from "../components/Navbar";
import {
  StatCard,
  StatusBadge,
  LoadingSpinner,
  ErrorState,
  EmptyState,
  PageHeader,
  Card,
} from "../components/UI";
import { useFetch } from "../hooks/useFetch";
import {
  getDashboardStats,
  getRepositories,
  getReviews,
  getGitHubInstallUrl,
} from "../api/services";

export default function Dashboard() {
  const navigate = useNavigate();

  const stats = useFetch(getDashboardStats);
  const repos = useFetch(getRepositories);
  const reviews = useFetch(getReviews);

  const handleConnectGitHub = async () => {
    try {
      const { url } = await getGitHubInstallUrl();
      window.location.href = url;
    } catch {
      alert("Could not reach backend. Set VITE_API_BASE_URL in your .env file.");
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0F1E] text-white">
      <Navbar />

      <main className="pt-14 max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <PageHeader
          title="Dashboard"
          subtitle="Overview of your connected repositories and review activity"
          action={
            <button
              onClick={handleConnectGitHub}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-sm font-medium text-white transition-colors"
            >
              <Github size={14} />
              Connect GitHub
            </button>
          }
        />

        {/* ── Stats ── */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.loading ? (
            <div className="col-span-full">
              <LoadingSpinner message="Loading stats…" />
            </div>
          ) : stats.error ? (
            <div className="col-span-full">
              <ErrorState message={stats.error} onRetry={stats.refetch} />
            </div>
          ) : (
            <>
              <StatCard
                icon={Database}
                label="Repositories"
                value={stats.data?.repositories}
                accent="indigo"
              />
              <StatCard
                icon={GitBranch}
                label="PRs Reviewed"
                value={stats.data?.prs_reviewed}
                accent="emerald"
              />
              <StatCard
                icon={FileText}
                label="Reviews Generated"
                value={stats.data?.reviews_generated}
                accent="sky"
              />
              <StatCard
                icon={GitPullRequest}
                label="Open PRs"
                value={stats.data?.open_prs}
                accent="amber"
              />
            </>
          )}
        </div>

        {/* ── Repositories table ── */}
        <Card title="Connected Repositories" className="mb-6">
          {repos.loading ? (
            <LoadingSpinner message="Fetching repositories…" />
          ) : repos.error ? (
            <ErrorState message={repos.error} onRetry={repos.refetch} />
          ) : !repos.data?.length ? (
            <EmptyState
              icon={Database}
              title="No repositories connected"
              description="Install the GitHub App and select repositories to get started."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5">
                    {["Repository", "Status", "Last Review", "Actions"].map(
                      (h) => (
                        <th
                          key={h}
                          className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          {h}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {repos.data.map((repo) => (
                    <tr key={repo.id} className="hover:bg-white/2 transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded bg-indigo-500/15 flex items-center justify-center">
                            <GitBranch size={11} className="text-indigo-400" />
                          </div>
                          <span className="font-medium text-white font-mono text-xs">
                            {repo.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={repo.status} />
                      </td>
                      <td className="px-5 py-3.5 text-gray-400 text-xs font-mono">
                        {repo.last_review ?? "—"}
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => navigate(`/repository/${repo.name}`)}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 text-xs font-medium transition-colors"
                          >
                            <ExternalLink size={11} />
                            View
                          </button>
                          <button
                            onClick={() => repos.refetch()}
                            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 text-xs transition-colors"
                          >
                            <RefreshCw size={11} />
                            Refresh
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        {/* ── Recent Reviews table ── */}
        <Card title="Recent Reviews">
          {reviews.loading ? (
            <LoadingSpinner message="Fetching reviews…" />
          ) : reviews.error ? (
            <ErrorState message={reviews.error} onRetry={reviews.refetch} />
          ) : !reviews.data?.length ? (
            <EmptyState
              icon={FileText}
              title="No reviews yet"
              description="Reviews appear here once the AI has processed a pull request."
            />
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-white/5">
                    {["PR Number", "Repository", "Status", "Review Date", "Action"].map(
                      (h) => (
                        <th
                          key={h}
                          className="text-left px-5 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider"
                        >
                          {h}
                        </th>
                      )
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {reviews.data.map((review) => (
                    <tr
                      key={review.id}
                      className="hover:bg-white/2 transition-colors"
                    >
                      <td className="px-5 py-3.5">
                        <span className="font-mono text-xs text-indigo-400 font-semibold">
                          #{review.pr_number}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-gray-300 text-xs font-mono">
                        {review.repository}
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={review.status} />
                      </td>
                      <td className="px-5 py-3.5 text-gray-400 text-xs font-mono">
                        {review.created_at}
                      </td>
                      <td className="px-5 py-3.5">
                        <button
                          onClick={() => navigate(`/review/${review.id}`)}
                          className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 text-xs font-medium transition-colors"
                        >
                          <ExternalLink size={11} />
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </main>
    </div>
  );
}
