const people = [
  {
    name: "Dominik Hybner",
    short: "DH",
    role: "Zaměstnanec ZF Rychnov",
    lines: [
      "Zdeněk mi ve 18:14 řekl, že má kontrolovat nový příkaz u Vigelu 5. Potom jsem vrátil papíry do dispečinku.",
      "Ve 18:22 jsem byl u G02 a dělal dohled nad pořadníkem výroby. Nebyl jsem u G01.",
      "Viděl jsem Veroslava odejít od G02 směrem ke skladu. Podle jeho vlastního vysvětlení šel hledat Zdeňka."
    ],
    clueName: "Rozpis směny",
    clue: "Rozpis potvrzuje: Dominik kontroloval G02, Veroslav krátce vybíhal ke skladu a Michal zůstal u ovládání G01."
  },
  {
    name: "Veroslav Schmidt",
    short: "VS",
    role: "Zaměstnanec ZF Rychnov",
    lines: [
      "Zdeněk odmítl můj upravený G-kód potvrdit. Řekl, že nejprve chce ověřit bezpečnostní zónu.",
      "Od 18:21 do 18:24 jsem opravoval G02. Stroj i ovládací panel měl jsem v pořádku.",
      "Luboš mi říkal, že Zdeněk dostal pokyn od obsluhy G01. Nevím, zda šlo o Michala nebo o někoho jiného."
    ],
    clueName: "Kamera G02",
    clue: "Ve 18:21 a 18:24 je Veroslav jasně vidět u G02. V kritické době proto nebyl u ovládání G01."
  },
  {
    name: "Michal Fukárek",
    short: "MF",
    role: "Zaměstnanec ZF Rychnov",
    lines: [
      "Zdeněk měl u G01 zkontrolovat středový pohyb. Ptali jsme se, jestli je v nové poloze bezpečný.",
      "Panel G01 jsem ovládal od 18:20. Potom jsem slyšel upozornění a Zdeněk stál blízko stroje.",
      "Josefa jsem viděl u G02. Nebyl jsem si jistý, jestli Roman nebo Luboš seděl u dispečinku."
    ],
    clueName: "Záznam ovládání",
    clue: "Účet obsluhy G01 zadal ve 18:22 příkaz. Log ale neumí bezpečně určit konkrétního uživatele."
  },
  {
    name: "Ondřej Němec",
    short: "ON",
    role: "Zaměstnanec ZF Rychnov",
    lines: [
      "Ve 18:21 jsem kontroloval nouzové zastavení u G01 i G02. Oba stroje fungovaly správně.",
      "Před incidentem jsem viděl Zdeňka u Vigelu 5. Michal byl tehdy blízko ovládacího panelu G01.",
      "Po nárazu se stroje zastavily samy. Podle stop se programový pohyb spustil z ovládání G01."
    ],
    clueName: "Údržbářský protokol",
    clue: "Všechny stroje fungovaly až do 18:22. Po změně kódu se G01 sám pohyboval, G02 zůstal v klidu."
  },
  {
    name: "Roman Beran",
    short: "RB",
    role: "Zaměstnanec ZF Rychnov",
    lines: [
      "Zdeněk odešel ze skladu kolem 18:18 směr Vigel 5. Dva lidé ho v tu chvíli následovali.",
      "Přepravku jsem položil podle pokynu vedle G01. Viděl jsem ji, ale neotevíral jsem ji.",
      "U dispečinku jsem zahlédl Luboše a u G02 Josefa. Cestu od skladu k Vigelu 5 ale pokrývá kamera."
    ],
    clueName: "Skladová kamera",
    clue: "Kamera zachycuje Zdeňka, který odešel ze skladu v 18:18. Skladový průchod byl otevřený i po 18:23."
  },
  {
    name: "Josef Svozil",
    short: "JS",
    role: "Zaměstnanec ZF Rychnov",
    lines: [
      "V 18:23 jsem byl u G02 a čekal na volný program. Do pohybové zóny G01 jsem nevstupoval.",
      "Slyšel jsem kovový náraz a varovný signál. Po něm někdo rychle odešel od Vigelu 5.",
      "Michala jsem předtím viděl u ovládacího panelu G01. Tvář osoby po nárazu jsem ale nezaostřil."
    ],
    clueName: "Zvukový záznam",
    clue: "Zvukový záznam zachycuje varování G01, náraz a rychlé kroky směrem ke skladu."
  },
  {
    name: "Luboš Berka",
    short: "LB",
    role: "Zaměstnanec ZF Rychnov",
    lines: [
      "Zdeněk mi ve 18:16 oznámil kontrolu nového G-kódu u Vigelu 5. Neřekl mi, kdo mu má asistovat.",
      "Ve 18:20 jsem povolil změnu pracovního programového režimu. Povolení bylo potvrzeno až od obsluhy G01.",
      "Kamera u Vigelu 5 měla ve 18:23 přerušení obrazu na sedm sekund. Právě tehdy se rozhodovalo, jestli byl pohyb stroje úmyslný."
    ],
    clueName: "Dispečerský log",
    clue: "Programový režim G01 změnila autorizovaná obsluha ve 18:20. Dispečink neukazuje, kdo jej skutečně potvrdil."
  }
];

