import { themeQuartz } from "ag-grid-community";

// Maps design tokens to AG Grid theme parameters.
export const gridTheme = themeQuartz.withParams({
  accentColor: "var(--ds-color-accent)",
  backgroundColor: "var(--ds-color-background)",
  foregroundColor: "var(--ds-color-text)",
  headerBackgroundColor: "var(--ds-color-surface)",
  fontFamily: "var(--ds-font-body)",
  spacing: "var(--ds-space-sm)",
});
