import Hero from "@/components/layout/Hero";
import MovieCard from "@/components/cards/MovieCard";
import { useMovies } from "@/hooks/useMovies";

export default function NewestMovies() {
  const { movies, loading, error } = useMovies({
    limit: 4,
    sortBy: "releaseYear",
    sortOrder: "desc",
  });

  return (
    <Hero data-testid="newest-movies">
      <h1 className="text-2xl md:text-4xl font-bold text-black my-4">
        New Movies
      </h1>

      {loading && <p data-testid="newest-movies-loading">Loading...</p>}
      {error && (
        <p data-testid="newest-movies-error">
          Error loading movies: {error.message}
        </p>
      )}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4"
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
