import { Link, useParams } from "react-router-dom";
import { Calendar, Star, Loader2 } from "lucide-react";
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
      <div
        className="flex items-center justify-center h-screen"
        data-testid="actor-details-invalid-id"
      >
        <h2 className="text-2xl font-bold">
          Invalid actor ID. Please check the URL or go back to the homepage.
        </h2>
      </div>
    );
  }

  if (loading) {
    return (
      <div
        className="flex items-center justify-center h-screen"
        data-testid="actor-details-loading"
      >
        <Loader2 className="w-8 h-8 animate-spin" />
        <span className="ml-2">Loading actor details...</span>
      </div>
    );
  }

  if (error) {
    console.error(error);
    return (
      <div
        className="flex items-center justify-center h-screen"
        data-testid="actor-details-error"
      >
        <span className="ml-2">Error loading actor details.</span>
      </div>
    );
  }

  if (!actor) {
    return (
      <div
        className="flex items-center justify-center h-screen"
        data-testid="actor-details-not-found"
      >
        <h2 className="text-2xl font-bold">
          Actor not found. Please check the URL or go back to the homepage.
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Main Content Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:space-x-8">
          {/* Actor Photo */}
          <img
            src={actor.imageurl || "/path/to/default-image.jpg"}
            alt={`${actor.fullname} Photo`}
            className="w-full md:w-1/3 rounded-lg shadow-md object-cover"
            data-testid="actor-details-photo"
          />
          <div className="mt-6 md:mt-0 md:w-2/3">
            {/* Actor Name */}
            <h1
              className="text-4xl font-semibold mb-12"
              data-testid="actor-details-name"
            >
              {actor.fullname}
            </h1>
            {/* Biography Heading */}
            <h2
              className="text-2xl font-semibold mb-4"
              data-testid="actor-details-biography-heading"
            >
              Biography
            </h2>
            {/* Biography Text */}
            <p className="mb-6" data-testid="actor-details-biography">
              {actor.description}
            </p>

            {/* Birth Date */}
            <div
              className="flex items-center mb-4"
              data-testid="actor-details-birthdate"
            >
              <Calendar className="w-5 h-5 mr-2" />
              <time dateTime={new Date(actor.birthdate).toISOString()}>
                Birth Date:{" "}
                {new Date(actor.birthdate)
                  .toLocaleDateString("en-GB", {
                    year: "numeric",
                    month: "2-digit",
                    day: "2-digit",
                  })
                  .replace(/\//g, ".")}
              </time>
            </div>
            {/* Average Movie Rating */}
            <div
              className="flex items-center mb-4"
              data-testid="actor-details-average-rating"
            >
              <Star className="w-5 h-5 text-yellow-500 fill-current mr-2" />
              <span>Average movie rating: {getAvgRating()}/10</span>
            </div>
            {/* Movies List */}
            <div>
              <h2
                className="text-xl font-semibold mb-4"
                data-testid="actor-details-movies-heading"
              >
                Movies
              </h2>
              <ul
                className="list-disc list-inside"
                data-testid="actor-details-movies-list"
              >
                {actor.movieActors.map((movieActor) => (
                  <li key={movieActor.movie?.id}>
                    <Link
                      className="hover:underline text-blue-800"
                      to={`/movies/${movieActor.movie?.id}`}
                      data-testid="actor-details-movie-link"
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
