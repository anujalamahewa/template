"use client";

// The site header: the name, then the page links, in a plain navbar, the same
// on every site (crew's bootstrap skill). The active link is marked with
// aria-current.

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import styles from "./site-header.module.css";

/** The current page, for aria-current. */
function isCurrentPage(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href;
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <nav className="navbar bg-body border-bottom py-2" aria-label="Site">
      <div className="container">
        <Link href="/" className="navbar-brand fw-bold">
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
    </nav>
  );
}
