// Small interactions that make the page feel personal and playful.
const sections = [...document.querySelectorAll(".screen")];
function goTo(id) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ behavior: "smooth", block: "start" });
}
document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => goTo(button.dataset.next));
});

// Reveal the sweet note on each card.
document.querySelectorAll(".love-card").forEach(card => {
  card.addEventListener("click", () => card.classList.toggle("open"));
});

// A playful answer game.
const response = document.getElementById("gameResponse");
const continueButton = document.getElementById("gameContinue");
document.getElementById("yesBtn").addEventListener("click", () => {
  response.textContent = "Okay, I'll keep trying to make you smile 🥺❤️";
  response.classList.remove("hidden");
  continueButton.classList.remove("hidden");
  burstHearts(12);
});
document.getElementById("lessBtn").addEventListener("click", () => {
  response.textContent = "I'll take that tiny smile as a little hope. Sending you a big hug! 💗";
  continueButton.classList.remove("hidden");
  burstHearts(24);
});

// Envelope opens the letter and reveals the final button.
const envelope = document.getElementById("envelope");
const letterPaper = document.getElementById("letterPaper");
const restartButton = document.getElementById("restartBtn");
envelope.addEventListener("click", () => {
  envelope.classList.add("open");
  document.getElementById("envelopeHint").textContent = "A little note, written just for you ♡";
  window.setTimeout(() => {
    letterPaper.classList.add("show");
    restartButton.classList.remove("hidden");
  }, 650);
});

restartButton.addEventListener("click", () => {
  document.getElementById("finale").classList.add("show");
  document.getElementById("finale").setAttribute("aria-hidden", "false");
  launchConfetti();
});
document.getElementById("closeFinale").addEventListener("click", () => {
  document.getElementById("finale").classList.remove("show");
  document.getElementById("finale").setAttribute("aria-hidden", "true");
});

// Create a little floating heart burst without needing image assets.
function burstHearts(count) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.textContent = ["♥", "♡", "💗"][i % 3];
    heart.style.cssText = `position:fixed;left:${35 + Math.random() * 30}%;top:${48 + Math.random() * 12}%;z-index:40;color:#e58db4;font-size:${14 + Math.random() * 24}px;pointer-events:none;animation:heartFloat ${1.2 + Math.random()}s ease-out forwards`;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2400);
  }
}
const floatStyle = document.createElement("style");
floatStyle.textContent = "@keyframes heartFloat{to{transform:translate(" + "var(--dx, 40px)" + ",-130px) scale(.3);opacity:0}}";
document.head.appendChild(floatStyle);

function launchConfetti() {
  const layer = document.getElementById("confettiLayer");
  layer.innerHTML = "";
  const bits = ["💗", "♡", "✿", "✨", "💕", "♥"];
  for (let i = 0; i < 85; i++) {
    const bit = document.createElement("span");
    bit.className = "confetti";
    bit.textContent = bits[Math.floor(Math.random() * bits.length)];
    bit.style.left = Math.random() * 100 + "%";
    bit.style.animationDuration = (2.5 + Math.random() * 3) + "s";
    bit.style.animationDelay = Math.random() * 1.2 + "s";
    bit.style.fontSize = (14 + Math.random() * 20) + "px";
    layer.appendChild(bit);
  }
}

// Music is deliberately started only after a user gesture.
// Put a royalty-free file named music.mp3 next to these files.
const music = document.getElementById("loveMusic");
const musicToggle = document.getElementById("musicToggle");
let musicStarted = false;
musicToggle.addEventListener("click", async () => {
  if (!music.paused) {
    music.pause();
    musicToggle.innerHTML = "♫ <span>Music off</span>";
    return;
  }
  try {
    await music.play();
    musicStarted = true;
    musicToggle.innerHTML = "♫ <span>Music on</span>";
  } catch (error) {
    musicToggle.innerHTML = "♫ <span>Add music.mp3</span>";
  }
});

// Gentle cursor glow on desktop.
const glow = document.querySelector(".cursor-glow");
window.addEventListener("pointermove", event => {
  glow.style.left = event.clientX + "px";
  glow.style.top = event.clientY + "px";
});

// Decorative floating hearts drift in the background.
function addAmbientHeart() {
  const heart = document.createElement("span");
  heart.textContent = Math.random() > .5 ? "♡" : "♥";
  heart.style.cssText = `position:fixed;z-index:0;pointer-events:none;left:${Math.random()*100}%;bottom:-30px;color:rgba(220,139,177,${.18+Math.random()*.28});font-size:${12+Math.random()*20}px;animation:ambientFloat ${8+Math.random()*8}s linear forwards`;
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 17000);
}
const ambientStyle = document.createElement("style");
ambientStyle.textContent = "@keyframes ambientFloat{to{transform:translateY(-115vh) rotate(35deg);opacity:0}}";
document.head.appendChild(ambientStyle);
setInterval(addAmbientHeart, 850);
