# Edy Vertigo: Petualangan Koin

Game platformer 2.5D di browser. Bisa dipasang di HP (PWA) dan dimainkan offline setelah dibuka sekali.

## Cara main
| Aksi | HP | Laptop |
|---|---|---|
| Jalan | ◀ ▶ | Panah / A D |
| Lompat (tahan = lebih tinggi) | LOMPAT | Spasi / W |
| Lempar boomerang pisang | LEMPAR | X |
| Masuk pipa oranye | ▼ | Panah bawah / S |

Sundul kotak ?, makan pisang biar besar, lalu apel untuk boomerang.

## Upload ke GitHub Pages
1. Buat repository baru di GitHub (Public).
2. Pilih **Add file > Upload files**, seret semua isi folder ini (termasuk folder `icons`), lalu **Commit**.
3. Buka **Settings > Pages**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
4. Tunggu beberapa menit. Game ada di `https://USERNAME.github.io/NAMA-REPO/`.

## Update game
Setelah mengubah file, naikkan `VERSI` di `sw.js` (misalnya `edy-vertigo-v2`).

## File
- `index.html` game lengkap
- `sw.js` service worker (offline)
- `manifest.webmanifest` info untuk dipasang di HP
- `icons/` ikon aplikasi
