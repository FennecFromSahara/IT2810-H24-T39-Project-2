import { useParams } from "react-router-dom";
import Hero from "@/components/layout/Hero";
import { Calendar } from "lucide-react";
import { useActor } from "@/hooks/useActor";

export default function ActorDetails() {
  const { id } = useParams<{ id: string }>();
  const numericId = parseInt(id || "", 10);

  if (isNaN(numericId)) {
    return (
      <div className="flex items-center justify-center h-screen">
        <h2 className="text-2xl font-bold">
          Invalid actor ID. Please check the URL or go back to the homepage.
        </h2>
      </div>
    );
  }

  const { actor, loading, error } = useActor(numericId);

  if (loading) {
    return <div>Loading actor details...</div>;
  }

  if (error) {
    console.error(error);
    return <div>Error loading actor details.</div>;
  }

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
  const birthDate = new Date(actor.birthdate || "");
  const formattedDate = isNaN(birthDate.getTime())
    ? "Unknown"
    : birthDate.toLocaleDateString();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero
        backgroundImage={actor.imageurl || "/path/to/default-image.jpg"}
        className="h-[50vh] flex items-end bg-gray-100 md:pb-24"
      >
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold text-black mb-4">
            {actor.fullname}
          </h1>
        </div>
      </Hero>

      {/* Main Content Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row md:space-x-8">
          <img
            src={actor.imageurl || "/path/to/default-image.jpg"}
            alt={`${actor.fullname} Photo`}
            className="w-full md:w-1/3 rounded-lg shadow-md object-cover"
          />
          <div className="mt-6 md:mt-0 md:w-2/3">
            <h2 className="text-2xl font-semibold mb-4">Biography</h2>
            <p className="text-gray-700 mb-6">{actor.description}</p>

            <div className="flex items-center mb-4">
              <Calendar className="w-5 h-5 text-gray-500 mr-2" />
              <span className="text-gray-800">
                Birth Date: {formattedDate}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
