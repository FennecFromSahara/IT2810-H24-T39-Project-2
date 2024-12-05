import FeaturedMovie from "@/components/hero-sections/FeaturedMovie/FeaturedMovie";
import TopRatedMovies from "@/components/hero-sections/TopRatedMovies/TopRatedMovies";
import NewestMovies from "@/components/hero-sections/NewestMovies/NewestMovies";
import TopActors from "@/components/hero-sections/TopActors/TopActors";
import { Separator } from "@/components/ui/separator";

/**
 * Home page with featured movie, top rated movies, and more
 */
export default function Homepage() {
  return (
    <>
      <FeaturedMovies />
      <Separator />
      <TopRatedMovies />
      <Separator />
      <TopRatedMovies genre="Action" />
      <Separator />
      <TopRatedMovies genre="Sci-Fi" />
      <Separator />
      <NewestMovies />
      <Separator />
      <TopActors />
    </>
  );
}
