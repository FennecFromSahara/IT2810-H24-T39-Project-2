import Hero from "@/components/layout/Hero";
import MovieCard from "@/components/cards/MovieCard";
import { movies } from "../../../../backend/src/data/movies";

const topRatedMovies = movies.sort((a, b) => b.rating - a.rating).slice(0, 4);

export default function TopRatedMovies() {
  return (
    <Hero className="bg-white">
      <h1 className="text-2xl md:text-4xl font-bold text-black my-4">
        Top rated Movies
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4">
        {topRatedMovies.map((movie, index) => (
          <MovieCard
            key={index}
            id={movie.id}
            posterUrl={movie.posterUrl}
            title={movie.title}
            rating={movie.rating}
          />
        ))}
      </div>
    </Hero>
  );
}
