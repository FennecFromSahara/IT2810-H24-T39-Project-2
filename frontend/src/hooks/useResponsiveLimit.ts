import { useState, useEffect } from "react";
import { useDebounce } from "./useDebounce";

/**
 * Hook to limit the number of movies displayed based on the window width
 * @returns The number of movies to display
 */
const useResponsiveLimit = () => {
  // Add state to keep track of the number of movies to display
  const [limit, setLimit] = useState(1);

  // Update the number of movies based on the window width
  useEffect(() => {
    const updateLimit = () => {
      if (window.innerWidth >= 1536) {
        setLimit(12); // 2xl
      } else if (window.innerWidth >= 1280) {
        setLimit(10); // xl
      } else if (window.innerWidth >= 1024) {
        setLimit(8); // lg
      } else if (window.innerWidth >= 768) {
        setLimit(6); // md
      } else if (window.innerWidth >= 640) {
        setLimit(4); // sm
      } else {
        setLimit(4); // base
      }
    };

    updateLimit();
    window.addEventListener("resize", updateLimit);

    return () => window.removeEventListener("resize", updateLimit);
  }, []);

  const debouncedLimit = useDebounce(limit, 100);

  return debouncedLimit;
};

export default useResponsiveLimit;
