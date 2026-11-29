var delfinKanvasEl = document.getElementById("delfinKanvas");
if (delfinKanvasEl) {
  delfinKanvasEl.onpointerdown = function(ev) {
    ev.preventDefault();
    delfinSkok();
  };
}

window.addEventListener("keydown", function(ev) {
  if (otvorenVidIndeks !== -1) {
    if (ev.key === "Escape") {
      zatvoriVidModalDirektno();
    } else if (ev.key === "ArrowLeft") {
      navigiraiVidModal(-1);
    } else if (ev.key === "ArrowRight") {
      navigiraiVidModal(1);
    }
    return;
  }

  var delfinPanel = document.getElementById("panel-delfin");
  if (delfinPanel && delfinPanel.classList.contains("aktiven")) {
    if (ev.code === "Space" || ev.key === "ArrowUp" || ev.key === "w" || ev.key === "W") {
      ev.preventDefault();
      delfinSkok();
      return;
    } else if (ev.key === "s" || ev.key === "S" || ev.key === "с" || ev.key === "С") {
      ev.preventDefault();
      delfinSonarPulse();
      return;
    }
  }

  var sloiPanel = document.getElementById("panel-sloeve");
  if (sloiPanel && sloiPanel.classList.contains("aktiven")) {
    if (ev.key === "ArrowLeft") {
      proveriSloi("top");
    } else if (ev.key === "ArrowRight") {
      proveriSloi("deep");
    }
  }
});

window.addEventListener("scroll", proveriSkrol);
window.addEventListener("resize", function() {
  proveriSkrol();
  nastroiDelfinKanvas();
});

// Инициализация на целия проект на български език
document.documentElement.lang = ezik;
sazdaiMehurcheta();
smeniTekstove();
obnoviTemaButon();
obnoviZvukButon();
obnoviPasport();
pokajiFakt();
pokajiSloiInfo("top");
pokajiHranitelnaVeriga(0);
pokajiVidove();
pokajiBrqgButoni();
pokajiMqsto(0);
proveriObe6tanieStatus();
pokajiTest();
obnoviTabloPo4istvane();
obnoviMoreArenaSnimka();
obnoviTrudnostButon();
napraviPamet();
novKrugSloi();
pokajiGatanka();
obnoviRang();
nastroiDelfinKanvas();
proveriSkrol();
