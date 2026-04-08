"use client";

import {
  getFaq,
  getPreviewListings,
  getPublicBoundary,
  getPublicRoadmap,
} from "@shareclaw/content";
import { useEffect, useState } from "react";

import { BoundaryDrawer } from "./components/boundary-drawer";
import { FaqDrawer } from "./components/faq-drawer";
import { HeroSection } from "./components/hero-section";
import { PreviewSection } from "./components/preview-section";
import { RoadmapSection } from "./components/roadmap-section";
import { TopNav } from "./components/top-nav";
import { TrustSection } from "./components/trust-section";
import { WhySection } from "./components/why-section";
import styles from "./home-page.module.css";

const previewListings = getPreviewListings();
const publicRoadmap = getPublicRoadmap();
const publicBoundary = getPublicBoundary();
const faq = getFaq();

type DrawerKey = "boundary" | "faq" | null;

export function HomePage() {
  const [openDrawer, setOpenDrawer] = useState<DrawerKey>(null);

  useEffect(() => {
    if (!openDrawer) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenDrawer(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [openDrawer]);

  return (
    <main className={styles.pageShell}>
      <div className={styles.pageFrame}>
        <TopNav
          onOpenBoundary={() => setOpenDrawer("boundary")}
          onOpenFaq={() => setOpenDrawer("faq")}
        />
        <HeroSection onOpenBoundary={() => setOpenDrawer("boundary")} />
        <WhySection />
        <PreviewSection previewListings={previewListings} />
        <RoadmapSection roadmap={publicRoadmap} />
        <TrustSection
          boundary={publicBoundary}
          onOpenBoundary={() => setOpenDrawer("boundary")}
          onOpenFaq={() => setOpenDrawer("faq")}
        />
      </div>

      <BoundaryDrawer
        boundary={publicBoundary}
        open={openDrawer === "boundary"}
        onClose={() => setOpenDrawer(null)}
      />
      <FaqDrawer
        faq={faq}
        open={openDrawer === "faq"}
        onClose={() => setOpenDrawer(null)}
      />
    </main>
  );
}
