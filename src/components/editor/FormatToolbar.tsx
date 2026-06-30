import type { ReactNode } from "react";
import {
  Bold,
  Code,
  Heading2,
  Italic,
  Link,
  List,
  SquareCode,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { FormatAction } from "@/lib/textFormatting";
import styles from "./FormatToolbar.module.css";

interface FormatToolbarProps {
  onFormat: (action: FormatAction) => void;
}

const FORMAT_ACTIONS: {
  action: FormatAction;
  label: string;
  icon: ReactNode;
}[] = [
  { action: "bold", label: "Gras", icon: <Bold size={16} /> },
  { action: "italic", label: "Italique", icon: <Italic size={16} /> },
  { action: "list", label: "Liste", icon: <List size={16} /> },
  { action: "heading", label: "Titre", icon: <Heading2 size={16} /> },
  { action: "link", label: "Lien", icon: <Link size={16} /> },
  { action: "code", label: "Code inline", icon: <Code size={16} /> },
  { action: "codeBlock", label: "Bloc de code", icon: <SquareCode size={16} /> },
];

export function FormatToolbar({ onFormat }: FormatToolbarProps) {
  return (
    <div className={styles.toolbar} role="toolbar" aria-label="Mise en forme">
      {FORMAT_ACTIONS.map(({ action, label, icon }) => (
        <Button
          key={action}
          variant="ghost"
          size="sm"
          iconOnly
          aria-label={label}
          title={label}
          onClick={() => onFormat(action)}
        >
          {icon}
        </Button>
      ))}
    </div>
  );
}
