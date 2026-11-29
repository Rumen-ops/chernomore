function izberiIgra(imeIgra, btn) {
  sviriZvuk("klik");
  var tabove = document.querySelectorAll(".igra-tab");
  for (var i = 0; i < tabove.length; i++) {
    tabove[i].classList.remove("aktiven");
  }
  btn.classList.add("aktiven");

  var paneli = document.querySelectorAll(".igra-panel");
  for (var j = 0; j < paneli.length; j++) {
    paneli[j].classList.remove("aktiven");
  }
  document.getElementById("panel-" + imeIgra).classList.add("aktiven");
  if (imeIgra === "delfin") {
    nastroiDelfinKanvas();
  }
}

/* Мини игра 1: Почисти морето! */
var moreAreni = [
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Bolata_E2.jpg?width=1024",
    bg: "Залив Болата, България",
    en: "Bolata Cove, Bulgaria"
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Cape_Kaliakra.jpg?width=1024",
    bg: "Нос Калиакра, България",
    en: "Cape Kaliakra, Bulgaria"
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Beach_of_Varna.jpg?width=1024",
    bg: "Варненски залив, България",
    en: "Varna Bay, Bulgaria"
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Irakli_Beach_August.jpg?width=1024",
    bg: "Плаж Иракли, България",
    en: "Irakli Beach, Bulgaria"
  }
];

var teku6taArena = 0;
var burqRejim = false;
var po4istvaneAktivna = false;
var po4istvaneTo4ki = 0;
var po4istvaneKombo = 1;
var po4istvaneJivoti = 3;
var po4istvaneVreme = 30;
var po4istvaneRekord = 0;
var po4istvaneTaimer = null;
var po4istvaneSpawnTaimer = null;

function obnoviMoreArenaSnimka() {
  var pole = document.getElementById("morePole");
  var etiket = document.getElementById("moreLokaciqEtiket");
  if (!pole || !etiket) return;
  var arena = moreAreni[teku6taArena];
  pole.style.backgroundImage = 'url("' + arena.snimka + '")';
  etiket.textContent = arena[ezik];
}

function smeniMoreArena() {
  sviriZvuk("klik");
  teku6taArena = (teku6taArena + 1) % moreAreni.length;
  obnoviMoreArenaSnimka();
}

function smeniTrudnostPo4istvane() {
  burqRejim = !burqRejim;
  sviriZvuk("klik");
  obnoviTrudnostButon();
}

function obnoviTrudnostButon() {
  var btn = document.getElementById("trudnostBtn");
  if (!btn) return;
  btn.textContent = burqRejim ? prevodi[ezik].btnTrudnostStorm : prevodi[ezik].btnTrudnostCalm;
}

function obnoviTabloPo4istvane() {
  var sarca = "";
  for (var i = 0; i < po4istvaneJivoti; i++) sarca += "❤️";
  if (po4istvaneJivoti <= 0) sarca = "💔";
  var komboOgan = po4istvaneKombo >= 3 ? " 🔥" : "";

  if (ezik === "bg") {
    document.getElementById("po4istvaneTo4ki").textContent = "Точки: " + po4istvaneTo4ki;
    document.getElementById("po4istvaneKombo").textContent = "Комбо: x" + po4istvaneKombo + komboOgan;
    document.getElementById("po4istvaneJivoti").textContent = "Животи: " + sarca;
    document.getElementById("po4istvaneVreme").textContent = "Време: " + po4istvaneVreme + "с";
    document.getElementById("po4istvaneRekord").textContent = "Рекорд: " + po4istvaneRekord;
  } else {
    document.getElementById("po4istvaneTo4ki").textContent = "Score: " + po4istvaneTo4ki;
    document.getElementById("po4istvaneKombo").textContent = "Combo: x" + po4istvaneKombo + komboOgan;
    document.getElementById("po4istvaneJivoti").textContent = "Lives: " + sarca;
    document.getElementById("po4istvaneVreme").textContent = "Time: " + po4istvaneVreme + "s";
    document.getElementById("po4istvaneRekord").textContent = "Best: " + po4istvaneRekord;
  }

  var chistotaProcent = Math.min(100, Math.max(10, 15 + Math.round(po4istvaneTo4ki / 3)));
  document.getElementById("chistotaBar").style.width = chistotaProcent + "%";
}

