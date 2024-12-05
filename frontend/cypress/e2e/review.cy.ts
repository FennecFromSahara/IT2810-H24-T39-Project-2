/**
 * This file contains E2E tests for the Review functionality of the application (http://localhost:5173/project2/#/review)
 * It tests the following scenarios:
 * 1. Display the review form
 * 2. Submit a review
 * 3. Display the review on the profile page
 * 4. Delete the review
 */

describe("Review E2E tests", () => {
  const movieId = 8353;
  const movieDetailsUrl = `/#/movies/${movieId}`;
  let reviewText: string;
  let reviewRating: number;

  beforeEach(() => {
    // Set up the user session using Cypress sessions
    cy.session("login", () => {
      // Log in with the test user
      cy.login();
    });

    // Set a consistent viewport size
    cy.viewport(1280, 720);
  });

  // Test 1: Display the review form
  it("should display the review form", () => {
    // Visit a movie details page
    cy.visit(movieDetailsUrl);

    // Verify that the review form is visible
    cy.get('[data-testid="movie-details-review-form"]').should("be.visible");
  });

  // Test 2: Submit a review
  it("should submit a review", () => {
    // Visit a movie details page
    cy.visit(movieDetailsUrl);

    // Generate a unique review text using timestamp
    const timestamp = Date.now();
    reviewText = `This is a test review at ${timestamp}`;
    reviewRating = 8;

    // Fill in the rating
    cy.get('[data-testid="movie-details-rating-input"]').should("be.visible");

    // click star
    cy.get(`[data-testid="movie-details-review-star-${reviewRating}"]`).click();

    // Fill in the review text
    cy.get('[data-testid="movie-details-review-textarea"]')
      .should("be.visible")
      .clear()
      .type(reviewText);

    // Submit the review
    cy.get('[data-testid="movie-details-submit-review"]')
      .should("be.visible")
      .click();

    // Verify that the review was submitted successfully by checking its appearance in the reviews list
    cy.get('[data-testid="movie-details-reviews-list"]').should(
      "contain",
      reviewText,
    );
  });

  // Test 3: Display the review on the profile page
  it("should display the review on the profile page", () => {
    // Visit the profile page
    cy.visit("/#/profile");

    // Verify that the new review is present in the user's reviews
    cy.get('[data-testid="reviews-section"]').should("contain", reviewText);
  });

  // Test 4: Delete the review
  it("should delete the review", () => {
    // Visit the movie details page
    cy.visit(movieDetailsUrl);

    // Locate the specific review by its text and click the associated delete button
    cy.get('[data-testid="movie-details-reviews-list"]')
      .contains(reviewText)
      .parents("li")
      .within(() => {
        cy.get('[data-testid="movie-details-delete-review-button"]').click();
      });

    // Verify that the review is no longer present on the movie details page
    cy.get('[data-testid="movie-details-reviews-list"]').should(
      "not.contain",
      reviewText,
    );

    // Visit the profile page
    cy.visit("/#/profile");

    // Verify that the review is no longer present in the user's reviews
    cy.get('[data-testid="reviews-section"]').should("not.contain", reviewText);
  });
});
