import type { SeverityLevel } from "shared";

export function getSeverityBadgeStyle(level: SeverityLevel): string {
  switch (level) {
    case "high":
      return "bg-surface-danger text-fg-danger border-line-danger";
    case "medium":
      return "bg-surface-warn text-fg-warn border-line-warn";
    case "low":
      return "bg-surface-info text-fg-info border-line-info";
    case "info":
      return "bg-surface-subtle text-fg-muted border-line-default";
  }
}
