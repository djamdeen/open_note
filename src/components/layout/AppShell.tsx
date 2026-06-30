import type { Note } from "@/types/note";
import { Sidebar } from "./Sidebar";
import styles from "./AppShell.module.css";

type MobilePanel = "list" | "editor";

interface AppShellProps {
  notes: Note[];
  activeNoteId?: string;
  searchQuery: string;
  mobilePanel?: MobilePanel;
  onCreateNote: () => void;
  onSelectNote: (id: string) => void;
  onSearchChange: (query: string) => void;
  children: React.ReactNode;
}

export function AppShell({
  notes,
  activeNoteId,
  searchQuery,
  mobilePanel = "list",
  onCreateNote,
  onSelectNote,
  onSearchChange,
  children,
}: AppShellProps) {
  return (
    <div
      className={styles.shell}
      data-mobile-panel={mobilePanel}
    >
      <Sidebar
        notes={notes}
        activeNoteId={activeNoteId}
        searchQuery={searchQuery}
        onCreateNote={onCreateNote}
        onSelectNote={onSelectNote}
        onSearchChange={onSearchChange}
      />
      <main className={styles.main}>{children}</main>
    </div>
  );
}
