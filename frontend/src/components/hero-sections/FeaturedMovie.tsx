import Hero from "@/components/layout/Hero";
import { useMovies } from "@/hooks/useMovies";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function FeaturedMovie() {
  const { movies, loading, error } = useMovies({
    limit: 1,
    sortBy: "imdbRating",
    sortOrder: "desc",
  });

  const movie = movies[0];

  return (
    <>
      {loading && <p data-testid="featured-movie-loading">Loading...</p>}
      {error && (
        <p data-testid="featured-movie-error">
          Error loading movie: {error.message}
        </p>
      )}
      {movie === null && (
        <p data-testid="featured-movie-none">No movie found</p>
      )}
      {movie && (
        <Hero
          data-testid="featured-movie"
          backgroundImage={movie.posterUrl}
          className="h-[70vh] w-full flex items-end bg-gray-100 md:pb-24 bg-no-repeat bg-cover bg-center"
        >
          <div className="container">
            <h1
              data-testid="featured-movie-title"
              className="text-4xl md:text-6xl font-bold text-black mb-4"
            >
              {movie.title}
            </h1>
            <p
              data-testid="featured-movie-plot"
              className="text-xl text-gray-500 mb-6 max-w-2xl"
            >
              {movie.plot}
            </p>
            <Link
              data-testid="featured-movie-read-more"
              to={`/movies/${movie.id}`}
              className="inline-flex items-center bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition duration-300"
            >
              Read More
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </Hero>
      )}
    </>
  );
}
