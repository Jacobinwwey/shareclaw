import styles from "../home-page.module.css";

const reasons = [
  {
    title: "Runtime choice is still noisy",
    description:
      "Users can find many Claw-adjacent projects, but deciding which runtime fits their current stage is still a high-friction call.",
  },
  {
    title: "Deployment is more than a button",
    description:
      "The hardest part is not getting a container to start. It is getting the instance to feel usable after setup, pairing, and boundary decisions.",
  },
  {
    title: "Migration needs a public story",
    description:
      "A credible market surface also needs to explain how people move between approaches without pretending every path is already automated.",
  },
];

export function WhySection() {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <span className={styles.eyebrow}>Why Shareclaw</span>
        <h2 className={styles.sectionTitle}>
          A cleaner public story before a bigger control surface.
        </h2>
        <p className={styles.sectionSummary}>
          The first shell is meant to make the product legible. It explains the
          user-facing problem space before the implementation grows into deeper
          runtime guidance and deployment flows.
        </p>
      </div>

      <div className={styles.infoGrid}>
        {reasons.map((reason) => (
          <article className={styles.infoCard} key={reason.title}>
            <h3>{reason.title}</h3>
            <p>{reason.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
