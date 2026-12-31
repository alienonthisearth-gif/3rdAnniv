/* ==========================================================
   SCRIPT.JS
   BAGIAN 1: SITE_CONFIG  -> [EDIT DI SINI] semua isi web ada di sini
   BAGIAN 2: kode fungsi   -> sebaiknya jangan diubah kalau belum paham
   Tips: hati-hati jangan hapus tanda kutip ("..."), koma (,), atau kurung { } [ ]
   ========================================================== */

const SITE_CONFIG = {
  // [EDIT DI SINI] Judul & nama
  eyebrow: "Another Year of Choosing Each Other",
  title: "3rd Anniversary",
  names: "Ejaine Morris ❣ Rhymeria Ishani",
  footer: "Made With Ishani's Love ✦ 2026",

  // [EDIT DI SINI] Tanggal mulai (format: TAHUN-BULAN-TANGGAL)
  startDate: "2024-01-01",

  // [EDIT DI SINI] File musik (taruh di folder assets). Kosongkan "" kalau tidak pakai.
  music: "./assets/song.aac",

  // [EDIT DI SINI] Timeline: boleh tambah/kurangi item
  timeline: [
    { judul: "Year One",
      subjudul: "Where Our Rhythm Began",
      cerita: "We began in soft, clumsy hellos and quiet guesses, tracing the edges of what made each other smile. No hurry, no script, just the gentle realization that staying felt right." },
    { judul: "Year Two",
      subjudul: "Learning the Shape of Home",
      cerita: "The early tremor settled into warmth, and warmth grew into certainty. Somewhere through ordinary hours and unguarded confessions, you stopped being a spark in the dark and became the room I returned to." },
    { judul: "Year Three",
      subjudul: "Toward the Horizon",
      cerita: "Look how far the tide has carried us. Across every season we have kept, loving you no longer feels like a miracle caught by chance, only the truest breath I take each day." }
  ],

  // [EDIT DI SINI] Surat. Pakai \n untuk baris baru.
  letter: {
    back: "For Every Chapter We Kept\n\nThree years ago, neither of us could have guessed how gently we would turn into each other's favorite habit. Thank you for the clumsy beginnings, the quiet patience, and every small moment that somehow became a memory worth keeping.\n\nEven on days when words ran thin, staying with you always felt like coming home.",
    ahead: "For All the Years Left to Write\n\nI do not know exactly what the next chapters will look like, and honestly, I do not need to. As long as it is you beside me, I know the road will feel lighter.\n\nThank you for still choosing us, three years in. Here is to slower mornings, louder laughs, and many more anniversaries waiting down the line."
  },

  // [EDIT DI SINI] Foto. "src" = path relatif. Kosongkan "" atau salah path -> otomatis pakai gambar cadangan.
  // Cara ganti: taruh foto di folder assets, lalu tulis "./assets/nama-file.jpg"
  photos: [
    { src: "./assets/foto-1.jpeg", caption: "Officially dating", date: "Jan 01, 2024" },
    { src: "./assets/foto-2.jpeg", caption: "Mr. Jealous", date: "Jan 02, 2024" },
    { src: "./assets/foto-3.jpeg", caption: "What letter?", date: "Jan 20, 2024" }
  ],

// [EDIT DI SINI] Kutipan / kenangan untuk tombol acak
  quotes: [
    "To always listen to the version of you that is too tired to pretend.",
    "To keep sending you songs that remind me of us, even when I have no words to add.",
    "To stay gentle on the days when patience feels a little harder to find.",
    "To keep celebrating the tiny wins right alongside the big ones.",
    "To never stop being curious about the person you are becoming.",
    "To keep choosing you, quietly and steadily, through every season ahead."
  ],

  // [EDIT DI SINI] Daftar lagu
  songs: [
    { judul: "Close",
      artis: "HAN", 
      catatan: "Wasn't this the very first song you sent me on NGL? Takes me right back to our early talking stage, and I still smile about it." },
    { judul: "drop dead", 
      artis: "Olivia Rodrigo", 
      catatan: "Still obsessed with how this song nails the exact way I feel about you, the way you still get me like this every single time." },
    { judul: "everything u are", 
      artis: "Hindia", 
      catatan: "Funny how a song can feel just like home, a quiet reminder that even after everything, you're still the one I always come back to." }
  ],

  // [EDIT DI SINI] Secret note. Kebuka kalau kode benar ATAU logo hero diklik beberapa kali.
  secret: {
    hint: "Hint: Our official dating date (YYYYMMDD)",
    code: "20240101",
    clicksNeeded: 7,
    message: "Surprise! Ini pesan rahasia buat kamu. Aku sayang kamu 💌"
  }
};

/* ==========================================================
   BAGIAN 2: KODE FUNGSI (jangan diubah kalau belum paham)
   ========================================================== */
const $ = (id) => document.getElementById(id);
const C = SITE_CONFIG;

