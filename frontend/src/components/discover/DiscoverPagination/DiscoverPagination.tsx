import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import React from "react";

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
    <section className="flex justify-center mb-5 items-center gap-5">
      <Pagination data-testid="pagination-component">
        <PaginationContent>
          {/* Previous button */}
          <PaginationItem data-testid="pagination-previous">
            <PaginationPrevious
              className={`${
                isPrevDisabled
                  ? "cursor-default text-muted-foreground hover:bg-background hover:text-none"
                  : "cursor-pointer"
              }`}
              onClick={!isPrevDisabled ? handlePrevPage : undefined}
              data-testid="pagination-previous-button"
            />
          </PaginationItem>

          {/* Dynamic Page Links */}
          {visiblePages.map((page, index, array) => (
            <React.Fragment key={page}>
              {index > 0 && page > array[index - 1] + 1 && (
                <PaginationItem data-testid="pagination-ellipsis">
                  <PaginationEllipsis />
                </PaginationItem>
              )}
              <PaginationItem data-testid={`pagination-page-${page}`}>
                <PaginationLink
                  className={`cursor-pointer ${
                    page === currentPage ? "active" : ""
                  }`}
                  onClick={() => {
                    if (page !== currentPage) {
                      setPage(page);
                      scrollToTop();
                    }
                  }}
                  isActive={page === currentPage}
                  data-testid={`pagination-link-${page}`}
                  aria-current={page === currentPage ? "page" : undefined}
                >
                  {page}
                </PaginationLink>
              </PaginationItem>
            </React.Fragment>
          ))}

          {/* Next button */}
          <PaginationItem data-testid="pagination-next">
            <PaginationNext
              className={`${
                isNextDisabled
                  ? "cursor-default text-muted-foreground hover:bg-background hover:text-none"
                  : "cursor-pointer"
              }`}
              onClick={!isNextDisabled ? handleNextPage : undefined}
              data-testid="pagination-next-button"
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </section>
  );
}
