# Web Anniv ke-3 💞

## Isi folder
```
anniv-web/
├── index.html   (kerangka, biasanya tidak perlu diedit)
├── style.css    (tampilan; ganti warna/font di bagian :root)
├── script.js    (SITE_CONFIG di paling atas = tempat edit isi)
├── README.md
└── assets/      (taruh foto & musik di sini)
```

## Cara edit isi
1. Buka `script.js` dengan VS Code atau Notepad.
2. Edit bagian `SITE_CONFIG` yang ditandai `[EDIT DI SINI]`: nama, tanggal mulai, timeline, surat, foto, quote, lagu, kode rahasia.
3. Simpan, lalu refresh browser.
4. Hati-hati jangan menghapus tanda kutip `"`, koma `,`, atau kurung `{ } [ ]`. Untuk baris baru di surat pakai `\n`.

## Cara ganti foto
1. Taruh foto di folder `assets/` (misal `kita-1.jpg`).
2. Di `SITE_CONFIG.photos`, ubah `src` jadi `"./assets/kita-1.jpg"`.
3. Kalau foto belum ada, otomatis tampil gambar gradient cadangan (tidak broken).
4. Tips: kecilkan foto dulu (maks ~500 KB) supaya web cepat.

## Musik
Taruh file MP3 di `assets/lagu.mp3` (atau ubah `music` di config). Kalau file tidak ada, tombol musik otomatis hilang dan web tetap jalan. Kosongkan `music: ""` kalau tidak mau pakai musik.

## Ganti tema
Buka `style.css`, ubah nilai di `:root` (warna, font, jarak, radius).

## Cara menjalankan
- **Paling mudah:** klik dua kali `index.html`.
- **Live Server (VS Code):** install ekstensi "Live Server", klik kanan `index.html`, pilih "Open with Live Server".

## Cara online-kan (opsional)
- **GitHub Pages:** upload semua file ke repo GitHub, lalu Settings, Pages, pilih branch `main` dan folder `/ (root)`.
- **Netlify:** buka app.netlify.com/drop, lalu drag & drop seluruh folder.
.

