const people = [
  {
    name: "Dominik Hybner",
    short: "DH",
    role: "Zaměstnanec ZF Rychnov",
    lines: [
      "Zdeněk svolal schůzku u Vigelu 5. Prý odhalil, kdo podváděl v soutěži o Zlatého šneka. Já soutěžil čestně. Tedy skoro.",
      "Ve 18:22 jsem rovnal pořadník výroby. Srovnal jsem i hrnek. Pak někdo hrnek znovu posunul. Podezřelé.",
      "Veroslav se tváří jako nevinný, ale poslední dobou chodí kolem trofeje s křídou. Prý kvůli měření. Křídou."
    ],
    clueName: "Dominikův pořadník",
    clue: "Dominikův pořadník směny je seřazený podle času, abecedy i velikosti hrnků. Čas 18:23 je dopsaný zeleným perem."
  },
  {
    name: "Veroslav Schmidt",
    short: "VS",
    role: "Zaměstnanec ZF Rychnov",
    lines: [
      "Zlatého šneka jsem navrhl já. Je to umění. Zdeněk tvrdil, že je to obyčejný šnek s helmou. Proto jsme se pohádali.",
      "V 18:23 jsem byl u svého pracoviště. Zapsal jsem si to do notesu. Notes jsem našel až včera.",
      "Ondřej říkal, že slyšel cinknutí, ale jeho hodinky odbíjejí každou půlhodinu. Jsou to velmi hlučné hodinky."
    ],
    clueName: "Veroslavův náčrtek",
    clue: "Veroslavův notes obsahuje šest návrhů trofeje. Sedmý obrázek je podobný Zdeňkově poznámce: „Tohle už někdo zkoušel.“"
  },
  {
    name: "Michal Fukárek",
    short: "MF",
    role: "Zaměstnanec ZF Rychnov",
    lines: [
      "Zdeněk chtěl před vyhlášením vítěze Zlatého šneka přehrát krátkou nahrávku. Já mu jen půjčil diktafon. Byl vypnutý. Asi.",
      "Ve 18:23 jsem zrovna hledal tlačítko přehrávání. Našel jsem tlačítko hlasitosti. Hala to ví.",
      "Josef říká, že nic neslyšel. To je zvláštní. Jeho sluchátka jsou slyšet i přes zeď."
    ],
    clueName: "Michalův diktafon",
    clue: "Diktafon obsahuje několik vteřin prázdného šumu a pak hlas: „Ne, ne tuhle trofej.“ Nahrávka končí před jménem."
  },
  {
    name: "Ondřej Němec",
    short: "ON",
    role: "Zaměstnanec ZF Rychnov",
    lines: [
      "Poctivě jsem kontroloval Vigely. Všechny. Některé dvakrát, protože jednička vypadá jako sedmička, když jste unavený.",
      "Když jsem dorazil k Vigelu 5, Zdeněk už ležel na zemi a Zlatý šnek vedle něj. Nikdo neměl právo na další kontrolu.",
      "Luboš si poslední týden půjčoval klíč od vitríny. Prý potřeboval vyměnit žárovku. Ve vitríně žádná žárovka není."
    ],
    clueName: "Ondřejův kontrolní list",
    clue: "Ondřejův kontrolní list potvrzuje, že si půjčil klíč od vitríny v 18:17 a vrátil ho až po nehodě. U důvodu stojí: „Vyměnit žárovku.“ Vitrína žádnou nemá."
  },
  {
    name: "Roman Beran",
    short: "RB",
    role: "Zaměstnanec ZF Rychnov",
    lines: [
      "Já Zlatého šneka neukradl. Jen jsem si ho na chvíli půjčil, abych zjistil, jestli je z pravého zlata. Není. Je z mosazi. A je těžký.",
      "Ve 18:18 jsem šel kolem Vigelu 5. Zdeněk tam ještě žil. Tedy… mluvil. O trofeji.",
      "Luboš tvrdí, že jsem mu trofej prodal. Já tvrdím, že jsem mu ji jen ukázal. Rozdíl je účetní."
    ],
    clueName: "Romanův vážicí lístek",
    clue: "Lístek potvrzuje, že Roman zvážil Zlatého šneka. Na lístku ulpěl jemný mosazný prášek, stejný jako na poškozeném podstavci trofeje."
  },
  {
    name: "Josef Svozil",
    short: "JS",
    role: "Zaměstnanec ZF Rychnov",
    lines: [
      "Zdeněk mě požádal, abych zazvonil na začátek vyhlášení. Zvonil jsem. Pak mi řekli, že to byl zvonek na svačiny.",
      "Ve 18:23 jsem měl špunty v uších. Ne kvůli práci. Zkoušel jsem, jestli opravdu tlumí zvonky.",
      "Roman si odnesl trofej zvážit. Tvrdil, že ji vrátí. Lidé často říkají, že věci vrátí."
    ],
    clueName: "Josefovy špunty",
    clue: "Špunty tlumí zvuk až překvapivě dobře. Jeden z nich našli u Vigelu 5; druhý byl v Josefově kapse."
  },
  {
    name: "Luboš Berka",
    short: "LB",
    role: "Zaměstnanec ZF Rychnov",
    lines: [
      "Zdeněk mi řekl, že při vyhlášení odhalí podvodníka. Upozornil jsem ho, že slovo „podvodník“ je v zápisu příliš dlouhé.",
      "Ve 18:23 jsem byl u nástěnky. Kontroloval jsem, jestli vítěz dostane den volna. Nedostane.",
      "Roman mi nabízel trofej za cenu, která se měnila podle toho, kdo se ptal."
    ],
    clueName: "Lubošův zápis",
    clue: "V zápisu je soutěž o Zlatého šneka označená jako „dobrovolná“. Vedle toho je připsáno: „Výherce získá pátek bez porady.“"
  }
];

