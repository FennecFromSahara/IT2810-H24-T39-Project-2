import { render, screen, fireEvent } from "@testing-library/react";
import DiscoverPagination from "./DiscoverPagination";
import "@testing-library/jest-dom";
import { describe, it, vi, expect } from "vitest";

/**
 * Tests for discoverpagination component.
 * Tests that the pagination is rendered correctly and that the correct functions are called when buttons are clicked.
 * Tests that the previous button is disabled on the first page, and the next button is disabled on the last page.
 */

describe("DiscoverPagination Component", () => {
  const setPagination = {
    prevPage: vi.fn(),
    nextPage: vi.fn(),
    setPage: vi.fn(),
  };

  const renderComponent = (currentPage: number, totalPages: number) => {
    render(
      <DiscoverPagination
        pageState={{ currentPage }}
        setPagination={setPagination}
        totalPages={totalPages}
      />,
    );
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  // Needed to avoid errors when running tests
  beforeAll(() => {
    window.scrollTo = vi.fn();
  });
  afterAll(() => {
    vi.restoreAllMocks();
  });
  // --

  it("renders correctly with default props", () => {
    renderComponent(3, 10);

    // Check first,last,curr page are shown
    expect(screen.getByText("1")).toBeInTheDocument();
    expect(screen.getByText("3")).toBeInTheDocument();
    expect(screen.getByText("10")).toBeInTheDocument();
  });

  it("calls prevPage when previous button is clicked", () => {
    renderComponent(3, 10);

    const prevButton = screen.getByText("Previous");
    fireEvent.click(prevButton);

    expect(setPagination.prevPage).toHaveBeenCalledTimes(1);
  });

  it("calls nextPage when next button is clicked", () => {
    renderComponent(3, 10);

    const nextButton = screen.getByText("Next");
    fireEvent.click(nextButton);

    expect(setPagination.nextPage).toHaveBeenCalledTimes(1);
  });

  it("calls setPage when a specific page is clicked", () => {
    renderComponent(3, 10);

    const pageButton = screen.getByText("5");
    fireEvent.click(pageButton);

    expect(setPagination.setPage).toHaveBeenCalledWith(5);
  });

  it("disables previous button on the first page", () => {
    renderComponent(1, 10);

    const prevButton = screen.getByText("Previous");
    fireEvent.click(prevButton);
    expect(setPagination.prevPage).not.toHaveBeenCalled();
  });

  it("disables next button on the last page", () => {
    renderComponent(10, 10);

    const nextButton = screen.getByText("Next");
    fireEvent.click(nextButton);
    expect(setPagination.nextPage).not.toHaveBeenCalled();
  });

  it("snapshot", () => {
    const { asFragment } = render(
      <DiscoverPagination
        pageState={{ currentPage: 3 }}
        setPagination={setPagination}
        totalPages={10}
      />,
    );

    expect(asFragment()).toMatchSnapshot();
  });
});
