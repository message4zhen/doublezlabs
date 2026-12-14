import type { ReactNode } from "react";

import styles from "./Section.module.css";

interface SectionProps {
  readonly id: string;
  readonly index: number;
  readonly heading: string;
  readonly children: ReactNode;
}

/** Shared wrapper: numbered terminal-style heading + labelled <section>. */
export function Section({ id, index, heading, children }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={styles.section}>
      <div className="container">
        <h2 id={headingId} className={styles.heading}>
          <span className={styles.index} aria-hidden="true">
            {`${String(index).padStart(2, "0")} //`}
          </span>{" "}
          {heading}
        </h2>
        {children}
      </div>
    </section>
  );
}
