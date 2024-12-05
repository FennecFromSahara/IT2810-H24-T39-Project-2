import { describe, it, expect, beforeEach, Mock } from "vitest";
import { vi } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { MemoryRouter } from "react-router-dom";
import FeaturedMovieCard from "@/components/cards/FeaturedMovieCard/FeaturedMovieCard";
import { useMovie } from "@/hooks/useMovie";

vi.mock("@/hooks/useMovie");

vi.mock("@/components/ui/carousel", () => ({
  Carousel: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  CarouselContent: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  CarouselItem: ({ children }: { children: React.ReactNode }) => (
    <div>{children}</div>
  ),
  CarouselPrevious: () => <button>Previous</button>,
  CarouselNext: () => <button>Next</button>,
}));

describe("FeaturedMovieCard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const baseMovie = {
    id: 1,
    title: "Test Movie",
    posterUrl: "http://example.com/poster.jpg",
    imdbRating: "7.5",
    plot: "A fascinating plot.",
    releaseYear: new Date("2020-01-01"),
  };

  it("renders loading state when movie details are still loading", () => {
    (useMovie as Mock).mockReturnValue({
      movie: null,
      loading: true,
      error: false,
    });

    render(
      <MemoryRouter>
        <FeaturedMovieCard movie={baseMovie} />
      </MemoryRouter>,
    );

    expect(screen.getByText(/Loading.../i)).toBeInTheDocument();
  });

  it("renders error state when there's an error fetching movie details", () => {
    (useMovie as Mock).mockReturnValue({
      movie: null,
      loading: false,
      error: true,
    });

    render(
      <MemoryRouter>
        <FeaturedMovieCard movie={baseMovie} />
      </MemoryRouter>,
    );

    expect(
      screen.getByText(/Error loading movie details./i),
    ).toBeInTheDocument();
  });
});
