"use client";

import { DiaryForm } from "@/components/DiaryForm";
import { useDiary } from "@/hooks/use-diary";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NewEntryPage() {
    const { addEntry } = useDiary();
    
    return (
        <div className="container mx-auto max-w-2xl py-8 px-4">
            <div className="mb-6">
                <Button asChild variant="outline" className="mb-6">
                    <Link href="/"><ArrowLeft className="mr-2 h-4 w-4"/>Back to Diary</Link>
                </Button>
                <h1 className="text-3xl font-bold font-headline">New Diary Entry</h1>
                <p className="text-muted-foreground">What's on your mind today? Capture the moment.</p>
            </div>
            <DiaryForm onSubmit={addEntry} />
        </div>
    );
}
