var prevodi = {
  bg: {
    btnEzik: "🇬🇧 English",
    btnDark: "🌙 Тъмен режим",
    btnLight: "☀️ Светъл режим",
    btnSoundOn: "🔊 Звук: ВКЛ",
    btnSoundOff: "🔇 Звук: ИЗКЛ",
    klasTag: "Проект на 6В клас • Биология и ИТ",
    zaglavie: "ЖИВОТЪТ В ЧЕРНО МОРЕ",
    lozung: "„ЧЕРНО МОРЕ Е ПЪЛНО С ЖИВОТ.“",
    podzaglavie: "Открий • Изследвай • Опази нашето Българско Черноморие",
    btnVidove: "Разгледай видовете",
    btnIgri: "Играй мини игри",
    btnTest: "Направи теста",
    stat1: "Български бряг",
    stat2: "Макс. дълбочина",
    stat3: "Повърхн. соленост",
    stat4: "Морски видове",
    nav1: "1. Защо е специално",
    nav2: "2. Животни и растения",
    nav3: "3. Българският бряг",
    nav4: "4. Екосистеми",
    nav5: "5. Мини игри",
    nav6: "6. Мини тест",
    s1Zaglavie: "1. Защо Черно море е толкова специално?",
    beleshkaZaglavie: "📓 Ученическа бележка и Паспорт на изследователя — 6В клас (Варна)",
    beleshkaTekst: "Направих този интерактивен сайт за нашия проект по Биология и ИТ в 6. клас след посещение на нос Калиакра и Варненския аквариум. Изследвай разделите, за да събереш всички 6 печата в паспорта си!",
    stamp1: "🔬 Морски учен",
    stamp2: "🐬 4+ Вида",
    stamp3: "🗺️ 3+ Залива",
    stamp4: "♻️ Еко-пазител",
    stamp5: "🎮 Играч в 6В",
    stamp6: "🏅 Отличник",
    s1Tekst: "Много хора мислят, че Черно море е тъмно или празно, но всъщност <strong>то е пълно с невероятни животни и растения</strong>. Свързано е със Средиземно море чрез пролива Босфор, а в него се вливат големи реки като Дунав, Днепър, Днестър и Камчия.",
    s1KlikPodskazka: "Натисни двата водни слоя по-долу, за да сравниш кислорода, солеността и морския живот:",
    satelitPodpis: "Сателитна снимка на Черно море от НАСА (MODIS)",
    srav1Z: "🧂 Соленост: 17,5‰ (2× по-сладко)",
    srav1T: "Спрямо 35‰ в Средиземно море и океаните заради големите реки.",
    srav2Z: "🫧 Кислороден слой: само горните 10%",
    srav2T: "Целият морски живот е събран в горните 150–200 метра.",
    srav3Z: "🌊 Водосборен басейн: 5× по-голям",
    srav3T: "Реки от над 20 държави в Европа се оттичат към Черно море.",
    faktZaglavie: "Знаете ли, че?",
    btnSledva6tFakt: "Следващ научен факт",
    sloiGoren: "Горен слой (0 – 150 м): Светъл, по-малко солен, много кислород, делфини, риби и морска трева",
    sloiDalbok: "Дълбок слой (под 200 м): Тъмен, без кислород (безкислородна зона), живеят само бактерии",
    verigaZaglavie: "Хранителна верига в Черно море (Натисни всеки етап!)",
    s2Zaglavie: "2. Черноморски животни и растения",
    s2Tekst: "Търси по име, избери група, отбележи любимите си видове със ❤️ или натисни карта за пълен профил:",
    fieldLogPrefix: "Полеви дневник:",
    fieldLogSuffix: "Открити",
    favLogPrefix: "❤️ Любими:",
    discoveredBadge: "✓ Открит",
    tarsenePlaceholder: "Търси делфин, калкан, морска трева...",
    fVsi4ki: "Всички (12)",
    fRibi: "Делфини и риби",
    fBezgrabna4ni: "Безгръбначни",
    fRasteniq: "Морски и плажни растения",
    fLubimi: "❤️ Любими",
    noFavMsg: "Все още нямаш отбелязани любими видове. Натисни сърчицето ❤️ на някоя карта!",
    lblHabitat: "Местообитание:",
    lblDiet: "Храна / Роля:",
    lblFact: "Интересен факт:",
    btnPredi6enVid: "← Предишен",
    btnSledva6tVid: "Следващ →",
    btnZatvori: "Затвори",
    s3Zaglavie: "3. Нашето Българско Черноморие",
    s3Tekst: "България има 378 км брегова ивица — от скалисти брегове на север до пясъчни плажове и лонгозни гори на юг. Натисни точка на картата или избери място:",
    lblCoastSpecies: "Известни животни и растения:",
    s4Zaglavie: "4. Екосистеми и как да пазим морето",
    s4Tekst: "Основни местообитания в Черно море и как да ги пазим чисти:",
    eko1Z: "Пясъчни плажове и дюни",
    eko1T: "Дом на морския ветрогон, пясъчната лилия, раци и морски птици. Дюните пазят сушата от зимните бури.",
    eko2Z: "Скалисти брегове",
    eko2T: "Покрити с черни миди, морски жълъди и кафяви водорасли (Цистозира). Малките рибки се крият между скалите.",
    eko3Z: "Подводни ливади",
    eko3T: "Морската трева Зостера расте в плитки пясъчни заливи. Тя произвежда кислород и крие бебета морски кончета и риби.",
    eko4Z: "Открито море (Пелагична зона)",
    eko4T: "Тук плуват големи пасажи от цаца и хамсия, с които се хранят делфините и морските птици.",
    pravilaZ: "Еко-обещание на 6В: Отбележи правилата, които ще спазваш!",
    p1: "<strong>Никога не оставяй боклук на плажа:</strong> Найлоновите торбички приличат на медузи за морските животни и замърсяват водата стотици години.",
    p2: "<strong>Не късай защитени плажни цветя:</strong> Растения като пясъчната лилия и морския ветрогон са редки и защитени от закона в България.",
    p3: "<strong>Не стъпвай върху пясъчните дюни:</strong> Използвай дървените пътеки, за да растат растенията спокойно.",
    p4: "<strong>Уважавай рачетата и мидите:</strong> Оставяй живите раци, миди и морски кончета във водата.",
    p5: "<strong>Използвай бутилка за многократна употреба:</strong> По-малко пластмасови бутилки означава по-чисто Черно море.",
    pledgePrefix: "Отбелязани обещания:",
    pledgeDone: "— Браво! Ти си официален пазител на Черно море от 6В!",
    s5IgriZaglavie: "5. Черноморски мини игри",
    s5IgriTekst: "Избери игра по-долу, за да провериш рефлексите, паметта и знанията си за морето:",
    tabIgra1: "Почисти морето!",
    tabIgra2: "Морска памет",
    tabIgra3: "Горен или дълбок слой?",
    tabIgra4: "Кой съм аз? (Гатанки)",
    tabIgra5: "🐬 Делфински сонар",
    btnSonarHud: "📡 Сонар",
    hidrofonZaglavie: "🎧 Подводен хидрофон от Черно море (Натисни, за да чуеш!)",
    hidroBtn1: "🐬 Ехолокация на делфин",
    hidroBtn2: "🌊 Вълните край Калиакра",
    hidroBtn3: "🫧 Дълбоководни мехурчета",
    hidroBtn4: "📡 Сонарен импулс",
    rovEtiket: "🔦 Движи мишката/пръста, за да осветиш безкислородното дъно!",
    rovItem1: "Амфора на 2400 г.",
    rovItem2: "Запазен древен кораб",
    rovItem3: "Серни бактерии",
    btnStartDelfin: "Плувай! (Старт)",
    btnDelfinSonar: "📡 Сонарен импулс (S)",
    delfinPodskazka: "Натисни / Space за плуване нагоре • Сонарът разкрива скрити рибки!",
    delfinStartMsg: "Натисни Старт, за да поведеш черноморската афала!",
    delfinGameOverMsg: "Сблъсък с мрежа/пластмаса! Натисни Плувай за нов опит!",
    po4istvaneZaglavie: "Почисти Черно море!",
    po4istvanePravila: "Натискай пластмасовите боклуци (🛍️ 🥤 🍾 🥫 🛢️) за точки и ⭐ за бонус време! НЕ натискай животните (🐬 🐟 🦀 🐴)!",
    btnStartPo4istvane: "Започни играта",
    btnSmeniArena: "Смени гледката от Черно море",
    btnTrudnostCalm: "🌊 Режим: Спокойно море",
    btnTrudnostStorm: "⛈️ Режим: Морска буря (2× точки)",
    gameOverTitle: "Времето изтече! Резултат:",
    gameOverLivesTitle: "Свършиха животите! Резултат:",
    btnNovaPamet: "Разбъркай отново",
    pametPobeda: "Браво! Откри всички 6 черноморски вида!",
    btnSloiTop: "Горен слой (0 – 150 м)",
    btnSloiDeep: "Дълбок слой (под 200 м)",
    sloiHintPrefix: "Подсказка:",
    sloiCorrect: "Вярно!",
    sloiWrong: "Не точно!",
    btnSledva6taGatanka: "Следваща гатанка",
    riddlePrefix: "Гатанка",
    riddleSolvedPrefix: "Познати:",
    riddleCorrect: "Вярно! Това е:",
    riddleWrong: "Опитай пак или виж отговора:",
    s6Zaglavie: "6. Провери знанията си (Мини тест на 6В)",
    s6Tekst: "Можеш ли да изкараш 7 от 7? Избери отговор за всеки въпрос:",
    scoreLbl: "Твоят резултат:",
    perfectLbl: "- Браво! 7/7! Ти си експерт по Черно море!",
    diplomaTitle: "Сертификат на 6В клас за Изследовател на Черно море",
    diplomaAwardedTo: "Присъжда се на:",
    diplomaDefaultName: "Изследовател от 6В",
    diplomaNamePlaceholder: "Напиши своето име тук...",
    diplomaBody: "За успешно завършване на проекта по Биология и ИТ с резултат",
    btnPrintDiploma: "🖨️ Принтирай сертификата",
    btnRestart: "Започни теста отначало",
    rank1: "🌱 Ранг: Начинаещ на плажа",
    rank2: "🐬 Ранг: Черноморски изследовател",
    rank3: "🏆 Ранг: Пазител на Черно море",
    footer1: "Направено от ученик от 6В клас • Проект по Биология и ИТ",
    footer2: "Източници и реални снимки: Wikimedia Commons, NASA Earth Observatory, IUCN Red List, Черноморска комисия, МОСВ",
    nagore: "Обратно горе"
  },
  en: {
    btnEzik: "🇧🇬 Български",
    btnDark: "🌙 Dark Mode",
    btnLight: "☀️ Light Mode",
    btnSoundOn: "🔊 Sound: ON",
    btnSoundOff: "🔇 Sound: OFF",
    klasTag: "6В Class Project • Biology & IT",
    zaglavie: "BLACK SEA LIFE",
    lozung: '"THE BLACK SEA IS FULL OF LIFE."',
    podzaglavie: "Discover • Explore • Protect our Bulgarian Sea Coast",
    btnVidove: "Discover Species",
    btnIgri: "Play Minigames",
    btnTest: "Take the Quiz",
    stat1: "Bulgarian Coastline",
    stat2: "Maximum Depth",
    stat3: "Surface Salinity",
    stat4: "Featured Species",
    nav1: "1. Why It's Special",
    nav2: "2. Animals & Plants",
    nav3: "3. Bulgarian Coast",
    nav4: "4. Ecosystems",
    nav5: "5. Minigames",
    nav6: "6. Mini Quiz",
    s1Zaglavie: "1. Why is the Black Sea So Special?",
    beleshkaZaglavie: "📓 Student Field Note & Explorer Passport — 6В Class (Varna)",
    beleshkaTekst: "I built this interactive website for our 6th-grade Biology & IT class after visiting Cape Kaliakra and the Varna Aquarium. Explore each section to collect all 6 Explorer Stamps!",
    stamp1: "🔬 Sea Scientist",
    stamp2: "🐬 4+ Species",
    stamp3: "🗺️ 3+ Landmarks",
    stamp4: "♻️ Eco-Guardian",
    stamp5: "🎮 6В Gamer",
    stamp6: "🏅 Quiz Ace",
    s1Tekst: "Many people think the Black Sea is dark or empty, but actually <strong>it is full of amazing animals and plants</strong>. It connects to the Mediterranean Sea through the Bosphorus Strait, and big rivers like the Danube, Dnieper, Dniester, and Kamchia flow into it.",
    s1KlikPodskazka: "Click the two water layers below to compare oxygen, salinity, and marine life:",
    satelitPodpis: "NASA Satellite View of the Black Sea (MODIS)",
    srav1Z: "🧂 Salinity: 17.5‰ (2× fresher)",
    srav1T: "Compared to 35‰ in the Mediterranean & oceans because of large inflowing rivers.",
    srav2Z: "🫧 Oxygen Zone: only top 10%",
    srav2T: "All marine animals and plants live in the sunlit upper 150–200 meters.",
    srav3Z: "🌊 Drainage Basin: 5× larger",
    srav3T: "Rivers from over 20 European countries flow into the Black Sea.",
    faktZaglavie: "Did you know?",
    btnSledva6tFakt: "Next Science Fact",
    sloiGoren: "Top Layer (0 – 150m): Bright, salty-fresh mix, lots of oxygen, dolphins, fish & seagrass",
    sloiDalbok: "Deep Layer (Below 200m): Dark, no oxygen (anoxic zone), only special bacteria live here",
    verigaZaglavie: "Black Sea Food Chain (Click each step!)",
    s2Zaglavie: "2. Black Sea Animals & Plants",
    s2Tekst: "Search by name, filter by group, heart ❤️ your favorites, or click any card for its full profile:",
    fieldLogPrefix: "Field Log:",
    fieldLogSuffix: "Discovered",
    favLogPrefix: "❤️ Favorites:",
    discoveredBadge: "✓ Discovered",
    tarsenePlaceholder: "Search dolphin, turbot, seagrass...",
    fVsi4ki: "All (12)",
    fRibi: "Dolphins & Fish",
    fBezgrabna4ni: "Invertebrates",
    fRasteniq: "Sea & Beach Plants",
    fLubimi: "❤️ Favorites",
    noFavMsg: "No favorite species saved yet. Tap the ❤️ heart button on any species card!",
    lblHabitat: "Habitat:",
    lblDiet: "Diet / Role:",
    lblFact: "Fun Fact:",
    btnPredi6enVid: "← Previous",
    btnSledva6tVid: "Next →",
    btnZatvori: "Close",
    s3Zaglavie: "3. Our Bulgarian Black Sea Coast",
    s3Tekst: "Bulgaria has 378 km of coastline—from rocky cliffs in the north to sandy beaches and river forests in the south. Click a pin on the map or choose a landmark:",
    lblCoastSpecies: "Famous Animals & Plants:",
    s4Zaglavie: "4. Ecosystems & How We Can Protect the Sea",
    s4Tekst: "Main habitats in the Black Sea and how we can keep them clean:",
    eko1Z: "Sandy Beaches & Dunes",
    eko1T: "Home to sea holly, sand lilies, crabs, and shorebirds. Dunes protect the land from winter storms.",
    eko2Z: "Rocky Shores",
    eko2T: "Covered in black mussels, barnacles, and brown algae (Cystoseira). Small fish hide between the rocks.",
    eko3Z: "Underwater Meadows",
    eko3T: "Zostera seagrass grows in shallow sandy bays. It makes oxygen and shelters baby seahorses and fish.",
    eko4Z: "Open Sea (Pelagic Zone)",
    eko4T: "Where schools of sprat and anchovy swim, hunted by dolphins and seabirds.",
    pravilaZ: "6В Eco-Pledge: Check the rules you promise to follow!",
    p1: "<strong>Never leave trash on the beach:</strong> Plastic bags look like jellyfish to sea animals and pollute the water for hundreds of years.",
    p2: "<strong>Do not pick protected beach flowers:</strong> Plants like the Sand Lily and Sea Holly are rare and protected by law in Bulgaria.",
    p3: "<strong>Do not step on sand dunes:</strong> Use wooden walkways so dune plants can grow safely.",
    p4: "<strong>Respect shells and crabs:</strong> Leave live crabs, mussels, and seahorses in the water.",
    p5: "<strong>Use reusable water bottles:</strong> Fewer single-use plastic bottles means a cleaner Black Sea.",
    pledgePrefix: "Eco-Pledges Checked:",
    pledgeDone: "— Amazing! You are an Official 6В Black Sea Protector!",
    s5IgriZaglavie: "5. Black Sea Minigames",
    s5IgriTekst: "Choose a game below to test your reflexes, memory, and marine science skills:",
    tabIgra1: "Clean the Sea!",
    tabIgra2: "Sea Memory Match",
    tabIgra3: "Top or Deep Layer?",
    tabIgra4: "Who Am I? (Riddles)",
    tabIgra5: "🐬 Dolphin Sonar Dash",
    btnSonarHud: "📡 Sonar",
    hidrofonZaglavie: "🎧 Live Black Sea Hydrophone (Click to listen underwater!)",
    hidroBtn1: "🐬 Dolphin Echolocation",
    hidroBtn2: "🌊 Kaliakra Sea Waves",
    hidroBtn3: "🫧 Deep Methane Bubbles",
    hidroBtn4: "📡 Submarine Sonar Ping",
    rovEtiket: "🔦 Move cursor/finger to shine ROV flashlight on the anoxic seafloor!",
    rovItem1: "2,400-yr Amphora",
    rovItem2: "Preserved Shipwreck",
    rovItem3: "Sulfur Bacteria",
    btnStartDelfin: "Swim! (Start)",
    btnDelfinSonar: "📡 Sonar Pulse (S)",
    delfinPodskazka: "Tap / Space to swim up • Use Sonar to reveal hidden fish!",
    delfinStartMsg: "Tap or press Start to guide the Bottlenose Dolphin!",
    delfinGameOverMsg: "Hit plastic/net! Tap or press Swim to try again!",
    po4istvaneZaglavie: "Clean the Black Sea!",
    po4istvanePravila: "Click plastic trash (🛍️ 🥤 🍾 🥫 🛢️) for points and ⭐ for bonus time! Do NOT click sea animals (🐬 🐟 🦀 🐴)!",
    btnStartPo4istvane: "Start Game",
    btnSmeniArena: "Change Black Sea View",
    btnTrudnostCalm: "🌊 Mode: Calm Sea",
    btnTrudnostStorm: "⛈️ Mode: Sea Storm (2× pts)",
    gameOverTitle: "Time's Up! Final Score:",
    gameOverLivesTitle: "Out of Lives! Final Score:",
    btnNovaPamet: "New Shuffle",
    pametPobeda: "Well done! You matched all 6 Black Sea species!",
    btnSloiTop: "Top Layer (0 – 150m)",
    btnSloiDeep: "Deep Layer (200m+)",
    sloiHintPrefix: "Hint:",
    sloiCorrect: "Correct!",
    sloiWrong: "Not quite!",
    btnSledva6taGatanka: "Next Riddle",
    riddlePrefix: "Riddle",
    riddleSolvedPrefix: "Solved:",
    riddleCorrect: "Correct! It is:",
    riddleWrong: "Try again or check the answer:",
    s6Zaglavie: "6. Test Your Knowledge (6В Mini Quiz)",
    s6Tekst: "Can you get 7 out of 7? Click an answer for each question:",
    scoreLbl: "Your Score:",
    perfectLbl: "- Awesome! 7/7! You are a Black Sea Expert!",
    diplomaTitle: "6В Class Black Sea Explorer Certificate",
    diplomaAwardedTo: "Awarded to:",
    diplomaDefaultName: "6В Sea Explorer",
    diplomaNamePlaceholder: "Type your name here...",
    diplomaBody: "For completing the Black Sea Life Biology & IT Challenge with a score of",
    btnPrintDiploma: "🖨️ Print Certificate",
    btnRestart: "Restart Quiz",
    rank1: "🌱 Rank: Beach Beginner",
    rank2: "🐬 Rank: Black Sea Explorer",
    rank3: "🏆 Rank: Black Sea Guardian",
    footer1: "Made by a student from 6В class • Biology & IT Project",
    footer2: "Sources & Real Photos: Wikimedia Commons, NASA Earth Observatory, IUCN Red List, Black Sea Commission, MOEW Bulgaria",
    nagore: "Back to top"
  }
};

