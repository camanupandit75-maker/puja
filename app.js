const galleryImages = [
  "assets/gallery/puja-01.jpg",
  "assets/gallery/puja-02.jpg",
  "assets/gallery/puja-03.jpg",
  "assets/gallery/puja-04.jpg",
  "assets/gallery/puja-05.jpg",
  "assets/gallery/puja-06.jpg",
  "assets/gallery/puja-07.jpg",
  "assets/gallery/puja-08.jpg"
];

const serviceImages = {
  ceremony: "assets/hero/samskaaras.webp",
  homa: "assets/hero/kamyartha-homas.webp",
  home: "assets/home/vedic.webp"
};

const services = [
  {
    id: "satyanarayana",
    name: "Satyanarayana Puja",
    category: "Home",
    duration: "2 hrs",
    price: 4500,
    image: serviceImages.home,
    description: "Auspicious home puja for gratitude, prosperity, and family wellbeing."
  },
  {
    id: "griha-pravesha",
    name: "Griha Pravesha",
    category: "Ceremony",
    duration: "3 hrs",
    price: 8500,
    image: serviceImages.ceremony,
    description: "Complete housewarming ritual with sankalpa, homa, and kalasha setup."
  },
  {
    id: "ganapathi-homa",
    name: "Ganapathi Homa",
    category: "Homa",
    duration: "2.5 hrs",
    price: 6200,
    image: serviceImages.homa,
    description: "Begin new ventures with Vighneshwara blessings and obstacle removal."
  },
  {
    id: "namakarana",
    name: "Namakarana Samskara",
    category: "Ceremony",
    duration: "2 hrs",
    price: 5200,
    image: serviceImages.ceremony,
    description: "Traditional naming ceremony arranged for the baby and family."
  },
  {
    id: "navagraha",
    name: "Navagraha Shanti",
    category: "Homa",
    duration: "3 hrs",
    price: 9200,
    image: serviceImages.homa,
    description: "Planetary peace ritual with guided offerings and expert chanting."
  },
  {
    id: "lakshmi",
    name: "Lakshmi Puja",
    category: "Home",
    duration: "1.5 hrs",
    price: 3800,
    image: serviceImages.home,
    description: "Prosperity-focused puja for home, business, and festival occasions."
  }
];

const packageMultipliers = [
  { id: "basic", name: "Essential", label: "Pandit, sankalpa, core ritual", multiplier: 1 },
  { id: "standard", name: "Classic", label: "Includes standard samagri kit", multiplier: 1.22 },
  { id: "premium", name: "Sampoorna", label: "Full samagri, assistant, and guidance", multiplier: 1.48 }
];

const reasons = [
  {
    title: "Certified Pandits",
    image: "assets/home/certified.webp",
    text: "Experienced priests matched to the ritual, language, and family tradition."
  },
  {
    title: "Vedic Authentic",
    image: "assets/home/vedic.webp",
    text: "Ritual flow, chanting, and samagri aligned with traditional practice."
  },
  {
    title: "Personalized",
    image: "assets/home/personalized.webp",
    text: "Your ceremony details are adapted to date, gotra, venue, and occasion."
  },
  {
    title: "24/7 Convenience",
    image: "assets/home/convenience.webp",
    text: "Request assistance and coordinate ceremony details without multiple calls."
  },
  {
    title: "Transparent Pricing",
    image: "assets/home/pricing.webp",
    text: "Package estimates stay clear before you confirm the booking."
  },
  {
    title: "Expert Support",
    image: "assets/home/support.webp",
    text: "A support team helps with timing, items, location, and pandit coordination."
  }
];

const articles = [
  {
    tag: "Samskaara",
    title: "How to prepare your home for a naming ceremony",
    text: "A calm checklist for space, seating, baby essentials, and family participation."
  },
  {
    tag: "Festival",
    title: "Choosing the right puja slot during busy festival weeks",
    text: "Practical timing notes for mornings, muhurtham windows, and apartment access."
  },
  {
    tag: "Samagri",
    title: "What is usually included in a puja samagri kit",
    text: "A simple overview of common ritual items and what may vary by ceremony."
  }
];

