"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Check, Eye, PenLine, Pin, Trash2 } from "lucide-react";
import type { Note } from "@/types/note";
import type { SaveStatus } from "@/hooks/useNotes";
import { applyMarkdownFormat, type FormatAction } from "@/lib/textFormatting";
import { Button } from "@/components/ui/Button";
import { EditView } from "./EditView";
import { ExportMenu } from "./ExportMenu";
import { FormatToolbar } from "./FormatToolbar";
import { ReadView } from "./ReadView";
import styles from "./EditorZone.module.css";

type ViewMode = "edit" | "read";

interface EditorZoneProps {
  note: Note;
  saveStatus: SaveStatus;
  showBackButton?: boolean;
  onBack?: () => void;
  onTitleChange: (title: string) => void;
  onContentChange: (content: string) => void;
  onTogglePin: () => void;
  onDelete: () => void;
}

export function EditorZone({
  note,
  saveStatus,
  showBackButton = false,
  onBack,
  onTitleChange,
  onContentChange,
  onTogglePin,
  onDelete,
}: EditorZoneProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("edit");
  const [selection, setSelection] = useState({ start: 0, end: 0 });
  const contentRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setViewMode("edit");
    setSelection({ start: 0, end: 0 });
  }, [note.id]);

  function handleFormat(action: FormatAction) {
    const result = applyMarkdownFormat(
      note.content,
      selection.start,
      selection.end,
      action,
    );

    onContentChange(result.content);

    requestAnimationFrame(() => {
      const textarea = contentRef.current;
      if (!textarea) {
        return;
      }

      textarea.focus();
      textarea.setSelectionRange(result.selectionStart, result.selectionEnd);
      setSelection({
        start: result.selectionStart,
        end: result.selectionEnd,
      });
    });
  }

  return (
    <section className={styles.container} aria-label="Éditeur de note">
      <header className={styles.toolbar}>
        <div className={styles.toolbarStart}>
          {showBackButton && onBack && (
            <Button
              variant="ghost"
              size="sm"
              iconOnly
              aria-label="Retour à la liste"
              onClick={onBack}
            >
              <ArrowLeft size={18} />
            </Button>
          )}
          <div
            className={styles.saveStatus}
            data-status={saveStatus}
            aria-live="polite"
          >
            {viewMode === "edit" && saveStatus !== "idle" && (
              <>
                {saveStatus === "saved" && <Check size={14} aria-hidden="true" />}
                <span>
                  {saveStatus === "saved"
                    ? "Enregistré"
                    : "Sauvegarde impossible"}
                </span>
              </>
            )}
          </div>
        </div>
        <div className={styles.toolbarActions}>
          <Button
            variant="ghost"
            size="sm"
            iconOnly
            aria-label={viewMode === "edit" ? "Mode lecture" : "Mode édition"}
            aria-pressed={viewMode === "read"}
            onClick={() =>
              setViewMode((mode) => (mode === "edit" ? "read" : "edit"))
            }
          >
            {viewMode === "edit" ? <Eye size={18} /> : <PenLine size={18} />}
          </Button>
          <ExportMenu note={note} />
          <Button
            variant="ghost"
            size="sm"
            iconOnly
            aria-label={note.pinned ? "Désépingler la note" : "Épingler la note"}
            aria-pressed={note.pinned}
            className={note.pinned ? styles.pinActive : undefined}
            onClick={onTogglePin}
          >
            <Pin size={18} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconOnly
            aria-label="Supprimer la note"
            onClick={onDelete}
          >
            <Trash2 size={18} />
          </Button>
        </div>
      </header>

      {viewMode === "edit" && <FormatToolbar onFormat={handleFormat} />}

      {viewMode === "edit" ? (
        <EditView
          contentRef={contentRef}
          title={note.title}
          content={note.content}
          onTitleChange={onTitleChange}
          onContentChange={onContentChange}
          onSelectionChange={(start, end) => setSelection({ start, end })}
        />
      ) : (
        <ReadView note={note} />
      )}
    </section>
  );
}
