import Hero from "@/components/layout/Hero";
import { useMovies } from "@/hooks/useMovies";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../../ui/button";

/**
 * Component that displays the featured movie on the home page
 */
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
      {(movie === null || movies.length < 1) && (
        <p data-testid="featured-movie-none">No movie found</p>
      )}
      {movie && (
        <Hero
          data-testid="featured-movie"
          backgroundImage={movie.posterUrl}
          className="h-[70vh] flex items-end md:pb-24"
        >
          <div className="container">
            <h1
              data-testid="featured-movie-title"
              className="text-4xl md:text-6xl font-bold mb-4"
            >
              {movie.title}
            </h1>
            <p
              data-testid="featured-movie-plot"
              className="text-xl mb-6 max-w-2xl"
            >
              {movie.plot}
            </p>
            <Button size="lg" asChild>
              <Link
                data-testid="featured-movie-read-more"
                to={`/movies/${movie.id}`}
              >
                Read More
                <ChevronRight />
              </Link>
            </Button>
          </div>
        </Hero>
      )}
    </>
  );
}
