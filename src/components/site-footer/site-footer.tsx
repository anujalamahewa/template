import { site } from "@/lib/site";
import styles from "./site-footer.module.css";

const year = new Date().getFullYear();

/** The quiet closing line, the credit, and the ground the December snow settles on. */
export function SiteFooter() {
  return (
    <footer id="site-footer" className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>
          © {year} {site.name}
        </p>
        <p className={styles.credit}>
          Designed &amp; developed by{" "}
          <a href="https://anujalamahewa.com" target="_blank" rel="noreferrer">
            Anuja Lamahewa
            <span aria-hidden="true"> ↗</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
