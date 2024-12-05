/**
 * This file contains E2E tests for the Discover movies page of the application (http://localhost:5173/project2/#/discover)
 * It tests the following scenarios:
 * 1. Load the discover movies page successfully
 * 2. Pagination
 * 3. Search for a movie
 * 4. Filter movies by genre, year, and rating
 */

describe("Discover Movies E2E tests", () => {
  beforeEach(() => {
    // Set a consistent viewport size
    cy.viewport(1280, 720);

    // Visit the discover page
    cy.visit("/#/discover");
  });

  // Test 1: Load the discover movies page successfully
  it("should load the discover movies page successfully", () => {
    // Verify that the page title is correct
    cy.get("h1").should("have.text", "Discover Movies");

    // Verify that the filter button is visible
    cy.get('[data-testid="filter-button"]').should("be.visible");

    // Verify that the search input is visible
    cy.get('[data-testid="search-input"]').should("be.visible");

    // Verify that the movie card list contains at least one movie card
    cy.get('[data-testid="movie-card-list-element"]').should(
      "have.length.greaterThan",
      0,
    );
  });

  // Test 2: Pagination
  it("should navigate through pagination", () => {
    // Ensure the pagination component is visible
    cy.get('[data-testid="pagination-component"]').should("be.visible");

    // Assume the current page is 1 and verify it's active
    cy.get('[data-testid="pagination-link-1"]')
      .should("have.class", "active")
      .and("have.attr", "aria-current", "page");

    // Verify that the previous button is disabled by checking the 'cursor-default' class
    cy.get('[data-testid="pagination-previous-button"]').should(
      "have.class",
      "cursor-default",
    );

    // Click on the next button
    cy.get('[data-testid="pagination-next-button"]').click();

    // Verify that the current page is now 2
    cy.get('[data-testid="pagination-link-2"]')
      .should("have.class", "active")
      .and("have.attr", "aria-current", "page");

    // Click on a specific page number, e.g., page 4
    cy.get('[data-testid="pagination-link-4"]').click();

    // Verify that page 4 is active
    cy.get('[data-testid="pagination-link-4"]')
      .should("have.class", "active")
      .and("have.attr", "aria-current", "page");

    // Click on the previous button
    cy.get('[data-testid="pagination-previous-button"]').click();

    // Verify that the current page is now 3
    cy.get('[data-testid="pagination-link-3"]')
      .should("have.class", "active")
      .and("have.attr", "aria-current", "page");
  });

  // Test 3: Search for a movie
  it("should search for a specific movie", () => {
    // Search for "interstellar" and wait for the results to load
    cy.get('[data-testid="search-input"]').type("interstellar");
    cy.wait(400);

    // Verify that only one movie card is displayed
    cy.get('[data-testid="movie-card-list-element"]').should("have.length", 1);

    // Verify that the movie card contains the title "Interstellar"
    cy.get('[data-testid="movie-card-list-element"]').within(() => {
      cy.contains("Interstellar").should("be.visible");
    });
  });

  // Test 4: Filter movies by genre, year, and rating
  it("should filter movies by genre, year, and rating", () => {
    // Click on the filter button
    cy.get('[data-testid="filter-button"]').click();

    // Sort by horror and crime
    cy.get('[data-testid="genre-checkbox-Horror"]').click();
    cy.get('[data-testid="genre-checkbox-Crime"]').click();

    // Verify that American Psycho is displayed in the movie list
    cy.get('[data-testid="movie-card-list-element"]').within(() => {
      cy.contains("American Psycho").should("be.visible");
    });

    // Uncheck crime genre
    cy.get('[data-testid="genre-checkbox-Crime"]').click();

    // Sort by worst rating
    cy.get('[data-testid="sort-by-select"]').click();
    cy.contains("Worst rating").click();

    // Verify that movies are sorted by worst rating (ascending order)
    cy.get('[data-testid="movie-item"]').then(($items) => {
      const ratings = [...$items].map((item) => {
        const ratingElement = item.querySelector(
          '[data-testid="movie-item-rating"]',
        );
        const ratingText = ratingElement ? ratingElement.textContent : "";
        return ratingText ? parseFloat(ratingText.replace(/[^0-9.]/g, "")) : 0;
      });

      // Create a sorted copy of the ratings array in ascending order
      const sortedRatings = [...ratings].sort((a, b) => a - b);

      // Assert that the original ratings array matches the sorted array
      expect(ratings).to.deep.equal(sortedRatings);
    });

    // Sort by best rating
    cy.get('[data-testid="sort-by-select"]').click();
    cy.contains("Best rating").click();

    // Verify that movies are sorted by best rating (descending order)
    cy.get('[data-testid="movie-item"]').then(($items) => {
      const ratings = [...$items].map((item) => {
        const ratingElement = item.querySelector(
          '[data-testid="movie-item-rating"]',
        );
        const ratingText = ratingElement ? ratingElement.textContent : "";
        return ratingText ? parseFloat(ratingText.replace(/[^0-9.]/g, "")) : 0;
      });

      // Create a sorted copy of the ratings array in descending order
      const sortedRatings = [...ratings].sort((a, b) => b - a);

      // Assert that the original ratings array matches the sorted array
      expect(ratings).to.deep.equal(sortedRatings);
    });

    // Sort by newest
    cy.get('[data-testid="sort-by-select"]').click();
    cy.contains("Newest").click();

    // Verify that movies are sorted by newest release year
    cy.get('[data-testid="movie-item-releaseYear"]').then(($items) => {
      const releaseYears = [...$items].map((item) => {
        const releaseYearElement = item;
        const releaseYearText = releaseYearElement
          ? releaseYearElement.textContent
          : "";
        return releaseYearText ? new Date(releaseYearText).getFullYear() : 0;
      });

      // Create a sorted copy of the release years array in descending order
      const sortedReleaseYears = [...releaseYears].sort((a, b) => b - a);

      // Assert that the original release years array matches the sorted array
      expect(releaseYears).to.deep.equal(sortedReleaseYears);
    });

    // Sort by oldest
    cy.get('[data-testid="sort-by-select"]').click();
    cy.contains("Oldest").click();

    // Verify that movies are sorted by oldest release year
    cy.get('[data-testid="movie-item-releaseYear"]').then(($items) => {
      const releaseYears = [...$items].map((item) => {
        const releaseYearElement = item;
        const releaseYearText = releaseYearElement
          ? releaseYearElement.textContent
          : "";
        return releaseYearText ? new Date(releaseYearText).getFullYear() : 0;
      });

      // Create a sorted copy of the release years array in ascending order
      const sortedReleaseYears = [...releaseYears].sort((a, b) => a - b);

      // Assert that the original release years array matches the sorted array
      expect(releaseYears).to.deep.equal(sortedReleaseYears);
    });
  });
});
