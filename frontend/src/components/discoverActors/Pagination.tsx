// src/components/discover/ActorPagination.tsx
import useIMDBStore from "../../lib/store/IMDBStore";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function ActorPagination() {
  const {
    actorDiscoverPagination: { currentPage },
    setActorDiscoverPagination: { nextPage, prevPage },
  } = useIMDBStore();

  return (
    <section className="flex justify-center mb-5 items-center gap-5">
      <ArrowLeft onClick={prevPage} className="cursor-pointer" />
      <span className="text-lg">Page {currentPage}</span>
      <ArrowRight onClick={nextPage} className="cursor-pointer" />
    </section>
  );
}