const sceneClues = [
  { name: "Místo činu", text: "Zdeněk leží u Vigelu 5. Vedle něj je převržená mosazná trofej Zlatý šnek a po podlaze jsou rozsypané konfety. Podstavec je poškozený, nese jemný mosazný prášek a někdo vedle něj nechal vzkaz „v pátek bez porady“. Zatím není jasné, kdo se ho dotkl naposledy." },
  { name: "Záznam VIGEL 1", text: "U Vigelu 1 někdo přepsal pořadník směny. Nový čas 18:23 je napsaný zeleným inkoustem a velmi sebevědomým rukopisem." },
  { name: "Záznam VIGEL 2", text: "U Vigelu 2 leží návrh hlasovacího lístku. Vítěz soutěže měl dostat pátek bez porady. Motiv se právě stal srozumitelnějším." },
  { name: "Záznam VIGEL 3", text: "U Vigelu 3 je náčrtek trofeje, kde má šnek osm nohou. Zdeněk připsal: „To je pavouk. A stejně jsem nehlasoval.“" },
  { name: "Záznam VIGEL 4", text: "U Vigelu 4 je nalezená obálka od mosazného leštidla. Na obálce je seznam sedmi jmen a poznámka „všichni tvrdí, že ne“." },
  { name: "Záznam VIGEL 6", text: "U Vigelu 6 někdo nechal zmuchlanou pozvánku na vyhlášení. Na zadní straně stojí: „Zdeněk dnes řekne, kdo soutěž zmanipuloval.“" },
  { name: "Záznam VIGEL 7", text: "U Vigelu 7 je odložený hrnek s nápisem NEJLEPŠÍ KOLEGA. Uvnitř je čaj. Na dně je lístek: „Hlasování bylo anonymní. Skoro.“" },
  { name: "Záznam VIGEL 8", text: "U Vigelu 8 leží vážicí lístek na trofej. Hmotnost je zapsaná třikrát, protože první dvě čísla se Romanovi nelíbila." },
  { name: "Záznam VIGEL 9", text: "U Vigelu 9 stojí malá krabička se špunty do uší. Jeden špunt chybí a druhý slyší jen velmi málo." },
  { name: "Záznam VIGEL 10", text: "U Vigelu 10 se našel klíč od vitríny. Přiložený štítek říká „na žárovku“, přestože vitrína žádnou nemá." },
  { name: "Záznam VIGEL 11", text: "U Vigelu 11 je diktafon s krátkou nahrávkou: „Jestli to dnes řekne, jsme všichni v…“ Zbytek přehluší zvonek na svačinu." }
];