var naukiFakti = [
  {
    bg: "Черно море има два слоя вода. Горният слой (0 до 150–200 метра) има много кислород и е пълен с риби, делфини и подводни растения. По-надолу няма кислород — там живеят само специални бактерии.",
    en: "The Black Sea has two layers of water. The top layer (0 to 150–200 meters) has plenty of oxygen and is full of fish, dolphins, and underwater plants. Deeper down, there is no oxygen—only special bacteria live there."
  },
  {
    bg: "Черно море е около два пъти по-малко солено от океана (17–18‰ спрямо 35‰), защото огромни реки като Дунав, Днепър и Днестър вливат сладка вода в него всеки ден.",
    en: "The Black Sea is about half as salty as the ocean (17–18‰ compared to 35‰) because huge rivers like the Danube, Dnieper, and Dniester pour fresh water into it every day."
  },
  {
    bg: "Три вида китоподобни живеят в Черно море: Афала, Обикновен делфин и Морска свиня (Муткур). И трите вида са защитени от закона!",
    en: "Three species of dolphins and porpoises live in the Black Sea: the Bottlenose Dolphin, the Common Dolphin, and the Harbour Porpoise (Mutkur). All three are protected by law!"
  },
  {
    bg: "Тъй като на дъното на Черно море няма кислород, дървените древни кораби, потънали преди хиляди години, са запазени без да изгният!",
    en: "Because there is no oxygen at the bottom of the Black Sea, wooden ancient ships that sank thousands of years ago are still preserved without rotting!"
  }
];

