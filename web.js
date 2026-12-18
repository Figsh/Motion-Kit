
"use strict";

// ==========================================
// 1. NAVIGATION DRAWER
// ==========================================

const menuButton = document.querySelector(".menu-toggle");
const drawer = document.querySelector(".navigation-drawer");
const closeButton = document.querySelector(".close-menu");

function openDrawer() {
  if (!menuButton || !drawer) return;

  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");

  menuButton.setAttribute("aria-expanded", "true");
  menuButton.setAttribute("aria-label", "Close navigation");
}

function closeDrawer() {
  if (!menuButton || !drawer) return;

  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");

  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
}

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";

  isOpen ? closeDrawer() : openDrawer();
});

closeButton?.addEventListener("click", closeDrawer);


// Close drawer when a navigation link is clicked
drawer?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeDrawer);
});


// Close drawer when clicking outside it
document.addEventListener("click", (event) => {
  if (
    drawer &&
    menuButton &&
    !drawer.contains(event.target) &&
    !menuButton.contains(event.target)
  ) {
    closeDrawer();
  }
});


// Close drawer with Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeDrawer();
  }
});


// ==========================================
// 2. ACTIVE NAVIGATION LINK
// ==========================================

const currentPage =
  window.location.pathname.split("/").pop() || "motion.html";

document.querySelectorAll(".site-navigation a").forEach((link) => {
  const linkPage = new URL(link.href).pathname.split("/").pop();

  if (linkPage === currentPage) {
    link.classList.add("active");
    link.setAttribute("aria-current", "page");
  }
});


// ==========================================
// 3. COPY CODE BUTTONS
// ==========================================

document.querySelectorAll(".copy-code").forEach((button) => {
  button.addEventListener("click", async () => {
    const code = button
      .closest(".code-block")
      ?.querySelector("pre code");

    if (!code) return;

    const originalText = button.textContent;

    try {
      await navigator.clipboard.writeText(code.innerText);

      button.textContent = "Copied!";
      button.classList.add("copy-success");
    } catch {
      button.textContent = "Copy failed";
      button.classList.add("copy-error");
    }

    setTimeout(() => {
      button.textContent = originalText;
      button.classList.remove("copy-success", "copy-error");
    }, 1800);
  });
});


// ==========================================
// 4. BACK TO TOP BUTTON
// ==========================================

const topButton = document.createElement("button");

topButton.type = "button";
topButton.className = "back-to-top";
topButton.textContent = "↑";
topButton.setAttribute("aria-label", "Back to top");

document.body.appendChild(topButton);

function updateTopButton() {
  topButton.hidden = window.scrollY <= 300;
}

window.addEventListener("scroll", updateTopButton, {
  passive: true
});

topButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

updateTopButton();


// ==========================================
// 5. SAME-PAGE SECTION NAVIGATION
// ==========================================

document.querySelectorAll('a[href*="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const url = new URL(link.href);

    if (
      url.pathname !== window.location.pathname ||
      !url.hash
    ) {
      return;
    }

    const target = document.getElementById(
      decodeURIComponent(url.hash.slice(1))
    );

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches ? "auto" : "smooth",
      block: "start"
    });

    history.pushState(null, "", url.hash);
    closeDrawer();
  });
});
