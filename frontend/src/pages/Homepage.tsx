import FeaturedMovie from "../components/hero-sections/FeaturedMovie";
import TopRatedMovies from "@/components/hero-sections/TopRatedMovies";
import NewestMovies from "@/components/hero-sections/NewestMovies";
import TopActors from "@/components/hero-sections/TopActors";
import { movies } from "../../../backend/src/data/movies";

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
