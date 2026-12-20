// Jalankan: node tests/uji.js
const fs = require("fs"), path = require("path");
const baca = f => fs.readFileSync(path.join(__dirname, "..", "js", f), "utf8");
eval(baca("knowledge.js") + baca("engine.js") + `
const skenario = [
  ["S1 Daya", {G01:.8, G02:.8}, "P01", 0.612],
  ["S2 RAM", {G04:.8, G05:.8}, "P02", 0.680],
  ["S3 Panas", {G07:.8, G08:.8, G03:.6, G06:.4}, "P03", 0.817],
  ["S4 Malware", {G13:1, G06:.6}, "P06", 0.884],
  ["S5 Data kurang", {G14:.8}, null, 0],
  ["S6 Bertentangan", {G02:.8, G08:.8}, "DITOLAK", 0]
];
for (const [nama, input, harap, cfHarap] of skenario) {
  let hasil = "DITOLAK", cf = 0, cocokBC = true;
  if (!validasi(input)) {
    const f = inferensi(input).fakta;
    hasil = Object.keys(PENYAKIT).filter(k => f[k]).sort((a, b) => f[b] - f[a])[0] || null;
    cf = hasil ? f[hasil] : 0;
    cocokBC = Object.keys(PENYAKIT).every(k => Math.abs((f[k] || 0) - buktikan(k, input).cf) < 1e-9);
  }
  const lulus = hasil === harap && Math.abs(cf - cfHarap) < 0.001 && cocokBC;
  console.log(nama, "| harapan:", harap, cfHarap, "| aktual:", hasil, cf.toFixed(3), "|", lulus ? "SESUAI" : "TIDAK SESUAI");
}`);
