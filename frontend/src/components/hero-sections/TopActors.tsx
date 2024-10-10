
import Hero from "../layout/Hero";
import ActorCard from "../cards/ActorCard";
import { actors } from "../../../../backend/actors.ts";

const TopActors = () => {
    return (
      <Hero className="bg-gray-100">
        <h1>Top Actors</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {actors.map((actor, index) => (
            <ActorCard key={index} actor={actor} />
          ))}
        </div>
      </Hero>
    );
  };
  
  export default TopActors;