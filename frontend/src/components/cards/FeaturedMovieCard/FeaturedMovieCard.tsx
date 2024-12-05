import { useMovie } from "@/hooks/useMovie";
import { Star, StarHalf } from "lucide-react";
import { CarouselItem } from "@/components/ui/carousel";
import PropTypes from "prop-types";
import { Movie } from "@/lib/types";
import { Link } from "react-router-dom";

/**
 * Component to display individual featured movie with actors.
 */
export default function FeaturedMovieCard({ movie }: { movie: Movie }) {
  const { id, title, posterUrl, imdbRating, plot } = movie;

  // Fetch detailed movie data, including actors
  const {
    movie: detailedMovie,
    loading: movieLoading,
    error: movieError,
  } = useMovie(id);

  // Calculate full and half stars based on IMDb rating
  const fullStars = Math.floor((Number(imdbRating) || 0) / 2);
  const hasHalfStar = ((Number(imdbRating) || 0) / 2) % 1 >= 0.5;
  const rating = imdbRating;

  if (movieLoading) {
    return (
      <CarouselItem key={id}>
        <div className="flex items-center justify-center h-full">
          <p className="text-white">Loading...</p>
        </div>
      </CarouselItem>
    );
  }

  if (movieError) {
    return (
      <CarouselItem key={id}>
        <div className="flex items-center justify-center h-full">
          <p className="text-red-500">Error loading movie details.</p>
        </div>
      </CarouselItem>
    );
  }

  return (
    <CarouselItem key={id}>
      {/* Mobile View: Background Image */}
      <div
        className="flex flex-col items-center justify-center rounded-lg shadow-lg overflow-hidden h-[60vh] md:hidden bg-cover bg-center relative"
        style={{ backgroundImage: `url(${posterUrl})` }}
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black opacity-50"></div>

        {/* Text Content */}
        <div className="relative z-10 p-6 text-center">
          {/* Movie Title as Link */}
          <Link to={`/movies/${id}`} aria-label={`View details for ${title}`}>
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold mb-4 text-white hover:underline">
              {title}
            </h1>
          </Link>

          {/* Rating Section */}
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="flex">
              {/* Full Stars */}
              {[...Array(fullStars)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 md:w-5 md:h-5 fill-yellow-400 text-yellow-400"
                />
              ))}

              {/* Half Star */}
              {hasHalfStar && (
                <StarHalf className="w-4 h-4 md:w-5 md:h-5 fill-yellow-400 text-yellow-400" />
              )}
            </div>
            <span className="text-lg md:text-xl font-bold text-white">
              {Number(rating || 0).toFixed(1)}
              <span className="text-sm md:text-base font-normal">/10</span>
            </span>
          </div>

          {/* Movie Description */}
          <p className="text-sm md:text-base lg:text-lg mb-6 max-w-md md:max-w-lg mx-auto md:mx-0 line-clamp-3 text-white">
            {plot}
          </p>

          {/* Actors Section */}
          {detailedMovie &&
          detailedMovie.movieActors &&
          detailedMovie.movieActors.length > 0 ? (
            <div>
              <h3 className="text-md md:text-lg font-semibold mb-2 text-white">
                Starring:
              </h3>
              <div className="flex flex-wrap justify-center md:justify-start gap-2">
                {detailedMovie.movieActors.map((movieActor) => (
                  <Link
                    to={`/actors/${movieActor.actor.id}`}
                    key={movieActor.actor.id}
                    aria-label={`View details for ${movieActor.actor.fullname}`}
                  >
                    <span
                      className="bg-white/20 text-white px-3 py-1 rounded-full text-xs md:text-sm hover:bg-white/30 transition-colors duration-200"
                      title={`View details for ${movieActor.actor.fullname}`}
                    >
                      {movieActor.actor.fullname}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-sm md:text-base text-gray-400">
              No actors available.
            </p>
          )}
        </div>
      </div>

      {/* Desktop View: Image alongside Text */}
      <div className="hidden md:flex flex-row items-center justify-center rounded-lg shadow-lg overflow-hidden h-[60vh]">
        {/* Text Content */}
        <div className="md:w-1/2 p-6 md:p-12 text-left">
          {/* Movie Title as Link */}
          <Link to={`/movies/${id}`} aria-label={`View details for ${title}`}>
            <h1 className="text-4xl lg:text-5xl font-bold mb-4 text-foreground hover:underline">
              {title}
            </h1>
          </Link>

          {/* Rating Section */}
          <div className="flex items-center space-x-2 mb-4">
            <div className="flex">
              {/* Full Stars */}
              {[...Array(fullStars)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-yellow-400 text-yellow-400"
                />
              ))}

              {/* Half Star */}
              {hasHalfStar && (
                <StarHalf className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              )}
            </div>
            <span className="text-xl font-bold text-foreground">
              {Number(rating || 0).toFixed(1)}
              <span className="text-base font-normal">/10</span>
            </span>
          </div>

          {/* Movie Description */}
          <p className="text-base lg:text-lg mb-6 max-w-lg line-clamp-3 text-foreground/90">
            {plot}
          </p>

          {/* Actors Section */}
          {detailedMovie &&
          detailedMovie.movieActors &&
          detailedMovie.movieActors.length > 0 ? (
            <div>
              <h3 className="text-lg font-semibold mb-2 text-foreground/90">
                Starring:
              </h3>
              <div className="flex flex-wrap justify-start gap-2">
                {detailedMovie.movieActors.map((movieActor) => (
                  <Link
                    to={`/actors/${movieActor.actor.id}`}
                    key={movieActor.actor.id}
                    aria-label={`View details for ${movieActor.actor.fullname}`}
                  >
                    <span
                      className="bg-primary text-primary-foreground shadow hover:bg-primary/90 px-3 py-1 rounded-full text-sm transition-colors duration-200"
                      title={`View details for ${movieActor.actor.fullname}`}
                    >
                      {movieActor.actor.fullname}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-base text-gray-400">No actors available.</p>
          )}
        </div>

        {/* Movie Image as Link */}
        <div className="md:w-1/3 h-auto">
          <Link to={`/movies/${id}`} aria-label={`View details for ${title}`}>
            <img
              src={posterUrl}
              alt={`${title} cover`}
              className="w-full h-full object-cover hover:opacity-90 transition-opacity duration-300"
              loading="lazy"
            />
          </Link>
        </div>
      </div>
    </CarouselItem>
  );
}

FeaturedMovieCard.propTypes = {
  movie: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    posterUrl: PropTypes.string.isRequired,
    imdbRating: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    plot: PropTypes.string.isRequired,
  }).isRequired,
};
