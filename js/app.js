/* ============================================================================
   منطق اصلی صفحه، اتصال config.js و انیمیشن‌های ScrollTrigger
   ============================================================================ */

import { NIVAD_CONFIG } from "../config.js";
import { playGlowHorizon } from "./hero-horizon.js";
import { initHologram3D } from "./scene-3d.js";

let currentLaptopIdx = 0;
let laptopSceneState = null;

function showToast(msg) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2800);
}

function applyInitialConfig() {
  document.getElementById("nav-brand-name").textContent = NIVAD_CONFIG.brandName;
  document.getElementById("outro-brand-name").textContent = NIVAD_CONFIG.brandName;
  document.getElementById("hero-title").textContent = NIVAD_CONFIG.heroHeadline;
  document.getElementById("hero-subtitle").textContent = NIVAD_CONFIG.heroSubtitle;
  document.getElementById("cfg-brand").value = NIVAD_CONFIG.brandName;
  document.getElementById("cfg-headline").value = NIVAD_CONFIG.heroHeadline;
  document.getElementById("cfg-horizon-variant").value = NIVAD_CONFIG.horizonVariant;

  const root = document.documentElement.style;
  root.setProperty("--accent-cyan", NIVAD_CONFIG.colors.cyan);
  root.setProperty("--accent-violet", NIVAD_CONFIG.colors.violet);
  root.setProperty("--accent-indigo", NIVAD_CONFIG.colors.indigo);
  if (NIVAD_CONFIG.colors.amber) root.setProperty("--accent-amber", NIVAD_CONFIG.colors.amber);
}

function renderReviews() {
  const list = document.getElementById("review-list");
  list.innerHTML = NIVAD_CONFIG.reviews
    .map(
      (r) => `
      <div class="review-item">
        <div class="review-avatar">${r.initial}</div>
        <div style="flex:1;">
          <div class="review-meta">
            <strong>${r.name}</strong>
            <span class="review-tag">${r.tag}</span>
          </div>
          <p>${r.text}</p>
        </div>
      </div>`
    )
    .join("");
}

function selectLaptop(index) {
  currentLaptopIdx = index;
  const laptop = NIVAD_CONFIG.laptops[index];

  document.querySelectorAll(".model-tab-btn").forEach((b, i) => b.classList.toggle("active", i === index));
  document.querySelectorAll(".slider-dot").forEach((d, i) => d.classList.toggle("active", i === index));

  document.getElementById("url-slug").textContent = laptop.id;
  document.getElementById("laptop-badge").textContent = laptop.badge;
  document.getElementById("laptop-name").textContent = laptop.name;
  document.getElementById("laptop-desc").textContent = laptop.desc;
  document.getElementById("laptop-price").textContent = laptop.price;

  document.getElementById("laptop-specs-grid").innerHTML = laptop.specs
    .map(
      (s) => `
      <div class="spec-mini-card">
        <small>${s.label}</small>
        <strong>${s.value}</strong>
      </div>`
    )
    .join("");

  document.getElementById("bench-model-pill").textContent = laptop.tabLabel;
  const benchList = document.getElementById("bench-list");
  benchList.innerHTML = laptop.benchmarks
    .map(
      (b) => `
      <div>
        <div class="bench-row-top">
          <span>${b.label}</span>
          <strong style="color:var(--accent-cyan);">${b.score}%</strong>
        </div>
        <div class="bench-track">
          <div class="bench-fill" data-target="${b.score}"></div>
        </div>
      </div>`
    )
    .join("");

  requestAnimationFrame(() => {
    benchList.querySelectorAll(".bench-fill").forEach((bar) => {
      bar.style.width = bar.dataset.target + "%";
    });
  });

  const circumference = 264;
  const offset = circumference - (circumference * laptop.donut) / 100;
  document.getElementById("donut-progress").setAttribute("stroke-dashoffset", String(offset));
  document.getElementById("donut-value").textContent = laptop.donut + "٪";
  document.getElementById("terminal-spec").innerHTML = laptop.terminal.replace(/\n/g, "<br />");
  document.getElementById("chart-line-path").setAttribute("d", laptop.curve);
  document.getElementById("chart-area-path").setAttribute("d", laptop.curve + " L320,110 L0,110 Z");

  if (laptopSceneState) laptopSceneState.updateLaptop(laptop);
}

function initModelControls() {
  const tabs = document.getElementById("model-tabs");
  const dots = document.getElementById("slider-dots");

  tabs.innerHTML = NIVAD_CONFIG.laptops
    .map((l, i) => `<button type="button" class="model-tab-btn ${i === 0 ? "active" : ""}" data-idx="${i}">${l.tabLabel}</button>`)
    .join("");

  dots.innerHTML = NIVAD_CONFIG.laptops
    .map((l, i) => `<button type="button" class="slider-dot ${i === 0 ? "active" : ""}" data-idx="${i}" aria-label="${l.tabLabel}"></button>`)
    .join("");

  tabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".model-tab-btn");
    if (btn) selectLaptop(Number(btn.dataset.idx));
  });

  dots.addEventListener("click", (e) => {
    const dot = e.target.closest(".slider-dot");
    if (dot) selectLaptop(Number(dot.dataset.idx));
  });
}

