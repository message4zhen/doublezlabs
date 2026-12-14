import type { Metadata } from "next";
import Link from "next/link";

import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className={`container ${styles.wrap}`} aria-labelledby="nf-heading">
      <p className={styles.code} aria-hidden="true">
        404
      </p>
      <h1 id="nf-heading" className={styles.title}>
        <span className={styles.prompt} aria-hidden="true">
          &gt;{" "}
        </span>
        Page not found
        <span className="cursor" aria-hidden="true" />
      </h1>
      <p className={styles.body}>The page you asked for doesn&apos;t exist, or it has moved.</p>
      <Link href="/" className={styles.home}>
        ← Back home
      </Link>
    </section>
  );
}
