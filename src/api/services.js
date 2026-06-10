

import api from "./config";

// Dashboard
export const getDashboardStats = () =>
  api.get("/api/dashboard/stats").then((r) => r.data);

// Repositories
export const getRepositories = () =>
  api.get("/api/repositories").then((r) => r.data);

// owner = "myorg", repo = "my-repo"  (split from "myorg/my-repo")
// NEW — correct
export const getRepositoryById = (owner, repo) =>
  api.get(`/api/repositories/${owner}/${repo}`).then((r) => r.data);

export const getRepositoryPRs = (owner, repo) =>
  api.get(`/api/repositories/${owner}/${repo}/prs`).then((r) => r.data);

// Reviews
export const getReviews = () =>
  api.get("/api/reviews").then((r) => r.data);

export const getReviewById = (id) =>
  api.get(`/api/reviews/${id}`).then((r) => r.data);

// GitHub App installation URL
export const getGitHubInstallUrl = () =>
  api.get("/api/github/install-url").then((r) => r.data);