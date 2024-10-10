import { movies, Movie } from "../../../../backend/src/data/movies";
import useIMDBStore from "../../store/IMDBStore";
import MovieCard from "../cards/MovieCard";
import Pagination from "./Pagination";

export default function MovieSection() {
  const {
    discoverPagination: { currentPage },
  } = useIMDBStore();

  return (
    <div>
      <section
        className={
          "grid sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 max-w-[1111px]"
        }
      >
        {movies
          .slice((currentPage - 1) * 10, (currentPage - 1) * 10 + 10)
          .map((movie: Movie, index: number) => (
            <MovieCard
              key={index}
              id={movie.id}
              title={movie.title}
              rating={movie.rating}
              posterUrl={movie.posterUrl}
            />
          ))}
      </section>
      <Pagination />
    </div>
  );
}
