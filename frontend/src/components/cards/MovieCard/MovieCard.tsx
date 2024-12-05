import { Star, Calendar, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Movie } from "@/lib/types";

interface MovieCardProps extends React.HTMLAttributes<HTMLAnchorElement> {
  /**
   * Movie object containing movie details
   */
  movie: Movie;
  /**
   * Test id for the movie card
   */
  "data-testid"?: string;
}

/**
 * Movie card component to display movie details
 */
export default function MovieCard({ movie, ...rest }: MovieCardProps) {
  return (
    <Link
      to={`/movies/${movie.id}`}
      className="block"
      {...rest}
      data-testid="movie-item"
    >
      <Card className="overflow-hidden shadow-foreground/10 hover:ring-1 hover:ring-muted-foreground hover:shadow-foreground/10 dark:shadow-foreground/5 dark:hover:shadow-foreground/5 hover:shadow-lg transition-shadow duration-300">
        {/* Poster Image */}
        <img
          src={movie.posterUrl}
          alt={`${movie.title} Poster`}
          className="w-full h-full aspect-[2/3] object-cover"
        />

        {/* Movie Details */}
        <div className="p-4 flex-1 flex flex-col">
          {/* Title */}
          <h2 className="font-semibold text-lg mb-2 line-clamp-1">
            {movie.title}
          </h2>
          {/* Rating */}
          <div
            className="flex items-center text-yellow-500 mb-2"
            data-testid="movie-item-rating"
          >
            <Star className="fill-current w-5 h-5" />
            <span className="ml-1 text-muted-foreground ">
              {movie.imdbRating}/10
            </span>
          </div>

          {/* Release Date */}
          {movie.releaseYear ? (
            <div className="flex items-center text-muted-foreground">
              <Calendar className="w-4 h-4 mr-1" />
              <time
                dateTime={new Date(movie.releaseYear).toISOString()}
                data-testid="movie-item-releaseYear"
              >
                {new Date(movie.releaseYear)
                  .toLocaleDateString("en-GB", {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                  })
                  .replace(/\//g, ".")}
              </time>
            </div>
          ) : (
            <div className="flex items-center text-muted-foreground">
              <Calendar className="w-4 h-4 mr-1" />
              <span>Unknown Release Date</span>
            </div>
          )}

          {/* Duration */}
          {movie.duration ? (
            <div className="flex items-center mt-1 text-muted-foreground">
              <Clock className="w-4 h-4 mr-1" />
              <span> {movie.duration} minutes</span>
            </div>
          ) : (
            <div className="flex items-center mt-1 text-muted-foreground">
              <Clock className="w-4 h-4 mr-1" />
              <span>Unknown Duration</span>
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
}
