import useIMDBStore from "../../lib/store/IMDBStore";
import MovieCard from "../cards/MovieCard";
import Pagination from "./Pagination";
import { Movie } from "@/lib/types";

export default function MovieSection({ movies }: { movies: Movie[] }) {
  const {
    discoverPagination: { currentPage },
  } = useIMDBStore();

  const moviesPerPage = 10;
  const paginatedMovies = movies.slice(
    (currentPage - 1) * moviesPerPage,
    currentPage * moviesPerPage,
  );

  return (
    <div>
      <section
        className={
          "grid sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 max-w-[1111px]"
        }
      >
        {paginatedMovies.map((movie: Movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </section>
      <Pagination />
    </div>
  );
}
