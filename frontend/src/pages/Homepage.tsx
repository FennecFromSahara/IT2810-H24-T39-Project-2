import FeaturedMovie from "../components/hero-sections/FeaturedMovie";
import TopRatedMovies from "@/components/hero-sections/TopRatedMovies";
import NewestMovies from "@/components/hero-sections/NewestMovies";
import TopActors from "@/components/hero-sections/TopActors";
import { useMovies } from "@/hooks/useMovies";
import { useActors } from "@/hooks/useActors";

export default function Homepage() {
  const {
    movies,
    loading: moviesLoading,
    error: moviesError,
  } = useMovies({ limit: 10 });
  const { actors, loading: actorsLoading, error: actorsError } = useActors();

  if (moviesLoading || actorsLoading) {
    return <p>Loading...</p>;
  }

  if (moviesError) {
    return <p>Error loading movies: {moviesError.message}</p>;
  }

  if (actorsError) {
    return <p>Error loading actors: {actorsError.message}</p>;
  }

  if (movies.length === 0) {
    return <p>No movies available.</p>;
  }

  return (
    <>
      <FeaturedMovie movie={movies[0]} />
      <TopRatedMovies movies={movies.slice(0, 4)} />
      <TopActors actors={actors.slice(0, 4)} />
      <NewestMovies movies={movies.slice(0, 4)} />
    </>
  );
}
