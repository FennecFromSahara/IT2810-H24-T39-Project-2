import Hero from "@/components/layout/Hero";
import MovieCard from "@/components/cards/MovieCard";
import { movies } from "../../../../backend/movies.ts";

const topRatedMovies = movies.sort((a, b) => b.rating - a.rating).slice(0, 4);

export default function TopRatedMovies() {
  return (
    <Hero>
      <h1>Top rated Movies</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
        {topRatedMovies.map((movie, index) => (
          <MovieCard
            key={index}
            posterUrl={movie.posterUrl}
            title={movie.title}
            rating={movie.rating}
          />
        ))}
      </div>
    </Hero>
  );
}
