import { FileText } from "lucide-react";
import { Button } from "@/components/ui/Button";
import styles from "./EmptyState.module.css";

interface EmptyStateProps {
  onCreateNote: () => void;
}

export function EmptyState({ onCreateNote }: EmptyStateProps) {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Aucune note</h2>
      <p className={styles.description}>
        Créez votre première note pour commencer à écrire et organiser vos idées.
      </p>
      <Button onClick={onCreateNote}>
        <FileText size={18} aria-hidden="true" />
        Créer une note
      </Button>
    </div>
  );
}
