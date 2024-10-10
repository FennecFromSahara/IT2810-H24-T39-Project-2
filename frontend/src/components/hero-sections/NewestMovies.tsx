import Hero from "@/components/layout/Hero";
import MovieCard from "@/components/cards/MovieCard";
import { movies } from "../../../../backend/src/data/movies";

const newestMovies = movies
  .sort(
    (a, b) =>
      new Date(b.releaseDate).getTime() - new Date(a.releaseDate).getTime(),
  )
  .slice(0, 4);

export default function NewestMovies() {
  return (
    <Hero>
      <h1 className="text-2xl md:text-4xl font-bold text-black my-4">
        New Movies
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4">
        {newestMovies.map((movie, index) => (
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
