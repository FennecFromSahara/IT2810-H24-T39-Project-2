import { Star, Calendar, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Movie } from "@/lib/types";

interface MovieCardProps extends React.HTMLAttributes<HTMLAnchorElement> {
  movie: Movie;
  "data-testid"?: string;
}

export default function MovieCard({ movie, ...rest }: MovieCardProps) {
  return (
    <Link to={`/movies/${movie.id}`} className="block" {...rest}>
      <Card className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
        {/* Poster Image */}
        <div className="w-full h-64">
          <img
            src={movie.posterUrl}
            alt={`${movie.title} Poster`}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Movie Details */}
        <div className="p-4 flex-1 flex flex-col">
          {/* Title */}
          <h3 className="font-semibold text-lg mb-2 line-clamp-2">
            {movie.title}
          </h3>

          {/* Rating */}
          <div className="flex items-center text-yellow-500 mb-2">
            <Star className="fill-current w-5 h-5" />
            <span className="ml-1 text-gray-700">{movie.imdbRating}/10</span>
          </div>

          {/* Release Date */}
          {movie.releaseYear && (
            <div className="flex items-center text-gray-700 text-sm">
              <Calendar className="w-4 h-4 mr-1" />
              <span>
                Release: {new Date(movie.releaseYear).toLocaleDateString()}
              </span>
            </div>
          )}

          {/* Duration */}
          {movie.duration && (
            <div className="flex items-center text-gray-700 text-sm mt-1">
              <Clock className="w-4 h-4 mr-1" />
              <span>Duration: {movie.duration}</span>
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
}
