import AdmZip from "adm-zip";
import { analyzeProject, ProjectAnalysis, AnalyzedFile } from "./analyze";

export { type ProjectAnalysis, type DirNode, type FileNode } from "./analyze";

export async function parseZip(buffer: Buffer): Promise<ProjectAnalysis> {
  const zip = new AdmZip(buffer);
  const zipEntries = zip.getEntries();

  const files: AnalyzedFile[] = [];

  for (const entry of zipEntries) {
    if (entry.isDirectory) continue;
    if (entry.entryName.includes("node_modules") || entry.entryName.includes(".git/")) continue;

    // Skip dot files mostly
    if (entry.name.startsWith(".")) continue;

    files.push({
      path: entry.entryName,
      content: entry.getData().toString("utf8"), // Ensure we trust it is text for now
      size: entry.header.size,
    });
  }

  return analyzeProject(files);
}
