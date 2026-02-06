export function parseImports(content: string): string[] {
  const imports: string[] = [];
  // Basic regex for ES6 imports: import ... from '...'
  const importRegex = /import\s+.*?\s+from\s+['"](.*?)['"]/g;
  // Dynamic imports: import('...')
  const dynamicImportRegex = /import\s*\(\s*['"](.*?)['"]\s*\)/g;
  // CommonJS: require('...')
  const requireRegex = /require\s*\(\s*['"](.*?)['"]\s*\)/g;

  let match;
  while ((match = importRegex.exec(content)) !== null) {
    imports.push(match[1]);
  }
  while ((match = dynamicImportRegex.exec(content)) !== null) {
    imports.push(match[1]);
  }
  while ((match = requireRegex.exec(content)) !== null) {
    imports.push(match[1]);
  }

  return imports;
}
