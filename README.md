# HomeHub - Front-end Prototype (Assessment 1)

**Student:** Jaymal Dickinson /  2012017

**Repository link:** https://github.com/JaymalDickinson/homehub-assignment-final

---

## Project overview

HomeHub is a community website where homeowners share DIY tips, home projects and quick fixes.

**front-end prototype**:

- Built with HTML, CSS and plain JavaScript
- Uses **mock data** (made-up posts in `js/data.js`)
- No server, no database and no real accounts
- Votes and saved projects are kept in the browser (localStorage) only, so they are **not real or permanent**

The main user journey is:ls -la

1. Land on the home page and see the most helpful projects
2. Pick a room (category) or search for a keyword
3. Filter or sort the results
4. Open a project to see costs, materials and steps
5. Vote it as helpful and save it for later
6. Share your own tip using the form

---

##  Selected MVP features

I picked **9 features** from the PRD. 

|  | Feature | Where | 
|----|---------|-------|--------|
|  | Homepage with featured tips and projects | `index.html` |  |
|  | Category-based browsing (5 categories) | `index.html`, `browse.html` |  |
|  | Keyword search | `browse.html`, home search box |  |
|  | Filtering and sorting | `browse.html` |  |
| | Detailed project page | `project.html` |  |
| | Submit a tip (validated form + preview) | `submit.html` |  |
| | Responsive desktop/mobile navigation | All pages |  |
|  | "Helpful" votes | `project.html` |  |
| | Save / bookmark a project | `project.html`, `saved.html` | |

### Why I picked these features

- **They make one joined-up journey**: find a project, read it, vote on it, save it, then share your own. The PRD says the goal is a coherent experience, not separate pages.
- **F01 to F05 are the core** of any tips website. Without search, categories and a detail page, users cannot find anything.
- **F06** lets users add content, which is the main idea of a community site.
- **F08** is needed because most people browse DIY tips on their phone.
- **F12** helps good tips rise to the top. The home page uses the votes to pick "Most helpful projects".
- **F16** is useful because people often plan projects and come back later.
- **F05 also covers safety**: projects that involve gas, electrical or structural work show a warning telling the user to hire a qualified professional (PRD section 6).

### Substitutions

- **Planned:** F09 Registration and login pages.
- **Replaced with:** F16 Save a project.
- **Reason:** A fake login does not really do anything without a back end and could make users think their data is secure when it is not (the PRD warns about this). Saving projects gives the user something useful straight away and is easy to test.

##

- 

---

##  Feature checklist and testing

All tests were run in Google Chrome (desktop at 1280px and mobile at 375px width).
Screenshots are in `docs/screenshots/`.

### Screenshot Checklist

| Screenshot filename | What it demonstrates |
|---|---|
| `browse-page.png` | Browse page displaying available DIY projects. |
| `category-kitchen.png` | Filtering projects by the Kitchen category. |
| `cost-high-to-low.png` | Sorting projects by cost from highest to lowest. |
| `cost-low-to-high.png` | Sorting projects by cost from lowest to highest. |
| `difficulty-filter.png` | Filtering projects by difficulty level. |
| `form-validation.png` | Form validation messages for missing or incorrect fields. |
| `keyword-search.png` | Searching for projects using keywords. |
| `materials cost breakdown.png` | Individual material costs and total project cost. |
| `mobile-layout.png` | Responsive layout on a mobile screen. |
| `mobile-navigation.png` | Mobile navigation menu. |
| `project-details.png` | Project description, difficulty, time and instructions. |
| `saved-project.png` | Saving a project using the save button. |
| `saved-projects-page.png` | Saved page displaying bookmarked projects. |
| `tip-preview.png` | Preview of a submitted DIY tip. |
| `tip-preview2.png` | Additional tip preview evidence. |
| `vote increase.png` | Helpful vote count increasing. |
| `vote increase 2.png` | Additional helpful voting evidence. |

### Test table

|  | Feature | What I did | Expected |  
|------|---------|-----------|----------|--------|
| | Open home page | 3 featured cards 
|  | Open home page | 5 category tiles 
|  | Click "Garden" tile | Browse shows 2 garden projects, dropdown says Garden 
|  | Open Browse with no search | All 12 projects 
| | Search "dripping" | 1 result 
| | Search "DRIPPING" | Same 1 result (not case sensitive) 
|  | Search "zzzz" | "No projects match" message 
| | Difficulty = Hard | 3 results 
| | Sort cost low to high | Prices in order 
|  | Search "paint" from home page | Browse opens with "paint" filled in 
| | Open `project.html?id=5` | Tap project shown
| | Check materials table | Total is £8 
|  | Click "Mark as helpful" | Count goes 63 to 64 
| | Refresh page | Still 64 
|  | Click again | Back to 63 
|  | Click "Save project" | Button changes to "Remove from saved" 
|  | Open boiler project (id 12) | Safety warning shown
| | Open `project.html?id=999` | "Project not found" message 
| | Open Saved page | Saved project listed 
|  | Click Remove | Empty message shown 
| | Submit empty form | Error box + 6 fields marked red 
|  | Title "Fix", cost -5 | Both rejected 
| | Fill form correctly | Preview card shown 
| | Type `<b>bad</b>` in title | Shown as text, not run as HTML 
| | Mobile width 375px | Menu hidden 
| | Tap Menu button | Menu opens, `aria-expanded="true"` 
| | Press Escape | Menu closes 
| | Desktop width | Menu links visible, no button 
|  | All | Check browser console | No JavaScript errors 

