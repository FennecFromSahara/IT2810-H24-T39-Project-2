import FeaturedMovie from "../components/hero-sections/FeaturedMovie";
import TopRatedMovies from "@/components/hero-sections/TopRatedMovies";
import NewestMovies from "@/components/hero-sections/NewestMovies";
import { movies } from "../../../backend/movies.ts";
import TopActors from "@/components/hero-sections/TopActors";

export default function Homepage() {
  return (
    <>
      <FeaturedMovie
        backgroundImage={movies[0].posterUrl}
        title={movies[0].title}
        description={movies[0].description}
        movieId={movies[0].id}
      />
      <TopRatedMovies />
      <TopActors />
      <NewestMovies />
    </>
  );
}
