import Hero from "../../layout/Hero";
import { useActors } from "@/hooks/useActors";
import ActorCard from "../../cards/ActorCard/ActorCard";
import useResponsiveLimit from "@/hooks/useResponsiveLimit";

/**
 * Component to display the top actors.
 */
const TopActors = () => {
  // Get the number of movies to display based on the window width
  const limit = useResponsiveLimit();

  const { actors, loading, error } = useActors({
    limit: limit,
    sortBy: "moviecount",
    sortOrder: "desc",
  });

  if (loading) {
    return (
      <Hero data-testid="top-actors" className="pt-2">
        <h1 className="text-2xl md:text-4xl font-bold my-4">Top Actors</h1>
        <div data-testid="top-actors-loading">Loading...</div>
      </Hero>
    );
  }

  if (error || !actors) {
    return (
      <Hero data-testid="top-actors" className="pt-2">
        <h1 className="text-2xl md:text-4xl font-bold my-4">Top Actors</h1>
        <div data-testid="top-actors-error">Error loading actors.</div>
      </Hero>
    );
  }

  return (
    <Hero data-testid="top-actors" className="pt-2">
      <h1 className="text-2xl md:text-4xl font-bold my-4">Top Actors</h1>
      <div
        className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-4 py-4"
        data-testid="top-actors-list"
      >
        {actors.map((actor) => {
          return <ActorCard key={actor.id} actor={actor} />;
        })}
      </div>
    </Hero>
  );
};

export default TopActors;
