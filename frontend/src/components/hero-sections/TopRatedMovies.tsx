import Hero from "@/components/layout/Hero";
import MovieCard from "@/components/cards/MovieCard";
import { Movie } from "@/lib/types";

export default function TopRatedMovies({ movies }: { movies: Movie[] }) {
  return (
    <Hero className="bg-white">
      <h1 className="text-2xl md:text-4xl font-bold text-black my-4">
        Top rated Movies
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4">
        {movies.map((movie) => (
          <MovieCard movie={movie} />
        ))}
      </div>
    </Hero>
  );
}
