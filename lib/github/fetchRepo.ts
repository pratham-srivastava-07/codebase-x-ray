/**
 * Fetches the specific GitHub repository's file structure using the Git Tree API.
 * This allows getting the full recursive file list in a single request.
 */
export async function fetchGitHubRepoTree(owner: string, repo: string, branch: string = "main") {
  try {
    // 1. Get the default branch SHA if necessary, but actually we can pass the branch name to trees
    // API: GET /repos/{owner}/{repo}/git/trees/{tree_sha}?recursive=1
    // We can often use the branch name as the tree_sha reference.

    const url = `https://api.github.com/repos/${owner}/${repo}/git/trees/${branch}?recursive=1`;

    console.log("Fetching GitHub Tree:", url);

    const res = await fetch(url, {
      headers: {
        Accept: "application/vnd.github.v3+json",
        // Add Authorization header if you have a token in env
        ...(process.env.GITHUB_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {}),
      },
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    if (!res.ok) {
      throw new Error(`GitHub API Error: ${res.status} ${res.statusText}`);
    }

    const data = await res.json();

    if (data.truncated) {
      console.warn("Project tree is truncated (too large). Visualization may be incomplete.");
    }

    return data.tree; // Array of { path, mode, type, sha, size, url }
  } catch (error) {
    console.error("Failed to fetch repository tree:", error);
    throw error;
  }
}
