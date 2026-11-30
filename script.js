/* =========================================================
   PENGATURAN: ubah teks, nama, lirik, dan daftar foto di sini
   ========================================================= */
const CONFIG = {
  eyebrow: "Sebuah surat kecil",
  to: "Untukmu",
  from: "dari aku",
  song: { title: "Slide Away", artist: "Oasis" },

  lyric: [
    "Sekarang kau milikku",
    "Kita akan menemukan cara",
    "Mengejar matahari",
    "Biarkan aku menjadi orang yang bersinar bersamamu",
    "Di pagi hari kita tidak tahu harus berbuat apa"
  ].join("\n"),
  lyricCredit: "— Oasis, Slide Away",

  opening: [
    "Aku berterima kasih karena kamu telah hadir di hidupku. Kehadiranmu pelan-pelan mengubah hari-hari yang biasa saja menjadi sesuatu yang selalu ingin aku jaga dan syukuri.",
    "Aku mungkin tidak selalu pandai merangkai kata yang sempurna, jadi aku kumpulkan sebagian kecil kenangan kita di sini — ada foto, video, lagu, dan suaraku untukmu. Scroll pelan-pelan, ya."
  ],

  closing: [
    "Terima kasih sudah menjadi orang yang selalu ada, entah lewat layar kecil di tengah malam atau saat kita duduk berdampingan.",
    "Dari lubuk hatiku yang paling dalam, aku ingin kamu mau memaafkan kesalahanku dan memperbaiki ini semua untuk harapan kita ke depannya <span class=\"forever\">FOREVER</span>."
  ],

  photos: [
    { src: "foto05.jpg", cap: "Sore di taman" },
    { src: "foto10.jpg", cap: "Akhirnya, berdampingan" },
    { src: "foto03.jpg", cap: "Selalu ada, walau lewat layar" },
    { src: "foto06.jpg", cap: "Kerja bareng, ngopi bareng" },
    { src: "foto07.jpg", cap: "Senyum yang kusuka" },
    { src: "foto04.jpg", cap: "Nyanyi dulu, ya" },
    { src: "foto02.jpg", cap: "Malam yang random tapi seru" },
    { src: "foto09.jpg", cap: "Ngobrol sampai larut" },
    { src: "foto08.jpg", cap: "Jangan ketawa" },
    { src: "foto01.jpg", cap: "Petikan gitar buat kamu" }
  ]
};

/* ========================================================= */
const $ = (s, r = document) => r.querySelector(s);
const rand = (a, b) => a + Math.random() * (b - a);
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const K = reduce ? 0.35 : 1;
const wait = ms => new Promise(r => setTimeout(r, ms * K));

const song = $("#song");
const voice = $("#voice");
const memoryVideo = $("#memoryVideo");
const miniMusic = $("#miniMusic");

/* ---------- Latar: bintang, kelopak, & kilau hadiah ---------- */
(function initAmbient() {
  const stars = $("#stars");
  for (let i = 0; i < 85; i++) {
    const s = document.createElement("span");
    const sz = Math.random() < 0.2 ? rand(2.5, 3.6) : rand(1.4, 2.4);
    if (sz > 2.6) s.className = "bright";
    s.style.setProperty("--sz", sz.toFixed(1) + "px");
    s.style.left = rand(0, 100) + "%";
    s.style.top = rand(0, 66) + "%";
    s.style.animationDelay = rand(0, 4.5) + "s";
    s.style.animationDuration = rand(2.4, 5.2) + "s";
    stars.appendChild(s);
  }

  const petals = $("#petals");
  for (let i = 0; i < 16; i++) {
    const p = document.createElement("i");
    p.style.left = rand(0, 100) + "%";
    p.style.setProperty("--dx", rand(-130, 130) + "px");
    p.style.animationDuration = rand(14, 26) + "s";
    p.style.animationDelay = -rand(0, 24) + "s";
    p.style.transform = `scale(${rand(0.6, 1.3)})`;
    p.style.background = pick(["#ffb3c6", "#ffd1a9", "#ff8fab", "#ffe3ea"]);
    petals.appendChild(p);
  }

  const sparkles = $("#giftSparkles");
  for (let i = 0; i < 12; i++) {
    const sp = document.createElement("i");
    sp.style.left = rand(8, 92) + "%";
    sp.style.top = rand(6, 90) + "%";
    sp.style.animationDelay = rand(0, 3.2) + "s";
    sp.style.animationDuration = rand(2.4, 4.2) + "s";
    sparkles.appendChild(sp);
  }
})();

