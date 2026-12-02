// Project detail page (F05) with helpful votes (F12) and save button (F16)

const box = document.querySelector("#project-detail");
const id = Number(new URLSearchParams(window.location.search).get("id"));
const project = projects.find(function (p) { return p.id === id; });

const VOTES_KEY = "homehub-votes";

function getVotes() {
  try {
    return JSON.parse(localStorage.getItem(VOTES_KEY)) || [];
  } catch (e) {
    return [];
  }
}

if (!project) {
  box.innerHTML =
    "<h1>Project not found</h1>" +
    '<p>Sorry, we could not find that project. <a href="browse.html">Go back to browse</a>.</p>';
} else {
  document.title = project.title + " | HomeHub";

  // materials table rows + total
  let total = 0;
  let rows = "";
  project.materials.forEach(function (m) {
    total += m.cost;
    rows += "<tr><td>" + escapeHtml(m.item) + "</td><td>£" + m.cost + "</td></tr>";
  });

  let steps = "";
  project.steps.forEach(function (s) {
    steps += "<li>" + escapeHtml(s) + "</li>";
  });

  const proWarning = project.needsPro
    ? '<div class="warning" role="note"><strong>Safety:</strong> This job involves gas, electrical or structural work. ' +
      "It must be done by a qualified professional (for example a Gas Safe engineer or registered electrician). " +
      "The steps below are for planning only.</div>"
    : "";

  box.innerHTML =
    '<p class="card-cat">' + escapeHtml(project.category) + "</p>" +
    "<h1>" + escapeHtml(project.title) + "</h1>" +
    '<p class="byline">Posted by ' + escapeHtml(project.author) + " on " + formatDate(project.date) + "</p>" +
    proWarning +
    '<img class="detail-img" src="images/' + categorySlug(project.category) + '.svg" alt="Placeholder picture for the ' + project.category + ' category">' +
    '<p class="lead">' + escapeHtml(project.summary) + "</p>" +
    '<dl class="facts">' +
      "<dt>Difficulty</dt><dd>" + project.difficulty + "</dd>" +
      "<dt>Time</dt><dd>" + escapeHtml(project.time) + "</dd>" +
      "<dt>Rough cost</dt><dd>£" + project.cost + "</dd>" +
      "<dt>Tags</dt><dd>" + project.tags.map(escapeHtml).join(", ") + "</dd>" +
    "</dl>" +
    '<div class="actions">' +
      '<button type="button" id="vote-btn" class="btn"></button>' +
      '<button type="button" id="save-btn" class="btn btn-outline"></button>' +
      '<p id="action-msg" class="action-msg" aria-live="polite"></p>' +
    "</div>" +
    "<h2>Materials</h2>" +
    '<table class="materials"><thead><tr><th scope="col">Item</th><th scope="col">Cost</th></tr></thead>' +
    "<tbody>" + rows + "</tbody>" +
    '<tfoot><tr><th scope="row">Total</th><td>£' + total + "</td></tr></tfoot></table>" +
    "<h2>Steps</h2><ol class=\"steps\">" + steps + "</ol>";

  // ----- helpful vote -----
  const voteBtn = document.querySelector("#vote-btn");
  const msg = document.querySelector("#action-msg");

  function drawVote() {
    const voted = getVotes().includes(project.id);
    const count = project.likes + (voted ? 1 : 0);
    voteBtn.textContent = (voted ? "✓ Helpful" : "Mark as helpful") + " (" + count + ")";
    voteBtn.setAttribute("aria-pressed", String(voted));
  }

  voteBtn.addEventListener("click", function () {
    let votes = getVotes();
    if (votes.includes(project.id)) {
      votes = votes.filter(function (x) { return x !== project.id; });
      msg.textContent = "Vote removed.";
    } else {
      votes.push(project.id);
      msg.textContent = "Thanks for voting! (demo only, saved in this browser)";
    }
    try { localStorage.setItem(VOTES_KEY, JSON.stringify(votes)); } catch (e) {}
    drawVote();
  });

  // ----- save / bookmark -----
  const saveBtn = document.querySelector("#save-btn");

  function drawSave() {
    const saved = isSaved(project.id);
    saveBtn.textContent = saved ? "Remove from saved" : "Save project";
    saveBtn.setAttribute("aria-pressed", String(saved));
  }

  saveBtn.addEventListener("click", function () {
    const nowSaved = toggleSaved(project.id);
    msg.textContent = nowSaved ? "Project saved. See it on the Saved page." : "Project removed from saved.";
    drawSave();
  });

  drawVote();
  drawSave();
}