// Gambar cadangan (SVG gradient) kalau foto belum ada / gagal dimuat
function fallbackImg(n) {
  const warna = ["#f6a5b5", "#f9c9a0", "#c7b5f0", "#a5d8e6"][n % 4];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='400'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${warna}'/><stop offset='1' stop-color='#fff5f3'/></linearGradient></defs><rect width='400' height='400' fill='url(#g)'/><text x='200' y='220' font-size='90' text-anchor='middle'>💞</text></svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

// ---- Teks dasar ----
$("heroEyebrow").textContent = C.eyebrow;
$("heroTitle").textContent = C.title;
$("heroNames").textContent = C.names;
$("footerText").textContent = C.footer;
document.title = C.title + " - " + C.names;

// ---- Counter durasi ----
function hitungDurasi() {
  const mulai = new Date(C.startDate + "T00:00:00");
  const now = new Date();
  let th = now.getFullYear() - mulai.getFullYear();
  let bl = now.getMonth() - mulai.getMonth();
  let hr = now.getDate() - mulai.getDate();
  if (hr < 0) { bl--; hr += new Date(now.getFullYear(), now.getMonth(), 0).getDate(); }
  if (bl < 0) { th--; bl += 12; }
  const kotak = (n, label) => `<div><b>${Math.max(n, 0)}</b>${label}</div>`;
  $("counter").innerHTML = kotak(th, "tahun") + kotak(bl, "bulan") + kotak(hr, "hari");
}
hitungDurasi();

// ---- Musik (aman kalau file tidak ada) ----
let audio = null, musikNyala = false;
if (C.music) {
  audio = new Audio(C.music);
  audio.loop = true;
  $("musicBtn").hidden = false;
  audio.addEventListener("error", () => { $("musicBtn").hidden = true; }); // file tidak ada -> sembunyikan tombol
}
$("musicBtn").addEventListener("click", async () => {
  try {
    if (musikNyala) { audio.pause(); } else { await audio.play(); }
    musikNyala = !musikNyala;
    $("musicBtn").textContent = "🎵 Musik: " + (musikNyala ? "nyala" : "mati");
  } catch (e) { $("musicBtn").hidden = true; }
});

// ---- Tombol buka halaman ----
$("openBtn").addEventListener("click", () => {
  $("content").hidden = false;
  $("content").classList.add("fade-in");
  $("timeline").scrollIntoView({ behavior: "smooth" });
});

// ---- Timeline (klik untuk buka detail) ----
$("timelineList").innerHTML = C.timeline.map((t) => `
  <div class="card">
    <button class="toggle" aria-expanded="false">
      <h3>${t.judul}</h3><small>${t.subjudul}</small>
    </button>
    <div class="detail"><p>${t.cerita}</p></div>
  </div>`).join("");
document.querySelectorAll("#timelineList .toggle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const kartu = btn.parentElement;
    const buka = kartu.classList.toggle("open");
    btn.setAttribute("aria-expanded", buka);
  });
});

// ---- Surat Back / Ahead + salin ----
let modeSurat = "back";
function tampilSurat() { $("letterBox").textContent = C.letter[modeSurat]; }
tampilSurat();
document.querySelectorAll("[data-mode]").forEach((b) => {
  b.addEventListener("click", () => {
    modeSurat = b.dataset.mode;
    document.querySelectorAll("[data-mode]").forEach((x) => {
      x.classList.toggle("active", x === b);
      x.classList.toggle("ghost", x !== b);
    });
    tampilSurat();
  });
});
$("copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(C.letter[modeSurat]);
    $("copyBtn").textContent = "Tersalin ✓";
  } catch (e) { $("copyBtn").textContent = "Gagal menyalin"; }
  setTimeout(() => { $("copyBtn").textContent = "Salin teks"; }, 1500);
});

// ---- Galeri + lightbox ----
$("galleryGrid").innerHTML = C.photos.map((p, i) => `
  <button class="polaroid" data-i="${i}">
    <img src="${p.src || fallbackImg(i)}" alt="${p.caption}" loading="lazy">
    <strong>${p.caption}</strong><small>${p.date}</small>
  </button>`).join("");
document.querySelectorAll(".polaroid img").forEach((img, i) => {
  img.addEventListener("error", () => { img.src = fallbackImg(i); }, { once: true });
});
document.querySelectorAll(".polaroid").forEach((el) => {
  el.addEventListener("click", () => {
    const i = Number(el.dataset.i);
    $("lbImg").src = el.querySelector("img").src; // pakai gambar yang sedang tampil (termasuk cadangan)
    $("lbImg").alt = C.photos[i].caption;
    $("lbCap").textContent = C.photos[i].caption + " - " + C.photos[i].date;
    $("lightbox").hidden = false;
  });
});
const tutupLb = () => { $("lightbox").hidden = true; };
$("lbClose").addEventListener("click", tutupLb);
$("lightbox").addEventListener("click", (e) => { if (e.target === $("lightbox")) tutupLb(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") tutupLb(); });

// ---- Quote acak ----
$("quoteBtn").addEventListener("click", () => {
  $("quoteBox").textContent = C.quotes[Math.floor(Math.random() * C.quotes.length)];
});

// ---- Lagu ----
$("songList").innerHTML = C.songs.map((s) => `
  <div class="card"><h3>𝄞⨾ ${s.judul}</h3><small>${s.artis}</small><p>${s.catatan}</p></div>`).join("");

// ---- Secret note: kode ATAU klik judul hero beberapa kali ----
$("secretHint").textContent = C.secret.hint;
function bukaSecret() {
  $("secretMsg").textContent = C.secret.message;
  $("secretMsg").hidden = false;
}
$("secretBtn").addEventListener("click", () => {
  if ($("secretInput").value.trim() === C.secret.code) bukaSecret();
  else { $("secretInput").value = ""; $("secretInput").placeholder = "Belum tepat, coba lagi~"; }
});
let klik = 0;
$("heroTitle").addEventListener("click", () => {
  if (++klik >= C.secret.clicksNeeded) { $("content").hidden = false; bukaSecret(); $("secret").scrollIntoView(); klik = 0; }
});
