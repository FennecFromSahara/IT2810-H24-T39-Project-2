/**
 * This file contains E2E tests for the Actor Details page of the application (http://localhost:5173/project2/#/actors/:id)
 * It tests the following scenarios:
 * 1. Load the actor details page successfully
 * 2. Display the actor details (name, poster, biography, birth date, average movie rating)
 * 3. Display the actor's movies
 * 4. Handle invalid actor ID
 */

describe("Actor Details Page E2E Tests", () => {
  const actorId = 110;

  beforeEach(() => {
    // Set a consistent viewport size
    cy.viewport(1280, 720);

    // Visit the Actor Details page
    cy.visit(`/#/actors/${actorId}`);
  });

  // Test 1: Load Actor Details Successfully
  it("should load the actor details page successfully", () => {
    cy.url().should("include", `/actors/${actorId}`);

    // Ensure loading state is not present
    cy.get('[data-testid="actor-details-loading"]').should("not.exist");

    // Ensure error state is not present
    cy.get('[data-testid="actor-details-error"]').should("not.exist");

    // Ensure actor is found
    cy.get('[data-testid="actor-details-not-found"]').should("not.exist");
  });

  // Test 2: Display Actor Details
  it("should display the actor's details correctly", () => {
    // Verify the actor's name is visible and not empty
    cy.get('[data-testid="actor-details-name"]')
      .should("be.visible")
      .and("not.be.empty");

    // Verify the actor's photo is visible
    cy.get('[data-testid="actor-details-photo"]').should("be.visible");

    // Verify the biography heading
    cy.get('[data-testid="actor-details-biography-heading"]')
      .should("be.visible")
      .and("contain", "Biography");

    // Verify the biography text is visible and not empty
    cy.get('[data-testid="actor-details-biography"]')
      .should("be.visible")
      .and("not.be.empty");

    // Verify the birth date
    cy.get('[data-testid="actor-details-birthdate"]')
      .should("be.visible")
      .and("contain", "Birth Date");

    // Verify the average movie rating
    cy.get('[data-testid="actor-details-average-rating"]')
      .should("be.visible")
      .and("contain", "/10");
  });

  // Test 3: Display Actor's Movies
  it("should display the actor's movies", () => {
    // Verify the movies section heading
    cy.get('[data-testid="actor-details-movies-heading"]')
      .should("be.visible")
      .and("contain", "Movies");

    // Verify the movies list is visible
    cy.get('[data-testid="actor-details-movies-list"]').should("be.visible");

    // Ensure there is at least one movie listed
    cy.get('[data-testid="actor-details-movies-list"]')
      .find('[data-testid="actor-details-movie-link"]')
      .should("have.length.at.least", 1);

    // Verify content of the first movie
    cy.get('[data-testid="actor-details-movies-list"]')
      .find('[data-testid="actor-details-movie-link"]')
      .first()
      .should("be.visible")
      .and("not.be.empty")
      .and("have.attr", "href");

    // Verify that clicking a movie link navigates correctly
    cy.get('[data-testid="actor-details-movie-link"]').first().click();

    // Verify navigation to the movie details page
    cy.url().should("include", `/movies/`);
  });

  // Test 4: Handle Invalid Actor ID
  it("should display an error message for an invalid actor ID", () => {
    const invalidActorId = 9999999;

    // Visit the Actor Details page with an invalid ID
    cy.visit(`/#/actors/${invalidActorId}`);

    // Verify the not found message is visible
    cy.get('[data-testid="actor-details-not-found"]')
      .should("be.visible")
      .and("contain", "Actor not found");

    // Ensure actor details are not displayed
    cy.get('[data-testid="actor-details-name"]').should("not.exist");
    cy.get('[data-testid="actor-details-photo"]').should("not.exist");
    cy.get('[data-testid="actor-details-biography"]').should("not.exist");
    cy.get('[data-testid="actor-details-movies-list"]').should("not.exist");
  });

  // Test 5: Handle Non-Numeric Actor ID
  it("should display an error message for a non-numeric actor ID", () => {
    const nonNumericId = "abc";

    // Visit the Actor Details page with a non-numeric ID
    cy.visit(`/#/actors/${nonNumericId}`);

    // Verify the invalid ID message is visible
    cy.get('[data-testid="actor-details-invalid-id"]')
      .should("be.visible")
      .and("contain", "Invalid actor ID");
  });
});
