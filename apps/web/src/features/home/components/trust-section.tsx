import type { PublicBoundary } from "@shareclaw/content";

import styles from "../home-page.module.css";

type TrustSectionProps = {
  boundary: PublicBoundary;
  onOpenBoundary: () => void;
  onOpenFaq: () => void;
};

export function TrustSection({
  boundary,
  onOpenBoundary,
  onOpenFaq,
}: TrustSectionProps) {
  return (
    <section className={styles.section}>
      <div className={styles.trustWrap}>
        <div className={styles.trustPanel}>
          <span className={styles.eyebrow}>Trust + Boundary</span>
          <h3>{boundary.title}</h3>
          <p>{boundary.summary}</p>
          <div className={styles.trustActions}>
            <button
              className={styles.primaryButton}
              type="button"
              onClick={onOpenBoundary}
            >
              Open boundary
            </button>
            <button
              className={styles.ghostButton}
              type="button"
              onClick={onOpenFaq}
            >
              Open FAQ
            </button>
          </div>
        </div>

        <div className={styles.trustPanel}>
          <span className={styles.eyebrow}>Promise</span>
          <h3>One page, real boundaries.</h3>
          <p>
            This shell is meant to feel intentional without pretending the full
            hosted product is already here. The drawers make that boundary easy
            to inspect instead of hiding it in a separate docs tree.
          </p>
        </div>
      </div>
    </section>
  );
}
