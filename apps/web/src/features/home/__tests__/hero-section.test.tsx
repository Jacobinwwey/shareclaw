import { render, screen } from "@testing-library/react";

import HomePage from "@/app/page";

describe("home page hero", () => {
  it("renders the approved product-shell hero and primary in-page navigation", () => {
    render(<HomePage />);

    expect(
      screen.getByRole("heading", {
        name: "Choose the Right Runtime. Deploy with Less Friction.",
      }),
    ).toBeInTheDocument();

    expect(screen.getByRole("link", { name: "Preview" })).toHaveAttribute(
      "href",
      "#preview",
    );
    expect(screen.getByRole("link", { name: "Roadmap" })).toHaveAttribute(
      "href",
      "#roadmap",
    );
  });
});
