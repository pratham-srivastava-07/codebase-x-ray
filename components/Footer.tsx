import Link from "next/link";
import { Github, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-border/40 bg-background/95 supports-[backdrop-filter]:bg-background/60 mt-auto w-full border-t py-6 backdrop-blur">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 md:h-14 md:flex-row">
        <p className="text-muted-foreground text-center text-sm leading-loose text-balance md:text-left">
          Built by <span className="text-foreground font-medium">Pratham</span>
        </p>
        <div className="flex items-center gap-4">
          <Link
            href="https://github.com/pratham-srivastava-07"
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Github className="h-5 w-5" />
            <span className="sr-only">GitHub</span>
          </Link>
          <Link
            href="https://x.com/_pratham_rs"
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Twitter className="h-5 w-5" />
            <span className="sr-only">Twitter</span>
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
