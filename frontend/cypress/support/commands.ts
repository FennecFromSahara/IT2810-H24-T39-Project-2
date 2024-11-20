/// <reference types="cypress" />

//eslint-disable-next-line
declare namespace Cypress {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  interface Chainable<Subject = any> {
    /**
     * Custom command to set the Zustand store in localStorage.
     * @example cy.setZustandStore('imdb-store', { state: { userInfo: { username: 'John Doe', token: 'abc123' } }, version: 0 })
     */
    setZustandStore(storeName: string, storeData: object): Chainable<Subject>;
  }
}

// Define a custom command to set the Zustand store in localStorage
Cypress.Commands.add(
  "setZustandStore",
  (storeName: string, storeData: object) => {
    cy.window().then((window) => {
      window.localStorage.setItem(storeName, JSON.stringify(storeData));
    });
  },
);
