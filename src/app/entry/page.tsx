"use client";

import { Suspense } from 'react';
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useDiary } from "@/hooks/use-diary";
import { DiaryForm } from "@/components/DiaryForm";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Pencil, Trash2, ArrowLeft } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';

function EntryPageContent() {
  const searchParams = useSearchParams();
  const id = searchParams.get('id');
  const { getEntryById, updateEntry, deleteEntry, isLoading } = useDiary();
  const [isEditing, setIsEditing] = useState(false);
  const { toast } = useToast();

  const entry = id ? getEntryById(id) : undefined;

  const handleDelete = () => {
    if (entry) {
      deleteEntry(entry.id);
      toast({
        title: "Entry deleted",
        description: "Your diary entry has been successfully deleted.",
      });
    }
  };

  if (isLoading) {
    return (
        <div className="container mx-auto max-w-3xl py-8 px-4">
            <Skeleton className="h-10 w-40 mb-6" />
            <Card>
                <CardHeader>
                    <Skeleton className="h-10 w-3/4 mb-2" />
                    <Skeleton className="h-6 w-1/2" />
                </CardHeader>
                <CardContent className="space-y-4 pt-6">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                </CardContent>
            </Card>
        </div>
    );
  }

  if (!entry) {
    return (
      <div className="container mx-auto max-w-3xl py-8 px-4 text-center">
          <Card className="p-8 border-dashed">
            <CardHeader>
                <CardTitle className="text-2xl font-headline">Entry Not Found</CardTitle>
            </CardHeader>
            <CardContent>
                <p>The diary entry you are looking for does not exist or has been deleted.</p>
            </CardContent>
            <CardFooter>
                 <Button asChild className="mx-auto">
                    <Link href="/"><ArrowLeft className="mr-2 h-4 w-4"/>Back to Diary</Link>
                </Button>
            </CardFooter>
          </Card>
      </div>
    );
  }

  if (isEditing) {
    return (
        <div className="container mx-auto max-w-2xl py-8 px-4">
            <div className="mb-6">
                <h1 className="text-3xl font-bold font-headline">Edit Entry</h1>
                <p className="text-muted-foreground">Make changes to your memory.</p>
            </div>
            <DiaryForm initialData={entry} onSubmit={updateEntry} />
        </div>
    );
  }

  return (
    <div className="container mx-auto max-w-3xl py-8 px-4">
        <Button asChild variant="outline" className="mb-6">
            <Link href="/"><ArrowLeft className="mr-2 h-4 w-4"/>Back to Diary</Link>
        </Button>
      <Card>
        <CardHeader>
          <CardTitle className="text-4xl font-headline break-words">{entry.title}</CardTitle>
          <CardDescription className="text-lg pt-2">{new Date(entry.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="max-w-none text-foreground whitespace-pre-wrap font-body text-base leading-relaxed">
            {entry.content}
          </div>
        </CardContent>
        <CardFooter className="flex justify-end gap-2 border-t pt-6">
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete your diary entry.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90 text-destructive-foreground">Continue</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
          <Button onClick={() => setIsEditing(true)}>
            <Pencil className="mr-2 h-4 w-4" />
            Edit
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

// Wrap with Suspense for useSearchParams, which is required for static exports.
export default function EntryPage() {
    return (
        <Suspense fallback={
            <div className="container mx-auto max-w-3xl py-8 px-4">
                <Skeleton className="h-10 w-40 mb-6" />
                <Card>
                    <CardHeader>
                        <Skeleton className="h-10 w-3/4 mb-2" />
                        <Skeleton className="h-6 w-1/2" />
                    </CardHeader>
                    <CardContent className="space-y-4 pt-6">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                    </CardContent>
                </Card>
            </div>
        }>
            <EntryPageContent />
        </Suspense>
    );
}
