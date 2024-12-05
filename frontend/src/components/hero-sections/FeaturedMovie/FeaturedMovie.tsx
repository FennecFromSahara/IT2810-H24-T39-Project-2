import { useRef } from "react";
import { useMovies } from "@/hooks/useMovies";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import FeaturedMovieItem from "@/components/cards/FeaturedMovieCard/FeaturedMovieCard";

/**
 * Component that displays the featured movies on the home page
 */
export default function FeaturedMovie() {
  const { movies, loading, error } = useMovies({
    limit: 5,
    sortBy: "imdbRating",
    sortOrder: "desc",
  });

  const autoplay = useRef(Autoplay({ delay: 5000, stopOnInteraction: true }));

  return (
    <>
      {/* Loading State */}
      {loading && (
        <p
          data-testid="featured-movie-loading"
          className="text-center my-8 text-white"
        >
          Loading...
        </p>
      )}

      {/* Error State */}
      {error && (
        <p
          data-testid="featured-movie-error"
          className="text-center text-red-500 my-8"
        >
          Error loading movies: {error.message}
        </p>
      )}

      {/* No Movies Found */}
      {!loading && !error && (!movies || movies.length < 1) && (
        <p
          data-testid="featured-movie-none"
          className="text-center my-8 text-white"
        >
          No movies found
        </p>
      )}

      {/* Carousel with Featured Movies */}
      {!loading && !error && movies && movies.length > 0 && (
        <div className="relative mx-4 md:mx-16">
          <Carousel
            plugins={[autoplay.current]}
            opts={{ loop: true }}
            className="w-full mx-auto py-6"
            onMouseEnter={() => autoplay.current.stop()}
            onMouseLeave={() => autoplay.current.reset()}
          >
            <CarouselContent>
              {movies.map((movie) => (
                <FeaturedMovieItem key={movie.id} movie={movie} />
              ))}
            </CarouselContent>

            {/* Carousel Navigation */}
            <CarouselPrevious className="hidden md:flex" />
            <CarouselNext className="hidden md:flex" />
          </Carousel>
        </div>
      )}
    </>
  );
}
