import Hero from "../layout/Hero";
import ActorCard from "../cards/ActorCard";
import { actors } from "../../../../backend/src/data/actors";

const topActors = actors.slice(0, 4);

const TopActors = () => {
  return (
    <Hero className="bg-gray-100">
      <h1 className="text-2xl md:text-4xl font-bold text-black my-4">
        Top Actors
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4">
        {topActors.map((actor, index) => (
          <ActorCard key={index} actor={actor} />
        ))}
      </div>
    </Hero>
  );
};

export default TopActors;
