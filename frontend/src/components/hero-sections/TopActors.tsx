import Hero from "../layout/Hero";
import ActorCard from "../cards/ActorCard";
import { Actor } from "../../../../backend/src/data/actors";
import { Link } from "react-router-dom"; // Import Link for navigation

const topActors = Actor.slice(0, 4);

const TopActors = () => {
  return (
    <Hero className="bg-gray-100">
      <h1 className="text-2xl md:text-4xl font-bold text-black my-4">
        Top Actors
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 py-4">
        {topActors.map((actor) => (
          <Link
            key={actor.id}
            to={`/actors/${actor.id}`} // Dynamic link to actor details
            className="block"
          >
            <div className="flex flex-col justify-between h-full shadow-md border rounded-lg overflow-hidden bg-white hover:shadow-lg transition-shadow">
              <img
                src={actor.photoUrl || "/path/to/default-image.jpg"}
                alt={actor.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-4 flex flex-col justify-between flex-grow">
                <div>
                  <h2 className="text-lg font-bold mb-2">{actor.name}</h2>
                  <p className="text-gray-500 mb-2">
                    <strong>Born:</strong> {actor.birthDate}
                  </p>
                  <p className="text-yellow-500 mb-2">
                    <strong>Rating:</strong> {actor.rating}/10
                  </p>
                </div>
                <Link
                  to={`/actors/${actor.id}`}
                  className="text-blue-500 hover:underline mt-2"
                >
                  View Biography
                </Link>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </Hero>
  );
};

export default TopActors;