var sloeveInfoDanni = {
  top: {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Tursiops_truncatus_01.jpg?width=640",
    bg: {
      zaglavie: "Горен слой (0 – 150 метра) — Кислородна зона",
      tekst: "Слънчевата светлина затопля този слой и помага на морската трева и планктона да произвеждат кислород. Тук живеят делфини, калкан, хамсия, медузи и миди.",
      stat1: "Кислород: Висок",
      stat2: "Соленост: ~17–18‰",
      stat3: "Живот: 100% от животните и растенията"
    },
    en: {
      zaglavie: "Top Layer (0 – 150 meters) — Oxygenated Zone",
      tekst: "Sunlight warms this layer and allows seagrass and phytoplankton to make oxygen. Dolphins, turbot, anchovy, jellyfish, and mussels all live here.",
      stat1: "Oxygen: High",
      stat2: "Salinity: ~17–18‰",
      stat3: "Life: 100% of sea animals & plants"
    }
  },
  deep: {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Black_Sea_Nasa_May_25_2004.jpg?width=640",
    bg: {
      zaglavie: "Дълбок слой (под 200 метра) — Безкислородна зона",
      tekst: "Съдържа около 90% от обема на Черно море! Напълно тъмен, по-тежък и по-солен, със сероводород вместо кислород. Тук живеят само анаеробни бактерии.",
      stat1: "Кислород: Нула (0%)",
      stat2: "Соленост: ~22‰",
      stat3: "Живот: Само анаеробни бактерии"
    },
    en: {
      zaglavie: "Deep Layer (Below 200 meters) — Anoxic Zone",
      tekst: "Contains about 90% of the Black Sea's water volume! It is pitch dark, heavier and saltier, and contains hydrogen sulfide instead of oxygen. Only anaerobic bacteria live here.",
      stat1: "Oxygen: Zero (0%)",
      stat2: "Salinity: ~22‰",
      stat3: "Life: Anaerobic bacteria only"
    }
  }
};

