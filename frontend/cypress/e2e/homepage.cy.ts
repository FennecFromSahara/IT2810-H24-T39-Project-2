/**
 * This file contains E2E tests for the homepage of the application (http://localhost:5173/project2/#/)
 * It tests the following scenarios:
 * 1. Load the homepage, navbar and footer successfully
 * 2. Display the featured movie
 * 3. Display the Top Rated Movies section
 * 4. Display the Top Rated Action Movies section
 * 5. Display the Top Rated Sci-Fi Movies section
 * 6. Display the New Movies section
 * 7. Display the Top Actors section
 */

describe("Homepage E2E Tests", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  // Test 1: Load the Homepage, Navbar, and Footer Successfully
  it("should load the homepage with navbar and footer", () => {
    // Verify the URL is correct
    cy.url().should("eq", `${Cypress.config().baseUrl}`);

    // Check for the presence of the navbar
    cy.get('[data-testid="navbar"]').should("be.visible");

    // Check for the presence of the footer
    cy.get('[data-testid="footer"]').should("be.visible");

    // Verify the footer text
    cy.get('[data-testid="footer"]').within(() => {
      cy.contains("© 2024 IMDB++ All rights reserved.").should("be.visible");
    });

    // Verify specific navbar links
    cy.get('[data-testid="navbar"]').within(() => {
      cy.contains("Discover").should("be.visible");
      cy.contains("Actors").should("be.visible");
      cy.contains("Watchlist").should("be.visible");
      cy.contains("Profile").should("be.visible");
    });

    // Test the search bar
    cy.get('[data-testid="navbar-search-input"]').type("inters");
    cy.wait(400);
    cy.get('[data-testid="navbar-search-movie-result"]')
      .should("be.visible")
      .contains("Interstellar");
    cy.get('[data-testid="navbar-search-actor-result"]')
      .should("be.visible")
      .contains("Shelley Winters");
  });

  // Test 2: Display Featured Movie
  it("should display the featured movie", () => {
    // Ensure the loading state is not present
    cy.get('[data-testid="featured-movie-loading"]').should("not.exist");
  });

  // Test 3: Display the Top Rated Movies Section (General)
  it("should display the top rated movies section", () => {
    const sectionTestId = "top-rated-movies";

    // Ensure the Top Rated Movies section is visible
    cy.get(`[data-testid="${sectionTestId}"]`).should("be.visible");

    // Ensure the loading state is not present
    cy.get(`[data-testid="${sectionTestId}-loading"]`).should("not.exist");

    // Ensure the error state is not present
    cy.get(`[data-testid="${sectionTestId}-error"]`).should("not.exist");

    // Verify the heading text
    cy.contains("Top Rated Movies").should("be.visible");

    // Verify the movies list is visible
    cy.get(`[data-testid="${sectionTestId}-list"]`).should("be.visible");

    // Check that the correct number of movie cards are present
    cy.get(`[data-testid="${sectionTestId}-movie-card"]`).should(
      "have.length",
      24,
    );
  });

  // Test 4: Display the Top Rated Action Movies Section
  it("should display the top rated action movies section", () => {
    const genre = "Action";
    const sectionTestId = `top-rated-${genre.toLowerCase()}-movies`;

    // Ensure the Top Rated Action Movies section is visible
    cy.get(`[data-testid="${sectionTestId}"]`).should("be.visible");

    // Ensure the loading state is not present
    cy.get(`[data-testid="${sectionTestId}-loading"]`).should("not.exist");

    // Ensure the error state is not present
    cy.get(`[data-testid="${sectionTestId}-error"]`).should("not.exist");

    // Verify the heading text
    cy.contains(`Top Rated ${genre} Movies`).should("be.visible");

    // Verify the movies list is visible
    cy.get(`[data-testid="${sectionTestId}"]`).should("be.visible");

    // Check that the correct number of movie cards are present
    cy.get(`[data-testid="${sectionTestId}-movie-card"]`).should(
      "have.length",
      24,
    );
  });

  // Test 5: Display the Top Rated Sci-Fi Movies Section
  it("should display the top rated sci-fi movies section", () => {
    const genre = "Sci-Fi";
    const sectionTestId = `top-rated-${genre.toLowerCase()}-movies`;

    // Ensure the Top Rated Sci-Fi Movies section is visible
    cy.get(`[data-testid="${sectionTestId}"]`).should("be.visible");

    // Ensure the loading state is not present
    cy.get(`[data-testid="${sectionTestId}-loading"]`).should("not.exist");

    // Ensure the error state is not present
    cy.get(`[data-testid="${sectionTestId}-error"]`).should("not.exist");

    // Verify the heading text
    cy.contains(`Top Rated ${genre} Movies`).should("be.visible");

    // Verify the movies list is visible
    cy.get(`[data-testid="${sectionTestId}-list"]`).should("be.visible");

    // Check that the correct number of movie cards are present
    cy.get(`[data-testid="${sectionTestId}-movie-card"]`).should(
      "have.length",
      24,
    );
  });

  // Test 6: Display the New Movies Section
  it("should display the new movies section", () => {
    // Ensure the Newest Movies section is visible
    cy.get('[data-testid="newest-movies"]').should("be.visible");

    // Ensure the loading state is not present
    cy.get('[data-testid="newest-movies-loading"]').should("not.exist");

    // Ensure the error state is not present
    cy.get('[data-testid="newest-movies-error"]').should("not.exist");

    // Verify the heading text
    cy.contains("New Movies").should("be.visible");

    // Verify the movies list is visible
    cy.get('[data-testid="newest-movies-list"]').should("be.visible");

    // Check that the correct number of movie cards are present
    cy.get('[data-testid="newest-movie-card"]').should("have.length", 24);
  });

  // Test 7: Display the Top Actors Section
  it("should display the top actors section", () => {
    // Ensure the Top Actors section is visible
    cy.get('[data-testid="top-actors"]').should("be.visible");

    // Ensure the loading state is not present
    cy.get('[data-testid="top-actors-loading"]').should("not.exist");

    // Ensure the error state is not present
    cy.get('[data-testid="top-actors-error"]').should("not.exist");

    // Verify the heading text
    cy.contains("Top Actors").should("be.visible");

    // Verify the actors list is visible
    cy.get('[data-testid="top-actors-list"]').should("be.visible");

    // Check that the correct number of actor cards are present
    cy.get('[data-testid="actor-card"]').should("have.length", 24);
  });
});
