import Hero from "../components/layout/Hero";
import FeaturedMovie from "../components/FeaturedMovie";
import MovieCard from "../components/cards/MovieCard";
import ActorCard from "../components/cards/ActorCard";
import TopRatedMovies from "@/components/hero-sections/TopRatedMovies";

export default function Homepage() {
  return (
    <div>
      <FeaturedMovie />
      <TopRatedMovies />
      <Hero>
        <ActorCard />
      </Hero>
      <Hero>
        <h1>New Movies</h1>
        <MovieCard posterUrl="url1" title="Movie1" rating={2} />
      </Hero>
    </div>
  );
}
