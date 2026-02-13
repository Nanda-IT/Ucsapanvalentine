const NAME = "Viraa"; // 🔥 GANTI NAMA DIA DI SINI 🔥

const bgm = document.getElementById("bgm");
const nameTitle = document.getElementById("nameTitle");
const typingEl = document.querySelector(".typing");
const particles = document.getElementById("particles");

nameTitle.textContent = `Happy Valentine, ${NAME} 💖`;

/* START */
function start() {
  bgm.play().catch(()=>{});
  document.querySelector(".intro").style.display = "none";
  show("s1");
}

function show(id) {
  document.getElementById(id).style.display = "flex";
}

function next(i) {
  document.getElementById(`s${i}`).style.display = "none";
  show(i === 3 ? "final" : `s${i+1}`);
}

/* TYPING */
const text = `Untuk ${NAME}, orang favoritku 💕`;
let idx = 0;
(function type() {
  if (typingEl && idx < text.length) {
    typingEl.textContent += text[idx++];
    setTimeout(type, 90);
  }
})();

/* ANSWER */
function answer() {
  document.querySelector(".choice").style.display = "none";
  document.getElementById("finalText").classList.remove("hidden");
  document.getElementById("saveBtn").classList.remove("hidden");
}

/* PARTICLES */
function createParticle() {
  const span = document.createElement("span");
  span.textContent = ["❤️","💖","💕","💘"][Math.floor(Math.random()*4)];
  span.style.left = Math.random() * 100 + "vw";
  span.style.animationDuration = 4 + Math.random() * 4 + "s";
  particles.appendChild(span);
  setTimeout(() => span.remove(), 8000);
}
setInterval(createParticle, 300);

/* SAVE */
function saveMoment() {
  alert("📸 Screenshot aja ya 😄\nMomen ini spesial buat kamu 💖");
}

/* VIDEO */
document.querySelectorAll("video").forEach(v => {
  v.addEventListener("mouseenter", () => v.play().catch(()=>{}));
  v.addEventListener("mouseleave", () => {
    v.pause();
    v.currentTime = 0;
  });
  v.addEventListener("click", () => {
    v.paused ? v.play().catch(()=>{}) : v.pause();
  });
});
