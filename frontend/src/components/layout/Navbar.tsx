import {
  MagnifyingGlassIcon as Search,
  HamburgerMenuIcon as DropdownIcon,
} from "@radix-ui/react-icons";
import { useEffect } from "react";
import React from "react";

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = React.useState(false);

  const onSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // TODO
    if (e.key === "Enter") {
      console.log(e.currentTarget.value);
    }
  };
  const handleResize = () => {
    if (window.innerWidth >= 768) {
      setOpenDropdown(false);
    }
  };

  // close dropdown if window width goes in and out of mobile view
  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <nav className="bg-gray-900 text-white p-0 py-6 flex items-center w-full">
      <a href="/" className="text-2xl font-bold mr-6 ml-6">
        IMDB++
      </a>
      <div className="bg-gray-900 text-white p-0 py-3 items-center w-full hidden md:flex">
        <div className="hidden md:flex space-x-6 mr-6">
          <a href="/" className="hover:text-gray-300">
            Home
          </a>
          <a href="#" className="hover:text-gray-300">
            Discover
          </a>
          <a href="#" className="hover:text-gray-300">
            Actors
          </a>
        </div>
        <div className="flex-grow ml-auto justify-end hidden md:flex">
          <div className="relative w-full max-w-96">
            <input
              type="search"
              placeholder="Search movies, TV shows, actors..."
              className="w-full py-2 pl-10 pr-4 text-gray-900 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              onKeyUp={(e) => onSearch(e)}
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
        </div>
        <a href="#" className="hover:text-gray-300  mx-6 justify-self-end">
          Sign In
        </a>
      </div>
      {/* dropdown */}
      <div className="md:hidden  mx-6 ml-auto justify-self-end">
        <DropdownIcon
          className={`${openDropdown ? "rotate-90" : "rotate-0"} transform transition-transform duration-200 text-white hover:cursor-pointer`}
          width={"30px"}
          height={"30px"}
          onClick={() => setOpenDropdown(!openDropdown)}
        />
        <div
          className={`${openDropdown ? "flex" : "hidden"} absolute bg-gray-700 border-black  rounded -translate-x-[80%] translate-y-4 flex-col items-center min-w-[200px] p-4 `}
        >
          <div className="flex-grow ml-auto justify-end flex">
            <div className="relative w-full max-w-96">
              <input
                type="search"
                placeholder="Search..."
                className="w-full py-2 pl-10 pr-4 text-gray-900 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
                onKeyUp={(e) => onSearch(e)}
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            </div>
          </div>

          <a href="/" className="hover:text-gray-300 my-3  w-full text-center">
            Home
          </a>

          <a href="#" className="hover:text-gray-300 my-3  w-full text-center">
            Discover
          </a>
          <a href="#" className="hover:text-gray-300 my-3  w-full text-center">
            Actors
          </a>
          <hr className="w-full border-gray-600 my-2" />
          <a href="#" className="hover:text-gray-300 my-3  w-full text-center">
            Sign in
          </a>
        </div>
      </div>
    </nav>
  );
}
