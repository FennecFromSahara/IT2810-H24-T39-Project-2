import React, { useState, useEffect } from "react";
import { LogOut, Menu, Search, User } from "lucide-react";
import { Link } from "react-router-dom";
import useIMDBStore from "../../lib/store/IMDBStore";

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(false);

  const onSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      console.log(e.currentTarget.value);
    }
  };

  const {
    userInfo: { username, token },
    setUserInfo: { setToken, setUsername },
  } = useIMDBStore();

  const isTokenExpired = () => {
    if (!token) return true;
    const arrayToken = token.split(".");
    const tokenPayload = JSON.parse(atob(arrayToken[1]));
    return Math.floor(new Date().getTime() / 1000) >= tokenPayload?.exp;
  };

  const handleResize = () => {
    if (window.innerWidth >= 768) {
      setOpenDropdown(false);
    }
  };

  const logOut = () => {
    setToken("");
    setUsername("");
  };

  useEffect(() => {
    if (isTokenExpired()) {
      logOut();
    }

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [isTokenExpired]);

  return (
    <header className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-6 flex items-center">
        <Link to="/" className="text-2xl font-bold mr-6">
          IMDB++
        </Link>
        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 mr-6">
          <Link to={`discover`} className="hover:text-gray-300">
            Discover
          </Link>
          <Link to="discoverActors" className="hover:text-gray-300">
            Actors
          </Link>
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
          {username ? (
            <>
              <span className="text-gray-300 flex gap-3">
                <User />
                {username}
              </span>
              <button
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-full flex gap-3 items-center"
                onClick={logOut}
              >
                <LogOut />
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="login?t=login" className="hover:text-gray-300">
                Sign In
              </Link>
              <Link
                to="login?t=signup"
                className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-full"
              >
                Create Account
              </Link>
            </>
          )}
        </div>
        {/* Mobile Menu Icon */}
        <div className="md:hidden ml-auto">
          <Menu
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
          <Link to={`discover`} className="hover:text-gray-300">
            Discover
          </Link>
          <Link to="discoverActors" className="hover:text-gray-300">
            Actors
          </Link>
          <hr className="border-gray-600" />
          {username ? (
            <>
              <p className="flex gap-3">
                <User />
                {username}
              </p>
              <button
                className="hover:underline py-2 rounded-full flex gap-3 items-center"
                onClick={logOut}
              >
                <LogOut />
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link to="login?t=login" className="hover:text-gray-300">
                Sign In
              </Link>
              <Link to="login?t=signup" className="hover:text-gray-300">
                Create Account
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
