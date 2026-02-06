"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code2, GitGraph, Layers } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function Landing() {
  return (
    <div className="bg-background text-foreground flex min-h-screen flex-col overflow-hidden">
      {/* Navbar Placeholder */}
      <header className="border-border/50 sticky top-0 z-50 flex items-center justify-between border-b px-6 py-4 backdrop-blur-md">
        <div className="font-cursive text-primary text-2xl">X-Ray</div>
        <nav className="flex gap-2">
          <Button variant="ghost" asChild>
            <Link href="/analyze">Analyze</Link>
          </Button>
          <Button variant="ghost" asChild>
            <a href="https://github.com" target="_blank" rel="noreferrer">
              GitHub
            </a>
          </Button>
        </nav>
      </header>

      <main className="relative flex flex-1 flex-col items-center justify-center p-6">
        {/* Abstract Background Blobs */}
        <div className="bg-primary/20 absolute top-1/4 left-1/4 -z-10 h-96 w-96 animate-pulse rounded-full blur-3xl" />
        <div className="bg-secondary/20 absolute right-1/4 bottom-1/4 -z-10 h-96 w-96 animate-pulse rounded-full blur-3xl delay-1000" />

        <div className="z-10 w-full max-w-4xl space-y-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-6xl font-black tracking-tight md:text-8xl"
          >
            See Your Code <br />
            <span className="from-primary to-chart-1 font-cursive bg-gradient-to-r bg-clip-text text-transparent">
              Like Never Before
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-muted-foreground mx-auto max-w-2xl text-xl md:text-2xl"
          >
            Instant visualization, complexity heatmaps, and dependency graphs for your TypeScript
            projects.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col items-center justify-center gap-4 pt-8 sm:flex-row"
          >
            <Button
              asChild
              size="lg"
              className="hover:shadow-primary/50 rounded-full text-lg font-bold shadow-lg transition-all hover:scale-105 active:scale-95"
            >
              <Link href="/analyze">
                Start Analysis <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="hover:bg-secondary/80 rounded-full text-lg font-bold shadow-sm transition-all"
            >
              View Demo
            </Button>
          </motion.div>
        </div>

        {/* Feature Grid Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-24 grid w-full max-w-5xl grid-cols-1 gap-8 md:grid-cols-3"
        >
          <FeatureCard
            icon={<Layers className="h-8 w-8" />}
            title="Deep Scanning"
            desc="Parse every file and line."
          />
          <FeatureCard
            icon={<GitGraph className="h-8 w-8" />}
            title="Dependency Graph"
            desc="Trace imports visually."
          />
          <FeatureCard
            icon={<Code2 className="h-8 w-8" />}
            title="Complexity Metrics"
            desc="Identify spaghetti code."
          />
        </motion.div>
      </main>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <Card className="border-border flex flex-col items-center space-y-4 pt-6 text-center shadow-sm transition-shadow hover:shadow-md">
      <CardHeader className="flex flex-col items-center pb-2">
        <div className="bg-primary/10 text-primary mb-4 rounded-full p-3">{icon}</div>
        <CardTitle className="text-xl font-bold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground">{desc}</p>
      </CardContent>
    </Card>
  );
}
