import type { ReactNode } from "react";
import styles from "./Card.module.css";

type CardProps = { title?: string; footer?: ReactNode; children: ReactNode };

export function Card({ title, footer, children }: CardProps) {
  return (
    <article className={styles.card}>
      {title && <h3 className={styles.title}>{title}</h3>}
      <div>{children}</div>
      {footer && <footer>{footer}</footer>}
    </article>
  );
}