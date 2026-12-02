// Generated with Antigravity (AI), reviewed and understood by me. Part of CIS046-3 Assignment 1.

const express = require("express");
const { requireLogin } = require("../middleware/auth");
const profileController = require("../controllers/profile.controller");

const router = express.Router();

// ==========================================
// PLAYER PROFILE ENDPOINT
// ==========================================

// AUTH & DATA: Retrieve player profile, aggregated statistics, and recent 5 games
router.get("/profile", requireLogin, profileController.getProfile);

module.exports = router;
