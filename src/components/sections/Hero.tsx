import Image from "next/image";

import { ButtonLink } from "@/components/ButtonLink";
import { mailto, site } from "@/content/site";

import styles from "./Hero.module.css";

export function Hero() {
  // Keep the blinking cursor on the same line as the last word.
  const words = site.name.split(" ");
  const lastWord = words.pop() ?? "";
  const leading = words.join(" ");
  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <h1 id="hero-heading" className={styles.title}>
            <span className={styles.prompt} aria-hidden="true">
              &gt;{" "}
            </span>
            {`${leading} `}
            <span className={styles.nowrapEnd}>
              {lastWord}
              <span className="cursor" aria-hidden="true" />
            </span>
          </h1>
          <p className={styles.tagline}>{site.hero.tagline}</p>
          <p className={styles.pitch}>{site.hero.pitch}</p>
          <ButtonLink href={mailto}>{site.hero.cta}</ButtonLink>
          <span className={styles.bar} aria-hidden="true" />
        </div>
        <Image
          className={styles.logo}
          src="/brand/logo.png"
          alt="Double Z Labs logo: a pixel-art green Z with a red superscript 2"
          width={400}
          height={400}
          priority
        />
      </div>
    </section>
  );
}
