"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

interface SearchInputProps {
  onAnalyze: (url: string) => void;
  loading: boolean;
}

export function SearchInput({ onAnalyze, loading }: SearchInputProps) {
  const [localUrl, setLocalUrl] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze(localUrl);
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-1 gap-2">
      <Input
        type="text"
        placeholder="https://github.com/owner/repo"
        value={localUrl}
        onChange={(e) => setLocalUrl(e.target.value)}
        className="flex-1"
      />
      <Button type="submit" disabled={loading}>
        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
        {loading ? "Fetching" : "Fetch"}
      </Button>
    </form>
  );
}
