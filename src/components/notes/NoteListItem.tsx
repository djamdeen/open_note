import { Pin } from "lucide-react";
import type { Note } from "@/types/note";
import { formatNoteDate } from "@/lib/formatDate";
import styles from "./NoteListItem.module.css";

interface NoteListItemProps {
  note: Note;
  isActive?: boolean;
  onSelect: () => void;
}

function getPreview(content: string): string {
  const firstLine = content.split("\n").find((line) => line.trim()) ?? "";
  return firstLine.trim();
}

export function NoteListItem({
  note,
  isActive = false,
  onSelect,
}: NoteListItemProps) {
  const preview = getPreview(note.content);

  return (
    <button
      type="button"
      className={`${styles.item} ${isActive ? styles.active : ""}`}
      aria-current={isActive ? "true" : undefined}
      onClick={onSelect}
    >
      <div className={styles.header}>
        {note.pinned && (
          <Pin className={styles.pinIcon} size={12} aria-label="Épinglée" />
        )}
        <h3 className={styles.title}>{note.title || "Sans titre"}</h3>
      </div>
      {preview && <p className={styles.preview}>{preview}</p>}
      <p className={styles.date}>{formatNoteDate(note.updatedAt)}</p>
    </button>
  );
}
