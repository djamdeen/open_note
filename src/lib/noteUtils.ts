import type { Note } from "@/types/note";

export function createEmptyNote(): Note {
  const now = new Date().toISOString();

  return {
    id: crypto.randomUUID(),
    title: "",
    content: "",
    createdAt: now,
    updatedAt: now,
    pinned: false,
  };
}

function compareByUpdatedAt(a: Note, b: Note): number {
  return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
}

export function sortNotesByUpdatedAt(notes: Note[]): Note[] {
  return [...notes].sort(compareByUpdatedAt);
}

export function sortNotesForDisplay(notes: Note[]): Note[] {
  const pinnedNotes = notes.filter((note) => note.pinned).sort(compareByUpdatedAt);
  const otherNotes = notes.filter((note) => !note.pinned).sort(compareByUpdatedAt);

  return [...pinnedNotes, ...otherNotes];
}

export function filterNotes(notes: Note[], query: string): Note[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return notes;
  }

  return notes.filter(
    (note) =>
      note.title.toLowerCase().includes(normalizedQuery) ||
      note.content.toLowerCase().includes(normalizedQuery),
  );
}

export function getMostRecentNoteId(notes: Note[]): string | undefined {
  return sortNotesByUpdatedAt(notes)[0]?.id;
}
