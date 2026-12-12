// Memorable Places - script.js
// I use one js file for all the pages, so every part checks
// if its elements are on the page before doing anything.


// --- city page: hero photo gallery ---

const mainPhoto = document.querySelector("#main-photo");
const photoCount = document.querySelector("#photo-count");
let current = 0; // index of the photo that is showing

// All the small photos under the big one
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
    if (event.key === "ArrowLeft") {
      showPhoto(current - 1);
    } else if (event.key === "ArrowRight") {
      showPhoto(current + 1);
    }
  });
}


// --- city page: filter tabs (All / Places / Food / Photos) ---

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


// --- city page: big photo viewer (lightbox) ---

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
