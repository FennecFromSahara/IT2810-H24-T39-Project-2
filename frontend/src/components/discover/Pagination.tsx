import { ArrowLeft, ArrowRight } from "lucide-react";

interface PaginationProps {
  isNextDisabled: boolean;
  setPagination: { prevPage: () => void; nextPage: () => void };
  pageState: { currentPage: number };
}

export default function Pagination({
  isNextDisabled,
  pageState,
  setPagination,
}: PaginationProps) {
  const { prevPage, nextPage } = setPagination;
  const { currentPage } = pageState;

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
      <button>
        <ArrowLeft onClick={handlePrevPage} className="cursor-pointer" />
      </button>
      <span className="text-lg">Page {currentPage}</span>
      <button disabled={isNextDisabled}>
        <ArrowRight
          onClick={handleNextPage}
          className={`cursor-pointer ${isNextDisabled ? "text-gray-400" : ""}`}
        />
      </button>
    </section>
  );
}