/* ---------- Bunga SVG Berlapis ---------- */
const PALETTES = [
  ["#ff7b9c", "#ffc2d1", "#fff0f4"],
  ["#e84a76", "#ff9bb5", "#ffe0ea"],
  ["#ffb86c", "#ffe2a8", "#fff6dd"],
  ["#ff8d70", "#ffc5b0", "#ffece4"],
  ["#c77dff", "#e6c4ff", "#f8ebff"],
  ["#ffffff", "#ffe1eb", "#ffd166"],
  ["#d9365f", "#ff7597", "#ffc9d6"]
];

function flowerSVG() {
  const roll = Math.random();

  // Daun lembut sesekali sebagai aksen karpet bunga
  if (roll < 0.08) {
    const g = pick(["#6ea87a", "#82bd8c", "#5a9467"]);
    return `<svg viewBox="0 0 100 100"><path d="M50 88C24 68 22 26 50 12c28 14 26 56 0 76z" fill="${g}"/><path d="M50 84V20" stroke="rgba(255,255,255,.35)" stroke-width="2.5" stroke-linecap="round"/></svg>`;
  }

  // Hati kecil di sela-sela bunga
  if (roll < 0.16) {
    const c = pick(["#ff5d7d", "#ff8fab", "#e63e62"]);
    return `<svg viewBox="0 0 100 100"><path d="M50 86C10 56 14 22 36 22c8 0 14 6 14 12 0-6 6-12 14-12 22 0 26 34-14 64z" fill="${c}"/></svg>`;
  }

  const [a, b, c] = pick(PALETTES);

  // Variasi mawar / peony berlapis
  if (roll < 0.56) {
    let outer = "";
    let inner = "";
    for (let i = 0; i < 6; i++) {
      outer += `<g transform="rotate(${i * 60} 50 50)"><ellipse cx="50" cy="26" rx="16" ry="22" fill="${a}"/></g>`;
      inner += `<g transform="rotate(${i * 60 + 30} 50 50)"><ellipse cx="50" cy="33" rx="11" ry="15" fill="${b}"/></g>`;
    }
    return `<svg viewBox="0 0 100 100">${outer}${inner}<circle cx="50" cy="50" r="11" fill="${c}"/><circle cx="50" cy="50" r="6" fill="#ffd25e"/></svg>`;
  }

  // Variasi sakura / daisy mekar
  const n = Math.floor(rand(5, 9));
  let petals = "";
  for (let i = 0; i < n; i++) {
    const rot = (360 / n) * i;
    petals += `<g transform="rotate(${rot} 50 50)"><ellipse cx="50" cy="26" rx="12" ry="22" fill="${a}"/><ellipse cx="50" cy="30" rx="6" ry="14" fill="${b}"/></g>`;
  }
  return `<svg viewBox="0 0 100 100">${petals}<circle cx="50" cy="50" r="10.5" fill="#ffd25e"/><circle cx="50" cy="50" r="10.5" fill="none" stroke="#e8a93a" stroke-width="2"/></svg>`;
}

/* ---------- Alur Utama: Hadiah -> Bunga -> Amplop -> Surat ---------- */
let started = false;
let clearFlowersTimer = null;
let fadeTimer = null;

function fadeSongIn(targetVol = 0.72, duration = 1300) {
  clearInterval(fadeTimer);
  song.volume = 0;
  const steps = 26;
  let step = 0;
  fadeTimer = setInterval(() => {
    step++;
    song.volume = Math.min(targetVol, (step / steps) * targetVol);
    if (step >= steps || song.paused) clearInterval(fadeTimer);
  }, duration / steps);
}

async function openGift() {
  if (started) return;
  started = true;
  $("#hint").style.opacity = 0;
  $("#gift").classList.add("open");
  $("#giftBurst").classList.add("flash");

  song.volume = 0;
  song.play().then(() => fadeSongIn()).catch(() => {});

  await wait(440);
  await flowerFlood();
  await showEnvelope();
}

