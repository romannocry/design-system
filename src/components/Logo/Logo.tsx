// Placeholder mark: replace the SVG content with the official logo.
export function Logo({ label = "Company" }: { label?: string }) {
  return (
    <svg width="96" height="32" viewBox="0 0 96 32" role="img" aria-label={label}>
      <rect width="96" height="32" rx="4" fill="var(--ds-color-accent)" />
      <text x="48" y="21" textAnchor="middle" fontSize="14" fill="var(--ds-color-on-accent)">LOGO</text>
    </svg>
  );
}