var verigaDanni = [
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Zostera.jpg?width=640",
    bg: {
      btn: "1. Слънце и планктон",
      zaglavie: "Етап 1: Слънчева светлина, фитопланктон и морска трева",
      tekst: "Микроскопичният фитопланктон и морската трева Зостера използват слънчевата светлина, за да произвеждат храна и кислород."
    },
    en: {
      btn: "1. Sun & Plankton",
      zaglavie: "Step 1: Sunlight, Phytoplankton & Seagrass",
      tekst: "Microscopic phytoplankton and Zostera seagrass use sunlight to make food and oxygen. They form the base of all life in the Black Sea."
    }
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Mytilus_galloprovincialis.jpg?width=640",
    bg: {
      btn: "2. Миди и зоопланктон",
      zaglavie: "Етап 2: Филтратори и дребен зоопланктон",
      tekst: "Черните морски миди филтрират фитопланктон от водата, а дребният зоопланктон се храни с микроводорасли."
    },
    en: {
      btn: "2. Mussels & Zooplankton",
      zaglavie: "Step 2: Filter Feeders & Tiny Zooplankton",
      tekst: "Black Sea mussels filter phytoplankton from the water while tiny zooplankton graze on microalgae."
    }
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Engraulis_encrasicolus_107259692.jpg?width=640",
    bg: {
      btn: "3. Хамсия и цаца",
      zaglavie: "Етап 3: Пасажни риби (Хамсия и цаца)",
      tekst: "Огромни пасажи от европейска хамсия и черноморска цаца плуват в открито море и се хранят със зоопланктон."
    },
    en: {
      btn: "3. Anchovy & Sprat",
      zaglavie: "Step 3: Schooling Fish (Anchovy & Sprat)",
      tekst: "Huge schools of European anchovy and Black Sea sprat swim in the open sea feeding on zooplankton."
    }
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Tursiops_truncatus_01.jpg?width=640",
    bg: {
      btn: "4. Делфини и птици",
      zaglavie: "Етап 4: Върховни хищници (Делфини и морски птици)",
      tekst: "Афалите, муткурите, калканът и кормораните стоят на върха на хранителната мрежа в Черно море."
    },
    en: {
      btn: "4. Dolphins & Birds",
      zaglavie: "Step 4: Top Predators (Dolphins & Seabirds)",
      tekst: "Bottlenose dolphins, harbour porpoises, turbot, and cormorants sit at the top of the Black Sea food web."
    }
  }
];

