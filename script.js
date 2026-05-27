const chapters = [
  ["01", "Dar Chouafa", "Le narrateur adulte revient à l'enfance. Sidi Mohammed observe Dar Chouafa, ses voisines, le Msid et sa boîte de petits trésors.", "Cour intérieure, zellige bleu, enfant près d'une boîte lumineuse."],
  ["02", "Le sanctuaire", "La mère emmène l'enfant visiter un sanctuaire. Croyances populaires, peur et spiritualité nourrissent la mémoire.", "Bougies, fumée d'encens, silhouettes féminines."],
  ["03", "La dispute", "Dar Chouafa devient un théâtre de voix, de querelles et de gestes quotidiens que l'enfant transforme en images.", "Terrasse, linge suspendu, patio sonore."],
  ["04", "Lalla Aïcha", "La visite chez Lalla Aïcha révèle la solidarité féminine et les intérieurs de la médina.", "Salon marocain, thé, broderies dorées."],
  ["05", "Le printemps", "La saison apporte couleurs, odeurs et lumière. La ville semble respirer avec l'enfant.", "Ruelle fleurie, ciel clair, lanternes."],
  ["06", "Le Msid", "L'école coranique impose discipline, fatigue et apprentissage. Le regard enfantin reste fragile.", "Tablettes coraniques, encre, claustra."],
  ["07", "Le souk", "Le père va au souk. Une perte d'argent rend la stabilité familiale incertaine.", "Souk dense, laine, pièces, foule."],
  ["08", "La pauvreté", "Le manque d'argent change l'atmosphère de la maison. La dignité familiale devient centrale.", "Lampe basse, silence, mère pensive."],
  ["09", "Le départ du père", "Abdeslam part travailler comme moissonneur. L'enfant découvre l'attente et l'inquiétude.", "Porte de ville à l'aube, silhouette du père."],
  ["10", "Les visites", "Lalla Zoubida cherche soutien et réconfort dans le réseau social de la médina.", "Portes, patios, mains qui se serrent."],
  ["11", "L'attente", "Sidi Mohammed se réfugie dans sa boîte à merveilles, où les objets deviennent presque vivants.", "Billes, coquillages, fils de lumière violette."],
  ["12", "Le retour", "Le père revient et l'équilibre familial se rétablit. La mémoire garde la tendresse de l'enfance.", "Porte ouverte, lumière chaude, boîte refermée."]
];

const characters = [
  ["Sidi Mohammed", "Narrateur enfant, solitaire, sensible et protégé par son imaginaire."],
  ["Lalla Zoubida", "Mère expressive, fière, inquiète et attachée à son foyer."],
  ["Abdeslam", "Père travailleur, digne, silencieux et protecteur."],
  ["Lalla Kenza", "Voyante de Dar Chouafa, présence spirituelle et mystérieuse."],
  ["Rahma", "Voisine qui anime le quotidien par ses disputes et ses émotions."],
  ["Zineb", "Enfant du voisinage, figure de la vie quotidienne."]
];

const themes = [
  ["Enfance", "Le roman reconstruit le monde depuis la perception d'un enfant.", 82],
  ["Pauvreté", "La précarité façonne les relations, les silences et les décisions.", 72],
  ["Spiritualité", "Sanctuaires, voyance et croyances populaires nourrissent l'atmosphère.", 76],
  ["Traditions", "Msid, hammam, visites et souk ancrent le récit dans la culture marocaine.", 88],
  ["Imagination", "La boîte transforme des objets ordinaires en refuge magique.", 95]
];

const loader = document.querySelector("[data-loader]");
const menuButton = document.querySelector("[data-menu]");
const nav = document.querySelector("[data-nav]");
const cursorLight = document.querySelector("[data-cursor-light]");
const canvas = document.querySelector("[data-particles]");
const ctx = canvas.getContext("2d");
const soundButton = document.querySelector("[data-sound]");

window.addEventListener("load", () => {
  setTimeout(() => loader.classList.add("hidden"), 850);
});

