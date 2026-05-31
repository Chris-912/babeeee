import { SurpriseAudio } from "./audio.js";
import { SURPRISE_CONFIG } from "./config.js";
import { initMemory } from "./games/memory.js";
import { initQuiz } from "./games/quiz.js";
import { initWheel } from "./games/wheel.js";

const audio = new SurpriseAudio();
const $ = (sel) => document.querySelector(sel);

function confetti() {
  const colors = ["#ff5b89", "#034694", "#c9a227", "#fff", "#ffb3c9"];
  for (let i = 0; i < 80; i++) {
    const el = document.createElement("div");
    el.className = "confetti-bit";
    el.style.left = `${Math.random() * 100}%`;
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    el.style.animationDelay = `${Math.random() * 0.4}s`;
    el.style.setProperty("--drift", `${(Math.random() - 0.5) * 120}px`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }
}

function showToast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(showToast._id);
  showToast._id = setTimeout(() => t.classList.remove("show"), 3200);
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("is-active"));
  $(`#${id}`)?.classList.add("is-active");
}

function showHub() {
  showScreen("screenHub");
  $("#gameMount").innerHTML = "";
}

function launchGame(name) {
  showScreen("screenGame");
  const mount = $("#gameMount");
  mount.innerHTML = "";

  const onWin = (msg, quiet) => {
    if (!quiet) confetti();
    showToast(msg);
  };

  mount.addEventListener(
    "surprise:back",
    () => showHub(),
    { once: true }
  );

  if (name === "memory") initMemory(mount, onWin);
  else if (name === "quiz") initQuiz(mount, onWin);
  else if (name === "wheel") initWheel(mount, onWin);
}

function buildStars() {
  const layer = $("#starLayer");
  if (!layer) return;
  for (let i = 0; i < 60; i++) {
    const s = document.createElement("span");
    s.className = "star";
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 100}%`;
    s.style.animationDelay = `${Math.random() * 4}s`;
    s.style.opacity = `${0.2 + Math.random() * 0.6}`;
    layer.appendChild(s);
  }
}

function bindEvents() {
  $("#btnEnter")?.addEventListener("click", () => {
    showScreen("screenHub");
    audio.resumeFromGesture();
  });

  document.querySelectorAll("[data-game]").forEach((btn) => {
    btn.addEventListener("click", () => launchGame(btn.dataset.game));
  });

  $("#btnMute")?.addEventListener("click", () => {
    const muted = audio.toggleMute();
    $("#btnMute").textContent = muted ? "🔇" : "🔊";
  });

  document.addEventListener("click", () => audio.resumeFromGesture(), { once: true });
}

async function init() {
  buildStars();
  $("#heroName").textContent = SURPRISE_CONFIG.herName;
  $("#heroTag").textContent = SURPRISE_CONFIG.tagline;

  audio.setLabelCallback((t) => {
    const el = $("#musicLabel");
    if (el) el.textContent = t;
  });

  bindEvents();
  await audio.play();
}

init();
