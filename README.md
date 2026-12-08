# Memorable Places

A small travel-log website for **SI 539 (Final Project – Coding Project)**.
It turns my Figma design *"추천 여행지 – Travel Guide"* into a working site with
plain **HTML, CSS and JavaScript** (no frameworks, no build tools).

- Live site: https://chloejung68-ops.github.io/memorable-places/
- Code: https://github.com/chloejung68-ops/memorable-places

---

## Pages

| Page | What it shows |
|------|---------------|
| `index.html` | Hero and a dotted map of Europe & Asia with a pin for every trip |
| `tokyo.html` | Tokyo trip: gallery, places, food, and **my own photos from Japan** |
| `seoul.html`, `beijing.html`, `switzerland.html` | Same layout with **my own photos from Korea, China and Switzerland** |
| `sicily.html` | Same layout (camera roll left empty, like the design) |

## Features (what the JavaScript does)

1. **City search** in the top bar: type a city or country ("Japan", "Swiss"…) and press Enter to open that trip.
2. **Travel map**: hover or Tab to a pin to see a preview card, filter pins by region (All / Asia / Europe), zoom in and out.
3. **Photo gallery**: thumbnails, previous/next buttons, and left/right arrow keys.
4. **Add your photo**: pick an image from your computer and it is added to the gallery (stays until the page is reloaded).
5. **Filter tabs**: show only Places, Food, or Photos.
6. **Like buttons** that are **remembered with `localStorage`**, so hearts stay red after a reload.
7. **Share button**: copies the page link to the clipboard.
8. **"View all photos"** shows the extra photos from each trip, and any photo opens in a **big photo viewer (lightbox)** that closes with ×, a click outside, or Esc.

## What goes beyond what we did in class

<!-- Edit this list so it matches what was actually new for you. -->
- Building a multi-page site from my own Figma file (exporting assets, matching spacing, colors and fonts).
- Positioning map pins with `position: absolute` on top of an image, and placing the preview card with `offsetLeft` / `offsetTop`.
- `localStorage` to remember likes between visits.
- `URL.createObjectURL()` to show a photo the visitor picks with `<input type="file">`.
- `navigator.clipboard.writeText()` for the share button.
- A lightbox that is keyboard-friendly (focus moves to the close button, Esc closes, focus returns afterwards).
- Accessibility: skip link, visible focus outlines, `aria-pressed` on toggle buttons, `aria-current` on the menu, alt text on every photo.

## Problems I ran into and how I fixed them

<!-- Rubric: "explained three or more attempts to fix things that did not work".
     These are real problems from building this site — add your own notes too. -->
1. **Images didn't show up from Korean file names.** macOS stores some Korean names in a different Unicode form (NFD), so the browser couldn't find them. Fix: renamed every photo to simple names like `japan-01.jpg`.
2. **Icons inside cards were stretched.** A rule like `.spot-photo img { width: 100%; }` also hit the small heart icon inside the button. Fix: use the child selector `.spot-photo > img` so only the main photo is affected.
3. **The page scrolled sideways on phones.** The 4 gallery thumbnails and the tab bar were wider than the screen. Fix: a media query that lets those rows scroll (`overflow-x: auto`) and stacks the cards into one column.
4. **HTML didn't validate.** In the empty photo slots, `<figcaption>` was in the middle of the `<figure>`, but it must be the first or last child. Fix: made the caption pill the `<figcaption>` and put it last.
5. **CSS order/specificity for hiding things.** `.lightbox { display: flex; }` comes later in the file than `.hidden { display: none; }`, so it would win and the viewer would never hide. Fix: a more specific `.lightbox.hidden` rule.
6. **Photos were too heavy** (3–4 MB each straight from the phone). Fix: resized them to 1600 px wide JPGs (about 0.5 MB).

## Validation

- HTML: [W3C Nu HTML Checker](https://validator.w3.org/nu/) — all 6 pages, no errors.
- CSS: [W3C CSS Validator](https://jigsaw.w3.org/css-validator/) — no errors (only the usual "CSS variables are not checked" warnings).

## Hours log

<!-- Rubric asks for documented hours (18–25 h). Fill in your real hours. -->

| Date | Hours | What I worked on |
|------|-------|------------------|
|      |       | Figma design: layout, colors, components |
|      |       | HTML structure for home and city pages |
|      |       | CSS styling to match the design |
|      |       | JavaScript interactions |
|      |       | Testing, validation, accessibility fixes |
|      |       | Deploying to GitHub Pages |
|      |       | Presentation |
| **Total** |  |  |

## Credits

- Design, trip notes, and Japan, Korea, China & Switzerland photos: my own.
- Place and food images: from my Figma design file.
- Font: [Inter](https://fonts.google.com/specimen/Inter) from Google Fonts.
- Tools: Figma, VS Code, Chrome DevTools, W3C validators, GitHub Pages.
<!-- If your course asks you to disclose AI help, add it here (e.g. "Built with help from Claude Code"). -->

## Folder structure

```
memorable-places/
├── index.html
├── tokyo.html, seoul.html, beijing.html, sicily.html, switzerland.html
├── css/style.css
├── js/script.js
└── img/ (icons, flags, food, places, japan, korea, china, swiss, dot-map.png)
```
