import { render, screen } from "@testing-library/react";

import HomePage from "@/app/page";
import {
  getPreviewListings,
  getPublicRoadmap,
  loadPreviewListings,
  loadPublicRoadmap,
} from "@shareclaw/content";

const forbiddenCopyPatterns = [
  /placeholder/i,
  /\btbd\b/i,
  /sharelife-private/i,
  /internal research/i,
];

function collectStrings(value: unknown): string[] {
  if (typeof value === "string") {
    return [value];
  }

  if (Array.isArray(value)) {
    return value.flatMap((item) => collectStrings(item));
  }

  if (value && typeof value === "object") {
    return Object.values(value).flatMap((item) => collectStrings(item));
  }

  return [];
}

describe("home page preview and roadmap contract", () => {
  it("fails fast when public content does not match the shared contract", () => {
    expect(() =>
      loadPublicRoadmap({
        eyebrow: "Roadmap",
        title: "Broken roadmap",
        summary: "This should fail before the app tries to render it.",
        phases: [],
      }),
    ).toThrow("roadmap.phases must not be empty.");

    expect(() =>
      loadPreviewListings({
        eyebrow: "Preview",
        title: "Broken preview",
        summary: "This should fail before the app tries to render it.",
        listings: [
          {
            slug: "broken-preview",
            title: "",
            description: "Missing a title should be rejected.",
            availability: "Draft",
          },
        ],
      }),
    ).toThrow("preview.listings[0].title must not be empty.");
  });

  it("renders public preview and roadmap content from the shared content package", () => {
    const previewListings = getPreviewListings();
    const publicRoadmap = getPublicRoadmap();
    const publicCopy = collectStrings({
      previewListings,
      publicRoadmap,
    });

    expect(previewListings.listings.length).toBeGreaterThan(0);
    expect(publicRoadmap.phases.length).toBeGreaterThan(0);

    for (const pattern of forbiddenCopyPatterns) {
      expect(publicCopy.some((entry) => pattern.test(entry))).toBe(false);
    }

    render(<HomePage />);

    for (const listing of previewListings.listings) {
      expect(screen.getByText(listing.title)).toBeInTheDocument();
    }

    for (const phase of publicRoadmap.phases) {
      expect(
        screen.getByRole("heading", {
          name: phase.title,
        }),
      ).toBeInTheDocument();
    }
  });
});