const state = {
  query: "",
  category: "All",
  selectedService: null,
  selectedPackage: null,
  step: 1
};

const formatPrice = (amount) => `INR ${Math.round(amount).toLocaleString("en-IN")}`;

function currentService() {
  return services.find((service) => service.id === state.selectedService);
}

function currentPackage() {
  return packageMultipliers.find((item) => item.id === state.selectedPackage);
}

function getEstimate() {
  const service = currentService();
  const pack = currentPackage();
  if (!service || !pack) return 0;
  return service.price * pack.multiplier;
}

function updateIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function syncHeader() {
  const header = document.querySelector("[data-header]");
  header.classList.toggle("is-solid", window.scrollY > 18);
}

function renderServices() {
  const grid = document.querySelector("#service-grid");
  const empty = document.querySelector("#empty-services");
  const filtered = services.filter((service) => {
    const matchesCategory = state.category === "All" || service.category === state.category;
    const haystack = `${service.name} ${service.description} ${service.category}`.toLowerCase();
    return matchesCategory && haystack.includes(state.query.toLowerCase().trim());
  });

  grid.innerHTML = filtered
    .map(
      (service) => `
        <button class="service-card ${service.id === state.selectedService ? "is-selected" : ""}" type="button" data-service="${service.id}">
          <img src="${service.image}" alt="${service.name}">
          <span class="service-card-body">
            <span class="service-card-title">${service.name}</span>
            <span class="service-card-copy">${service.description}</span>
            <span class="service-meta">
              <span>${service.category}</span>
              <span>${service.duration}</span>
              <span>from ${formatPrice(service.price)}</span>
            </span>
          </span>
        </button>
      `
    )
    .join("");

  empty.hidden = filtered.length > 0;
  grid.querySelectorAll("[data-service]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedService = button.dataset.service;
      state.selectedPackage = "standard";
      state.step = Math.max(state.step, 2);
      renderServices();
      renderPackages();
      renderSummary();
    });
  });
}

function renderPackages() {
  const list = document.querySelector("#package-list");
  const service = currentService();

  if (!service) {
    list.innerHTML = "";
    return;
  }

  list.innerHTML = packageMultipliers
    .map((pack) => {
      const estimate = service.price * pack.multiplier;
      return `
        <button class="package-option ${pack.id === state.selectedPackage ? "is-selected" : ""}" type="button" data-package="${pack.id}">
          <span>
            <strong>${pack.name}</strong>
            <span>${pack.label}</span>
          </span>
          <strong>${formatPrice(estimate)}</strong>
        </button>
      `;
    })
    .join("");

  list.querySelectorAll("[data-package]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedPackage = button.dataset.package;
      state.step = Math.max(state.step, 3);
      renderPackages();
      renderSummary();
    });
  });
}

function renderSummary() {
  const service = currentService();
  const pack = currentPackage();
  const date = document.querySelector("#preferred-date").value;
  const time = document.querySelector("#preferred-time").value;

  document.querySelector("[data-summary-service]").textContent = service ? service.name : "Find your service";
  document.querySelector("[data-summary-package]").textContent = pack ? pack.name : "Not selected";
  document.querySelector("[data-summary-date]").textContent = date ? `${date}${time ? `, ${time}` : ""}` : "Not selected";
  document.querySelector("[data-summary-price]").textContent = formatPrice(getEstimate());
  document.querySelector("#panel-step-title").textContent = `Step ${state.step}/4`;

  document.querySelectorAll("[data-step-pill]").forEach((item) => {
    const step = Number(item.dataset.stepPill);
    item.classList.toggle("is-active", step === state.step);
    item.classList.toggle("is-complete", step < state.step);
  });
}

function renderGallery() {
  const grid = document.querySelector("#gallery-grid");
  const dialog = document.querySelector("#gallery-dialog");
  const dialogImage = document.querySelector("#dialog-image");

  grid.innerHTML = galleryImages
    .map(
      (image, index) => `
        <button class="gallery-item" type="button" data-gallery="${index}">
          <img src="${image}" alt="Puja ceremony ${index + 1}" loading="lazy">
        </button>
      `
    )
    .join("");

  grid.querySelectorAll("[data-gallery]").forEach((button) => {
    button.addEventListener("click", () => {
      const image = galleryImages[Number(button.dataset.gallery)];
      dialogImage.src = image;
      dialogImage.alt = button.querySelector("img").alt;
      if (dialog.showModal) {
        dialog.showModal();
      }
    });
  });
}

