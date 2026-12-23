"use client";

import styles from "./ExperienceNav.module.css";

const routes = [
  { href: "/", label: "Atlas" },
  { href: "/world", label: "World" },
  { href: "/tva", label: "TVA" },
  { href: "/incursion", label: "Incursion" }
] as const;

export default function ExperienceNav({ current }: { current: string }) {
  return (
    <nav className={styles.nav} aria-label="Experience routes">
      {routes.map((route) => (
        <a key={route.href} href={route.href} aria-current={route.label === current ? "page" : undefined} className={route.label === current ? styles.active : ""}>
          {route.label}
        </a>
      ))}
    </nav>
  );
}
