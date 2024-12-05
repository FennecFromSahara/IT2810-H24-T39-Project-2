import Hero from "@/components/layout/Hero";
import { useMovies } from "@/hooks/useMovies";
import { Link } from "react-router-dom";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

/**
 * Component that displays the featured movie on the home page
 */
export default function FeaturedMovie() {
  const { movies, loading, error } = useMovies({
    limit: 5,
    sortBy: "imdbRating",
    sortOrder: "desc",
  });

  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true }),
  );

  return (
    <>
      {loading && <p data-testid="featured-movie-loading">Loading...</p>}
      {error && (
        <p data-testid="featured-movie-error">
          Error loading movies: {error.message}
        </p>
      )}
      {(movies === null || movies.length < 1) && (
        <p data-testid="featured-movie-none">No movies found</p>
      )}
      {movies && (
        <div className="mx-16">
          <Carousel
            plugins={[plugin.current]}
            opts={{ loop: true }}
            className="w-full mx-auto py-6"
            onMouseEnter={plugin.current.stop}
            onMouseLeave={plugin.current.reset}
          >
            <CarouselContent>
              {movies.map((movie) => (
                <CarouselItem key={movie.id}>
                  <div className="p-1">
                    <Link
                      data-testid="featured-movie-read-more"
                      to={`/movies/${movie.id}`}
                    >
                      <Card className="overflow-hidden hover:ring-2 hover:ring-muted-foreground border-none">
                        <CardContent className="p-0 aspect-[2/3] md:aspect-[3]">
                          <Hero
                            data-testid="featured-movie"
                            backgroundImage={movie.posterUrl}
                            className="h-full w-full bg-contain"
                          />
                        </CardContent>
                      </Card>
                    </Link>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      )}
    </>
  );
}
