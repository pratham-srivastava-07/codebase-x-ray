"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import { DependencyLink } from "@/lib/parser/analyze";
import { Card } from "@/components/ui/card";

export default function DependencyGraph({ dependencies }: { dependencies: DependencyLink[] }) {
  // 1. Simplify graph: pick top connected nodes to avoid chaos
  // 2. Or just show a nice "web" animation if graph is too big.

  // For MVP, we'll try a simple randomized scatter with lines connecting them
  // Real force simulation requires d3-force or react-force-graph.
  // We will implement a static "snapshot" layout using a simple circle layout or random.

  const [nodes, setNodes] = useState<{ id: string; x: number; y: number; delay: number }[]>([]);
  const [edges, setEdges] = useState<
    {
      source: { x: number; y: number };
      target: { x: number; y: number };
      delay: number;
    }[]
  >([]);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    // Extract unique nodes
    const uniqueNodes = new Set<string>();
    const validLinks = dependencies.filter(
      (d) => d.target.startsWith(".") || d.target.startsWith("/")
    ); // Only relative imports usually useful for internal graph

    validLinks.forEach((l) => {
      uniqueNodes.add(l.source);
      uniqueNodes.add(l.target);
    });

    // Limit to 50 nodes for performance/visual sanity
    const topNodes = Array.from(uniqueNodes).slice(0, 50);

    // Random layout
    const generatedNodes = topNodes.map((id) => ({
      id,
      x: Math.random() * (width - 40) + 20,
      y: Math.random() * (height - 40) + 20,
      delay: Math.random() * 0.5,
    }));

    setNodes(generatedNodes);

    // Build edges
    const generatedEdges = validLinks
      .filter((l) => topNodes.includes(l.source) && topNodes.includes(l.target))
      .map((l) => {
        const source = generatedNodes.find((n) => n.id === l.source)!;
        const target = generatedNodes.find((n) => n.id === l.target);
        // Simple matching for now
        if (!target) return null;
        return { source, target, delay: Math.random() };
      })
      .filter((e): e is NonNullable<typeof e> => e !== null);

    setEdges(generatedEdges);
  }, [dependencies]);

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden rounded-xl bg-black/20"
    >
      <Card className="border-border/50 bg-background/50 absolute top-2 left-2 z-10 shadow-none backdrop-blur-sm">
        <div className="text-muted-foreground px-3 py-1.5 text-xs font-medium">
          Dependency Sample (Max 50 Nodes)
        </div>
      </Card>

      <svg className="pointer-events-none absolute inset-0 h-full w-full">
        {edges.map((edge, i) => (
          <motion.line
            key={i}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.3 }}
            transition={{ duration: 1, delay: edge.delay }}
            x1={edge.source.x}
            y1={edge.source.y}
            x2={edge.target.x}
            y2={edge.target.y}
            stroke="currentColor"
            strokeWidth="1"
            className="text-primary"
          />
        ))}
      </svg>

      {nodes.map((node) => (
        <motion.div
          key={node.id}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5, delay: node.delay }}
          className="border-primary bg-secondary absolute h-3 w-3 cursor-pointer rounded-full border shadow-sm transition-transform hover:scale-150"
          style={{ left: node.x, top: node.y }}
          title={node.id}
        />
      ))}
    </div>
  );
}
