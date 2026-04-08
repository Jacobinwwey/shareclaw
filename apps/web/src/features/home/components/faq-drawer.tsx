import type { PublicFaq } from "@shareclaw/content";

import styles from "../home-page.module.css";

type FaqDrawerProps = {
  faq: PublicFaq;
  open: boolean;
  onClose: () => void;
};

export function FaqDrawer({ faq, open, onClose }: FaqDrawerProps) {
  if (!open) {
    return null;
  }

  return (
    <div className={styles.drawerBackdrop} onClick={onClose}>
      <aside
        aria-labelledby="faq-drawer-title"
        aria-modal="true"
        className={styles.drawerPanel}
        role="dialog"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.drawerHeader}>
          <div>
            <span className={styles.eyebrow}>FAQ</span>
            <h2 id="faq-drawer-title">{faq.title}</h2>
            <p>
              The public shell keeps the first answers close to the homepage so
              the boundary stays visible while the product is still growing in.
            </p>
          </div>
          <button
            aria-label="Close FAQ drawer"
            className={styles.drawerClose}
            type="button"
            onClick={onClose}
          >
            ×
          </button>
        </div>

        <div className={styles.drawerBody}>
          <section className={styles.drawerSection}>
            <div className={styles.faqList}>
              {faq.items.map((item) => (
                <div className={styles.faqItem} key={item.question}>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
}
