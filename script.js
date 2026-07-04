const header = document.querySelector("#siteHeader");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("#navMenu");
const navLinks = Array.from(document.querySelectorAll(".nav-menu a"));
const heroSlides = Array.from(document.querySelectorAll(".hero-slide"));
const slideControls = Array.from(document.querySelectorAll(".slide-control"));
const bookingForm = document.querySelector(".booking-widget");
const bookingNote = document.querySelector(".booking-note");
const mobileBooking = document.querySelector(".mobile-booking");
const backToTop = document.querySelector(".back-to-top");
const modal = document.querySelector("#roomModal");
const lightbox = document.querySelector("#lightbox");
const reviewCards = Array.from(document.querySelectorAll(".review-card"));
const prevReview = document.querySelector(".carousel-btn.prev");
const nextReview = document.querySelector(".carousel-btn.next");

const roomDetails = {
  asteria: {
    kicker: "Signature View",
    title: "Asteria Caldera Suite",
    image: "assets/images/hero-suite-bluehour.jpg",
    alt: "A romantic suite terrace with private plunge pool at blue hour",
    description: "A luminous suite for slow mornings and candlelit evenings, with carved white curves, a private plunge pool, and uninterrupted sunset drama.",
    features: ["Private plunge pool and caldera terrace", "King bed with layered linen", "Champagne arrival ritual", "Ideal for honeymoons and anniversaries"]
  },
  helios: {
    kicker: "Pool Edge",
    title: "Helios Infinity Residence",
    image: "assets/images/hero-infinity-dawn.jpg",
    alt: "Infinity pool terrace at dawn overlooking the Aegean",
    description: "A generous residence concept where indoor calm opens to horizon-level water, shaded lounging, and private breakfast by the pool.",
    features: ["Infinity-edge private pool", "Outdoor dining terrace", "Separate lounge area", "Panoramic sunrise-to-sunset views"]
  },
  selene: {
    kicker: "Cave Calm",
    title: "Selene Cave Junior Suite",
    image: "assets/images/suite-interior-seaview.jpg",
    alt: "Elegant cave-style suite interior with arched sea view",
    description: "A serene cave-suite concept shaped for quiet retreats, tactile materials, and long blue views through a sculptural arched window.",
    features: ["Sea-view arched window", "Handmade ceramics and pale oak details", "Walk-in rain shower", "Quiet work and reading corner"]
  },
  orion: {
    kicker: "Terrace Ritual",
    title: "Orion Sunset Maisonette",
    image: "assets/images/gallery-sunset-lounge.jpg",
    alt: "Sunset lounge terrace with built-in white seating",
    description: "Two levels of imagined Santorini privacy, with a sunset terrace made for aperitivo, low conversation, and warm lantern light.",
    features: ["Two-level maisonette layout", "Built-in sunset lounge", "Private aperitivo setup", "Sleeps up to four guests"]
  },
  thalassa: {
    kicker: "Spa Suite",
    title: "Thalassa Bath Suite",
    image: "assets/images/gallery-cave-bath.jpg",
    alt: "Luxury cave suite bathroom with soaking tub",
    description: "A spa-forward suite concept with a soaking tub, brass details, and cool mineral textures for restorative Santorini evenings.",
    features: ["Freestanding stone soaking tub", "Aromatic bath ritual", "Curved cave-style bathroom", "Wellness minibar concept"]
  },
  nyx: {
    kicker: "Evening Glow",
    title: "Nyx Courtyard Hideaway",
    image: "assets/images/hero-courtyard-dusk.jpg",
    alt: "Dusk courtyard with arched architecture and warm lanterns",
    description: "A secluded hideaway imagined around quiet arches, courtyard light, and a deeply private sense of arrival after sunset.",
    features: ["Lantern-lit courtyard terrace", "Outdoor lounge nook", "Warm evening turndown mood", "Softly screened privacy"]
  }
};

let activeSlide = 0;
let slideTimer;
let activeReview = 0;
let reviewTimer;
let lastFocusedElement = null;

function setHeaderState() {
  const hasScrolled = window.scrollY > 24;
  header.classList.toggle("scrolled", hasScrolled);
  backToTop.classList.toggle("visible", window.scrollY > 600);
  mobileBooking.classList.toggle("visible", window.innerWidth <= 860 && window.scrollY > 380);
}

function closeMenu() {
  navToggle.setAttribute("aria-expanded", "false");
  navMenu.classList.remove("open");
  header.classList.remove("menu-active");
  document.body.classList.remove("menu-open");
}

function openMenu() {
  navToggle.setAttribute("aria-expanded", "true");
  navMenu.classList.add("open");
  header.classList.add("menu-active");
  document.body.classList.add("menu-open");
}

navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  if (isOpen) {
    closeMenu();
  } else {
    openMenu();
  }
});

navLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

function showSlide(index) {
  activeSlide = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide, slideIndex) => {
    slide.classList.toggle("active", slideIndex === activeSlide);
  });
  slideControls.forEach((control, controlIndex) => {
    control.classList.toggle("active", controlIndex === activeSlide);
  });
}

function startSlider() {
  window.clearInterval(slideTimer);
  slideTimer = window.setInterval(() => {
    showSlide(activeSlide + 1);
  }, 5600);
}

slideControls.forEach((control) => {
  control.addEventListener("click", () => {
    showSlide(Number(control.dataset.slide));
    startSlider();
  });
});

