export type FormatAction =
  | "bold"
  | "italic"
  | "list"
  | "heading"
  | "link"
  | "code"
  | "codeBlock";

interface FormatResult {
  content: string;
  selectionStart: number;
  selectionEnd: number;
}

const PLACEHOLDERS: Record<FormatAction, string> = {
  bold: "texte",
  italic: "texte",
  list: "élément",
  heading: "Titre",
  link: "texte",
  code: "code",
  codeBlock: "code",
};

function replaceRange(
  content: string,
  start: number,
  end: number,
  insertion: string,
): FormatResult {
  const nextContent = content.slice(0, start) + insertion + content.slice(end);

  return {
    content: nextContent,
    selectionStart: start,
    selectionEnd: start + insertion.length,
  };
}

export function applyMarkdownFormat(
  content: string,
  selectionStart: number,
  selectionEnd: number,
  action: FormatAction,
): FormatResult {
  const selectedText = content.slice(selectionStart, selectionEnd);
  const value = selectedText || PLACEHOLDERS[action];

  switch (action) {
    case "bold":
      return replaceRange(
        content,
        selectionStart,
        selectionEnd,
        `**${value}**`,
      );
    case "italic":
      return replaceRange(content, selectionStart, selectionEnd, `*${value}*`);
    case "list": {
      const prefix = selectionStart > 0 && content[selectionStart - 1] !== "\n" ? "\n" : "";
      return replaceRange(
        content,
        selectionStart,
        selectionEnd,
        `${prefix}- ${value}`,
      );
    }
    case "heading": {
      const prefix = selectionStart > 0 && content[selectionStart - 1] !== "\n" ? "\n" : "";
      return replaceRange(
        content,
        selectionStart,
        selectionEnd,
        `${prefix}## ${value}`,
      );
    }
    case "link":
      return replaceRange(
        content,
        selectionStart,
        selectionEnd,
        `[${value}](url)`,
      );
    case "code":
      return replaceRange(content, selectionStart, selectionEnd, `\`${value}\``);
    case "codeBlock": {
      const prefix = selectionStart > 0 && content[selectionStart - 1] !== "\n" ? "\n" : "";
      return replaceRange(
        content,
        selectionStart,
        selectionEnd,
        `${prefix}\`\`\`\n${value}\n\`\`\``,
      );
    }
    default:
      return {
        content,
        selectionStart,
        selectionEnd,
      };
  }
}
