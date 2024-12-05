/// <reference types="cypress" />


/* eslint-disable @typescript-eslint/no-namespace */
/* eslint-disable @typescript-eslint/no-explicit-any */
declare namespace Cypress {
  interface Chainable<Subject = any> {
    /**
     * Custom command to perform user login using fixture data.
     * @example cy.login()
     */
    login(): Chainable<Subject>;
  }
}

// Define custom login command using fixture
Cypress.Commands.add("login", () => {
  // Load credentials from fixture
  cy.fixture("testUser").then((user) => {
    const { username, password } = user;

    // Visit the homepage
    cy.visit("/");

    // Click the Login button
    cy.get('[data-testid="login-button"]').click();

    // Fill in the username
    cy.get("input#username").should("be.visible").type(username);

    // Fill in the password
    cy.get("input#password").should("be.visible").type(password);

    // Submit the form by clicking the submit button
    cy.get('[data-testid="login-submit-button"]').click();

    // Verify that the username is displayed in the navbar
    cy.get('[data-testid="displayed-username"]')
      .should("be.visible")
      .and("contain", username);

    // Verify that the "Sign Out" button is visible
    cy.get('[data-testid="navbar-signout-button"]')
      .should("be.visible")
      .and("contain", "Sign Out");
  });
});
