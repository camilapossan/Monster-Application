# QA Automation Challenge - Camila Possan

### 🧩 Framework

Cypress + TypeScript

### 🚀 How to Run the Project

1. Install dependencies

   npm install

2. Open Cypress Test Runner


   npx cypress open


### 📁 Project Structure

```
cypress/
├── e2e/
│   └── monster.spec.cy.ts        # Main E2E test
├── page-objects/
│   └── Monsters.page.ts          # Page Object Model
├── support/
cypress.config.ts                 # Cypress configuration
package.json                      # Project dependencies
tsconfig.json                     # TypeScript configuration
```

### 🧠 Test Scenario

* Access the Monsters app
* Select a monster and fill its attributes (name, HP, attack, defense, speed)
* Create the monster and validate the card data
* Mark the monster as favorite
* Delete the monster and validate the message “There are no monsters”

### 💬 Notes

This package contains only the essential source files (no `node_modules`) to keep the submission lightweight.
Run `npm install` before executing the tests.

---
