// Submit a tip form (F06) - checks the inputs and shows a preview.
// Nothing is sent to a server. The tip is lost when the page is refreshed.

const form = document.querySelector("#tip-form");
const preview = document.querySelector("#preview");
const summaryBox = document.querySelector("#form-errors");

// fill category options
const catSelect = document.querySelector("#tip-category");
categories.forEach(function (cat) {
  const option = document.createElement("option");
  option.value = cat;
  option.textContent = cat;
  catSelect.appendChild(option);
});

function showError(field, message) {
  const errorEl = document.querySelector("#" + field.id + "-error");
  errorEl.textContent = message;
  if (message) {
    field.setAttribute("aria-invalid", "true");
  } else {
    field.removeAttribute("aria-invalid");
  }
}

function checkForm() {
  const errors = [];
  const title = form.elements["title"];
  const category = form.elements["category"];
  const difficulty = form.elements["difficulty"];
  const cost = form.elements["cost"];
  const summary = form.elements["summary"];
  const agree = form.elements["agree"];

  // title: 5 to 80 characters
  const t = title.value.trim();
  if (t.length < 5 || t.length > 80) {
    showError(title, "Title must be between 5 and 80 characters.");
    errors.push(title);
  } else {
    showError(title, "");
  }

  if (category.value === "") {
    showError(category, "Please choose a category.");
    errors.push(category);
  } else {
    showError(category, "");
  }

  if (difficulty.value === "") {
    showError(difficulty, "Please choose a difficulty.");
    errors.push(difficulty);
  } else {
    showError(difficulty, "");
  }

  // cost: whole number from 0 to 10000
  const c = cost.value.trim();
  if (c === "" || isNaN(c) || Number(c) < 0 || Number(c) > 10000 || !Number.isInteger(Number(c))) {
    showError(cost, "Enter a whole number between 0 and 10000.");
    errors.push(cost);
  } else {
    showError(cost, "");
  }

  const s = summary.value.trim();
  if (s.length < 20 || s.length > 300) {
    showError(summary, "Description must be between 20 and 300 characters (you have " + s.length + ").");
    errors.push(summary);
  } else {
    showError(summary, "");
  }

  if (!agree.checked) {
    showError(agree, "Please confirm the tip is your own and contains no personal details.");
    errors.push(agree);
  } else {
    showError(agree, "");
  }

  return errors;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const errors = checkForm();

  if (errors.length > 0) {
    summaryBox.textContent = "There " + (errors.length === 1 ? "is 1 problem" : "are " + errors.length + " problems") + " with the form. Please fix the fields marked in red.";
    summaryBox.hidden = false;
    preview.hidden = true;
    errors[0].focus(); // move to the first wrong field
    return;
  }

  summaryBox.hidden = true;

  // build a pretend project from the form and show it as a card
  const newTip = {
    id: 0,
    title: form.elements["title"].value.trim(),
    category: form.elements["category"].value,
    difficulty: form.elements["difficulty"].value,
    cost: Number(form.elements["cost"].value),
    summary: form.elements["summary"].value.trim(),
    likes: 0,
    needsPro: form.elements["needs-pro"].checked
  };

  const holder = document.querySelector("#preview-card");
  holder.innerHTML = "";
  const card = createCard(newTip);
  // the preview is not a real page so remove the link
  const link = card.querySelector("h3 a");
  link.replaceWith(document.createTextNode(newTip.title));
  holder.appendChild(card);

  preview.hidden = false;
  preview.focus();
  form.reset();
});

// clear the error on a field once the user changes it
form.addEventListener("input", function (e) {
  if (e.target.getAttribute("aria-invalid") === "true") {
    showError(e.target, "");
  }
});
