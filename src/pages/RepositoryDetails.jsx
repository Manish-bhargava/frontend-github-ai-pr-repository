// src/pages/RepositoryDetails.jsx
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, GitPullRequest, FileText, GitBranch, ExternalLink } from "lucide-react";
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
import { getRepositoryById, getRepositoryPRs } from "../api/services";

export default function RepositoryDetails() {
 const { owner, repo } = useParams()
  const navigate = useNavigate();

const repoData = useFetch(() => getRepositoryById(owner, repo), [owner, repo]);
const prs     = useFetch(() => getRepositoryPRs(owner, repo),   [owner, repo]);

  return (
    <div className="min-h-screen bg-[#0A0F1E] text-white">
      <Navbar />

      <main className="pt-14 max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Back button */}
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-xs text-gray-500 hover:text-gray-300 mb-6 transition-colors"
        >
          <ArrowLeft size={13} />
          Back to Dashboard
        </button>

        {repo.loading ? (
          <LoadingSpinner message="Loading repository…" />
        ) : repo.error ? (
          <ErrorState message={repo.error} onRetry={repo.refetch} />
        ) : (
          <>
            <PageHeader
              title={
                <span className="font-mono text-xl">{repo.data?.name}</span>
              }
              subtitle={`Repository ID: ${id}`}
            />

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <StatCard
                icon={FileText}
                label="Total Reviews"
                value={repo.data?.total_reviews}
                accent="indigo"
              />
              <StatCard
                icon={GitPullRequest}
                label="Open PRs"
                value={repo.data?.open_prs}
                accent="emerald"
              />
              <StatCard
                icon={GitBranch}
                label="Closed PRs"
                value={repo.data?.closed_prs}
                accent="sky"
              />
            </div>

            {/* Pull Requests table */}
            <Card title="Pull Requests">
              {prs.loading ? (
                <LoadingSpinner message="Loading pull requests…" />
              ) : prs.error ? (
                <ErrorState message={prs.error} onRetry={prs.refetch} />
              ) : !prs.data?.length ? (
                <EmptyState
                  icon={GitPullRequest}
                  title="No pull requests found"
                  description="Pull requests appear here once they are opened on this repository."
                />
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/5">
                        {["PR Number", "Title", "Status", "Created At"].map(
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
                      {prs.data.map((pr) => (
                        <tr
                          key={pr.number}
                          className="hover:bg-white/2 transition-colors"
                        >
                          <td className="px-5 py-3.5">
                            <span className="font-mono text-xs text-indigo-400 font-semibold">
                              #{pr.number}
                            </span>
                          </td>
                          <td className="px-5 py-3.5 text-gray-300 text-xs max-w-xs truncate">
                            {pr.title}
                          </td>
                          <td className="px-5 py-3.5">
                            <StatusBadge status={pr.status} />
                          </td>
                          <td className="px-5 py-3.5 text-gray-400 text-xs font-mono">
                            {pr.created_at}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </Card>
          </>
        )}
      </main>
    </div>
  );
}
