import { useState } from "react";
import { Search, Type, Calendar, Globe } from "lucide-react";
import useIMDBStore from "../../lib/store/IMDBStore";

export default function ActorSearchOptions() {
  const {
    setSearchParameters: { setName, setBirthdate, setNationality },
  } = useIMDBStore();

  const [searchTerm, setSearchTerm] = useState<string>("");
  const [birthdateRange, setBirthdateRange] = useState<string>("any");
  const [nationality, setNationalityFilter] = useState<string>("any");

  const handleSearch = () => {
    setName(searchTerm);
    setBirthdate(birthdateRange);
    setNationality(nationality);
  };

  const handleReset = () => {
    setSearchTerm("");
    setBirthdateRange("any");
    setNationalityFilter("any");
    setName("");
    setBirthdate("");
    setNationality("");
  };

  return (
    <section className="p-6 rounded-lg bg-gray-50 shadow-md">
      <h2 className="text-lg font-semibold mb-4">Filter Results</h2>

      {/* Name Filter */}
      <div className="flex flex-col mb-4">
        <label htmlFor="name" className="text-sm font-medium text-gray-700">
          <Type size={16} className="inline mr-2" />
          Name
        </label>
        <input
          id="name"
          type="text"
          placeholder="Search actors..."
          className="w-full py-2 px-3 text-gray-900 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.currentTarget.value)}
        />
      </div>

      {/* Birthdate Range Dropdown */}
      <div className="flex flex-col mb-4">
        <label htmlFor="birthdate" className="text-sm font-medium text-gray-700">
          <Calendar size={16} className="inline mr-2" />
          Birthdate Range
        </label>
        <select
          id="birthdate"
          className="w-full py-2 px-3 text-gray-900 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={birthdateRange}
          onChange={(e) => setBirthdateRange(e.currentTarget.value)}
        >
          <option value="any">Any</option>
          <option value="1900-1950">1900-1950</option>
          <option value="1951-2000">1951-2000</option>
          <option value="2001-2023">2001-2023</option>
        </select>
      </div>

      {/* Nationality Dropdown */}
      <div className="flex flex-col mb-4">
        <label htmlFor="nationality" className="text-sm font-medium text-gray-700">
          <Globe size={16} className="inline mr-2" />
          Nationality
        </label>
        <select
          id="nationality"
          className="w-full py-2 px-3 text-gray-900 rounded-md border focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={nationality}
          onChange={(e) => setNationalityFilter(e.currentTarget.value)}
        >
          <option value="any">Any</option>
          <option value="american">American</option>
          <option value="british">British</option>
          <option value="french">French</option>
          <option value="indian">Indian</option>
          <option value="japanese">Japanese</option>
        </select>
      </div>

      {/* Buttons */}
      <div className="flex justify-between mt-4">
        <button
          onClick={handleSearch}
          className="w-1/2 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition"
        >
          Search
          <Search size={16} className="inline ml-1" />
        </button>
        <button
          onClick={handleReset}
          className="w-1/2 ml-2 bg-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-400 transition"
        >
          Reset
        </button>
      </div>
    </section>
  );
}
