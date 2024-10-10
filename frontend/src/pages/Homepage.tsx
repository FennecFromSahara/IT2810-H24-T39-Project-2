import Hero from "../components/layout/Hero";
import FeaturedMovie from "../components/FeaturedMovie";
import ActorCard from "../components/cards/ActorCard";
import TopRatedMovies from "@/components/hero-sections/TopRatedMovies";
import NewestMovies from "@/components/hero-sections/NewestMovies";

export default function Homepage() {
  return (
    <div>
      <FeaturedMovie />
      <TopRatedMovies />
      <Hero>
        <ActorCard />
      </Hero>
      <NewestMovies />
    </div>
  );
}