function startIgraPo4istvane() {
  sviriZvuk("klik");
  izigranaIgra = true;
  obnoviPasport();

  if (po4istvaneTaimer) clearInterval(po4istvaneTaimer);
  if (po4istvaneSpawnTaimer) clearInterval(po4istvaneSpawnTaimer);

  var pole = document.getElementById("morePole");
  var stari = pole.querySelectorAll(".pada6t-predmet, .plava6t-tekst");
  for (var i = 0; i < stari.length; i++) {
    stari[i].remove();
  }

  var startEkran = document.getElementById("moreStartEkran");
  if (startEkran) startEkran.style.display = "none";

  po4istvaneAktivna = true;
  po4istvaneTo4ki = 0;
  po4istvaneKombo = 1;
  po4istvaneJivoti = 3;
  po4istvaneVreme = 30;
  obnoviTabloPo4istvane();

  po4istvaneTaimer = setInterval(function() {
    if (!po4istvaneAktivna) return;
    po4istvaneVreme--;
    obnoviTabloPo4istvane();
    if (po4istvaneVreme <= 0) {
      priklu4iPo4istvane(prevodi[ezik].gameOverTitle);
    }
  }, 1000);

  sazdaiPada6tPredmet();
  po4istvaneSpawnTaimer = setInterval(function() {
    if (po4istvaneAktivna) sazdaiPada6tPredmet();
  }, burqRejim ? 480 : 650);
}

function sazdaiPada6tPredmet() {
  var pole = document.getElementById("morePole");
  if (!pole || !po4istvaneAktivna) return;

  var bokluci = ["🛍️", "🥤", "🍾", "🥫", "🛢️"];
  var jivotni = ["🐬", "🐟", "🦀", "🐴"];
  var r = Math.random();
  var tip = "bokluk";
  var ikonka = bokluci[Math.floor(Math.random() * bokluci.length)];

  if (r < 0.11) {
    tip = "zvezda";
    ikonka = "⭐";
  } else if (r < 0.42) {
    tip = "jivotno";
    ikonka = jivotni[Math.floor(Math.random() * jivotni.length)];
  }

  var el = document.createElement("div");
  el.className = "pada6t-predmet";
  el.textContent = ikonka;

  var maxX = Math.max(40, (pole.clientWidth || 320) - 52);
  var x = 14 + Math.floor(Math.random() * maxX);
  var y = -36;
  var skorost = (burqRejim ? 3.0 : 2.0) + Math.random() * 2.1;
  var valnaFaza = Math.random() * Math.PI * 2;
  var hvanat = false;
  var mnojitel = burqRejim ? 2 : 1;

  el.style.left = x + "px";
  el.style.top = y + "px";

  el.onpointerdown = function(ev) {
    ev.preventDefault();
    if (!po4istvaneAktivna || hvanat) return;
    hvanat = true;

    if (tip === "bokluk") {
      var specheleni = 10 * po4istvaneKombo * mnojitel;
      po4istvaneTo4ki += specheleni;
      po4istvaneKombo = Math.min(5, po4istvaneKombo + 1);
      if (po4istvaneTo4ki > po4istvaneRekord) po4istvaneRekord = po4istvaneTo4ki;
      sviriZvuk("uspeh");
      pokajiPlava6tTekst(pole, x, y, "+" + specheleni, "#a7f3d0");
    } else if (tip === "zvezda") {
      po4istvaneTo4ki += 30 * mnojitel;
      po4istvaneVreme = Math.min(45, po4istvaneVreme + 2);
      if (po4istvaneTo4ki > po4istvaneRekord) po4istvaneRekord = po4istvaneTo4ki;
      sviriZvuk("uspeh");
      pokajiPlava6tTekst(pole, x, y, "+" + (30 * mnojitel) + " & +2с!", "#ffd166");
    } else {
      po4istvaneKombo = 1;
      po4istvaneJivoti--;
      sviriZvuk("gre6ka");
      pokajiPlava6tTekst(pole, x, y, "-1 ❤️", "#ff8787");
      pole.classList.remove("tresene-pole");
      pole.offsetHeight;
      pole.classList.add("tresene-pole");
      if (po4istvaneJivoti <= 0) {
        el.remove();
        obnoviTabloPo4istvane();
        priklu4iPo4istvane(prevodi[ezik].gameOverLivesTitle);
        return;
      }
    }

    el.remove();
    obnoviTabloPo4istvane();
  };

  pole.appendChild(el);

  var padane = setInterval(function() {
    if (!po4istvaneAktivna || hvanat) {
      clearInterval(padane);
      if (el.parentNode) el.remove();
      return;
    }
    y += skorost;
    valnaFaza += burqRejim ? 0.12 : 0.08;
    var novX = Math.max(8, Math.min(maxX, x + Math.sin(valnaFaza) * (burqRejim ? 22 : 14)));
    el.style.top = y + "px";
    el.style.left = novX + "px";

    if (y > (pole.clientHeight || 350) + 10) {
      clearInterval(padane);
      if (el.parentNode) el.remove();
    }
  }, 24);
}

