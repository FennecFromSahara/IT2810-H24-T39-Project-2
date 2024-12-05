import Hero from "@/components/layout/Hero";
import { useActors } from "@/hooks/useActors";
import ActorCard from "@/components/cards/ActorCard/ActorCard";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

/**
 * Component to display the top actors.
 */
const TopActors = () => {
  const { actors, loading, error } = useActors({
    limit: 24,
    sortBy: "moviecount",
    sortOrder: "desc",
  });

  if (loading) {
    return (
      <Hero data-testid="top-actors-list">
        <h1 className="text-2xl md:text-4xl font-bold my-4">Top Actors</h1>
        <div data-testid="top-actors-loading">Loading...</div>
      </Hero>
    );
  }

  if (error || !actors) {
    return (
      <Hero data-testid="top-actors-list">
        <h1 className="text-2xl md:text-4xl font-bold my-4">Top Actors</h1>
        <div data-testid="top-actors-error">Error loading actors.</div>
      </Hero>
    );
  }

  return (
    <div data-testid="top-actors" className="pb-4 mx-14">
      <h1 className="text-2xl md:text-4xl font-bold my-4 ">Top Actors</h1>

      <Carousel className="w-full" opts={{ slidesToScroll: "auto" }}>
        <CarouselContent className="-ml-2" data-testid="top-actors-list">
          {actors.map((actor) => (
            <CarouselItem
              key={actor.id}
              className="pl-2 sm:basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5 2xl:basis-1/6"
            >
              <div className="p-1">
                <ActorCard key={actor.id} actor={actor} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
};

export default TopActors;
