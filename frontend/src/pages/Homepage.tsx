import Hero from "../components/layout/Hero";
import FeaturedMovie from "../components/FeaturedMovie";
import TopRatedMovies from "@/components/hero-sections/TopRatedMovies";
import NewestMovies from "@/components/hero-sections/NewestMovies";
import TopActors from "@/components/hero-sections/TopActors";

export default function Homepage() {
  return (
    <div>
      <FeaturedMovie />
      <TopRatedMovies />
      <TopActors/>
      <NewestMovies />
    </div>
  );
}
