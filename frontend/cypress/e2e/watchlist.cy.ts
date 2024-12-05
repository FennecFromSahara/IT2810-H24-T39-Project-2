/**
 * This file contains E2E tests for the Watchlist page and functionality for the application (http://localhost:5173/project2/#/watchlist)
 * It tests the following scenarios:
 * 1. Display the watchlist page with the saved movies
 * 2. Add a movie to the watchlist
 * 3. Remove a movie from the watchlist
 */

describe("Watchlist E2E tests", () => {
  beforeEach(() => {
    // Set up the user session using Cypress sessions
    cy.session("login", () => {
      // Log in with the test user
      cy.login();
    });

    // Set a consistent viewport size
    cy.viewport(1280, 720);
  });

  // Test 1: Display the watchlist page
  it("should display the watchlist page", () => {
    // Visit the watchlist page
    cy.visit("/#/watchlist");

    // Verify that the watchlist page is empty
    cy.get('[data-testid="watchlist-empty"]').should("be.visible");
  });

  // Test 2: Add a movie to the watchlist
  it("should allow the user to add a movie to the watchlist", () => {
    // Visit a movie details page
    cy.visit("/#/movies/8353");

    // Click the "Add to Watchlist" button
    cy.get('[data-testid="movie-details-add-watchlist"]').click();

    // Verify that the button text changes to "Remove from Watchlist"
    cy.get('[data-testid="movie-details-remove-watchlist"]').should(
      "be.visible",
    );
  });

  // Test 3: Go to the watchlist page and remove a movie
  it("should display the movie in the watchlist and allow the user to remove it", () => {
    // Visit the watchlist page
    cy.visit("/#/watchlist");

    // Verify that the watchlist page container is visible
    cy.get('[data-testid="watchlist-container"]').should("be.visible");

    // Click on the first movie in the watchlist
    cy.get('[data-testid="watchlist-movie-card"]')
      .contains("Spartacus")
      .click();

    // Click the "Remove from Watchlist" button
    cy.get('[data-testid="movie-details-remove-watchlist"]').click();

    // Verify that the movie is removed from the watchlist
    cy.visit("/#/watchlist");
    cy.get('[data-testid="watchlist-empty"]').should("be.visible");
  });
});
