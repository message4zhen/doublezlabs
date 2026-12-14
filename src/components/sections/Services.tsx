import { Section } from "@/components/Section";
import { site } from "@/content/site";

import styles from "./Services.module.css";

export function Services() {
  return (
    <Section id="services" index={2} heading={site.services.heading}>
      <ul className={styles.grid}>
        {site.services.items.map((service, i) => (
          <li key={service.title} className={`pixel-frame ${styles.card}`}>
            <p className={styles.num} aria-hidden="true">
              [{String(i + 1).padStart(2, "0")}]
            </p>
            <h3 className={styles.title}>{service.title}</h3>
            <p className={styles.desc}>{service.description}</p>
            <ul className={styles.tags} aria-label="Technologies">
              {service.tags.map((tag) => (
                <li key={tag} className={styles.tag}>
                  {tag}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}
