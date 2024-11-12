import React, { useState, useEffect, useRef } from "react";
import { Search } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useMovies } from "@/hooks/useMovies";
import { useDebounce } from "@/hooks/useDebounce";

interface SearchBarProps {
  placeholder?: string;
  className?: string;
  inputClassName?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search movies...",
  className = "",
  inputClassName = "",
}) => {
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearchTerm = useDebounce(searchInput, 300);

  const navigate = useNavigate();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchInput(e.target.value);
  };

  const onSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      navigate(`/search?query=${encodeURIComponent(searchInput)}`);
      setSearchInput("");
    }
  };

  // Fetch movies based on debounced search term
  const { movies, loading: moviesLoading } = useMovies({
    search: debouncedSearchTerm,
    limit: 5,
  });

  // For closing the search results when clicking outside
  const searchResultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchResultsRef.current &&
        !searchResultsRef.current.contains(event.target as Node)
      ) {
        setSearchInput("");
      }
    };

    if (searchInput) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchInput]);

  return (
    <div className={`relative ${className}`}>
      <div className="relative">
        <input
          type="search"
          placeholder={placeholder}
          className={`w-full py-2 pl-10 pr-4 text-gray-900 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 ${inputClassName}`}
          value={searchInput}
          onChange={handleSearchChange}
          onKeyUp={onSearch}
        />
        <Search
          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          width={20}
          height={20}
        />
      </div>
      {/* Search Results Dropdown */}
      {searchInput && (
        <div
          className="absolute z-10 w-full bg-white text-black mt-2 rounded shadow-lg max-h-64 overflow-y-auto"
          ref={searchResultsRef}
        >
          {moviesLoading && <div className="p-4">Loading...</div>}
          {!moviesLoading && movies.length === 0 && (
            <div className="p-4">No results found.</div>
          )}
          <ul>
            {movies.map((movie) => (
              <li key={movie.id} className="border-b last:border-b-0">
                <Link
                  to={`/movies/${movie.id}`}
                  className="flex items-center p-2 hover:bg-gray-100"
                  onClick={() => setSearchInput("")}
                >
                  <img
                    src={movie.posterUrl}
                    alt={movie.title}
                    className="w-10 h-15 object-cover mr-2"
                  />
                  <span>{movie.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