const sceneClues = [
  { name: "Místo činu", text: "Zdeněk leží u Vigelu 5. Vedle něj je kus modré látky a na bezpečnostním panelu otisk ruky." },
  { name: "Záznam VIGEL 1", text: "U VIGELU 1 zůstala nedokončená kontrola směny. Někdo odtud odešel krátce před incidentem." },
  { name: "Záznam VIGEL 2", text: "Na ovládacím listu VIGELU 2 je poznámka o krátké přestávce ve 18:22." },
  { name: "Záznam VIGEL 3", text: "Na pracovním stole u VIGELU 3 leží dva rozpisy s odlišným časem." },
  { name: "Záznam VIGEL 4", text: "U VIGELU 4 je odložená ochranná rukavice. Zatím není jisté, komu patří." },
  { name: "Technický zápis", text: "Záznamy potvrzují, že pracovní rameno stroje G01 provedlo ve 18:23 nečekaný pohyb. Stroj G02 v tu dobu stál. Ovládání G01 bylo ve 18:22 přepnuto z automatického režimu na ruční." },
  { name: "Záznam VIGEL 6", text: "U VIGELU 6 je rozpracovaný kus, který byl opuštěn před dokončením směny." },
  { name: "Záznam VIGEL 7", text: "Záznam stroje VIGEL 7 ukazuje běžný provoz bez přerušení." },
  { name: "Záznam VIGEL 8", text: "U VIGELU 8 je odložený pracovní plán. Čas poslední úpravy je 18:19." },
  { name: "Záznam VIGEL 9", text: "VIGEL 9 byl v kritickou dobu mimo provoz. K jeho ovládacímu panelu nikdo nepřistupoval." },
  { name: "Záznam VIGEL 10", text: "U VIGELU 10 leží měřidlo vrácené na jiné místo, než předepisuje dílenský řád." },
  { name: "Záznam VIGEL 11", text: "Kontrolní list VIGELU 11 je podepsaný, ale čas podpisu se neshoduje se směnovým rozpisem." },
  { name: "Log G01", text: "G01 změnil ve 18:22 režim ovládání z automatického na ruční. Systém zaznamenal společný účet obsluhy, nikoli konkrétní jméno." },
  { name: "Log G02", text: "G02 byl v 18:23 v klidu. Jeho záznam nepotvrzuje, kdo se pohyboval v okolí." },
  { name: "Skladová kamera", text: "Kamera zachycuje Zdeňka, který odešel ze skladu v 18:18. Skladový průchod zůstal otevřený i po incidentu." },
  { name: "Dispečerský záznam", text: "Ve 18:20 bylo povoleno přepnutí G01 do ručního režimu. Záznam neuvádí, kdo příkaz u stroje potvrdil." }
];

const locations = [
  ...Array.from({ length: 11 }, (_, i) => ({
    id: `v${i + 1}`,
    name: `VIGEL ${i + 1}`,
    type: "machine",
    person: ({ 1: 0, 8: 5, 11: 3 })[i + 1] ?? null,
    clue: i === 4 ? 0 : i + 1
  })),
  { id: "g01", name: "G01", type: "machine", person: 2, clue: 12 },
  { id: "g02", name: "G02", type: "machine", person: 1, clue: 13 },
  { id: "warehouse", name: "Sklad", type: "room", person: 4, clue: 14 },
  { id: "dispatch", name: "Dispečink", type: "room", person: 6, clue: 15 }
];

