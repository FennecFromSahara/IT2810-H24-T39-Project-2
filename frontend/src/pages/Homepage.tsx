import FeaturedMovie from "../components/hero-sections/FeaturedMovie";
import TopRatedMovies from "@/components/hero-sections/TopRatedMovies";
import NewestMovies from "@/components/hero-sections/NewestMovies";
import TopActors from "@/components/hero-sections/TopActors";
import { Separator } from "@/components/ui/separator";

export default function Homepage() {
  return (
    <>
      <FeaturedMovie />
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
