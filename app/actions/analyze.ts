"use server";

import { parseZip } from "@/lib/parser/parseZip";
import { ProjectAnalysis } from "@/lib/parser/analyze";

/**
 * Server Action to analyze a GitHub repository.
 * Fetches the zipball and parses it.
 */
export async function analyzeGitHubRepo(url: string) {
  // 1. Parse Owner/Repo from URL
  // Format: https://github.com/owner/repo or owner/repo
  let owner = "";
  let repo = "";

  try {
    if (url.startsWith("http")) {
      const urlObj = new URL(url);
      const parts = urlObj.pathname.split("/").filter((p) => p);
      owner = parts[0];
      repo = parts[1];
    } else {
      [owner, repo] = url.split("/");
    }

    if (!owner || !repo) throw new Error("Invalid Repository URL");

    // 2. Fetch Zipball
    const zipUrl = `https://api.github.com/repos/${owner}/${repo}/zipball`;
    console.log("Downloading zip:", zipUrl);

    const res = await fetch(zipUrl, {
      headers: {
        // Add Token if needed
      },
    });

    if (!res.ok) throw new Error(`Failed to download repo: ${res.statusText}`);

    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // 3. Parse Zip
    const analysis = (await parseZip(buffer)) as ProjectAnalysis;

    return { success: true, data: analysis };
  } catch (error) {
    console.error("Analysis Failed:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "An unknown error occurred",
    };
  }
}
