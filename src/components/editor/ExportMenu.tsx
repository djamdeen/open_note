"use client";

import { useEffect, useRef, useState } from "react";
import { Download } from "lucide-react";
import type { Note } from "@/types/note";
import { exportNoteAsMarkdown, exportNoteAsText } from "@/lib/exportNote";
import { Button } from "@/components/ui/Button";
import styles from "./ExportMenu.module.css";

interface ExportMenuProps {
  note: Note;
}

export function ExportMenu({ note }: ExportMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const firstItemRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      firstItemRef.current?.focus();
    }
  }, [isOpen]);

  function handleExportMarkdown() {
    exportNoteAsMarkdown(note);
    setIsOpen(false);
  }

  function handleExportText() {
    exportNoteAsText(note);
    setIsOpen(false);
  }

  return (
    <div className={styles.wrapper} ref={menuRef}>
      <Button
        variant="ghost"
        size="sm"
        iconOnly
        aria-label="Exporter la note"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <Download size={18} />
      </Button>

      {isOpen && (
        <div className={styles.menu}>
          <button
            ref={firstItemRef}
            type="button"
            className={styles.menuItem}
            onClick={handleExportMarkdown}
          >
            Exporter en Markdown
          </button>
          <button
            type="button"
            className={styles.menuItem}
            onClick={handleExportText}
          >
            Exporter en texte brut
          </button>
        </div>
      )}
    </div>
  );
}
