// Change this to the owner's WhatsApp number: country code + number, digits only
const WHATSAPP_NUMBER = "919432084623";

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector(".nav nav");
menuBtn.addEventListener("click", () => {
  menuBtn.setAttribute("aria-expanded", menu.classList.toggle("open"));
});
menu.addEventListener("click", () => {
  menu.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", "false");
});

// Gallery and full-size view
const lightbox = document.getElementById("lightbox");
document.querySelectorAll(".shot").forEach(shot => {
  shot.style.backgroundImage = `url('${shot.dataset.src}')`;
  shot.addEventListener("click", () => {
    const img = lightbox.querySelector("img");
    img.src = shot.dataset.src;
    img.alt = shot.getAttribute("aria-label");
    lightbox.showModal();
  });
});

// Booking form
const form = document.getElementById("enquiry");
const { checkin, checkout } = form.elements;
const toISO = d => new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);

checkin.min = toISO(new Date());
checkout.min = toISO(new Date(Date.now() + 86400000));
checkin.addEventListener("change", () => {
  if (!checkin.value) return;
  const next = new Date(checkin.value);
  next.setUTCDate(next.getUTCDate() + 1);
  checkout.min = next.toISOString().slice(0, 10);
});

form.addEventListener("submit", e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const text = `Booking enquiry
Name: ${d.name}
Check-in: ${d.checkin}
Check-out: ${d.checkout}
Guests: ${d.guests}
Message: ${d.message || "-"}`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

document.getElementById("year").textContent = new Date().getFullYear();

// Animations (skipped if the visitor has asked for reduced motion)
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  // Mountain layers move at different speeds while scrolling
  const layers = [[".far", 0.15], [".mid", 0.08], [".near", 0]];
  addEventListener("scroll", () => {
    const y = Math.min(scrollY, innerHeight);
    layers.forEach(([sel, speed]) =>
      document.querySelector(sel).style.setProperty("--shift", `${y * speed}px`));
  }, { passive: true });

  // Fade sections in as they appear
  const watcher = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("show");
      watcher.unobserve(entry.target);
    });
  }, { threshold: 0.1 });
  document.querySelectorAll("main section:not(.hero)").forEach(el => {
    el.classList.add("reveal");
    watcher.observe(el);
  });
}






const routeBtn = document.getElementById("routeBtn");
const routeInfo = document.getElementById("routeInfo");

routeBtn.addEventListener("click", () => {
  const open = routeInfo.hidden;
  routeInfo.hidden = !open;
  routeBtn.setAttribute("aria-expanded", open);
  routeBtn.textContent = open ? "Hide directions" : "How to reach";
});