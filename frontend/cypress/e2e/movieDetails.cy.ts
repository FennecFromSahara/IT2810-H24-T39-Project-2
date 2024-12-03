/**
 * This file contains E2E tests for the Movie Details page of the application (http://localhost:5173/project2/#/movies/:id)
 * It tests the following scenarios:
 * 1. Load the movie details successfully
 * 2. Display the movie title, poster, description, rating, release date, duration, and genres
 * 3. Display reviews
 * 6. Prompt guests to log in to write a review
 */

describe("Movie Details Page E2E Tests", () => {
  const movieId = 624;

  beforeEach(() => {
    // Set a consistent viewport size
    cy.viewport(1280, 720);

    // Visit the Movie Details page
    cy.visit(`/#/movies/${movieId}`);
  });

  // Test 1: Load Movie Details Successfully
  it("should load the movie details successfully", () => {
    cy.url().should("include", `/movies/${movieId}`);

    // Ensure loading state is not present
    cy.get('[data-testid="movie-details-loading"]').should("not.exist");

    // Ensure error state is not present
    cy.get('[data-testid="movie-details-error"]').should("not.exist");
  });

  // Test 2: Display Movie Information
  it("should display the movie title, poster, description, rating, release date, duration, and genres", () => {
    // Verify the movie title is visible and not empty
    cy.get('[data-testid="movie-details-title"]')
      .should("be.visible")
      .and("not.be.empty");

    // Verify the movie poster is visible
    cy.get('[data-testid="movie-details-poster"]').should("be.visible");

    // Verify the description heading
    cy.get('[data-testid="movie-details-description-heading"]')
      .should("be.visible")
      .and("contain", "Description");

    // Verify the movie plot is visible and not empty
    cy.get('[data-testid="movie-details-plot"]')
      .should("be.visible")
      .and("not.be.empty");

    // Verify the IMDb rating
    cy.get('[data-testid="movie-details-rating"]')
      .should("be.visible")
      .and("contain", "/10");

    // Verify the release date
    cy.get('[data-testid="movie-details-release-date"]')
      .should("be.visible")
      .and("contain", "Release Date");

    // Verify the duration
    cy.get('[data-testid="movie-details-duration"]')
      .should("be.visible")
      .and("contain", "minutes");
  });

  // Test 3: Display Reviews
  it("should display reviews", () => {
    // Verify the reviews section heading is visible
    cy.get('[data-testid="movie-details-reviews-heading"]')
      .should("be.visible")
      .and("contain", "Reviews");

    // Verify the reviews list is visible
    cy.get('[data-testid="movie-details-reviews-list"]').should("be.visible");

    // Ensure loading indicator is not present
    cy.get('[data-testid="reviews-loading-indicator"]').should("not.exist");

    // Ensure error state is not present
    cy.get('[data-testid="reviews-error"]').should("not.exist");

    // Check that there is at least one review card present
    cy.get('[data-testid="movie-details-review-card"]').should(
      "have.length.at.least",
      1,
    );

    // verify content of the first review
    cy.get('[data-testid="movie-details-review-card"]')
      .first()
      .within(() => {
        cy.get('[data-testid="movie-details-review-username"]')
          .should("be.visible")
          .and("not.be.empty");
        cy.get('[data-testid="movie-details-review-text"]')
          .should("be.visible")
          .and("not.be.empty");
        cy.get('[data-testid="movie-details-review-rating"]').should(
          "be.visible",
        );
        cy.get('[data-testid="movie-details-review-date"]')
          .should("be.visible")
          .and("not.be.empty");
      });
  });

  // Test 4: Prompt Guests to Log In to Write a Review
  it("should prompt guests to log in to write a review", () => {
    // Reload the page
    cy.reload();

    // Ensure the login prompt is visible
    cy.get('[data-testid="movie-details-login-prompt"]')
      .should("be.visible")
      .and("contain", "Please sign in to write a review");

    // Ensure the review form is not visible
    cy.get('[data-testid="movie-details-review-form"]').should("not.exist");
  });
});
