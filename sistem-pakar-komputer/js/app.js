// ===== ANTARMUKA =====
const $ = id => document.getElementById(id);
const OPSI = [[0,"Tidak"],[0.4,"Mungkin"],[0.6,"Cukup yakin"],[0.8,"Yakin"],[1,"Sangat yakin"]];
$("form").innerHTML = Object.entries(GEJALA).map(([judul, daftar]) =>
  `<fieldset><legend>${judul}</legend>${Object.entries(daftar).map(([k, t]) =>
    `<label><span>${t}</span><select id="${k}">${OPSI.map(([v, n]) =>
      `<option value="${v}">${n}</option>`).join("")}</select></label>`).join("")}</fieldset>`).join("");

// Telusuri aturan yang mendukung sebuah kesimpulan, termasuk fakta antaranya
function alasan(kode, jejak) {
  return jejak.filter(j => j.maka === kode).map(j =>
    `<li><b>${j.id}</b>: JIKA ${j.jika.map(p => NAMA[p]).join(" DAN ")} MAKA ${NAMA[j.maka]}.<br>
     CF = min premis ${j.cfPremis.toFixed(2)} × CF pakar ${j.cfPakar} = ${j.cf.toFixed(3)};
     gabungan: ${j.lama.toFixed(3)} + ${j.cf.toFixed(3)} × (1 − ${j.lama.toFixed(3)}) = <b>${j.baru.toFixed(3)}</b>
     ${j.jika.filter(p => p[0] === "M").map(p => `<ul>${alasan(p, jejak)}</ul>`).join("")}</li>`).join("");
}

function diagnosis() {
  const input = {};
  document.querySelectorAll("#form select").forEach(s => { if (+s.value) input[s.id] = +s.value; });
  const salah = validasi(input);
  if (salah) {
    $("out").innerHTML = `<p role="alert"><b>${salah}</b></p>`;
    return;
  }
  const {fakta, jejak} = inferensi(input);
  const hasil = Object.keys(PENYAKIT).filter(k => fakta[k]).sort((a, b) => fakta[b] - fakta[a]);
  if (!hasil.length) {
    $("out").innerHTML = "<h2>Belum ada diagnosis</h2><p>Gejala ini belum memenuhi aturan mana pun. Tambahkan gejala lain atau hubungi teknisi.</p>";
  } else {
    $("out").innerHTML = "<h2>Hasil konsultasi</h2>" + hasil.map((k, i) =>
      `<article><p><b>${i + 1}. ${NAMA[k]}</b>, tingkat keyakinan ${pct(fakta[k])}</p>
       <progress value="${fakta[k]}" max="1"></progress>
       <p><b>Solusi:</b> ${PENYAKIT[k][1]}</p>
       <details ${i ? "" : "open"}><summary>Mengapa hasil ini?</summary><ul>${alasan(k, jejak)}</ul></details></article>`).join("")
      + `<p class="mute">Urutan aturan yang aktif: ${jejak.map(j => j.id).join(", ")}</p>`;
  }
  $("out").scrollIntoView();
}

const kosong = () => { document.querySelectorAll("#form select").forEach(s => s.value = "0"); $("out").innerHTML = ""; $("bukti").innerHTML = ""; };
$("run").onclick = diagnosis;
$("reset").onclick = kosong;
$("demo").onclick = () => {
  kosong();
  Object.entries({G07:"0.8", G08:"0.8", G03:"0.6", G06:"0.4"}).forEach(([k, v]) => $(k).value = v);
  diagnosis();
};

// Verifikasi hipotesis dengan Backward Chaining
$("hipotesis").innerHTML = Object.keys(PENYAKIT).map(k => `<option value="${k}">${NAMA[k]}</option>`).join("");
$("uji").onclick = () => {
  const input = {};
  document.querySelectorAll("#form select").forEach(s => { if (+s.value) input[s.id] = +s.value; });
  const salah = validasi(input);
  if (salah) { $("bukti").innerHTML = `<p role="alert"><b>${salah}</b></p>`; return; }
  const k = $("hipotesis").value, h = buktikan(k, input);
  $("bukti").innerHTML = `<article><p><b>${NAMA[k]}</b>: ${h.cf ? "didukung, CF " + pct(h.cf) : "belum terbukti"}</p>
    ${h.kurang.length ? `<p>Gejala terkait yang belum dipilih:</p><ul>${h.kurang.map(g => `<li>${NAMA[g]}</li>`).join("")}</ul>` : ""}</article>`;
};
