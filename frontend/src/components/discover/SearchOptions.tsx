import { useEffect, useState } from "react";
import useIMDBStore from "../../lib/store/IMDBStore";
import {
  Columns3,
  ArrowDownNarrowWide,
  Calendar,
  RotateCcw,
} from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { useGenres } from "@/hooks/useGenres";
import { Checkbox } from "../ui/checkbox";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";

export default function SearchOptions() {
  const {
    searchParameters: { genres, sortby, startYear, endYear },
    setSearchParameters: {
      setGenres,
      toggleGenre,
      setSortBy,
      setStartYear,
      setEndYear,
    },
    setDiscoverPagination: { resetPage },
  } = useIMDBStore();

  const currentYear = new Date().getFullYear();

  // Local state for debouncing
  const [debouncedYearRange, setDebouncedYearRange] = useState([
    startYear,
    endYear,
  ]);

  const {
    genres: fetchedGenres,
    loading: genresLoading,
    error: genresError,
  } = useGenres();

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
    setDebouncedYearRange([1900, currentYear]);
    setStartYear(1900);
    setEndYear(currentYear);
    setGenres([]);
    setSortBy("");
    resetPage();
  };

  return (
    <section className="mt-4 flex flex-col align-middle">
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
          data-testid="year-range-slider"
          defaultValue={[1900, currentYear]}
          min={1900}
          max={currentYear}
          step={1}
          minStepsBetweenThumbs={10}
          onValueChange={(values) => setDebouncedYearRange(values)}
          value={debouncedYearRange}
          className="mt-4"
        />
        <div className="flex justify-between text-muted-foreground mt-2">
          <span>{debouncedYearRange[0]}</span>
          <span>{debouncedYearRange[1]}</span>
        </div>
      </div>

      <Separator className="m-2" />

      {/* Genre */}
      <div className="m-2">
        <Label className="flex gap-2 items-center text-base pb-4">
          <Columns3 size={20} className="inline" />
          Genres
        </Label>

        <div className="grid grid-cols-2 gap-2 ">
          {genresLoading ? (
            <p>Loading genres...</p>
          ) : genresError ? (
            <p>Error loading genres</p>
          ) : (
            fetchedGenres.map((g) => (
              <div className="flex items-center gap-1" key={g.id}>
                <Checkbox
                  id={g.id}
                  data-testid={`genre-checkbox-${g.name}`}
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
      </div>

      <Separator className="m-2" />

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
          <SelectTrigger className="w-full mt-2" data-testid="sort-by-select">
            <SelectValue placeholder="Featured" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="none">Featured</SelectItem>
              <SelectItem value="+imdbRating" data-testid="sort-by-worst">Worst rating</SelectItem>
              <SelectItem value="-imdbRating">Best rating</SelectItem>
              <SelectItem value="+releaseYear">Oldest</SelectItem>
              <SelectItem value="-releaseYear">Newest</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      {/* Reset button */}
      <Button
        className="m-5 gap-3 w-[100px] mx-auto"
        onClick={handleReset}
        data-testid="reset-filters-button"
      >
        Reset
        <RotateCcw size={20} />
      </Button>
    </section>
  );
}
