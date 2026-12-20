# Sistem Pakar Diagnosis Gangguan Komputer
UAS Kecerdasan Buatan, Kategori A (Sistem Pakar).

Fajar Rizki Adhadi / 221011402164 / 05TPLE014: (isi sendiri)

## Menjalankan
Buka `index.html` di browser. Tidak ada dependensi. Pengujian: `node tests/uji.js` (perlu Node.js).

## Struktur
- `index.html`, `css/style.css`: antarmuka
- `js/knowledge.js`: basis pengetahuan (15 gejala, 2 fakta antara, 7 kesimpulan, 16 aturan)
- `js/engine.js`: Forward Chaining, CF, Backward Chaining, validasi
- `js/app.js`: interaksi dan penjelasan
- `tests/uji.js`: skenario pengujian

## Alasan pemilihan metode
- Forward Chaining: konsultasi berangkat dari gejala menuju diagnosis.
- Backward Chaining: memeriksa satu dugaan dan menunjukkan gejala yang belum dipilih.
- Certainty Factor: menampung ketidakpastian jawaban pengguna.
- JavaScript murni: berjalan tanpa server dan seluruh logikanya terlihat.

## Tahapan proses
```mermaid
flowchart LR
A[Input gejala + CF] --> B[Validasi] --> C[Forward Chaining] --> D[Hitung dan gabung CF] --> E[Peringkat + alasan]
B --> F[Backward Chaining untuk dugaan terpilih]
```

## Sumber dan kombinasi bobot
CF pengguna: Mungkin 0.4, Cukup yakin 0.6, Yakin 0.8, Sangat yakin 1.0. CF pakar adalah **asumsi awal hasil bantuan AI, belum divalidasi pakar**.
- CF aturan = min(CF premis) x CF pakar
- CF gabungan = CF lama + CF baru x (1 - CF lama)

## Pengujian
| Skenario | Input (CF) | Harapan | Aktual | Analisis |
|---|---|---|---|---|
| S1 | G01 .8, G02 .8 | P01 61.2% | P01 61.2% | Sesuai, rantai lewat M01 |
| S2 | G04 .8, G05 .8 | P02 68.0% | P02 68.0% | Sesuai, P05 juga muncul lebih rendah |
| S3 | G07 .8, G08 .8, G03 .6, G06 .4 | P03 81.7% | P03 81.7% | Sesuai, dua aturan digabung |
| S4 | G13 1.0, G06 .6 | P06 88.4% | P06 88.4% | Sesuai |
| S5 | G14 .8 | Tanpa diagnosis | Tanpa diagnosis | Sesuai, R16 perlu G15 |
| S6 | G02 .8, G08 .8 | Ditolak | Ditolak | Sesuai, input bertentangan |

Pengujian ini memeriksa kebenaran perhitungan, bukan akurasi diagnosis di lapangan.

## Keterbatasan
Hanya CF positif, cakupan gangguan terbatas, dan validasi kontradiksi masih sederhana.

## Pengungkapan penggunaan AI
Kerangka awal kode dan laporan dibuat dengan bantuan Claude (Anthropic). Saya memeriksa, menjalankan, dan mengubah ... Seluruh kode dapat saya jelaskan
