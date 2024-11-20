import { useEffect, useState } from "react";
import useIMDBStore from "../../lib/store/IMDBStore";
import {
  ArrowDownNarrowWide,
  Calendar,
  RotateCcw,
  Search,
  Globe,
} from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { useCountries } from "@/hooks/useCountries";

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

export default function ActorSearchOptions() {
  const {
    actorSearchParameters: { name, countryId, sortby, startYear, endYear },
    setActorSearchParameters: {
      setCountryId,
      setSortBy,
      setName,
      setStartYear,
      setEndYear,
    },
    setActorDiscoverPagination: { resetPage },
  } = useIMDBStore();

  const currentYear = new Date().getFullYear();

  // Local states for debouncing
  const [debouncedName, setDebouncedName] = useState(name);
  const [debouncedYearRange, setDebouncedYearRange] = useState([
    startYear,
    endYear,
  ]);

  const {
    countries: fetchedCountries,
    loading: countriesLoading,
    error: countriesError,
  } = useCountries();

  // Effect to debounce title search
  useEffect(() => {
    const timer = setTimeout(() => {
      setName(debouncedName);
      resetPage();
    }, 100);

    return () => clearTimeout(timer);
  }, [debouncedName, setName, resetPage]);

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
    setDebouncedName("");
    setDebouncedYearRange([1900, currentYear]);
    setName("");
    setStartYear(1900);
    setEndYear(currentYear);
    setCountryId(null);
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
            <Search size={20} className="inline" />
            Name
          </Label>
          <Input
            id="name"
            type="search"
            placeholder="Search by name"
            className="w-full mt-2"
            onChange={(e) => setDebouncedName(e.currentTarget.value)}
            value={debouncedName}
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

        {/* Country select */}
        <div className="m-2">
          <Label htmlFor="sortBy" className="flex gap-2 items-center text-base">
            <Globe size={20} className="inline" />
            Nationality
          </Label>
          <div className="grid grid-cols-2 gap-2 mt-2">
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
                <SelectTrigger className="w-full mt-2">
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
        </div>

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
                <SelectItem value="+fullname">Name ascending</SelectItem>
                <SelectItem value="-fullname">Name descending</SelectItem>
                <SelectItem value="+birthdate">Oldest</SelectItem>
                <SelectItem value="-birthdate">Youngest</SelectItem>
                <SelectItem value="+moviecount">
                  Least number of movies
                </SelectItem>
                <SelectItem value="-moviecount">
                  Most number of movies
                </SelectItem>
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
