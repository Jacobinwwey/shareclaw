export type RoadmapPhaseSlug = "now" | "next" | "later";

export interface PreviewListing {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly availability: string;
}

export interface PreviewListings {
  readonly eyebrow: string;
  readonly title: string;
  readonly summary: string;
  readonly listings: readonly PreviewListing[];
}

export interface RoadmapItem {
  readonly title: string;
  readonly summary: string;
}

export interface RoadmapPhase {
  readonly slug: RoadmapPhaseSlug;
  readonly title: string;
  readonly items: readonly RoadmapItem[];
}

export interface PublicRoadmap {
  readonly eyebrow: string;
  readonly title: string;
  readonly summary: string;
  readonly phases: readonly RoadmapPhase[];
}

export interface BoundarySection {
  readonly title: string;
  readonly body: readonly string[];
}

export interface PublicBoundary {
  readonly title: string;
  readonly summary: string;
  readonly sections: readonly BoundarySection[];
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface PublicFaq {
  readonly title: string;
  readonly items: readonly FaqItem[];
}
