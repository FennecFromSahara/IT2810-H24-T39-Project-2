import { Link } from "react-router-dom";
import { Actor } from "../../../../backend/src/data/actors";
import useIMDBStore from "../../lib/store/IMDBStore";

export default function ActorSection() {
  // Get the search term from Zustand
  const {
    searchParameters: { name },
  } = useIMDBStore();

  // Filter actors based on the search term
  const filteredActors = Actor.filter((actor) =>
    actor.name.toLowerCase().includes(name.toLowerCase()),
  );

  return (
    <div className="actor-section p-4">
      {/* Grid Layout for Actor Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredActors.map((actor) => (
          <Link
            to={`/actors/${actor.id}`} // Dynamic link to actor details page
            key={actor.id}
            className="actor-card shadow-md border rounded-lg overflow-hidden bg-white hover:shadow-lg transition-shadow"
          >
            <img
              src={actor.photoUrl || "/path/to/default-image.jpg"} // Fallback image
              alt={actor.name}
              className="w-full h-48 object-cover"
            />
            <div className="p-3">
              <h2 className="text-lg font-bold">{actor.name}</h2>
              <p className="text-gray-700 text-sm">{actor.biography}</p>
              <p className="text-gray-700 text-sm">
                <strong>Rating:</strong> {actor.rating}/5
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
