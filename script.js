const SITE_CONTENT = {
  // ARTIST IDENTITY
  artistName: "ELLIOT",

  artistDescription:
    "Independent sound, visual experiments and things that happen after dark.",

  // LATEST TRANSMISSION
  latestVideo: {

    title: "HOW TO 2000'S POP",

    url: "https://youtu.be/lM-Oefrre5M?si=qKxEgRzfhhWbp7u0",

    thumbnail:
      "https://i.ytimg.com/vi/lM-Oefrre5M/hqdefault.jpg",
  },

  // SOCIAL MEDIA LINKS
  socials: {
    instagram: "https://www.instagram.com/elliott.prod?evlk=ZXgwMThtenJ2eWs3",

    tiktok: "https://www.tiktok.com/@shakelliot?_r=1&_t=ZS-9C9Ua1ImCcn",

    youtube: "https://www.youtube.com/@elliotzzzz",
  },
};

/* =========================================================
   APPLY WEBSITE CONTENT
   ========================================================= */

function applyContent() {
  const artistName = document.querySelector("#artist-name");

  const artistDescription = document.querySelector("#artist-description");

  const videoLink = document.querySelector("#video-link");

  const videoTitle = document.querySelector("#video-title");

  const videoThumbnail = document.querySelector("#video-thumbnail");

  const videoId = document.querySelector(".image-topline span");

  const year = document.querySelector("#current-year");

  // ARTIST NAME
  if (artistName) {
    artistName.innerHTML = `${escapeHTML(SITE_CONTENT.artistName)}<span class="title-period">.</span>`;
  }

  // ARTIST DESCRIPTION
  if (artistDescription) {
    artistDescription.textContent = SITE_CONTENT.artistDescription;
  }

  // VIDEO URL
  if (videoLink) {
    videoLink.href = SITE_CONTENT.latestVideo.url;
  }

  // VIDEO TITLE
  if (videoTitle) {
    videoTitle.textContent = SITE_CONTENT.latestVideo.title;
  }

  // VIDEO THUMBNAIL
  if (videoThumbnail) {
    videoThumbnail.src = SITE_CONTENT.latestVideo.thumbnail;

    videoThumbnail.alt = SITE_CONTENT.latestVideo.alt;
  }

  // VIDEO IDENTIFICATION
  if (videoId) {
    videoId.textContent = SITE_CONTENT.latestVideo.id;
  }

  // SOCIAL MEDIA URLS
  document.querySelectorAll("[data-social]").forEach((link) => {
    const platform = link.dataset.social;

    if (SITE_CONTENT.socials[platform]) {
      link.href = SITE_CONTENT.socials[platform];
    }
  });

  // DYNAMIC COPYRIGHT YEAR
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // UPDATE DOCUMENT TITLE
  document.title = `${SITE_CONTENT.artistName} — AFTER HOURS / DIGITAL EDITION`;
}

/* =========================================================
   HTML SECURITY
   ========================================================= */

function escapeHTML(value) {
  return String(value).replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character],
  );
}

/* =========================================================
   ENTRANCE ANIMATIONS
   ========================================================= */

function setupEntranceEffects() {
  const targets = document.querySelectorAll(
    ".section-block, .interlude, .footer",
  );

  // Add animation class
  targets.forEach((target) => {
    target.classList.add("reveal");
  });

  // Browser compatibility fallback
  if (!("IntersectionObserver" in window)) {
    targets.forEach((target) => {
      target.classList.add("is-visible");
    });

    return;
  }

  // Observe elements entering the viewport
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");

          currentObserver.unobserve(entry.target);
        }
      });
    },

    {
      threshold: 0.12,
    },
  );

  targets.forEach((target) => {
    observer.observe(target);
  });
}

/* =========================================================
   INITIALIZE WEBSITE
   ========================================================= */

// Enable JavaScript-dependent animations
document.documentElement.classList.add("js-ready");

// Apply editable content
applyContent();

// Initialize entrance animations
setupEntranceEffects();
