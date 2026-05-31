export const SURPRISE_CONFIG = {
  herName: "Lucy",
  tagline: "Round two. More games. More us.",
  photos: Array.from({ length: 19 }, (_, i) => {
    const n = String(i + 1).padStart(2, "0");
    return { src: `../images/photo${n}.jpg`, id: i + 1 };
  }),
  quizCaptions: [
    "That smile I never get tired of",
    "Us being perfectly us",
    "A moment I'd rewind forever",
    "You looked unreal here",
    "My favourite person in the frame",
    "Candid queen energy",
    "This one lives in my head rent-free",
    "Proof that we're the main characters",
    "Soft eyes, hard hold on my heart",
    "I'd relive this day on loop",
    "You + me = my happy place",
    "The vibe was immaculate",
    "Caught you being gorgeous again",
    "This memory hits different",
    "Us against the world, always",
    "Still my lock screen worthy shot",
    "The laugh that fixed my whole week",
    "Beautiful chaos, just us",
    "Forever isn't long enough for this one",
  ],
  wheelMessages: [
    "Free hug — redeem anytime ♥",
    "Pick the movie tonight",
    "Breakfast in bed on me",
    "You win — I'm yours",
    "Date night — I plan everything",
    "One wish granted, no questions",
    "Massage duty activated",
    "You're the prize already",
  ],
  audio: [
    "../audio/random/Sonder - Too Fast (Official Music Video) [flzG7QB0Q18].mp3",
    "../audio/random/Tommy Lee - Gyal Yuh Perfect [Jouvert Riddim] Feb 2012 [hpt7hHpzEcU].mp3",
    "../audio/random/Vybz Kartel - Best Friend (Lyric Video) [0RUGWBGiLKg].mp3",
  ],
};
