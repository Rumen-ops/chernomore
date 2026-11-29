function obnoviPasport() {
  var re4nik = prevodi[ezik];
  var otkriti = 0;
  for (var i = 0; i < otkritiVidove.length; i++) {
    if (otkritiVidove[i]) otkriti++;
  }
  var poseteni = 0;
  for (var j = 0; j < poseteniMesta.length; j++) {
    if (poseteniMesta[j]) poseteni++;
  }
  var obeshtani = 0;
  for (var k = 0; k < obe6taniq.length; k++) {
    if (obe6taniq[k]) obeshtani++;
  }
  var verniQuiz = 0;
  for (var q = 0; q < vaprosi.length; q++) {
    if (otgovori[q] === vaprosi[q].veren) verniQuiz++;
  }

  var pechati = [
    { tekst: re4nik.stamp1, ok: sloiIzsledvan },
    { tekst: re4nik.stamp2, ok: otkriti >= 4 },
    { tekst: re4nik.stamp3, ok: poseteni >= 3 },
    { tekst: re4nik.stamp4, ok: obeshtani === 5 },
    { tekst: re4nik.stamp5, ok: izigranaIgra },
    { tekst: re4nik.stamp6, ok: verniQuiz >= 5 }
  ];

  var box = document.getElementById("pasportPechati");
  if (!box) return;
  box.innerHTML = "";
  for (var p = 0; p < pechati.length; p++) {
    var el = document.createElement("div");
    el.className = "pechat-kletka" + (pechati[p].ok ? " spechelen" : "");
    el.textContent = (pechati[p].ok ? "✅ " : "⬜ ") + pechati[p].tekst;
    box.appendChild(el);
  }
}

function smeniTema() {
  tamnaTema = !tamnaTema;
  if (tamnaTema) {
    document.body.classList.add("tamna-tema");
  } else {
    document.body.classList.remove("tamna-tema");
  }
  sviriZvuk("klik");
  obnoviTemaButon();
}

function obnoviTemaButon() {
  var re4nik = prevodi[ezik];
  var btn = document.getElementById("temaBtn");
  if (!btn) return;
  btn.textContent = tamnaTema ? re4nik.btnLight : re4nik.btnDark;
}

function smeniZvuk() {
  zvukVklu4en = !zvukVklu4en;
  if (zvukVklu4en) {
    sviriZvuk("klik");
  }
  obnoviZvukButon();
}

function obnoviZvukButon() {
  var re4nik = prevodi[ezik];
  var btn = document.getElementById("zvukBtn");
  if (!btn) return;
  btn.textContent = zvukVklu4en ? re4nik.btnSoundOn : re4nik.btnSoundOff;
}

function smeniEzika() {
  ezik = ezik === "bg" ? "en" : "bg";
  sviriZvuk("klik");
  document.documentElement.lang = ezik;
  smeniTekstove();
  obnoviTemaButon();
  obnoviZvukButon();
  obnoviPasport();
  pokajiFakt();
  pokajiSloiInfo(izbranSloiInfo);
  pokajiHranitelnaVeriga(teku6tVerigaEtap);
  pokajiVidove();
  pokajiBrqgButoni();
  pokajiMqsto(izbranoMqsto);
  proveriObe6tanieStatus();
  pokajiTest();
  obnoviTabloPo4istvane();
  obnoviMoreArenaSnimka();
  obnoviTrudnostButon();
  obnoviPametTekst();
  obnoviSloiTekst();
  pokajiGatanka();
  obnoviDelfinTablo();
  narisuvaiDelfinScena();
  obnoviRang();
  if (otvorenVidIndeks !== -1) {
    otvoriVidModal(otvorenVidIndeks);
  }
}

function smeniTekstove() {
  var re4nik = prevodi[ezik];
  document.getElementById("ezikBtn").textContent = re4nik.btnEzik;
  document.getElementById("tarsene").placeholder = re4nik.tarsenePlaceholder;

  var elementi = document.querySelectorAll("[data-prevod]");
  for (var i = 0; i < elementi.length; i++) {
    var klu4 = elementi[i].getAttribute("data-prevod");
    if (re4nik[klu4]) {
      elementi[i].innerHTML = re4nik[klu4];
    }
  }
}

