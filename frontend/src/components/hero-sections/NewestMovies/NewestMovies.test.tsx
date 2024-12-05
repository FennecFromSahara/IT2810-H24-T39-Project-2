import { render, screen } from "@testing-library/react";
import { vi, MockedFunction } from "vitest";
import "@testing-library/jest-dom";
import NewestMovies from "@/components/hero-sections/NewestMovies/NewestMovies";
import { useMovies } from "@/hooks/useMovies";

import { ApolloError } from "@apollo/client";

vi.mock("@/components/cards/MovieCard/MovieCard", () => ({
  default: vi.fn(() => <div>MovieCard</div>),
}));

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

vi.mock("@/hooks/useMovies");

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

    const r = render(<NewestMovies />);
    console.log(r.container.innerHTML);
    expect(screen.getByText("Loading...")).toBeInTheDocument();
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
      {
        id: 3,
        title: "Movie 3",
        genre: "Drama",
        releaseYear: new Date("2020-01-01"),
      },
      {
        id: 4,
        title: "Movie 4",
        genre: "Action",
        releaseYear: new Date("2020-01-01"),
      },
    ];

    (useMovies as MockedFunction<typeof useMovies>).mockReturnValue({
      movies: mockMovies,
      totalMovies: mockMovies.length,
      loading: false,
      error: undefined,
    });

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
      {
        id: 3,
        title: "Movie 3",
        genre: "Drama",
        releaseYear: new Date("2020-01-01"),
      },
      {
        id: 4,
        title: "Movie 4",
        genre: "Action",
        releaseYear: new Date("2020-01-01"),
      },
    ];

    (useMovies as MockedFunction<typeof useMovies>).mockReturnValue({
      movies: mockMovies,
      totalMovies: mockMovies.length,
      loading: false,
      error: undefined,
    });

    render(<NewestMovies />);

    expect(screen.getByText("New Movies")).toBeInTheDocument();
  });
});
