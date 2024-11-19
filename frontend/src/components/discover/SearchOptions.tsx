import { useEffect, useState } from "react";
import useIMDBStore from "../../lib/store/IMDBStore";
import {
  Type,
  Columns3,
  ArrowDownNarrowWide,
  Calendar,
  RotateCcw,
} from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { useGenres } from "@/hooks/useGenres";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "../ui/button";

export default function SearchOptions() {
  const {
    searchParameters: { title, genres, sortby, startYear, endYear },
    setSearchParameters: {
      setGenres,
      toggleGenre,
      setSortBy,
      setTitle,
      setStartYear,
      setEndYear,
    },
    setDiscoverPagination: { resetPage },
  } = useIMDBStore();

  const currentYear = new Date().getFullYear();

  // Local states for debouncing
  const [debouncedTitle, setDebouncedTitle] = useState(title);
  const [debouncedYearRange, setDebouncedYearRange] = useState([
    startYear,
    endYear,
  ]);

  const {
    genres: fetchedGenres,
    loading: genresLoading,
    error: genresError,
  } = useGenres();

  // Effect to debounce title search
  useEffect(() => {
    const timer = setTimeout(() => {
      setTitle(debouncedTitle);
      resetPage();
    }, 100);

    return () => clearTimeout(timer);
  }, [debouncedTitle, setTitle, resetPage]);

  // Effect to debounce year range slider
  useEffect(() => {
    const timer = setTimeout(() => {
      setStartYear(debouncedYearRange[0]);
      setEndYear(debouncedYearRange[1]);
      resetPage();
    }, 300);

    return () => clearTimeout(timer);
  }, [debouncedYearRange, setStartYear, setEndYear, resetPage]);

  // Reset all filters to default values
  const handleReset = () => {
    setDebouncedTitle("");
    setDebouncedYearRange([1900, currentYear]);
    setTitle("");
    setStartYear(1900);
    setEndYear(currentYear);
    setGenres([]);
    setSortBy("");
    resetPage();
  };

  return (
    <section className="p-5 flex-col items-start justify-center m-4 shadow-md rounded-lg border h-fit md:w-2/5 md:max-w-[350px]">
      <h2 className="text-xl text-center mb-3 font-semibold">Filter results</h2>
      <div className="flex flex-col align-middle ">
        {/* Title search input */}
        <div className="m-2">
          <Label htmlFor="title" className="flex gap-2 items-center text-base">
            <Type size={20} className="inline" />
            Title
          </Label>
          <Input
            id="title"
            type="search"
            placeholder="Search movies, TV shows"
            className="w-full mt-2"
            onChange={(e) => setDebouncedTitle(e.currentTarget.value)}
            value={debouncedTitle}
          />
        </div>

        {/* Year Range Slider */}
        <div className="m-2">
          <Label
            htmlFor="yearRange"
            className="flex gap-2 items-center text-base"
          >
            <Calendar size={20} className="inline" />
            Year Range
          </Label>
          <Slider
            id="yearRange"
            defaultValue={[1900, currentYear]}
            min={1900}
            max={currentYear}
            step={1}
            minStepsBetweenThumbs={10}
            onValueChange={(values) => setDebouncedYearRange(values)}
            value={debouncedYearRange}
            className="mt-4"
          />
          <div className="flex justify-between text-gray-700 mt-2">
            <span>{debouncedYearRange[0]}</span>
            <span>{debouncedYearRange[1]}</span>
          </div>
        </div>

        {/* Genre Accordion */}
        <Accordion type="single" collapsible className="m-2">
          <AccordionItem value="item-1">
            <AccordionTrigger>
              <div className="flex gap-2 items-center text-base">
                <Columns3 size={20} className="inline" />
                Genres
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {genresLoading ? (
                  <p>Loading genres...</p>
                ) : genresError ? (
                  <p>Error loading genres</p>
                ) : (
                  fetchedGenres.map((g) => (
                    <div className="flex items-center gap-1" key={g.id}>
                      <Checkbox
                        id={g.id}
                        checked={genres.includes(g.name)}
                        onCheckedChange={() => {
                          toggleGenre(g.name);
                          resetPage();
                        }}
                      />
                      <Label htmlFor={g.id}>{g.name}</Label>
                    </div>
                  ))
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* Sort by dropdown */}
        <div className="m-2">
          <Label htmlFor="sortBy" className="flex gap-2 items-center text-base">
            <ArrowDownNarrowWide size={20} className="inline" />
            Sort by
          </Label>
          <Select
            value={sortby}
            onValueChange={(value) => {
              setSortBy(value === "none" ? "" : value);
              resetPage();
            }}
          >
            <SelectTrigger className="w-full mt-2">
              <SelectValue placeholder="None" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="none">None</SelectItem>
                <SelectItem value="+imdbRating">Worst rating</SelectItem>
                <SelectItem value="-imdbRating">Best rating</SelectItem>
                <SelectItem value="+releaseYear">Oldest</SelectItem>
                <SelectItem value="-releaseYear">Newest</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        {/* Reset button */}
        <Button className="m-5 gap-3 w-[100px] mx-auto" onClick={handleReset}>
          Reset
          <RotateCcw size={20} />
        </Button>
      </div>
    </section>
  );
}
