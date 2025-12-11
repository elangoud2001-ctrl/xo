"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { useDiary } from "@/hooks/use-diary";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { ArrowUpDown, PlusCircle, BookOpen } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Skeleton } from "@/components/ui/skeleton";

export default function HomePage() {
  const { entries, isLoading } = useDiary();
  const [sortBy, setSortBy] = useState<'date' | 'title'>('date');

  const sortedEntries = [...entries].sort((a, b) => {
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title);
    }
    // Default to sorting by date descending
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const emptyStateImage = PlaceHolderImages.find(p => p.id === 'empty-diary');

  return (
    <div className="container mx-auto max-w-4xl py-8 px-4">
      <div className="flex flex-wrap gap-4 justify-between items-center mb-6">
        <h1 className="text-3xl font-bold font-headline text-foreground">My Diary</h1>
        <div className="flex items-center gap-2">
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline">
                <ArrowUpDown className="mr-2 h-4 w-4" />
                Sort by {sortBy === 'date' ? 'Date' : 'Title'}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onSelect={() => setSortBy('date')}>Date</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => setSortBy('title')}>Title</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <Button asChild>
            <Link href="/new/">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Entry
            </Link>
          </Button>
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="h-[120px]">
              <CardHeader>
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : entries.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {sortedEntries.map((entry) => (
            <Link href={`/entry/?id=${entry.id}`} key={entry.id} className="block group">
              <Card className="h-[120px] flex flex-col justify-between transition-all duration-200 ease-in-out group-hover:shadow-lg group-hover:-translate-y-1 border-2 border-transparent group-hover:border-primary">
                <CardHeader>
                  <CardTitle className="font-headline truncate">{entry.title}</CardTitle>
                  <CardDescription>{new Date(entry.date).toLocaleDateString()}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <Card className="text-center p-8 md:p-16 border-dashed">
          {emptyStateImage && (
            <div className="relative w-full h-64 mb-6 rounded-lg overflow-hidden">
                <Image 
                    src={emptyStateImage.imageUrl} 
                    alt={emptyStateImage.description}
                    data-ai-hint={emptyStateImage.imageHint}
                    fill
                    className="object-cover"
                />
            </div>
          )}
          <CardTitle className="text-2xl font-headline mb-2">Your Diary is Empty</CardTitle>
          <CardDescription className="mb-6 max-w-md mx-auto">
            It looks like you haven't written any entries yet. Why not capture your thoughts from today?
          </CardDescription>
          <Button asChild size="lg">
            <Link href="/new/">
              <BookOpen className="mr-2 h-4 w-4" />
              Create Your First Entry
            </Link>
          </Button>
        </Card>
      )}
    </div>
  );
}
