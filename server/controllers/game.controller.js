// Generated with Antigravity (AI), reviewed and understood by me. Part of CIS046-3 Assignment 1.

const db = require("../database/db");
const config = require("../config/config");

// INTEROP & AUTH: Fetch puzzle from Banana API, store solution in session, send ONLY question URL to browser
async function getPuzzle(req, res) {
  try {
    const difficulty = config.VALID_DIFFICULTIES.includes(req.query.difficulty)
      ? req.query.difficulty
      : "medium";

    // INTEROP: Express server acts as proxy to Banana API, bypassing browser CORS restrictions
    const response = await fetch(config.BANANA_API_URL);
    if (!response.ok) {
      throw new Error(`Banana API responded with status ${response.status}`);
    }
    const data = await response.json();

    // AUTH / SECURITY: The solution and issued timestamp are stored exclusively in the server-side session.
    // The browser client NEVER receives data.solution, ensuring the answer cannot be inspected in DevTools.
    req.session.currentPuzzle = {
      solution: Number(data.solution),
      issuedAt: Date.now(),
      difficulty: difficulty
    };

    return res.json({
      question: data.question,
      difficulty: difficulty
    });
  } catch (error) {
    console.error("Banana API proxy error:", error);
    return res.status(502).json({ error: "Could not reach the Banana API." });
  }
}

// AUTH & EVENT: Verify user's submitted answer against session-stored solution and check elapsed time
function submitAnswer(req, res) {
  try {
    const activePuzzle = req.session.currentPuzzle;
    if (!activePuzzle) {
      return res.status(400).json({ error: "No active puzzle found. Please request a new puzzle." });
    }

    const { answer } = req.body;
    const userAnswer = Number(answer);
    const solution = activePuzzle.solution;
    const difficulty = activePuzzle.difficulty || "medium";

    // Check elapsed time using timestamp recorded when puzzle was issued
    const timeLimits = config.TIME_LIMITS;
    const allowedSeconds = (timeLimits[difficulty] || 30) + config.GRACE_SECONDS; // +2s grace margin for network roundtrip
    const elapsedSeconds = (Date.now() - activePuzzle.issuedAt) / 1000;
    const isTimeout = elapsedSeconds > allowedSeconds;

    // Invalidate the session puzzle immediately so the solution cannot be re-used
    req.session.currentPuzzle = null;

    const isCorrect = !isTimeout && userAnswer === solution;

    return res.json({
      correct: isCorrect,
      timeout: isTimeout,
      solution: solution,
      elapsedSeconds: Math.round(elapsedSeconds * 10) / 10
    });
  } catch (error) {
    console.error("Answer verification error:", error);
    return res.status(500).json({ error: "Internal error checking answer." });
  }
}

// AUTH & DATA: Persist completed game score linked to authenticated user
function saveScore(req, res) {
  try {
    const userId = req.session.user.id;
    const { score, difficulty, correct_answers } = req.body;

    const parsedScore = Math.max(0, parseInt(score, 10) || 0);
    const parsedCorrect = Math.max(0, parseInt(correct_answers, 10) || 0);
    const validDifficulty = config.VALID_DIFFICULTIES.includes(difficulty) ? difficulty : "medium";

    // AUTH: Parameterised SQL query prevents SQL injection attacks
    const stmt = db.prepare(`
      INSERT INTO scores (user_id, score, difficulty, correct_answers)
      VALUES (?, ?, ?, ?)
    `);
    const result = stmt.run(userId, parsedScore, validDifficulty, parsedCorrect);

    return res.status(201).json({
      message: "Score saved successfully.",
      scoreId: Number(result.lastInsertRowid)
    });
  } catch (error) {
    console.error("Score save error:", error);
    return res.status(500).json({ error: "Could not save game score." });
  }
}

module.exports = {
  getPuzzle,
  submitAnswer,
  saveScore
};
