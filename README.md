# Banana Quest

A fast-paced visual math puzzle web game built with Node.js, Express, SQLite, and Dr. Marc Conrad's Banana API.

---

## Features

- **Visual Math Puzzles:** Live number puzzles fetched through a server-side proxy so solutions are never exposed to the browser.
- **3 Difficulty Tiers:** Choose your pace and score multiplier before each run.
- **Streak & Lives System:** Start every run with 3 lives and stack `+5` streak bonus points for consecutive correct answers.
- **Accounts & Sessions:** Register or sign in securely with salted `bcryptjs` password hashing and HTTP-only session cookies.
- **Global Top 10 & Profile:** Compete on the live Leaderboard and track your games played, best score, average score, and recent runs.

---

## How to Play

1. Open the app and **Sign up** or **Sign in**.
2. Click **Play** and pick a difficulty tier:

| Difficulty | Time / Puzzle | Base Points | Pace |
|---|---|---|---|
| **Easy** | 45s | 10 pts | Relaxed |
| **Medium** | 30s | 20 pts | Balanced |
| **Hard** | 15s | 30 pts | Fast Rush |

3. Look at the visual puzzle image, type the missing number, and press **Submit** before the countdown bar hits zero.
4. A wrong answer or timeout costs **1 life** (you have **3 lives** per run) and resets your streak.
5. When the run ends, your score is saved automatically to your **Profile** and the **Leaderboard**.

---

## Run Locally

### Prerequisites
- Node.js (v20 or v22 LTS)
- Git

### Setup

```bash
git clone https://github.com/shresthabibek-culer006/Banana-Quest.git
cd "Banana Quest"
npm install
npm start
```

Then open **http://localhost:3000** in your browser.

---

## Tech Stack

- **Backend:** Node.js, Express (`^5.3.0`), `express-session`
- **Database & Auth:** SQLite (`better-sqlite3`), `bcryptjs`
- **Frontend:** HTML5, CSS3, Vanilla JavaScript, local Lucide SVG icons
- **External API:** Banana API (`http://marcconrad.com/uob/banana/api.php`)

---

## Project Structure

- `client/` — HTML pages, stylesheet (`client/css/style.css`), client scripts (`client/js/`), and SVG assets
- `server/` — Express app, routes, controllers, auth middleware, and SQLite database manager
- `docs/` — [Changelog](docs/CHANGELOG.md), [Plan](docs/PLAN.md), and [References](docs/REFERENCES.md)

---

*Built for CIS046-3 Software For Enterprise (University of Bedfordshire). AI-assisted code reviewed, understood, and tested by the student.*
