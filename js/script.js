// =========================================================
// Memorable Places — script.js
// Small interactions for the home page and the city pages.
// Every block first checks that its elements exist on the
// current page, so this one file works on all pages.
//
//   1. Search box (every page)
//   2. Home: trip cards (region filter + sort)
//   3. City: photo gallery + "Add your photo"
//   4. City: filter tabs
//   5. City: like buttons (remembered with localStorage)
//   6. City: share button (copies the link)
//   7. City: big photo viewer (lightbox)
// =========================================================


// ---------- 1. Search box (every page) ----------

// Words people might type, and the page each one opens
const searchPages = {
  tokyo: "tokyo.html",
  japan: "tokyo.html",
  seoul: "seoul.html",
  korea: "seoul.html",
  "south korea": "seoul.html",
  beijing: "beijing.html",
  china: "beijing.html",
  sicily: "sicily.html",
  italy: "sicily.html",
  switzerland: "switzerland.html",
  swiss: "switzerland.html"
};

const searchForm = document.querySelector("#search-form");

if (searchForm) {
  const searchInput = document.querySelector("#search-input");
  const searchMessage = document.querySelector("#search-message");

  searchForm.addEventListener("submit", function (event) {
    // Stop the form from reloading the page
    event.preventDefault();

    // Clean up what was typed: remove spaces at the ends, make it lowercase
    const words = searchInput.value.trim().toLowerCase();

    if (words === "") {
      searchMessage.textContent = "Type a city, e.g. Tokyo";
    } else if (searchPages[words]) {
      window.location.href = searchPages[words];
    } else {
      searchMessage.textContent = "No trip to “" + searchInput.value + "” yet";
    }
  });

  // Clear the message when the person starts typing again
  searchInput.addEventListener("input", function () {
    searchMessage.textContent = "";
  });
}


// ---------- 2. HOME: trip cards ----------

const tripGrid = document.querySelector("#trip-grid");
const tripCards = document.querySelectorAll(".trip-card");
const tripsCount = document.querySelector("#trips-count");

// "Showing 3 trips in Asia" under the buttons
function updateCount(region) {
  let shown = 0;
  for (const card of tripCards) {
    if (!card.classList.contains("hidden")) {
      shown = shown + 1;
    }
  }
  let text = "Showing " + shown + " trips";
  if (region === "asia") {
    text = text + " in Asia";
  } else if (region === "europe") {
    text = text + " in Europe";
  }
  tripsCount.textContent = text;
}


// ---------- HOME: region filter chips (All / Asia / Europe) ----------

const chips = document.querySelectorAll(".chip");

for (const chip of chips) {
  chip.addEventListener("click", function () {
    const region = chip.dataset.region;

    // Highlight the clicked chip
    for (const c of chips) {
      c.classList.remove("active");
      c.setAttribute("aria-pressed", "false");
    }
    chip.classList.add("active");
    chip.setAttribute("aria-pressed", "true");

    // Hide cards that are not in the chosen region
    for (const card of tripCards) {
      if (region === "all" || card.dataset.region === region) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    }

    updateCount(region);
  });
}


// ---------- HOME: sort button (newest first / oldest first) ----------

const sortButton = document.querySelector("#sort-btn");
let newestFirst = true;

if (sortButton && tripGrid) {
  sortButton.addEventListener("click", function () {
    newestFirst = !newestFirst;

    // Turn the cards into an array so they can be sorted.
    // data-date looks like "2023-04", so normal text order = date order.
    const sorted = Array.from(tripCards);
    sorted.sort(function (a, b) {
      if (newestFirst) {
        return b.dataset.date.localeCompare(a.dataset.date);
      }
      return a.dataset.date.localeCompare(b.dataset.date);
    });

    // appendChild moves each card to the end, so they end up in the new order
    for (const card of sorted) {
      tripGrid.appendChild(card);
    }

    if (newestFirst) {
      sortButton.textContent = "Newest first";
    } else {
      sortButton.textContent = "Oldest first";
    }
  });
}


// ---------- 3. CITY: hero photo gallery ----------

const mainPhoto = document.querySelector("#main-photo");
const photoCount = document.querySelector("#photo-count");
let current = 0; // index of the photo that is showing

// The list of thumbnails can grow ("Add your photo"),
// so we look them up again every time we need them.
function getThumbs() {
  return document.querySelectorAll(".thumb");
}

function showPhoto(index) {
  const thumbs = getThumbs();

  // Wrap around: after the last photo comes the first one again
  if (index < 0) {
    index = thumbs.length - 1;
  }
  if (index >= thumbs.length) {
    index = 0;
  }
  current = index;

  // Use the thumbnail's image for the big photo
  const thumbImg = thumbs[index].querySelector("img");
  mainPhoto.src = thumbImg.src;
  mainPhoto.alt = thumbImg.alt;
  photoCount.textContent = (index + 1) + " / " + thumbs.length;

  for (const t of thumbs) {
    t.classList.remove("active");
  }
  thumbs[index].classList.add("active");
}

// When a thumbnail is clicked, find its position and show that photo
function addThumbClick(thumb) {
  thumb.addEventListener("click", function () {
    const thumbs = Array.from(getThumbs());
    showPhoto(thumbs.indexOf(thumb));
  });
}

