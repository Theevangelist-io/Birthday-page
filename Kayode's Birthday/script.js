const modal = document.getElementById("editorialModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");
const closeModalBtn = document.getElementById("closeModal");
const openReelBtn = document.getElementById("openReelModal");

function openModal(title, body) {
  modalTitle.textContent = title;
  modalBody.textContent = body;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.querySelectorAll("[data-modal-title]").forEach((btn) => {
  btn.addEventListener("click", () => {
    openModal(btn.dataset.modalTitle, btn.dataset.modalBody);
  });
});

if (openReelBtn) {
  openReelBtn.addEventListener("click", () => {
    openModal(
      "Kayode's Birthday Reel & Soundtrack",
      "Ready for your video clip, Spotify embed, or birthday voice note! We can wire this play button to play a custom video or Kayode's favorite song."
    );
  });
}

if (closeModalBtn) {
  closeModalBtn.addEventListener("click", closeModal);
}

if (modal) {
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal && !modal.hidden) {
    closeModal();
  }
});

// Subtle scroll-reveal for sections
const revealTargets = document.querySelectorAll(
  ".strip-section, .feature-reel-section, .chapters-section, .letter-section"
);

if ("IntersectionObserver" in window && revealTargets.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((el) => {
    el.classList.add("reveal-ready");
    observer.observe(el);
  });
}

// Highlight active masthead link while scrolling
const navLinks = document.querySelectorAll(".masthead-nav a[href^='#']");
const sections = Array.from(navLinks)
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === id);
          });
        }
      });
    },
    { rootMargin: "-35% 0px -55% 0px" }
  );

  sections.forEach((sec) => navObserver.observe(sec));
}
