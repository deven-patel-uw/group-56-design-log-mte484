# Capstone Project Design Log – Group 56

A static website that displays the Group 56 design log. No build step, no
server, no dependencies: four files that open directly in a browser.

## Files

| File         | Purpose                                                        |
|--------------|----------------------------------------------------------------|
| `index.html` | Page structure.                                                |
| `styles.css` | Styling (dark/light follows the OS setting).                   |
| `app.js`     | Renders the index table and entries; handles search/filter.    |
| `data.js`    | All log content. **Edit this file to add or change entries.**  |

## Viewing locally

Open `index.html` in any browser. Everything runs client-side.

## Features

- Index table with ID, date, title, category, and the UTC created-at timestamp.
- Filter by category (Milestone / Design / Software).
- Full-text search across every entry, with matches highlighted.
- Click an index row to jump to that entry; expand/collapse all.

## Adding or editing entries

Open `data.js` and add an object to the `entries` array:

```js
{
  id: 11,
  date: "2026-12-05",
  title: "Prototype Assembly",
  category: "Design",            // Milestone | Design | Software
  createdAt: "2026-12-05 18:00:00 UTC",
  sections: [
    { heading: "Progress", items: ["First wall module assembled.", "..."] },
    { heading: null, items: ["A section with no heading renders as a plain list."] }
  ]
}
```

A new category string automatically gets its own filter chip. To give it a
colored badge, add a `.cat-<name>` rule in `styles.css` (lowercase, letters
only), matching the existing `.cat-milestone` / `.cat-design` / `.cat-software`.

## Free permanent hosting

Any of these host static files for free with no expiry. GitHub Pages is the
simplest if the repo already lives on GitHub.

### GitHub Pages (recommended)
1. Put these four files at the repo root (or in a `/docs` folder).
2. Push to GitHub.
3. Repo **Settings → Pages → Build and deployment**: set **Source** to
   *Deploy from a branch*, pick your branch and the folder (root or `/docs`).
4. The site publishes at `https://<user>.github.io/<repo>/`.

### Cloudflare Pages
Connect the repo (or drag-and-drop the folder) at
<https://pages.cloudflare.com>. Leave the build command empty and set the
output directory to the folder containing `index.html`. Free tier, custom
domains allowed.

### Netlify
Drag the `design-log` folder onto <https://app.netlify.com/drop> for an instant
URL, or connect the repo for auto-deploy on push. No build command needed.

All three serve over HTTPS and stay up indefinitely on the free tier.
