import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    specPattern: 'cypress/e2e/**/*.cy.ts',
    supportFile: 'cypress/support/commands.ts',
    setupNodeEvents(on, config) {
      // implementation of node event listeners
    },
    baseUrl: 'https://todo-client-iota-ten.vercel.app/'
  },
  
});
