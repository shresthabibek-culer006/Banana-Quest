// Generated with Antigravity (AI), reviewed and understood by me. Part of CIS046-3 Assignment 1.

const db = require("../database/db");

// AUTH & DATA: Retrieve top 10 players ranked by their best score
function getLeaderboard(req, res) {
  try {
    // Top 10 distinct players by their single highest score
    const stmt = db.prepare(`
      SELECT 
        u.username,
        MAX(s.score) AS high_score,
        s.difficulty,
        s.correct_answers,
        s.created_at
      FROM scores s
      JOIN users u ON s.user_id = u.id
      GROUP BY u.id
      ORDER BY high_score DESC, s.created_at ASC
      LIMIT 10
    `);
    const leaderboard = stmt.all();

    return res.json({
      leaderboard: leaderboard.map((row, index) => ({
        rank: index + 1,
        username: row.username,
        score: row.high_score,
        difficulty: row.difficulty,
        correct_answers: row.correct_answers,
        date: row.created_at
      }))
    });
  } catch (error) {
    console.error("Leaderboard error:", error);
    return res.status(500).json({ error: "Could not load leaderboard data." });
  }
}

module.exports = {
  getLeaderboard
};