function pokajiPlava6tTekst(pole, x, y, tekst, cvqt) {
  var p = document.createElement("div");
  p.className = "plava6t-tekst";
  p.textContent = tekst;
  p.style.left = x + "px";
  p.style.top = Math.max(12, y) + "px";
  p.style.color = cvqt;
  pole.appendChild(p);
  setTimeout(function() {
    if (p.parentNode) p.remove();
  }, 820);
}

function priklu4iPo4istvane(zaglavie) {
  po4istvaneAktivna = false;
  if (po4istvaneTaimer) clearInterval(po4istvaneTaimer);
  if (po4istvaneSpawnTaimer) clearInterval(po4istvaneSpawnTaimer);

  var pole = document.getElementById("morePole");
  var stari = pole.querySelectorAll(".pada6t-predmet");
  for (var i = 0; i < stari.length; i++) {
    stari[i].remove();
  }

  var startEkran = document.getElementById("moreStartEkran");
  if (startEkran) {
    startEkran.style.display = "flex";
    startEkran.innerHTML =
      '<h3 style="color:#ffd166;">' + zaglavie + ' ' + po4istvaneTo4ki + '</h3>' +
      '<p>' + prevodi[ezik].po4istvanePravila + '</p>' +
      '<button class="btn-igra" onclick="startIgraPo4istvane()">' + prevodi[ezik].btnStartPo4istvane + '</button>';
  }
  if (po4istvaneTo4ki >= 120) {
    pusniKonfeti();
  }
}

/* Мини игра 3: Морска памет */
var pametDanni = [
  {
    id: "dolphin",
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Tursiops_truncatus_01.jpg?width=640",
    bg: "Черноморска афала",
    en: "Bottlenose Dolphin"
  },
  {
    id: "turbot",
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Scophthalmus_maximus.jpg?width=640",
    bg: "Калкан",
    en: "Turbot (Kalkan)"
  },
  {
    id: "seahorse",
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Hippocampus_guttulatus_Rab_02.jpg?width=640",
    bg: "Морско конче",
    en: "Seahorse"
  },
  {
    id: "mussel",
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Mytilus_galloprovincialis.jpg?width=640",
    bg: "Черна мида",
    en: "Black Sea Mussel"
  },
  {
    id: "jellyfish",
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Aurelia_aurita_(Cnidaria)_Luc_Viatour.jpg?width=640",
    bg: "Ушата медуза",
    en: "Moon Jellyfish"
  },
  {
    id: "sandlily",
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Pancratium_maritimum_-_Sea_Daffodil_26.jpg?width=640",
    bg: "Пясъчна лилия",
    en: "Sand Lily"
  }
];

var pametKarti = [];
var obarnatiKarti = [];
var poznatiDvoiki = 0;
var pametHodove = 0;
var pametZaklu4eno = false;
var pametRaundId = 0;

function napraviPamet() {
  pametRaundId++;
  pametKarti = [];
  obarnatiKarti = [];
  poznatiDvoiki = 0;
  pametHodove = 0;
  pametZaklu4eno = false;
  document.getElementById("pametPobedaBox").innerHTML = "";

  for (var i = 0; i < pametDanni.length; i++) {
    pametKarti.push(pametDanni[i]);
    pametKarti.push(pametDanni[i]);
  }

  for (var j = pametKarti.length - 1; j > 0; j--) {
    var r = Math.floor(Math.random() * (j + 1));
    var temp = pametKarti[j];
    pametKarti[j] = pametKarti[r];
    pametKarti[r] = temp;
  }

  var mreja = document.getElementById("pametMreja");
  mreja.innerHTML = "";

  for (var k = 0; k < pametKarti.length; k++) {
    (function(indeks) {
      var item = pametKarti[indeks];
      var karta = document.createElement("div");
      karta.className = "pamet-karta";
      karta.setAttribute("data-id", item.id);
      karta.innerHTML =
        '<div class="pamet-vatreshna">' +
          '<div class="pamet-grab">🌊</div>' +
          '<div class="pamet-lico">' +
            '<img src="' + item.snimka + '" alt="' + item[ezik] + '" onerror="this.style.display=\'none\';">' +
            '<span id="pametIme' + indeks + '">' + item[ezik] + '</span>' +
          '</div>' +
        '</div>';

      karta.onclick = function() {
        if (pametZaklu4eno) return;
        if (karta.classList.contains("obarnata") || karta.classList.contains("poznata")) return;

        sviriZvuk("klik");
        karta.classList.add("obarnata");
        obarnatiKarti.push(karta);

        if (obarnatiKarti.length === 2) {
          pametHodove++;
          pametZaklu4eno = true;
          var parva = obarnatiKarti[0];
          var vtora = obarnatiKarti[1];
          var teku6tRaund = pametRaundId;

          if (parva.getAttribute("data-id") === vtora.getAttribute("data-id")) {
            setTimeout(function() {
              if (teku6tRaund !== pametRaundId) return;
              parva.classList.add("poznata");
              vtora.classList.add("poznata");
              poznatiDvoiki++;
              obarnatiKarti = [];
              pametZaklu4eno = false;
              sviriZvuk("uspeh");
              obnoviPametTekst();
              if (poznatiDvoiki === pametDanni.length) {
                izigranaIgra = true;
                obnoviPasport();
                pusniKonfeti();
              }
            }, 380);
          } else {
            setTimeout(function() {
              if (teku6tRaund !== pametRaundId) return;
              parva.classList.remove("obarnata");
              vtora.classList.remove("obarnata");
              obarnatiKarti = [];
              pametZaklu4eno = false;
            }, 800);
          }
          obnoviPametTekst();
        }
      };

      mreja.appendChild(karta);
    })(k);
  }

  obnoviPametTekst();
}

