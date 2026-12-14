import { Section } from "@/components/Section";
import { site } from "@/content/site";

import styles from "./Problem.module.css";

export function Problem() {
  const { heading, lead, body, harness } = site.problem;
  return (
    <Section id="problem" index={1} heading={heading}>
      <div className={styles.grid}>
        <div className={styles.text}>
          <p className={styles.lead}>{lead}</p>
          <p className={styles.body}>{body}</p>
        </div>
        <div className={`pixel-frame ${styles.terminal}`}>
          <p className={styles.terminalTitle}>
            <span aria-hidden="true">$ </span>harness --check
          </p>
          <ul className={styles.list} aria-label="What the harness covers">
            {harness.map((item) => (
              <li key={item}>
                <span className={styles.ok} aria-hidden="true">
                  [ok]
                </span>{" "}
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