const culpritFacts = [
  {
    method: "upravil bezpečnostní nastavení G01, přivedl Zdeňka do jeho pracovní zóny a spustil nečekaný pohyb",
    evidence: "rozpis práce a modré vlákno vedou k pracovnímu postavení Dominika"
  },
  {
    method: "změnil pracovní kód G01, přivedl Zdeňka k displeji a v kritické chvíli spustil nečekaný pohyb",
    evidence: "rozpis G-kódů, zvukový záznam a stopa rukavice vedou k Veroslavovi"
  },
  {
    method: "změnil ovládací parametry G01, nalákal Zdeňka k stroji a spustil přesný pohyb při 18:23",
    evidence: "záznam ovládání, modré vlákno a část záznamu kamery vedou k Michalovi"
  },
  {
    method: "zneužil technické oprávnění u G01, přesunul Zdeňka do nebezpečné zóny a spustil servisní pohyb",
    evidence: "servisní heslo, stopy oleje a údržbářský protokol vedou k Ondřejovi"
  },
  {
    method: "u Vigelu 5 Zdeňka zneškodnil kovovou frézou a její pohyb maskoval před spuštěním G01",
    evidence: "stopa bedny, sklady pohybu a otisk rukavice vedou k Romanovi"
  },
  {
    method: "přinutil Zdeňka stát u G01, změnil pohyb stroje a následně tělo před Vigel 5 překryl",
    evidence: "pozice u G02, zvukový záznam a kovová stopa vedou k Josefovi"
  },
  {
    method: "provizorně upravil povolení G01, přivedl Zdeňka k stroji a spustil nečekaný pohyb z dispečinku",
    evidence: "autorizace příkazu, dispečerský log a změna kamery vedou k Lubošovi"
  }
];

const app = document.getElementById("app");
const found = new Set();
let activePerson = null;
let currentLocationId = "v5";

// Runtime randomization means neither the player nor the loaded screen knows the culprit.
const randomValues = new Uint32Array(1);
crypto.getRandomValues(randomValues);
const culpritIndex = randomValues[0] % people.length;

function titleScreen() {
  app.innerHTML = `
    <section class="title-screen">
      <div class="title-card">
        <div class="case-label">Sedm svědků · jedna směna</div>
        <h1>Kdo zabil Zdeňka Žížalu</h1>
        <p>ZF Rychnov u Jablonce · sedm svědků · žádná jistota</p>
        <button class="play-btn" id="play">Hrát</button>
      </div>
    </section>
  `;
  document.getElementById("play").addEventListener("click", () => {
    found.clear();
    currentLocationId = "v5";
    gameScreen();
    showOpeningAnimation();
  });
}

