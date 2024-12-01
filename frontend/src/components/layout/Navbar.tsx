import { useState, useEffect } from "react";
import { LogOut, Menu, User } from "lucide-react";
import { Link } from "react-router-dom";
import useIMDBStore from "@/lib/store/IMDBStore";
import SearchBar from "@/components/search/SearchBar";

export default function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(false);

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
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <header className="bg-gray-900 text-white relative">
      <div className="container mx-auto px-4 py-6 flex items-center">
        <Link to="/" className="text-2xl font-bold mr-6">
          IMDB++
        </Link>
        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 mr-6">
          <Link to="discover" className="hover:text-gray-300">
            Discover
          </Link>
          <Link to="discoverActors" className="hover:text-gray-300">
            Actors
          </Link>

          <Link to="watchlist" className="hover:text-gray-300">
            Watchlist
          </Link>
          <Link to="profile" className="hover:text-gray-300">
            Profile
          </Link>
        </nav>
        {/* Search Bar */}
        <div className="flex-grow max-w-md mx-auto hidden md:block">
          <SearchBar />
        </div>

        {/* Desktop Sign In */}
        <div className="hidden md:flex items-center ml-6 space-x-4">
          {username ? (
            <>
              <span className="text-gray-300 flex gap-3 items-center">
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
            width={30}
            height={30}
            onClick={() => setOpenDropdown(!openDropdown)}
          />
        </div>
      </div>
      {/* Mobile Dropdown Menu */}
      <div
        className={`${
          openDropdown ? "block" : "hidden"
        } md:hidden bg-gray-800 text-white relative`}
      >
        <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
          <SearchBar />
          {/* Mobile Navigation */}
          <Link to="discover" className="hover:text-gray-300">
            Discover
          </Link>
          <Link to="discoverActors" className="hover:text-gray-300">
            Actors
          </Link>
          <Link to="watchlist" className="hover:text-gray-300">
            Watchlist
          </Link>
          <Link to="profile" className="hover:text-gray-300">
            Profile
          </Link>
          <hr className="border-gray-600" />
          {username ? (
            <>
              <p className="flex gap-3 items-center">
                <User />
                {username}
              </p>
              <button
                className="hover:underline py-2 rounded-full flex gap-3 items-center"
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
