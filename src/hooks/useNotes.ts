"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Note } from "@/types/note";
import {
  createEmptyNote,
  filterNotes,
  getMostRecentNoteId,
  sortNotesForDisplay,
} from "@/lib/noteUtils";
import { loadNotes, saveNotes } from "@/lib/notesStorage";

export type SaveStatus = "idle" | "saved" | "error";

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeNoteId, setActiveNoteId] = useState<string | undefined>();
  const [searchQuery, setSearchQuery] = useState("");
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [isHydrated, setIsHydrated] = useState(false);
  const skipSaveIndicator = useRef(true);

  useEffect(() => {
    const storedNotes = loadNotes();
    setNotes(storedNotes);
    setActiveNoteId(getMostRecentNoteId(storedNotes));
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (!isHydrated) {
      return;
    }

    const didSave = saveNotes(notes);

    if (skipSaveIndicator.current) {
      skipSaveIndicator.current = false;
      return;
    }

    setSaveStatus(didSave ? "saved" : "error");

    const timer = window.setTimeout(() => {
      setSaveStatus("idle");
    }, 2000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [notes, isHydrated]);

  const activeNote = useMemo(
    () => notes.find((note) => note.id === activeNoteId),
    [notes, activeNoteId],
  );

  const visibleNotes = useMemo(() => {
    const sortedNotes = sortNotesForDisplay(notes);
    return filterNotes(sortedNotes, searchQuery);
  }, [notes, searchQuery]);

  const createNote = useCallback(() => {
    const newNote = createEmptyNote();
    setNotes((prev) => [newNote, ...prev]);
    setActiveNoteId(newNote.id);
    setSearchQuery("");
  }, []);

  const selectNote = useCallback((id: string) => {
    setActiveNoteId(id);
  }, []);

  const updateNote = useCallback(
    (id: string, updates: Partial<Pick<Note, "title" | "content">>) => {
      setNotes((prev) =>
        prev.map((note) =>
          note.id === id
            ? {
                ...note,
                ...updates,
                updatedAt: new Date().toISOString(),
              }
            : note,
        ),
      );
    },
    [],
  );

  const togglePin = useCallback((id: string) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, pinned: !note.pinned } : note,
      ),
    );
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => {
      const nextNotes = prev.filter((note) => note.id !== id);

      setActiveNoteId((currentActiveId) => {
        if (currentActiveId !== id) {
          return currentActiveId;
        }

        return getMostRecentNoteId(nextNotes);
      });

      return nextNotes;
    });
  }, []);

  return {
    notes: visibleNotes,
    activeNote,
    activeNoteId,
    searchQuery,
    saveStatus,
    isHydrated,
    createNote,
    selectNote,
    updateNote,
    togglePin,
    deleteNote,
    setSearchQuery,
  };
}
