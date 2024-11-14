import { Link } from "react-router-dom";
import { useActors } from "@/hooks/useActors";
import useIMDBStore from "../../lib/store/IMDBStore";

export default function ActorSection() {
  // Get the search term from Zustand
  const {
    searchParameters: { name },
  } = useIMDBStore();

  // Use the useActors hook to fetch actors based on the search term
  const { actors, loading, error } = useActors({
    search: name || "",
    limit: 20,
  });

  if (loading) {
    return <div>Loading actors...</div>;
  }

  if (error || !actors) {
    return <div>Error loading actors.</div>;
  }

  if (actors.length === 0) {
    return <div>No actors found.</div>;
  }

  return (
    <div className="actor-section p-4">
      {/* Grid Layout for Actor Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {actors.map((actor) => (
          <Link
            to={`/actors/${actor.id}`}
            key={actor.id}
            className="actor-card shadow-md border rounded-lg overflow-hidden bg-white hover:shadow-lg transition-shadow"
          >
            <img
              src={actor.imageurl || "/path/to/default-image.jpg"}
              alt={actor.fullname}
              className="w-full h-48 object-cover"
            />
            <div className="p-3">
              <h2 className="text-lg font-bold">{actor.fullname}</h2>
              <p className="text-gray-700 text-sm">{actor.birthdate}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
