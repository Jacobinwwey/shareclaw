import styles from "../home-page.module.css";

type HeroSectionProps = {
  onOpenBoundary: () => void;
};

export function HeroSection({ onOpenBoundary }: HeroSectionProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.heroGrid}>
        <div className={styles.heroContent}>
          <span className={styles.eyebrow}>Brand Home + Market Preview</span>
          <h1 className={styles.heroTitle}>
            Choose the Right Runtime. Deploy with Less Friction.
          </h1>
          <p className={styles.heroLead}>
            Shareclaw starts with a public-safe product shell: enough to show
            where the product is headed, honest about today&apos;s boundary, and
            clear about the runtime and deployment decisions it wants to
            simplify.
          </p>
          <div className={styles.heroActions}>
            <a className={styles.primaryButton} href="#preview">
              Explore preview
            </a>
            <button
              className={styles.ghostButton}
              type="button"
              onClick={onOpenBoundary}
            >
              See the public boundary
            </button>
          </div>
        </div>

        <aside className={styles.heroPanel} aria-label="Readiness Snapshot">
          <p className={styles.heroPanelTitle}>Readiness Snapshot</p>
          <div className={styles.heroPanelItem}>
            <h3>Public-safe first</h3>
            <p>
              The first release explains the product surface without leaking
              private research or overpromising hosted automation.
            </p>
          </div>
          <div className={styles.heroPanelItem}>
            <h3>Single-page shell</h3>
            <p>
              The initial experience lives on one page so the story stays clear
              while the actual product fills in behind it.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
