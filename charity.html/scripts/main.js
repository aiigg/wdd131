const programs = [
  {
    id: "edu-01",
    title: "Rural Digital Classrooms",
    category: "Education",
    location: "Edo State, Nigeria",
    featured: true,
    description: "Equipping community schools with solar-powered tablets, textbooks, and trained local instructors.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
    alt: "Students studying with notebooks inside a bright classroom"
  },
  {
    id: "wat-01",
    title: "Solar Borehole Initiative",
    category: "Clean Water",
    location: "Northern Region, Ghana",
    featured: true,
    description: "Drilling deep-aquifer solar wells so families no longer walk miles for safe drinking water.",
    image: "https://images.unsplash.com/photo-1541544537156-7627a7a4aa1c?auto=format&fit=crop&w=800&q=80",
    alt: "Clean fresh water flowing from a community tap"
  },
  {
    id: "hlt-01",
    title: "Mobile Maternal Clinics",
    category: "Healthcare",
    location: "Kisumu County, Kenya",
    featured: true,
    description: "Weekly mobile outreach providing prenatal checkups, vaccinations, and nutrition counseling.",
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
    alt: "Healthcare worker reviewing medical notes with a patient"
  },
  {
    id: "edu-02",
    title: "Girls STEM Scholarship Fund",
    category: "Education",
    location: "Benin City, Nigeria",
    featured: false,
    description: "Covering secondary school tuition, science kits, and mentorship for young women in technology.",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    alt: "Young female students collaborating over a laptop"
  },
  {
    id: "wat-02",
    title: "School Rainwater Harvesting",
    category: "Clean Water",
    location: "Arusha, Tanzania",
    featured: false,
    description: "Installing high-capacity filtration tanks on school roofs to provide year-round handwashing stations.",
    image: "https://images.unsplash.com/photo-1538300342682-cf57afb97285?auto=format&fit=crop&w=800&q=80",
    alt: "Clear water droplets and clean water conservation scene"
  },
  {
    id: "hlt-02",
    title: "Community First-Aid Kits",
    category: "Healthcare",
    location: "Kumasi, Ghana",
    featured: false,
    description: "Training local responders and stocking neighborhood health posts with essential emergency supplies.",
    image: "https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&w=800&q=80",
    alt: "Medical care supplies organized for community outreach"
  }
];

const SAVED_KEY = "charityHopeSavedIds";
const PLEDGE_KEY = "charityHopePledge";

function getSavedProgramIds() {
  const raw = localStorage.getItem(SAVED_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveProgramIds(ids) {
  localStorage.setItem(SAVED_KEY, JSON.stringify(ids));
}

function createProgramCardMarkup(program, isSaved) {
  const btnLabel = isSaved ? "Saved" : "Save Program";
  const btnClass = isSaved ? "save-btn saved" : "save-btn";

  return `
    <article class="program-card">
      <img src="${program.image}" alt="${program.alt}" width="800" height="500" loading="lazy">
      <div class="card-body">
        <span class="badge">${program.category}</span>
        <h3>${program.title}</h3>
        <p>${program.description}</p>
        <div class="card-footer">
          <span class="location-tag">${program.location}</span>
          <button type="button" class="${btnClass}" data-id="${program.id}">${btnLabel}</button>
        </div>
      </div>
    </article>
  `;
}

function updateSavedCountBadge() {
  const badge = document.querySelector("#saved-count");
  if (badge) {
    badge.textContent = getSavedProgramIds().length;
  }
}

function renderFeaturedPrograms() {
  const container = document.querySelector("#featured-programs");
  if (!container) return;

  const savedIds = getSavedProgramIds();
  const featured = programs.filter((item) => item.featured);
  container.innerHTML = featured.map((item) => createProgramCardMarkup(item, savedIds.includes(item.id))).join("");
}

function renderFilteredPrograms(category = "all") {
  const container = document.querySelector("#programs-grid");
  if (!container) return;

  const savedIds = getSavedProgramIds();
  let filteredList = [];

  if (category === "all") {
    filteredList = programs;
  } else if (category === "saved") {
    filteredList = programs.filter((item) => savedIds.includes(item.id));
  } else {
    filteredList = programs.filter((item) => item.category === category);
  }

  if (filteredList.length === 0) {
    container.innerHTML = `<p>No programs match this filter yet. Try another category or save a program first.</p>`;
    return;
  }

  container.innerHTML = filteredList
    .map((item) => createProgramCardMarkup(item, savedIds.includes(item.id)))
    .join("");
}

function toggleSavedProgram(programId, currentCategory) {
  const savedIds = getSavedProgramIds();
  const exists = savedIds.includes(programId);
  const updatedIds = exists
    ? savedIds.filter((id) => id !== programId)
    : [...savedIds, programId];

  saveProgramIds(updatedIds);
  updateSavedCountBadge();
  renderFeaturedPrograms();
  renderFilteredPrograms(currentCategory);
}

function initNavigation() {
  const toggleBtn = document.querySelector("#menu-toggle");
  const nav = document.querySelector("#primary-nav");
  if (!toggleBtn || !nav) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

function initProgramFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const grids = document.querySelectorAll("#programs-grid, #featured-programs");
  let activeCategory = "all";

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      renderFilteredPrograms(activeCategory);
    });
  });

  grids.forEach((grid) => {
    grid.addEventListener("click", (event) => {
      const target = event.target.closest(".save-btn");
      if (!target) return;
      toggleSavedProgram(target.dataset.id, activeCategory);
    });
  });
}