const locations = [
  ...Array.from({ length: 11 }, (_, i) => ({
    id: `v${i + 1}`,
    name: `VIGEL ${i + 1}`,
    type: "machine",
    person: ({ 1: 0, 2: 1, 3: 2, 4: 3, 6: 4, 7: 5, 8: 6 })[i + 1] ?? null,
    clue: i === 4 ? 0 : i < 4 ? i + 1 : i
  }))
];

const culpritFacts = [
  {
    motive: "zabránit Zdeňkovi odhalit, že přepsal výsledky soutěže, aby získal pátek bez porady",
    method: "připravil trofej tak, aby při slavnostním vyhlášení spadla. Zdeněk přišel o život, když se u Vigelu 5 pokoušel šneka zachránit.",
    evidence: "zelený inkoust na upraveném pořadníku odpovídá Dominikovu peru a jeho podpisu na původním výsledku."
  },
  {
    motive: "utajit, že si Veroslav přivlastnil cizí návrh Zlatého šneka",
    method: "připravil trofej tak, aby při slavnostním vyhlášení spadla. Zdeněk přišel o život, když se u Vigelu 5 pokoušel šneka zachránit.",
    evidence: "náčrtek v notesu má stejnou drobnou chybu jako značka na úchytu trofeje, kterou Veroslav ve svých návrzích opakoval."
  },
  {
    motive: "zabránit Zdeňkovi zveřejnit nahrávku, na které se Michal chlubí sedmi hlasy pro sebe",
    method: "připravil trofej tak, aby při slavnostním vyhlášení spadla. Zdeněk přišel o život, když se u Vigelu 5 pokoušel šneka zachránit.",
    evidence: "Michalův diktafon obsahuje zvuk příprav u trofeje a jeho hlas těsně před tím, než se ozval náraz."
  },
  {
    motive: "utajit, že Ondřej podepisoval denní kontrolu vitríny, která v dílně vůbec neexistovala",
    method: "připravil trofej tak, aby při slavnostním vyhlášení spadla. Zdeněk přišel o život, když se u Vigelu 5 pokoušel šneka zachránit.",
    evidence: "Ondřejův kontrolní list dokládá, že měl jako jediný přístup k vitríně i k její evidenci."
  },
  {
    motive: "zabránit Zdeňkovi prozradit, že Roman trofej zvážil a nabízel ji Lubošovi k prodeji",
    method: "připravil trofej tak, aby při slavnostním vyhlášení spadla. Zdeněk přišel o život, když se u Vigelu 5 pokoušel šneka zachránit.",
    evidence: "Romanův vážicí lístek má otisk mosazného leštidla, které se našlo na místě činu."
  },
  {
    motive: "utajit, že Josef během hlasování rozdával špunty, aby nikdo neslyšel jeho vlastní kampaň",
    method: "připravil trofej tak, aby při slavnostním vyhlášení spadla. Zdeněk přišel o život, když se u Vigelu 5 pokoušel šneka zachránit.",
    evidence: "chybějící špunt z Josefovy krabičky se našel zaklíněný pod podstavcem trofeje."
  },
  {
    motive: "zabránit Zdeňkovi odhalit, že Luboš tajně změnil pravidla, aby vítěz nedostal slíbený den volna",
    method: "připravil trofej tak, aby při slavnostním vyhlášení spadla. Zdeněk přišel o život, když se u Vigelu 5 pokoušel šneka zachránit.",
    evidence: "Lubošův zápis obsahuje stejnou větu jako vzkaz nalezený u poškozeného podstavce trofeje."
  }
];

const app = document.getElementById("app");
const found = new Set();
let currentLocationId = "v5";
let portraitCounter = 0;

// Runtime randomization means neither the player nor the loaded screen knows the culprit.
const randomValues = new Uint32Array(1);
crypto.getRandomValues(randomValues);
const culpritIndex = randomValues[0] % people.length;

