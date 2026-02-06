"use client";

import { useState } from "react";
import { Loader2, Search, Folder, ChevronRight, ChevronLeft } from "lucide-react";
import { analyzeGitHubRepo } from "@/app/actions/analyze";
import { analyzeProject, ProjectAnalysis } from "@/lib/parser/analyze";
import StatsPanel from "@/components/analyzer/StatsPanel";
import Heatmap from "@/components/analyzer/Heatmap";
import DependencyGraph from "@/components/analyzer/DependencyGraph";

import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { SearchInput } from "@/components/analyzer/SearchInput";
import { FileNode, DirNode } from "@/lib/parser/analyze";
import { motion } from "framer-motion";

export default function AnalyzeScreen() {
  const [, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<ProjectAnalysis | null>(null);
  const [error, setError] = useState("");
  const [selectedNode, setSelectedNode] = useState<FileNode | DirNode | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleAnalyze = async (searchUrl: string) => {
    if (!searchUrl) return;
    setUrl(searchUrl); // Keep track for other logic if needed
    setLoading(true);
    setError("");
    setData(null);
    setSelectedNode(null);
    setIsSidebarOpen(true); // Open sidebar on new analysis to show stats

    try {
      const result = await analyzeGitHubRepo(searchUrl);
      if (result.success && result.data) {
        setData(result.data as ProjectAnalysis);
      } else {
        setError(result.error || "Analysis failed");
      }
    } catch {
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  };

  // ... existing handleFolderUpload ...

  const handleFolderUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    setLoading(true);
    setError("");
    setData(null);
    setIsSidebarOpen(true);

    try {
      const analyzedFiles: { path: string; content: string; size: number }[] = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const text = await file.text();
        analyzedFiles.push({
          path: file.webkitRelativePath || file.name,
          content: text,
          size: file.size,
        });
      }

      const projectData = analyzeProject(analyzedFiles);
      setData(projectData);
    } catch (err) {
      console.error(err);
      setError("Failed to parse local folder.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background text-foreground flex h-screen flex-col overflow-hidden">
      {/* Header */}
      <header className="border-border bg-card/50 z-10 flex items-center justify-between border-b px-6 py-4 backdrop-blur-sm">
        <h1 className="font-cursive text-primary text-xl font-bold">X-Ray Analyzer</h1>

        <div className="flex w-full max-w-2xl items-center gap-4">
          {/* GitHub Input */}
          <SearchInput onAnalyze={handleAnalyze} loading={loading} />

          <span className="text-muted-foreground text-sm font-bold">OR</span>

          {/* Folder Upload */}
          <div className="relative">
            <Button variant="secondary" className="relative cursor-pointer overflow-hidden" asChild>
              <label>
                <Folder className="mr-2 h-4 w-4" />
                Upload Folder
                <input
                  type="file"
                  // @ts-expect-error webkitdirectory is not standard but supported by browsers
                  webkitdirectory=""
                  directory=""
                  multiple
                  className="absolute inset-0 cursor-pointer opacity-0"
                  onChange={handleFolderUpload}
                />
              </label>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-1 overflow-hidden">
        {!data && !loading && !error && (
          <div className="text-muted-foreground flex flex-1 flex-col items-center justify-center">
            <Search className="mb-4 h-16 w-16 opacity-20" />
            <h2 className="mb-2 text-2xl font-bold">Ready to Scan</h2>
            <p className="mb-8">Paste a GitHub URL or Upload a Local Folder to begin.</p>
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>Try an example</CardTitle>
                <CardDescription>Select a repository to verify the visualization.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => handleAnalyze("https://github.com/shadcn-ui/ui")}
                >
                  shadcn-ui/ui (Large)
                </Button>
                <Button
                  variant="outline"
                  className="w-full justify-start"
                  onClick={() => handleAnalyze("https://github.com/facebook/react")}
                >
                  facebook/react (Huge)
                </Button>
              </CardContent>
            </Card>
          </div>
        )}

        {loading && (
          <div className="flex flex-1 flex-col items-center justify-center space-y-4">
            <Loader2 className="text-primary h-12 w-12 animate-spin" />
            <p className="text-muted-foreground animate-pulse font-medium">
              Analysing codebase structure...
            </p>
          </div>
        )}

        {error && (
          <div className="text-destructive flex flex-1 items-center justify-center">
            <Card className="border-destructive/50 bg-destructive/10">
              <CardContent className="pt-6">
                <p className="flex items-center gap-2 font-bold">An error occurred: {error}</p>
              </CardContent>
            </Card>
          </div>
        )}

        {data && (
          <Tabs defaultValue="heatmap" className="flex w-full flex-1 overflow-hidden">
            {/* Left: Visualization Area */}
            <div className="flex h-full flex-1 flex-col overflow-hidden p-4">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-bold">
                  <span className="bg-primary h-3 w-3 rounded-full" /> Visualizer
                </h2>
                <TabsList>
                  <TabsTrigger value="heatmap">Heatmap</TabsTrigger>
                  <TabsTrigger value="graph">Dependencies</TabsTrigger>
                </TabsList>
              </div>

              <div className="border-border/50 bg-card/30 relative h-full flex-1 overflow-hidden rounded-xl border shadow-inner">
                <TabsContent
                  value="heatmap"
                  className="m-0 h-full w-full data-[state=inactive]:hidden"
                >
                  <Heatmap data={data.root} onSelect={setSelectedNode} />
                </TabsContent>
                <TabsContent
                  value="graph"
                  className="m-0 h-full w-full data-[state=inactive]:hidden"
                >
                  <DependencyGraph dependencies={data.dependencies} />
                </TabsContent>
              </div>
            </div>

            {/* Right: Stats & Details (Collapsible) */}
            <motion.div
              initial={{ width: 384 }}
              animate={{ width: isSidebarOpen ? 384 : 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="border-border bg-card/20 relative h-full border-l"
            >
              <div className="absolute top-1/2 -left-4 z-50 -translate-y-1/2 transform">
                <Button
                  variant="secondary"
                  size="icon"
                  className="hover:bg-background h-8 w-8 rounded-full border shadow-md"
                  onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                >
                  {isSidebarOpen ? (
                    <ChevronRight className="h-4 w-4" />
                  ) : (
                    <ChevronLeft className="h-4 w-4" />
                  )}
                </Button>
              </div>

              <div className="h-full w-96 overflow-y-auto p-6">
                <StatsPanel data={data} selectedNode={selectedNode} />
              </div>
            </motion.div>
          </Tabs>
        )}
      </main>
    </div>
  );
}
