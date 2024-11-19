import MovieCard from "@/components/cards/MovieCard";
import Pagination from "@/components/discover/Pagination";
import useIMDBStore from "../lib/store/IMDBStore";
import { useWatchlist } from "@/hooks/useWatchlist";
import { Movie } from "@/lib/types";
import { Link } from "react-router-dom";

export default function WatchlistPage() {
  const {
    watchlistPagination,
    watchlistPagination: { currentPage },
    setWatchlistPagination,
    userInfo,
  } = useIMDBStore();

  const { movies, totalMovies, loading, error } = useWatchlist({
    page: currentPage,
    limit: 12,
  });

  if (!userInfo.token) {
    return (
      <div className="flex flex-col items-center justify-center mt-20">
        <h1 className="text-4xl text-center m-10 mx-auto">Watchlist</h1>
        <div className="flex-1">
          Please{" "}
          <Link className="text-blue-500" to={"/login?t=login"}>
            sign in
          </Link>{" "}
          to add movies to your watchlist
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center mt-20">
        <h1 className="text-4xl text-center m-10 mx-auto">Watchlist</h1>
        Loading your watchlist
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center mt-20">
        <h1 className="text-4xl text-center m-10 mx-auto">Watchlist</h1>
        An error occured while fetching your watchlist
      </div>
    );
  }

  if (totalMovies == 0) {
    return (
      <div className="flex flex-col items-center justify-center mt-20">
        <h1 className="text-4xl text-center m-10 mx-auto">Watchlist</h1>
        <span>
          Your watchlist is empty. Visit the{" "}
          <Link className="text-blue-500" to={"/discover"}>
            discover page
          </Link>{" "}
          to find movies to add.
        </span>
      </div>
    );
  }

  const isNextDisabled = totalMovies <= currentPage * 12;

  return (
    <div className="flex flex-col items-center justify-center mt-20">
      <h1 className="text-4xl text-center m-10 mx-auto">
        Watchlist ({totalMovies})
      </h1>
      <div className="flex-1">
        <section
          className={`grid sm:grid-cols-${movies.length < 2 ? movies.length : 2} lg:grid-cols-${movies.length < 4 ? movies.length : 4} gap-4 p-4`}
        >
          {movies &&
            movies.map((movie: Movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
        </section>
        <Pagination
          isNextDisabled={isNextDisabled}
          pageState={watchlistPagination}
          setPagination={setWatchlistPagination}
        />
      </div>
    </div>
  );
}
