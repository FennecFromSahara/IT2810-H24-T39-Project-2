import { Star, Calendar, Clock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Link } from "react-router-dom";

interface MovieCardProps {
  id: number;
  title: string;
  rating: number;
  posterUrl: string;
  releaseDate?: string;
  duration?: string;
}

export default function MovieCard({
  id,
  title,
  rating,
  posterUrl,
  releaseDate,
  duration,
}: MovieCardProps) {
  return (
    <Link to={`/movies/${id}`} className="block">
      <Card className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
        {/* Poster Image */}
        <div className="w-full h-64">
          <img
            src={posterUrl}
            alt={`${title} Poster`}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Movie Details */}
        <div className="p-4 flex-1 flex flex-col">
          {/* Title */}
          <h3 className="font-semibold text-lg mb-2 line-clamp-2">{title}</h3>

          {/* Rating */}
          <div className="flex items-center text-yellow-500 mb-2">
            <Star className="fill-current w-5 h-5" />
            <span className="ml-1 text-gray-700">{rating}/5</span>
          </div>

          {/* Release Date */}
          {releaseDate && (
            <div className="flex items-center text-gray-700 text-sm">
              <Calendar className="w-4 h-4 mr-1" />
              <span>Release: {new Date(releaseDate).toLocaleDateString()}</span>
            </div>
          )}

          {/* Duration */}
          {duration && (
            <div className="flex items-center text-gray-700 text-sm mt-1">
              <Clock className="w-4 h-4 mr-1" />
              <span>Duration: {duration}</span>
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
}
