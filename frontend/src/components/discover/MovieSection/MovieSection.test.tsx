import { render, screen } from "@testing-library/react";
import { vi, MockedFunction } from "vitest";
import MovieSection from "./MovieSection";
import "@testing-library/jest-dom";
import useIMDBStore, { IMDBStore } from "@/lib/store/IMDBStore";
import { useMovies } from "@/hooks/useMovies";
import { MemoryRouter } from "react-router-dom";
import { ApolloError } from "@apollo/client";

// Mock dependencies
vi.mock("../../../lib/store/IMDBStore", () => ({
  __esModule: true,
  default: vi.fn(),
}));

vi.mock("@/hooks/useMovies", () => ({
  useMovies: vi.fn(),
}));

const mockSetPagination = {
  prevPage: vi.fn(),
  nextPage: vi.fn(),
  setPage: vi.fn(),
};

const mockStore = {
  searchParameters: {
    title: "",
    genres: [],
    sortby: "+title",
    startYear: 2000,
    endYear: 2023,
  },
  discoverPagination: { currentPage: 1 },
  setDiscoverPagination: mockSetPagination,
};

/**
 * Tests for MovieSection component.
 * Tests that the component displays loading, error, no movies found, and movies correctly.
 * Tests that the pagination is rendered correctly.
 */

describe("MovieSection Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (useIMDBStore as jest.MockedFunction<typeof useIMDBStore>).mockReturnValue(
      mockStore as unknown as IMDBStore,
    );
  });

  it("displays loading state", () => {
    (useMovies as MockedFunction<typeof useMovies>).mockReturnValue({
      loading: true,
      movies: [],
      totalMovies: 0,
      error: undefined,
    });

    render(
      <MemoryRouter>
        <MovieSection />
      </MemoryRouter>,
    );

    expect(screen.getByText("Loading movies...")).toBeInTheDocument();
  });

  it("displays error state", () => {
    const error = new Error("Failed to fetch movies");
    (useMovies as MockedFunction<typeof useMovies>).mockReturnValue({
      loading: false,
      movies: [],
      totalMovies: 0,
      error: new ApolloError({ errorMessage: "Failed to fetch movies" }),
    });

    render(
      <MemoryRouter>
        <MovieSection />
      </MemoryRouter>,
    );

    expect(
      screen.getByText(`Error loading movies: ${error.message}`),
    ).toBeInTheDocument();
  });

  it("displays no movies found message", () => {
    (useMovies as MockedFunction<typeof useMovies>).mockReturnValue({
      loading: false,
      movies: [],
      totalMovies: 0,
      error: undefined,
    });

    render(
      <MemoryRouter>
        <MovieSection />
      </MemoryRouter>,
    );

    expect(
      screen.getByText(
        "No movies found with the current filters. Please try different options.",
      ),
    ).toBeInTheDocument();
  });

  it("displays movies as cards", () => {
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
      loading: false,
      movies: mockMovies,
      totalMovies: 2,
      error: undefined,
    });

    render(
      <MemoryRouter>
        <MovieSection />
      </MemoryRouter>,
    );

    expect(screen.getByText("2 results")).toBeInTheDocument();
    mockMovies.forEach((movie) => {
      expect(screen.getByText(movie.title)).toBeInTheDocument();
    });
  });

  it("renders pagination with correct props", () => {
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
      loading: false,
      movies: mockMovies,
      totalMovies: 2,
      error: undefined,
    });

    render(
      <MemoryRouter>
        <MovieSection />
      </MemoryRouter>,
    );

    expect(screen.getByText("2 results")).toBeInTheDocument();
    expect(screen.getByRole("navigation")).toBeInTheDocument();
  });
});
