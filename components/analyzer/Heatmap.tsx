"use client";

import { Treemap, ResponsiveContainer, Tooltip } from "recharts";
import { DirNode, FileNode } from "@/lib/parser/analyze";
import { useTheme } from "next-themes";
import { Card, CardContent } from "@/components/ui/card";

import React, { memo } from "react";

interface CustomizedContentProps {
  x: number;
  y: number;
  width: number;
  height: number;
  name: string;
  onSelect?: (node: FileNode | DirNode) => void;
  size: number;
  complexity: number;
  loc: number;
}

const Heatmap = memo(function Heatmap({
  data,
  onSelect,
}: {
  data: DirNode;
  onSelect?: (node: FileNode | DirNode) => void;
}) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  // Define gradients for a "stunning" look
  const gradients = (
    <defs>
      <linearGradient id="grad-ts" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="100%" stopColor="#2563eb" />
      </linearGradient>
      <linearGradient id="grad-js" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#eab308" />
        <stop offset="100%" stopColor="#ca8a04" />
      </linearGradient>
      <linearGradient id="grad-cpp" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ec4899" />
        <stop offset="100%" stopColor="#db2777" />
      </linearGradient>
      <linearGradient id="grad-css" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#06b6d4" />
        <stop offset="100%" stopColor="#0891b2" />
      </linearGradient>
      <linearGradient id="grad-rs" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#d97706" />
        <stop offset="100%" stopColor="#92400e" />
      </linearGradient>
      <linearGradient id="grad-json" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#64748b" />
        <stop offset="100%" stopColor="#475569" />
      </linearGradient>
      <linearGradient id="grad-default" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#10b981" />
        <stop offset="100%" stopColor="#059669" />
      </linearGradient>
    </defs>
  );

  return (
    <ResponsiveContainer width="100%" height="100%">
      <Treemap
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        data={data.children as any}
        dataKey="size"
        aspectRatio={4 / 3}
        stroke={isDark ? "#121212" : "#fff"}
        fill="#8884d8"
        // @ts-expect-error - Treemap content prop typing is complex with custom props
        content={(<CustomizedContent onSelect={onSelect} />) as unknown as React.ReactElement}
        animationDuration={800}
      >
        {/* Inject visual definitions */}
        {gradients}
        <Tooltip content={<CustomTooltip />} />
      </Treemap>
    </ResponsiveContainer>
  );
});

export default Heatmap;

const CustomizedContent = (props: unknown) => {
  const { x, y, width, height, name, onSelect } = props as CustomizedContentProps;

  // Filter out tiny boxes to reduce visual congestion
  if (width < 20 || height < 10) return null;

  // Determine color based on extension
  const getFill = (filename: string) => {
    const ext = filename.split(".").pop()?.toLowerCase();
    switch (ext) {
      case "ts":
      case "tsx":
        return "url(#grad-ts)"; // Blue
      case "js":
      case "jsx":
      case "mjs":
      case "cjs":
        return "url(#grad-js)"; // Yellow
      case "cpp":
      case "c":
      case "h":
      case "hpp":
      case "cc":
        return "url(#grad-cpp)"; // Pink
      case "css":
      case "scss":
      case "less":
      case "sass":
        return "url(#grad-css)"; // Cyan
      case "rs":
        return "url(#grad-rs)"; // Brown/Rust
      case "json":
      case "lock":
      case "md":
      case "yml":
      case "yaml":
        return "url(#grad-json)"; // Slate
      default:
        // Check if it's an image
        if (["png", "jpg", "jpeg", "svg", "gif", "webp"].includes(ext || "")) return "#a855f7"; // Purple static
        return "url(#grad-default)"; // Green
    }
  };

  const fill = getFill(name);

  return (
    <g
      onClick={() =>
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        onSelect && onSelect(props as any)
      }
      style={{ cursor: "pointer" }}
    >
      <rect
        x={x + 2}
        y={y + 2}
        width={width - 4}
        height={height - 4}
        fill={fill}
        stroke="#fff"
        strokeOpacity={0.1}
        strokeWidth={1}
        rx={6}
        ry={6}
        className="transition-all duration-300 hover:translate-y-[-2px] hover:shadow-lg hover:brightness-110"
        style={{ filter: "drop-shadow(0px 2px 2px rgba(0,0,0,0.1))" }}
      />
      {width > 40 && height > 20 && (
        <text
          x={x + width / 2}
          y={y + height / 2}
          textAnchor="middle"
          fill="#fff"
          fontSize={Math.min(width / 5, 12)}
          fontWeight="600"
          style={{
            textShadow: "0 1px 3px rgba(0,0,0,0.4)",
            pointerEvents: "none",
            opacity: width > 60 ? 1 : 0.8,
          }}
        >
          {name.length > width / 6 ? name.slice(0, Math.floor(width / 6)) + ".." : name}
        </text>
      )}
    </g>
  );
};

interface TooltipProps {
  active?: boolean;
  payload?: { payload: FileNode | DirNode }[];
}

const CustomTooltip = ({ active, payload }: TooltipProps) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <Card className="border-border bg-popover/95 shadow-xl backdrop-blur-sm">
        <CardContent className="space-y-1 p-3 text-sm">
          <p className="text-popover-foreground font-bold">{data.name}</p>
          <div className="text-muted-foreground grid grid-cols-2 gap-x-4">
            <span>Size:</span>
            <span className="text-foreground font-mono">{(data.size / 1024).toFixed(1)} KB</span>
            <span>Complexity:</span>
            <span className="text-foreground font-mono">{data.complexity}</span>
            <span>LOC:</span>
            <span className="text-foreground font-mono">{data.loc}</span>
          </div>
        </CardContent>
      </Card>
    );
  }
  return null;
};
