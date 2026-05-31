import { SURPRISE_CONFIG } from "../config.js";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function initQuiz(root, onWin) {
  const total = 5;
  let round = 0;
  let correct = 0;
  const used = new Set();

  root.innerHTML = `
    <div class="game-head">
      <button type="button" class="btn-ghost" data-back>← Back to games</button>
      <h2>Guess the Memory</h2>
      <p>Which caption matches this photo?</p>
      <div class="game-score">Score: <span id="quizScore">0</span> / ${total}</div>
    </div>
    <div class="quiz-stage" id="quizStage"></div>
  `;

  const stage = root.querySelector("#quizStage");
  const scoreEl = root.querySelector("#quizScore");

  function nextRound() {
    if (round >= total) {
      onWin(`Quiz complete — ${correct}/${total} right! You're unbeatable 💙`);
      return;
    }

    let photoIdx;
    do {
      photoIdx = Math.floor(Math.random() * SURPRISE_CONFIG.photos.length);
    } while (used.has(photoIdx) && used.size < SURPRISE_CONFIG.photos.length);
    used.add(photoIdx);

    const photo = SURPRISE_CONFIG.photos[photoIdx];
    const rightCaption = SURPRISE_CONFIG.quizCaptions[photoIdx];
    const wrong = shuffle(
      SURPRISE_CONFIG.quizCaptions.filter((_, i) => i !== photoIdx)
    ).slice(0, 3);
    const options = shuffle([rightCaption, ...wrong]);

    stage.innerHTML = `
      <div class="quiz-photo-wrap">
        <img src="${photo.src}" alt="Memory photo" class="quiz-photo" />
      </div>
      <p class="quiz-prompt">Round ${round + 1} of ${total} — pick the right vibe:</p>
      <div class="quiz-options">
        ${options
          .map(
            (opt) =>
              `<button type="button" class="quiz-opt" data-answer="${opt === rightCaption ? "1" : "0"}">${opt}</button>`
          )
          .join("")}
      </div>
      <p class="quiz-feedback" id="quizFeedback"></p>
    `;

    stage.querySelectorAll(".quiz-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (stage.dataset.locked) return;
        stage.dataset.locked = "1";
        const ok = btn.dataset.answer === "1";
        btn.classList.add(ok ? "is-correct" : "is-wrong");
        if (ok) {
          correct++;
          scoreEl.textContent = String(correct);
          stage.querySelector("#quizFeedback").textContent = "Yes! You know us too well ♥";
        } else {
          stage.querySelector("#quizFeedback").textContent = `Close — it was: "${rightCaption}"`;
          stage.querySelector('[data-answer="1"]')?.classList.add("is-correct");
        }
        round++;
        setTimeout(() => {
          stage.dataset.locked = "";
          nextRound();
        }, 1600);
      });
    });
  }

  root.querySelector("[data-back]").addEventListener("click", () => {
    root.dispatchEvent(new CustomEvent("surprise:back"));
  });

  nextRound();
}
