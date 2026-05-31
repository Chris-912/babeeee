import { SURPRISE_CONFIG } from "../config.js";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function initMemory(root, onWin) {
  const pairCount = 8;
  const picks = shuffle(SURPRISE_CONFIG.photos).slice(0, pairCount);
  const deck = shuffle(
    picks.flatMap((p, i) => [
      { key: `a-${i}`, src: p.src },
      { key: `b-${i}`, src: p.src },
    ])
  );

  let flipped = [];
  let matched = 0;
  let locked = false;

  root.innerHTML = `
    <div class="game-head">
      <button type="button" class="btn-ghost" data-back>← Back to games</button>
      <h2>Memory Match</h2>
      <p>Flip the cards — find all ${pairCount} pairs of us</p>
      <div class="game-score">Pairs: <span id="memScore">0</span> / ${pairCount}</div>
    </div>
    <div class="memory-grid" id="memGrid"></div>
  `;

  const grid = root.querySelector("#memGrid");
  const scoreEl = root.querySelector("#memScore");

  deck.forEach((card, idx) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "memory-card";
    el.dataset.key = card.key;
    el.dataset.idx = String(idx);
    el.innerHTML = `
      <span class="memory-back">♥</span>
      <img src="${card.src}" alt="" loading="lazy" />
    `;
    el.addEventListener("click", () => flip(el));
    grid.appendChild(el);
  });

  function flip(el) {
    if (locked || el.classList.contains("is-flipped") || el.classList.contains("is-matched")) return;
    el.classList.add("is-flipped");
    flipped.push(el);

    if (flipped.length === 2) {
      locked = true;
      const [a, b] = flipped;
      if (a.dataset.key.split("-")[1] === b.dataset.key.split("-")[1]) {
        a.classList.add("is-matched");
        b.classList.add("is-matched");
        matched++;
        scoreEl.textContent = String(matched);
        flipped = [];
        locked = false;
        if (matched === pairCount) {
          setTimeout(() => onWin("You matched every memory — genius! 🎉"), 400);
        }
      } else {
        setTimeout(() => {
          a.classList.remove("is-flipped");
          b.classList.remove("is-flipped");
          flipped = [];
          locked = false;
        }, 900);
      }
    }
  }

  root.querySelector("[data-back]").addEventListener("click", () => {
    root.dispatchEvent(new CustomEvent("surprise:back"));
  });
}
