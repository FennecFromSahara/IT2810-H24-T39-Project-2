import { useState, useEffect } from "react";
import { useDebounce } from "@/hooks/useDebounce";

import SearchOptions from "../components/discover/SearchOptions/SearchOptions";
import MovieSection from "../components/discover/MovieSection/MovieSection";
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
import { ScrollArea } from "@/components/ui/scroll-area";

/**
 * Discover movies page with search options and a list of movies
 */
export default function DiscoverPage() {
  const {
    searchParameters: { title },
    setSearchParameters: { setTitle },
    setDiscoverPagination: { resetPage },
  } = useIMDBStore();

  const [titleInput, setTitleInput] = useState(title);
  const debouncedTitle = useDebounce(titleInput, 300);

  // Effect to update the store when debouncedTitle changes
  useEffect(() => {
    setTitle(debouncedTitle);
    resetPage();
  }, [debouncedTitle, setTitle, resetPage]);

  return (
    <>
      <h1 className="text-4xl text-center m-10 mx-auto">Discover Movies</h1>
      <div className="flex m-4 gap-2 justify-center">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" data-testid="filter-button">
              <SlidersHorizontal /> Filters
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            {/* Scroll area for smaller screens */}
            <ScrollArea className="h-full">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
                <SheetDescription>
                  Filter and sort movies by genre, year, and more.
                </SheetDescription>
              </SheetHeader>
              <SearchOptions />
            </ScrollArea>
          </SheetContent>
        </Sheet>
        <Input
          id="title"
          type="search"
          placeholder="Search movies"
          className="w-1/2"
          onChange={(e) => setTitleInput(e.currentTarget.value)}
          value={titleInput}
          data-testid="search-input"
        />
      </div>

      <MovieSection />
    </>
  );
}
