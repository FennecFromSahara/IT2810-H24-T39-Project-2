import MovieCard from "@/components/cards/MovieCard/MovieCard";
import { useMovies } from "@/hooks/useMovies";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

interface TopRatedMoviesProps {
  /**
   * The genre to filter the movies by.
   */
  genre?: string;
}

/**
 * Component to display the top rated movies.
 */
export default function TopRatedMovies({ genre }: TopRatedMoviesProps) {
  const { movies, loading, error } = useMovies({
    limit: 24,
    sortBy: "imdbRating",
    sortOrder: "desc",
    genres: genre ? [genre] : undefined,
  });

  return (
    <div
      data-testid={
        genre ? `top-rated-${genre.toLowerCase()}-movies` : "top-rated-movies"
      }
      className="pb-4 mx-14"
    >
      <h1 className="text-2xl md:text-4xl font-bold my-4">
        Top Rated{genre ? ` ${genre}` : ""} Movies
      </h1>

      {loading && <p data-testid="top-rated-movies-loading">Loading...</p>}
      {error && (
        <p data-testid="top-rated-movies-error">
          Error loading movies: {error.message}
        </p>
      )}

      <Carousel
        className="w-full"
        opts={{ slidesToScroll: "auto" }}
        data-testid={
          genre
            ? `top-rated-${genre.toLowerCase()}-movies-list`
            : "top-rated-movies-list"
        }
      >
        <CarouselContent className="-ml-2">
          {movies.map((movie) => (
            <CarouselItem
              key={movie.id}
              className="pl-2 sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5 2xl:basis-1/6"
            >
              <div
                className="p-1"
                data-testid={
                  genre
                    ? `top-rated-${genre.toLowerCase()}-movies-movie-card`
                    : "top-rated-movies-movie-card"
                }
              >
                <MovieCard key={movie.id} movie={movie} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
