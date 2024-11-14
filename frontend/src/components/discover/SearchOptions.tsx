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

  const inputdivclass = "m-2";
  const inputclass =
    "w-full py-2 pl-10 pr-4 text-gray-900 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2";

  return (
    <section className="bg-blue-50 p-5 flex-col items-start justify-center m-4 shadow-md rounded-lg border h-fit md:w-2/5 md:max-w-[350px]">
      <h2 className="text-xl text-center mb-3 font-semibold">Filter results</h2>
      <div className="flex flex-col align-middle ">
        <div className={inputdivclass}>
          <label htmlFor="title" className="flex gap-2 items-center">
            <Type size={20} className="inline" />
            Title
          </label>
          <input
            type="search"
            placeholder="Search movies, TV shows"
            className={inputclass}
            onChange={(e) => setDebouncedTitle(e.currentTarget.value)}
            value={debouncedTitle}
          />
        </div>

        {/* Year Range Slider */}
        <div className={inputdivclass}>
          <label htmlFor="yearRange" className="flex gap-2 items-center">
            <Calendar size={20} className="inline" />
            Year Range
          </label>
          <Slider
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

        <Accordion type="single" collapsible className="m-2">
          <AccordionItem value="item-1">
            <AccordionTrigger>
              <label
                htmlFor="genre"
                className="flex gap-2 items-center text-base font-normal"
              >
                <Columns3 size={20} className="inline" />
                Genres
              </label>
            </AccordionTrigger>
            <AccordionContent>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {genresLoading ? (
                  <p>Loading genres...</p>
                ) : genresError ? (
                  <p>Error loading genres</p>
                ) : (
                  fetchedGenres.map((g) => (
                    <label key={g.id} className="flex items-center gap-1">
                      <Checkbox
                        checked={genres.includes(g.name)}
                        onCheckedChange={() => {
                          toggleGenre(g.name);
                          resetPage();
                        }}
                      />
                      {g.name}
                    </label>
                  ))
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className={inputdivclass}>
          <label htmlFor="sortBy" className="flex gap-2 items-center">
            <ArrowDownNarrowWide size={20} className="inline" />
            Sort by
          </label>
          <select
            onChange={(e) => {
              setSortBy(e.currentTarget.value);
              resetPage();
            }}
            className={inputclass}
            value={sortby}
          >
            <option value="">None</option>
            <option value="+imdbRating">Rating ASC</option>
            <option value="-imdbRating">Rating DESC</option>
            <option value="+releaseYear">Year ASC</option>
            <option value="-releaseYear">Year DESC</option>
          </select>
        </div>

        <button
          className="m-5 p-2 flex rounded-lg bg-blue-400 text-white justify-center gap-3 align-middle hover:bg-blue-500 items-center w-[100px] mx-auto"
          onClick={handleReset}
        >
          Reset
          <RotateCcw size={20} />
        </button>
      </div>
    </section>
  );
}
