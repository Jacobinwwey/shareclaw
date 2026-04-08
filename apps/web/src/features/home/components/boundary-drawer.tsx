import type { PublicBoundary } from "@shareclaw/content";

import styles from "../home-page.module.css";

type BoundaryDrawerProps = {
  boundary: PublicBoundary;
  open: boolean;
  onClose: () => void;
};

export function BoundaryDrawer({
  boundary,
  open,
  onClose,
}: BoundaryDrawerProps) {
  if (!open) {
    return null;
  }

  return (
    <div className={styles.drawerBackdrop} onClick={onClose}>
      <aside
        aria-labelledby="boundary-drawer-title"
        aria-modal="true"
        className={styles.drawerPanel}
        role="dialog"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.drawerHeader}>
          <div>
            <span className={styles.eyebrow}>Boundary</span>
            <h2 id="boundary-drawer-title">{boundary.title}</h2>
            <p>{boundary.summary}</p>
          </div>
          <button
            aria-label="Close boundary drawer"
            className={styles.drawerClose}
            type="button"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className={styles.drawerBody}>
          {boundary.sections.map((section) => (
            <section className={styles.drawerSection} key={section.title}>
              <h3>{section.title}</h3>
              <ul className={styles.boundaryList}>
                {section.body.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </aside>
    </div>
  );
}
