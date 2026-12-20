
const SITE_CONTENT = {
  // ARTIST IDENTITY
  artistName: "ELLIOT",
  pageTitle: "My Links",

  artistDescription:
    "Independent sound, visual experiments and things that happen after dark.",

  // FEATURED VIDEO: HOW TO AMBIENT
  featuredVideo: {
    title: "HOW TO AMBIENT",
    url: "https://youtu.be/sypJqHzPItM?si=5KVbLNslT2PtjuOr",
    thumbnail:
      "https://img.youtube.com/vi/sypJqHzPItM/hqdefault.jpg",
    alt: "How to Ambient video thumbnail",
    id: "YOUTUBE / UPCOMING VIDEO",
  },

  // PREVIOUS VIDEO: HOW TO 2000'S POP
  previousVideo: {
    title: "HOW TO 2000'S POP",
    url: "https://youtu.be/lM-Oefrre5M?si=qKxEgRzfhhWbp7u0",
    thumbnail: "https://i.ytimg.com/vi/lM-Oefrre5M/hqdefault.jpg",
    alt: "How to 2000's Pop video thumbnail",
    id: "YOUTUBE / PREVIOUS VIDEO",
  },

  // SOCIAL MEDIA LINKS
  socials: {
    instagram: "https://www.instagram.com/elliott.prod?evlk=ZXgwMThtenJ2eWs3",
    tiktok: "https://www.tiktok.com/@shakelliot?_r=1&_t=ZS-9C9Ua1ImCcn",
    youtube: "https://www.youtube.com/@elliotzzzz",
  },
};

/* APPLY WEBSITE CONTENT */

function applyContent() {
  const artistName = document.querySelector("#artist-name");
  const artistDescription = document.querySelector("#artist-description");
  const year = document.querySelector("#current-year");

  // ARTIST NAME
  if (artistName) {
    artistName.innerHTML =
      `${escapeHTML(SITE_CONTENT.artistName)}<span class="title-period">.</span>`;
  }

  // ARTIST DESCRIPTION
  if (artistDescription) {
    artistDescription.textContent = SITE_CONTENT.artistDescription;
  }

  // PAGE TITLE
  document.title = SITE_CONTENT.pageTitle;

  // FEATURED VIDEO
  const featuredLink = document.querySelector("#featured-video-link");
  const featuredTitle = document.querySelector("#featured-video-title");
  const featuredThumbnail = document.querySelector("#featured-video-thumbnail");
  const featuredId = document.querySelector("#featured-video-id");

  if (featuredLink) featuredLink.href = SITE_CONTENT.featuredVideo.url;
  if (featuredTitle) featuredTitle.textContent = SITE_CONTENT.featuredVideo.title;
  if (featuredThumbnail) {
    featuredThumbnail.src = SITE_CONTENT.featuredVideo.thumbnail;
    featuredThumbnail.alt = SITE_CONTENT.featuredVideo.alt;
  }
  if (featuredId) featuredId.textContent = SITE_CONTENT.featuredVideo.id;

  // PREVIOUS VIDEO
  const previousLink = document.querySelector("#previous-video-link");
  const previousTitle = document.querySelector("#previous-video-title");
  const previousThumbnail = document.querySelector("#previous-video-thumbnail");
  const previousId = document.querySelector("#previous-video-id");

  if (previousLink) previousLink.href = SITE_CONTENT.previousVideo.url;
  if (previousTitle) previousTitle.textContent = SITE_CONTENT.previousVideo.title;
  if (previousThumbnail) {
    previousThumbnail.src = SITE_CONTENT.previousVideo.thumbnail;
    previousThumbnail.alt = SITE_CONTENT.previousVideo.alt;
  }
  if (previousId) previousId.textContent = SITE_CONTENT.previousVideo.id;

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
}

/* HTML SECURITY */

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

/* ENTRANCE ANIMATIONS */

function setupEntranceEffects() {
  const targets = document.querySelectorAll(
    ".section-block, .interlude, .footer",
  );

  targets.forEach((target) => {
    target.classList.add("reveal");
  });

  if (!("IntersectionObserver" in window)) {
    targets.forEach((target) => {
      target.classList.add("is-visible");
    });

    return;
  }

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

/* INITIALIZE WEBSITE */

document.documentElement.classList.add("js-ready");

applyContent();
setupEntranceEffects();