function renderReasons() {
  document.querySelector("#why-grid").innerHTML = reasons
    .map(
      (reason) => `
        <article class="why-card">
          <img src="${reason.image}" alt="${reason.title}" loading="lazy">
          <div>
            <h3>${reason.title}</h3>
            <p>${reason.text}</p>
          </div>
        </article>
      `
    )
    .join("");
}

function renderArticles() {
  document.querySelector("#article-grid").innerHTML = articles
    .map(
      (article) => `
        <article class="article-card">
          <div>
            <span class="tag">${article.tag}</span>
            <h3>${article.title}</h3>
            <p>${article.text}</p>
          </div>
          <a href="https://esankalpam.com/blog" target="_blank" rel="noreferrer">
            Read article
            <i data-lucide="arrow-up-right"></i>
          </a>
        </article>
      `
    )
    .join("");
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.hidden = false;
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.hidden = true;
  }, 3600);
}

function handleCheckout() {
  const service = currentService();
  const pack = currentPackage();
  const date = document.querySelector("#preferred-date").value;
  const time = document.querySelector("#preferred-time").value;
  const name = document.querySelector("#customer-name").value.trim();
  const phone = document.querySelector("#customer-phone").value.trim();
  const location = document.querySelector("#customer-location").value.trim();

  if (!service) {
    state.step = 1;
    renderSummary();
    showToast("Select a puja service to continue.");
    return;
  }

  if (!pack) {
    state.step = 2;
    renderSummary();
    showToast("Choose a package to continue.");
    return;
  }

  if (!date || !time) {
    state.step = 3;
    renderSummary();
    showToast("Pick a date and time to continue.");
    return;
  }

  if (!name || !phone || !location) {
    state.step = 4;
    renderSummary();
    showToast("Add contact details to confirm the request.");
    return;
  }

  state.step = 4;
  renderSummary();
  showToast(`${service.name} request ready for ${date} at ${time}. Estimate: ${formatPrice(getEstimate())}.`);
}

function bindEvents() {
  window.addEventListener("scroll", syncHeader, { passive: true });
  syncHeader();

  document.querySelector("[data-menu-toggle]").addEventListener("click", () => {
    document.querySelector("[data-header]").classList.toggle("is-open");
  });

  document.querySelectorAll(".site-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelector("[data-header]").classList.remove("is-open");
    });
  });

  document.querySelector("#service-search").addEventListener("input", (event) => {
    state.query = event.target.value;
    renderServices();
  });

  document.querySelectorAll("[data-category]").forEach((button) => {
    button.addEventListener("click", () => {
      state.category = button.dataset.category;
      document.querySelectorAll("[data-category]").forEach((item) => {
        item.classList.toggle("is-selected", item === button);
      });
      renderServices();
    });
  });

  ["#preferred-date", "#preferred-time"].forEach((selector) => {
    document.querySelector(selector).addEventListener("change", () => {
      if (document.querySelector("#preferred-date").value && document.querySelector("#preferred-time").value) {
        state.step = Math.max(state.step, 4);
      }
      renderSummary();
    });
  });

  document.querySelector("#checkout-button").addEventListener("click", handleCheckout);

  document.querySelector("[data-close-dialog]").addEventListener("click", () => {
    document.querySelector("#gallery-dialog").close();
  });
}

function setDateMinimum() {
  const dateInput = document.querySelector("#preferred-date");
  const today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  dateInput.min = today.toISOString().slice(0, 10);
}

function init() {
  setDateMinimum();
  renderServices();
  renderPackages();
  renderSummary();
  renderGallery();
  renderReasons();
  renderArticles();
  bindEvents();
  updateIcons();
}

document.addEventListener("DOMContentLoaded", init);
