"use client";

import Link from "next/link";
import { BookMarked } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 max-w-4xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-foreground transition-opacity hover:opacity-80">
          <BookMarked className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg font-headline">Shop Diary</span>
        </Link>
      </div>
    </header>
  );
}