if (mainPhoto) {
  for (const thumb of getThumbs()) {
    addThumbClick(thumb);
  }

  document.querySelector("#prev-photo").addEventListener("click", function () {
    showPhoto(current - 1);
  });
  document.querySelector("#next-photo").addEventListener("click", function () {
    showPhoto(current + 1);
  });

  // Left / right arrow keys also change the photo
  document.addEventListener("keydown", function (event) {
    // ...but not while typing in the search box
    if (event.target.tagName === "INPUT") {
      return;
    }
    if (event.key === "ArrowLeft") {
      showPhoto(current - 1);
    } else if (event.key === "ArrowRight") {
      showPhoto(current + 1);
    }
  });
}


// ---------- CITY: "Add your photo" ----------

const addPhotoInput = document.querySelector("#add-photo-input");

if (addPhotoInput) {
  addPhotoInput.addEventListener("change", function () {
    const file = addPhotoInput.files[0];
    if (!file) {
      return; // the person closed the file picker without choosing
    }

    // Make a temporary web address for the chosen file
    const photoUrl = URL.createObjectURL(file);

    // Build a new thumbnail: <button class="thumb"><img></button>
    const newThumb = document.createElement("button");
    newThumb.className = "thumb";
    const newImg = document.createElement("img");
    newImg.src = photoUrl;
    newImg.alt = "My added photo: " + file.name;
    newThumb.appendChild(newImg);

    // Put it just before the "Add your photo" tile and show it
    const addTile = addPhotoInput.closest(".add-photo");
    addTile.before(newThumb);
    addThumbClick(newThumb);
    showPhoto(getThumbs().length - 1);

    // Reset the input so the same file can be chosen again
    addPhotoInput.value = "";
  });
}


// ---------- 4. CITY: filter tabs (All / Places / Food / Photos) ----------

const tabs = document.querySelectorAll(".tab");
const sections = document.querySelectorAll("[data-section]");

for (const tab of tabs) {
  tab.addEventListener("click", function () {
    const filter = tab.dataset.filter;

    for (const t of tabs) {
      t.classList.remove("active");
      t.setAttribute("aria-pressed", "false");
    }
    tab.classList.add("active");
    tab.setAttribute("aria-pressed", "true");

    // Show every section for "all", otherwise only the matching one
    for (const section of sections) {
      if (filter === "all" || section.dataset.section === filter) {
        section.classList.remove("hidden");
      } else {
        section.classList.add("hidden");
      }
    }
  });
}


// ---------- 5. CITY: heart (like) buttons ----------
// localStorage keeps small pieces of text in the browser,
// so the hearts are still red after a reload or on the next visit.

const likeButtons = document.querySelectorAll(".like-btn");

// Make one button look liked / not liked
function showLiked(button, isLiked) {
  const icon = button.querySelector("img");
  if (isLiked) {
    button.classList.add("liked");
    icon.src = "img/icons/heart-red.svg";
  } else {
    button.classList.remove("liked");
    icon.src = "img/icons/heart.svg";
  }
  // Tells screen readers whether the button is "on"
  button.setAttribute("aria-pressed", isLiked);
}

for (const button of likeButtons) {
  const key = "liked-" + button.dataset.likeId;

  // On page load: was this liked before?
  showLiked(button, localStorage.getItem(key) === "yes");

  button.addEventListener("click", function () {
    const isLiked = !button.classList.contains("liked");
    showLiked(button, isLiked);

    if (isLiked) {
      localStorage.setItem(key, "yes");
    } else {
      localStorage.removeItem(key);
    }
  });
}


// ---------- 6. CITY: share button ----------

const shareButton = document.querySelector("#share-btn");

if (shareButton) {
  const shareMessage = document.querySelector("#share-message");

  shareButton.addEventListener("click", function () {
    // Copy this page's address to the clipboard
    navigator.clipboard.writeText(window.location.href)
      .then(function () {
        shareMessage.textContent = "Link copied!";
      })
      .catch(function () {
        shareMessage.textContent = "Couldn’t copy — use the address bar";
      });

    // Hide the message again after 2 seconds
    setTimeout(function () {
      shareMessage.textContent = "";
    }, 2000);
  });
}


// ---------- 7. CITY: big photo viewer (lightbox) ----------

const lightbox = document.querySelector("#lightbox");

if (lightbox) {
  const lightboxImg = document.querySelector("#lightbox-img");
  const lightboxCaption = document.querySelector("#lightbox-caption");
  const closeButton = document.querySelector("#lightbox-close");
  let lastFocused = null; // where to send keyboard focus after closing

  function openLightbox(src, alt, caption) {
    lastFocused = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightboxCaption.textContent = caption;
    lightbox.classList.remove("hidden");
    closeButton.focus();
  }

  function closeLightbox() {
    lightbox.classList.add("hidden");
    if (lastFocused) {
      lastFocused.focus();
    }
  }

  // Expand button on the big gallery photo
  document.querySelector("#expand-photo").addEventListener("click", function () {
    openLightbox(mainPhoto.src, mainPhoto.alt, mainPhoto.alt);
  });

  // Every real photo in the camera roll (empty slots have no photo)
  const rollPhotos = document.querySelectorAll(".photo > img:not(.placeholder-icon)");

  for (const img of rollPhotos) {
    img.tabIndex = 0; // lets keyboard users reach the photo with Tab

    // Use the figcaption text if the photo has one
    const figcaption = img.parentElement.querySelector("figcaption");
    let caption = img.alt;
    if (figcaption) {
      caption = figcaption.textContent.trim();
    }

    img.addEventListener("click", function () {
      openLightbox(img.src, img.alt, caption);
    });
    img.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        openLightbox(img.src, img.alt, caption);
      }
    });
  }

  // Close with the × button, a click on the dark background, or Esc
  closeButton.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !lightbox.classList.contains("hidden")) {
      closeLightbox();
    }
  });
}
