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

    // Optionally, verify specific navbar links
    cy.get('[data-testid="navbar"]').within(() => {
      cy.contains("Discover").should("be.visible");
      cy.contains("Actors").should("be.visible");
      cy.contains("Watchlist").should("be.visible");
      cy.contains("Profile").should("be.visible");
    });

    // Optionally, verify specific footer content
    cy.get('[data-testid="footer"]').within(() => {
      cy.contains("© 2024 IMDB++ All rights reserved.").should("be.visible");
    });
  });

  // Test 2: Display Featured Movie
  it("should display the featured movie", () => {
    // Ensure the loading state is not present
    cy.get('[data-testid="featured-movie-loading"]').should("not.exist");

    // Assert that the featured movie is visible with increased timeout
    cy.get('[data-testid="featured-movie"]', { timeout: 10000 }).should(
      "be.visible",
    );

    // Verify the movie title is present and not empty
    cy.get('[data-testid="featured-movie-title"]')
      .should("be.visible")
      .and("not.be.empty");

    // Verify the movie plot is present and not empty
    cy.get('[data-testid="featured-movie-plot"]')
      .should("be.visible")
      .and("not.be.empty");

    // Verify the "Read More" link exists and has correct href
    cy.get('[data-testid="featured-movie-read-more"]')
      .should("be.visible")
      .and("have.attr", "href")
      .and("match", /^#\/movies\/\d+$/);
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
      10,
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
    cy.get(`[data-testid="${sectionTestId}-list"]`).should("be.visible");

    // Check that the correct number of movie cards are present
    cy.get(`[data-testid="${sectionTestId}-movie-card"]`).should(
      "have.length",
      10,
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
      10,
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
    cy.get('[data-testid="newest-movie-card"]').should("have.length", 10);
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
    cy.get('[data-testid="actor-card"]').should("have.length", 10);
  });
});
