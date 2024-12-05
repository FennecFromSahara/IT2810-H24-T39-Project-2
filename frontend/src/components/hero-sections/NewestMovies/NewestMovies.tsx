import MovieCard from "@/components/cards/MovieCard/MovieCard";
import { useMovies } from "@/hooks/useMovies";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

/**
 * Component to display the newest movies.
 */
export default function NewestMovies() {
  const { movies, loading, error } = useMovies({
    limit: 24,
    sortBy: "releaseYear",
    sortOrder: "desc",
  });

  return (
    <div data-testid="newest-movies" className="pb-4 mx-14">
      <h1 className="text-2xl md:text-4xl font-bold my-4">New Movies</h1>
      {loading && <p data-testid="newest-movies-loading">Loading...</p>}
      {error && (
        <p data-testid="newest-movies-error">
          Error loading movies: {error.message}
        </p>
      )}

      {movies && (
        <Carousel className="w-full" opts={{ slidesToScroll: "auto" }}>
          <CarouselContent className="-ml-2" data-testid="newest-movies-list">
            {movies.map((movie) => (
              <CarouselItem
                key={movie.id}
                data-testid="newest-movie-card"
                className="pl-2 sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5 2xl:basis-1/6"
              >
                <div className="p-1">
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    data-testid="newest-movie-card"
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      )}
    </div>
  );
}
