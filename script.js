"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    primaryNav.classList.remove("is-open");
  }
});

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const servicePanels = ["portfolio", "visual-production", "electrical-solutions"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

function openServicePanel(panelId, shouldScroll = true) {
  servicePanels.forEach((panel) => {
    panel.hidden = panel.id !== panelId;
  });

  const activePanel = document.getElementById(panelId);
  if (!activePanel) return;

  activePanel.querySelectorAll(".reveal").forEach((item) => item.classList.add("is-visible"));
  document.querySelectorAll("[data-service-panel]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.servicePanel === panelId);
  });

  if (shouldScroll) {
    activePanel.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function closeServicePanels() {
  const activePanel = servicePanels.find((panel) => !panel.hidden);
  servicePanels.forEach((panel) => {
    panel.hidden = true;
  });
  document.querySelectorAll("[data-service-panel]").forEach((button) => {
    button.classList.remove("is-active");
  });
  if (activePanel && window.location.hash === `#${activePanel.id}`) {
    history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
  }
}

document.querySelectorAll("[data-service-panel]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    const panelId = button.dataset.servicePanel;
    history.replaceState(null, "", `#${panelId}`);
    openServicePanel(panelId);
  });
});

const initialPanel = ["portfolio", "visual-production", "electrical-solutions"]
  .find((id) => window.location.hash === `#${id}`);
if (initialPanel) {
  openServicePanel(initialPanel, false);
} else {
  openServicePanel("portfolio", false);
}

document.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const portfolioLink = target.closest('a[href="#portfolio"]');
  if (portfolioLink && !portfolioLink.hasAttribute("data-service-panel")) {
    event.preventDefault();
    history.replaceState(null, "", `${window.location.pathname}${window.location.search}#portfolio`);
    openServicePanel("portfolio");
    return;
  }

  const activePanel = servicePanels.find((panel) => !panel.hidden);
  if (!activePanel || activePanel.contains(target) || target.closest("[data-service-panel]")) return;

  closeServicePanels();
});

const lightbox = document.querySelector("#lightbox");
const lightboxImage = lightbox.querySelector("img");
const lightboxVideo = lightbox.querySelector("video");
const lightboxCaption = lightbox.querySelector("p");
document.querySelectorAll(".portfolio-item").forEach((item) => {
  item.addEventListener("click", () => {
    if (item.dataset.video) {
      lightboxImage.hidden = true;
      lightboxVideo.hidden = false;
      lightboxVideo.src = item.dataset.video;
      lightboxVideo.poster = item.querySelector("img").src;
      lightboxVideo.load();
    } else {
      lightboxVideo.pause();
      lightboxVideo.removeAttribute("src");
      lightboxVideo.load();
      lightboxVideo.hidden = true;
      lightboxImage.hidden = false;
      lightboxImage.src = item.dataset.image;
      lightboxImage.alt = item.querySelector("img").alt;
    }
    lightboxCaption.textContent = item.dataset.title;
    lightbox.showModal();
  });
});
document.querySelectorAll(".visual-item").forEach((item) => {
  item.addEventListener("click", () => {
    if (item.dataset.video) {
      lightboxImage.hidden = true;
      lightboxVideo.hidden = false;
      lightboxVideo.src = item.dataset.video;
      lightboxVideo.poster = item.querySelector("img").src;
      lightboxVideo.load();
    } else {
      lightboxVideo.pause();
      lightboxVideo.removeAttribute("src");
      lightboxVideo.load();
      lightboxVideo.hidden = true;
      lightboxImage.hidden = false;
      lightboxImage.src = item.dataset.image;
      lightboxImage.alt = item.querySelector("img").alt;
    }
    lightboxCaption.textContent = item.dataset.title;
    lightbox.showModal();
  });
});
lightbox.querySelector(".lightbox-close").addEventListener("click", () => lightbox.close());
lightbox.addEventListener("close", () => {
  lightboxVideo.pause();
  lightboxVideo.removeAttribute("src");
  lightboxVideo.load();
});
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.close();
});

document.querySelector("#contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const values = new FormData(form);
  const subject = `Website enquiry: ${values.get("service")}`;
  const body = [
    `Name: ${values.get("name")}`,
    `Email: ${values.get("email")}`,
    `Service: ${values.get("service")}`,
    "",
    values.get("message")
  ].join("\n");
  const recipient = document.body.dataset.contactEmail;

  if (recipient) {
    window.location.href = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    document.querySelector("#form-status").textContent = "Your email app is opening with the enquiry ready to send.";
  } else {
    const whatsappText = `Hello Mouldcraft Sound, I'd like to enquire about your services.\n\n${body}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(whatsappText)}`, "_blank", "noopener,noreferrer");
    document.querySelector("#form-status").textContent = "Choose a WhatsApp recipient to send your enquiry.";
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();

