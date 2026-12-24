const production = document.querySelector(".production");
const siteHeader = document.querySelector("[data-header='main']");
const playerDialog = production.querySelector("[data-production-dialog]");
const playerTitle = playerDialog.querySelector("#production-video-title");
const player = playerDialog.querySelector("video");
const fallback = playerDialog.querySelector("[data-production-fallback]");
const portrait = window.matchMedia("(max-width: 600px)");
let activeVideoButton;

function updateProductionAnchorOffset() {
  production.style.setProperty("--production-anchor-offset", `${siteHeader.offsetHeight + 10}px`);
}

updateProductionAnchorOffset();
new ResizeObserver(updateProductionAnchorOffset).observe(siteHeader);

production.addEventListener("click", (event) => {
  const button = event.target.closest("[data-production-play]");
  if (!button) return;

  const portraitSource = portrait.matches && button.dataset.portrait;
  const source = portraitSource || button.dataset.video;
  const isPortrait = Boolean(portraitSource) || button.dataset.orientation === "portrait";

  activeVideoButton = button;
  playerTitle.textContent = button.dataset.productionPlay;
  playerDialog.classList.toggle("production__dialog--portrait", isPortrait);
  fallback.hidden = true;
  fallback.querySelector("a").href = source;
  player.src = source;
  playerDialog.showModal();
  player.play().catch(() => {
    // Keep the native play button available if playback requires another gesture.
  });
});

player.addEventListener("error", () => {
  fallback.hidden = false;
});

playerDialog.addEventListener("close", () => {
  player.pause();
  player.removeAttribute("src");
  player.load();
  activeVideoButton.focus({ preventScroll: true });
});

const gallery = production.querySelector("#embroidery-gallery");
const previous = production.querySelector("[data-gallery-previous]");
const next = production.querySelector("[data-gallery-next]");

function updateGalleryControls() {
  previous.disabled = gallery.scrollLeft <= 1;
  next.disabled = gallery.scrollWidth - gallery.clientWidth - gallery.scrollLeft <= 1;
}

function scrollGallery(direction) {
  const [first, second] = gallery.children;
  if (!second) return;

  const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
  gallery.scrollBy({ left: direction * step });
}

previous.addEventListener("click", () => scrollGallery(-1));
next.addEventListener("click", () => scrollGallery(1));
gallery.addEventListener("scroll", updateGalleryControls, { passive: true });
new ResizeObserver(updateGalleryControls).observe(gallery);
updateGalleryControls();