function gameScreen() {
  app.innerHTML = `
    <section class="game-shell">
      <header class="topbar">
        <div>
          <h2>Případ: Zdeněk Žížala</h2>
          <small id="locationCaption">ZF Rychnov u Jablonce · Vigel 5 · 18:23</small>
        </div>
        <button class="clue-count" id="openAccuse">Vyšetřovat · <span id="count">${found.size}</span> stop</button>
      </header>

      <aside class="machine-map">
        <h3>Výrobní linka</h3>
        <p class="map-hint">Vyberte místo na mapě haly</p>
        <div class="machine-grid" id="machineGrid">
          ${locations.map(location => `
            <button type="button" class="machine ${location.id === currentLocationId ? "current" : ""} ${location.person !== null ? "occupied" : ""}"
              data-location="${location.id}" aria-label="Přejít na místo ${location.name}">
              ${location.name}${location.person !== null ? '<span class="location-dot" aria-label="osoba na místě"></span>' : ""}
            </button>
          `).join("")}
        </div>
      </aside>

      <section class="scene" id="factoryScene" aria-live="polite"></section>

      <aside class="suspects" id="personAtLocation">
        <h3>Kdo je tady?</h3>
        <div id="personDetails"></div>
      </aside>
    </section>

    <div class="dialogue hidden" id="dialogue">
      <div class="dialogue-head">
        <div><span class="dialogue-name" id="dialogueName"></span></div>
        <button class="close-btn" id="closeDialogue" aria-label="Zavřít výslech">×</button>
      </div>
      <div class="dialogue-text" id="dialogueText"></div>
      <div class="dialogue-options" id="dialogueOptions"></div>
    </div>

    <div class="found-clue" id="foundClue"></div>

    <div class="accuse-panel hidden" id="accusePanel">
      <div class="accuse-card">
        <h2>Který podezřelý je vrah?</h2>
        <p>Všechny odpovědi musí být shodné se stopami. Vrah nemá jisté alibi.</p>
        <div class="accuse-grid">
          ${people.map((person, index) => `
            <button class="accuse-btn" data-suspect="${index}">
              ${portrait(person, index)}<span>${person.name}</span>
            </button>
          `).join("")}
        </div>
        <button class="cancel" id="cancelAccuse">Ještě pokračovat ve výslechu</button>
      </div>
    </div>

    <div class="result-overlay hidden" id="resultOverlay"></div>
  `;

  document.querySelectorAll(".machine[data-location]").forEach(button => {
    button.addEventListener("click", () => {
      currentLocationId = button.dataset.location;
      renderLocation();
    });
  });
  document.getElementById("closeDialogue").addEventListener("click", () => {
    document.getElementById("dialogue").classList.add("hidden");
  });
  document.getElementById("openAccuse").addEventListener("click", () => {
    document.getElementById("accusePanel").classList.remove("hidden");
  });
  document.getElementById("cancelAccuse").addEventListener("click", () => {
    document.getElementById("accusePanel").classList.add("hidden");
  });
  document.querySelectorAll(".accuse-btn").forEach(button => {
    button.addEventListener("click", () => showResult(Number(button.dataset.suspect)));
  });
  renderLocation();
}

function portrait(person, index, large = false) {
  const palettes = [
    ["#d9aa82", "#42372f", "#39717a"],
    ["#efc49a", "#64462f", "#826447"],
    ["#c88f69", "#292b30", "#3c7189"],
    ["#e6b58c", "#554033", "#658055"],
    ["#d59d75", "#302c2a", "#8b634b"],
    ["#efc99f", "#77716a", "#567b68"],
    ["#c9916b", "#39302d", "#8d7848"]
  ];
  const [skin, hair, shirt] = palettes[index];
  return `
    <svg class="portrait ${large ? "portrait-large" : ""}" viewBox="0 0 100 100" role="img" aria-label="Portrét: ${person.name}">
      <defs><clipPath id="portrait-clip-${index}"><circle cx="50" cy="50" r="48"/></clipPath></defs>
      <g clip-path="url(#portrait-clip-${index})">
        <rect width="100" height="100" fill="#d5d0be"/>
        <path d="M5 108 Q8 74 31 71 L69 71 Q92 75 96 108" fill="${shirt}"/>
        <path d="M31 40 Q29 13 51 13 Q75 14 71 44 L69 67 Q63 78 50 78 Q36 77 30 63Z" fill="${skin}"/>
        <path d="${index % 2 ? "M28 43 Q22 13 50 10 Q79 13 74 43 L68 34 Q56 37 44 31 Q37 40 29 40Z" : "M29 40 Q25 15 49 12 Q72 12 74 38 L69 30 Q55 34 47 28 Q39 34 29 33Z"}" fill="${hair}"/>
        <path d="M38 48h7 M56 48h7" stroke="#382b25" stroke-width="3" stroke-linecap="round"/>
        <path d="M50 49l-3 10 5 1" fill="none" stroke="#986c52" stroke-width="2" stroke-linecap="round"/>
        <path d="M43 65 Q50 69 58 64" fill="none" stroke="#754c3c" stroke-width="2.5" stroke-linecap="round"/>
        ${index === 2 || index === 4 ? `<path d="M36 63 Q50 76 64 62 L62 73 Q51 82 39 73Z" fill="${hair}"/>` : ""}
        <path d="M17 100 Q23 77 39 75 L50 88 L62 75 Q78 78 84 100" fill="${shirt}"/>
      </g>
      <circle cx="50" cy="50" r="47" fill="none" stroke="#172033" stroke-width="4"/>
    </svg>`;
}

