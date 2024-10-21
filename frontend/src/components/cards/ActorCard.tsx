import {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
} from "../ui/card";
import { Actor } from "@/lib/types";

export default function ActorCard({ actor }: { actor: Actor }) {
  return (
    <Card className="actor-card shadow-md border rounded-lg overflow-hidden bg-white">
      <CardHeader className="p-4">
        <div className="bg-gray-300 w-full h-64 flex items-center justify-center">
          <img
            src={actor.photoUrl}
            alt={`${actor.fullname} Poster`}
            className="w-full h-full object-cover"
          />
        </div>
      </CardHeader>
      <CardContent className="p-4">
        <CardTitle className="actor-name text-xl font-bold">
          {actor.fullname}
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
}
