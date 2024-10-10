import * as React from "react";
import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/card";

interface ActorProps {
  actor: {
    photo: string;
    name: string;
    bio: string;
  };
}

const ActorCard: React.FC<ActorProps> = ({ actor }) => {
  return (
    <Card className="actor-card shadow-md border rounded-lg overflow-hidden bg-white">
      <CardHeader className="p-4">
        <div className="bg-gray-300 w-full h-64 flex items-center justify-center">
          <img
            src={actor.photo}
            alt={`${actor.name} Poster`}
            className="w-full h-full object-cover"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <CardTitle className="actor-name text-xl font-bold">
          {actor.name}
        </CardTitle>
        <CardDescription className="actor-bio text-gray-700">
          {actor.bio}
        </CardDescription>
      </CardContent>
      <CardFooter className="p-4">
        <div className="text-sm text-gray-500">More info...</div>
      </CardFooter>
    </Card>
  );
};

export default ActorCard;
