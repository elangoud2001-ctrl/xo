"use client";

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

export interface DiaryEntry {
  id: string;
  title: string;
  date: string; // ISO string
  content: string;
}

const STORAGE_KEY = 'diary-entries';

export function useDiary() {
  const [entries, setEntries] = useState<DiaryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    try {
      const storedEntries = localStorage.getItem(STORAGE_KEY);
      if (storedEntries) {
        setEntries(JSON.parse(storedEntries));
      }
    } catch (error) {
      console.error("Failed to load entries from local storage", error);
      // In case of parsing error, clear the corrupted data
      localStorage.removeItem(STORAGE_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!isLoading) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
        } catch (error) {
            console.error("Failed to save entries to local storage", error);
        }
    }
  }, [entries, isLoading]);

  const addEntry = useCallback((entry: Omit<DiaryEntry, 'id'>) => {
    const newEntry = { ...entry, id: new Date().toISOString() + Math.random() };
    setEntries(prevEntries => [newEntry, ...prevEntries]);
    router.push('/');
  }, [router]);

  const updateEntry = useCallback((updatedEntry: DiaryEntry) => {
    setEntries(prevEntries => 
      prevEntries.map(entry => entry.id === updatedEntry.id ? updatedEntry : entry)
    );
    router.push(`/entry/?id=${updatedEntry.id}`);
  }, [router]);

  const deleteEntry = useCallback((id: string) => {
    setEntries(prevEntries => prevEntries.filter(entry => entry.id !== id));
    router.push('/');
  }, [router]);

  const getEntryById = useCallback((id: string) => {
    return entries.find(entry => entry.id === id);
  }, [entries]);

  return { entries, isLoading, addEntry, updateEntry, deleteEntry, getEntryById };
}