var vidove = [
  {
    grupa: "fish-mammal",
    tagKlas: "tag-bozainik",
    ikonka: "🐬",
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Tursiops_truncatus_01.jpg?width=640",
    latinsko: "Tursiops truncatus ponticus",
    bg: {
      tag: "Морски бозайник",
      ime: "Черноморска афала",
      mestoobitanie: "Крайбрежни води и устия на реки",
      hrana: "Кефал, хамсия, калкан и цаца",
      fakt: "Използват ехолокация (щракащи звуци), за да намират риба в мътна вода.",
      statut: "Статут (IUCN): Застрашен подвид"
    },
    en: {
      tag: "Marine Mammal",
      ime: "Black Sea Bottlenose Dolphin",
      mestoobitanie: "Coastal waters & river mouths",
      hrana: "Mullet, anchovy, turbot & sprat",
      fakt: "They use echolocation (clicking sounds) to find fish in murky water.",
      statut: "IUCN Status: Endangered (Subspecies)"
    }
  },
  {
    grupa: "fish-mammal",
    tagKlas: "tag-bozainik",
    ikonka: "🐋",
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Phocoena_phocoena.2.jpg?width=640",
    latinsko: "Phocoena phocoena relicta",
    bg: {
      tag: "Морски бозайник",
      ime: "Морска свиня (Муткур)",
      mestoobitanie: "Плитки крайбрежни заливи и шелф",
      hrana: "Малки риби като цаца и попчета",
      fakt: "Това е най-малкият китоподобен вид в Черно море (дълъг е само около 1,4 м).",
      statut: "Статут (IUCN): Застрашен подвид"
    },
    en: {
      tag: "Marine Mammal",
      ime: "Black Sea Harbour Porpoise",
      mestoobitanie: "Shallow coastal bays & shelves",
      hrana: "Small fish like sprat and gobies",
      fakt: "It is the smallest cetacean in the Black Sea (only about 1.4 meters long).",
      statut: "IUCN Status: Endangered (Subspecies)"
    }
  },
  {
    grupa: "fish-mammal",
    tagKlas: "tag-riba",
    ikonka: "🐟",
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Scophthalmus_maximus.jpg?width=640",
    latinsko: "Scophthalmus maximus",
    bg: {
      tag: "Дънна риба",
      ime: "Черноморски калкан",
      mestoobitanie: "Пясъчно и тинесто морско дъно",
      hrana: "Малки рибки, раци и скариди",
      fakt: "И двете му очи са от лявата страна на плоското тяло, за да се крие в пясъка.",
      statut: "Статут: Строго регулиран улов"
    },
    en: {
      tag: "Bottom Fish",
      ime: "Black Sea Turbot (Kalkan)",
      mestoobitanie: "Sandy & muddy sea floor",
      hrana: "Small fish, crabs & shrimps",
      fakt: "Both of its eyes are on the left side of its flat body so it can hide in sand.",
      statut: "Status: Strictly Regulated Fishing"
    }
  },
  {
    grupa: "fish-mammal",
    tagKlas: "tag-riba",
    ikonka: "🐠",
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Engraulis_encrasicolus_107259692.jpg?width=640",
    latinsko: "Engraulis encrasicolus",
    bg: {
      tag: "Пелагична риба",
      ime: "Европейска хамсия",
      mestoobitanie: "Открито море в огромни пасажи",
      hrana: "Малък зоопланктон",
      fakt: "Важна храна за делфините, морските птици и по-големите риби.",
      statut: "Статут (IUCN): Незастрашен"
    },
    en: {
      tag: "Pelagic Fish",
      ime: "European Anchovy (Hamsiya)",
      mestoobitanie: "Open sea in giant schools",
      hrana: "Tiny zooplankton",
      fakt: "Important food for dolphins, seabirds, and bigger fish.",
      statut: "IUCN Status: Least Concern"
    }
  },
  {
    grupa: "fish-mammal",
    tagKlas: "tag-riba",
    ikonka: "🐴",
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Hippocampus_guttulatus_Rab_02.jpg?width=640",
    latinsko: "Hippocampus guttulatus",
    bg: {
      tag: "Риба",
      ime: "Дългомуцунесто морско конче",
      mestoobitanie: "Подводни ливади и водорасли",
      hrana: "Малки скариди и планктон",
      fakt: "Мъжкото морско конче носи хайвера в специална торбичка на корема си.",
      statut: "Статут: Защитен вид в България"
    },
    en: {
      tag: "Fish",
      ime: "Long-Snouted Seahorse",
      mestoobitanie: "Seagrass meadows & algae",
      hrana: "Tiny shrimps & plankton",
      fakt: "The male seahorse carries the baby eggs in a special pouch on his belly.",
      statut: "Status: Protected in Bulgaria"
    }
  },
  {
    grupa: "fish-mammal",
    tagKlas: "tag-riba",
    ikonka: "🦈",
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Squalus_acanthias.jpg?width=640",
    latinsko: "Squalus acanthias",
    bg: {
      tag: "Хрущялна риба",
      ime: "Черноморска бодлива акула (Катран)",
      mestoobitanie: "По-хладни крайбрежни води",
      hrana: "Цаца, меджид, сафрид и раци",
      fakt: "Единствената малка акула в Черно море — плашлива е и напълно безопасна за хората!",
      statut: "Статут (IUCN): Уязвим вид"
    },
    en: {
      tag: "Cartilaginous Fish",
      ime: "Spiny Dogfish (Katran)",
      mestoobitanie: "Cool deeper coastal waters",
      hrana: "Sprat, whiting, horse mackerel & crabs",
      fakt: "The only small shark in the Black Sea—it is shy and completely harmless to swimmers!",
      statut: "IUCN Status: Vulnerable"
    }
  },
  {
    grupa: "invertebrate",
    tagKlas: "tag-bezgrabna4no",
    ikonka: "🦪",
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Mytilus_galloprovincialis.jpg?width=640",
    latinsko: "Mytilus galloprovincialis",
    bg: {
      tag: "Мекотело",
      ime: "Черна морска мида",
      mestoobitanie: "Скалисти брегове и рифове",
      hrana: "Филтрира фитопланктон от водата",
      fakt: "Една мида пречиства литри морска вода всеки час — истински природен филтър.",
      statut: "Роля: Основен пречиствател на водата"
    },
    en: {
      tag: "Mollusk",
      ime: "Black Sea Mussel",
      mestoobitanie: "Rocky shores & reefs",
      hrana: "Filters phytoplankton from water",
      fakt: "One mussel can filter liters of sea water every hour—nature's water cleaner.",
      statut: "Role: Key Ecosystem Cleaner"
    }
  },
  {
    grupa: "invertebrate",
    tagKlas: "tag-bezgrabna4no",
    ikonka: "🎐",
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Aurelia_aurita_(Cnidaria)_Luc_Viatour.jpg?width=640",
    latinsko: "Aurelia aurita",
    bg: {
      tag: "Мешесто",
      ime: "Ушата медуза",
      mestoobitanie: "Повърхностни крайбрежни и открити води",
      hrana: "Зоопланктон и малки ларви",
      fakt: "Състои се от около 95% вода и има 4 пръстена с форма на подкова.",
      statut: "Статут: Местен и широко разпространен вид"
    },
    en: {
      tag: "Cnidarian",
      ime: "Moon Jellyfish",
      mestoobitanie: "Surface coastal & open waters",
      hrana: "Zooplankton & tiny larvae",
      fakt: "Made of about 95% water and has 4 horseshoe-shaped rings inside its bell.",
      statut: "Status: Native & Common"
    }
  },
  {
    grupa: "invertebrate",
    tagKlas: "tag-bezgrabna4no",
    ikonka: "🦀",
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Eriphia_verrucosa.jpg?width=640",
    latinsko: "Eriphia verrucosa",
    bg: {
      tag: "Ракообразно",
      ime: "Морски павур (Каменен рак)",
      mestoobitanie: "Скалисти брегове и подводни пукнатини",
      hrana: "Миди, охлювчета и органични остатъци",
      fakt: "Има здрави щипки с малки израстъци и действа като санитар на скалистия бряг.",
      statut: "Роля: Крайбрежен санитар"
    },
    en: {
      tag: "Crustacean",
      ime: "Warty Crab (Pavur)",
      mestoobitanie: "Rocky shores & underwater crevices",
      hrana: "Mussels, snails & organic remains",
      fakt: "Has strong claws covered in small bumps and acts like the beach's clean-up crew.",
      statut: "Role: Coastal Scavenger"
    }
  },
  {
    grupa: "plant",
    tagKlas: "tag-rastenie",
    ikonka: "🌱",
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Zostera.jpg?width=640",
    latinsko: "Zostera marina & Zostera noltei",
    bg: {
      tag: "Морска трева",
      ime: "Морска трева Зостера",
      mestoobitanie: "Плитки пясъчни заливи (1–5 м дълбочина)",
      hrana: "Фотосинтеза (произвежда кислород)",
      fakt: "Не е водорасло, а истинско цъфтящо подводно растение — дом за малки рибки.",
      statut: "Статут: Защитено местообитание"
    },
    en: {
      tag: "Marine Seagrass",
      ime: "Dwarf & Common Eelgrass",
      mestoobitanie: "Shallow sandy bays (1–5m deep)",
      hrana: "Photosynthesis (produces oxygen)",
      fakt: "Not algae—it is a real underwater flowering plant that shelters baby fish.",
      statut: "Status: Protected Habitat"
    }
  },
  {
    grupa: "plant",
    tagKlas: "tag-rastenie",
    ikonka: "🌿",
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Eryngium_maritimum_RF.jpg?width=640",
    latinsko: "Eryngium maritimum",
    bg: {
      tag: "Крайбрежно растение",
      ime: "Морски ветрогон",
      mestoobitanie: "Пясъчни плажове и крайбрежни дюни",
      hrana: "Дълбоките корени задържат пясъка",
      fakt: "Има бодливи синьо-сребристи листа, за да не губи вода в лятната жега.",
      statut: "Статут: Защитен вид в България"
    },
    en: {
      tag: "Coastal Dune Plant",
      ime: "Sea Holly",
      mestoobitanie: "Sandy beaches & coastal dunes",
      hrana: "Deep roots hold sand together",
      fakt: "Has spiky blue-silver leaves so it doesn't lose water in the hot summer sun.",
      statut: "Status: Protected in Bulgaria"
    }
  },
  {
    grupa: "plant",
    tagKlas: "tag-rastenie",
    ikonka: "🌸",
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Pancratium_maritimum_-_Sea_Daffodil_26.jpg?width=640",
    latinsko: "Pancratium maritimum",
    bg: {
      tag: "Защитено плажно цвете",
      ime: "Пясъчна лилия",
      mestoobitanie: "Южни пясъчни дюни (Аркутино и Ропотамо)",
      hrana: "Расте от дълбоки луковици в топлия пясък",
      fakt: "Цъфти с ароматни бели цветове през август и е строго защитена в Червената книга!",
      statut: "Статут: Червена книга на България"
    },
    en: {
      tag: "Protected Beach Flower",
      ime: "Sand Lily",
      mestoobitanie: "Southern sand dunes (Arkutino & Ropotamo)",
      hrana: "Grows from deep bulbs in warm sand",
      fakt: "Blooms with fragrant white flowers in August and is strictly protected in Bulgaria!",
      statut: "Status: Red Data Book of Bulgaria"
    }
  }
];

