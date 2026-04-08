import faqSource from "./faq.json";
import previewListingsSource from "./preview-listings.json";
import publicBoundarySource from "./public-boundary.json";
import publicRoadmapSource from "./public-roadmap.json";

import type {
  BoundarySection,
  FaqItem,
  PreviewListing,
  PreviewListings,
  PublicBoundary,
  PublicFaq,
  PublicRoadmap,
  RoadmapItem,
  RoadmapPhase,
  RoadmapPhaseSlug,
} from "./types";

const FORBIDDEN_COPY_PATTERNS = [
  /sharelife-private/i,
  /internal research/i,
  /placeholder/i,
  /\btbd\b/i,
  /\btodo\b/i,
  /lorem ipsum/i,
];

const ROADMAP_PHASE_ORDER: readonly RoadmapPhaseSlug[] = ["now", "next", "later"];

function asRecord(value: unknown, path: string): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(`${path} must be an object.`);
  }

  return value as Record<string, unknown>;
}

function asArray(value: unknown, path: string): unknown[] {
  if (!Array.isArray(value)) {
    throw new Error(`${path} must be an array.`);
  }

  if (value.length === 0) {
    throw new Error(`${path} must not be empty.`);
  }

  return value;
}

function asString(value: unknown, path: string): string {
  if (typeof value !== "string") {
    throw new Error(`${path} must be a string.`);
  }

  const normalizedValue = value.trim();

  if (!normalizedValue) {
    throw new Error(`${path} must not be empty.`);
  }

  for (const pattern of FORBIDDEN_COPY_PATTERNS) {
    if (pattern.test(normalizedValue)) {
      throw new Error(`${path} contains copy that does not belong in the public content package.`);
    }
  }

  return normalizedValue;
}

function asSlug(value: unknown, path: string): string {
  const slug = asString(value, path).toLowerCase();

  if (!/^[a-z0-9-]+$/.test(slug)) {
    throw new Error(`${path} must use lowercase letters, numbers, or dashes.`);
  }

  return slug;
}

function assertUniqueStrings(values: readonly string[], path: string): void {
  if (new Set(values).size !== values.length) {
    throw new Error(`${path} must not contain duplicates.`);
  }
}

function normalizePreviewListing(value: unknown, index: number): PreviewListing {
  const record = asRecord(value, `preview.listings[${index}]`);

  return {
    slug: asSlug(record.slug, `preview.listings[${index}].slug`),
    title: asString(record.title, `preview.listings[${index}].title`),
    description: asString(record.description, `preview.listings[${index}].description`),
    availability: asString(record.availability, `preview.listings[${index}].availability`),
  };
}

function normalizeRoadmapItem(value: unknown, phaseSlug: RoadmapPhaseSlug, index: number): RoadmapItem {
  const record = asRecord(value, `roadmap.phases.${phaseSlug}.items[${index}]`);

  return {
    title: asString(record.title, `roadmap.phases.${phaseSlug}.items[${index}].title`),
    summary: asString(record.summary, `roadmap.phases.${phaseSlug}.items[${index}].summary`),
  };
}

function normalizeRoadmapPhase(value: unknown, index: number): RoadmapPhase {
  const record = asRecord(value, `roadmap.phases[${index}]`);
  const slug = asSlug(record.slug, `roadmap.phases[${index}].slug`) as RoadmapPhaseSlug;

  if (!ROADMAP_PHASE_ORDER.includes(slug)) {
    throw new Error(`roadmap.phases[${index}].slug must be one of: ${ROADMAP_PHASE_ORDER.join(", ")}.`);
  }

  const items = asArray(record.items, `roadmap.phases[${index}].items`).map((item, itemIndex) =>
    normalizeRoadmapItem(item, slug, itemIndex),
  );

  return {
    slug,
    title: asString(record.title, `roadmap.phases[${index}].title`),
    items,
  };
}

function normalizeBoundarySection(value: unknown, index: number): BoundarySection {
  const record = asRecord(value, `publicBoundary.sections[${index}]`);

  return {
    title: asString(record.title, `publicBoundary.sections[${index}].title`),
    body: asArray(record.body, `publicBoundary.sections[${index}].body`).map((entry, bodyIndex) =>
      asString(entry, `publicBoundary.sections[${index}].body[${bodyIndex}]`),
    ),
  };
}

function normalizeFaqItem(value: unknown, index: number): FaqItem {
  const record = asRecord(value, `faq.items[${index}]`);

  return {
    question: asString(record.question, `faq.items[${index}].question`),
    answer: asString(record.answer, `faq.items[${index}].answer`),
  };
}

export function loadPreviewListings(source: unknown = previewListingsSource): PreviewListings {
  const record = asRecord(source, "preview");
  const listings = asArray(record.listings, "preview.listings").map((entry, index) =>
    normalizePreviewListing(entry, index),
  );

  assertUniqueStrings(
    listings.map((listing) => listing.slug),
    "preview.listings.slug",
  );

  return {
    eyebrow: asString(record.eyebrow, "preview.eyebrow"),
    title: asString(record.title, "preview.title"),
    summary: asString(record.summary, "preview.summary"),
    listings,
  };
}

export function loadPublicRoadmap(source: unknown = publicRoadmapSource): PublicRoadmap {
  const record = asRecord(source, "roadmap");
  const phases = asArray(record.phases, "roadmap.phases").map((entry, index) =>
    normalizeRoadmapPhase(entry, index),
  );

  assertUniqueStrings(
    phases.map((phase) => phase.slug),
    "roadmap.phases.slug",
  );

  if (phases.length !== ROADMAP_PHASE_ORDER.length) {
    throw new Error(`roadmap.phases must contain exactly ${ROADMAP_PHASE_ORDER.length} phases.`);
  }

  const orderedPhases = ROADMAP_PHASE_ORDER.map((slug) => {
    const phase = phases.find((entry) => entry.slug === slug);

    if (!phase) {
      throw new Error(`roadmap.phases is missing the "${slug}" phase.`);
    }

    return phase;
  });

  return {
    eyebrow: asString(record.eyebrow, "roadmap.eyebrow"),
    title: asString(record.title, "roadmap.title"),
    summary: asString(record.summary, "roadmap.summary"),
    phases: orderedPhases,
  };
}

export function loadPublicBoundary(source: unknown = publicBoundarySource): PublicBoundary {
  const record = asRecord(source, "publicBoundary");

  return {
    title: asString(record.title, "publicBoundary.title"),
    summary: asString(record.summary, "publicBoundary.summary"),
    sections: asArray(record.sections, "publicBoundary.sections").map((section, index) =>
      normalizeBoundarySection(section, index),
    ),
  };
}

export function loadFaq(source: unknown = faqSource): PublicFaq {
  const record = asRecord(source, "faq");

  return {
    title: asString(record.title, "faq.title"),
    items: asArray(record.items, "faq.items").map((entry, index) =>
      normalizeFaqItem(entry, index),
    ),
  };
}

export function getPreviewListings(): PreviewListings {
  return loadPreviewListings();
}

export function getPublicRoadmap(): PublicRoadmap {
  return loadPublicRoadmap();
}

export function getPublicBoundary(): PublicBoundary {
  return loadPublicBoundary();
}

export function getFaq(): PublicFaq {
  return loadFaq();
}
