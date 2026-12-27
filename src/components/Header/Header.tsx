import type { ReactNode } from "react";
import { Logo } from "../Logo/Logo";
import styles from "./Header.module.css";

type HeaderProps = {
  title: string;
  summary?: string;
  children?: ReactNode; // optional actions or navigation
};

export function Header({ title, summary, children }: HeaderProps) {
  return (
    <header className={styles.header}>
      <Logo />
      <div className={styles.text}>
        <h1 className={styles.title}>{title}</h1>
        {summary && <p className={styles.summary}>{summary}</p>}
      </div>
      {children}
    </header>
  );
}
