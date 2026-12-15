const people = [
  {
    name: "Dominik Hybner",
    short: "DH",
    role: "Vedoucí směny",
    lines: [
      "Ráno jsem kontroloval časy všech strojů a rozpis směny. Zdeněk měl podle mě vstoupit jen do skladu.",
      "Počkali jsme na příjezd bezpečí. Teprve potom jsme směli přistoupit k Vigelu 5.",
      "O incidentu jsem se dozvěděl od Veroslava. Je možné, že viděl víc, než přiznal; Roman zase tvrdí opak."
    ],
    clueName: "Rozpis směny",
    clue: "Rozpis potvrzuje přítomnost všech sedmi osob ve výrobní hale, ale ne jejich přesnou pozici."
  },
  {
    name: "Veroslav Schmidt",
    short: "VS",
    role: "Programátor G-kódů",
    lines: [
      "Hádku jsme měli o tom, jestli je nový G-kód vůbec hotový. Zdeněk byl proti a nechtěl ho potvrdit.",
      "Čas incidentu jsem strávil u G02. Během kontroly jsem viděl někoho stát u G01.",
      "Domnívám se, že Zdeňka nezabil spor o G-kód. Luboš tvrdí, že povolení zadal Michal, ale já viděl, že to mohl být Dominik."
    ],
    clueName: "Kamera G02",
    clue: "Kamera ukazuje Veroslava u G02 včas ve 18:22 i ve 18:24. Pořádně zachycuje i část pohybu u G01."
  },
  {
    name: "Michal Fukárek",
    short: "MF",
    role: "Obsluha CNC strojů",
    lines: [
      "Zdeněk mi měl schválit nový postup u G01. Neříkal jsem mu, aby vstoupil do bezpečnostní zóny.",
      "Od 18:20 jsem měl vstup jen k ovládacímu panelu. Nic jsem nerozbaloval ani nepřemisťoval.",
      "Před incidentem jsem viděl u Vigelu 5 Josefa. Později Ondřej tvrdil, že tam byl Roman."
    ],
    clueName: "Záznam ovládání",
    clue: "Log G01 eviduje krátké ovládání ve 18:22. Autor příkazu je kódován běžným účtem skupiny obsluhy."
  },
  {
    name: "Ondřej Němec",
    short: "ON",
    role: "Údržbář",
    lines: [
      "Ve 18:21 jsem byl na zkoušce nouzového zastavení. G01 i G02 byly tehdy funkční.",
      "Na podlaze u Vigelu 5 jsem viděl modrý textil, kovovou frézu i stopy po dvou různých botách.",
      "Podle zvuku cinknul přímočarý nástroj. Josef se mi zdál nejblíže, ale Roman mohl použít skladovou cestu."
    ],
    clueName: "Údržbářský protokol",
    clue: "G01 i G02 změnily stav ochrany ve 18:22. Programovou změnu aktivoval uživatel, nikoli porucha stroje."
  },
  {
    name: "Roman Beran",
    short: "RB",
    role: "Skladník",
    lines: [
      "S Zdeňkem jsme se ve skladu mluvili o návrhu. On potom šel k Vigelu 5.",
      "Přenosnou bednu jsem přesunul podle pokynu. Neviděl jsem, kdo ji otevřel.",
      "Předtím jsem viděl Luboše u dispečinku. Kdyby chtěl Zdeňka sledovat, mohl to udělat i Dominik."
    ],
    clueName: "Skladová kamera",
    clue: "Záznam ukazuje, že Zdeněk odešel ze skladu v 18:18. Za ním šly dvě osobní stíny, obě mimo záběr."
  },
  {
    name: "Josef Svozil",
    short: "JS",
    role: "Řezač",
    lines: [
      "Během incidentu jsem byl u G02 a čekal na další kus. Kromě kovového cinknutí jsem nic neslyšel.",
      "Od Vigelu 5 jsem viděl jen tělo a rameno osoby u ovládání. Tvář jsem nerozpoznal.",
      "Možná to nebyl úmyslný pohyb stroje. Roman tvrdí, že tam byl Luboš, a Veroslav zase Michala."
    ],
    clueName: "Zvukový záznam",
    clue: "Záznam zachycuje příkaz, kovový náraz a po něm tři kroky. Z hlasu nelze bezpečně určit mluvčího."
  },
  {
    name: "Luboš Berka",
    short: "LB",
    role: "Dispečer",
    lines: [
      "Zdeněk mi řekl, že bude mít kontrolní schůzku u Vigelu 5. Neprozradil, s kým.",
      "Ve 18:20 jsem povolil změnu pracovní zóny. Povolení musel schválit alespoň jeden autorizovaný obsluha.",
      "Kamery nemají jasný obraz. Každý podezřelý mohl během několika sekund odejít jinou cestou."
    ],
    clueName: "Dispečerský log",
    clue: "Autorizační systém zaznamenal jiný kontext povolení u G01 i G02. Jedna položka byla později ručně upravena."
  }
];

const sceneClues = [
  { name: "Místo činu", text: "Zdeněk leží u Vigelu 5. V okolí jsou modré vlákno, kovová fréza a otisk jedné rukavice." },
  { name: "Vstupní záznam", text: "Každý podezřelý prošel bezpečnostní bránou mezi 18:17 a 18:25. Předcházení je možné přes skladový průchod." },
  { name: "Technický zápis", text: "G01 provedl jeden nečekaný pohyb, G02 zůstal v klidu. Po středu cesty u Vigelu 5 se šmouha programového signálu rozděluje." }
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
