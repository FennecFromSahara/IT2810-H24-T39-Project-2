import { render, screen } from "@testing-library/react";
import { vi, MockedFunction } from "vitest";
import "@testing-library/jest-dom";
import FeaturedMovie from "@/components/hero-sections/FeaturedMovie/FeaturedMovie";
import { useMovies } from "@/hooks/useMovies";
import { MemoryRouter } from "react-router-dom";
import { ApolloError } from "@apollo/client";

// Mock components and hooks
vi.mock("@/components/layout/Hero", () => ({
  default: vi.fn(({ children }) => <div>{children}</div>),
}));

vi.mock("@/hooks/useMovies");

describe("FeaturedMovie", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders loading state", () => {
    // Mocking the useMovies hook to return loading state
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
    // Mocking the useMovies hook to simulate an error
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

    expect(screen.getByTestId("featured-movie-error")).toHaveTextContent(
      "Error loading movie: Bad error",
    );
  });

  it("renders 'No movie found' when no movie is returned", () => {
    (useMovies as MockedFunction<typeof useMovies>).mockReturnValue({
      movies: [],
      totalMovies: 0,
      loading: false,
      error: undefined,
    });

    render(
      <MemoryRouter>
        <FeaturedMovie />
      </MemoryRouter>,
    );

    expect(screen.getByTestId("featured-movie-none")).toHaveTextContent(
      "No movie found",
    );
  });

  it("renders the featured movie when data is available", () => {
    const mockMovies = [
      {
        id: 1,
        title: "Movie 1",
        genre: "Action",
        plot: "This is the plot of the movie.",
        releaseYear: new Date("2020-01-01"),
      },
    ];

    (useMovies as MockedFunction<typeof useMovies>).mockReturnValue({
      movies: mockMovies,
      totalMovies: mockMovies.length,
      loading: false,
      error: undefined,
    });

    render(
      <MemoryRouter>
        <FeaturedMovie />
      </MemoryRouter>,
    );

    expect(screen.getByTestId("featured-movie-title")).toHaveTextContent(
      mockMovies[0].title,
    );

    expect(screen.getByTestId("featured-movie-plot")).toHaveTextContent(
      mockMovies[0].plot,
    );

    const readMoreLink = screen.getByTestId("featured-movie-read-more");
    expect(readMoreLink).toHaveAttribute("href", `/movies/${mockMovies[0].id}`);
  });
});
