import { useMovies } from "@/hooks/useMovies";
import useIMDBStore from "../../../lib/store/IMDBStore";
import MovieCard from "../../cards/MovieCard/MovieCard";
import DiscoverPagination from "../DiscoverPagination/DiscoverPagination";
import { Movie } from "@/lib/types";

/**
 * Component that displays a list of movies based on search parameters
 */
export default function MovieSection() {
  const {
    searchParameters: { title, genres, sortby, startYear, endYear },
    discoverPagination,
    discoverPagination: { currentPage },
    setDiscoverPagination,
  } = useIMDBStore();

  const limit = 24;

  const sortOrder = sortby.startsWith("-") ? "desc" : "asc"; // determine sort order
  const sortbyString = sortby.replace(/^[-+]/, ""); // remove leading '+' or '-'

  const { movies, totalMovies, loading, error } = useMovies({
    search: title,
    sortBy: sortbyString,
    sortOrder: sortOrder,
    genres: genres,
    page: currentPage,
    limit: limit,
    startYear: startYear,
    endYear: endYear,
  });

  if (loading) {
    return (
      <section
        aria-busy="true"
        className="flex flex-1 items-center justify-center"
      >
        <p>Loading movies...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section
        aria-live="assertive"
        className="flex flex-1 items-center justify-center"
      >
        <p>Error loading movies: {error.message}</p>
      </section>
    );
  }

  if (movies.length === 0) {
    return (
      <section
        aria-live="polite"
        className="flex flex-1 items-center justify-center"
      >
        <p>
          No movies found with the current filters. Please try different
          options.
        </p>
      </section>
    );
  }

  return (
    <>
      <section>
        <h2 className="text-center text-lg">{totalMovies} results</h2>
        <ul className="flex flex-wrap gap-4 py-4 px-2 justify-center">
          {movies.map((movie: Movie) => (
            <li
              key={movie.id}
              className="w-[45%] sm:w-[45%] md:w-[30%] lg:w-[23%] xl:w-[18%] 2xl:w-[15%]"
              data-testid="movie-card-list-element"
            >
              <MovieCard movie={movie} />
            </li>
          ))}
        </ul>
      </section>
      <DiscoverPagination
        setPagination={setDiscoverPagination}
        pageState={discoverPagination}
        totalPages={Math.ceil(totalMovies / limit)}
      />
    </>
  );
}