function setDateDefaults() {
  const checkin = bookingForm.elements.checkin;
  const checkout = bookingForm.elements.checkout;
  const today = new Date();
  const tomorrow = new Date(today);
  const afterTomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  afterTomorrow.setDate(today.getDate() + 3);

  const format = (date) => date.toISOString().split("T")[0];
  checkin.min = format(today);
  checkout.min = format(tomorrow);
  checkin.value = format(tomorrow);
  checkout.value = format(afterTomorrow);

  checkin.addEventListener("change", () => {
    const nextDay = new Date(checkin.value);
    nextDay.setDate(nextDay.getDate() + 1);
    checkout.min = format(nextDay);
    if (!checkout.value || checkout.value <= checkin.value) {
      checkout.value = format(nextDay);
    }
  });
}

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const { checkin, checkout, guests } = bookingForm.elements;
  if (!checkin.value || !checkout.value || checkout.value <= checkin.value) {
    bookingNote.textContent = "Please choose a valid Santorini escape window.";
    return;
  }
  bookingNote.textContent = `A fictional request for ${guests.value} guest${guests.value === "1" ? "" : "s"} has been prepared for ${checkin.value}.`;
  bookingForm.classList.add("submitted");
  window.setTimeout(() => bookingForm.classList.remove("submitted"), 800);
});

document.querySelector(".newsletter-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  form.querySelector(".form-message").textContent = "Thank you. This demo signup stays right here.";
  form.reset();
});

function revealOnScroll() {
  const revealItems = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.16, rootMargin: "0px 0px -40px 0px" });

  revealItems.forEach((item) => observer.observe(item));
}

function setupActiveNavigation() {
  const sectionIds = navLinks.map((link) => link.getAttribute("href")).filter((href) => href.startsWith("#"));
  const sections = sectionIds.map((id) => document.querySelector(id)).filter(Boolean);
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { threshold: 0.45 });

  sections.forEach((section) => observer.observe(section));
}

function animateCounters() {
  const counters = document.querySelectorAll(".counter");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const counter = entry.target;
      const target = Number(counter.dataset.target);
      const duration = 1500;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.round(target * eased).toLocaleString("en-US");
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }

      requestAnimationFrame(tick);
      observer.unobserve(counter);
    });
  }, { threshold: 0.35 });

  counters.forEach((counter) => observer.observe(counter));
}

function openRoomModal(roomKey) {
  const room = roomDetails[roomKey];
  if (!room) return;

  lastFocusedElement = document.activeElement;
  modal.querySelector("#modalKicker").textContent = room.kicker;
  modal.querySelector("#modalTitle").textContent = room.title;
  modal.querySelector("#modalDescription").textContent = room.description;
  const image = modal.querySelector("#modalImage");
  image.src = room.image;
  image.alt = room.alt;

  const featureList = modal.querySelector("#modalFeatures");
  featureList.innerHTML = "";
  room.features.forEach((feature) => {
    const item = document.createElement("li");
    item.textContent = feature;
    featureList.append(item);
  });

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-close").focus();
}

function closeRoomModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement) lastFocusedElement.focus();
}

document.querySelectorAll(".suite-card").forEach((card) => {
  card.querySelector("button").addEventListener("click", () => {
    openRoomModal(card.dataset.room);
  });
});

modal.addEventListener("click", (event) => {
  if (event.target.matches("[data-close-modal]")) {
    closeRoomModal();
  }
});

function openLightbox(button) {
  lastFocusedElement = document.activeElement;
  const image = lightbox.querySelector("img");
  image.src = button.dataset.full;
  image.alt = button.querySelector("img").alt;
  lightbox.querySelector("figcaption").textContent = button.dataset.caption;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  lightbox.querySelector(".lightbox-close").focus();
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement) lastFocusedElement.focus();
}

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => openLightbox(item));
});

lightbox.addEventListener("click", (event) => {
  if (event.target.matches("[data-close-lightbox]")) {
    closeLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
    closeRoomModal();
    closeLightbox();
  }
});

function setReview(index) {
  activeReview = (index + reviewCards.length) % reviewCards.length;
  reviewCards.forEach((card, cardIndex) => {
    card.classList.toggle("active", cardIndex === activeReview);
  });
}

function startReviews() {
  window.clearInterval(reviewTimer);
  reviewTimer = window.setInterval(() => setReview(activeReview + 1), 6500);
}

prevReview.addEventListener("click", () => {
  setReview(activeReview - 1);
  startReviews();
});

nextReview.addEventListener("click", () => {
  setReview(activeReview + 1);
  startReviews();
});

document.querySelectorAll(".faq-item").forEach((item) => {
  const button = item.querySelector("button");
  button.addEventListener("click", () => {
    const isOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach((otherItem) => {
      otherItem.classList.remove("open");
      otherItem.querySelector("button").setAttribute("aria-expanded", "false");
    });
    if (!isOpen) {
      item.classList.add("open");
      button.setAttribute("aria-expanded", "true");
    }
  });
});

function updateLocalTime() {
  const timeElement = document.querySelector("#localTime");
  timeElement.textContent = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Athens",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date());
}

function subtleParallax() {
  const poolImage = document.querySelector(".pool-bg");
  const scrolled = window.scrollY;
  poolImage.style.transform = `translateY(${scrolled * 0.018}px) scale(1.05)`;
}

mobileBooking.addEventListener("click", () => {
  document.querySelector("#booking").scrollIntoView({ behavior: "smooth", block: "center" });
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("scroll", () => {
  setHeaderState();
  subtleParallax();
}, { passive: true });

window.addEventListener("resize", () => {
  setHeaderState();
  if (window.innerWidth > 860) closeMenu();
});

setDateDefaults();
setHeaderState();
showSlide(0);
startSlider();
revealOnScroll();
setupActiveNavigation();
animateCounters();
setReview(0);
startReviews();
updateLocalTime();
window.setInterval(updateLocalTime, 30000);