function titleScreen() {
  app.innerHTML = `
    <section class="title-screen">
      <div class="title-card">
        <div class="case-label">Sedm podezřelých · jeden šnek</div>
        <h1>Kdo zabil Zdeňka Žížalu</h1>
        <p>ZF Rychnov u Jablonce · místo činu s občerstvením</p>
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
        <button class="clue-count" id="openAccuse">Zápisník · <span id="count">${found.size}</span> stop</button>
      </header>

      <aside class="machine-map">
        <h3>Výrobní linka</h3>
        <p class="map-hint">Vyberte Vigel · zelená tečka = podezřelý</p>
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
        <h2>Vyšetřovací zápisník</h2>
        <div class="notebook-evidence" id="notebookEvidence"></div>
        <p>Prohlédněte stopy, porovnejte výpovědi a pak vyberte, koho obviníte.</p>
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
    const notebook = document.getElementById("notebookEvidence");
    notebook.innerHTML = found.size
      ? [...found].map(name => `<article class="notebook-entry"><strong>${name}</strong><p>${clueText(name)}</p></article>`).join("")
      : '<p class="notebook-empty">Zápisník je zatím prázdný. Prohlédněte Vigel 5 a hledejte podezřelé po hale.</p>';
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
  const clipId = `portrait-clip-${portraitCounter++}`;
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
      <defs><clipPath id="${clipId}"><circle cx="50" cy="50" r="48"/></clipPath></defs>
      <g clip-path="url(#${clipId})">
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
  scene.classList.remove("scene-arrive");
  void scene.offsetWidth;
  scene.classList.add("scene-arrive");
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
      <div class="intro-machine">
        <div class="intro-warning">VIGEL 5 · SLAVNOSTNÍ CHVÍLE</div>
        <div class="intro-trophy"><span class="trophy-snail">🐌</span><span>ZLATÝ ŠNEK</span></div>
      </div>
      <div class="intro-person"><div class="intro-head"></div><div class="intro-body"></div></div>
      <div class="intro-flash"></div>
      <div class="intro-caption intro-caption-one">Zdeněk svolal všechny: „Vím, kdo podváděl o Zlatého šneka!“</div>
      <div class="intro-caption intro-caption-two">Trofej se převrhla. Směna ztichla.</div>
      <div class="intro-caption intro-caption-three">O pár minut později ležel Zdeněk u Vigelu 5.</div>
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
  const person = people[index];

  document.getElementById("dialogue").classList.remove("hidden");
  const portraitHolder = document.createElement("span");
  portraitHolder.innerHTML = portrait(person, index);
  const nameHolder = document.getElementById("dialogueName");
  nameHolder.replaceChildren(portraitHolder.firstElementChild, document.createTextNode(`${person.name} · ${person.role}`));
  document.getElementById("dialogueText").textContent = person.lines[0];

  const options = document.getElementById("dialogueOptions");
  options.innerHTML = `
    <button class="primary-btn" data-line="1">Kde jste byl v 18:23?</button>
    <button class="primary-btn" data-line="2">Co víte o Zlatém šnekovi?</button>
    <button class="primary-btn" id="clueBtn">Prověřit jeho věci</button>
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

function clueText(name) {
  const sceneClue = sceneClues.find(clue => clue.name === name);
  if (sceneClue) return sceneClue.text;
  const person = people.find(suspect => suspect.clueName === name);
  return person ? person.clue : "Záznam je v zápisníku, ale jeho původ se nepodařilo určit.";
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
          <p><strong>${culprit.name}</strong> zavraždil Zdeňka kvůli soutěži o Zlatého šneka. Motivem bylo ${culpritFacts[culpritIndex].motive}.</p>
          <p><strong>${culprit.name}</strong> ${culpritFacts[culpritIndex].method}</p>
          <p>Rozhodující důkaz: ${culpritFacts[culpritIndex].evidence} Všichni ostatní také něco tajili — všechno od upraveného hlasování až po žárovku, která ve vitríně nikdy nebyla.</p>
        ` : `
          <p><strong>${person.name}</strong> měl motiv, ale jeho stopa sama o sobě nestačí. Na rozdíl od porady, kde většinou nestačí ani tři prezentace.</p>
          <p>Vrah je <strong>${culprit.name}</strong>. Motivem bylo ${culpritFacts[culpritIndex].motive}.</p>
          <p><strong>${culprit.name}</strong> ${culpritFacts[culpritIndex].method}</p>
          <p>Klíčový důkaz: ${culpritFacts[culpritIndex].evidence} Ostatní podezřelí také něco tajili — třeba upravené hlasování nebo žárovku, která nikdy neexistovala.</p>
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
