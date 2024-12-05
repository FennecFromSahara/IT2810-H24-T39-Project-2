import ActorSearchOptions from "../components/discoverActors/ActorSearchOptions/ActorSearchOptions";
import ActorSection from "../components/discoverActors/ActorSection/ActorSection";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import useIMDBStore from "@/lib/store/IMDBStore";
import { useEffect, useState } from "react";

/**
 * Discover actors page with search options and a list of actors
 */
export default function DiscoverActorsPage() {
  const {
    actorSearchParameters: { name },
    setActorSearchParameters: { setName },
    setActorDiscoverPagination: { resetPage },
  } = useIMDBStore();

  const [debouncedName, setDebouncedName] = useState(name);

  // Effect to debounce title search
  useEffect(() => {
    const timer = setTimeout(() => {
      setName(debouncedName);
      resetPage();
    }, 300);

    return () => clearTimeout(timer);
  }, [debouncedName, setName, resetPage]);

  return (
    <div className="flex-col items-center justify-center">
      <h1 className="text-4xl text-center m-10 mx-auto">Discover actors</h1>

      <div className="flex m-4 gap-2 justify-center">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">
              <SlidersHorizontal /> Filters
            </Button>
          </SheetTrigger>
          <SheetContent side={"left"}>
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription>
                Filter and sort actors by year, nationality and more.
              </SheetDescription>
            </SheetHeader>
            <ActorSearchOptions />
          </SheetContent>
        </Sheet>
        <Input
          id="name"
          type="search"
          placeholder="Search actors"
          className="w-1/2"
          onChange={(e) => setDebouncedName(e.currentTarget.value)}
          value={debouncedName}
        />
      </div>

      <ActorSection />
    </div>
  );
}