function renderLocation() {
  const location = locations.find(item => item.id === currentLocationId);
  const clue = sceneClues[location.clue];
  const isCrimeScene = location.id === "v5";
  document.getElementById("locationCaption").textContent =
    `ZF Rychnov u Jablonce · ${location.name} · ${isCrimeScene ? "18:23" : "18:24"}`;
  document.querySelectorAll(".machine[data-location]").forEach(button => {
    button.classList.toggle("current", button.dataset.location === currentLocationId);
  });

  const scene = document.getElementById("factoryScene");
  scene.innerHTML = `
    <div class="factory-lights">
      <span class="lamp"></span><span class="lamp"></span><span class="lamp"></span><span class="lamp"></span>
    </div>
    <div class="scene-heading">
      <span class="scene-kicker">${isCrimeScene ? "MÍSTO ČINU" : location.type === "machine" ? "VÝROBNÍ LINKA" : "ZÁZEMÍ FABRIKY"}</span>
      <h2>${location.name}</h2>
      <p>${isCrimeScene ? "18:23 · hala je uzavřená" : "18:24 · obhlídka a výslech"}</p>
    </div>
    ${location.type === "machine" ? `
      <div class="vigil" style="--machine-label: '${location.name}'">
        <div class="vigil-window"></div>
        ${isCrimeScene ? '<div class="chalk-outline"></div><div class="victim"></div>' : '<div class="machine-status"><span></span> STROJ V KLIDU</div>'}
      </div>
    ` : `
      <div class="room-art ${location.id}">
        <div class="room-shelf"></div><div class="room-desk"></div>
        <span>${location.id === "warehouse" ? "SKLADOVÉ REGÁLY" : "SMĚNOVÝ PANEL"}</span>
      </div>
    `}
    <div class="scene-caption">${isCrimeScene ? "Zdeněk leží u stroje. Předběžná příčina smrti není potvrzena." : "Prohlédněte místo a promluvte s člověkem, který se tu zdržuje."}</div>
    <button class="scene-note" id="inspectLocation">
      <strong>Prohlédnout místo</strong><br>${clue.name}
    </button>
  `;
  document.getElementById("inspectLocation").addEventListener("click", () => {
    found.add(clue.name);
    updateClueCount();
    showClue(clue.name, clue.text);
  });

  const personDetails = document.getElementById("personDetails");
  if (location.person === null) {
    personDetails.innerHTML = `
      <div class="empty-location">
        <div class="empty-location-icon">⌕</div>
        <strong>Nikdo tu není</strong>
        <p>Na tomto místě můžete hledat stopy. Podezřelí jsou rozmístěni po hale.</p>
      </div>`;
  } else {
    const person = people[location.person];
    personDetails.innerHTML = `
      <article class="present-person">
        ${portrait(person, location.person, true)}
        <span class="present-tag">NALEZEN NA MÍSTĚ</span>
        <h4>${person.name}</h4>
        <p>${person.role}</p>
        <button type="button" class="primary-btn interview-person" id="interviewPerson">Vyslechnout</button>
        <button type="button" class="evidence-link" id="requestEvidence">Požádat o konkrétní stopu</button>
      </article>`;
    document.getElementById("interviewPerson").addEventListener("click", () => openDialogue(location.person));
    document.getElementById("requestEvidence").addEventListener("click", () => {
      found.add(person.clueName);
      updateClueCount();
      showClue(person.clueName, person.clue);
    });
  }
}

