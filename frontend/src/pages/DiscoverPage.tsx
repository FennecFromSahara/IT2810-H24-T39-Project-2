import SearchOptions from "../components/discover/SearchOptions";
import MovieSection from "../components/discover/MovieSection";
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

export default function DiscoverPage() {
  const {
    searchParameters: { title },
    setSearchParameters: { setTitle },
    setDiscoverPagination: { resetPage },
  } = useIMDBStore();

  const [debouncedTitle, setDebouncedTitle] = useState(title);

  // Effect to debounce title search
  useEffect(() => {
    const timer = setTimeout(() => {
      setTitle(debouncedTitle);
      resetPage();
    }, 300);

    return () => clearTimeout(timer);
  }, [debouncedTitle, setTitle, resetPage]);

  return (
    <>
      <h1 className="text-4xl text-center m-10 mx-auto">Discover movies</h1>
      <div className="flex m-4 gap-2 justify-center">
        <Sheet>
          <SheetTrigger asChild>
            <Button className="">
              <SlidersHorizontal /> Filters
            </Button>
          </SheetTrigger>
          <SheetContent side={"left"}>
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
              <SheetDescription>
                Filter and sort movies by genre, year, and more.
              </SheetDescription>
            </SheetHeader>
            <SearchOptions />
          </SheetContent>
        </Sheet>
        <Input
          id="title"
          type="search"
          placeholder="Search movies"
          className="w-1/2"
          onChange={(e) => setDebouncedTitle(e.currentTarget.value)}
          value={debouncedTitle}
        />
      </div>

      <MovieSection />
    </>
  );
}
