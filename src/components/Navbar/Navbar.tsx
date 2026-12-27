import styles from "./Navbar.module.css";

export type NavLink = { label: string; href: string };

export function Navbar({ links, placement = "top" }: { links: NavLink[]; placement?: "top" | "side" }) {
  return (
    <nav className={`${styles.nav} ${styles[placement]}`} aria-label="Main">
      {links.map((l) => (
        <a key={l.href} className={styles.link} href={l.href}>{l.label}</a>
      ))}
    </nav>
  );
}