menuButton.addEventListener("click", () => {
  const open = document.body.classList.toggle("menu-open");
  menuButton.setAttribute("aria-expanded", String(open));
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    document.body.classList.remove("menu-open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

window.addEventListener("mousemove", (event) => {
  cursorLight.style.left = `${event.clientX}px`;
  cursorLight.style.top = `${event.clientY}px`;
});

function renderChapters() {
  const list = document.querySelector("[data-chapters]");
  list.innerHTML = chapters
    .map(
      ([id, title, summary, visual]) => `
        <article class="chapter-card reveal" data-tilt>
          <div class="chapter-visual">
            <span>CHAPITRE ${id}</span>
          </div>
          <div class="chapter-content">
            <span>Chapter ${id}</span>
            <h3>${title}</h3>
            <p>${summary}</p>
            <p><strong>AI illustration:</strong> ${visual}</p>
            <div class="chapter-actions">
              <button class="small-btn" data-read="${summary}">Voice narration</button>
              <a class="small-btn" href="#videos">Video slot</a>
            </div>
          </div>
        </article>
      `
    )
    .join("");
}

function renderCharacters() {
  const grid = document.querySelector("[data-characters]");
  grid.innerHTML = characters
    .map(
      ([name, desc]) => `
        <article class="character-card reveal" data-tilt>
          <div class="avatar-dot"></div>
          <span>Personnage</span>
          <h3>${name}</h3>
          <p>${desc}</p>
        </article>
      `
    )
    .join("");
}

function renderThemes() {
  const grid = document.querySelector("[data-themes]");
  grid.innerHTML = themes
    .map(
      ([name, desc, value]) => `
        <article class="theme-card reveal">
          <div class="theme-meter"><div style="width:${value}%"></div></div>
          <h3>${name}</h3>
          <p>${desc}</p>
        </article>
      `
    )
    .join("");
}

function renderVideos() {
  const rail = document.querySelector("[data-videos]");
  rail.innerHTML = chapters
    .map(
      ([id, title]) => `
        <article class="video-card reveal" data-tilt>
          <div class="video-preview"></div>
          <div>
            <span>Episode ${id}</span>
            <h3>${title}</h3>
            <p>Placeholder vidéo cinématique avec sous-titres: videos/chapter-${id}.mp4</p>
          </div>
        </article>
      `
    )
    .join("");
}

renderChapters();
renderCharacters();
renderThemes();
renderVideos();

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-read]");
  if (!button) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(button.dataset.read);
  utterance.lang = "fr-FR";
  utterance.rate = 0.92;
  speechSynthesis.speak(utterance);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.13 }
);

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

document.querySelectorAll("[data-tilt]").forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

let audioContext;
let oscillator;
let gain;

soundButton.addEventListener("click", async () => {
  if (audioContext) {
    oscillator.stop();
    audioContext.close();
    audioContext = null;
    soundButton.textContent = "Ambiance sonore";
    return;
  }

  audioContext = new AudioContext();
  oscillator = audioContext.createOscillator();
  gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = 110;
  gain.gain.value = 0.025;
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  soundButton.textContent = "Couper l'ambiance";
});

let width;
let height;
let particles = [];

function resizeCanvas() {
  width = canvas.width = window.innerWidth * devicePixelRatio;
  height = canvas.height = window.innerHeight * devicePixelRatio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  particles = Array.from({ length: Math.min(130, Math.floor(window.innerWidth / 9)) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: (Math.random() * 1.7 + 0.5) * devicePixelRatio,
    vx: (Math.random() - 0.5) * 0.22 * devicePixelRatio,
    vy: (Math.random() * 0.32 + 0.08) * devicePixelRatio
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(245, 168, 75, 0.62)";
  particles.forEach((p) => {
    p.x += p.vx;
    p.y -= p.vy;
    if (p.y < -10) p.y = height + 10;
    if (p.x < -10) p.x = width + 10;
    if (p.x > width + 10) p.x = -10;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(drawParticles);
}

resizeCanvas();
drawParticles();
window.addEventListener("resize", resizeCanvas);
