import SearchOptions from "../components/discover/SearchOptions";
import MovieSection from "../components/discover/MovieSection";
import { useMovies } from "@/hooks/useMovies";

export default function DiscoverPage() {
  const { movies, loading, error } = useMovies({ limit: 10 });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Loading movies...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p>Error loading movies: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="flex-col items-center justify-center">
      <h1 className="text-4xl text-center m-10 mx-auto">Discover movies</h1>
      <div className="flex flex-col md:flex-row justify-center">
        <SearchOptions />
        <MovieSection movies={movies} />
      </div>
    </div>
  );
}