function obnoviPametTekst() {
  var re4nik = prevodi[ezik];
  for (var i = 0; i < pametKarti.length; i++) {
    var span = document.getElementById("pametIme" + i);
    if (span) span.textContent = pametKarti[i][ezik];
  }
  if (ezik === "bg") {
    document.getElementById("pametDvoiki").textContent = "Открити двойки: " + poznatiDvoiki + " / 6";
    document.getElementById("pametHodove").textContent = "Ходове: " + pametHodove;
  } else {
    document.getElementById("pametDvoiki").textContent = "Pairs Found: " + poznatiDvoiki + " / 6";
    document.getElementById("pametHodove").textContent = "Moves: " + pametHodove;
  }

  if (poznatiDvoiki === pametDanni.length) {
    var zvezdi = pametHodove <= 9 ? "⭐⭐⭐" : (pametHodove <= 13 ? "⭐⭐" : "⭐");
    document.getElementById("pametPobedaBox").innerHTML =
      '<div class="to4ki-box" style="margin-bottom:10px;">' + zvezdi + ' ' + re4nik.pametPobeda + '</div>';
  }
}

/* Мини игра 4: Горен или дълбок слой? */
var sloiDanni = [
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Tursiops_truncatus_01.jpg?width=640",
    sloi: "top",
    bg: { ime: "Черноморска афала", hint: "Диша въздух и ловува риба в осветените води." },
    en: { ime: "Black Sea Bottlenose Dolphin", hint: "Needs air to breathe and hunts fish in sunlit water." }
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Black_Sea_Nasa_May_25_2004.jpg?width=640",
    sloi: "deep",
    bg: { ime: "Безкислородна вода със сероводород", hint: "Няма никакъв разтворен кислород." },
    en: { ime: "Anoxic Hydrogen Sulfide Water", hint: "Contains no dissolved oxygen at all." }
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Zostera.jpg?width=640",
    sloi: "top",
    bg: { ime: "Подводни ливади от морска трева Зостера", hint: "Нуждае се от слънчева светлина за фотосинтеза." },
    en: { ime: "Zostera Seagrass Meadows", hint: "Needs sunlight for photosynthesis." }
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Black_Sea_Nasa_May_25_2004.jpg?width=640",
    sloi: "deep",
    bg: { ime: "Анаеробни серни бактерии", hint: "Микроорганизми, които оцеляват в пълна тъмнина без кислород." },
    en: { ime: "Anaerobic Sulfur Bacteria", hint: "Tiny organisms that survive in total darkness without oxygen." }
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Scophthalmus_maximus.jpg?width=640",
    sloi: "top",
    bg: { ime: "Черноморски калкан и хамсия", hint: "Рибите се нуждаят от разтворен кислород във водата." },
    en: { ime: "Black Sea Turbot & Anchovy", hint: "Fish require oxygen dissolved in seawater." }
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Black_Sea_Nasa_May_25_2004.jpg?width=640",
    sloi: "deep",
    bg: { ime: "Запазени древни дървени кораби", hint: "Дървото не гние тук, защото няма организми, дишащи кислород." },
    en: { ime: "Preserved Ancient Wooden Shipwrecks", hint: "Wood does not rot down here because oxygen-breathing organisms cannot live here." }
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Mytilus_galloprovincialis.jpg?width=640",
    sloi: "top",
    bg: { ime: "Черни морски миди по скалите", hint: "Живеят в крайбрежните води и филтрират планктон." },
    en: { ime: "Black Sea Mussels on Reefs", hint: "Live in coastal waters and filter phytoplankton." }
  }
];

