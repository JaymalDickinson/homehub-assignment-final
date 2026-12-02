// Shared code used on every page.

// ---------- mobile menu (F08) ----------
const menuButton = document.querySelector(".menu-toggle");
const navList = document.querySelector("#main-nav");

if (menuButton && navList) {
  menuButton.addEventListener("click", function () {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    navList.classList.toggle("open");
  });

  // close the menu with the Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navList.classList.contains("open")) {
      navList.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.focus();
    }
  });
}

// ---------- saved projects (F16) ----------
// Stored in localStorage. This is only in this browser, not a real account.
const SAVED_KEY = "homehub-saved";

function getSaved() {
  try {
    return JSON.parse(localStorage.getItem(SAVED_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function isSaved(id) {
  return getSaved().includes(id);
}

function toggleSaved(id) {
  let saved = getSaved();
  if (saved.includes(id)) {
    saved = saved.filter(function (x) { return x !== id; });
  } else {
    saved.push(id);
  }
  try {
    localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
  } catch (e) {
    // storage can be blocked in private mode, just ignore
  }
  return saved.includes(id);
}

// ---------- helpers ----------
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function formatDate(dateText) {
  const d = new Date(dateText);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

// Builds the card used on the home, browse and saved pages
function createCard(project) {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML =
    '<img src="images/' + categorySlug(project.category) + '.svg" alt="" class="card-img">' +
    '<div class="card-body">' +
      '<p class="card-cat">' + escapeHtml(project.category) + "</p>" +
      '<h3><a href="project.html?id=' + project.id + '">' + escapeHtml(project.title) + "</a></h3>" +
      "<p>" + escapeHtml(project.summary) + "</p>" +
      '<ul class="card-meta">' +
        '<li class="badge badge-' + project.difficulty.toLowerCase() + '">' + project.difficulty + "</li>" +
        "<li>£" + project.cost + "</li>" +
        "<li>" + project.likes + " found helpful</li>" +
      "</ul>" +
      (project.needsPro ? '<p class="pro-flag">Needs a qualified professional</p>' : "") +
    "</div>";
  return card;
}
