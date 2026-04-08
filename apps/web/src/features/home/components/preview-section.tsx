import type { PreviewListings } from "@shareclaw/content";

import styles from "../home-page.module.css";

type PreviewSectionProps = {
  previewListings: PreviewListings;
};

export function PreviewSection({ previewListings }: PreviewSectionProps) {
  return (
    <section className={styles.section} id="preview">
      <div className={styles.sectionHeader}>
        <span className={styles.eyebrow}>{previewListings.eyebrow}</span>
        <h2 className={styles.sectionTitle}>{previewListings.title}</h2>
        <p className={styles.sectionSummary}>{previewListings.summary}</p>
      </div>

      <div className={styles.previewGrid}>
        {previewListings.listings.map((listing) => (
          <article className={styles.previewCard} key={listing.slug}>
            <span className={styles.availability}>{listing.availability}</span>
            <h3>{listing.title}</h3>
            <p>{listing.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
