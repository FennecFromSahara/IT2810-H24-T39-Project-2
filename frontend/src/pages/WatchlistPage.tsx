import MovieCard from "@/components/cards/MovieCard/MovieCard";
import DiscoverPagination from "@/components/discover/DiscoverPagination/DiscoverPagination";
import useIMDBStore from "../lib/store/IMDBStore";
import { useWatchlist } from "@/hooks/useWatchlist";
import { Movie } from "@/lib/types";
import { Link } from "react-router-dom";
import { useEffect } from "react";

/**
 * Page that displays the user's watchlist
 */
export default function WatchlistPage() {
  const {
    watchlistPagination,
    watchlistPagination: { currentPage },
    setWatchlistPagination,
    userInfo,
  } = useIMDBStore();

  const { movies, totalMovies, loading, error, refetch } = useWatchlist({
    page: currentPage,
    limit: 12,
  });

  useEffect(() => {
    if (userInfo.token) {
      refetch();
    }
  }, [refetch, userInfo.token]);

  if (!userInfo.token) {
    return (
      <section className="flex flex-col items-center justify-center mt-20">
        <h1 className="text-4xl text-center m-10 mx-auto">Watchlist</h1>
        <p className="flex-1">
          Please{" "}
          <Link className="text-blue-500" to={"/login?t=login"}>
            sign in
          </Link>{" "}
          to add movies to your watchlist
        </p>
      </section>
    );
  }

  if (loading) {
    return (
      <section className="flex flex-col items-center justify-center mt-20">
        <h1 className="text-4xl text-center m-10 mx-auto">Watchlist</h1>
        <p>Loading your watchlist</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="flex flex-col items-center justify-center mt-20">
        <h1 className="text-4xl text-center m-10 mx-auto">Watchlist</h1>
        <p>An error occured while fetching your watchlist</p>
      </section>
    );
  }

  if (totalMovies == 0) {
    return (
      <section
        className="flex flex-col items-center justify-center mt-20"
        data-testid="watchlist-empty"
      >
        <h1 className="text-4xl text-center m-10 mx-auto">Watchlist</h1>
        <p>
          Your watchlist is empty. Visit the{" "}
          <Link className="text-blue-500" to={"/discover"}>
            discover page
          </Link>{" "}
          to find movies to add.
        </p>
      </section>
    );
  }

  return (
    <>
      <section>
        <h1 className="text-4xl text-center m-10 mx-auto">
          Watchlist ({totalMovies})
        </h1>

        <ul
          className="flex flex-wrap gap-4 py-4 px-2 justify-center"
          data-testid="watchlist-container"
        >
          {movies &&
            movies.map((movie: Movie) => (
              <li
                key={movie.id}
                className="w-[45%] sm:w-[45%] md:w-[30%] lg:w-[23%] xl:w-[18%] 2xl:w-[15%]"
                data-testid="watchlist-movie-card"
              >
                <MovieCard movie={movie} />
              </li>
            ))}
        </ul>
      </section>
      <DiscoverPagination
        totalPages={Math.ceil(totalMovies / 12)}
        pageState={watchlistPagination}
        setPagination={setWatchlistPagination}
      />
    </>
  );
}
