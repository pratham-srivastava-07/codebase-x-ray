/**
 * Basic heuristic-based Cyclomatic Complexity calculator.
 * Counts branching statements and logic operators.
 */
export function calculateComplexity(code: string): number {
  if (!code) return 0;

  // Remove strings and comments to avoid false positives (basic implementation)
  const cleanCode = code
    .replace(/"(?:[^"\\]|\\.)*"/g, "") // Remove double-quoted strings
    .replace(/'(?:[^'\\]|\\.)*'/g, "") // Remove single-quoted strings
    .replace(/\/\/.*$/gm, "") // Remove single-line comments
    .replace(/\/\*[\s\S]*?\*\//g, ""); // Remove multi-line comments

  let complexity = 1;

  const patterns = [
    /\bif\b/g,
    /\belse\s+if\b/g,
    /\bfor\b/g,
    /\bwhile\b/g,
    /\bcase\b/g,
    /\bcatch\b/g,
    /\?/g, // Ternary
    /&&/g, // Logical AND
    /\|\|/g, // Logical OR
  ];

  patterns.forEach((pattern) => {
    const matches = cleanCode.match(pattern);
    if (matches) {
      complexity += matches.length;
    }
  });

  return complexity;
}

export function linesOfCode(code: string): number {
  return code.split("\n").filter((line) => line.trim().length > 0).length;
}
