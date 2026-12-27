import type { ReactNode } from "react";
import { Header } from "../Header/Header";
import { Logo } from "../Logo/Logo";
import { Navbar, type NavLink } from "../Navbar/Navbar";
import styles from "./Layouts.module.css";

export function PageLayout({ title, links = [], children }: { title: string; links?: NavLink[]; children: ReactNode }) {
  return (
    <div className={styles.page}>
      <Header title={title} />
      {links.length > 0 && <Navbar links={links} />}
      <main>{children}</main>
    </div>
  );
}

export type Slide = { id: string; title: string; content: ReactNode };

export function PresentationLayout({ slides }: { slides: Slide[] }) {
  return (
    <div className={styles.deck}>
      <aside className={styles.menu}>
        <Logo />
        <Navbar placement="side" links={slides.map((s) => ({ label: s.title, href: `#${s.id}` }))} />
      </aside>
      <main className={styles.slides}>
        {slides.map((s) => (
          <section key={s.id} id={s.id} className={styles.slide}>
            <h2>{s.title}</h2>
            {s.content}
          </section>
        ))}
      </main>
    </div>
  );
}
