import { mailto, site } from "@/content/site";

import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <ul className={styles.links}>
          <li>
            <a href={mailto}>{site.email}</a>
          </li>
          <li>
            <a href={site.linkedin} rel="noopener noreferrer" target="_blank">
              LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
        </ul>
        <p className={styles.copy}>
          © {site.copyrightYear} {site.name}
        </p>
      </div>
    </footer>
  );
}
