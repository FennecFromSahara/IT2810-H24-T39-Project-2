import { useActors } from "@/hooks/useActors";
import useIMDBStore from "../../lib/store/IMDBStore";
import Pagination from "../discover/Pagination";
import ActorCard from "../cards/ActorCard";

export default function ActorSection() {
  // Get the search term from Zustand
  const {
    actorSearchParameters: { name, countryId, startYear, endYear, sortby },
    setActorDiscoverPagination,
    actorDiscoverPagination,
    actorDiscoverPagination: { currentPage },
  } = useIMDBStore();

  const sortOrder = sortby.startsWith("-") ? "desc" : "asc"; // determine sort order
  const sortbyString = sortby.replace(/^[-+]/, ""); // remove leading '+' or '-'

  // Use the useActors hook to fetch actors based on the search term
  const { actors, total, loading, error } = useActors({
    search: name || "",
    limit: 12,
    startYear,
    endYear,
    countryId: countryId == null ? null : Number(countryId),
    sortBy: sortbyString,
    sortOrder,
    page: currentPage,
  });

  // Disable next button when no more movies to load
  const isNextDisabled = total <= currentPage * 12;

  if (loading) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p>Loading actors...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p>Error loading actors: {error.message}</p>
      </div>
    );
  }

  if (actors.length === 0) {
    return (
      <div className="flex flex-1 items-center justify-center">
        <p>
          No actors found with the current filters. Please try different
          options.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1">
      {/* Grid Layout for Actor Cards */}
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
        {actors.map((actor) => (
          <ActorCard key={actor.id} actor={actor} />
        ))}
      </section>

      <Pagination
        isNextDisabled={isNextDisabled}
        setPagination={setActorDiscoverPagination}
        pageState={actorDiscoverPagination}
      />
    </div>
  );
}