var teku6tSloiIndeks = 0;
var sloiSeriq = 0;
var sloiRekord = 0;
var sloiZaklu4eno = false;
var sloiRaundId = 0;

function novKrugSloi() {
  sloiRaundId++;
  sloiZaklu4eno = false;
  var novIndeks = Math.floor(Math.random() * sloiDanni.length);
  if (novIndeks === teku6tSloiIndeks && sloiDanni.length > 1) {
    novIndeks = (novIndeks + 1) % sloiDanni.length;
  }
  teku6tSloiIndeks = novIndeks;

  var karta = sloiDanni[teku6tSloiIndeks];
  var img = document.getElementById("sloiKartaSnimka");
  img.style.display = "block";
  img.src = karta.snimka;

  document.getElementById("sloiOtgovor").textContent = "";
  document.getElementById("btnSloiGoren").disabled = false;
  document.getElementById("btnSloiDalbok").disabled = false;
  obnoviSloiTekst();
}

function obnoviSloiTekst() {
  var karta = sloiDanni[teku6tSloiIndeks];
  var re4nik = prevodi[ezik];
  document.getElementById("sloiKartaIme").textContent = karta[ezik].ime;
  document.getElementById("sloiKartaPodskazka").textContent = re4nik.sloiHintPrefix + " " + karta[ezik].hint;

  if (ezik === "bg") {
    document.getElementById("sloiSeriq").textContent = "Серия: " + sloiSeriq;
    document.getElementById("sloiRekord").textContent = "Най-добра серия: " + sloiRekord;
  } else {
    document.getElementById("sloiSeriq").textContent = "Streak: " + sloiSeriq;
    document.getElementById("sloiRekord").textContent = "Best Streak: " + sloiRekord;
  }
}

function proveriSloi(izbor) {
  if (sloiZaklu4eno) return;
  sloiZaklu4eno = true;
  document.getElementById("btnSloiGoren").disabled = true;
  document.getElementById("btnSloiDalbok").disabled = true;

  var karta = sloiDanni[teku6tSloiIndeks];
  var re4nik = prevodi[ezik];
  var otgEl = document.getElementById("sloiOtgovor");

  if (izbor === karta.sloi) {
    sloiSeriq++;
    if (sloiSeriq > sloiRekord) sloiRekord = sloiSeriq;
    if (sloiSeriq >= 3) {
      izigranaIgra = true;
      obnoviPasport();
    }
    sviriZvuk("uspeh");
    otgEl.style.color = "#1f7a34";
    otgEl.textContent = "✓ " + re4nik.sloiCorrect + " " + karta[ezik].hint;
  } else {
    sloiSeriq = 0;
    sviriZvuk("gre6ka");
    otgEl.style.color = "#b82525";
    otgEl.textContent = "✗ " + re4nik.sloiWrong + " " + karta[ezik].hint;
  }

  obnoviSloiTekst();
  var teku6tSloiRaund = sloiRaundId;
  setTimeout(function() {
    if (teku6tSloiRaund === sloiRaundId) {
      novKrugSloi();
    }
  }, 1500);
}

