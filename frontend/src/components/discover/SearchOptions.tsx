import useIMDBStore from "../../lib/store/IMDBStore";
import {
  Search,
  Type,
  Calendar,
  Columns3,
  ArrowDownNarrowWide,
} from "lucide-react";
import { useState } from "react";

export default function SearchOptions() {
  const {
    setSearchParameters: { setGenre, setSortBy, setTitle, setYear },
  } = useIMDBStore();

  // Local state to hold input values
  const [title, setLocalTitle] = useState("");
  const [year, setLocalYear] = useState("");
  const [genre, setLocalGenre] = useState("");
  const [sortBy, setLocalSortBy] = useState("");

  const handleSearch = () => {
    // Update the store only when the search button is pressed
    setTitle(title);
    setYear(year);
    setGenre(genre);
    setSortBy(sortBy);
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
            placeholder="Search movies, TV shows, actors..."
            className={inputclass}
            onChange={(e) => setLocalTitle(e.currentTarget.value)} // Set local title state
          />
        </div>
        <div className={inputdivclass}>
          <label htmlFor="year" className="flex gap-2 items-center">
            <Calendar size={20} className="inline" />
            Year
          </label>
          <input
            type="search"
            placeholder="Year"
            className={inputclass}
            onChange={(e) => setLocalYear(e.currentTarget.value)} // Set local year state
          />
        </div>
        <div className={inputdivclass}>
          <label htmlFor="genre" className="flex gap-2 items-center">
            <Columns3 size={20} className="inline" />
            Genre
          </label>
          <select
            onChange={(e) => setLocalGenre(e.currentTarget.value)} // Set local genre state
            className={inputclass}
          >
            <option value="">None</option>
            <option value="Action">Action</option>
            <option value="Adventure">Adventure</option>
            <option value="Comedy">Comedy</option>
            <option value="Drama">Drama</option>
            <option value="Fantasy">Fantasy</option>
            <option value="Horror">Horror</option>
            <option value="Mystery">Mystery</option>
            <option value="Thriller">Thriller</option>
          </select>
        </div>
        <div className={inputdivclass}>
          <label htmlFor="sortBy" className="flex gap-2 items-center">
            <ArrowDownNarrowWide size={20} className="inline" />
            Sort by
          </label>
          <select
            onChange={(e) => setLocalSortBy(e.currentTarget.value)} // Set local sort by state
            className={inputclass}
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
          onClick={handleSearch} // Call handleSearch on button click
        >
          Search
          <Search size={20} className="" />
        </button>
      </div>
    </section>
  );
}
