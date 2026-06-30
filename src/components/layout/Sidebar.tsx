import Link from "next/link";
import { FileText, Plus } from "lucide-react";
import type { Note } from "@/types/note";
import { Button } from "@/components/ui/Button";
import { SearchField } from "@/components/ui/SearchField";
import { NoteList } from "@/components/notes/NoteList";
import styles from "./Sidebar.module.css";

interface SidebarProps {
  notes: Note[];
  activeNoteId?: string;
  searchQuery: string;
  onCreateNote: () => void;
  onSelectNote: (id: string) => void;
  onSearchChange: (query: string) => void;
}

export function Sidebar({
  notes,
  activeNoteId,
  searchQuery,
  onCreateNote,
  onSelectNote,
  onSearchChange,
}: SidebarProps) {
  return (
    <aside
      data-sidebar
      className={styles.sidebar}
      aria-label="Navigation des notes"
    >
      <div className={styles.header}>
        <h1 className={styles.logo}>
          <span className={styles.logoIcon} aria-hidden="true">
            <FileText size={18} />
          </span>
          Open Note
        </h1>
        <Button
          variant="primary"
          size="sm"
          iconOnly
          aria-label="Créer une note"
          onClick={onCreateNote}
        >
          <Plus size={18} />
        </Button>
      </div>

      <div className={styles.searchWrapper}>
        <SearchField value={searchQuery} onChange={onSearchChange} />
      </div>

      <div className={styles.notesWrapper}>
        <NoteList
          notes={notes}
          activeNoteId={activeNoteId}
          onSelectNote={onSelectNote}
        />
      </div>

      <footer className={styles.footer}>
        <Link href="/about" className={styles.aboutLink}>
          À propos
        </Link>
      </footer>
    </aside>
  );
}
