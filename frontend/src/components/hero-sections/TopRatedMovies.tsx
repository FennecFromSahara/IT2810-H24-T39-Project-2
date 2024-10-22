import Hero from "@/components/layout/Hero";
import MovieCard from "@/components/cards/MovieCard";
import { useMovies } from "@/hooks/useMovies";

export default function TopRatedMovies() {
  const { movies, loading, error } = useMovies({
    limit: 4,
    sortBy: "imdbRating",
    sortOrder: "desc",
  });

  return (
    <Hero className="bg-white">
      <h1 className="text-2xl md:text-4xl font-bold text-black my-4">
        Top rated Movies
      </h1>

      {loading && <p>Loading...</p>}
      {error && <p>Error loading movies: {error.message}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </Hero>
  );
}
