# team-mavered 

**perhatian: framework ini masih dalam tahap pengembangan (development) yang sangat awal. fitur dan api dapat berubah sewaktu-waktu tanpa pemberitahuan.**

## tentang

wanz adalah sebuah framework javascript full-stack eksperimental yang dirancang untuk menyederhanakan proses pengembangan dengan memperkenalkan sintaks kustom yang terinspirasi dari bahasa indonesia. tujuannya adalah untuk memberikan pengalaman koding yang unik, ekspresif, dan mudah dibaca bagi para pengembang.

framework ini menggunakan dua ekstensi file kustom sebagai intinya:
*   `.wz`: untuk pengembangan sisi frontend (client-side).
*   `.id`: untuk pengembangan sisi backend (server-side).

kode yang ditulis dalam file `.wz` dan `.id` akan di-transpile (diubah) menjadi javascript standar yang dapat dijalankan oleh browser dan lingkungan node.js.

## fitur utama (dalam pengembangan)

*   **sintaks kustom**: menggunakan kata kunci `wanz` dan `indonesia` untuk mendeklarasikan variabel dan modul, menggantikan sintaks javascript umum seperti `const` dan `import`.
*   **cli tool (`wanz`)**: sebuah command-line interface yang kuat untuk mempermudah alur kerja, termasuk pembuatan proyek, menjalankan server development, dan proses build.
*   **full-stack terintegrasi**: dirancang dari awal agar frontend (`.wz`) dan backend (`.id`) dapat dikembangkan dalam satu proyek yang kohesif.
*   **transpiler bawaan**: proses kompilasi dari sintaks kustom ke javascript standar terjadi secara otomatis di latar belakang.
*   **hot-reloading**: server development secara otomatis me-restart ketika ada perubahan pada file backend.

## instalasi

setelah dipublikasikan ke npm, anda dapat menginstal cli wanz secara global melalui perintah berikut:

```bash
npm install -g team-mavered# team-mavered
