// Generated with Antigravity (AI), reviewed and understood by me. Part of CIS046-3 Assignment 1.

/**
 * Shared Dynamic Navigation Bar
 * Handles authentication status detection, dynamic link rendering, and logout event.
 */

// EVENT: DOMContentLoaded initializes navigation state
document.addEventListener("DOMContentLoaded", async () => {
  const navContainer = document.getElementById("navbarRoot");
  if (!navContainer) return;

  const currentPath = window.location.pathname;

  try {
    // AUTH: Query server session for current Virtual Identity status
    const response = await fetch("/api/me");
    const data = await response.json();
    const isLoggedIn = data.loggedIn;
    const user = data.user;
    const initial = user && user.username ? user.username.trim().charAt(0).toUpperCase() : "P";
    const isHomeActive = currentPath === "/" || currentPath.includes("index");

    if (isLoggedIn && user && user.username) {
      document.body.dataset.currentUser = user.username;
      const profileAvatar = document.getElementById("profileAvatarInitial");
      if (profileAvatar) {
        profileAvatar.textContent = initial;
      }
    }

    navContainer.innerHTML = `
      <nav class="navbar">
        <div class="container nav-container">
          <a href="/index.html" class="brand">
            <img src="/assets/images/logo-full.svg" alt="Banana Quest" class="brand-logo-img">
          </a>

          <button type="button" id="mobileMenuBtn" class="mobile-menu-btn" aria-label="Toggle navigation menu" aria-expanded="false">
            <span class="lucide-icon icon-md" id="mobileMenuIcon" style="--icon-url: url('/assets/icons/menu.svg');"></span>
          </button>

          <ul class="nav-links" id="navLinksList">
            ${isLoggedIn ? `
              <li>
                <a href="/index.html" class="nav-link ${isHomeActive ? 'active' : ''}">Home</a>
              </li>
              <li>
                <a href="/game.html" class="nav-link ${currentPath.includes('game') ? 'active' : ''}">
                  <span class="lucide-icon icon-sm" style="--icon-url: url('/assets/icons/play.svg');"></span>
                  <span>Play</span>
                </a>
              </li>
              <li>
                <a href="/leaderboard.html" class="nav-link ${currentPath.includes('leaderboard') ? 'active' : ''}">
                  <span class="lucide-icon icon-sm" style="--icon-url: url('/assets/icons/trophy.svg');"></span>
                  <span>Leaderboard</span>
                </a>
              </li>
              <li>
                <a href="/profile.html" class="nav-link ${currentPath.includes('profile') ? 'active' : ''}">
                  <span class="lucide-icon icon-sm" style="--icon-url: url('/assets/icons/user.svg');"></span>
                  <span>Profile</span>
                </a>
              </li>
              <li>
                <span class="user-badge">
                  <span class="user-avatar-dot">${escapeHtml(initial)}</span>
                  <span>${escapeHtml(user.username)}</span>
                </span>
              </li>
              <li>
                <button type="button" id="logoutBtn" class="btn-logout">
                  <span class="lucide-icon icon-sm" style="--icon-url: url('/assets/icons/log-out.svg');"></span>
                  <span>Log out</span>
                </button>
              </li>
            ` : `
              <li>
                <a href="/index.html" class="nav-link ${isHomeActive ? 'active' : ''}">Home</a>
              </li>
              <li>
                <a href="/leaderboard.html" class="nav-link ${currentPath.includes('leaderboard') ? 'active' : ''}">
                  <span class="lucide-icon icon-sm" style="--icon-url: url('/assets/icons/trophy.svg');"></span>
                  <span>Leaderboard</span>
                </a>
              </li>
              <li>
                <a href="/login.html" class="nav-link ${currentPath.includes('login') ? 'active' : ''}">Sign in</a>
              </li>
              <li>
                <a href="/register.html" class="nav-signup-btn">Sign up</a>
              </li>
            `}
          </ul>
        </div>
      </nav>
    `;

    // Update Home hero state using the already-fetched /api/me identity
    const heroWelcome = document.getElementById("heroWelcome");
    const heroPlayLabel = document.getElementById("heroPlayLabel");
    const heroSecondaryLinks = document.getElementById("heroSecondaryLinks");
    if (isLoggedIn) {
      if (heroWelcome) {
        heroWelcome.textContent = user && user.username ? `Welcome back, ${user.username}` : "Welcome back";
        heroWelcome.style.display = "inline-flex";
      }
      if (heroPlayLabel) {
        heroPlayLabel.textContent = "Play now";
      }
      if (heroSecondaryLinks) {
        heroSecondaryLinks.style.display = "none";
      }
    }

    // EVENT: Handle user logout click
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", async (e) => {
        e.preventDefault();
        try {
          // AUTH: Post to logout endpoint to destroy server session and clear cookie
          const res = await fetch("/api/auth/logout", { method: "POST" });
          if (res.ok) {
            window.location.href = "/login.html";
          }
        } catch (err) {
          console.error("Logout error:", err);
        }
      });
    }
  } catch (error) {
    console.error("Failed to load navigation status:", error);
  }
});

// Helper: Escape HTML to prevent XSS injection
function escapeHtml(str) {
  if (!str) return "";
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
