import type { Note } from "@/types/note";
import { NoteListItem } from "./NoteListItem";
import styles from "./NoteList.module.css";

interface NoteListProps {
  notes: Note[];
  activeNoteId?: string;
  onSelectNote: (id: string) => void;
}

export function NoteList({ notes, activeNoteId, onSelectNote }: NoteListProps) {
  if (notes.length === 0) {
    return <p className={styles.empty}>Aucune note trouvée</p>;
  }

  const pinnedNotes = notes.filter((note) => note.pinned);
  const otherNotes = notes.filter((note) => !note.pinned);

  return (
    <nav aria-label="Liste des notes">
      {pinnedNotes.length > 0 && (
        <>
          <p className={styles.sectionLabel}>Épinglées</p>
          <ul className={styles.list}>
            {pinnedNotes.map((note) => (
              <li key={note.id}>
                <NoteListItem
                  note={note}
                  isActive={note.id === activeNoteId}
                  onSelect={() => onSelectNote(note.id)}
                />
              </li>
            ))}
          </ul>
        </>
      )}
      {otherNotes.length > 0 && (
        <>
          {pinnedNotes.length > 0 && (
            <p className={styles.sectionLabel}>Récentes</p>
          )}
          <ul className={styles.list}>
            {otherNotes.map((note) => (
              <li key={note.id}>
                <NoteListItem
                  note={note}
                  isActive={note.id === activeNoteId}
                  onSelect={() => onSelectNote(note.id)}
                />
              </li>
            ))}
          </ul>
        </>
      )}
    </nav>
  );
}
