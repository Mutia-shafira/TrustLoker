# TrustLoker

Platform informasi magang dan kerja paruh waktu bagi mahasiswa. TrustLoker menyediakan pencarian lowongan, informasi kepercayaan perusahaan, lamaran, serta pelaporan dan verifikasi.

## Identitas

Analisis dan Desain Perangkat Lunak, INF.62.0025  
Universitas Negeri Padang · Kelas C · Kelompok 3

1. Fa'iz Thahir Nasution — 24343035
2. Azzira Zahwa Febrizia Dinata — 24343084
3. Mutia Shafira — 24343066
4. Trifani Nabilah — 24343051
5. Fachry Yura Pratama — 24343006

## Membuka prototipe

1. Unduh atau salin repositori, lalu buka folder proyek ini.
2. Buka `Kode/prototype-trustloker.html` dengan browser modern.
3. Pilih peran di kanan atas. Untuk UC-23 pilih Mahasiswa, buka UI/UX Designer Intern, lalu Ajukan lamaran.
4. Pilih berkas PDF uji maksimal 5 MB dan centang persetujuan. Status Terkirim muncul pada Lamaran saya.
5. Untuk kondisi alternatif, gunakan format selain PDF, berkas lebih dari 5 MB, atau lowongan yang telah ditutup. Lamaran baru tidak tercatat.
6. Pilih Perusahaan lalu Pelamar untuk melihat lamaran Nusa Digital. Admin dapat mencoba verifikasi dan moderasi melalui data demo.

Tidak diperlukan server atau akun. Data demo tersimpan di localStorage bila tersedia. Nama CV dicatat untuk simulasi dan isi berkas tidak diunggah. Pemilihan peran hanya untuk demonstrasi.

## Pemeriksaan

Dengan Node.js terpasang, jalankan dari folder proyek

~~~text
node Kode/test-prototype.cjs
~~~

Hasil tersimpan pada `Dokumen/Hasil-Pemeriksaan.json`. Pemeriksaan memakai Node.js VM dan DOM simulasi untuk menguji logika UC-23 serta tampilan awal admin. Pengujian browser penuh, keamanan, beban, dan aksesibilitas formal masih diperlukan untuk implementasi produksi.

## Struktur

- `Diagram/` memuat BPMN as-is dan to-be, persona, diagram UML UTS, C4, arsitektur, sequence UC-23, dan ERD.
- `Dokumen/` memuat SRS, spesifikasi use case, RTM UTS dan final, relasi ERD, bukti pemeriksaan, serta laporan akhir PDF.
- `Kode/` memuat prototipe HTML, pemeriksaan otomatis, dan data sumber ERD.

Arsitektur produksi yang dirancang menggunakan Next.js, NestJS, Prisma, PostgreSQL, Redis/BullMQ, dan penyimpanan S3-compatible. Prototipe lokal memakai HTML/CSS/JavaScript dan penyimpanan browser untuk memperlihatkan alur yang dapat diperiksa. Autentikasi, layanan email, deteksi otomatis, hak jawab, dan skor dinamis masih berupa rancangan.

## Sumber rancangan

- [Repositori UTS](https://github.com/Mutia-shafira/TrustLoker)
- [ERD Lucidchart](https://lucid.app/lucidchart/5e2049b3-2b91-4808-b121-92a193f2815c/edit?referringApp=chatgpt)

OpenAI Codex membantu penyusunan kode, diagram, laporan dan matriks. Pemeriksaan membandingkan alur dengan SRS, spesifikasi use case, ERD dan hasil uji logika. Kontribusi aktual setiap anggota perlu dikonfirmasi oleh kelompok sebelum pengumpulan.
