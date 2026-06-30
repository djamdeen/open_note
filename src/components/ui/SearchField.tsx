import { Search } from "lucide-react";
import styles from "./SearchField.module.css";

interface SearchFieldProps {
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
}

export function SearchField({
  value = "",
  placeholder = "Rechercher une note…",
  onChange,
}: SearchFieldProps) {
  return (
    <div className={styles.wrapper}>
      <Search className={styles.icon} size={16} aria-hidden="true" />
      <input
        type="search"
        className={styles.input}
        value={value}
        placeholder={placeholder}
        aria-label="Rechercher une note"
        onChange={(event) => onChange?.(event.target.value)}
      />
    </div>
  );
}
