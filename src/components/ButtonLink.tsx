import type { ReactNode } from "react";

import styles from "./ButtonLink.module.css";

interface ButtonLinkProps {
  readonly href: string;
  readonly children: ReactNode;
  readonly variant?: "primary" | "ghost";
}

/** An anchor styled as a pixel-art button. */
export function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  return (
    <a href={href} className={`${styles.button} ${styles[variant]}`}>
      {children}
    </a>
  );
}
