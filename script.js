/* =========================================================
   1. YOUR DETAILS  >>> EDIT ONLY THIS PART <<<
   Replace the text inside the quotes, including the [ ] brackets.
   ========================================================= */
const PROFILE = {
  name: "Aachal",
  title: "AI&Data Science Engineering Student | Aspiring Frontend Developer",
  tagline: "Learning, Building & Creating Digital Experiences.",
  about: "I'm a tech enthusiast who loves exploring the world of development and innovation. From writing my first lines of code to building creative projects, I'm constantly discovering new ways to learn, grow, and bring ideas to life. My journey in technology has just begun, and I'm excited for what's ahead!",
  college: "TCET",
  course: "Artificial Intelligence & Data Science",
  location: "Mumbai",
  email: "aachalsharma.work@gmail.com",
  github: "https://github.com/aachalsharma-code",     // e.g. https://github.com/username
  linkedin: "https://www.linkedin.com/in/aachal-sharma/", // e.g. https://www.linkedin.com/in/username
  photo: "photo.jpeg",         // optional, e.g. "photo.jpg" (empty shows your initials)
  formEndpoint: ""   // optional Formspree URL (see README)
};

// Each block becomes one card. Add or remove items freely.
const SKILLS = [
  { group: "Programming languages", items: ["C", "Python", "SQL"] },
  { group: "Web development", items: ["HTML5", "CSS3", "JavaScript", "Responsive Design"] },
  { group: "Tools", items: ["VS Code", "Git", "GitHub"] }
];

// Each block becomes one project card. "category" creates the filter buttons.
const PROJECTS = [
  {
    title: "AI-Based Predictive Maintenance System",
    description: "An AI-Based Predictive Maintenance System is a project that uses Artificial Intelligence and Machine Learning to predict when a machine or equipment might fail before it actually breaks down.",
    category: "[Category A]",
    tech: ["Python, Machine Learning"],
    image: "system.png",  // optional, e.g. "project1.png"
    code: "https://github.com/aachalsharma-code/Projects.git",   // GitHub repository link
    demo: ""    // live website link (leave empty if there is none)
  },
 
];

/* =========================================================
   2. HELPERS
   ========================================================= */
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

// A value is "filled in" if it is not empty and not a [placeholder]
const isFilled = (value) => Boolean(value) && !value.startsWith("[");

