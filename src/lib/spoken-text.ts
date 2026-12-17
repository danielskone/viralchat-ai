import { isValidElement, type ReactNode } from "react";

const SAY: Record<string, string> = {
  "{{booking_link}}": "booking link, in double curly brackets,",
  "{{first_name}}": "first name, in double curly brackets,",
  "→": "then",
};

/** Plain text of a small JSX snippet, worded to be read aloud by text-to-speech. */
export function spokenText(node: ReactNode): string {
  const raw = collect(node);
  let out = raw;
  for (const [k, v] of Object.entries(SAY)) out = out.split(k).join(v);
  return out.replace(/\s+/g, " ").replace(/\s+([.,!?])/g, "$1").replace(/,([.,])/g, "$1").trim();
}

function collect(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(collect).join("");
  if (isValidElement<{ children?: ReactNode }>(node)) return collect(node.props.children);
  return "";
}
