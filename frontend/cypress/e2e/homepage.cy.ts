describe("Homepage E2E Tests", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  // Test 1: Load Homepage Successfully
  it("should load the homepage successfully", () => {
    cy.url().should("eq", `${Cypress.config().baseUrl}`);
    cy.contains("Read More").should("exist");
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
      .and("match", /^\/project2\/movies\/\w+/);
  });

  // Test 3: Display Newest Movies Section
  it("should display the newest movies section", () => {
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
    cy.get('[data-testid="newest-movie-card"]').should("have.length", 4);
  });

  // Test 4: Display Top Actors Section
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
    cy.get('[data-testid="top-actor-card"]').should("have.length", 4);
  });

  // Test 5: Display Top Rated Movies Section
  it("should display the top rated movies section", () => {
    // Ensure the Top Rated Movies section is visible
    cy.get('[data-testid="top-rated-movies"]').should("be.visible");

    // Ensure the loading state is not present
    cy.get('[data-testid="top-rated-movies-loading"]').should("not.exist");

    // Ensure the error state is not present
    cy.get('[data-testid="top-rated-movies-error"]').should("not.exist");

    // Verify the heading text
    cy.contains("Top Rated Movies").should("be.visible");

    // Verify the movies list is visible
    cy.get('[data-testid="top-rated-movies-list"]').should("be.visible");

    // Check that the correct number of movie cards are present
    cy.get('[data-testid="top-rated-movie-card"]').should("have.length", 4);
  });
});
