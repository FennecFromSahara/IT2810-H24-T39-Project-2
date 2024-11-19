import { Actor } from "@/lib/types";

interface ActorCardProps {
  actor: Actor;
}

export default function ActorCard({ actor }: ActorCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      {actor.imageurl ? (
        <img
          src={actor.imageurl}
          alt={actor.fullname}
          className="w-full h-48 object-cover rounded-t-lg"
        />
      ) : (
        <div className="w-full h-48 bg-gray-200 flex items-center justify-center rounded-t-lg">
          <span>No Image</span>
        </div>
      )}
      <div className="mt-4">
        <h2 className="text-xl font-semibold">{actor.fullname}</h2>
        {actor.description && (
          <p className="text-gray-600 mt-2">{actor.description}</p>
        )}
        <div className="mt-2">
          <h3 className="font-semibold">Movies:</h3>
          <ul className="list-disc list-inside">
            {actor.movieActors.map((ma) => (
              <li key={ma.movieId}>{ma.movie.title}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
