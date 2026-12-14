import { Section } from "@/components/Section";
import { site } from "@/content/site";

import styles from "./Process.module.css";

export function Process() {
  return (
    <Section id="process" index={3} heading={site.process.heading}>
      <ol className={styles.steps}>
        {site.process.steps.map((step, i) => (
          <li key={step.title} className={styles.step}>
            <p className={styles.num} aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className={styles.title}>{step.title}</h3>
            <p className={styles.desc}>{step.description}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
