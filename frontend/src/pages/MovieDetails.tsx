import { useParams } from "react-router-dom";
import Hero from "@/components/layout/Hero";
import { Star, Calendar, Clock } from "lucide-react";
import { useMovies } from "@/hooks/useMovies";

export default function MovieDetails() {
  const { id } = useParams<{ id: string }>();
  const movieId = parseInt(id || "", 10);
  const { movies, loading, error } = useMovies({
    search: "",
    sortBy: "id",
    sortOrder: "asc",
    page: 1,
    limit: 1,
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Loading movie details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Error loading movie: {error.message}</p>
      </div>
    );
  }

  const movie = movies.find((m) => m.id === movieId);

  if (!movie) {
    return (
      <div className="flex items-center justify-center h-screen">
        <h2 className="text-2xl font-bold">Movie not found.</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Hero
        backgroundImage={movie.posterUrl}
        className="h-[50vh] flex items-end bg-gray-100 md:pb-24"
      >
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-black mb-4">
            {movie.title}
          </h1>
        </div>
      </Hero>

      <Hero className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:space-x-8">
          <img
            src={movie.posterUrl}
            alt={`${movie.title} Poster`}
            className="w-full md:w-1/3 rounded-lg shadow-md object-cover"
          />
          <div className="mt-6 md:mt-0 md:w-2/3">
            <h2 className="text-2xl font-semibold mb-4">Description</h2>
            <p className="text-gray-700 mb-6">{movie.plot}</p>

            <div className="flex items-center mb-4">
              <Star className="w-5 h-5 text-yellow-500 mr-2" />
              <span className="text-gray-800">{movie.imdbRating}/5</span>
            </div>

            <div className="flex items-center mb-4">
              <Calendar className="w-5 h-5 text-gray-500 mr-2" />
              <span className="text-gray-800">
                Release Date: {new Date(movie.releaseYear).toLocaleDateString()}
              </span>
            </div>

            <div className="flex items-center">
              <Clock className="w-5 h-5 text-gray-500 mr-2" />
              <span className="text-gray-800">
                {movie.duration ? `${movie.duration} mins` : "N/A"}
              </span>
            </div>
          </div>
        </div>
      </Hero>
    </div>
  );
}
