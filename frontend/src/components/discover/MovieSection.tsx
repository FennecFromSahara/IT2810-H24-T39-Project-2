import { useMovies } from "@/hooks/useMovies";
import useIMDBStore from "../../lib/store/IMDBStore";
import MovieCard from "../cards/MovieCard";
import Pagination from "./Pagination";
import { Movie } from "@/lib/types";

export default function MovieSection() {
  const {
    searchParameters: { title, genre, sortby, startYear, endYear },
    discoverPagination: { currentPage },
  } = useIMDBStore();

  const sortOrder = sortby.startsWith("-") ? "desc" : "asc"; // determine sort order
  const sortbyString = sortby.replace(/^[-+]/, ""); // remove leading '+' or '-'

  const { movies, loading, error } = useMovies({
    search: title,
    sortBy: sortbyString,
    sortOrder: sortOrder,
    genre: genre,
    page: currentPage,
    limit: 10,
    startYear: startYear,
    endYear: endYear,
  });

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
    <div className="flex-1">
      <section
        className={
          "grid sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 max-w-[1111px]"
        }
      >
        {movies.map((movie: Movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </section>
      <Pagination />
    </div>
  );
}
