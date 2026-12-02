// Generated with Antigravity (AI), reviewed and understood by me. Part of CIS046-3 Assignment 1.

/**
 * Banana Quest Express Application Setup
 * Architecture: Distributed System (Express Server + SQLite DB + Banana API + Client)
 * Themes covered: Interoperability (HTTP API proxy), Virtual Identity (Sessions & Bcrypt), Event-driven
 */

// Third-party dependencies (documented in docs/REFERENCES.md)
const express = require("express");
const session = require("express-session");
const path = require("path");

const config = require("./config/config");
const { requirePageLogin } = require("./middleware/auth");

const authRoutes = require("./routes/auth.routes");
const gameRoutes = require("./routes/game.routes");
const leaderboardRoutes = require("./routes/leaderboard.routes");
const profileRoutes = require("./routes/profile.routes");

const app = express();

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// AUTH: Session configuration for Virtual Identity management
// Uses HTTP-only cookies to prevent client-side script access (mitigating XSS session theft)
app.use(session(config.SESSION_CONFIG));

// Protected HTML Page Routes (AUTH: must be declared BEFORE express.static to enforce auth)
app.get("/game.html", requirePageLogin, (req, res) => {
  res.sendFile(path.join(config.CLIENT_PAGES_DIR, "game.html"));
});

app.get("/leaderboard.html", requirePageLogin, (req, res) => {
  res.sendFile(path.join(config.CLIENT_PAGES_DIR, "leaderboard.html"));
});

app.get("/profile.html", requirePageLogin, (req, res) => {
  res.sendFile(path.join(config.CLIENT_PAGES_DIR, "profile.html"));
});

// Serve static assets (HTML, CSS, client JS)
app.use("/css", express.static(config.CLIENT_CSS_DIR));
app.use("/js", express.static(config.CLIENT_JS_DIR));
app.use("/assets", express.static(config.CLIENT_ASSETS_DIR));
app.use(express.static(config.CLIENT_PAGES_DIR));

// Mount API routes
app.use("/api", authRoutes);
app.use("/api", gameRoutes);
app.use("/api", leaderboardRoutes);
app.use("/api", profileRoutes);

module.exports = app;
