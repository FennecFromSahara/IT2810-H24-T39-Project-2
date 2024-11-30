import FeaturedMovie from "../components/hero-sections/FeaturedMovie";
import TopRatedMovies from "@/components/hero-sections/TopRatedMovies";
import NewestMovies from "@/components/hero-sections/NewestMovies";
import TopActors from "@/components/hero-sections/TopActors";

export default function Homepage() {
  return (
    <>
      <FeaturedMovie />
      <TopRatedMovies />
      <TopRatedMovies genre="Action" />
      <TopRatedMovies genre="Sci-Fi" />
      <NewestMovies />
      <TopActors />
    </>
  );
}
