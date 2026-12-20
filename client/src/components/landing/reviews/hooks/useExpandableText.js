import { useState } from "react";

/** Truncates long text to `maxChars`, with a toggle to show all of it. */
export function useExpandableText(text = "", maxChars) {
  const [expanded, setExpanded] = useState(false);
  const isLong = text.length > maxChars;

  return {
    isLong,
    expanded,
    toggleExpanded: () => setExpanded((e) => !e),
    displayText: isLong && !expanded ? text.slice(0, maxChars) + "…" : text,
  };
}
