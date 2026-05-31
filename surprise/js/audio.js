import { SURPRISE_CONFIG } from "./config.js";

export class SurpriseAudio {
  constructor() {
    this.tracks = SURPRISE_CONFIG.audio;
    this.index = 0;
    this.audio = new Audio();
    this.audio.volume = 0.45;
    this.onLabel = null;
    this.audio.addEventListener("ended", () => this.next());
  }

  encodePath(path) {
    return path
      .split("/")
      .map((part, i) => (i === 0 || part === ".." ? part : encodeURIComponent(part)))
      .join("/");
  }

  trackName(path) {
    return decodeURIComponent(path.split("/").pop()).replace(/\.mp3$/i, "");
  }

  setLabelCallback(fn) {
    this.onLabel = fn;
  }

  label(text) {
    if (this.onLabel) this.onLabel(text);
  }

  async play() {
    if (!this.tracks.length) return;
    const src = this.tracks[this.index % this.tracks.length];
    try {
      this.audio.src = this.encodePath(src);
      this.audio.loop = false;
      await this.audio.play();
      this.label(`♪ ${this.trackName(src)}`);
    } catch {
      this.label("Tap anywhere for music");
    }
  }

  async next() {
    this.index = (this.index + 1) % this.tracks.length;
    await this.play();
  }

  toggleMute() {
    this.audio.muted = !this.audio.muted;
    return this.audio.muted;
  }

  resumeFromGesture() {
    if (this.audio.paused) this.play();
  }
}
