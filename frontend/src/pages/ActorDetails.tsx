import { Link, useParams } from "react-router-dom";
import Hero from "@/components/layout/Hero";
import { Calendar, Star } from "lucide-react";
import { useActor } from "@/hooks/useActor";

/**
 * Actor details page with actor biography, birth date, movies, and average rating.
 */
export default function ActorDetails() {
  const { id } = useParams<{ id: string }>();
  const numericId = parseInt(id || "", 10);

  const { actor, loading, error } = useActor(numericId);

  // Calculate average rating of movies
  const getAvgRating = () => {
    const filteredMovies = actor?.movieActors.filter(
      (movie) => movie.movie?.imdbRating !== undefined,
    );
    if (!filteredMovies || filteredMovies.length === 0) {
      return "No ratings available";
    }
    const ratings = filteredMovies.map((movie) =>
      parseFloat(movie.movie?.imdbRating || "0"),
    );
    const avgRating =
      ratings.reduce((acc, rating) => acc + rating, 0) / ratings.length;

    return avgRating.toFixed(1);
  };

  if (isNaN(numericId)) {
    return (
      <div className="flex items-center justify-center h-screen">
        <h2 className="text-2xl font-bold">
          Invalid actor ID. Please check the URL or go back to the homepage.
        </h2>
      </div>
    );
  }

  if (loading) {
    return <div>Loading actor details...</div>;
  }

  if (error) {
    console.error(error);
    return <div>Error loading actor details.</div>;
  }

  if (!actor) {
    return (
      <div className="flex items-center justify-center h-screen">
        <h2 className="text-2xl font-bold">
          Actor not found. Please check the URL or go back to the homepage.
        </h2>
      </div>
    );
  }

  // Format birth date
  const birthDate = new Date(actor.birthdate || "");
  const formattedDate = isNaN(birthDate.getTime())
    ? "Unknown"
    : birthDate.toLocaleDateString();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        backgroundImage={actor.imageurl || "/path/to/default-image.jpg"}
        className="h-[50vh] flex items-end bg-gray-100 md:pb-24"
      >
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            {actor.fullname}
          </h1>
        </div>
      </Hero>

      {/* Main Content Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:space-x-8">
          <img
            src={actor.imageurl || "/path/to/default-image.jpg"}
            alt={`${actor.fullname} Photo`}
            className="w-full md:w-1/3 rounded-lg shadow-md object-cover"
          />
          <div className="mt-6 md:mt-0 md:w-2/3">
            <h2 className="text-2xl font-semibold mb-4">Biography</h2>
            <p className="mb-6">{actor.description}</p>

            <div className="flex items-center mb-4">
              <Calendar className="w-5 h-5 mr-2" />
              <span>Birth Date: {formattedDate}</span>
            </div>
            <div className="flex items-center mb-4">
              <Star className="w-5 h-5 fill-current text-yellow-500 mr-2" />
              <span>Average movie rating: {getAvgRating()}/10</span>
            </div>
            <div>
              <h2 className="text-xl font-semibold mb-4">Movies</h2>
              <ul className="list-disc list-inside">
                {actor.movieActors.map((movieActor) => (
                  <li key={movieActor.movie?.id}>
                    <Link
                      className="hover:underline text-blue-800"
                      to={`/movies/${movieActor.movie?.id}`}
                    >
                      {movieActor.movie?.title} (
                      {movieActor.movie
                        ? new Date(movieActor.movie.releaseYear).getFullYear()
                        : "Unknown"}
                      )
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
