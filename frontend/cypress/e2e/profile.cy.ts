/**
 * This file contains E2E tests for the Profile page of the application (http://localhost:5173/project2/#/profile)
 * It tests the following scenarios:
 * 1. Login with the correct credentials
 * 2. Display the profile page and reviews
 * 3. Sign out and verify that the page no longer displays user information
 */

describe("Profile E2E tests", () => {
  beforeEach(() => {
    // Set up the user session using Cypress sessions
    cy.session("login", () => {
      // Test 1: Login with the correct credentials
      cy.login();
    });

    // Set a consistent viewport size
    cy.viewport(1280, 720);

    // Visit the profile page
    cy.visit("/#/profile");
  });

  // Test 2: Display the profile page
  it("should display the profile page", () => {
    // Verify that the profile page container is visible
    cy.get('[data-testid="profile-page"]').should("be.visible");

    // Verify that the user information is correct
    cy.fixture("testUser").then((user) => {
      cy.get('[data-testid="profile-username"]')
        .should("be.visible")
        .contains(user.username);
    });
    cy.get('[data-testid="user-info-card"]').should("be.visible");
    cy.get('[data-testid="statistics-card"]').should("be.visible");
    cy.get('[data-testid="reviews-section"]').should("be.visible");
    cy.get('[data-testid="reviews-list"]').should("have.length.greaterThan", 0);
  });
  -(
    // Test 3: Sign out
    it("should allow the user to sign out", () => {
      // Click the "Sign Out" button in the navbar
      cy.get('[data-testid="navbar-signout-button"]').click();

      // Username should not be visible
      cy.get('[data-testid="displayed-username"]').should("not.exist");

      // "Sign Out" button should not be visible
      cy.get('[data-testid="navbar-signout-button"]').should("not.exist");

      // "Sign in" button should be visible
      cy.get('[data-testid="login-button"]')
        .should("be.visible")
        .and("contain", "Sign in");

      // Verify that the text on the page is correct
      cy.get('[data-testid="sign-in-prompt"]')
        .should("be.visible")
        .and("contain", "Please sign in");
    })
  );
});
