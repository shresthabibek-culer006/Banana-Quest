// Generated with Antigravity (AI), reviewed and understood by me. Part of CIS046-3 Assignment 1.

/**
 * Banana Quest Server Entry Point
 */

const app = require("./app");
const config = require("./config/config");

// Start Express server
const server = app.listen(config.PORT, () => {
  console.log(`Banana Quest running at http://localhost:${config.PORT}`);
});

module.exports = { app, server };
