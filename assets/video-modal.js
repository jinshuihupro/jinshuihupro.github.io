/* Goldmere — lightweight on-demand YouTube embed & homepage film modal. */
(() => {
  const CHANNEL_URL = "https://www.youtube.com/@goldmereapps";

  function isReadyId(id) {
    return Boolean(id && id !== "PENDING_YOUTUBE_ID" && /^[A-Za-z0-9_-]{6,}$/.test(id));
  }

  function createIframe(youtubeId, title) {
    const iframe = document.createElement("iframe");
    iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(youtubeId)}?autoplay=1&rel=0&modestbranding=1`;
    iframe.title = title || "App film";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.allowFullscreen = true;
    return iframe;
  }

  // 1. Inline Lite YouTube embeds on product pages
  document.querySelectorAll("[data-film-embed]").forEach((container) => {
    const btn = container.querySelector(".film-trigger");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const id = container.dataset.youtubeId;
      const title = container.dataset.filmTitle || "App film";
      if (!isReadyId(id)) {
        window.open(CHANNEL_URL, "_blank", "noopener");
        return;
      }
      container.classList.add("is-playing");
      container.replaceChildren(createIframe(id, title));
    });
  });

  // 2. Lightbox modal for homepage "Watch film" buttons
  let modalEl = null;
  function closeModal() {
    if (!modalEl) return;
    modalEl.classList.remove("open");
    const stage = modalEl.querySelector(".video-modal-stage");
    if (stage) stage.replaceChildren();
    document.body.style.overflow = "";
  }

  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement("div");
    modalEl.className = "video-modal";
    modalEl.setAttribute("role", "dialog");
    modalEl.setAttribute("aria-modal", "true");
    modalEl.innerHTML = `
      <div class="video-modal-backdrop" data-close></div>
      <div class="video-modal-dialog">
        <div class="video-modal-bar">
          <span class="video-modal-title"></span>
          <button class="video-modal-close" type="button" aria-label="Close video" data-close>&times;</button>
        </div>
        <div class="video-modal-stage"></div>
      </div>
    `;
    modalEl.addEventListener("click", (e) => {
      if (e.target.hasAttribute("data-close")) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalEl.classList.contains("open")) closeModal();
    });
    document.body.appendChild(modalEl);
    return modalEl;
  }

  document.querySelectorAll("[data-film-modal]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      const id = trigger.dataset.youtubeId;
      const title = trigger.dataset.filmTitle || "App film";
      if (!isReadyId(id)) {
        // Fallback to YouTube channel until video ID is configured
        return;
      }
      e.preventDefault();
      const modal = ensureModal();
      modal.querySelector(".video-modal-title").textContent = title;
      const stage = modal.querySelector(".video-modal-stage");
      stage.replaceChildren(createIframe(id, title));
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });
})();
