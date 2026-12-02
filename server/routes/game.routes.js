// Generated with Antigravity (AI), reviewed and understood by me. Part of CIS046-3 Assignment 1.

const express = require("express");
const { requireLogin } = require("../middleware/auth");
const gameController = require("../controllers/game.controller");

const router = express.Router();

// ==========================================
// INTEROPERABILITY & CORE GAME LOGIC
// ==========================================

// INTEROP & AUTH: Fetch puzzle from Banana API, store solution in session, send ONLY question URL to browser
router.get("/puzzle", requireLogin, gameController.getPuzzle);

// AUTH & EVENT: Verify user's submitted answer against session-stored solution and check elapsed time
router.post("/answer", requireLogin, gameController.submitAnswer);

// AUTH & DATA: Persist completed game score linked to authenticated user
router.post("/scores", requireLogin, gameController.saveScore);

module.exports = router;
