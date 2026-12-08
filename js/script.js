// =========================================================
// Memorable Places — script.js
// Small interactions for the home page and the city pages.
// Every block first checks that its elements exist on the
// current page, so this one file works on all pages.
// =========================================================


// ---------- HOME: map pins + preview card ----------

const pins = document.querySelectorAll(".pin");
const preview = document.querySelector("#pin-preview");

// Show the preview card for one pin
function selectPin(pin) {
  // 1. Only this pin should look "active" (dark)
  for (const p of pins) {
    p.classList.remove("active");
  }
  pin.classList.add("active");

  // 2. Copy the trip info from the pin's data-* attributes
  document.querySelector("#preview-title").textContent = pin.dataset.name;
  document.querySelector("#preview-meta").textContent = pin.dataset.meta;
  document.querySelector("#preview-photo").src = pin.dataset.photo;
  document.querySelector("#preview-link").href = pin.getAttribute("href");

  // 3. Place the card to the right of the pin,
  //    or to the left if it would go off the map
  let left = pin.offsetLeft + pin.offsetWidth + 16;
  if (left + 272 > 1240) {
    left = pin.offsetLeft - 272 - 16;
  }
  let top = pin.offsetTop - 30;
  if (top < 10) {
    top = 10;
  }
  preview.style.left = left + "px";
  preview.style.top = top + "px";
  preview.classList.remove("hidden");
}

if (preview) {
  for (const pin of pins) {
    // Hovering a pin shows its preview (clicking still opens the trip page)
    pin.addEventListener("mouseenter", function () {
      selectPin(pin);
    });
  }
}


// ---------- HOME: region filter chips (All / Asia / Europe) ----------

const chips = document.querySelectorAll(".chip");

for (const chip of chips) {
  chip.addEventListener("click", function () {
    const region = chip.dataset.region;

    // Highlight the clicked chip
    for (const c of chips) {
      c.classList.remove("active");
    }
    chip.classList.add("active");

    // Hide pins that are not in the chosen region
    for (const pin of pins) {
      if (region === "all" || pin.dataset.region === region) {
        pin.classList.remove("hidden");
      } else {
        pin.classList.add("hidden");
      }
    }

    // Hide the preview card if its pin was hidden
    const activePin = document.querySelector(".pin.active");
    if (activePin && activePin.classList.contains("hidden")) {
      preview.classList.add("hidden");
    }
  });
}


// ---------- HOME: zoom buttons ----------

const mapInner = document.querySelector("#map-inner");
let zoom = 1;

function setZoom(newZoom) {
  // Keep the zoom between 1x and 2x
  zoom = Math.min(2, Math.max(1, newZoom));
  mapInner.style.transform = "scale(" + zoom + ")";
}

if (mapInner) {
  document.querySelector("#zoom-in").addEventListener("click", function () {
    setZoom(zoom + 0.25);
  });
  document.querySelector("#zoom-out").addEventListener("click", function () {
    setZoom(zoom - 0.25);
  });
}


// ---------- CITY: hero photo gallery ----------

const mainPhoto = document.querySelector("#main-photo");
const thumbs = document.querySelectorAll(".thumb");
const photoCount = document.querySelector("#photo-count");
let current = 0; // index of the photo that is showing

function showPhoto(index) {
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
  document.querySelector("#expand-photo").href = thumbImg.src;

  for (const t of thumbs) {
    t.classList.remove("active");
  }
  thumbs[index].classList.add("active");
}

if (mainPhoto) {
  thumbs.forEach(function (thumb, index) {
    thumb.addEventListener("click", function () {
      showPhoto(index);
    });
  });

  document.querySelector("#prev-photo").addEventListener("click", function () {
    showPhoto(current - 1);
  });
  document.querySelector("#next-photo").addEventListener("click", function () {
    showPhoto(current + 1);
  });
}


// ---------- CITY: filter tabs (All / Places / Food / Photos) ----------

const tabs = document.querySelectorAll(".tab");
const sections = document.querySelectorAll("[data-section]");

for (const tab of tabs) {
  tab.addEventListener("click", function () {
    const filter = tab.dataset.filter;

    for (const t of tabs) {
      t.classList.remove("active");
    }
    tab.classList.add("active");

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


// ---------- CITY: heart (like) buttons ----------

const likeButtons = document.querySelectorAll(".like-btn");

for (const button of likeButtons) {
  button.addEventListener("click", function () {
    // toggle = add the class if missing, remove it if present
    button.classList.toggle("liked");
  });
}


// ---------- CITY: "View all photos" in the camera roll ----------

const viewAllButton = document.querySelector("#view-all");
const photoGrid = document.querySelector(".photo-grid");

if (viewAllButton && photoGrid) {
  const label = viewAllButton.querySelector("span");

  viewAllButton.addEventListener("click", function () {
    photoGrid.classList.toggle("show-all");

    if (photoGrid.classList.contains("show-all")) {
      label.textContent = "Show fewer photos";
    } else {
      label.textContent = "View all photos";
    }
  });
}
