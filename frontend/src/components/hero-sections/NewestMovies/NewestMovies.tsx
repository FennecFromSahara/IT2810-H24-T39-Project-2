import Hero from "@/components/layout/Hero";
import MovieCard from "@/components/cards/MovieCard/MovieCard";
import { useMovies } from "@/hooks/useMovies";
import useResponsiveLimit from "@/hooks/useResponsiveLimit";

/**
 * Component to display the newest movies.
 */
export default function NewestMovies() {
  // Get the number of movies to display based on the window width
  const limit = useResponsiveLimit();

  const { movies, loading, error } = useMovies({
    limit: limit,
    sortBy: "releaseYear",
    sortOrder: "desc",
  });

  return (
    <Hero data-testid="newest-movies">
      <h1 className="text-2xl md:text-4xl font-bold my-4">New Movies</h1>

      {loading && <p data-testid="newest-movies-loading">Loading...</p>}
      {error && (
        <p data-testid="newest-movies-error">
          Error loading movies: {error.message}
        </p>
      )}
      <div
        className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 py-4"
        data-testid="newest-movies-list"
      >
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            data-testid="newest-movie-card"
          />
        ))}
      </div>
    </Hero>
  );
}
