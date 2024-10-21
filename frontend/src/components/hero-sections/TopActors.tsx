import Hero from "../layout/Hero";
import ActorCard from "../cards/ActorCard";
import { Actor } from "@/lib/types";

interface TopActorsProps {
  actors: Actor[];
}

export default function TopActors({ actors }: TopActorsProps) {
  return (
    <Hero className="bg-gray-100">
      <h1 className="text-2xl md:text-4xl font-bold text-black my-4">
        Top Actors
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4">
        {actors.map((actor) => (
          <ActorCard key={actor.id} actor={actor} />
        ))}
      </div>
    </Hero>
  );
}
