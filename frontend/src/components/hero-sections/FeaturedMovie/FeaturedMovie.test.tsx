import { render, screen } from "@testing-library/react";
import { vi, MockedFunction } from "vitest";
import "@testing-library/jest-dom";
import FeaturedMovie from "@/components/hero-sections/FeaturedMovie/FeaturedMovie";
import { useMovies } from "@/hooks/useMovies";
import { MemoryRouter } from "react-router-dom";
import { ApolloError } from "@apollo/client";

vi.mock("@/components/layout/Hero", () => ({
  default: vi.fn(({ children }) => <div>{children}</div>),
}));

vi.mock("@/hooks/useMovies");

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

describe("FeaturedMovie", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders loading state", () => {
    (useMovies as MockedFunction<typeof useMovies>).mockReturnValue({
      movies: [],
      totalMovies: 0,
      loading: true,
      error: undefined,
    });

    render(
      <MemoryRouter>
        <FeaturedMovie />
      </MemoryRouter>,
    );

    expect(screen.getByTestId("featured-movie-loading")).toBeInTheDocument();
  });

  it("renders error message when there's an error", () => {
    (useMovies as MockedFunction<typeof useMovies>).mockReturnValue({
      movies: [],
      totalMovies: 0,
      loading: false,
      error: new ApolloError({ errorMessage: "Bad error" }),
    });

    render(
      <MemoryRouter>
        <FeaturedMovie />
      </MemoryRouter>,
    );

    expect(
      screen.getByText("Error loading movies: Bad error"),
    ).toBeInTheDocument();
  });
});
