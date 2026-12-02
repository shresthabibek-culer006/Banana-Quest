// Generated with Antigravity (AI), reviewed and understood by me. Part of CIS046-3 Assignment 1.

/**
 * UI-Only Navbar Mobile Menu, Password Eye Toggle, and Accessible Difficulty Card Keyboard Support
 */

// EVENT: Delegated click listener for mobile menu toggle, password eyes, and radio aria-checked sync
document.addEventListener("click", (e) => {
  const menuBtn = e.target.closest("#mobileMenuBtn");
  if (menuBtn) {
    const navList = document.getElementById("navLinksList");
    const menuIcon = document.getElementById("mobileMenuIcon");
    if (!navList) return;

    const isOpen = navList.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    if (menuIcon) {
      menuIcon.style.setProperty(
        "--icon-url",
        isOpen ? "url('/assets/icons/x.svg')" : "url('/assets/icons/menu.svg')"
      );
    }
    return;
  }

  // Close mobile menu when clicking a navigation link on small viewports
  const clickedNavLink = e.target.closest("#navLinksList a");
  if (clickedNavLink) {
    const navList = document.getElementById("navLinksList");
    const btn = document.getElementById("mobileMenuBtn");
    const menuIcon = document.getElementById("mobileMenuIcon");
    if (navList && navList.classList.contains("open")) {
      navList.classList.remove("open");
      if (btn) btn.setAttribute("aria-expanded", "false");
      if (menuIcon) menuIcon.style.setProperty("--icon-url", "url('/assets/icons/menu.svg')");
    }
  }

  // Sync aria-checked for role="radio" difficulty cards when clicked
  const clickedDiffCard = e.target.closest(".diff-card");
  if (clickedDiffCard) {
    document.querySelectorAll(".diff-card").forEach((card) => {
      card.setAttribute("aria-checked", String(card === clickedDiffCard));
    });
  }

  // UI-only password show/hide eye toggle on auth forms
  const eyeBtn = e.target.closest("[data-toggle-password]");
  if (eyeBtn) {
    const targetId = eyeBtn.getAttribute("data-toggle-password");
    const input = document.getElementById(targetId);
    const eyeIcon = eyeBtn.querySelector(".lucide-icon");
    if (!input) return;

    const showing = input.type === "text";
    input.type = showing ? "password" : "text";
    eyeBtn.setAttribute("aria-label", showing ? "Show password" : "Hide password");
    if (eyeIcon) {
      eyeIcon.style.setProperty(
        "--icon-url",
        showing ? "url('/assets/icons/eye.svg')" : "url('/assets/icons/eye-off.svg')"
      );
    }
  }
});

// EVENT: Keyboard accessibility (Enter / Space) for difficulty tier radio cards
document.addEventListener("keydown", (e) => {
  const diffCard = e.target.closest(".diff-card");
  if (diffCard && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    diffCard.click();
  }
});

// UI-only: Highlight current logged-in player's row on leaderboard table in mint
document.addEventListener("DOMContentLoaded", () => {
  const tbody = document.getElementById("leaderboardBody");
  if (!tbody) return;

  function markCurrentUserRow() {
    const current = document.body.dataset.currentUser;
    if (!current) return;
    tbody.querySelectorAll("tr").forEach((row) => {
      const playerCell = row.children[1];
      if (playerCell && playerCell.textContent.trim() === current) {
        row.classList.add("current-user-row");
      }
    });
  }

  const observer = new MutationObserver(markCurrentUserRow);
  observer.observe(tbody, { childList: true });
  markCurrentUserRow();
});
