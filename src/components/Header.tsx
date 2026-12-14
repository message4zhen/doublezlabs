import Image from "next/image";
import Link from "next/link";

import { site } from "@/content/site";

import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand}>
          <Image src="/brand/logo.png" alt="" width={36} height={36} priority />
          <span>{site.name}</span>
        </Link>
        <nav aria-label="Primary">
          <ul className={styles.nav}>
            {site.nav.map((item) => (
              <li key={item.href}>
                <a href={`/${item.href}`}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
