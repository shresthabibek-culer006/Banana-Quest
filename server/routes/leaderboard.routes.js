// Generated with Antigravity (AI), reviewed and understood by me. Part of CIS046-3 Assignment 1.

const express = require("express");
const { requireLogin } = require("../middleware/auth");
const leaderboardController = require("../controllers/leaderboard.controller");

const router = express.Router();

// ==========================================
// LEADERBOARD ENDPOINT
// ==========================================

// AUTH & DATA: Retrieve top 10 players ranked by their best score
router.get("/leaderboard", requireLogin, leaderboardController.getLeaderboard);

module.exports = router;
