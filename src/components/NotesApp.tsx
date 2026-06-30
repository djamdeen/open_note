"use client";

import { useCallback, useEffect, useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { EmptyState } from "@/components/layout/EmptyState";
import { EditorZone } from "@/components/editor/EditorZone";
import { useIsMobile } from "@/hooks/useIsMobile";
import { useNotes } from "@/hooks/useNotes";

type MobilePanel = "list" | "editor";

export function NotesApp() {
  const isMobile = useIsMobile();
  const [mobilePanel, setMobilePanel] = useState<MobilePanel>("list");
  const {
    notes,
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
  } = useNotes();

  useEffect(() => {
    if (!isMobile) {
      setMobilePanel("list");
    }
  }, [isMobile]);

  const handleCreateNote = useCallback(() => {
    createNote();
    if (isMobile) {
      setMobilePanel("editor");
    }
  }, [createNote, isMobile]);

  const handleSelectNote = useCallback(
    (id: string) => {
      selectNote(id);
      if (isMobile) {
        setMobilePanel("editor");
      }
    },
    [isMobile, selectNote],
  );

  const handleDeleteNote = useCallback(() => {
    if (!activeNote) {
      return;
    }

    const shouldDelete = window.confirm(
      "Supprimer cette note ? Cette action est definitive.",
    );

    if (!shouldDelete) {
      return;
    }

    deleteNote(activeNote.id);

    if (isMobile) {
      setMobilePanel("list");
    }
  }, [activeNote, deleteNote, isMobile]);

  const handleBackToList = useCallback(() => {
    setMobilePanel("list");
  }, []);

  if (!isHydrated) {
    return null;
  }

  const showMobileBack = isMobile && mobilePanel === "editor";

  return (
    <AppShell
      notes={notes}
      activeNoteId={activeNoteId}
      searchQuery={searchQuery}
      mobilePanel={isMobile ? mobilePanel : undefined}
      onCreateNote={handleCreateNote}
      onSelectNote={handleSelectNote}
      onSearchChange={setSearchQuery}
    >
      {activeNote ? (
        <EditorZone
          note={activeNote}
          saveStatus={saveStatus}
          showBackButton={showMobileBack}
          onBack={handleBackToList}
          onTitleChange={(title) => updateNote(activeNote.id, { title })}
          onContentChange={(content) => updateNote(activeNote.id, { content })}
          onTogglePin={() => togglePin(activeNote.id)}
          onDelete={handleDeleteNote}
        />
      ) : (
        <EmptyState onCreateNote={handleCreateNote} />
      )}
    </AppShell>
  );
}
