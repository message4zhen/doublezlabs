import { Section } from "@/components/Section";
import { site } from "@/content/site";

import styles from "./Founder.module.css";

export function Founder() {
  const { heading, name, role, bio, stat, location } = site.founder;
  return (
    <Section id="about" index={4} heading={heading}>
      <div className={styles.grid}>
        <div className={styles.text}>
          <h3 className={styles.name}>
            {name}
            <span className={styles.role}>
              {role} · {location}
            </span>
          </h3>
          {bio.map((paragraph) => (
            <p key={paragraph} className={styles.bio}>
              {paragraph}
            </p>
          ))}
        </div>
        <div className={`pixel-frame ${styles.stat}`}>
          <p className={styles.statValue}>{stat.value}</p>
          <p className={styles.statLabel}>{stat.label}</p>
        </div>
      </div>
    </Section>
  );
}
