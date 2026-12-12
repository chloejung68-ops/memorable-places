# Memorable Places

My final project for SI 539. It's a travel journal for 5 trips I've taken
(Seoul, Switzerland, Tokyo, Sicily, Beijing), made to look like an old pastel Blogger blog.
Plain HTML, CSS and JavaScript, no frameworks.

Live site: https://chloejung68-ops.github.io/memorable-places/


## The idea

I wanted one place to keep my trip photos and the food I still think about.
I started from a travel guide design I made in Figma ("추천 여행지 - Travel Guide"),
then changed the look to a cute retro blog: a cartoon sky background, a script title,
tab-shaped menu, baby blue "posts", and sidebars on both sides.


## Pages

- `index.html` - home. One blog post per trip (date, title, photo, short note, "keep reading :) >>"), plus two sidebars.
- `tokyo.html`, `seoul.html`, `beijing.html`, `sicily.html`, `switzerland.html` - one page per trip, all with the same layout:
  1. intro with when + who I went with, and a photo gallery
  2. tabs (All / Places / Food / Photos)
  3. "places I loved" - 3 places
  4. "what I ate" - 3 dishes
  5. "from my camera roll" - every photo from that trip (6 to 35 per trip)
  6. a link to the next trip


## What the JavaScript does

All of it is in `js/script.js`. Every part checks that its elements exist first, so one file works on every page.

1. Photo gallery: thumbnails, prev/next buttons, and the left/right arrow keys. It wraps around after the last photo.
2. Tabs that show only Places, Food or Photos.
3. Clicking any photo opens it big (lightbox). Close it with the x, by clicking outside, or with Esc.


## What's different from what we did in class

<!-- Edit this list so it matches what was actually new for you. -->
- A 3-column blog layout with CSS Grid (sidebar / posts / sidebar) that turns into 1 column on phones
- A fixed background picture that stays still while the page scrolls (`background-attachment: fixed`)
- A white outline around the script title using several `text-shadow`s
- Google Fonts mixed for a handmade look: Pacifico, Patrick Hand and Lora
- A keyboard-friendly lightbox (focus moves to the close button, Esc closes it, focus goes back after)
- Accessibility: skip link, focus outlines, `aria-pressed` on toggle buttons, `aria-current` on the current trip, alt text on every photo


## Things I learned

- `1fr` in CSS Grid can't shrink smaller than its content, so a wide row inside it pushes the whole page sideways. `minmax(0, 1fr)` fixes that.
- CSS order matters: a rule later in the file wins when two rules are equally specific.
- macOS can save Korean file names in a different Unicode form (NFD), so the same name can look identical but not match in a URL.
- Browsers keep old CSS/JS in their cache. Adding `?v=2` to the file link forces a fresh copy.


## Problems I ran into (and what I tried)

<!-- Rubric: "explained three or more attempts to fix things that did not work".
     Add your own notes too. -->
1. **Photos with Korean file names didn't load.** The file was there but the browser couldn't find it. Turned out Mac saved the names in NFD Unicode. I renamed every photo to simple names like `japan-01.jpg`.
2. **Heart icons got stretched.** `.spot-photo img { width: 100%; }` was also hitting the small heart icon inside the button. Changed it to `.spot-photo > img` so it only hits the main photo. (Later I took the hearts out, along with the share and "See all photos" buttons.)
3. **The lightbox wouldn't hide.** `.lightbox { display: flex; }` was later in the file than `.hidden { display: none; }`, so it won. Added a more specific `.lightbox.hidden` rule.
4. **The HTML validator complained about `<figcaption>`.** It was in the middle of the `<figure>`, but it has to be first or last. Moved it to the end.
5. **Photos were 3-4 MB each** straight from my phone, so pages loaded slowly. Resized them to 1600px wide (about 0.5 MB each).
6. **The home page changed three times.** First it was a dotted world map with pins, but on small screens you had to scroll it sideways and the pins were tiny. Then I tried a grid of trip cards with filter and sort buttons. In the end I went with simple blog posts, one per trip, which fit the retro blog look and stack nicely on phones.
7. **The city pages scrolled sideways on phones** after the blog redesign. The grid column was `1fr`, which won't shrink below its content (the thumbnail row). Changing it to `minmax(0, 1fr)` fixed it.
8. **My changes didn't show up in the browser.** It was using the old cached CSS and JS. I added a version number to the links (`style.css?v=16`) and change it after big edits.
9. **A white arrow disappeared** on the buttons after I made them white. Switched to the dark arrow icon.


## Validation

- HTML: W3C Nu HTML Checker, all 6 pages, 0 errors
- CSS: W3C CSS Validator, 0 errors <!-- re-check the final style.css before submitting -->


## Hours log

<!-- Rubric: documented hours, 18-25 h (presentation not included).
     Fill in your real dates and hours. -->

| Date | Hours | What I worked on |
|------|-------|------------------|
|      |       | Figma design (travel guide layout, colors, components) |
|      |       | Picking and resizing photos from 5 trips |
|      |       | HTML for the home page and 5 city pages |
|      |       | CSS: first version based on the Figma design |
|      |       | JavaScript: gallery, tabs, lightbox |
| Dec 7 |       | Mobile layout, adding all trip photos, replacing the map |
| Dec 8 |       | Redesign as a retro blog (sky background, baby blue, sidebars), clean-up |
|      |       | Testing, validation, accessibility fixes |
|      |       | Putting it on GitHub Pages |
| **Total** |  | |
|      |       | Presentation (not counted) |


## Credits

- Figma design, trip notes and all trip photos are mine
- Sky background (`img/sky.jpg`): a frame from an ABC (Australia) TV show, not my own image
- Fonts: Pacifico, Patrick Hand and Lora (Google Fonts)
- Tools: Figma, VS Code, Chrome DevTools, W3C validators, GitHub Pages
<!-- If your course asks you to disclose AI help, add it here (e.g. "Built with help from Claude Code"). -->


## Folders

```
memorable-places/
├── index.html
├── tokyo.html, seoul.html, beijing.html, sicily.html, switzerland.html
├── css/style.css
├── js/script.js
└── img/ (icons, flags, sky.jpg, and photos: japan, korea, china, sicily, swiss)
```