async function flowerFlood() {
  const box = $("#flowers");
  clearTimeout(clearFlowersTimer);
  box.innerHTML = "";

  const vw = innerWidth;
  const vh = innerHeight;
  const gr = $("#gift").getBoundingClientRect();
  const ox = gr.left + gr.width / 2;
  const oy = gr.top + gr.height / 2;

  const cell = Math.max(66, Math.min(104, vw / 8.5));
  const cols = Math.ceil(vw / cell) + 2;
  const rows = Math.ceil(vh / cell) + 2;
  const cw = vw / (cols - 1);
  const ch = vh / (rows - 1);
  const maxD = Math.hypot(Math.max(ox, vw - ox), Math.max(oy, vh - oy));

  const items = [];
  const frag = document.createDocumentFragment();

  const add = (cx, cy, size) => {
    const outer = document.createElement("div");
    outer.className = "f";
    outer.style.cssText = `width:${size}px;height:${size}px;left:${cx - size / 2}px;top:${cy - size / 2}px`;
    const inner = document.createElement("div");
    inner.innerHTML = flowerSVG();
    outer.appendChild(inner);
    frag.appendChild(outer);
    items.push({ outer, inner, cx, cy });
  };

  // Grid rapat agar seluruh layar tertutup penuh tanpa celah
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      add(
        c * cw + rand(-cw * 0.25, cw * 0.25),
        r * ch + rand(-ch * 0.25, ch * 0.25),
        cell * rand(1.65, 2.3)
      );
    }
  }
  // Lapisan bunga tambahan di atasnya agar makin rimbun
  for (let i = 0; i < cols * rows * 0.55; i++) {
    add(rand(-20, vw + 20), rand(-20, vh + 20), cell * rand(0.9, 1.45));
  }

  box.appendChild(frag);

  // 1. Keluar meledak dari kotak hadiah hingga memenuhi layar
  items.forEach(({ inner, cx, cy }) => {
    const d = Math.hypot(cx - ox, cy - oy) / maxD;
    inner.animate([
      { transform: `translate(${ox - cx}px,${oy - cy}px) scale(.04) rotate(0deg)`, opacity: 0 },
      { opacity: 1, offset: 0.18 },
      { transform: `translate(0,0) scale(1) rotate(${rand(-220, 220)}deg)`, opacity: 1 }
    ], {
      duration: rand(920, 1380) * K,
      delay: (d * 860 + rand(0, 170)) * K,
      easing: "cubic-bezier(.2,.82,.25,1)",
      fill: "both"
    });
  });

  await wait(1700);
  $("#giftWrap").style.display = "none";
  await wait(1050);

  // 2. Semua bunga perlahan naik ke atas dan menghilang
  let longest = 0;
  items.forEach(({ outer, cy }) => {
    const dur = rand(1850, 2750) * K;
    const delay = ((cy / vh) * 620 + rand(0, 280)) * K;
    longest = Math.max(longest, dur + delay);
    outer.animate([
      { transform: "translateY(0)" },
      { transform: `translateY(${-(vh + 420)}px)` }
    ], {
      duration: dur,
      delay,
      easing: "cubic-bezier(.5,0,.9,.6)",
      fill: "forwards"
    });
  });

  clearFlowersTimer = setTimeout(() => { box.innerHTML = ""; }, longest + 250);
  await wait(1400);
}

async function showEnvelope() {
  const wrap = $("#envWrap");
  const env = $("#envelope");
  wrap.hidden = false;
  wrap.style.opacity = "";
  wrap.getAnimations().forEach(x => x.cancel());
  $("#hint2").style.opacity = 0;

  const anim = env.animate([
    { transform: `translateY(${innerHeight + 120}px) rotate(-7deg)` },
    { transform: "translateY(0) rotate(0deg)" }
  ], { duration: 1900 * K, easing: "cubic-bezier(.2,.82,.22,1)" });

  await anim.finished;
  env.classList.add("sway");
  $("#hint2").style.opacity = "";
  env.focus({ preventScroll: true });
}

async function openEnvelope() {
  const env = $("#envelope");
  if (env.classList.contains("open")) return;
  env.classList.remove("sway");
  env.classList.add("open");
  $("#hint2").style.opacity = 0;

  await wait(1450);
  const wrap = $("#envWrap");
  await wrap.animate([
    { opacity: 1, transform: "scale(1)" },
    { opacity: 0, transform: "scale(1.18)" }
  ], { duration: 580 * K, fill: "forwards" }).finished;

  wrap.hidden = true;
  showLetter();
}