function renderSavedPledge() {
  const summaryBox = document.querySelector("#pledge-summary");
  const welcomeStatus = document.querySelector("#welcome-status");
  const raw = localStorage.getItem(PLEDGE_KEY);

  if (!raw) return;

  const pledge = JSON.parse(raw);

  if (welcomeStatus) {
    welcomeStatus.textContent = `Welcome back, ${pledge.fullName} — your ${pledge.role} pledge for ${pledge.focusArea} is saved.`;
  }

  if (summaryBox) {
    summaryBox.innerHTML = `
      <p><strong>Name:</strong> ${pledge.fullName}</p>
      <p><strong>Email:</strong> ${pledge.email}</p>
      <p><strong>Role:</strong> ${pledge.role}</p>
      <p><strong>Focus Area:</strong> ${pledge.focusArea}</p>
      <p><strong>Note:</strong> ${pledge.message || "None provided"}</p>
    `;
  }
}

function initInvolvementForm() {
  const form = document.querySelector("#involvement-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.querySelector("#full-name");
    const emailInput = document.querySelector("#email");
    const roleSelect = document.querySelector("#role-select");
    const focusSelect = document.querySelector("#focus-area");
    const messageInput = document.querySelector("#message");

    const nameError = document.querySelector("#name-error");
    const emailError = document.querySelector("#email-error");
    const roleError = document.querySelector("#role-error");

    nameError.textContent = "";
    emailError.textContent = "";
    roleError.textContent = "";

    let isValid = true;
    const fullName = nameInput.value.trim();
    const email = emailInput.value.trim();
    const role = roleSelect.value;

    if (fullName.length < 2) {
      nameError.textContent = "Please enter your full name.";
      isValid = false;
    }

    if (!email.includes("@") || !email.includes(".")) {
      emailError.textContent = "Please enter a valid email address.";
      isValid = false;
    }

    if (!role) {
      roleError.textContent = "Please select how you want to help.";
      isValid = false;
    }

    if (!isValid) return;

    const pledgeData = {
      fullName,
      email,
      role,
      focusArea: focusSelect.value,
      message: messageInput.value.trim()
    };

    localStorage.setItem(PLEDGE_KEY, JSON.stringify(pledgeData));
    renderSavedPledge();
    form.reset();
  });
}

function setFooterYear() {
  const yearEl = document.querySelector("#current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setFooterYear();
  initNavigation();
  updateSavedCountBadge();
  renderFeaturedPrograms();
  renderFilteredPrograms("all");
  initProgramFilters();
  initInvolvementForm();
  renderSavedPledge();
});