### 

### Accessibility checks

- Every form field has a `<label>`
- Errors are linked to fields with `aria-describedby` and marked with `aria-invalid`
- "Skip to main content" link at the top of each page
- All buttons work with the keyboard (Tab, Enter, Space)
- Menu button uses `aria-expanded`
- Visible yellow focus outline
- Messages like "Project saved" use `aria-live` so screen readers read them out

---

## 

### Folder structure

```
homehub/
  index.html        home page 
  browse.html       search, filter and sort
  project.html      project details 
  submit.html       share a tip form 
  saved.html        saved projects 
  css/style.css     all styles (mobile first)
  js/data.js        mock data
  js/main.js        shared code: menu (F08), saving, cards
  js/home.js, browse.js, project.js, submit.js, saved.js   one file per page
  images/           placeholder images (own work)
  
```

### Naming conventions

- File names: lower case with hyphens (`living-room.svg`)
- JavaScript: camelCase (`showResults`, `toggleSaved`)
- CSS classes: lower case with hyphens (`.card-body`, `.menu-toggle`)



### Front end

| Choice | Why |
|-------|-----|
| **Semantic HTML5** | Tags like `<header>`, `<nav>`, `<main>`, `<article>` help screen readers and search engines |
| **Plain CSS (no Bootstrap)** | The site is small, so I did not need a framework. Writing my own CSS kept the file size small and let me control the design. CSS Grid and Flexbox handle the layout |
| **Mobile first CSS** | Base styles are for phones, then media queries at 600px and 900px add the tablet and desktop layout |
| **Plain JavaScript** | Search, filter, votes and the form only need simple code. A framework like React would add a build step that is not needed yet |
| **localStorage** | Lets votes and saves stay after a refresh without a server (MDN, no date) |



**Limitations of my front end:**

- Data is fixed in `data.js`, so new tips are not really saved
- localStorage only works on one browser and can be cleared by the user
- Images are placeholders, not real photos

### 
---

## Legal, ethical and safety points

- **Mock data only:** All names and posts are made up. No real personal data is used.
- **UK GDPR:** When real accounts are added, HomeHub will only collect the data it needs (username, email), explain why in a privacy notice, and let users delete their account (ICO, no date).
- **Accessibility:** The site follows parts of WCAG 2.2, such as labels, keyboard use and colour contrast (W3C, 2023). This also matters under the Equality Act 2010.
- **Safety:** Projects with gas, electrical or structural work are flagged and tell users to use a qualified professional.
- **Honest prototype:** The footer and pages say that votes, saves and submitted tips are not real or permanent.
- **Images:** All images are simple placeholder graphics I made, so there are no copyright problems.
- **User content:** The form asks users to confirm the tip is their own and has no personal details. Text typed into the form is shown as plain text, not HTML, to stop script injection.

---

References

Autodesk (no date) *Instructables*. Available at: https://www.instructables.com/ (Accessed: 1 December 2026).

Bootstrap (no date) *Bootstrap documentation*. Available at: https://getbootstrap.com/docs/ (Accessed: 1 December 2026).

Django Software Foundation (no date) *Django documentation*. Available at: https://docs.djangoproject.com/ (Accessed: 1 December 2026).

Express (no date) *Express: fast, unopinionated, minimalist web framework for Node.js*. Available at: https://expressjs.com/ (Accessed: 1 December 2026).

Gas Safe Register (no date) *Gas Safe Register*. Available at: https://www.gassaferegister.co.uk/ (Accessed: 1 December 2026).

Houzz (no date) *Houzz UK*. Available at: https://www.houzz.co.uk/ (Accessed: 1 December 2026).

ICO (no date) *UK GDPR guidance and resources*. Information Commissioner's Office. Available at: https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/ (Accessed: 1 December 2026).

MDN (no date) *Window: localStorage property*. Mozilla Developer Network. Available at: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage (Accessed: 1 December 2026).

PostgreSQL Global Development Group (no date) *PostgreSQL documentation*. Available at: https://www.postgresql.org/docs/ (Accessed: 1 December 2026).

Reddit (no date) *r/DIYUK*. Available at: https://www.reddit.com/r/DIYUK/ (Accessed: 1 December 2026).

W3C (2023) *Web Content Accessibility Guidelines (WCAG) 2.2*. Available at: https://www.w3.org/TR/WCAG22/ (Accessed: 1 December 2026).
