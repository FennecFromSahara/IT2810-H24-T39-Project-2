import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

interface DiscoverPaginationProps {
  /**
   * Function to set the pagination state
   */
  setPagination: {
    prevPage: () => void;
    nextPage: () => void;
    setPage: (page: number) => void;
  };
  /**
   * The current page state
   */
  pageState: { currentPage: number };
  /**
   * The total number of pages
   */
  totalPages: number;
}

/**
 * Component to render pagination
 */
export default function DiscoverPagination({
  pageState,
  setPagination,
  totalPages,
}: DiscoverPaginationProps) {
  const { prevPage, nextPage, setPage } = setPagination;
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

  // Generate visible pages
  const visiblePages = (() => {
    const pages = new Set<number>();
    pages.add(1); // Always show the first page
    pages.add(totalPages); // Always show the last page

    // Add current page and its neighbors
    for (let i = currentPage - 2; i <= currentPage + 2; i++) {
      if (i > 1 && i < totalPages) {
        pages.add(i);
      }
    }

    return Array.from(pages).sort((a, b) => a - b); // Sort the pages numerically
  })();

  const isNextDisabled = currentPage === totalPages;
  const isPrevDisabled = currentPage === 1;

  return (
    <Pagination className="flex justify-center mb-5 items-center gap-5">
      <PaginationContent>
        {/* Previous button */}
        <PaginationItem>
          <PaginationPrevious
            className={`${
              isPrevDisabled
                ? "cursor-default text-muted-foreground hover:bg-background hover:text-none"
                : "cursor-pointer"
            }`}
            onClick={!isPrevDisabled ? handlePrevPage : undefined}
            aria-disabled={isPrevDisabled}
          />
        </PaginationItem>

        {/* Dynamic Page Links */}
        {visiblePages.map((page, index, array) => (
          <div key={page}>
            {index > 0 && page > array[index - 1] + 1 && (
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
            )}
            <PaginationItem>
              <PaginationLink
                className="cursor-pointer"
                onClick={() => {
                  if (page !== currentPage) {
                    setPage(page);
                    scrollToTop();
                  }
                }}
                isActive={page === currentPage}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          </div>
        ))}

        {/* Next button */}
        <PaginationItem>
          <PaginationNext
            className={`${
              isNextDisabled
                ? "cursor-default text-muted-foreground hover:bg-background hover:text-none"
                : "cursor-pointer"
            }`}
            onClick={!isNextDisabled ? handleNextPage : undefined}
            aria-disabled={isNextDisabled}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
