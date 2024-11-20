import Hero from "../layout/Hero";
import { Link } from "react-router-dom";
import { useActors } from "@/hooks/useActors";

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
          const birthDate = new Date(actor.birthdate || "");
          const formattedDate = isNaN(birthDate.getTime())
            ? "Unknown"
            : birthDate.toLocaleDateString();
          return (
            <Link
              key={actor.id}
              to={`/actors/${actor.id}`} // Corrected syntax
              className="block"
              data-testid="top-actor-card"
            >
              <div className="flex flex-col justify-between h-full shadow-md border rounded-lg overflow-hidden bg-white hover:shadow-lg transition-shadow">
                <img
                  src={actor.imageurl || "/path/to/default-image.jpg"}
                  alt={actor.fullname}
                  className="w-full h-64 object-cover"
                />
                <div className="p-4 flex flex-col justify-between flex-grow">
                  <div>
                    <h2 className="text-lg font-bold mb-2">{actor.fullname}</h2>
                    <p className="text-gray-500 mb-2">
                      <strong>Born:</strong> {formattedDate || "N/A"}
                    </p>
                  </div>
                  <Link
                    to={`/actors/${actor.id}`} // Corrected syntax
                    className="text-blue-500 hover:underline mt-2"
                  >
                    View Biography
                  </Link>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </Hero>
  );
};

export default TopActors;
