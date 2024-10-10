import React, { useState, useEffect } from "react";
import {
  MagnifyingGlassIcon as Search,
  HamburgerMenuIcon as DropdownIcon,
} from "@radix-ui/react-icons";

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(false);

  const onSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      console.log(e.currentTarget.value);
    }
  };

  const handleResize = () => {
    if (window.innerWidth >= 768) {
      setOpenDropdown(false);
    }
  };

  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <header className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-6 flex items-center">
        <a href="/" className="text-2xl font-bold mr-6">
          IMDB++
        </a>
        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 mr-6">
          <a href="/" className="hover:text-gray-300">
            Home
          </a>
          <a href="#" className="hover:text-gray-300">
            Discover
          </a>
          <a href="#" className="hover:text-gray-300">
            Actors
          </a>
        </nav>
        {/* Search Bar */}
        <div className="flex-grow max-w-md mx-auto hidden md:block">
          <div className="relative">
            <input
              type="search"
              placeholder="Search movies, TV shows, actors..."
              className="w-full py-2 pl-10 pr-4 text-gray-900 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              onKeyUp={onSearch}
            />
            <Search
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              width={20}
              height={20}
            />
          </div>
        </div>
        {/* Desktop Sign In */}
        <div className="hidden md:flex items-center ml-6 space-x-4">
          <a href="#" className="hover:text-gray-300">
            Sign In
          </a>
          <a
            href="#"
            className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-full"
          >
            Create Account
          </a>
        </div>
        {/* Mobile Menu Icon */}
        <div className="md:hidden ml-auto">
          <DropdownIcon
            className={`${
              openDropdown ? "rotate-90" : "rotate-0"
            } transform transition-transform duration-200 text-white hover:cursor-pointer`}
            width="30px"
            height="30px"
            onClick={() => setOpenDropdown(!openDropdown)}
          />
        </div>
      </div>
      {/* Mobile Dropdown Menu */}
      <div
        className={`${
          openDropdown ? "block" : "hidden"
        } md:hidden bg-gray-800 text-white`}
      >
        <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
          <div className="relative">
            <input
              type="search"
              placeholder="Search..."
              className="w-full py-2 pl-10 pr-4 text-gray-900 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              onKeyUp={onSearch}
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          </div>
          <a href="/" className="hover:text-gray-300">
            Home
          </a>
          <a href="#" className="hover:text-gray-300">
            Discover
          </a>
          <a href="#" className="hover:text-gray-300">
            Actors
          </a>
          <hr className="border-gray-600" />
          <a href="#" className="hover:text-gray-300">
            Sign In
          </a>
        </div>
      </div>
    </header>
  );
}
