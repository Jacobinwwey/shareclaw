import type { PublicRoadmap } from "@shareclaw/content";

import styles from "../home-page.module.css";

type RoadmapSectionProps = {
  roadmap: PublicRoadmap;
};

export function RoadmapSection({ roadmap }: RoadmapSectionProps) {
  return (
    <section className={styles.section} id="roadmap">
      <div className={styles.sectionHeader}>
        <span className={styles.eyebrow}>{roadmap.eyebrow}</span>
        <h2 className={styles.sectionTitle}>{roadmap.title}</h2>
        <p className={styles.sectionSummary}>{roadmap.summary}</p>
      </div>

      <div className={styles.roadmapGrid}>
        {roadmap.phases.map((phase) => (
          <article className={styles.roadmapPhase} key={phase.slug}>
            <h3>{phase.title}</h3>
            <div className={styles.roadmapList}>
              {phase.items.map((item) => (
                <div className={styles.roadmapItem} key={item.title}>
                  <strong>{item.title}</strong>
                  <p>{item.summary}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