function showLetter() {
  const letter = $("#letter");
  const sheet = $("#sheet");
  letter.hidden = false;
  letter.scrollTop = 0;
  miniMusic.hidden = false;

  letter.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 560 * K });
  sheet.animate([
    { transform: "translateY(42vh) scale(.92)", opacity: 0 },
    { transform: "translateY(0) scale(1)", opacity: 1 }
  ], { duration: 1050 * K, easing: "cubic-bezier(.2,.8,.2,1)" });

  revealPhotos();
}

function resetAll() {
  clearTimeout(clearFlowersTimer);
  clearInterval(fadeTimer);
  $("#flowers").innerHTML = "";

  song.pause();
  song.currentTime = 0;
  song.volume = 0.72;
  voice.pause();
  voice.currentTime = 0;
  memoryVideo.pause();

  const letter = $("#letter");
  letter.hidden = true;
  letter.classList.remove("rv");
  document.querySelectorAll(".polaroid.in").forEach(p => p.classList.remove("in"));
  miniMusic.hidden = true;

  const envWrap = $("#envWrap");
  envWrap.hidden = true;
  envWrap.style.opacity = "";
  envWrap.getAnimations().forEach(x => x.cancel());
  $("#envelope").classList.remove("open", "sway");
  $("#hint2").style.opacity = "";

  $("#giftWrap").style.display = "";
  $("#hint").style.opacity = "";
  $("#gift").classList.remove("open");
  $("#giftBurst").classList.remove("flash");
  started = false;
  $("#gift").focus({ preventScroll: true });
}

/* ---------- Isi Surat & Galeri ---------- */
function buildLetter() {
  $("#letterEyebrow").textContent = CONFIG.eyebrow;
  $("#toName").textContent = CONFIG.to;
  $("#openNote").innerHTML = CONFIG.opening.map(t => `<p>${t}</p>`).join("");
  $("#closing").innerHTML = CONFIG.closing.map(t => `<p>${t}</p>`).join("");
  $("#signName").textContent = CONFIG.from;
  $("#songTitle").textContent = CONFIG.song.title;
  $("#songArtist").textContent = CONFIG.song.artist;
  $("#lyric").textContent = CONFIG.lyric.trim();
  $("#lyricCredit").textContent = CONFIG.lyricCredit;

  const gallery = $("#gallery");
  CONFIG.photos.forEach((p, i) => {
    const fig = document.createElement("figure");
    fig.className = "polaroid";
    fig.tabIndex = 0;
    fig.setAttribute("role", "button");
    fig.setAttribute("aria-label", `Lihat foto: ${p.cap}`);
    fig.style.setProperty("--r", ((i % 2 ? 1 : -1) * rand(0.9, 2.5)).toFixed(2) + "deg");
    fig.style.setProperty("--tape", ((i % 2 ? -1 : 1) * rand(1.5, 4.5)).toFixed(1) + "deg");
    fig.innerHTML = `<img src="${p.src}" alt="${p.cap}" loading="lazy"><figcaption>${p.cap}</figcaption>`;
    fig.addEventListener("click", () => openLightbox(i));
    fig.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLightbox(i); }
    });
    gallery.appendChild(fig);
  });
}

function revealPhotos() {
  if (!("IntersectionObserver" in window)) return;
  const letter = $("#letter");
  letter.classList.add("rv");
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { root: letter, threshold: 0.1 });

  document.querySelectorAll(".polaroid:not(.in)").forEach(p => io.observe(p));
}

/* ---------- Lightbox Galeri ---------- */
let currentPhotoIdx = 0;

function renderLightbox() {
  const p = CONFIG.photos[currentPhotoIdx];
  $("#lbImg").src = p.src;
  $("#lbImg").alt = p.cap;
  $("#lbCap").textContent = p.cap;
  $("#lbCount").textContent = `${currentPhotoIdx + 1} / ${CONFIG.photos.length}`;
}

function openLightbox(idx) {
  currentPhotoIdx = idx;
  renderLightbox();
  $("#lightbox").hidden = false;
  $("#lbClose").focus({ preventScroll: true });
}

function stepLightbox(delta) {
  currentPhotoIdx = (currentPhotoIdx + delta + CONFIG.photos.length) % CONFIG.photos.length;
  renderLightbox();
}

function closeLightbox() {
  $("#lightbox").hidden = true;
}

