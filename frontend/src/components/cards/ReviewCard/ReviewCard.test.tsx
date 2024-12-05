import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ReviewCard from "./ReviewCard";
import "@testing-library/jest-dom";
import { describe, it, expect, vi } from "vitest";

const deleteReviewMock = vi.fn();

vi.mock("@/hooks/useReview", () => ({
  useDeleteReview: () => ({
    deleteReview: deleteReviewMock,
  }),
}));

const mockReview = {
  id: 1,
  user: { username: "man1" },
  movie: { id: 2, title: "Inception" },
  rating: 8,
  review: "Amazing movie with great performances.",
  reviewDate: "2023-10-25",
};

/**
 * Tests for reviewcard component.
 * Tests that review details are shown correctly, and that the delete button is shown for the correct user.
 * Tests that the delete button works correctly, and that the error message is shown if deletion fails.
 */

describe("ReviewCard Component", () => {
  const refetch = vi.fn();
  const resetPage = vi.fn();

  beforeEach(() => {
    deleteReviewMock.mockClear();
    refetch.mockClear();
    resetPage.mockClear();
  });

  it("renders review details correctly with movie title header", () => {
    render(
      <MemoryRouter>
        <ReviewCard
          review={mockReview}
          username="man2"
          header="title"
          refetch={refetch}
          resetPage={resetPage}
        />
      </MemoryRouter>,
    );

    // Check if the movie title is rendered as a link
    const movieTitleLink = screen.getByRole("link", { name: "Inception" });
    expect(movieTitleLink).toBeInTheDocument();
    expect(movieTitleLink).toHaveAttribute("href", "/movies/2");

    // Check that the data is rendered
    expect(screen.getByText("8/10")).toBeInTheDocument();
    expect(
      screen.getByText("Amazing movie with great performances."),
    ).toBeInTheDocument();
    expect(
      screen.getByText(new Date("10-25-2023").toLocaleDateString()),
    ).toBeInTheDocument();
  });

  it("renders review details correctly with username header", () => {
    render(
      <MemoryRouter>
        <ReviewCard
          review={mockReview}
          username="man1"
          header="username"
          refetch={refetch}
          resetPage={resetPage}
        />
      </MemoryRouter>,
    );

    // Check if the reviewer's username is rendered
    expect(screen.getByText("man1")).toBeInTheDocument();
  });

  it("shows delete button for reviews made by own account", () => {
    render(
      <MemoryRouter>
        <ReviewCard
          review={mockReview}
          username="man1"
          header="username"
          refetch={refetch}
          resetPage={resetPage}
        />
      </MemoryRouter>,
    );

    const deleteButton = screen.getByRole("button", { name: "Delete review" });
    expect(deleteButton).toBeInTheDocument();
  });

  it("does not show delete button for other users reviews", () => {
    render(
      <MemoryRouter>
        <ReviewCard
          review={mockReview}
          username="man2"
          header="username"
          refetch={refetch}
          resetPage={resetPage}
        />
      </MemoryRouter>,
    );

    expect(screen.queryByRole("button", { name: "Delete review" })).toBeNull();
  });

  it("handles review deletion successfully", async () => {
    render(
      <MemoryRouter>
        <ReviewCard
          review={mockReview}
          username="man1"
          header="username"
          refetch={refetch}
          resetPage={resetPage}
        />
      </MemoryRouter>,
    );

    const deleteButton = screen.getByRole("button", { name: "Delete review" });
    fireEvent.click(deleteButton);

    await waitFor(() => {
      expect(deleteReviewMock).toHaveBeenCalledWith({ variables: { id: 1 } });
      expect(resetPage).toHaveBeenCalled();
      expect(refetch).toHaveBeenCalled();
    });
  });

  it("check error message if review fails to delete", async () => {
    deleteReviewMock.mockRejectedValueOnce(new Error("Deletion failed"));

    render(
      <MemoryRouter>
        <ReviewCard
          review={mockReview}
          username="man1"
          header="username"
          refetch={refetch}
          resetPage={resetPage}
        />
      </MemoryRouter>,
    );

    const deleteButton = screen.getByRole("button", { name: "Delete review" });
    fireEvent.click(deleteButton);

    await waitFor(() => {
      expect(screen.getByText("Failed to delete review")).toBeInTheDocument();
    });
  });

  it("snapshot", () => {
    const { asFragment } = render(
      <MemoryRouter>
        <ReviewCard
          review={mockReview}
          username="man1"
          header="username"
          refetch={refetch}
          resetPage={resetPage}
        />
      </MemoryRouter>,
    );

    expect(asFragment()).toMatchSnapshot();
  });
});