/* Мини игра 5: Кой съм аз? Гатанки */
var gatankiDanni = [
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Mytilus_galloprovincialis.jpg?width=640",
    bg: {
      tekst: "Живея прикрепена към скалите в тъмна черупка и филтрирам литри вода всеки час, за да чистя морето. Коя съм аз?",
      opcii: ["Черна морска мида", "Черноморска афала", "Пясъчна лилия"],
      otgovor: "Черна морска мида"
    },
    en: {
      tekst: "I live attached to Black Sea rocks in dark shells and filter liters of water every hour to keep the sea clean. Who am I?",
      opcii: ["Black Sea Mussel", "Bottlenose Dolphin", "Sand Lily"],
      otgovor: "Black Sea Mussel"
    },
    veren: 0
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Hippocampus_guttulatus_Rab_02.jpg?width=640",
    bg: {
      tekst: "Крия се в подводните ливади, хващам се с извита опашка за растенията, а таткото носи хайвера в торбичка! Кой съм аз?",
      opcii: ["Европейска хамсия", "Дългомуцунесто морско конче", "Ушата медуза"],
      otgovor: "Дългомуцунесто морско конче"
    },
    en: {
      tekst: "I hide in underwater seagrass meadows, hold onto plants with my curly tail, and the father carries the baby eggs! Who am I?",
      opcii: ["European Anchovy", "Long-Snouted Seahorse", "Moon Jellyfish"],
      otgovor: "Long-Snouted Seahorse"
    },
    veren: 1
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Scophthalmus_maximus.jpg?width=640",
    bg: {
      tekst: "Аз съм плоска дънна риба и двете ми очи са от лявата страна на тялото ми, за да се прикривам в пясъка. Кой съм аз?",
      opcii: ["Бодлива акула (Катран)", "Черноморски калкан", "Морски павур"],
      otgovor: "Черноморски калкан"
    },
    en: {
      tekst: "I am a flat bottom fish with both of my eyes on the left side of my body so I can camouflage in the sand. Who am I?",
      opcii: ["Spiny Dogfish", "Black Sea Turbot (Kalkan)", "Warty Crab"],
      otgovor: "Black Sea Turbot (Kalkan)"
    },
    veren: 1
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Pancratium_maritimum_-_Sea_Daffodil_26.jpg?width=640",
    bg: {
      tekst: "Аз съм рядко бяло цвете, което цъфти през август по южните пясъчни дюни като Аркутино и Ропотамо. Кое съм аз?",
      opcii: ["Пясъчна лилия", "Морска трева Зостера", "Водорасло Цистозира"],
      otgovor: "Пясъчна лилия"
    },
    en: {
      tekst: "I am a rare white flower blooming in August on southern sand dunes like Arkutino and Ropotamo. Who am I?",
      opcii: ["Sand Lily", "Zostera Seagrass", "Cystoseira Algae"],
      otgovor: "Sand Lily"
    },
    veren: 0
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Aurelia_aurita_(Cnidaria)_Luc_Viatour.jpg?width=640",
    bg: {
      tekst: "Състоя се от 95% вода, нося се леко близо до повърхността и имам 4 пръстена с форма на подкова. Коя съм аз?",
      opcii: ["Морска свиня", "Ушата медуза", "Морски ветрогон"],
      otgovor: "Ушата медуза"
    },
    en: {
      tekst: "I am made of 95% water, drift gently near the surface, and have 4 horseshoe-shaped rings inside my bell. Who am I?",
      opcii: ["Harbour Porpoise", "Moon Jellyfish", "Sea Holly"],
      otgovor: "Moon Jellyfish"
    },
    veren: 1
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Tursiops_truncatus_01.jpg?width=640",
    bg: {
      tekst: "Аз съм най-големият морски бозайник в Черно море и използвам щракащи звуци (ехолокация), за да намирам пасажи риба. Кой съм аз?",
      opcii: ["Черноморска афала", "Черна морска мида", "Европейска хамсия"],
      otgovor: "Черноморска афала"
    },
    en: {
      tekst: "I am the largest marine mammal in the Black Sea and use clicking echolocation sounds to find schools of fish. Who am I?",
      opcii: ["Black Sea Bottlenose Dolphin", "Black Sea Mussel", "European Anchovy"],
      otgovor: "Black Sea Bottlenose Dolphin"
    },
    veren: 0
  }
];

var teku6taGatanka = 0;
var poznatiGatanki = 0;
var gatankaOtgovorena = false;

function pokajiGatanka() {
  gatankaOtgovorena = false;
  var g = gatankiDanni[teku6taGatanka];
  var d = g[ezik];
  var re4nik = prevodi[ezik];

  document.getElementById("gatankaNomer").textContent = re4nik.riddlePrefix + " " + (teku6taGatanka + 1) + " / " + gatankiDanni.length;
  document.getElementById("gatankaTo4ki").textContent = re4nik.riddleSolvedPrefix + " " + poznatiGatanki;
  document.getElementById("gatankaTekst").textContent = d.tekst;
  document.getElementById("gatankaRezulat").textContent = "";

  var img = document.getElementById("gatankaSnimka");
  img.style.display = "block";
  img.className = "gatanka-zamaglena";
  img.src = g.snimka;

  var opciiBox = document.getElementById("gatankaOpcii");
  opciiBox.innerHTML = "";

  for (var i = 0; i < d.opcii.length; i++) {
    (function(indeks) {
      var btn = document.createElement("button");
      btn.className = "opciq-btn";
      btn.style.textAlign = "center";
      btn.textContent = d.opcii[indeks];
      btn.onclick = function() {
        var resEl = document.getElementById("gatankaRezulat");
        img.classList.remove("gatanka-zamaglena");
        if (indeks === g.veren) {
          if (!gatankaOtgovorena) {
            gatankaOtgovorena = true;
            poznatiGatanki++;
            document.getElementById("gatankaTo4ki").textContent = re4nik.riddleSolvedPrefix + " " + poznatiGatanki;
            izigranaIgra = true;
            obnoviPasport();
          }
          sviriZvuk("uspeh");
          btn.classList.add("veren");
          resEl.style.color = "#1f7a34";
          resEl.textContent = "✓ " + re4nik.riddleCorrect + " " + d.otgovor + "!";
        } else {
          gatankaOtgovorena = true;
          sviriZvuk("gre6ka");
          btn.classList.add("gre6en");
          resEl.style.color = "#b82525";
          resEl.textContent = "✗ " + re4nik.riddleWrong + " " + d.otgovor;
        }
      };
      opciiBox.appendChild(btn);
    })(i);
  }
}