var mesta = [
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Cape_Kaliakra.jpg?width=800",
    bg: {
      btn: "1. Нос Калиакра (Север)",
      zaglavie: "Нос Калиакра (Северно Черноморие)",
      podzaglavie: "Местообитания: 70-метрови червени варовикови скали и скалисто дъно",
      opisanie: "Тесен нос, врязан на 2 км в морето. Природен резерват, където сред скалите гнездят качулати корморани, а афалите често плуват под скалите.",
      vidove: "Черноморска афала, качулат корморан, черна мида, водорасли Цистозира"
    },
    en: {
      btn: "1. Cape Kaliakra (North)",
      zaglavie: "Cape Kaliakra (Northern Coast)",
      podzaglavie: "Habitats: 70-meter red limestone cliffs & rocky sea floor",
      opisanie: "A narrow headland sticking 2 km into the sea. It is a nature reserve where European shags nest on cliffs and bottlenose dolphins often swim below the rocks.",
      vidove: "Bottlenose dolphin, European shag, Black Sea mussel, Cystoseira algae"
    }
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Bolata_E2.jpg?width=800",
    bg: {
      btn: "2. Залив Болата (Север)",
      zaglavie: "Залив Болата и резерват Калиакра",
      podzaglavie: "Местообитания: Защитен полукръгъл залив, червени скали и крайбрежно блато",
      opisanie: "Намира се точно на север от нос Калиакра на прелетния път Виа Понтика. Спокойните му плитки води пазят малки рибки, раци и прелетни водолюбиви птици.",
      vidove: "Земеродно рибарче, къдроглав пеликан, морски павур, черна мида"
    },
    en: {
      btn: "2. Bolata Cove & Steppe (North)",
      zaglavie: "Bolata Cove & Kaliakra Nature Reserve",
      podzaglavie: "Habitats: Sheltered semicircular bay, red cliffs & coastal marsh",
      opisanie: "Located just north of Cape Kaliakra on the Via Pontica bird migration route. Its calm shallow waters protect young fish, crabs, and migrating waterbirds.",
      vidove: "Kingfisher, Dalmatian pelican, Warty crab, Black Sea mussel"
    }
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Beach_of_Varna.jpg?width=800",
    bg: {
      btn: "3. Варненски залив и Галата",
      zaglavie: "Варненски залив и нос Галата",
      podzaglavie: "Местообитания: Пясъчни заливи, подводни ливади и скалисти рифове",
      opisanie: "Тук се намират Аквариумът във Варна и Институтът по океанология. В плитките пясъчни заливи растат ливади от морска трева Зостера, където се крият морски кончета.",
      vidove: "Дългомуцунесто морско конче, морска трева Зостера, калкан, попчета"
    },
    en: {
      btn: "3. Varna Bay & Cape Galata",
      zaglavie: "Varna Bay & Cape Galata",
      podzaglavie: "Habitats: Sandy bays, seagrass meadows & rocky reefs",
      opisanie: "Home to the Varna Aquarium and the Institute of Oceanology. In shallow sandy bays grow underwater Zostera meadows where seahorses hide.",
      vidove: "Long-snouted seahorse, Zostera seagrass, Black Sea turbot, Gobies"
    }
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Kamchia.jpg?width=800",
    bg: {
      btn: "4. Резерват Камчия",
      zaglavie: "Устието на река Камчия и резерватът",
      podzaglavie: "Местообитания: Лонгозна гора, речно устие и широк пясъчен плаж",
      opisanie: "Там, където река Камчия се влива в Черно море, растат вековни ясени и дъбове с увивни лиани точно до плажа.",
      vidove: "Европейска блатна костенурка, земеродно рибарче, видра, кефал"
    },
    en: {
      btn: "4. Kamchia Biosphere Reserve",
      zaglavie: "Kamchia River Mouth & Reserve",
      podzaglavie: "Habitats: Flooded 'Longoz' forest, estuary & wide sandy beach",
      opisanie: "Where the Kamchia River meets the Black Sea, old ash and oak trees grow with climbing vines right next to the beach.",
      vidove: "European pond turtle, Kingfisher, River otter, Mullet"
    }
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Atanasovsko-lake-north.jpg?width=800",
    bg: {
      btn: "5. Атанасовско езеро (Бургас)",
      zaglavie: "Атанасовско езеро (Бургас)",
      podzaglavie: "Местообитания: Свръхсолена крайбрежна лагуна и солници",
      opisanie: "Известно с розово-червената си солена вода и лечебната кал. Над 300 вида птици са наблюдавани тук, включително фламинго и пеликани.",
      vidove: "Розово фламинго, саблеклюн, солнично раче (Артемия), солянка"
    },
    en: {
      btn: "5. Atanasovsko Lake (Burgas)",
      zaglavie: "Atanasovsko Lake (Burgas)",
      podzaglavie: "Habitats: Hypersaline coastal lagoon & salt pans",
      opisanie: "Known for its pink-red salty water and healing mud. Over 300 species of birds have been seen here, including flamingos and pelicans.",
      vidove: "Greater flamingo, Pied avocet, Brine shrimp (Artemia), Glasswort"
    }
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Arkutino.jpg?width=800",
    bg: {
      btn: "6. Ропотамо и Аркутино (Юг)",
      zaglavie: "Природен резерват Ропотамо и Аркутино",
      podzaglavie: "Местообитания: Скалисто речно устие, пясъчни дюни и лагуна с водни лилии",
      opisanie: "Едно от най-дивите места по Южното Черноморие. Опазва високи пясъчни дюни с редки бели пясъчни лилии и водни лилии.",
      vidove: "Пясъчна лилия, бяла водна лилия, морска свиня (муткур)"
    },
    en: {
      btn: "6. Ropotamo & Arkutino (South)",
      zaglavie: "Ropotamo Nature Reserve & Arkutino",
      podzaglavie: "Habitats: Rocky river mouth, sand dunes & water-lily lagoon",
      opisanie: "One of the wildest places on the southern coast. Protects tall sand dunes with rare white sand lilies and water lilies.",
      vidove: "Sand lily (Pancratium maritimum), White water lily, Harbour porpoise"
    }
  }
];

