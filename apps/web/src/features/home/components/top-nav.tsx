import styles from "../home-page.module.css";

type TopNavProps = {
  onOpenBoundary: () => void;
  onOpenFaq: () => void;
};

export function TopNav({ onOpenBoundary, onOpenFaq }: TopNavProps) {
  return (
    <header className={styles.nav}>
      <div className={styles.brand}>
        <span className={styles.brandMark}>Public Shell</span>
        <p className={styles.brandTitle}>Shareclaw</p>
      </div>

      <nav className={styles.navActions} aria-label="Primary">
        <a className={styles.navLink} href="#preview">
          Preview
        </a>
        <a className={styles.navLink} href="#roadmap">
          Roadmap
        </a>
        <button
          className={styles.navButton}
          type="button"
          onClick={onOpenBoundary}
        >
          Boundary
        </button>
        <button
          className={styles.navButton}
          type="button"
          onClick={onOpenFaq}
        >
          FAQ
        </button>
        <a
          className={styles.primaryButton}
          href="https://github.com/Jacobinwwey/shareclaw"
          rel="noreferrer"
          target="_blank"
        >
          GitHub
        </a>
      </nav>
    </header>
  );
}
