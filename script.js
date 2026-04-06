document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const id = this.getAttribute("href");
    if (id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const navLinks = document.querySelectorAll(".site-nav a[href^='#']");
const sections = [...navLinks]
  .map((a) => {
    const id = a.getAttribute("href");
    if (id === "#") return null;
    const el = document.querySelector(id);
    return el ? { link: a, section: el } : null;
  })
  .filter(Boolean);

function updateActiveNav() {
  const header = document.querySelector(".site-header");
  const offset = (header?.offsetHeight ?? 72) + 24;
  let current = null;
  for (const { link, section } of sections) {
    const top = section.getBoundingClientRect().top;
    if (top <= offset) current = link;
  }
  navLinks.forEach((l) => l.classList.remove("is-active"));
  if (current) current.classList.add("is-active");
}

let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    updateActiveNav();
    ticking = false;
  });
});

updateActiveNav();