function initCustomizerAndModal() {
  const drawer = document.getElementById("customizer-drawer");
  const modal = document.getElementById("order-modal");

  document.getElementById("open-customizer-btn").addEventListener("click", () => drawer.classList.add("open"));
  document.getElementById("close-customizer-btn").addEventListener("click", () => drawer.classList.remove("open"));

  document.getElementById("theme-swatches").addEventListener("click", (e) => {
    const btn = e.target.closest(".swatch-btn");
    if (!btn) return;
    document.querySelectorAll(".swatch-btn").forEach((s) => s.classList.remove("active"));
    btn.classList.add("active");
    NIVAD_CONFIG.colors.cyan = btn.dataset.cyan;
    NIVAD_CONFIG.colors.violet = btn.dataset.violet;
    NIVAD_CONFIG.colors.indigo = btn.dataset.indigo;
    document.documentElement.style.setProperty("--accent-cyan", btn.dataset.cyan);
    document.documentElement.style.setProperty("--accent-violet", btn.dataset.violet);
    document.documentElement.style.setProperty("--accent-indigo", btn.dataset.indigo);
  });

  document.getElementById("apply-replay-btn").addEventListener("click", () => {
    const newBrand = document.getElementById("cfg-brand").value.trim() || "نیواد دیجیتال";
    const newHeadline = document.getElementById("cfg-headline").value.trim() || NIVAD_CONFIG.heroHeadline;
    const newVariant = document.getElementById("cfg-horizon-variant").value;

    NIVAD_CONFIG.brandName = newBrand;
    NIVAD_CONFIG.heroHeadline = newHeadline;
    NIVAD_CONFIG.horizonVariant = newVariant;

    document.getElementById("nav-brand-name").textContent = newBrand;
    document.getElementById("outro-brand-name").textContent = newBrand;
    document.getElementById("hero-title").textContent = newHeadline;

    drawer.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => playGlowHorizon(newVariant), 250);
    showToast("تغییرات اعمال و افکت هیرو بازپخش شد");
  });

  document.getElementById("copy-config-btn").addEventListener("click", () => {
    const text = "export const NIVAD_CONFIG = " + JSON.stringify(NIVAD_CONFIG, null, 2) + ";";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast("کد config.js کپی شد!"));
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast("کد config.js کپی شد!");
    }
  });

  const openOrder = () => {
    document.getElementById("order-model").value = NIVAD_CONFIG.laptops[currentLaptopIdx].name;
    modal.classList.add("open");
  };

  document.getElementById("nav-order-btn").addEventListener("click", openOrder);
  document.getElementById("order-selected-btn").addEventListener("click", openOrder);
  document.getElementById("footer-order-btn").addEventListener("click", openOrder);
  document.getElementById("close-modal-btn").addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });

  document.getElementById("order-form").addEventListener("submit", (e) => {
    e.preventDefault();
    modal.classList.remove("open");
    e.target.reset();
    showToast("درخواست مشاوره شما در نیواد دیجیتال ثبت شد!");
  });
}


function initLaptopShowcase() {
  const stage = document.getElementById("laptop-stage");
  const photo = document.getElementById("laptop-photo");
  const aura = document.getElementById("laptop-aura");
  const gsap = window.gsap;
  if (!stage || !photo || !gsap) return null;

  gsap.to(photo, { y: -10, duration: 2.6, repeat: -1, yoyo: true, ease: "sine.inOut" });

  stage.addEventListener("mousemove", (e) => {
    const rect = stage.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(photo, { rotationY: nx * 16, rotationX: -ny * 12, duration: 0.45, ease: "power2.out" });
  });
  stage.addEventListener("mouseleave", () => {
    gsap.to(photo, { rotationY: 0, rotationX: 0, duration: 0.7, ease: "power3.out" });
  });

  return {
    updateLaptop(laptop) {
      if (aura) aura.style.background = `radial-gradient(circle, ${laptop.screenAccent}55 0%, transparent 70%)`;
      gsap.killTweensOf(photo, "opacity,scale,filter");
      gsap.fromTo(
        photo,
        { opacity: 0.2, scale: 0.93, filter: "blur(6px)" },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.65,
          ease: "expo.out",
          onStart: () => {
            photo.src = laptop.image;
            photo.alt = laptop.name;
          }
        }
      );
    }
  };
}

function initScrollAnimations() {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);

  ScrollTrigger.create({
    trigger: "#hero",
    start: "top 65%",
    end: "bottom 35%",
    onEnterBack: () => playGlowHorizon(NIVAD_CONFIG.horizonVariant)
  });

  gsap.utils.toArray(".reveal-up").forEach((el) => {
    gsap.from(el, {
      y: 36,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 86%", once: true }
    });
  });
}

window.addEventListener("DOMContentLoaded", () => {
  applyInitialConfig();
  initModelControls();
  renderReviews();
  initCustomizerAndModal();
  laptopSceneState = initLaptopShowcase();
  initHologram3D();
  selectLaptop(0);
  initScrollAnimations();
  requestAnimationFrame(() => playGlowHorizon(NIVAD_CONFIG.horizonVariant));
});
