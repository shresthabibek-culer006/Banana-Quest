// Generated with Antigravity (AI), reviewed and understood by me. Part of CIS046-3 Assignment 1.

const express = require("express");
const authController = require("../controllers/auth.controller");

const router = express.Router();

// ==========================================
// VIRTUAL IDENTITY & AUTHENTICATION ENDPOINTS
// ==========================================

// AUTH: Register a new user with username and password
router.post("/auth/register", authController.register);

// AUTH: Log in an existing user and create a session
router.post("/auth/login", authController.login);

// AUTH: Federated Virtual Identity via Google OAuth 2.0 Identity Provider
router.post("/auth/google", authController.googleAuthPost);
router.get("/auth/google", authController.googleAuthGet);

// AUTH: Destroy session and clear cookie on logout
router.post("/auth/logout", authController.logout);

// AUTH: Retrieve current session status and authenticated user identity
router.get("/me", authController.getMe);

module.exports = router;
