const api = require("../fixtures/api.json");

describe("user API tests", () => {
  it("create user", () => {
    cy.CREATE_USER(api.firstName, api.surName);
  });

  it("update user by id", () => {
    cy.UPDATE_USER(api.id, api.firstName, api.surName);
  });

  it("delete user by id", () => {
    cy.DELETE_USER(api.id);
  });
});