// Create an element with an optional class and text (safe: no innerHTML)
function create(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

// Point a link to a URL, or explain what is missing when clicked
function setLink(link, url, label) {
  if (isFilled(url)) {
    link.href = url;
    if (!url.startsWith("mailto:")) {
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    }
  } else {
    link.href = "#";
    link.addEventListener("click", (event) => {
      event.preventDefault();
      showToast(`Add your ${label} in script.js`);
    });
  }
}

// "github.com/me" becomes "https://github.com/me"
const fullUrl = (url) => (isFilled(url) && !/^https?:\/\//i.test(url) ? `https://${url}` : url);

/* =========================================================
   3. FILL THE PAGE WITH YOUR DETAILS
   ========================================================= */
document.documentElement.classList.add("js");

$$("[data-text]").forEach((element) => {
  element.textContent = PROFILE[element.dataset.text];
});

$$("[data-link]").forEach((link) => {
  const type = link.dataset.link;
  let url = fullUrl(PROFILE[type]);
  if (type === "email") url = isFilled(PROFILE.email) ? `mailto:${PROFILE.email}` : "";
  setLink(link, url, `${type} ${type === "email" ? "address" : "link"}`);
});

if (isFilled(PROFILE.name)) document.title = `${PROFILE.name} | Portfolio`;
$("#year").textContent = new Date().getFullYear();

// Avatar: photo if given, otherwise initials
const avatar = $("#avatar");
const initials = isFilled(PROFILE.name)
  ? PROFILE.name.trim().split(/\s+/).slice(0, 2).map((word) => word[0].toUpperCase()).join("")
  : "?";
avatar.textContent = initials;
if (PROFILE.photo) {
  const img = create("img");
  img.alt = "";
  img.onload = () => avatar.replaceChildren(img); // initials stay if the file is missing
  img.src = PROFILE.photo;
}

// Hero code card
function buildCodePreview() {
  const code = $("#codePreview");
  const rows = ["name", "title", "course", "college", "location"];
  code.append("const student = {\n");
  rows.forEach((key) => {
    code.append("  ", create("span", "code-key", key), ": ",
      create("span", "code-string", JSON.stringify(PROFILE[key])), ",\n");
  });
  code.append("};");
}

// Skill cards
function buildSkills() {
  SKILLS.forEach((skill) => {
    const card = create("article", "skill-card reveal");
    const list = create("ul", "chips");
    skill.items.forEach((item) => list.append(create("li", "", item)));
    card.append(create("h3", "", skill.group), list);
    $("#skillsGrid").append(card);
  });
}

// Project cards
function buildProjects() {
  PROJECTS.forEach((project) => {
    const card = create("article", "project-card");
    card.dataset.category = project.category;

    const cover = create("div", "project-image", project.title.replace(/[\[\]]/g, "").charAt(0));
    if (project.image) {
      const img = create("img");
      img.alt = `Screenshot of ${project.title}`;
      img.onload = () => cover.replaceChildren(img);
      img.src = project.image;
    }

    const tags = create("ul", "chips");
    project.tech.forEach((tech) => tags.append(create("li", "", tech)));

    const links = create("div", "social-row");
    const codeLink = create("a", "text-link", "View code");
    setLink(codeLink, fullUrl(project.code), "project code link");
    links.append(codeLink);
    if (project.demo) {
      const demoLink = create("a", "text-link", "Live demo");
      setLink(demoLink, fullUrl(project.demo), "project demo link");
      links.append(demoLink);
    }

    const body = create("div", "project-body");
    body.append(create("h3", "", project.title), create("p", "", project.description), tags, links);
    card.append(cover, body);
    $("#projectsGrid").append(card);
  });
}

// Filter buttons
function buildFilters() {
  const categories = ["All", ...new Set(PROJECTS.map((project) => project.category))];
  categories.forEach((category) => {
    const button = create("button", "filter", category);
    button.type = "button";
    button.classList.toggle("active", category === "All");
    button.setAttribute("aria-pressed", category === "All");

    button.addEventListener("click", () => {
      $$(".filter").forEach((other) => {
        other.classList.toggle("active", other === button);
        other.setAttribute("aria-pressed", other === button);
      });
      $$(".project-card").forEach((card) => {
        card.hidden = category !== "All" && card.dataset.category !== category;
      });
    });
    $("#filters").append(button);
  });
}

buildCodePreview();
buildSkills();
buildProjects();
buildFilters();

/* =========================================================
   4. MOBILE MENU
   ========================================================= */
const menuToggle = $("#menuToggle");
const navMenu = $("#navMenu");

function setMenu(open) {
  navMenu.classList.toggle("open", open);
  menuToggle.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", open);
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuToggle.addEventListener("click", () => setMenu(!navMenu.classList.contains("open")));
$$(".nav-link").forEach((link) => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => { if (event.key === "Escape") setMenu(false); });
document.addEventListener("click", (event) => { if (!event.target.closest(".header")) setMenu(false); });

/* =========================================================
   5. DARK / LIGHT THEME
   ========================================================= */
const themeToggle = $("#themeToggle");

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

// localStorage can be blocked, so wrap it in try/catch
let savedTheme;
try { savedTheme = localStorage.getItem("theme"); } catch (error) { /* ignore */ }
setTheme(savedTheme || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("theme", next); } catch (error) { /* ignore */ }
});

/* =========================================================
   6. SCROLL EFFECTS
   ========================================================= */
const sections = $$("main section");

function onScroll() {
  $("#header").classList.toggle("scrolled", window.scrollY > 10);

  // The active section is the last one that has passed the upper third
  let current = sections[0].id;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= window.innerHeight / 3) current = section.id;
  });
  // At the very bottom, always highlight the last section
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 2) {
    current = sections[sections.length - 1].id;
  }
  $$(".nav-link").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Fade elements in when they appear on screen
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  $$(".reveal").forEach((element) => observer.observe(element));
} else {
  $$(".reveal").forEach((element) => element.classList.add("visible"));
}

/* =========================================================
   7. CONTACT FORM
   ========================================================= */
const form = $("#contactForm");
const formStatus = $("#formStatus");

// Returns an error message, or "" when the field is valid
const rules = {
  name: (value) => (value.length >= 2 ? "" : "Enter your name (at least 2 characters)."),
  email: (value) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "" : "Enter a valid email, like name@example.com."),
  message: (value) => (value.length >= 10 ? "" : "Write at least 10 characters.")
};

function validate(fieldName) {
  const input = form.elements[fieldName];
  const message = rules[fieldName](input.value.trim());
  $(`#${fieldName}Error`).textContent = message;
  input.setAttribute("aria-invalid", Boolean(message));
  return !message;
}

function setStatus(message, isError = false) {
  formStatus.textContent = message;
  formStatus.classList.toggle("is-error", isError);
}

// Re-check a field while the user is fixing it
Object.keys(rules).forEach((fieldName) => {
  form.elements[fieldName].addEventListener("input", () => {
    if (form.elements[fieldName].getAttribute("aria-invalid") === "true") validate(fieldName);
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  setStatus("");

  const results = Object.keys(rules).map(validate); // check every field
  if (results.includes(false)) {
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  const data = new FormData(form);

  // Option A: send directly through a form service
  if (PROFILE.formEndpoint) {
    const button = $("#sendButton");
    button.disabled = true;
    setStatus("Sending...");
    try {
      const response = await fetch(PROFILE.formEndpoint, {
        method: "POST", body: data, headers: { Accept: "application/json" }
      });
      if (!response.ok) throw new Error("Request failed");
      form.reset();
      setStatus("Message sent. Thank you!");
    } catch (error) {
      setStatus("Message not sent. Check your connection or email me directly.", true);
    }
    button.disabled = false;
    return;
  }

  // Option B: open the visitor's email app with the message filled in
  if (!isFilled(PROFILE.email)) {
    setStatus("Your message passed the checks. Add your email in script.js to enable sending.", true);
    return;
  }
  const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
  const body = encodeURIComponent(`${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`);
  window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  setStatus("Opening your email app. Press send there to deliver the message.");
});
