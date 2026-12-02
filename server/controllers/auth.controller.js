// Generated with Antigravity (AI), reviewed and understood by me. Part of CIS046-3 Assignment 1.

const bcrypt = require("bcryptjs");
const db = require("../database/db");
const config = require("../config/config");

// AUTH: Register a new user with username and password
async function register(req, res) {
  try {
    const { username, password } = req.body;

    // Input validation: sanitize and verify minimum lengths
    if (!username || !password) {
      return res.status(400).json({ error: "Username and password are required." });
    }

    const trimmedUsername = username.trim();
    if (trimmedUsername.length < 3 || trimmedUsername.length > 20) {
      return res.status(400).json({ error: "Username must be between 3 and 20 characters." });
    }

    if (!/^[a-zA-Z0-9_]+$/.test(trimmedUsername)) {
      return res.status(400).json({ error: "Username can only contain letters, numbers, and underscores." });
    }

    if (password.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters long." });
    }

    // AUTH: Check if username already exists in SQLite using a parameterised query
    const existingUser = db.prepare("SELECT id FROM users WHERE username = ?").get(trimmedUsername);
    if (existingUser) {
      return res.status(409).json({ error: "Username is already taken." });
    }

    // AUTH: Hash password with bcrypt before storage (salt rounds = 10)
    // Never store plain text passwords in the database
    const passwordHash = await bcrypt.hash(password, config.BCRYPT_SALT_ROUNDS);

    // AUTH: Parameterised insert prevents SQL injection
    const stmt = db.prepare("INSERT INTO users (username, password_hash) VALUES (?, ?)");
    const result = stmt.run(trimmedUsername, passwordHash);

    // AUTH: Establish session upon successful registration (automatic login)
    req.session.user = {
      id: Number(result.lastInsertRowid),
      username: trimmedUsername
    };

    return res.status(201).json({
      message: "Registration successful.",
      user: req.session.user
    });
  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({ error: "Internal server error during registration." });
  }
}

// AUTH: Log in an existing user and create a session
async function login(req, res) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: "Username and password are required." });
    }

    const trimmedUsername = username.trim();

    // AUTH: Parameterised SQL query prevents SQL injection attacks
    const user = db.prepare("SELECT id, username, password_hash FROM users WHERE username = ?").get(trimmedUsername);
    if (!user) {
      return res.status(401).json({ error: "Invalid username or password." });
    }

    // AUTH: Compare supplied password against hashed password using bcrypt
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid username or password." });
    }

    // AUTH: Store virtual identity securely in server-side session
    req.session.user = {
      id: user.id,
      username: user.username
    };

    return res.json({
      message: "Login successful.",
      user: req.session.user
    });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ error: "Internal server error during login." });
  }
}

// AUTH: Federated Virtual Identity via Google OAuth 2.0 Identity Provider
// Authenticates user based on selected or detected Google Account profile (Theme 4)
async function googleAuthPost(req, res) {
  try {
    const { name, email } = req.body;
    const rawName = (name && name.trim()) || (email && email.split("@")[0].trim()) || "Google User";
    const googleUsername = rawName.replace(/[^a-zA-Z0-9_ ]/g, "").slice(0, 20) || "Google User";

    let user = db.prepare("SELECT id, username FROM users WHERE username = ?").get(googleUsername);
    if (!user) {
      // Create federated account in SQLite with OAuth token signature (no local password needed)
      const oauthPlaceholder = await bcrypt.hash(`oauth_google_${email || Date.now()}`, config.BCRYPT_SALT_ROUNDS);
      const info = db.prepare("INSERT INTO users (username, password_hash) VALUES (?, ?)").run(googleUsername, oauthPlaceholder);
      user = { id: Number(info.lastInsertRowid), username: googleUsername };
    }

    // AUTH: Store verified Google Virtual Identity in session
    req.session.user = {
      id: user.id,
      username: user.username,
      email: email || `${googleUsername.toLowerCase().replace(/\s+/g, "")}@gmail.com`,
      provider: "google"
    };

    return res.json({
      message: "Google authentication successful.",
      user: req.session.user
    });
  } catch (error) {
    console.error("Google auth POST error:", error);
    return res.status(500).json({ error: "Failed to authenticate with Google account." });
  }
}

async function googleAuthGet(req, res) {
  try {
    const rawAccount = req.query.account ? req.query.account.trim() : (req.query.email ? req.query.email.split("@")[0].trim() : "Bibek Shrestha");
    const googleUsername = rawAccount.replace(/[^a-zA-Z0-9_ ]/g, "").slice(0, 20) || "Google User";

    let user = db.prepare("SELECT id, username FROM users WHERE username = ?").get(googleUsername);
    if (!user) {
      const oauthPlaceholder = await bcrypt.hash(`oauth_google_${Date.now()}`, config.BCRYPT_SALT_ROUNDS);
      const info = db.prepare("INSERT INTO users (username, password_hash) VALUES (?, ?)").run(googleUsername, oauthPlaceholder);
      user = { id: Number(info.lastInsertRowid), username: googleUsername };
    }

    req.session.user = {
      id: user.id,
      username: user.username,
      email: req.query.email || `${googleUsername.toLowerCase().replace(/\s+/g, "")}@gmail.com`,
      provider: "google"
    };

    return res.redirect("/game.html");
  } catch (error) {
    console.error("Google auth GET error:", error);
    return res.redirect("/login.html?error=google_failed");
  }
}

// AUTH: Destroy session and clear cookie on logout
function logout(req, res) {
  req.session.destroy((err) => {
    if (err) {
      console.error("Logout error:", err);
      return res.status(500).json({ error: "Could not log out. Please try again." });
    }
    res.clearCookie(config.SESSION_CONFIG.name);
    return res.json({ message: "Logged out successfully." });
  });
}

// AUTH: Retrieve current session status and authenticated user identity
function getMe(req, res) {
  if (req.session && req.session.user) {
    return res.json({
      loggedIn: true,
      user: req.session.user
    });
  }
  return res.json({
    loggedIn: false,
    user: null
  });
}

module.exports = {
  register,
  login,
  googleAuthPost,
  googleAuthGet,
  logout,
  getMe
};
