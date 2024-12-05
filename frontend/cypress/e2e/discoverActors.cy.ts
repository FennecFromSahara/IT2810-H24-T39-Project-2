/**
 * This file contains E2E tests for the Discover actors page of the application (http://localhost:5173/project2/#/discoverActors)
 * It tests the following scenarios:
 * 1. Load the discover actors page successfully
 * 2. Pagination
 * 3. Search for an actor
 * 4. Filter actors
 */

describe("Discover Actors E2E tests", () => {
  beforeEach(() => {
    // Set a consistent viewport size
    cy.viewport(1280, 720);

    // Visit the discover actors page
    cy.visit("/#/discoverActors");
  });

  // Test 1: Load the discover actors page successfully
  it("should load the discover actors page successfully", () => {});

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

  // Test 3: Search for a specific actor
  it("should search for a specific actor", () => {
    // Search for "Leonardo DiCaprio" and wait for the results to load
    cy.get('[data-testid="search-input"]').type("Leonardo DiCaprio");
    cy.wait(400);

    // Verify that only one actor card is displayed
    cy.get('[data-testid="actor-card-list-element"]').should("have.length", 1);

    // Verify that the actor card contains the name "Leonardo DiCaprio"
    cy.get('[data-testid="actor-card-list-element"]').within(() => {
      cy.contains("Leonardo DiCaprio").should("be.visible");
    });
  });

  // Test 4: Filter actors by nationality and birthdate
  it("should filter actors by nationality, birthdate, and sort by criteria", () => {
    // Click on the filter button
    cy.get('[data-testid="filter-button"]').click();

    // Select nationality, e.g., "United States"
    cy.get('[data-testid="sort-by-nationality"]').click();
    cy.contains("Italy").click();

    // Select sort by criteria, e.g., "Name ascending"
    cy.get('[data-testid="sort-by-select"]').click();
    cy.contains("Name ascending").click();

    // Verify that all actors are from Italy and sorted by name ascending
    cy.get('[data-testid="actor-card-list-element"]').each((actor) => {
      cy.wrap(actor).within(() => {
        cy.contains("Italy").should("be.visible");
      });
    });
    cy.get('[data-testid="actor-card-list-element"]').first().within(() => {
      cy.contains("Alan Rickman").should("be.visible");
    });

    // Reset the filters
    cy.get('[data-testid="reset-filter"]').click();
  });
});
