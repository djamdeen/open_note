import ReactMarkdown from "react-markdown";
import type { Note } from "@/types/note";
import styles from "./ReadView.module.css";

interface ReadViewProps {
  note: Note;
}

export function ReadView({ note }: ReadViewProps) {
  return (
    <article className={styles.container}>
      <h1 className={styles.title}>{note.title || "Sans titre"}</h1>
      {note.content.trim() ? (
        <div className={styles.markdown}>
          <ReactMarkdown>{note.content}</ReactMarkdown>
        </div>
      ) : (
        <p className={styles.empty}>Cette note est vide.</p>
      )}
    </article>
  );
}
