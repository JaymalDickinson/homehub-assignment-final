// Saved projects page (F16)

const savedBox = document.querySelector("#saved-list");
const savedMsg = document.querySelector("#saved-msg");

function showSaved() {
  const ids = getSaved();
  const list = projects.filter(function (p) { return ids.includes(p.id); });

  savedBox.innerHTML = "";
  if (list.length === 0) {
    savedBox.innerHTML = '<p class="empty">You have not saved any projects yet. <a href="browse.html">Browse projects</a> and press "Save project".</p>';
    return;
  }

  list.forEach(function (p) {
    const card = createCard(p);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-outline btn-small";
    btn.textContent = "Remove";
    btn.setAttribute("aria-label", "Remove " + p.title + " from saved");
    btn.addEventListener("click", function () {
      toggleSaved(p.id);
      savedMsg.textContent = '"' + p.title + '" removed.';
      showSaved();
    });
    card.querySelector(".card-body").appendChild(btn);
    savedBox.appendChild(card);
  });
}

showSaved();
