import { calculateComplexity, linesOfCode } from "./calculateComplexity";
import { parseImports } from "./parseImports";

export interface AnalyzedFile {
  path: string;
  content: string;
  size: number;
}

export interface FileNode {
  path: string;
  name: string;
  size: number;
  complexity: number;
  loc: number;
  type: "file";
  extension: string;
  imports: string[];
}

export interface DirNode {
  path: string;
  name: string;
  size: number;
  complexity: number;
  loc: number;
  type: "dir";
  children: (FileNode | DirNode)[];
}

export interface DependencyLink {
  source: string; // File path
  target: string; // File path or module name
}

export interface ProjectAnalysis {
  root: DirNode;
  fileCount: number;
  totalLoc: number;
  totalComplexity: number;
  dependencies: DependencyLink[];
}

export function analyzeProject(files: AnalyzedFile[]): ProjectAnalysis {
  const root: DirNode = {
    path: "/",
    name: "root",
    size: 0,
    complexity: 0,
    loc: 0,
    type: "dir",
    children: [],
  };

  let fileCount = 0;
  let totalLoc = 0;
  let totalComplexity = 0;
  const allDependencies: DependencyLink[] = [];

  // Helper to find or create directory
  const getDir = (pathParts: string[], current: DirNode): DirNode => {
    if (pathParts.length === 0) return current;

    const part = pathParts[0];
    let nextDir = current.children.find((c) => c.type === "dir" && c.name === part) as DirNode;

    if (!nextDir) {
      nextDir = {
        path: current.path === "/" ? part : `${current.path}/${part}`,
        name: part,
        size: 0,
        complexity: 0,
        loc: 0,
        type: "dir",
        children: [],
      };
      current.children.push(nextDir);
    }

    return getDir(pathParts.slice(1), nextDir);
  };

  // 1. First Pass: Create Tree and Basic Metrics
  for (const file of files) {
    if (
      file.path.includes("node_modules") ||
      file.path.includes(".git/") ||
      file.path.includes(".next")
    )
      continue;

    // Clean path (remove leading slash if any)
    const cleanPath = file.path.startsWith("/") ? file.path.slice(1) : file.path;
    const pathParts = cleanPath.split("/");
    const fileName = pathParts.pop()!;

    const parentDir = getDir(pathParts, root);

    const isCode = /\.(js|jsx|ts|tsx)$/.test(fileName);
    let complexity = 0;
    let loc = 0;
    let imports: string[] = [];

    if (isCode) {
      try {
        // Heuristic complexity
        complexity = calculateComplexity(file.content);
        loc = linesOfCode(file.content);
        imports = parseImports(file.content);

        // Track deps
        imports.forEach((imp) => {
          allDependencies.push({ source: cleanPath, target: imp });
        });
      } catch {
        // Ignore errors
      }
    }

    const fileNode: FileNode = {
      path: cleanPath,
      name: fileName,
      size: file.size,
      complexity,
      loc,
      type: "file",
      extension: fileName.split(".").pop() || "",
      imports,
    };

    parentDir.children.push(fileNode);

    fileCount++;
    totalLoc += loc;
    totalComplexity += complexity;
  }

  // 2. Post-process to roll up stats
  const aggregatedRoot = aggregateStats(root);

  // Hoist root if single child dir
  let finalRoot = aggregatedRoot;
  if (finalRoot.children.length === 1 && finalRoot.children[0].type === "dir") {
    finalRoot = finalRoot.children[0] as DirNode;
  }

  return {
    root: finalRoot,
    fileCount,
    totalLoc,
    totalComplexity,
    dependencies: allDependencies,
  };
}

function aggregateStats(node: DirNode): DirNode;
function aggregateStats(node: FileNode): FileNode;
function aggregateStats(node: FileNode | DirNode): FileNode | DirNode {
  if (node.type === "file") return node;

  let size = 0;
  let complexity = 0;
  let loc = 0;

  node.children = node.children.map((child) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const processed = aggregateStats(child as any);
    size += processed.size;
    complexity += processed.complexity;
    loc += processed.loc;
    return processed;
  });

  node.size = size;
  node.complexity = complexity;
  node.loc = loc;

  // Sort children: Directories first, then files, or by size
  node.children.sort((a, b) => b.size - a.size);

  return node;
}
