/// <reference types='cypress' />

/* eslint-disable @typescript-eslint/no-namespace */
export {};
declare global {
  namespace Cypress {
    interface Chainable {
      getDataTest(value: string): Chainable<JQuery<HTMLElement>>;
      loginAsAdmin(email: string, password: string): Chainable<void>;
      loginAsUser(email: string, password: string): Chainable<void>;
    }
  }
}

//get data test command
Cypress.Commands.add("getDataTest", (dataTestSelector) => {
  return cy.get(`[data-test="${dataTestSelector}"]`);
});

// login as admin
Cypress.Commands.add(
  "loginAsAdmin",
  (
    email = process.env.TODO_ADMIN_EMAIL as string,
    password = process.env.TODO_ADMIN_PASS as string,
  ) => {
    cy.visit("/login");
    // get the email input
    cy.getDataTest("login-email-input")
      .should("be.visible")
      .should("have.attr", "type", "email")
      .type(email);

    cy.getDataTest("login-password-input")
      .should("be.visible")
      .should("have.attr", "type", "password")
      .type(password);

    cy.getDataTest("login-submit-btn")
      .should("be.visible")
      .should("have.attr", "type", "submit")
      .should("contain.text", "Login")
      .should("not.be.disabled")
      .click()
      .wait(2500)
      .click()
      .wait(2500);
  },
);

// login as user
Cypress.Commands.add(
  "loginAsUser",
  (
    email = process.env.TODO_USER_EMAIL as string,
    password = process.env.TODO_USER_PASS as string,
  ) => {
    cy.visit("/login");
    // get the email input
    cy.getDataTest("login-email-input")
      .should("be.visible")
      .should("have.attr", "type", "email")
      .type(email);

    cy.getDataTest("login-password-input")
      .should("be.visible")
      .should("have.attr", "type", "password")
      .type(password);

    cy.getDataTest("login-submit-btn")
      .should("be.visible")
      .should("have.attr", "type", "submit")
      .should("contain.text", "Login")
      .should("not.be.disabled")
      .click()
      .wait(3500)
      .click()
      .wait(3500);
  },
);
