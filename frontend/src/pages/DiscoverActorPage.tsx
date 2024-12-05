import { useState, useEffect } from "react";
import { useDebounce } from "@/hooks/useDebounce";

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

/**
 * Discover actors page with search options and a list of actors
 */
export default function DiscoverActorsPage() {
  const {
    actorSearchParameters: { name },
    setActorSearchParameters: { setName },
    setActorDiscoverPagination: { resetPage },
  } = useIMDBStore();

  const [nameInput, setNameInput] = useState(name);
  const debouncedName = useDebounce(nameInput, 300);

  // Effect to update the store when debouncedName changes
  useEffect(() => {
    setName(debouncedName);
    resetPage();
  }, [debouncedName, setName, resetPage]);

  return (
    <div className="flex-col items-center justify-center">
      <h1 className="text-4xl text-center m-10 mx-auto">Discover Actors</h1>

      <div className="flex m-4 gap-2 justify-center">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" data-testid="filter-button">
              <SlidersHorizontal /> Filters
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription>
                Filter and sort actors by year, nationality, and more.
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
          onChange={(e) => setNameInput(e.currentTarget.value)}
          value={nameInput}
          data-testid="search-input"
        />
      </div>

      <ActorSection />
    </div>
  );
}
