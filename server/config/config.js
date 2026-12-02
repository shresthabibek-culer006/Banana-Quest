// Generated with Antigravity (AI), reviewed and understood by me. Part of CIS046-3 Assignment 1.

const path = require("path");

const PORT = 3000;

// AUTH: Session configuration for Virtual Identity management
// Uses HTTP-only cookies to prevent client-side script access (mitigating XSS session theft)
const SESSION_CONFIG = {
  name: "banana.sid",
  secret: "banana-quest-enterprise-secret-key-assignment-1",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true, // Secure: browser JavaScript cannot read this cookie
    sameSite: "lax", // Protects against Cross-Site Request Forgery (CSRF)
    maxAge: 1000 * 60 * 60 * 24 // 24-hour session lifetime
  }
};

// INTEROP: External Banana API URL
const BANANA_API_URL = "http://marcconrad.com/uob/banana/api.php";

// Database paths
const DB_DIR = path.join(__dirname, "../database/data");
const DB_PATH = path.join(DB_DIR, "banana.db");

// Client static asset paths
const CLIENT_PAGES_DIR = path.join(__dirname, "../../client/pages");
const CLIENT_CSS_DIR = path.join(__dirname, "../../client/css");
const CLIENT_JS_DIR = path.join(__dirname, "../../client/js");
const CLIENT_ASSETS_DIR = path.join(__dirname, "../../client/assets");

// Game & security constants
const TIME_LIMITS = { easy: 45, medium: 30, hard: 15 };
const GRACE_SECONDS = 2; // +2s grace margin for network roundtrip
const VALID_DIFFICULTIES = ["easy", "medium", "hard"];
const BCRYPT_SALT_ROUNDS = 10;

module.exports = {
  PORT,
  SESSION_CONFIG,
  BANANA_API_URL,
  DB_DIR,
  DB_PATH,
  CLIENT_PAGES_DIR,
  CLIENT_CSS_DIR,
  CLIENT_JS_DIR,
  CLIENT_ASSETS_DIR,
  TIME_LIMITS,
  GRACE_SECONDS,
  VALID_DIFFICULTIES,
  BCRYPT_SALT_ROUNDS
};