function sledva6taGatanka() {
  sviriZvuk("klik");
  teku6taGatanka = (teku6taGatanka + 1) % gatankiDanni.length;
  pokajiGatanka();
}

/* Мини игра 2: Делфински сонар (Canvas) */
var delfinIgraAktivna = false;
var delfinTo4ki = 0;
var delfinRibi = 0;
var delfinRekord = 0;
var delfinY = 150;
var delfinVy = 0;
var delfinObekti = [];
var delfinKragove = [];
var delfinPlavTextove = [];
var delfinKadar = 0;
var delfinAnim = null;
var delfinKraiPoraka = false;

function nastroiDelfinKanvas() {
  var c = document.getElementById("delfinKanvas");
  if (!c) return;
  var shirina = c.parentElement.clientWidth || 600;
  c.width = shirina;
  c.height = 320;
  narisuvaiDelfinScena();
}

function startDelfinIgra() {
  sviriZvuk("klik");
  izigranaIgra = true;
  obnoviPasport();
  nastroiDelfinKanvas();
  delfinIgraAktivna = true;
  delfinKraiPoraka = false;
  delfinTo4ki = 0;
  delfinRibi = 0;
  delfinY = 150;
  delfinVy = -2.5;
  delfinObekti = [];
  delfinKragove = [];
  delfinPlavTextove = [];
  delfinKadar = 0;
  obnoviDelfinTablo();
  if (delfinAnim) cancelAnimationFrame(delfinAnim);
  delfinCikal();
}

function delfinSkok() {
  if (!delfinIgraAktivna) {
    startDelfinIgra();
    return;
  }
  delfinVy = -5.6;
  sviriZvuk("klik");
}

function delfinSonarPulse() {
  if (!delfinIgraAktivna) return;
  delfinKragove.push({ x: 96, y: delfinY, r: 14, alpha: 1 });
  sviriHidrofon("delfin");
  for (var i = 0; i < delfinObekti.length; i++) {
    var o = delfinObekti[i];
    if (o.tip === "skritaRiba") {
      o.otkrita = true;
    } else if (o.tip === "opasnost" && o.x < 360) {
      o.y += (o.y < delfinY ? -38 : 38);
    }
  }
}

function obnoviDelfinTablo() {
  if (ezik === "bg") {
    document.getElementById("delfinTo4ki").textContent = "Точки: " + delfinTo4ki;
    document.getElementById("delfinRibi").textContent = "Намерени рибки: " + delfinRibi;
    document.getElementById("delfinRekord").textContent = "Рекорд: " + delfinRekord;
  } else {
    document.getElementById("delfinTo4ki").textContent = "Score: " + delfinTo4ki;
    document.getElementById("delfinRibi").textContent = "Fish Found: " + delfinRibi;
    document.getElementById("delfinRekord").textContent = "Best: " + delfinRekord;
  }
}

function delfinCikal() {
  if (!delfinIgraAktivna) {
    narisuvaiDelfinScena();
    return;
  }
  var c = document.getElementById("delfinKanvas");
  if (!c) return;
  delfinKadar++;
  delfinVy += 0.26;
  delfinY += delfinVy;
  if (delfinY < 26) { delfinY = 26; delfinVy = 0; }
  if (delfinY > c.height - 34) { delfinY = c.height - 34; delfinVy = 0; }

  if (delfinKadar % 56 === 0) {
    var r = Math.random();
    var tip = r < 0.42 ? "opasnost" : (r < 0.78 ? "skritaRiba" : "riba");
    delfinObekti.push({
      x: c.width + 24,
      y: 35 + Math.random() * (c.height - 82),
      tip: tip,
      otkrita: tip === "riba",
      ikonka: tip === "opasnost" ? (Math.random() < 0.5 ? "🛍️" : "🕸️") : "🐠"
    });
  }

  var skorost = 3.4 + Math.min(3.6, delfinTo4ki / 120);
  for (var i = delfinObekti.length - 1; i >= 0; i--) {
    var o = delfinObekti[i];
    o.x -= skorost;
    var dx = o.x - 84;
    var dy = o.y - delfinY;
    if (Math.sqrt(dx * dx + dy * dy) < 28) {
      if (o.tip === "opasnost") {
        delfinIgraAktivna = false;
        delfinKraiPoraka = true;
        sviriZvuk("gre6ka");
        narisuvaiDelfinScena();
        return;
      } else {
        var bonus = o.tip === "skritaRiba" && o.otkrita ? 25 : 15;
        delfinTo4ki += bonus;
        delfinRibi++;
        if (delfinTo4ki > delfinRekord) delfinRekord = delfinTo4ki;
        delfinPlavTextove.push({ x: o.x, y: o.y, tekst: "+" + bonus, alpha: 1 });
        sviriZvuk("uspeh");
        delfinObekti.splice(i, 1);
        obnoviDelfinTablo();
        continue;
      }
    }
    if (o.x < -35) {
      delfinObekti.splice(i, 1);
    }
  }

  for (var k = delfinKragove.length - 1; k >= 0; k--) {
    delfinKragove[k].r += 8;
    delfinKragove[k].alpha -= 0.024;
    if (delfinKragove[k].alpha <= 0) delfinKragove.splice(k, 1);
  }

  for (var pt = delfinPlavTextove.length - 1; pt >= 0; pt--) {
    delfinPlavTextove[pt].y -= 1.2;
    delfinPlavTextove[pt].alpha -= 0.03;
    if (delfinPlavTextove[pt].alpha <= 0) delfinPlavTextove.splice(pt, 1);
  }

  narisuvaiDelfinScena();
  delfinAnim = requestAnimationFrame(delfinCikal);
}

