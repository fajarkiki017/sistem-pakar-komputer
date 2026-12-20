// ===== MESIN INFERENSI =====
const NAMA = Object.assign({}, ...Object.values(GEJALA), FAKTA);
for (const k in PENYAKIT) NAMA[k] = PENYAKIT[k][0];
const pct = v => (v * 100).toFixed(1) + "%";

function inferensi(input) {
  const fakta = {...input}, jejak = [], sudah = new Set();
  let adaBaru = true;
  while (adaBaru) {                      // Forward chaining
    adaBaru = false;
    for (const [id, jika, maka, cfPakar] of ATURAN) {
      if (sudah.has(id) || !jika.every(p => fakta[p] > 0)) continue;
      const cfPremis = Math.min(...jika.map(p => fakta[p]));   // AND = minimum
      const cf = cfPremis * cfPakar;
      const lama = fakta[maka] || 0;
      const baru = lama + cf * (1 - lama);                     // CF kombinasi
      fakta[maka] = baru;
      jejak.push({id, jika, maka, cfPakar, cfPremis, cf, lama, baru});
      sudah.add(id);
      adaBaru = true;
    }
  }
  return {fakta, jejak};
}


// ===== BACKWARD CHAINING: mulai dari hipotesis, telusuri premisnya =====
function buktikan(tujuan, input) {
  const aturan = ATURAN.filter(a => a[2] === tujuan);
  if (!aturan.length) return {cf: input[tujuan] || 0, kurang: input[tujuan] ? [] : [tujuan]};
  let cf = 0;
  const kurang = [];
  for (const [, jika, , cfPakar] of aturan) {
    const sub = jika.map(p => buktikan(p, input));
    const min = Math.min(...sub.map(s => s.cf));
    if (min > 0) cf = cf + min * cfPakar * (1 - cf);
    sub.forEach(s => kurang.push(...s.kurang));
  }
  return {cf, kurang: [...new Set(kurang)]};
}

// ===== VALIDASI INPUT =====
function validasi(input) {
  if (!Object.keys(input).length) return "Pilih minimal satu gejala.";
  if (input.G02 && (input.G05 || input.G08))
    return "Jawaban bertentangan: kipas tidak bisa mati sekaligus berputar atau berbunyi keras.";
  return "";
}
