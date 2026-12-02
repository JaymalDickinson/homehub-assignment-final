// Browse page - category (F02), keyword search (F03), filter and sort (F04)

const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const difficultySelect = document.querySelector("#difficulty");
const sortSelect = document.querySelector("#sort");
const resultsBox = document.querySelector("#results");
const resultCount = document.querySelector("#result-count");
const resetButton = document.querySelector("#reset");

// fill the category dropdown from the data
categories.forEach(function (cat) {
  const option = document.createElement("option");
  option.value = cat;
  option.textContent = cat;
  categorySelect.appendChild(option);
});

// if we came from the home page, use the values in the URL
const params = new URLSearchParams(window.location.search);
if (params.get("q")) searchInput.value = params.get("q");
if (params.get("category") && categories.includes(params.get("category"))) {
  categorySelect.value = params.get("category");
}

// checks if the keyword is in the title, summary or tags
function matchesKeyword(project, keyword) {
  if (keyword === "") return true;
  const text = (project.title + " " + project.summary + " " + project.tags.join(" ")).toLowerCase();
  // every word typed must be found somewhere
  return keyword.split(/\s+/).every(function (word) {
    return text.includes(word);
  });
}

function showResults() {
  const keyword = searchInput.value.trim().toLowerCase();
  const cat = categorySelect.value;
  const diff = difficultySelect.value;

  let list = projects.filter(function (p) {
    return matchesKeyword(p, keyword) &&
      (cat === "all" || p.category === cat) &&
      (diff === "all" || p.difficulty === diff);
  });

  // sorting
  const sort = sortSelect.value;
  if (sort === "newest") list.sort(function (a, b) { return b.date.localeCompare(a.date); });
  if (sort === "helpful") list.sort(function (a, b) { return b.likes - a.likes; });
  if (sort === "cost-low") list.sort(function (a, b) { return a.cost - b.cost; });
  if (sort === "cost-high") list.sort(function (a, b) { return b.cost - a.cost; });

  resultsBox.innerHTML = "";
  if (list.length === 0) {
    resultsBox.innerHTML = '<p class="empty">No projects match your search. Try a different word or reset the filters.</p>';
  } else {
    list.forEach(function (p) { resultsBox.appendChild(createCard(p)); });
  }
  resultCount.textContent = list.length + (list.length === 1 ? " project found" : " projects found");
}

// update results as the user types or changes a dropdown
searchInput.addEventListener("input", showResults);
categorySelect.addEventListener("change", showResults);
difficultySelect.addEventListener("change", showResults);
sortSelect.addEventListener("change", showResults);

// stop the form reloading the page when Enter is pressed
document.querySelector("#browse-form").addEventListener("submit", function (e) {
  e.preventDefault();
  showResults();
});

resetButton.addEventListener("click", function () {
  searchInput.value = "";
  categorySelect.value = "all";
  difficultySelect.value = "all";
  sortSelect.value = "newest";
  showResults();
});

showResults();
