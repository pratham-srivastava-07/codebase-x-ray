import { ProjectAnalysis, FileNode, DirNode } from "@/lib/parser/analyze";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, Box, Folder } from "lucide-react";

export default function StatsPanel({
  data,
  selectedNode,
}: {
  data: ProjectAnalysis;
  selectedNode: FileNode | DirNode | null;
}) {
  // Helper to get top files
  const getTopFiles = () => {
    const flatten = (node: DirNode): FileNode[] => {
      let files: FileNode[] = [];
      node.children.forEach((child) => {
        if (child.type === "file") files.push(child as FileNode);
        else files = files.concat(flatten(child as DirNode));
      });
      return files;
    };
    return flatten(data.root)
      .sort((a, b) => (b.complexity || 0) - (a.complexity || 0))
      .slice(0, 5);
  };

  const topFiles = getTopFiles();

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h3 className="font-cursive text-primary mb-1 text-2xl font-black">Overview</h3>
        <p className="text-muted-foreground text-sm">Snapshot metrics</p>
      </motion.div>

      <div className="grid grid-cols-2 gap-4">
        <Card>
          <CardContent className="flex flex-col items-center justify-center p-4 text-center">
            <div className="text-foreground text-3xl font-bold">{data.fileCount}</div>
            <div className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
              Files
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-center justify-center p-4 text-center">
            <div className="text-foreground text-3xl font-bold">
              {data.totalLoc.toLocaleString()}
            </div>
            <div className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
              Lines of Code
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="bg-secondary/20 border-secondary border-dashed">
        <CardContent className="p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium">Complexity Score</span>
            <span className="text-primary font-mono font-bold">
              {data.totalComplexity.toLocaleString()}
            </span>
          </div>
          <div className="bg-background h-2 overflow-hidden rounded-full">
            <div
              className="bg-primary h-full"
              style={{
                width: `${Math.min(100, (data.totalComplexity / (data.fileCount || 1)) * 2)}%`,
              }}
            />
          </div>
          <p className="text-muted-foreground mt-2 text-xs">
            Avg complexity per file: {(data.totalComplexity / (data.fileCount || 1)).toFixed(1)}
          </p>
        </CardContent>
      </Card>

      <div>
        <h4 className="mb-3 font-semibold">
          {selectedNode ? "Selected Item" : "Top Files by Complexity"}
        </h4>
        <AnimatePresence mode="wait">
          {selectedNode ? (
            <motion.div
              key="selected"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <Card className="border-primary/50 shadow-md">
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2">
                    {selectedNode.type === "file" ? (
                      <FileText className="text-primary" />
                    ) : (
                      <Folder className="text-secondary" />
                    )}
                    <CardTitle className="text-lg break-all">{selectedNode.name}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <span className="text-muted-foreground">Type:</span>
                    <span className="font-medium capitalize">{selectedNode.type}</span>
                    <span className="text-muted-foreground">Size:</span>
                    <span className="font-mono">{(selectedNode.size / 1024).toFixed(2)} KB</span>
                    {selectedNode.type === "file" && (
                      <>
                        <span className="text-muted-foreground">Lines:</span>
                        <span className="font-mono">{(selectedNode as FileNode).loc}</span>
                        <span className="text-muted-foreground">Complexity:</span>
                        <span className="text-primary font-mono font-bold">
                          {(selectedNode as FileNode).complexity}
                        </span>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-2"
            >
              {topFiles.map((file, i) => (
                <motion.div
                  key={file.path}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="hover:bg-muted/50 flex cursor-default items-center justify-between p-3 transition-colors">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="bg-primary/10 rounded-full p-2">
                        <Box className="text-primary h-4 w-4" />
                      </div>
                      <div className="flex flex-col overflow-hidden">
                        <span className="truncate text-sm font-medium">{file.name}</span>
                        <span className="text-muted-foreground truncate text-xs">{file.path}</span>
                      </div>
                    </div>
                    <div className="text-primary ml-2 font-mono text-sm font-bold">
                      {file.complexity}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
