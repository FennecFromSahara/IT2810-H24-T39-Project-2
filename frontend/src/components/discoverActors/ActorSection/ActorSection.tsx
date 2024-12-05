import { useActors } from "@/hooks/useActors";
import useIMDBStore from "../../../lib/store/IMDBStore";
import ActorCard from "../../cards/ActorCard/ActorCard";
import DiscoverPagination from "../../discover/DiscoverPagination/DiscoverPagination";

/**
 * Component that displays a list of actors based on search parameters.
 */
export default function ActorSection() {
  // Get the search parameters from the store
  const {
    actorSearchParameters: { name, countryId, startYear, endYear, sortby },
    setActorDiscoverPagination,
    actorDiscoverPagination,
    actorDiscoverPagination: { currentPage },
  } = useIMDBStore();

  const limit = 24;

  const sortOrder = sortby.startsWith("-") ? "desc" : "asc"; // determine sort order
  const sortbyString = sortby.replace(/^[-+]/, ""); // remove leading '+' or '-'

  // Use the useActors hook to fetch actors based on the search term
  const { actors, total, loading, error } = useActors({
    search: name || "",
    limit: limit,
    startYear,
    endYear,
    countryId: countryId == null ? null : Number(countryId),
    sortBy: sortbyString,
    sortOrder,
    page: currentPage,
  });

  if (loading) {
    return (
      <section className="flex flex-1 items-center justify-center">
        <p>Loading actors...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="flex flex-1 items-center justify-center">
        <p>Error loading actors: {error.message}</p>
      </section>
    );
  }

  if (actors.length === 0) {
    return (
      <section className="flex flex-1 items-center justify-center">
        <p>
          No actors found with the current filters. Please try different
          options.
        </p>
      </section>
    );
  }

  return (
    <>
      <section>
        <h2 className="text-center text-lg">{total} results</h2>
        <ul className="flex flex-wrap gap-4 py-4 px-2 justify-center">
          {actors.map((actor) => (
            <li
              key={actor.id}
              className="w-[45%] sm:w-[45%] md:w-[30%] lg:w-[23%] xl:w-[18%] 2xl:w-[15%]"
              data-testid="actor-card-list-element"
            >
              <ActorCard actor={actor} />
            </li>
          ))}
        </ul>
      </section>
      <DiscoverPagination
        setPagination={setActorDiscoverPagination}
        pageState={actorDiscoverPagination}
        totalPages={Math.ceil(total / limit)}
      />
    </>
  );
}