function showOpeningAnimation() {
  const intro = document.createElement("section");
  intro.className = "opening-animation";
  intro.setAttribute("aria-label", "Úvodní animace nehody");
  intro.innerHTML = `
    <div class="intro-scene">
      <div class="intro-topline">ZF RYCHNOV U JABLONCE <span>18:23</span></div>
      <div class="intro-machine"><div class="intro-arm"></div><div class="intro-warning">G01 · POZOR</div></div>
      <div class="intro-person"><div class="intro-head"></div><div class="intro-body"></div></div>
      <div class="intro-flash"></div>
      <div class="intro-caption intro-caption-one">Zdeněk přišel zkontrolovat změnu programu.</div>
      <div class="intro-caption intro-caption-two">Stroj se nečekaně dal do pohybu.</div>
      <div class="intro-caption intro-caption-three">O několik minut později…</div>
      <div class="intro-end"><strong>VÝSTRAHA · LINKA ZASTAVENA</strong><span>Vyšetřování začíná.</span></div>
      <button type="button" class="intro-skip" id="skipIntro">Přeskočit animaci</button>
    </div>`;
  document.body.appendChild(intro);

  const finish = () => {
    intro.classList.add("intro-closing");
    window.setTimeout(() => intro.remove(), 450);
  };
  const timer = window.setTimeout(
    finish,
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1800 : 8200
  );
  document.getElementById("skipIntro").addEventListener("click", () => {
    window.clearTimeout(timer);
    finish();
  });
  intro.addEventListener("click", event => {
    if (event.target === intro) {
      window.clearTimeout(timer);
      finish();
    }
  });
}

function openDialogue(index) {
  activePerson = index;
  const person = people[index];

  document.getElementById("dialogue").classList.remove("hidden");
  document.getElementById("dialogueName").innerHTML = `${portrait(person, index)} <span>${person.name} · ${person.role}</span>`;
  document.getElementById("dialogueText").textContent = person.lines[0];

  const options = document.getElementById("dialogueOptions");
  options.innerHTML = `
    <button class="primary-btn" data-line="1">Ptát se na 18:23</button>
    <button class="primary-btn" data-line="2">Ptát se na ostatní podezřelé</button>
    <button class="primary-btn" id="clueBtn">Požadovat důkaz</button>
  `;
  options.querySelectorAll("[data-line]").forEach(button => {
    button.addEventListener("click", () => {
      document.getElementById("dialogueText").textContent = person.lines[Number(button.dataset.line)];
    });
  });
  document.getElementById("clueBtn").addEventListener("click", () => {
    found.add(person.clueName);
    updateClueCount();
    showClue(person.clueName, person.clue);
  });
}

function updateClueCount() {
  document.getElementById("count").textContent = found.size;
}

let clueTimer;
function showClue(title, text) {
  const box = document.getElementById("foundClue");
  box.innerHTML = `<strong>${title}</strong><br>${text}`;
  box.classList.add("show");
  clearTimeout(clueTimer);
  clueTimer = setTimeout(() => box.classList.remove("show"), 5200);
}

function showResult(index) {
  const correct = index === culpritIndex;
  const person = people[index];
  const culprit = people[culpritIndex];
  document.getElementById("accusePanel").classList.add("hidden");
  const overlay = document.getElementById("resultOverlay");
  overlay.classList.remove("hidden");
  overlay.innerHTML = `
    <div class="result-card ${correct ? "correct" : "wrong"}">
      <h2>${correct ? "Správně: tohle je vrah" : "Špatná osoba"}</h2>
      <div class="result-copy">
        ${correct ? `
          <p><strong>${culprit.name}</strong> Zdeňka Žížalu zabil tak, že ${culpritFacts[culpritIndex].method}.</p>
          <p>Rozhodující byla kombinace několika zdánlivě oddělených stop: ${culpritFacts[culpritIndex].evidence}. Zdeněk tak nebyl oběť náhodné poruchy, ale cílené manipulace.</p>
        ` : `
          <p><strong>${person.name}</strong> měl motiv nebo možnost, ale stopy mu nejsou jednoznačně přiřaditelné.</p>
          <p>Za vrahem se nakonec ukázal <strong>${culprit.name}</strong>. Tato osoba ${culpritFacts[culpritIndex].method}.</p>
          <p>Klíčové důkazy: ${culpritFacts[culpritIndex].evidence}. Vrah proto nebyl odhalen z jediné věci, ale z kombinace času, pohybu a technických stop.</p>
        `}
      </div>
      <button class="play-btn" id="restart">Nový náhodný případ</button>
    </div>
  `;
  document.getElementById("restart").addEventListener("click", () => {
    window.location.reload();
  });
}

titleScreen();
