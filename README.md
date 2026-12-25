# KIRANA MATCH 3D (KIRANA CANTIK) v1
Buka `index.html` untuk bermain.

**GitHub Pages:** unggah isi folder ke repositori, lalu Settings > Pages > branch `main`. PWA/offline aktif lewat HTTPS.
Saat memperbarui game, naikkan `V` di service-worker.js.

**APK (Capacitor):** `npm init -y && npm i @capacitor/core @capacitor/cli @capacitor/android`, salin file web ke `www/`,
`npx cap init "Kirana Match 3D" com.kiranacantik.match3d --web-dir www`, `npx cap add android`, `npx cap open android`,
lalu Build APK. Atur `android:screenOrientation="portrait"`; uji tombol kembali.

**Uji manual:** benda gelap tidak bisa diklik; 3 sama hilang; tray penuh = kalah; tiap item; tutup lalu Lanjutkan; mode pesawat.

**Supabase:** jalankan `supabase-schema.sql` di SQL Editor, isi `config.js` (URL dan anon key).
Skor leaderboard belum divalidasi server, jadi jangan dipakai untuk kompetisi berhadiah.

**Belum ada:** 150 jenis benda (baru 40), tantangan teman/multiplayer, event online, validasi skor di server.
