import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import MovieCard from "./MovieCard";
import "@testing-library/jest-dom";
import { describe, it, expect } from "vitest";
import { Movie } from "@/lib/types";
import { ThemeProvider } from "@/components/theme-provider";

const mockMovie: Movie = {
  id: 1,
  title: "Inception",
  imdbRating: "8.8",
  posterUrl: "https://example.com/poster.jpg",
  releaseYear: new Date("2010-07-16"),
  duration: 148,
};

const mockMovieWithoutDetails: Movie = {
  id: 2,
  title: "No details movie",
  imdbRating: undefined,
  posterUrl: undefined,
  releaseYear: new Date("2022-01-01"),
  duration: undefined,
};

/**
 * Tests for moviecard component.
 * Tests that details are correct, link to moviepage, and handling of missing data.
 */
describe("MovieCard Component", () => {
  it("renders movie details correctly", () => {
    render(
      <MemoryRouter>
        <MovieCard movie={mockMovie} />
      </MemoryRouter>,
    );

    // Check movie details are rendered correctly
    expect(screen.getByText("Inception")).toBeInTheDocument();
    expect(screen.getByText("8.8/10")).toBeInTheDocument();
    expect(screen.getByText("16.07.2010")).toBeInTheDocument();
    expect(screen.getByText("148 minutes")).toBeInTheDocument();

    const image = screen.getByAltText("Inception Poster");
    expect(image).toBeInTheDocument();
    expect(image).toHaveAttribute("src", "https://example.com/poster.jpg");

    // Check if the link to the movie details page is correct
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/movies/1");
  });

  it("renders fallback details for missing data", () => {
    render(
      <MemoryRouter>
        <MovieCard movie={mockMovieWithoutDetails} />
      </MemoryRouter>,
    );

    expect(screen.getByText("No details movie")).toBeInTheDocument();
    expect(screen.getByText("01.01.2022")).toBeInTheDocument();
    expect(screen.getByText("Unknown Duration")).toBeInTheDocument();
    expect(screen.getByAltText("No details movie Poster")).toBeInTheDocument();
  });

  it("add attribute", () => {
    render(
      <MemoryRouter>
        <MovieCard movie={mockMovie} data-testid="movie-card" />
      </MemoryRouter>,
    );

    const card = screen.getByTestId("movie-card");
    expect(card).toBeInTheDocument();
  });

  it("snapshot", () => {
    const { asFragment } = render(
      <ThemeProvider defaultTheme="light">
        <MemoryRouter>
          <MovieCard movie={mockMovie} />
        </MemoryRouter>
      </ThemeProvider>,
    );

    expect(asFragment()).toMatchSnapshot();
  });
});
