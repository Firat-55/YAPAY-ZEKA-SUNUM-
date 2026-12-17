const SLAYTLAR = [
  { dosya: "index.html", baslik: "Kapak" },
  { dosya: "sayfa-01.html", baslik: "01. Problem ve Yol Haritası" },
  { dosya: "sayfa-02.html", baslik: "02. Veri Kaynakları ve Güvenilirlik" },
  { dosya: "sayfa-03.html", baslik: "03. Veri Dedektifliği ve Temizlik" },
  { dosya: "sayfa-04.html", baslik: "04. Neden 10 Baraj Değil, Büyük Dört?" },
  { dosya: "sayfa-05.html", baslik: "05. Neden 30 Gün ve Değişim (Δ)?" },
  { dosya: "sayfa-06.html", baslik: "06. Doğayı Sayıya Çevirmek (Özellikler)" },
  { dosya: "sayfa-07.html", baslik: "07. Veri Sızıntısı Önlemi ve Alt Sınırlar" },
  { dosya: "sayfa-08.html", baslik: "08. İki Farklı Soru: Ana vs. Senaryo" },
  { dosya: "sayfa-09.html", baslik: "09. Test Bulguları ve 2023 Kuraklığı" },
  { dosya: "sayfa-10.html", baslik: "10. Model Ne Öğrendi? (Katsayılar)" },
  { dosya: "sayfa-11.html", baslik: "11. Neden Diğer Modelleri Seçmedik?" },
  { dosya: "sayfa-12.html", baslik: "12. Sınırlar, Canlı Demo ve Soru-Cevap" }
];

document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const onceki = body.dataset.prev || "";
  const sonraki = body.dataset.next || "";
  const mevcutDosya = window.location.pathname.split("/").pop() || "index.html";

  // Sayfa atlama menüsünü doldur
  const selectEl = document.getElementById("slideSelect");
  if (selectEl) {
    SLAYTLAR.forEach(s => {
      const opt = document.createElement("option");
      opt.value = s.dosya;
      opt.textContent = s.baslik;
      if (s.dosya === mevcutDosya) opt.selected = true;
      selectEl.appendChild(opt);
    });
    selectEl.addEventListener("change", () => {
      window.location.href = selectEl.value;
    });
  }

  // Konuşmacı notu aç/kapat
  const noteBtn = document.getElementById("noteToggle");
  const notePanel = document.getElementById("notePanel");
  const toggleNote = () => {
    if (!notePanel) return;
    notePanel.classList.toggle("open");
    if (noteBtn) {
      noteBtn.textContent = notePanel.classList.contains("open")
        ? "Notu Gizle (N)"
        : "Konuşmacı Notu (N)";
    }
  };
  if (noteBtn) noteBtn.addEventListener("click", toggleNote);

  // Klavye kısayolları
  document.addEventListener("keydown", e => {
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "select" || tag === "textarea") return;

    if (e.key === "ArrowRight" && sonraki) {
      window.location.href = sonraki;
    } else if (e.key === "ArrowLeft" && onceki) {
      window.location.href = onceki;
    } else if (e.key.toLowerCase() === "n") {
      toggleNote();
    }
  });
});
