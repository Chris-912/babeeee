import { SURPRISE_CONFIG } from "../config.js";

export function initWheel(root, onWin) {
  const segments = SURPRISE_CONFIG.photos.slice(0, 8).map((p, i) => ({
    photo: p.src,
    message: SURPRISE_CONFIG.wheelMessages[i % SURPRISE_CONFIG.wheelMessages.length],
  }));

  let spinning = false;
  let rotation = 0;

  root.innerHTML = `
    <div class="game-head">
      <button type="button" class="btn-ghost" data-back>← Back to games</button>
      <h2>Love Wheel</h2>
      <p>Spin — land on a photo &amp; win a prize for you</p>
    </div>
    <div class="wheel-wrap">
      <div class="wheel-pointer">▼</div>
      <canvas id="wheelCanvas" width="320" height="320"></canvas>
      <button type="button" class="btn-spin" id="btnSpin">Spin the wheel ✨</button>
      <div class="wheel-result" id="wheelResult"></div>
    </div>
  `;

  const canvas = root.querySelector("#wheelCanvas");
  const ctx = canvas.getContext("2d");
  const resultEl = root.querySelector("#wheelResult");
  const n = segments.length;
  const slice = (Math.PI * 2) / n;
  const images = segments.map((s) => {
    const img = new Image();
    img.src = s.photo;
    return img;
  });

  function drawWheel(angle) {
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const r = cx - 6;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < n; i++) {
      const start = angle + i * slice;
      const end = start + slice;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, end);
      ctx.closePath();
      ctx.fillStyle = i % 2 ? "#034694" : "#ff5b89";
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.35)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + slice / 2);
      ctx.beginPath();
      ctx.arc(r * 0.62, 0, 22, 0, Math.PI * 2);
      ctx.clip();
      const img = images[i];
      if (img.complete && img.naturalWidth) {
        ctx.drawImage(img, r * 0.62 - 22, -22, 44, 44);
      }
      ctx.restore();
    }

    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.font = "16px serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#034694";
    ctx.fillText("♥", cx, cy + 1);
  }

  function spin() {
    if (spinning) return;
    spinning = true;
    resultEl.textContent = "";
    const extra = 4 + Math.floor(Math.random() * 3);
    const targetIdx = Math.floor(Math.random() * n);
    const targetAngle =
      extra * Math.PI * 2 - targetIdx * slice - slice / 2 - Math.PI / 2;
    const start = rotation;
    const delta = targetAngle - (start % (Math.PI * 2)) + extra * Math.PI * 2;
    const duration = 4200;
    const t0 = performance.now();

    function frame(now) {
      const t = Math.min(1, (now - t0) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      rotation = start + delta * ease;
      drawWheel(rotation);
      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        spinning = false;
        const seg = segments[targetIdx];
        resultEl.innerHTML = `
          <img src="${seg.photo}" alt="" class="wheel-prize-photo" />
          <p class="wheel-prize-msg">${seg.message}</p>
        `;
        onWin("Spin complete — your prize is waiting! 🎁", true);
      }
    }
    requestAnimationFrame(frame);
  }

  Promise.all(
    images.map(
      (img) =>
        new Promise((res) => {
          if (img.complete) res();
          else img.onload = res;
        })
    )
  ).then(() => drawWheel(0));

  root.querySelector("#btnSpin").addEventListener("click", spin);
  root.querySelector("[data-back]").addEventListener("click", () => {
    root.dispatchEvent(new CustomEvent("surprise:back"));
  });
}
