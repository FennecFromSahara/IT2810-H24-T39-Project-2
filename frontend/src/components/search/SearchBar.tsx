import React, { useState, useEffect, useRef } from "react";
import { Search } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useMovies } from "@/hooks/useMovies";
import { useActors } from "@/hooks/useActors";
import { useDebounce } from "@/hooks/useDebounce";

interface SearchBarProps {
  placeholder?: string;
  className?: string;
  inputClassName?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search movies or actors...",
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
  const {
    movies,
    loading: moviesLoading,
    error: moviesError,
  } = useMovies({
    search: debouncedSearchTerm,
    limit: debouncedSearchTerm === "" ? 0 : 5,
    
  });

  // Fetch actors based on debounced search term
  const {
    actors,
    loading: actorsLoading,
    error: actorsError,
  } = useActors({
    search: debouncedSearchTerm,
    limit: debouncedSearchTerm === "" ? 0 : 5,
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
          aria-label="Search movies or actors"
          className={`w-full py-2 pl-10 pr-4 text-gray-900 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${inputClassName}`}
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
          className="absolute z-20 w-full bg-white text-black mt-2 rounded-lg shadow-lg max-h-96 overflow-y-auto"
          ref={searchResultsRef}
        >
          {/* Loading State */}
          {(moviesLoading || actorsLoading) && (
            <div className="p-4 text-center text-gray-500">Loading...</div>
          )}

          {/* Error State */}
          {(moviesError || actorsError) && (
            <div className="p-4 text-center text-red-500">
              An error occurred while fetching results.
            </div>
          )}

          {/* No Results */}
          {!moviesLoading &&
            !actorsLoading &&
            !moviesError &&
            !actorsError &&
            movies.length === 0 &&
            actors.length === 0 && (
              <div className="p-4 text-center text-gray-500">
                No results found.
              </div>
            )}

          {/* Content Container */}
          <div className="flex flex-col md:flex-row">
            {/* Movies Section */}
            {movies.length > 0 && (
              <div className="w-full md:w-1/2 px-4 py-2">
                <h3 className="mb-2 text-sm font-semibold text-gray-700 uppercase">
                  Movies
                </h3>
                <ul>
                  {movies.map((movie) => (
                    <li key={`movie-${movie.id}`} className="mb-2 last:mb-0">
                      <Link
                        to={`/movies/${movie.id}`}
                        className="flex items-center p-2 transition-colors duration-200 rounded hover:bg-gray-100"
                        onClick={() => setSearchInput("")}
                      >
                        <img
                          src={movie.posterUrl || "/assets/default-movie.jpg"}
                          alt={movie.title}
                          className="w-12 h-18 object-cover mr-3 rounded"
                          loading="lazy"
                        />
                        <span className="text-sm font-medium text-gray-800">
                          {movie.title}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Actors Section */}
            {actors.length > 0 && (
              <div className="w-full md:w-1/2 px-4 py-2 border-t md:border-t-0 md:border-l border-gray-200">
                <h3 className="mb-2 text-sm font-semibold text-gray-700 uppercase">
                  Actors
                </h3>
                <ul>
                  {actors.map((actor) => (
                    <li key={`actor-${actor.id}`} className="mb-2 last:mb-0">
                      <Link
                        to={`/actors/${actor.id}`}
                        className="flex items-center p-2 transition-colors duration-200 rounded hover:bg-gray-100"
                        onClick={() => setSearchInput("")}
                      >
                        <img
                          src={actor.imageurl || "/assets/default-actor.jpg"}
                          alt={actor.fullname}
                          className="w-12 h-18 object-cover mr-3 rounded"
                          loading="lazy"
                        />
                        <span className="text-sm font-medium text-gray-800">
                          {actor.fullname}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
