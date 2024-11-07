import { useState } from "react";
import { Search, Type } from "lucide-react";
import useIMDBStore from "../../lib/store/IMDBStore";

export default function ActorSearchOptions() {
  const {
    setSearchParameters: { setName },
  } = useIMDBStore();
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearch = () => {
    setName(searchTerm); // Update Zustand store with the search term
  };

  return (
    <section className="bg-blue-50 p-5 flex-col items-start justify-center m-4 shadow-md rounded-lg border h-fit md:w-full lg:w-full">
      <h2 className="text-xl text-center mb-3 font-semibold">Search Actors</h2>
      <div className="flex flex-col">
        <div className="m-2">
          <label htmlFor="name" className="flex gap-2 items-center">
            <Type size={20} className="inline" />
            Name
          </label>
          <input
            type="search"
            placeholder="Search actors..."
            className="w-full py-2 pl-10 pr-4 text-gray-900 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.currentTarget.value)} // Update searchTerm in local state
          />
        </div>

        <button
          className="m-5 p-2 flex rounded-lg bg-blue-400 text-white justify-center gap-3 hover:bg-blue-500 items-center w-[120px] mx-auto"
          onClick={handleSearch} // Call handleSearch on click
        >
          Search
          <Search size={20} className="" />
        </button>
      </div>
    </section>
  );
}
