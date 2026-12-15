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
      "U dispečinku jsem zahlédl Luboše a u G02 Josefa. Vzduchovou cestu ke Vigelu 5 ale kontroluje kamera."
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
  { name: "Místo činu", text: "Zdeněk leží u Vigelu 5. Vedle těla je kus modré látky a otisk ruky na bezpečnostním panelu." },
  { name: "Vstupní záznam", text: "Každý podezřelý prošel bezpečnostní bránou mezi 18:17 a 18:25. Ze skladu vedou dvě cesty k Vigelu 5." },
  { name: "Technický zápis", text: "Záznam ze stroje G01 potvrzuje, že se jeho pracovní rameno ve 18:23 nečekaně pohnulo. Stroj G02 ve stejnou dobu žádný pohyb nezaznamenal. O minutu dříve byl u G01 přepnut režim ovládání z automatického na ruční." }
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

// Runtime randomization means neither the player nor the loaded screen knows the culprit.
const randomValues = new Uint32Array(1);
crypto.getRandomValues(randomValues);
const culpritIndex = randomValues[0] % people.length;

function titleScreen() {
  app.innerHTML = `
    <section class="title-screen">
      <div class="title-card">
        <div class="case-label">Zavírajte všechny možnosti</div>
        <h1>Kdo zabil Zdeňka Žížalu</h1>
        <p>ZF Rychnov u Jablonce · sedm svědků · žádná jistota</p>
        <button class="play-btn" id="play">Hrát</button>
      </div>
    </section>
  `;
  document.getElementById("play").addEventListener("click", gameScreen);
}

function gameScreen() {
  app.innerHTML = `
    <section class="game-shell">
      <header class="topbar">
        <div>
          <h2>Případ: Zdeněk Žížala</h2>
          <small>ZF Rychnov u Jablonce · Vigel 5 · 18:23</small>
        </div>
        <button class="clue-count" id="openAccuse">Podezřelí: 7 · <span id="count">${found.size}</span>/10 stop</button>
      </header>

      <aside class="machine-map">
        <h3>Výrobní linka</h3>
        <div class="machine-grid">
          ${[1,2,3,4,5,6,7,8,9,10,11].map(n => `<div class="machine ${n === 5 ? "current" : ""}">VIGEL ${n}</div>`).join("")}
          <div class="machine">G01</div>
          <div class="machine">G02</div>
        </div>
      </aside>

      <section class="scene">
        <div class="factory-lights">
          <span class="lamp"></span><span class="lamp"></span><span class="lamp"></span><span class="lamp"></span>
        </div>
        <div class="chalk-outline"></div>
        <div class="vigil">
          <div class="vigil-window"></div>
          <div class="victim"></div>
        </div>
        ${sceneClues.map((clue, index) => `
          <button class="scene-note clue-${index}" data-clue="${index}">
            <strong>Stopa ${index + 1}</strong><br>${clue.name}
          </button>
        `).join("")}
      </section>

      <aside class="suspects">
        <h3>Vyšetřovaní</h3>
        ${people.map((person, index) => `
          <button class="person-card" data-index="${index}">
            <span class="avatar">${person.short}</span>
            <span><strong>${person.name}</strong><small>${person.role}</small></span>
          </button>
        `).join("")}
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
          ${people.map((person, index) => `<button class="accuse-btn" data-suspect="${index}">${person.name}</button>`).join("")}
        </div>
        <button class="cancel" id="cancelAccuse">Ještě pokračovat ve výslechu</button>
      </div>
    </div>

    <div class="result-overlay hidden" id="resultOverlay"></div>
  `;

  document.querySelectorAll(".person-card").forEach(card => {
    card.addEventListener("click", () => openDialogue(Number(card.dataset.index)));
  });
  document.getElementById("closeDialogue").addEventListener("click", () => {
    document.getElementById("dialogue").classList.add("hidden");
  });
  document.querySelectorAll(".scene-note").forEach(button => {
    button.addEventListener("click", () => {
      const clue = sceneClues[Number(button.dataset.clue)];
      found.add(clue.name);
      updateClueCount();
      showClue(clue.name, clue.text);
    });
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
}

function openDialogue(index) {
  activePerson = index;
  const person = people[index];
  document.querySelectorAll(".person-card").forEach(card => card.classList.remove("active"));
  document.querySelector(`.person-card[data-index="${index}"]`).classList.add("active");

  document.getElementById("dialogue").classList.remove("hidden");
  document.getElementById("dialogueName").textContent = `${person.name} · ${person.role}`;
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
