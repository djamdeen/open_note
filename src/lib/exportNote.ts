import type { Note } from "@/types/note";

function sanitizeFilename(title: string): string {
  const trimmed = title.trim() || "note-sans-titre";
  return trimmed
    .replace(/[<>:"/\\|?*]/g, "")
    .replace(/\s+/g, "-")
    .slice(0, 80);
}

function downloadFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: `${mimeType};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;
  link.click();

  URL.revokeObjectURL(url);
}

export function exportNoteAsMarkdown(note: Note): void {
  const markdown = note.title ? `# ${note.title}\n\n${note.content}` : note.content;

  downloadFile(`${sanitizeFilename(note.title)}.md`, markdown, "text/markdown");
}

export function exportNoteAsText(note: Note): void {
  const text = note.title ? `${note.title}\n\n${note.content}` : note.content;

  downloadFile(`${sanitizeFilename(note.title)}.txt`, text, "text/plain");
}
