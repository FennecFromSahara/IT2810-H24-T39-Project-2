describe("Movie Details Page E2E Tests", () => {
  const movieId = 796;

  beforeEach(() => {
    // Load the fixture data
    cy.fixture("loggedInUser").then((storeData) => {
      // Set the Zustand store in localStorage using the custom command
      cy.setZustandStore("imdb-store", storeData);
    });

    // Visit the Movie Details page
    cy.visit(`/movies/${movieId}`);
  });

  // Test 1: Load Movie Details Successfully
  it("should load the movie details successfully", () => {
    cy.url().should("include", `/movies/${movieId}`);

    // Ensure loading state is not present
    cy.get('[data-testid="movie-details-loading"]').should("not.exist");

    // Ensure error state is not present
    cy.get('[data-testid="movie-details-error"]').should("not.exist");

    // Ensure movie details are present
    cy.get('[data-testid="movie-details-title"]')
      .should("be.visible")
      .and("not.be.empty");
    cy.get('[data-testid="movie-details-poster"]').should("be.visible");
    cy.get('[data-testid="movie-details-description-heading"]')
      .should("be.visible")
      .and("contain", "Description");
    cy.get('[data-testid="movie-details-plot"]')
      .should("be.visible")
      .and("not.be.empty");
    cy.get('[data-testid="movie-details-rating"]')
      .should("be.visible")
      .and("contain", "/10");
    cy.get('[data-testid="movie-details-release-date"]')
      .should("be.visible")
      .and("contain", "Release Date");
    cy.get('[data-testid="movie-details-duration"]')
      .should("be.visible")
      .and("contain", "mins");
  });
});
