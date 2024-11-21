import Hero from "../layout/Hero";
import { Link } from "react-router-dom";
import { useActors } from "@/hooks/useActors";
import ActorCard from "../cards/ActorCard";

const TopActors = () => {
  const { actors, loading, error } = useActors({
    limit: 4,
    sortBy: "moviecount",
    sortOrder: "desc",
  });

  if (loading) {
    return (
      <Hero data-testid="top-actors" className="bg-gray-100 pt-2">
        <h1 className="text-2xl md:text-4xl font-bold text-black my-4">
          Top Actors
        </h1>
        <div data-testid="top-actors-loading">Loading...</div>
      </Hero>
    );
  }

  if (error || !actors) {
    return (
      <Hero data-testid="top-actors" className="bg-gray-100 pt-2">
        <h1 className="text-2xl md:text-4xl font-bold text-black my-4">
          Top Actors
        </h1>
        <div data-testid="top-actors-error">Error loading actors.</div>
      </Hero>
    );
  }

  return (
    <Hero data-testid="top-actors" className="bg-gray-100 pt-2">
      <h1 className="text-2xl md:text-4xl font-bold text-black my-4">
        Top Actors
      </h1>
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4"
        data-testid="top-actors-list"
      >
        {actors.map((actor) => {
          return (
            <Link key={actor.id} to={`/actors/${actor.id}`} className="block">
              <ActorCard actor={actor} />
            </Link>
          );
        })}
      </div>
    </Hero>
  );
};

export default TopActors;
