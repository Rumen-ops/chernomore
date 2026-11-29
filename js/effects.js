function sviriZvuk(tip) {
  if (!zvukVklu4en) return;
  try {
    var AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    var sega = audioCtx.currentTime;

    if (tip === "uspeh") {
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, sega);
      osc.frequency.exponentialRampToValueAtTime(780, sega + 0.16);
      gain.gain.setValueAtTime(0.11, sega);
      gain.gain.exponentialRampToValueAtTime(0.001, sega + 0.18);
      osc.start(sega);
      osc.stop(sega + 0.18);
    } else if (tip === "gre6ka") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(220, sega);
      osc.frequency.exponentialRampToValueAtTime(140, sega + 0.2);
      gain.gain.setValueAtTime(0.12, sega);
      gain.gain.exponentialRampToValueAtTime(0.001, sega + 0.22);
      osc.start(sega);
      osc.stop(sega + 0.22);
    } else {
      osc.type = "sine";
      osc.frequency.setValueAtTime(420, sega);
      gain.gain.setValueAtTime(0.06, sega);
      gain.gain.exponentialRampToValueAtTime(0.001, sega + 0.08);
      osc.start(sega);
      osc.stop(sega + 0.08);
    }
  } catch (e) {
  }
}

function pusniKonfeti() {
  var cvetove = ["#ffd166", "#06d6a0", "#48cae4", "#ef476f", "#ffffff"];
  for (var i = 0; i < 36; i++) {
    var k = document.createElement("div");
    k.className = "konfeti-kast";
    k.style.left = Math.floor(Math.random() * 100) + "vw";
    k.style.backgroundColor = cvetove[i % cvetove.length];
    k.style.animationDuration = (1.8 + Math.random() * 1.2) + "s";
    document.body.appendChild(k);
    (function(el) {
      setTimeout(function() {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 3200);
    })(k);
  }
}

/* Прогрес при скролиране и Подводница HUD */
function proveriSkrol() {
  var skrolTop = window.pageYOffset || document.documentElement.scrollTop;
  var visochina = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  var procent = visochina > 0 ? (skrolTop / visochina) : 0;
  document.getElementById("skrolProgres").style.width = (procent * 100) + "%";

  obnoviDalbochinaHud(procent);

  var sekcii = document.querySelectorAll("section");
  var navLinkove = document.querySelectorAll("nav a");
  var teku6toId = "";

  for (var i = 0; i < sekcii.length; i++) {
    var topSekciq = sekcii[i].offsetTop - 130;
    if (skrolTop >= topSekciq) {
      teku6toId = sekcii[i].id;
    }
  }

  for (var j = 0; j < navLinkove.length; j++) {
    var href = navLinkove[j].getAttribute("href");
    if (href === "#" + teku6toId) {
      navLinkove[j].classList.add("nav-aktiven");
    } else {
      navLinkove[j].classList.remove("nav-aktiven");
    }
  }
}

function obnoviDalbochinaHud(procent) {
  var dalbochina = 0;
  if (procent <= 0.65) {
    dalbochina = Math.round((procent / 0.65) * 200);
  } else {
    dalbochina = Math.round(200 + ((procent - 0.65) / 0.35) * 2012);
  }
  var atmosfera = Math.max(1, Math.round(1 + dalbochina / 10));
  var hudD = document.getElementById("hudDalbochina");
  var hudZ = document.getElementById("hudZona");
  if (!hudD || !hudZ) return;

  hudD.textContent = "🤿 " + dalbochina + (ezik === "bg" ? " м (" : " m (") + atmosfera + " atm)";
  if (dalbochina < 50) {
    hudZ.textContent = ezik === "bg" ? "☀️ Слънчева повърхност • 23°C" : "☀️ Sunlit Surface • 23°C";
  } else if (dalbochina < 180) {
    hudZ.textContent = ezik === "bg" ? "🐟 Кислородна зона • 12°C" : "🐟 Oxygen Fish Zone • 12°C";
  } else {
    hudZ.textContent = ezik === "bg" ? "🌑 Безкислородна бездна • 8,8°C" : "🌑 Anoxic Abyss • 8.8°C";
  }
}

function pusniSonarImpuls() {
  var valna = document.createElement("div");
  valna.className = "sonar-valna";
  document.body.appendChild(valna);
  sviriHidrofon("sonar");
  setTimeout(function() {
    if (valna.parentNode) valna.parentNode.removeChild(valna);
  }, 1400);
}

var ekvalaizerTaimer = null;

function sviriHidrofon(tip) {
  var ekv = document.getElementById("ekvalaizer");
  if (ekv) {
    ekv.classList.add("aktiven");
    if (ekvalaizerTaimer) clearTimeout(ekvalaizerTaimer);
    ekvalaizerTaimer = setTimeout(function() {
      ekv.classList.remove("aktiven");
    }, 900);
  }
  if (!zvukVklu4en) return;
  try {
    var AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();
    var t = audioCtx.currentTime;

    if (tip === "delfin") {
      for (var i = 0; i < 6; i++) {
        var osc = audioCtx.createOscillator();
        var g = audioCtx.createGain();
        osc.connect(g);
        g.connect(audioCtx.destination);
        osc.type = "sine";
        var st = t + i * 0.08;
        osc.frequency.setValueAtTime(1400 + i * 240, st);
        osc.frequency.exponentialRampToValueAtTime(2600, st + 0.05);
        g.gain.setValueAtTime(0.08, st);
        g.gain.exponentialRampToValueAtTime(0.001, st + 0.06);
        osc.start(st);
        osc.stop(st + 0.06);
      }
    } else if (tip === "valni") {
      var bufSize = Math.floor(audioCtx.sampleRate * 0.85);
      var buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
      var data = buf.getChannelData(0);
      for (var j = 0; j < bufSize; j++) {
        data[j] = (Math.random() * 2 - 1) * Math.sin((j / bufSize) * Math.PI);
      }
      var noise = audioCtx.createBufferSource();
      noise.buffer = buf;
      var filter = audioCtx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(420, t);
      var gW = audioCtx.createGain();
      gW.gain.setValueAtTime(0.14, t);
      noise.connect(filter);
      filter.connect(gW);
      gW.connect(audioCtx.destination);
      noise.start(t);
    } else if (tip === "mehurcheta") {
      for (var b = 0; b < 5; b++) {
        var oscB = audioCtx.createOscillator();
        var gB = audioCtx.createGain();
        oscB.connect(gB);
        gB.connect(audioCtx.destination);
        var stB = t + b * 0.11;
        oscB.type = "sine";
        oscB.frequency.setValueAtTime(340 + b * 75, stB);
        oscB.frequency.exponentialRampToValueAtTime(760 + b * 90, stB + 0.09);
        gB.gain.setValueAtTime(0.09, stB);
        gB.gain.exponentialRampToValueAtTime(0.001, stB + 0.1);
        oscB.start(stB);
        oscB.stop(stB + 0.1);
      }
    } else {
      var oscS = audioCtx.createOscillator();
      var gS = audioCtx.createGain();
      oscS.connect(gS);
      gS.connect(audioCtx.destination);
      oscS.type = "sine";
      oscS.frequency.setValueAtTime(980, t);
      oscS.frequency.exponentialRampToValueAtTime(920, t + 0.55);
      gS.gain.setValueAtTime(0.13, t);
      gS.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
      oscS.start(t);
      oscS.stop(t + 0.6);
    }
  } catch (e) {
  }
}

function sazdaiMehurcheta() {
  var sloi = document.getElementById("mehurchetaSloi");
  if (!sloi) return;
  for (var i = 0; i < 16; i++) {
    var m = document.createElement("div");
    m.className = "mehurche";
    var razmer = 6 + Math.floor(Math.random() * 14);
    m.style.width = razmer + "px";
    m.style.height = razmer + "px";
    m.style.left = Math.floor(Math.random() * 98) + "vw";
    m.style.animationDuration = (9 + Math.random() * 11) + "s";
    m.style.animationDelay = (Math.random() * 8) + "s";
    sloi.appendChild(m);
  }
}