function pokajiFakt() {
  document.getElementById("faktTekst").textContent = naukiFakti[teku6tFaktIndeks][ezik];
}

function sledva6tFakt() {
  sviriZvuk("klik");
  teku6tFaktIndeks = (teku6tFaktIndeks + 1) % naukiFakti.length;
  pokajiFakt();
}

function pokajiSloiInfo(tip) {
  izbranSloiInfo = tip;
  if (tip === "deep") {
    sloiIzsledvan = true;
    obnoviPasport();
  }
  var obj = sloeveInfoDanni[tip];
  var d = obj[ezik];
  var re4nik = prevodi[ezik];
  var rovHtml = "";
  if (tip === "deep") {
    rovHtml =
      '<div class="rov-kutiq" onmousemove="dvijiRovFenerche(event, this)" ontouchmove="dvijiRovFenerche(event, this)">' +
        '<div class="rov-etiket">' + re4nik.rovEtiket + '</div>' +
        '<div class="rov-predmeti">' +
          '<div class="rov-predmet"><span>🏺</span>' + re4nik.rovItem1 + '</div>' +
          '<div class="rov-predmet"><span>⛵</span>' + re4nik.rovItem2 + '</div>' +
          '<div class="rov-predmet"><span>🦠</span>' + re4nik.rovItem3 + '</div>' +
        '</div>' +
        '<div class="rov-tamnina" id="rovTamnina"></div>' +
      '</div>';
  }
  document.getElementById("sloiDetaliBox").innerHTML =
    '<div class="sloi-detali">' +
      '<img src="' + obj.snimka + '" alt="' + d.zaglavie + '" onerror="snimkaGreshka(this, \'🌊\', \'Воден слой на Черно море\');">' +
      '<div>' +
        '<h3>' + d.zaglavie + '</h3>' +
        '<p style="font-size:14px;">' + d.tekst + '</p>' +
        '<div class="sloi-stat-red">' +
          '<span class="sloi-hapche">' + d.stat1 + '</span>' +
          '<span class="sloi-hapche">' + d.stat2 + '</span>' +
          '<span class="sloi-hapche">' + d.stat3 + '</span>' +
        '</div>' +
        rovHtml +
      '</div>' +
    '</div>';
}

function dvijiRovFenerche(ev, kutiq) {
  var rect = kutiq.getBoundingClientRect();
  var klientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
  var klientY = ev.touches ? ev.touches[0].clientY : ev.clientY;
  var x = klientX - rect.left;
  var y = klientY - rect.top;
  var tamnina = kutiq.querySelector(".rov-tamnina");
  if (tamnina) {
    tamnina.style.setProperty("--fx", x + "px");
    tamnina.style.setProperty("--fy", y + "px");
  }
}

function pokajiHranitelnaVeriga(indeks) {
  teku6tVerigaEtap = indeks;
  var etapiBox = document.getElementById("verigaEtapi");
  etapiBox.innerHTML = "";

  for (var i = 0; i < verigaDanni.length; i++) {
    (function(st) {
      var v = verigaDanni[st];
      var btn = document.createElement("button");
      btn.className = "veriga-btn" + (st === indeks ? " aktiven" : "");
      btn.innerHTML =
        '<img src="' + v.snimka + '" alt="' + v[ezik].btn + '" onerror="this.style.display=\'none\';">' +
        '<span>' + v[ezik].btn + '</span>';
      btn.onclick = function() {
        sviriZvuk("klik");
        pokajiHranitelnaVeriga(st);
      };
      etapiBox.appendChild(btn);
    })(i);
  }

  var izbran = verigaDanni[indeks];
  var d = izbran[ezik];
  document.getElementById("verigaInfo").innerHTML =
    '<div class="veriga-info">' +
      '<img src="' + izbran.snimka + '" alt="' + d.zaglavie + '" onerror="snimkaGreshka(this, \'🐟\', \'Хранителна верига\');">' +
      '<div>' +
        '<h3>' + d.zaglavie + '</h3>' +
        '<p style="font-size:14px;">' + d.tekst + '</p>' +
      '</div>' +
    '</div>';
}

