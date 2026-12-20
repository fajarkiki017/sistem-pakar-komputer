// ===== BASIS PENGETAHUAN =====
const GEJALA = {
 "Daya dan booting": {
  G01:"Komputer tidak menyala sama sekali", G02:"Kipas dan lampu indikator mati",
  G03:"Komputer sering mati mendadak", G04:"Terdengar bunyi beep berulang saat dinyalakan",
  G05:"Kipas berputar, tetapi layar tetap gelap"},
 "Kinerja dan suhu": {
  G06:"Komputer sangat lambat", G07:"Casing atau laptop terasa sangat panas",
  G08:"Kipas berbunyi sangat keras", G09:"Muncul Blue Screen (BSOD)"},
 "Penyimpanan, tampilan, jaringan": {
  G10:"Harddisk berbunyi klik atau berderit", G11:"File sering rusak atau gagal dibuka",
  G12:"Tampilan bergaris atau warna kacau", G13:"Muncul iklan atau program yang tidak dikenal",
  G14:"Tidak bisa terhubung ke internet", G15:"Perangkat lain di jaringan yang sama bisa internet"}
};

// Fakta antara (M) membentuk rantai: gejala -> fakta antara -> diagnosis
const FAKTA = {M01:"Ada masalah pasokan daya", M02:"Ada indikasi panas berlebih"};

const PENYAKIT = {
 P01:["Power supply rusak","Cek kabel dan stopkontak, lalu uji dengan PSU lain. Jangan membuka PSU."],
 P02:["RAM bermasalah","Matikan daya, bersihkan kontak RAM, pasang ulang, lalu jalankan Windows Memory Diagnostic."],
 P03:["Overheating","Bersihkan debu, pastikan kipas berputar, ganti thermal paste."],
 P04:["Harddisk/SSD mulai rusak","Segera cadangkan data, cek SMART, siapkan penggantian."],
 P05:["Kartu grafis (VGA) bermasalah","Cek kabel monitor, pasang ulang VGA, perbarui driver."],
 P06:["Infeksi malware","Pindai penuh dengan antivirus dan hapus program yang tidak dikenal."],
 P07:["Gangguan adapter/driver jaringan","Restart adapter, perbarui driver, reset pengaturan jaringan."]
};

// [id, premis (AND), konklusi, CF pakar]. Aturan fakta antara ditulis lebih dulu.
const ATURAN = [
 ["R01",["G01","G02"],"M01",0.9],
 ["R02",["G03"],"M01",0.5],
 ["R03",["G07","G08"],"M02",0.9],
 ["R04",["M01"],"P01",0.85],
 ["R05",["G04","G05"],"P02",0.85],
 ["R06",["G09","G04"],"P02",0.7],
 ["R07",["G09"],"P02",0.4],
 ["R08",["M02"],"P03",0.9],
 ["R09",["M02","G03"],"P03",0.8],
 ["R10",["G10"],"P04",0.8],
 ["R11",["G11","G06"],"P04",0.65],
 ["R12",["G12"],"P05",0.8],
 ["R13",["G05"],"P05",0.45],
 ["R14",["G13"],"P06",0.8],
 ["R15",["G13","G06"],"P06",0.7],
 ["R16",["G14","G15"],"P07",0.85]
];
