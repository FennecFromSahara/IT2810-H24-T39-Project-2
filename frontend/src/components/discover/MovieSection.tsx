import { useMovies } from "@/hooks/useMovies";
import useIMDBStore from "../../lib/store/IMDBStore";
import MovieCard from "../cards/MovieCard";
import Pagination from "./Pagination";
import { Movie } from "@/lib/types";

export default function MovieSection() {
  const {
    searchParameters: { title, genres, sortby, startYear, endYear },
    discoverPagination,
    discoverPagination: { currentPage },
    setDiscoverPagination,
  } = useIMDBStore();

  const sortOrder = sortby.startsWith("-") ? "desc" : "asc"; // determine sort order
  const sortbyString = sortby.replace(/^[-+]/, ""); // remove leading '+' or '-'

  const { movies, totalMovies, loading, error } = useMovies({
    search: title,
    sortBy: sortbyString,
    sortOrder: sortOrder,
    genres: genres,
    page: currentPage,
    limit: 24,
    startYear: startYear,
    endYear: endYear,
  });

  // Disable next button when no more movies to load
  const isNextDisabled = totalMovies <= currentPage * 12;

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p>Loading movies...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p>Error loading movies: {error.message}</p>
      </div>
    );
  }

  if (movies.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p>
          No movies found with the current filters. Please try different
          options.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1">
      <section className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 justify-center gap-4 p-4">
        {movies.map((movie: Movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </section>
      <Pagination
        isNextDisabled={isNextDisabled}
        setPagination={setDiscoverPagination}
        pageState={discoverPagination}
      />
    </div>
  );
}
