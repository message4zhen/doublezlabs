import { ButtonLink } from "@/components/ButtonLink";
import { Section } from "@/components/Section";
import { mailto, site } from "@/content/site";

import styles from "./Contact.module.css";

export function Contact() {
  return (
    <Section id="contact" index={5} heading={site.contact.heading}>
      <div className={styles.wrap}>
        <p className={styles.body}>{site.contact.body}</p>
        <p className={styles.command}>
          <span aria-hidden="true">$ mail </span>
          <a href={mailto}>{site.email}</a>
        </p>
        <div className={styles.actions}>
          <ButtonLink href={mailto}>{site.contact.cta}</ButtonLink>
          <ButtonLink href={site.linkedin} variant="ghost">
            LinkedIn
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
