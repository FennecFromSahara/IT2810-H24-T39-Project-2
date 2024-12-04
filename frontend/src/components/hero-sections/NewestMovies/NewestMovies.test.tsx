import { render, screen } from "@testing-library/react";
import { vi, MockedFunction } from "vitest";
import "@testing-library/jest-dom";
import NewestMovies from "@/components/hero-sections/NewestMovies/NewestMovies";
import { useMovies } from "@/hooks/useMovies";
import useResponsiveLimit from "@/hooks/useResponsiveLimit";
import { ApolloError } from "@apollo/client";

vi.mock("@/components/cards/MovieCard/MovieCard", () => ({
  default: vi.fn(() => <div>MovieCard</div>),
}));

vi.mock("@/hooks/useMovies");
vi.mock("@/hooks/useResponsiveLimit");

describe("NewestMovies", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders loading state", async () => {
    (useMovies as MockedFunction<typeof useMovies>).mockReturnValue({
      movies: [],
      totalMovies: 0,
      loading: true,
      error: undefined,
    });

    render(<NewestMovies />);

    expect(screen.getByTestId("newest-movies-loading")).toBeInTheDocument();
  });

  it("renders error message when theres an error", async () => {
    (useMovies as MockedFunction<typeof useMovies>).mockReturnValue({
      movies: [],
      totalMovies: 0,
      loading: false,
      error: new ApolloError({ errorMessage: "Bad error" }),
    });

    render(<NewestMovies />);

    expect(
      await screen.findByText("Error loading movies: Bad error"),
    ).toBeInTheDocument();
  });

  it("displays the newest movies list", async () => {
    const mockMovies = [
      {
        id: 1,
        title: "Movie 1",
        genre: "Action",
        releaseYear: new Date("2020-01-01"),
      },
      {
        id: 2,
        title: "Movie 2",
        genre: "Comedy",
        releaseYear: new Date("2020-01-01"),
      },
    ];

    (useMovies as MockedFunction<typeof useMovies>).mockReturnValue({
      movies: mockMovies,
      totalMovies: mockMovies.length,
      loading: false,
      error: undefined,
    });

    (
      useResponsiveLimit as MockedFunction<typeof useResponsiveLimit>
    ).mockReturnValue(10);

    render(<NewestMovies />);

    const movieCards = screen.getAllByText("MovieCard");
    expect(movieCards).toHaveLength(mockMovies.length);
  });

  it("displays the correct title", async () => {
    const mockMovies = [
      {
        id: 1,
        title: "Movie 1",
        genre: "Action",
        releaseYear: new Date("2020-01-01"),
      },
      {
        id: 2,
        title: "Movie 2",
        genre: "Comedy",
        releaseYear: new Date("2020-01-01"),
      },
    ];

    (useMovies as MockedFunction<typeof useMovies>).mockReturnValue({
      movies: mockMovies,
      totalMovies: mockMovies.length,
      loading: false,
      error: undefined,
    });

    (
      useResponsiveLimit as MockedFunction<typeof useResponsiveLimit>
    ).mockReturnValue(10);

    render(<NewestMovies />);

    expect(screen.getByText("New Movies")).toBeInTheDocument();
  });
});
