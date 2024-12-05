import { useState, useEffect } from "react";
import { LogOut, Menu, User } from "lucide-react";
import { Link } from "react-router-dom";
import useIMDBStore from "@/lib/store/IMDBStore";
import SearchBar from "@/components/search/SearchBar";
import { ModeToggle } from "../../mode-toggle";
import { Separator } from "../../ui/separator";
import { Button } from "../../ui/button";

/**
 * Navbar component with navigation links, search bar,
 * user sign in / out and darkmode toggle
 */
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
    <header className="bg-background border-b relative" data-testid="navbar">
      <div className="container mx-auto px-4 py-6 flex items-center">
        <Link to="/" className="text-2xl font-bold mr-6">
          IMDB++
        </Link>
        {/* Desktop Navigation */}
        <nav className="hidden lg:flex space-x-6 mr-6">
          <Link to="discover" className="hover:text-muted-foreground">
            Discover
          </Link>
          <Link to="discoverActors" className="hover:text-muted-foreground">
            Actors
          </Link>

          <Link to="watchlist" className="hover:text-muted-foreground">
            Watchlist
          </Link>
          <Link to="profile" className="hover:text-gray-300">
            Profile
          </Link>
        </nav>
        {/* Search Bar */}
        <div className="flex-grow max-w-md mx-auto hidden lg:block">
          <SearchBar />
        </div>

        {/* Desktop Sign In / Sign Out */}
        <div className="hidden lg:flex items-center mx-6 space-x-4">
          {username ? (
            <>
              <span
                className="hover:text-muted-foreground flex gap-3 items-center"
                data-testid="displayed-username"
              >
                <User />
                {username}
              </span>
              <Button
                size="lg"
                className="rounded-full"
                onClick={logOut}
                data-testid="navbar-signout-button"
              >
                <LogOut />
                Sign Out
              </Button>
            </>
          ) : (
            <>
              <Link
                to="login?t=login"
                className="hover:text-muted-foreground"
                data-testid="login-button"
              >
                Sign in
              </Link>
              <Button className="rounded-full" size="lg" asChild>
                <Link to="login?t=signup">Create Account</Link>
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Icon */}
        <Button
          size="icon"
          variant="outline"
          className="lg:hidden ml-auto mr-4"
          aria-expanded={openDropdown}
          aria-label="Toggle navigation menu"
          onClick={() => setOpenDropdown(!openDropdown)}
        >
          <Menu
            className={`${
              openDropdown ? "rotate-90" : "rotate-0"
            } transform transition-transform duration-200 hover:cursor-pointer`}
          />
        </Button>
        <ModeToggle />
      </div>
      {/* Mobile Dropdown Menu */}
      <nav
        aria-label="Mobile navigation menu"
        className={`${
          openDropdown ? "block" : "hidden"
        } lg:hidden bg-background relative border-t`}
      >
        <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
          <SearchBar testid="navbar-mobile-search-bar" />
          {/* Mobile Navigation */}
          <Link to="discover" className="hover:text-muted-foreground">
            Discover
          </Link>
          <Link to="discoverActors" className="hover:text-muted-foreground">
            Actors
          </Link>
          <Link to="watchlist" className="hover:text-muted-foreground">
            Watchlist
          </Link>
          <Link to="profile" className="hover:text-gray-300">
            Profile
          </Link>
          <Separator />
          {username ? (
            <>
              <p className="flex gap-3 items-center">
                <User />
                {username}
              </p>
              <button
                className="hover:underline py-2 rounded-full flex gap-3 items-center"
                onClick={logOut}
                data-testid="mobile-signout-button"
              >
                <LogOut />
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="login?t=login" className="hover:text-muted-foreground">
                Sign In
              </Link>
              <Link to="login?t=signup" className="hover:text-muted-foreground">
                Create Account
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
