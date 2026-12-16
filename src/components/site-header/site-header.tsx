"use client";

// The site header: the site name, the page links and the scroll-progress line,
// in a sticky navbar. The active link is marked with aria-current.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { m, useReducedMotion, useScroll, useSpring } from "motion/react";
import { site } from "@/lib/site";
import styles from "./site-header.module.css";

/** The current page, for aria-current. */
function isCurrentPage(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href;
}

export function SiteHeader() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <nav className={styles.nav} aria-label="Site">
      <div className={`container ${styles.navInner}`}>
        <Link href="/" className={styles.brand}>
          {site.name}
        </Link>

        <div className={styles.navLinks}>
          {site.nav.map((item) => {
            const current = isCurrentPage(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={styles.navLink}
                aria-current={current ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
      <m.span
        className={styles.progress}
        style={{ scaleX: reduce ? scrollYProgress : progress }}
        aria-hidden="true"
      />
    </nav>
  );
}
