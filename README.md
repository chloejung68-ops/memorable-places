# Memorable Places

My final project for SI 539. It's a travel journal site for 5 trips I've taken,
based on a design I made in Figma ("추천 여행지 - Travel Guide").
Plain HTML, CSS and JavaScript, no frameworks.
The look is inspired by old pastel Blogger blogs: a cartoon sky background, baby blue posts and sidebars.

Live site: https://chloejung68-ops.github.io/memorable-places/

## Pages

- `index.html` - home page with a blog post for each trip, plus two sidebars
- `tokyo.html`, `seoul.html`, `beijing.html`, `sicily.html`, `switzerland.html` - one page per trip.
  They all use the same layout: photo gallery, places, food, and my camera roll.

## What the JavaScript does

1. Search box in the nav. Type a city or country (like "Japan" or "swiss") and press Enter to go to that trip.
2. Home page posts can be filtered by region (All / Asia / Europe). It also shows how many trips are showing, and there's a button to sort newest or oldest first.
3. Photo gallery with thumbnails, prev/next buttons, and the left/right arrow keys.
4. "Add your photo" lets you pick an image from your computer and adds it to the gallery (it goes away when you reload).
5. Tabs to show only Places, Food or Photos.
6. Heart buttons. They're saved in localStorage so they stay red after you reload.
7. Share button copies the page link.
8. Clicking any photo opens it bigger (lightbox). Close it with the x, by clicking outside, or with Esc.

## Stuff that goes beyond what we did in class

<!-- Edit this list so it matches what was actually new for you. -->
- Turning my own Figma file into a multi-page site and matching the spacing, colors and fonts
- Sorting elements with `Array.from()`, `sort()` and `localeCompare()`, then moving them with `appendChild()`
- `localStorage` for the likes
- `URL.createObjectURL()` to show a photo picked with `<input type="file">`
- `navigator.clipboard.writeText()` for the share button
- Making the lightbox work with the keyboard (focus goes to the close button, Esc closes it)
- Accessibility: skip link, focus outlines, `aria-pressed` on toggle buttons, `aria-current` in the nav, alt text on photos

## Problems I ran into

<!-- Rubric: "explained three or more attempts to fix things that did not work".
     Add your own notes too. -->
1. Photos with Korean file names didn't load. Mac saves some Korean names in a different Unicode form (NFD) so the browser couldn't find the files. I renamed all the photos to things like `japan-01.jpg`.
2. The heart icons inside the cards got stretched because `.spot-photo img { width: 100%; }` was hitting them too. Changed it to `.spot-photo > img` so it only hits the main photo.
3. On phones the page scrolled sideways because the thumbnails and tabs were too wide. Fixed with a media query (`overflow-x: auto` on those rows, and 1 column for the cards).
4. The HTML validator complained that `<figcaption>` was in the middle of a `<figure>`. It has to be the first or last child, so I moved it to the end.
5. The lightbox wouldn't hide. `.lightbox { display: flex; }` comes after `.hidden { display: none; }` in the CSS so it was winning. Added a `.lightbox.hidden` rule.
6. Photos straight from my phone were 3-4 MB each. Resized them to 1600px wide (about 0.5 MB).
7. My first home page had a dotted world map with pins. It was annoying to use: on smaller screens you had to scroll it sideways and the pins were tiny. I replaced it with trip cards that go from 3 columns to 2 to 1, and moved the region filter over to the cards.

## Validation

- HTML: W3C Nu HTML Checker, all 6 pages, 0 errors
- CSS: W3C CSS Validator, 0 errors

## Hours log

<!-- Rubric asks for documented hours (18-25 h). Fill in your real hours. -->

| Date | Hours | What I worked on |
|------|-------|------------------|
|      |       | Figma design |
|      |       | HTML for home and city pages |
|      |       | CSS |
|      |       | JavaScript |
|      |       | Testing, validation, accessibility |
|      |       | Putting it on GitHub Pages |
|      |       | Presentation |
| Total |  |  |

## Credits

- Figma design and all photos are mine
- Fonts: Pacifico, Patrick Hand and Lora (Google Fonts)
- Sky background (`img/sky.jpg`): a frame from an ABC (Australia) TV show, not my own image
- Tools: Figma, VS Code, Chrome DevTools, W3C validators, GitHub Pages
<!-- If your course asks you to disclose AI help, add it here (e.g. "Built with help from Claude Code"). -->

## Folders

```
memorable-places/
├── index.html
├── tokyo.html, seoul.html, beijing.html, sicily.html, switzerland.html
├── css/style.css
├── js/script.js
└── img/ (icons, flags, japan, korea, china, sicily, swiss)
```
