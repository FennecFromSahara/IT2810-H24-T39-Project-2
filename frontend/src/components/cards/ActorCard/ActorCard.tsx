import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Actor } from "@/lib/types";

interface ActorCardProps {
  /**
   * Actor object containing actor details
   */
  actor: Actor;
}

/**
 * Actor card component to display actor details
 */
export default function ActorCard({ actor }: ActorCardProps) {
  return (
    <Link to={`/actors/${actor.id}`} className="block">
      <Card
        className="overflow-hidden shadow-foreground/10 hover:ring-1 hover:ring-muted-foreground hover:shadow-foreground/10 dark:shadow-foreground/5 dark:hover:shadow-foreground/5 hover:shadow-lg transition-shadow duration-300"
        data-testid="actor-card"
      >
        <img
          src={actor.imageurl}
          alt={actor.fullname}
          className="w-full h-full aspect-[2/3] object-cover"
        />
        <CardHeader className="pb-2">
          <CardTitle>{actor.fullname}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{actor.Country.name}</p>
          <time
            dateTime={new Date(actor.birthdate).toISOString()}
            className="text-sm text-muted-foreground"
          >
            Born:{" "}
            {new Date(actor.birthdate)
              .toLocaleDateString("en-GB", {
                year: "numeric",
                month: "2-digit",
                day: "2-digit",
              })
              .replace(/\//g, ".")}
          </time>
        </CardContent>
      </Card>
    </Link>
  );
}
