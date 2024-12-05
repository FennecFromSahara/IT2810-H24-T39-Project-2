import { render, screen } from "@testing-library/react";
import { vi, MockedFunction } from "vitest";
import "@testing-library/jest-dom";
import TopRatedMovies from "@/components/hero-sections/TopRatedMovies/TopRatedMovies";
import { useMovies } from "@/hooks/useMovies";
import { ApolloError } from "@apollo/client";

vi.mock("@/components/cards/MovieCard/MovieCard", () => ({
  default: vi.fn(() => <div>MovieCard</div>),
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

describe("TopRatedMovies", () => {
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

    render(<TopRatedMovies />);

    expect(screen.getByTestId("top-rated-movies-loading")).toBeInTheDocument();
  });

  it("renders error message when there's an error", async () => {
    (useMovies as MockedFunction<typeof useMovies>).mockReturnValue({
      movies: [],
      totalMovies: 0,
      loading: false,
      error: new ApolloError({ errorMessage: "Bad error" }),
    });

    render(<TopRatedMovies />);

    expect(screen.findByText("Error loading movies: Network error"));
  });

  it("displays the top-rated movies list", async () => {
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

    render(<TopRatedMovies />);

    const movieCards = screen.getAllByText("MovieCard");
    expect(movieCards).toHaveLength(mockMovies.length);
  });

  it("displays the correct genre in the title if provided", async () => {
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

    render(<TopRatedMovies genre="Action" />);

    expect(screen.getByText("Top Rated Action Movies")).toBeInTheDocument();
  });

  it("displays the default title if no genre is provided", async () => {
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

    render(<TopRatedMovies />);

    expect(screen.getByText("Top Rated Movies")).toBeInTheDocument();
  });
});
