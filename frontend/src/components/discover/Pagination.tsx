import useIMDBStore from "../../lib/store/IMDBStore";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function Pagination() {
  const {
    discoverPagination: { currentPage },
    setDiscoverPagination: { nextPage, prevPage },
  } = useIMDBStore();

  // Function to scroll to the top of the page
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePrevPage = () => {
    prevPage();
    scrollToTop();
  };

  const handleNextPage = () => {
    nextPage();
    scrollToTop();
  };

  return (
    <section className="flex justify-center mb-5 items-center gap-5">
      <ArrowLeft onClick={handlePrevPage} className="cursor-pointer" />
      <span className="text-lg">Page {currentPage}</span>
      <ArrowRight onClick={handleNextPage} className="cursor-pointer" />
    </section>
  );
}
