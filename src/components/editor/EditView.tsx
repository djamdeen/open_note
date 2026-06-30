"use client";

import type { RefObject } from "react";
import styles from "./EditView.module.css";

interface EditViewProps {
  contentRef: RefObject<HTMLTextAreaElement | null>;
  title: string;
  content: string;
  onTitleChange: (title: string) => void;
  onContentChange: (content: string) => void;
  onSelectionChange: (start: number, end: number) => void;
}

export function EditView({
  contentRef,
  title,
  content,
  onTitleChange,
  onContentChange,
  onSelectionChange,
}: EditViewProps) {
  function syncSelection(target: HTMLTextAreaElement) {
    onSelectionChange(target.selectionStart, target.selectionEnd);
  }

  return (
    <div className={styles.container}>
      <input
        type="text"
        className={styles.titleInput}
        value={title}
        placeholder="Titre de la note"
        aria-label="Titre de la note"
        onChange={(event) => onTitleChange(event.target.value)}
      />
      <textarea
        ref={contentRef}
        className={styles.bodyInput}
        value={content}
        placeholder="Commencez à écrire… (Markdown supporté)"
        aria-label="Contenu de la note"
        onChange={(event) => onContentChange(event.target.value)}
        onSelect={(event) => syncSelection(event.currentTarget)}
        onKeyUp={(event) => syncSelection(event.currentTarget)}
        onClick={(event) => syncSelection(event.currentTarget)}
      />
    </div>
  );
}