function narisuvaiDelfinScena() {
  var c = document.getElementById("delfinKanvas");
  if (!c) return;
  var ctx = c.getContext("2d");
  ctx.clearRect(0, 0, c.width, c.height);

  // Подводни слънчеви лъчи
  ctx.fillStyle = "rgba(255, 255, 255, 0.07)";
  for (var s = 0; s < 5; s++) {
    ctx.beginPath();
    ctx.moveTo(80 + s * 170, 0);
    ctx.lineTo(140 + s * 170, 0);
    ctx.lineTo(50 + s * 170, c.height);
    ctx.lineTo(0 + s * 170, c.height);
    ctx.closePath();
    ctx.fill();
  }

  // Люлееща се морска трева Зостера на дъното
  ctx.strokeStyle = "#06d6a0";
  ctx.lineWidth = 3;
  for (var g = 20; g < c.width; g += 38) {
    var naklon = Math.sin((delfinKadar * 0.05) + g) * 8;
    ctx.beginPath();
    ctx.moveTo(g, c.height);
    ctx.quadraticCurveTo(g + naklon, c.height - 16, g + naklon * 1.4, c.height - 28);
    ctx.stroke();
  }

  // Сонарни вълни
  for (var k = 0; k < delfinKragove.length; k++) {
    var kr = delfinKragove[k];
    ctx.strokeStyle = "rgba(144, 224, 239, " + kr.alpha + ")";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(kr.x, kr.y, kr.r, -0.7, 0.7);
    ctx.stroke();
  }

  // Рибки и опасности
  ctx.font = "28px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (var i = 0; i < delfinObekti.length; i++) {
    var o = delfinObekti[i];
    if (o.tip === "skritaRiba" && !o.otkrita) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
      ctx.beginPath();
      ctx.arc(o.x, o.y, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#caf0f8";
      ctx.font = "bold 14px Arial";
      ctx.fillText("?", o.x, o.y);
      ctx.font = "28px Arial";
    } else {
      ctx.fillText(o.ikonka, o.x, o.y);
    }
  }

  // Плаващи точки
  for (var pt = 0; pt < delfinPlavTextove.length; pt++) {
    var pItem = delfinPlavTextove[pt];
    ctx.fillStyle = "rgba(255, 209, 102, " + pItem.alpha + ")";
    ctx.font = "bold 16px Plus Jakarta Sans, Arial, sans-serif";
    ctx.fillText(pItem.tekst, pItem.x, pItem.y);
  }

  // Черноморска афала (гледа надясно, с лек наклон при плуване)
  ctx.save();
  ctx.translate(84, delfinY);
  var agal = Math.max(-0.35, Math.min(0.35, delfinVy * 0.05));
  ctx.rotate(agal);
  ctx.scale(-1, 1);
  ctx.font = "38px Arial";
  ctx.fillText("🐬", 0, 0);
  ctx.restore();

  if (!delfinIgraAktivna) {
    ctx.fillStyle = "rgba(6, 26, 64, 0.76)";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = "#ffd166";
    ctx.font = "bold 17px Plus Jakarta Sans, Arial, sans-serif";
    var msg = delfinKraiPoraka ? prevodi[ezik].delfinGameOverMsg : prevodi[ezik].delfinStartMsg;
    ctx.fillText(msg, c.width / 2, c.height / 2);
  }
}
