// Ранен резервен механизъм за снимки, за да няма счупени икони при бавен интернет
function snimkaGreshka(imgEl, emodji, nadpis) {
  if (!imgEl || !imgEl.parentElement) return;
  imgEl.style.display = "none";
  if (imgEl.parentElement.querySelector(".rezerva-baner")) return;
  var baner = document.createElement("div");
  baner.className = "rezerva-baner";
  var ikona = document.createElement("span");
  ikona.textContent = emodji || "🌊";
  var tekst = document.createElement("span");
  tekst.textContent = nadpis || "Черно море";
  baner.appendChild(ikona);
  baner.appendChild(tekst);
  imgEl.parentElement.appendChild(baner);
}
