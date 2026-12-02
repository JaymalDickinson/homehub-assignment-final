// Home page (F01) - featured tips, category links and latest posts

// Featured = the 3 posts with the most "helpful" votes
const featured = projects.slice().sort(function (a, b) { return b.likes - a.likes; }).slice(0, 3);
const featuredBox = document.querySelector("#featured-list");
featured.forEach(function (p) {
  featuredBox.appendChild(createCard(p));
});

// Category tiles link to the browse page with the category already picked (F02)
const catBox = document.querySelector("#category-list");
categories.forEach(function (cat) {
  const count = projects.filter(function (p) { return p.category === cat; }).length;
  const li = document.createElement("li");
  li.innerHTML =
    '<a class="cat-tile" href="browse.html?category=' + encodeURIComponent(cat) + '">' +
    '<img src="images/' + categorySlug(cat) + '.svg" alt="">' +
    "<span>" + cat + " (" + count + ")</span></a>";
  catBox.appendChild(li);
});

// Latest 3 posts by date
const latest = projects.slice().sort(function (a, b) { return b.date.localeCompare(a.date); }).slice(0, 3);
const latestBox = document.querySelector("#latest-list");
latest.forEach(function (p) {
  latestBox.appendChild(createCard(p));
});