var vaprosi = [
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Black_Sea_Nasa_May_25_2004.jpg?width=640",
    bg: {
      q: "1. Защо под 200 метра дълбочина в Черно море няма риби и делфини?",
      opcii: ["Водата е замръзнала на лед", "В дълбокия слой няма разтворен кислород", "Акулите са изяли всички риби"],
      obqsnenie: "Вярно! Под 150–200 метра Черно море е безкислородно и там живеят само специални бактерии."
    },
    en: {
      q: "1. Why is there no marine life like fish or dolphins below 200 meters in the Black Sea?",
      opcii: ["The water is frozen into ice", "There is no dissolved oxygen in the deep layer", "Sharks ate all the fish"],
      obqsnenie: "Correct! Below 150–200 meters, the Black Sea has no oxygen, so only special bacteria live there."
    },
    veren: 1
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Mytilus_galloprovincialis.jpg?width=640",
    bg: {
      q: "2. Кое черноморско животно действа като природен филтър и пречиства литри вода всеки час?",
      opcii: ["Черната морска мида", "Ушатата медуза", "Европейската хамсия"],
      obqsnenie: "Да! Черните морски миди филтрират малки частици и фитопланктон от водата."
    },
    en: {
      q: "2. Which Black Sea animal acts like a natural filter and cleans liters of seawater every hour?",
      opcii: ["Black Sea Mussel", "Moon Jellyfish", "European Anchovy"],
      obqsnenie: "Yes! Black Sea mussels filter tiny particles and phytoplankton out of the water."
    },
    veren: 0
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Zostera.jpg?width=640",
    bg: {
      q: "3. Какво представлява Зостера, която расте в плитките пясъчни заливи?",
      opcii: ["Коралов риф", "Истинско цъфтящо подводно растение (морска трева)", "Вид медуза"],
      obqsnenie: "Вярно! Зостера е истинска морска трева, която произвежда кислород и крие бебета морски кончета."
    },
    en: {
      q: "3. What is Zostera (eelgrass) that grows in shallow sandy bays?",
      opcii: ["A coral reef", "A real underwater flowering plant (seagrass)", "A type of jellyfish"],
      obqsnenie: "Correct! Zostera is a true seagrass that makes oxygen and hides baby seahorses."
    },
    veren: 1
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Atanasovsko-lake-north.jpg?width=640",
    bg: {
      q: "4. Кое българско крайбрежно езеро е известно с розовата си солена вода и фламингите?",
      opcii: ["Атанасовско езеро край Бургас", "Езерото Панчарево", "Язовир Копринка"],
      obqsnenie: "Вярно! Атанасовското езеро е солена лагуна край Бургас, посещавана от над 300 вида птици."
    },
    en: {
      q: "4. Which Bulgarian coastal lake is famous for pink salty water and flamingos?",
      opcii: ["Atanasovsko Lake near Burgas", "Lake Pancharevo", "Koprinka Dam"],
      obqsnenie: "Correct! Atanasovsko Lake is a salty lagoon near Burgas visited by over 300 bird species."
    },
    veren: 0
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Irakli_Beach_August.jpg?width=640",
    bg: {
      q: "5. Защо НИКОГА не трябва да оставяме найлонови торбички на плажа?",
      opcii: ["Затоплят пясъка твърде много", "Морските животни ги бъркат с медузи и ги поглъщат", "Превръщат се в камъни"],
      obqsnenie: "Вярно! Найлоновите торбички приличат на медузи във водата и са опасни за животните."
    },
    en: {
      q: "5. Why should we NEVER leave plastic bags on the beach?",
      opcii: ["They make the sand too warm", "Sea animals can mistake them for jellyfish and eat them", "They turn into rocks"],
      obqsnenie: "Correct! Plastic bags look just like jellyfish in water and hurt sea animals."
    },
    veren: 1
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Squalus_acanthias.jpg?width=640",
    bg: {
      q: "6. Коя малка, плашлива акула живее в Черно море и е безопасна за хората?",
      opcii: ["Голямата бяла акула", "Бодливата акула (Катран)", "Акулата чук"],
      obqsnenie: "Да! Бодливата акула (катран) е единственият вид акула в Черно море и не е опасна за хората."
    },
    en: {
      q: "6. Which small, shy shark lives in the Black Sea and is harmless to people?",
      opcii: ["Great White Shark", "Spiny Dogfish (Katran)", "Hammerhead Shark"],
      obqsnenie: "Yes! The Spiny Dogfish (Katran) is the only shark species in the Black Sea and is harmless to swimmers."
    },
    veren: 1
  },
  {
    snimka: "https://commons.wikimedia.org/wiki/Special:FilePath/Pancratium_maritimum_-_Sea_Daffodil_26.jpg?width=640",
    bg: {
      q: "7. Кое рядко бяло цвете расте по южните български дюни и е защитено от закона?",
      opcii: ["Пясъчната лилия", "Слънчогледът", "Динята"],
      obqsnenie: "Браво! Пясъчната лилия расте по защитени дюни като Аркутино и Ропотамо."
    },
    en: {
      q: "7. Which rare white flower grows on southern Bulgarian sand dunes and is protected by law?",
      opcii: ["Sand Lily (Pancratium maritimum)", "Sunflower", "Watermelon"],
      obqsnenie: "Awesome! The Sand Lily grows on protected dunes like Arkutino and Ropotamo."
    },
    veren: 0
  }
];