$("#lbClose").addEventListener("click", closeLightbox);
$("#lbPrev").addEventListener("click", e => { e.stopPropagation(); stepLightbox(-1); });
$("#lbNext").addEventListener("click", e => { e.stopPropagation(); stepLightbox(1); });
$("#lightbox").addEventListener("click", e => {
  if (e.target === $("#lightbox")) closeLightbox();
});
addEventListener("keydown", e => {
  if ($("#lightbox").hidden) return;
  if (e.key === "Escape") closeLightbox();
  else if (e.key === "ArrowLeft") stepLightbox(-1);
  else if (e.key === "ArrowRight") stepLightbox(1);
});

/* ---------- Pemutar Audio & Video ---------- */
const fmt = s => isFinite(s) && s >= 0
  ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`
  : "0:00";

function updatePlayerTime(audio, timeEl, rangeEl) {
  const cur = fmt(audio.currentTime);
  const dur = isFinite(audio.duration) ? fmt(audio.duration) : "0:00";
  timeEl.textContent = `${cur} / ${dur}`;
  if (audio.duration) rangeEl.value = (audio.currentTime / audio.duration) * 100;
}

function initPlayer(root, audio, { onPlay } = {}) {
  const btn = $(".p-btn", root);
  const range = $(".p-range", root);
  const time = $(".p-time", root);
  const err = $(".p-err", root);
  const fileInput = $("input[type='file']", err);

  btn.addEventListener("click", () => {
    if (audio.paused) {
      onPlay && onPlay();
      audio.play().catch(() => { err.hidden = false; });
    } else {
      audio.pause();
    }
  });

  if (fileInput) {
    fileInput.addEventListener("change", () => {
      const file = fileInput.files && fileInput.files[0];
      if (!file) return;
      audio.src = URL.createObjectURL(file);
      err.hidden = true;
      onPlay && onPlay();
      audio.play().catch(() => { });
    });
  }

  audio.addEventListener("play", () => {
    root.classList.add("playing");
    err.hidden = true;
  });
  audio.addEventListener("pause", () => root.classList.remove("playing"));
  audio.addEventListener("ended", () => root.classList.remove("playing"));
  audio.addEventListener("error", () => { err.hidden = false; });
  audio.addEventListener("loadedmetadata", () => updatePlayerTime(audio, time, range));
  audio.addEventListener("timeupdate", () => updatePlayerTime(audio, time, range));
  range.addEventListener("input", () => {
    if (audio.duration) audio.currentTime = (range.value / 100) * audio.duration;
  });
}

const pauseOthers = me => [song, voice, memoryVideo]
  .filter(x => x && x !== me)
  .forEach(x => { if (!x.paused) x.pause(); });

initPlayer($("#songPlayer"), song, { onPlay: () => { clearInterval(fadeTimer); song.volume = 0.72; pauseOthers(song); } });
initPlayer($("#voicePlayer"), voice, { onPlay: () => pauseOthers(voice) });
memoryVideo.addEventListener("play", () => pauseOthers(memoryVideo));

// Sinkronisasi tombol musik mini melayang
function syncMiniMusic() {
  const playing = !song.paused;
  miniMusic.classList.toggle("playing", playing);
  $(".mm-label", miniMusic).textContent = playing ? "Jeda Lagu" : "Putar Lagu";
}
song.addEventListener("play", syncMiniMusic);
song.addEventListener("pause", syncMiniMusic);
miniMusic.addEventListener("click", () => {
  if (song.paused) {
    clearInterval(fadeTimer);
    song.volume = 0.72;
    pauseOthers(song);
    song.play().catch(() => {
      $("#songPlayer .p-err").hidden = false;
      $("#songPlayer").scrollIntoView({ behavior: "smooth", block: "center" });
    });
  } else {
    song.pause();
  }
});

// Batang gelombang pesan suara
(function initVoiceBars() {
  const b = $(".bars");
  for (let i = 0; i < 40; i++) {
    const el = document.createElement("i");
    el.style.setProperty("--h", Math.round(rand(24, 100)) + "%");
    el.style.setProperty("--d", rand(0, 0.9).toFixed(2) + "s");
    b.appendChild(el);
  }
})();

/* ---------- Event Utama ---------- */
const act = (el, fn) => {
  el.addEventListener("click", fn);
  el.addEventListener("keydown", e => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); }
  });
};

act($("#gift"), openGift);
act($("#envelope"), openEnvelope);
$("#again").addEventListener("click", resetAll);

buildLetter();
syncMiniMusic();
