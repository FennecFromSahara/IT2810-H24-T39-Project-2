import { useEffect, useState } from "react";
import useIMDBStore from "../../../lib/store/IMDBStore";
import { ArrowDownNarrowWide, Calendar, RotateCcw, Globe } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { useCountries } from "@/hooks/useCountries";

import { Label } from "../../ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "../../ui/button";
import { Separator } from "../../ui/separator";

/**
 * Component for filtering and sorting actors
 */
export default function ActorSearchOptions() {
  const {
    actorSearchParameters: { countryId, sortby, startYear, endYear },
    setActorSearchParameters: {
      setCountryId,
      setSortBy,
      setStartYear,
      setEndYear,
    },
    setActorDiscoverPagination: { resetPage },
  } = useIMDBStore();

  const currentYear = new Date().getFullYear();

  // Local state for debouncing
  const [debouncedYearRange, setDebouncedYearRange] = useState([
    startYear,
    endYear,
  ]);

  const {
    countries: fetchedCountries,
    loading: countriesLoading,
    error: countriesError,
  } = useCountries();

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
    setCountryId(null);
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

      {/* Country select */}
      <div className="m-2">
        <Label htmlFor="country" className="flex gap-2 items-center text-base">
          <Globe size={20} className="inline" />
          Nationality
        </Label>

        {countriesLoading ? (
          <p>Loading countries...</p>
        ) : countriesError ? (
          <p>Error loading countries</p>
        ) : (
          <Select
            value={countryId == null ? "0" : countryId}
            onValueChange={(value) => {
              if (value === "0") {
                setCountryId(null);
              } else {
                setCountryId(value);
              }
              resetPage();
            }}
          >
            <SelectTrigger
              id="country"
              className="w-full mt-2"
              data-testid="sort-by-nationality"
            >
              <SelectValue placeholder="Any" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="0">Any</SelectItem>
                {fetchedCountries.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        )}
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
          <SelectTrigger
            id="sortby"
            className="w-full mt-2"
            data-testid="sort-by-select"
          >
            <SelectValue placeholder="None" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectItem value="none">None</SelectItem>
              <SelectItem value="+fullname">Name ascending</SelectItem>
              <SelectItem value="-fullname">Name descending</SelectItem>
              <SelectItem value="+birthdate">Oldest</SelectItem>
              <SelectItem value="-birthdate">Youngest</SelectItem>
              <SelectItem value="+moviecount">
                Least number of movies
              </SelectItem>
              <SelectItem value="-moviecount">Most number of movies</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
      {/* Reset button */}
      <Button
        className="m-5 gap-3 w-[100px] mx-auto"
        onClick={handleReset}
        data-testid="reset-filter"
      >
        Reset
        <RotateCcw size={20} />
      </Button>
    </section>
  );
}