function izberiGrupa(novaGrupa, btn) {
  grupa = novaGrupa;
  sviriZvuk("klik");
  var filtri = document.querySelectorAll(".filtar");
  for (var i = 0; i < filtri.length; i++) {
    filtri[i].classList.remove("aktiven");
  }
  if (btn) btn.classList.add("aktiven");
  pokajiVidove();
}

function preklu4iLubim(ev, indeks) {
  ev.stopPropagation();
  lubimiVidove[indeks] = !lubimiVidove[indeks];
  sviriZvuk(lubimiVidove[indeks] ? "uspeh" : "klik");
  pokajiVidove();
}

function pokajiVidove() {
  var spisak = document.getElementById("vidoveSpisak");
  var tekst = document.getElementById("tarsene").value.toLowerCase().trim();
  var re4nik = prevodi[ezik];
  spisak.innerHTML = "";

  var otkritiBroi = 0;
  var lubimiBroi = 0;
  for (var k = 0; k < otkritiVidove.length; k++) {
    if (otkritiVidove[k]) otkritiBroi++;
    if (lubimiVidove[k]) lubimiBroi++;
  }
  document.getElementById("otkritiqBar").textContent =
    re4nik.fieldLogPrefix + " " + otkritiBroi + " / " + vidove.length + " " + re4nik.fieldLogSuffix;
  document.getElementById("lubimiBar").textContent =
    re4nik.favLogPrefix + " " + lubimiBroi;

  var pokazani = 0;
  for (var i = 0; i < vidove.length; i++) {
    (function(indeks) {
      var v = vidove[indeks];
      var info = v[ezik];
      var grupaSravnenie =
        grupa === "all" ||
        (grupa === "favorites" && lubimiVidove[indeks]) ||
        v.grupa === grupa;
      var tekstSravnenie =
        info.ime.toLowerCase().indexOf(tekst) !== -1 ||
        v.latinsko.toLowerCase().indexOf(tekst) !== -1 ||
        info.mestoobitanie.toLowerCase().indexOf(tekst) !== -1;

      if (grupaSravnenie && tekstSravnenie) {
        pokazani++;
        var karta = document.createElement("div");
        karta.className = "karta";
        var otkritZnachka = otkritiVidove[indeks]
          ? '<span class="karta-otkrita-znak">' + re4nik.discoveredBadge + '</span>'
          : "";
        var lubimKlas = lubimiVidove[indeks] ? "lubim-btn lubim" : "lubim-btn";
        var lubimIkonka = lubimiVidove[indeks] ? "❤️" : "🤍";

        karta.innerHTML =
          '<div class="snimka-box">' +
            '<button class="' + lubimKlas + '" onclick="preklu4iLubim(event, ' + indeks + ')" aria-label="Любим вид">' + lubimIkonka + '</button>' +
            '<img src="' + v.snimka + '" alt="' + info.ime + '" onerror="snimkaGreshka(this, \'' + v.ikonka + '\', \'' + info.ime.replace(/'/g, "") + '\');">' +
            '<span class="snimka-iztochnik">📷 Wikimedia Commons</span>' +
            otkritZnachka +
          '</div>' +
          '<div class="karta-info">' +
            '<span class="tag ' + v.tagKlas + '">' + info.tag + '</span>' +
            '<h3>' + info.ime + '</h3>' +
            '<p class="latinsko">' + v.latinsko + '</p>' +
            '<p><strong>' + re4nik.lblHabitat + '</strong> ' + info.mestoobitanie + '</p>' +
            '<span class="statut">' + info.statut + '</span>' +
          '</div>';

        karta.onclick = function() {
          sviriZvuk("klik");
          otvoriVidModal(indeks);
        };
        karta.onmousemove = function(ev) {
          var rect = karta.getBoundingClientRect();
          var x = ev.clientX - rect.left;
          var y = ev.clientY - rect.top;
          var rotY = ((x / rect.width) - 0.5) * 9;
          var rotX = (0.5 - (y / rect.height)) * 9;
          karta.style.setProperty("--mx", x + "px");
          karta.style.setProperty("--my", y + "px");
          karta.style.transform = "perspective(750px) rotateX(" + rotX.toFixed(1) + "deg) rotateY(" + rotY.toFixed(1) + "deg) translateY(-4px)";
        };
        karta.onmouseleave = function() {
          karta.style.transform = "";
        };
        spisak.appendChild(karta);
      }
    })(i);
  }

  if (pokazani === 0 && grupa === "favorites") {
    spisak.innerHTML = '<p style="font-weight:600; padding:12px;">' + re4nik.noFavMsg + '</p>';
  }
}

function otvoriVidModal(indeks) {
  otvorenVidIndeks = indeks;
  if (!otkritiVidove[indeks]) {
    otkritiVidove[indeks] = true;
    pokajiVidove();
    obnoviRang();
    obnoviPasport();
  }
  var v = vidove[indeks];
  var info = v[ezik];
  var re4nik = prevodi[ezik];

  var modalSnimkaBox = document.querySelector(".modal-snimka");
  modalSnimkaBox.innerHTML =
    '<img id="modalSnimka" src="' + v.snimka + '" alt="' + info.ime + '" onerror="snimkaGreshka(this, \'' + v.ikonka + '\', \'' + info.ime.replace(/'/g, "") + '\');">' +
    '<span class="snimka-iztochnik">📷 Wikimedia Commons</span>';

  var tagEl = document.getElementById("modalTag");
  tagEl.className = "tag " + v.tagKlas;
  tagEl.textContent = info.tag;

  document.getElementById("modalIme").textContent = info.ime;
  document.getElementById("modalLatinsko").textContent = v.latinsko;
  document.getElementById("modalMestoobitanie").innerHTML = "<strong>" + re4nik.lblHabitat + "</strong> " + info.mestoobitanie;
  document.getElementById("modalHrana").innerHTML = "<strong>" + re4nik.lblDiet + "</strong> " + info.hrana;
  document.getElementById("modalFakt").innerHTML = "<strong>" + re4nik.lblFact + "</strong> " + info.fakt;
  document.getElementById("modalStatut").textContent = info.statut;

  document.getElementById("vidModal").classList.add("otvoren");
}

function navigiraiVidModal(posoka) {
  if (otvorenVidIndeks === -1) return;
  sviriZvuk("klik");
  var novIndeks = (otvorenVidIndeks + posoka + vidove.length) % vidove.length;
  otvoriVidModal(novIndeks);
}

function zatvoriVidModal(ev) {
  if (ev.target && ev.target.id === "vidModal") {
    zatvoriVidModalDirektno();
  }
}

function zatvoriVidModalDirektno() {
  otvorenVidIndeks = -1;
  document.getElementById("vidModal").classList.remove("otvoren");
}

function pokajiBrqgButoni() {
  var box = document.getElementById("brqgButoni");
  box.innerHTML = "";
  for (var i = 0; i < mesta.length; i++) {
    (function(indeks) {
      var m = mesta[indeks];
      var btn = document.createElement("button");
      btn.className = "brqg-btn" + (indeks === izbranoMqsto ? " aktiven" : "");
      btn.innerHTML =
        '<img src="' + m.snimka + '" alt="' + m[ezik].btn + '" onerror="this.style.display=\'none\';">' +
        '<span>' + m[ezik].btn + '</span>';
      btn.onclick = function() {
        sviriZvuk("klik");
        pokajiMqsto(indeks);
      };
      box.appendChild(btn);
    })(i);
  }
}

function pokajiMqsto(indeks) {
  izbranoMqsto = indeks;
  poseteniMesta[indeks] = true;
  obnoviPasport();

  var mqstoObj = mesta[indeks];
  var m = mqstoObj[ezik];
  var re4nik = prevodi[ezik];

  var butoni = document.querySelectorAll(".brqg-btn");
  for (var i = 0; i < butoni.length; i++) {
    if (i === indeks) {
      butoni[i].classList.add("aktiven");
    } else {
      butoni[i].classList.remove("aktiven");
    }
  }

  for (var p = 0; p < mesta.length; p++) {
    var pin = document.getElementById("pin" + p);
    if (pin) {
      if (p === indeks) {
        pin.setAttribute("fill", "#ef476f");
        pin.setAttribute("r", "10");
      } else {
        pin.setAttribute("fill", "#ffd166");
        pin.setAttribute("r", "8");
      }
    }
  }

  var brqgEkran = document.getElementById("brqgInfo");
  brqgEkran.style.animation = "none";
  brqgEkran.offsetHeight;
  brqgEkran.style.animation = "poqva 0.35s ease";
  brqgEkran.innerHTML =
    '<div class="brqg-snimka-box">' +
      '<img src="' + mqstoObj.snimka + '" alt="' + m.zaglavie + '" onerror="snimkaGreshka(this, \'🏖️\', \'' + m.zaglavie.replace(/'/g, "") + '\');">' +
      '<span class="snimka-iztochnik">📷 Wikimedia Commons</span>' +
    '</div>' +
    '<h3>' + m.zaglavie + '</h3>' +
    '<p class="brqg-pod">' + m.podzaglavie + '</p>' +
    '<p>' + m.opisanie + '</p>' +
    '<p class="brqg-vidove"><strong>' + re4nik.lblCoastSpecies + '</strong> ' + m.vidove + '</p>';
}

function proveriObe6tanie(indeks, checkbox) {
  obe6taniq[indeks] = checkbox.checked;
  sviriZvuk(checkbox.checked ? "uspeh" : "klik");
  proveriObe6tanieStatus();
  obnoviRang();
  obnoviPasport();
}

function proveriObe6tanieStatus() {
  var re4nik = prevodi[ezik];
  var broi = 0;
  for (var i = 0; i < obe6taniq.length; i++) {
    if (obe6taniq[i]) broi++;
  }
  var statusEl = document.getElementById("obe6tanieStatus");
  var tekst = re4nik.pledgePrefix + " " + broi + " / 5";
  if (broi === 5) {
    tekst = tekst + " " + re4nik.pledgeDone;
    if (!obe6taniePraznuvano) {
      obe6taniePraznuvano = true;
      pusniKonfeti();
    }
  }
  statusEl.textContent = tekst;
}

function pokajiTest() {
  var box = document.getElementById("testVaprosi");
  box.innerHTML = "";
  var otgovoreniBroi = 0;

  for (var i = 0; i < vaprosi.length; i++) {
    if (otgovori[i] !== null) otgovoreniBroi++;

    (function(vIndeks) {
      var v = vaprosi[vIndeks];
      var d = v[ezik];
      var izbran = otgovori[vIndeks];
      var otgovoreno = izbran !== null;

      var blok = document.createElement("div");
      blok.className = "vapros-box";

      var goren = document.createElement("div");
      goren.className = "vapros-goren";

      var img = document.createElement("img");
      img.className = "vapros-snimka";
      img.src = v.snimka;
      img.alt = "Снимка към въпроса";
      img.onerror = function() {
        this.style.display = "none";
      };
      goren.appendChild(img);

      var qTitle = document.createElement("strong");
      qTitle.textContent = d.q;
      goren.appendChild(qTitle);
      blok.appendChild(goren);

      var opciiDiv = document.createElement("div");
      opciiDiv.className = "opcii-spisak";

      for (var j = 0; j < d.opcii.length; j++) {
        (function(oIndeks) {
          var btn = document.createElement("button");
          btn.className = "opciq-btn";
          btn.textContent = d.opcii[oIndeks];

          if (otgovoreno) {
            btn.disabled = true;
            if (oIndeks === v.veren) {
              btn.classList.add("veren");
            } else if (oIndeks === izbran) {
              btn.classList.add("gre6en");
            }
          }

          btn.onclick = function() {
            otgovori[vIndeks] = oIndeks;
            posledenKlik = vIndeks;
            sviriZvuk(oIndeks === v.veren ? "uspeh" : "gre6ka");
            pokajiTest();
          };

          opciiDiv.appendChild(btn);
        })(j);
      }

      blok.appendChild(opciiDiv);

      if (otgovoreno) {
        var fb = document.createElement("p");
        fb.className = "obqsnenie";
        if (izbran === v.veren) {
          fb.style.color = "#1f7a34";
          fb.textContent = "✓ " + d.obqsnenie;
        } else {
          fb.style.color = "#b82525";
          fb.textContent = "✗ " + d.obqsnenie;
        }
        blok.appendChild(fb);
      }

      box.appendChild(blok);
    })(i);
  }

  obnoviTo4ki(otgovoreniBroi);
}

function obnoviTo4ki(otgovoreniBroi) {
  var re4nik = prevodi[ezik];
  var broi = 0;
  for (var i = 0; i < vaprosi.length; i++) {
    if (otgovori[i] === vaprosi[i].veren) {
      broi++;
    }
  }
  var tekst = re4nik.scoreLbl + " " + broi + " / " + vaprosi.length;
  if (broi === vaprosi.length) {
    tekst = tekst + " " + re4nik.perfectLbl;
    if (!quizKonfetiPraznuvano) {
      quizKonfetiPraznuvano = true;
      pusniKonfeti();
    }
  }
  document.getElementById("to4kiBox").textContent = tekst;
  document.getElementById("quizProgresBar").style.width = ((otgovoreniBroi / vaprosi.length) * 100) + "%";

  var diploma = document.getElementById("diplomaBox");
  if (otgovoreniBroi === vaprosi.length) {
    var pokazanoIme = uchenikIme.trim() ? uchenikIme.trim() : re4nik.diplomaDefaultName;
    diploma.innerHTML =
      '<div class="diploma-box">' +
        '<h3 style="font-size:21px;">🏅 ' + re4nik.diplomaTitle + '</h3>' +
        '<p style="margin-top:8px;">' + re4nik.diplomaAwardedTo + ' <strong class="rakopis" id="diplomaImeTekst" style="font-size:30px; color:#073b4c;">' + pokazanoIme + '</strong></p>' +
        '<p>' + re4nik.diplomaBody + ' <strong>' + broi + ' / ' + vaprosi.length + '</strong>!</p>' +
        '<div class="ime-input-red">' +
          '<input type="text" id="uchenikImeInput" maxlength="32" value="' + uchenikIme.replace(/"/g, "&quot;") + '" placeholder="' + re4nik.diplomaNamePlaceholder + '" oninput="obnoviUchenikIme(this.value)">' +
          '<button class="btn-fakt" onclick="window.print()">' + re4nik.btnPrintDiploma + '</button>' +
        '</div>' +
      '</div>';
  } else {
    diploma.innerHTML = "";
  }
  obnoviRang();
  obnoviPasport();
}

function obnoviUchenikIme(novoIme) {
  uchenikIme = novoIme;
  var imeSpan = document.getElementById("diplomaImeTekst");
  if (imeSpan) {
    imeSpan.textContent = uchenikIme.trim() ? uchenikIme.trim() : prevodi[ezik].diplomaDefaultName;
  }
}

function obnoviRang() {
  var re4nik = prevodi[ezik];
  var otkriti = 0;
  for (var i = 0; i < otkritiVidove.length; i++) {
    if (otkritiVidove[i]) otkriti++;
  }
  var obeshtani = 0;
  for (var j = 0; j < obe6taniq.length; j++) {
    if (obe6taniq[j]) obeshtani++;
  }
  var verniQuiz = 0;
  for (var k = 0; k < vaprosi.length; k++) {
    if (otgovori[k] === vaprosi[k].veren) verniQuiz++;
  }

  var obshtProgres = otkriti + obeshtani + verniQuiz;
  var rangTekst = re4nik.rank1;
  if (obshtProgres >= 16) {
    rangTekst = re4nik.rank3;
  } else if (obshtProgres >= 7) {
    rangTekst = re4nik.rank2;
  }
  document.getElementById("rangZnachka").textContent = rangTekst;
}

function restartTest() {
  sviriZvuk("klik");
  otgovori = [null, null, null, null, null, null, null];
  posledenKlik = -1;
  quizKonfetiPraznuvano = false;
  pokajiTest();
}
