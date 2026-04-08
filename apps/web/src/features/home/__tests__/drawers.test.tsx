import { fireEvent, render, screen } from "@testing-library/react";

import HomePage from "@/app/page";

describe("home page drawers", () => {
  it("opens and closes the boundary drawer", () => {
    render(<HomePage />);

    fireEvent.click(screen.getByRole("button", { name: "Boundary" }));

    expect(
      screen.getByRole("dialog", { name: "Public boundary" }),
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });

    expect(
      screen.queryByRole("dialog", { name: "Public boundary" }),
    ).not.toBeInTheDocument();
  });

  it("opens and closes the faq drawer", () => {
    render(<HomePage />);

    fireEvent.click(screen.getByRole("button", { name: "FAQ" }));

    expect(screen.getByRole("dialog", { name: "FAQ" })).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Close FAQ drawer" }));

    expect(
      screen.queryByRole("dialog", { name: "FAQ" }),
    ).not.toBeInTheDocument();
  });
});
