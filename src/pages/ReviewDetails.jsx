// src/pages/ReviewDetails.jsx
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ExternalLink,
  AlertTriangle,
  Lightbulb,
  GitPullRequest,
  Star,
} from "lucide-react";
import { Navbar } from "../components/Navbar";
import {
  LoadingSpinner,
  ErrorState,
  Card,
} from "../components/UI";
import { useFetch } from "../hooks/useFetch";
import { getReviewById } from "../api/services";

// Score pill
function ScorePill({ score }) {
  const color =
    score >= 8
      ? "text-emerald-400 bg-emerald-500/10 border-emerald-500/30"
      : score >= 5
      ? "text-amber-400 bg-amber-500/10 border-amber-500/30"
      : "text-red-400 bg-red-500/10 border-red-500/30";
  return (
    <div
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-mono font-bold text-sm ${color}`}
    >
      <Star size={13} />
      {score} / 10
    </div>
  );
}

export default function ReviewDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: review, loading, error, refetch } = useFetch(
    () => getReviewById(id),
    [id]
  );

  return (
    <div className="min-h-screen bg-[#0A0F1E] text-white">
      <Navbar />

      <main className="pt-14 max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-xs text-gray-500 hover:text-gray-300 mb-6 transition-colors"
        >
          <ArrowLeft size={13} />
          Back to Dashboard
        </button>

        {loading ? (
          <LoadingSpinner message="Loading review…" />
        ) : error ? (
          <ErrorState message={error} onRetry={refetch} />
        ) : (
          <>
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-gray-500 font-mono">
                    {review.repository}
                  </span>
                  <span className="text-gray-700">/</span>
                  <span className="text-xs text-indigo-400 font-mono font-semibold">
                    PR #{review.pr_number}
                  </span>
                </div>
                <h1 className="text-xl font-semibold text-white">
                  {review.pr_title ?? `Pull Request #${review.pr_number}`}
                </h1>
                <p className="text-xs text-gray-500 mt-1.5 font-mono">
                  Reviewed on {review.created_at ?? review.review_date}
                </p>
              </div>
              <div className="flex items-center gap-3 flex-shrink-0">
                {review.score != null && <ScorePill score={review.score} />}
                {review.github_url && (
                  <a
                    href={review.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-xs font-semibold text-white transition-colors"
                  >
                    <GitPullRequest size={12} />
                    Open in GitHub
                    <ExternalLink size={11} />
                  </a>
                )}
              </div>
            </div>

            {/* Summary */}
            <Card title="AI Review Summary" className="mb-4">
              <div className="px-5 py-4">
                <p className="text-sm text-gray-300 leading-relaxed">
                  {review.summary ?? "No summary available."}
                </p>
              </div>
            </Card>

            <div className="grid sm:grid-cols-2 gap-4">
              {/* Findings */}
              <Card title="Findings">
                <div className="px-5 py-4 space-y-2">
                  {review.findings?.length ? (
                    review.findings.map((f, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <div className="w-5 h-5 rounded-full bg-amber-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <AlertTriangle size={10} className="text-amber-400" />
                        </div>
                        <p className="text-xs text-gray-300 leading-relaxed">{f}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-gray-600 italic">No findings.</p>
                  )}
                </div>
              </Card>

              {/* Recommendations */}
              <Card title="Recommendations">
                <div className="px-5 py-4 space-y-2">
                  {review.recommendations?.length ? (
                    review.recommendations.map((r, i) => (
                      <div key={i} className="flex items-start gap-2.5">
                        <div className="w-5 h-5 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Lightbulb size={10} className="text-emerald-400" />
                        </div>
                        <p className="text-xs text-gray-300 leading-relaxed">{r}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-xs text-gray-600 italic">
                      No recommendations.
                    </p>
                  )}
                </div>
              </Card>
            </div>

            {/* Open in GitHub fallback button */}
            {!review.github_url && (
              <div className="mt-6 p-4 bg-[#111827] border border-white/5 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-white">
                    View this PR on GitHub
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    See the full diff and all inline AI comments
                  </p>
                </div>
                <a
                  href={`https://github.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 text-xs font-semibold text-white transition-colors"
                >
                  <ExternalLink size={12} />
                  Open in GitHub
                </a>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
