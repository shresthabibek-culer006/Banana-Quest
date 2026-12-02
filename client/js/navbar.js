// Generated with Antigravity (AI), reviewed and understood by me. Part of CIS046-3 Assignment 1.

/**
 * UI-Only Navbar Mobile Menu & Password Visibility Toggle
 */

// EVENT: Delegated click listener for mobile menu toggle and password visibility eyes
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
