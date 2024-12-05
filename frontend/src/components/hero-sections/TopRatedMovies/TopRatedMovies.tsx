import Hero from "@/components/layout/Hero";
import MovieCard from "@/components/cards/MovieCard/MovieCard";
import { useMovies } from "@/hooks/useMovies";
import useResponsiveLimit from "@/hooks/useResponsiveLimit";

interface TopRatedMoviesProps {
  /**
   * The genre to filter the movies by.
   */
  genre?: string;
}

/**
 * Component to display the top rated movies.
 */
export default function TopRatedMovies(props: TopRatedMoviesProps) {
  // Get the number of movies to display based on the window width
  const limit = useResponsiveLimit();

  const { movies, loading, error } = useMovies({
    limit: limit,
    sortBy: "imdbRating",
    sortOrder: "desc",
    genres: props.genre ? [props.genre] : undefined,
  });

  return (
    <Hero data-testid="top-rated-movies">
      <h1 className="text-2xl md:text-4xl font-bold my-4">
        Top Rated{props.genre ? ` ${props.genre}` : ""} Movies
      </h1>

      {loading && <p data-testid="top-rated-movies-loading">Loading...</p>}
      {error && (
        <p data-testid="top-rated-movies-error">
          Error loading movies: {error.message}
        </p>
      )}
      <div
        className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 py-4"
        data-testid="top-rated-movies-list"
      >
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            data-testid="top-rated-movie-card"
          />
        ))}
      </div>
    </Hero>
  );
}
