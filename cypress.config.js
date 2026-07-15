const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: 'zrbab5',
  allowCypressEnv: false,

  e2e: {
    baseUrl: "http://localhost:8080/users",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
