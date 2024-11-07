import { useParams } from "react-router-dom";
import { Actor } from "../../../backend/src/data/actors";
import Hero from "@/components/layout/Hero";
import { Star, Calendar } from "lucide-react";

export default function ActorDetails() {
  const { id } = useParams<{ id: string }>(); // Grab the actor ID from the URL parameters
  const actorId = parseInt(id || "", 10); // Convert the ID to a number for comparison

  // Handle invalid actor ID
  if (isNaN(actorId)) {
    return (
      <div className="flex items-center justify-center h-screen">
        <h2 className="text-2xl font-bold">
          Invalid Actor ID. Please check the URL or go back to the homepage.
        </h2>
      </div>
    );
  }

  // Find the actor by ID
  const actor = Actor.find((a) => a.id === actorId);

  // Handle the case when actor is not found
  if (!actor) {
    return (
      <div className="flex items-center justify-center h-screen">
        <h2 className="text-2xl font-bold">
          Actor not found. Please check the URL or go back to the homepage.
        </h2>
      </div>
    );
  }

  // Format birth date
  const birthDate = new Date(actor.birthDate);
  const formattedDate = isNaN(birthDate.getTime())
    ? "Unknown"
    : birthDate.toLocaleDateString();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        backgroundImage={actor.photoUrl || "/path/to/default-image.jpg"} // Fallback image
        className="h-[50vh] flex items-end bg-gray-100 md:pb-24"
      >
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-black mb-4">
            {actor.name}
          </h1>
        </div>
      </Hero>

      {/* Main Content Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:space-x-8">
          <img
            src={actor.photoUrl || "/path/to/default-image.jpg"} // Fallback image
            alt={`${actor.name} Photo`}
            className="w-full md:w-1/3 rounded-lg shadow-md object-cover"
          />
          <div className="mt-6 md:mt-0 md:w-2/3">
            <h2 className="text-2xl font-semibold mb-4">Biography</h2>
            <p className="text-gray-700 mb-6">{actor.biography}</p>

            <div className="flex items-center mb-4">
              <Star className="w-5 h-5 text-yellow-500 mr-2" />
              <span className="text-gray-800">{actor.rating}/5</span>
            </div>

            <div className="flex items-center mb-4">
              <Calendar className="w-5 h-5 text-gray-500 mr-2" />
              <span className="text-gray-800">Birth Date: {formattedDate}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
