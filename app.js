// The Great Oblivion - GDD & Pitch Deck Application Logic

// Elementos del DOM
const backgroundParticles = document.getElementById("backgroundParticles");
const gddDashboard = document.getElementById("gddDashboard");
const searchInput = document.getElementById("searchInput");
const btnAddNew = document.getElementById("btnAddNew");
const btnReset = document.getElementById("btnReset");

// Visor del GDD (Modal de Lectura)
const viewerOverlay = document.getElementById("viewerOverlay");
const btnCloseViewer = document.getElementById("btnCloseViewer");
const viewerCategoryTag = document.getElementById("viewerCategoryTag");
const btnEditChapter = document.getElementById("btnEditChapter");
const viewerContent = document.getElementById("viewerContent");

// Mazo de Tropas Interactivo (Homepage)
const deckGrid = document.getElementById("deckGrid");
const deckFilterBtns = document.querySelectorAll(".deck-filter-btn");

// Drawer de Edición/Creación
const drawerOverlay = document.getElementById("drawerOverlay");
const drawerTitle = document.getElementById("drawerTitle");
const btnCloseDrawer = document.getElementById("btnCloseDrawer");
const btnCancelDrawer = document.getElementById("btnCancelDrawer");
const chapterForm = document.getElementById("chapterForm");
const chapterIdInput = document.getElementById("chapterId");
const chapterTitleInput = document.getElementById("chapterTitle");
const chapterCategorySelect = document.getElementById("chapterCategory");
const chapterSummaryInput = document.getElementById("chapterSummary");
const chapterContentInput = document.getElementById("chapterContent");

// Modal de Exportación JSON
const jsonModalOverlay = document.getElementById("jsonModalOverlay");
const btnCloseJsonModal = document.getElementById("btnCloseJsonModal");
const btnCopyJson = document.getElementById("btnCopyJson");
const jsonCodePreview = document.getElementById("jsonCodePreview");

// Toast Notification
const toast = document.getElementById("toast");
const toastText = document.getElementById("toastText");

// Estado de la Aplicación
let gddChapters = [];
let activeChapterId = "";
let searchQuery = "";
let activeDeckFilter = "all";

const SVG_NAMESPACE = "http://www.w3.org/2000/svg";
const ALLOWED_HTML_CONTENT_TAGS = new Set(["p", "h1", "h2", "h3", "h4", "ul", "ol", "li", "strong", "em", "br", "a", "div", "span", "table", "tr", "td"]);
const ALLOWED_SVG_CONTENT_TAGS = new Set(["svg", "defs", "lineargradient", "stop", "rect", "text", "path", "line", "polyline", "polygon", "circle"]);
const REMOVED_CONTENT_TAGS = new Set(["script", "iframe", "object", "foreignobject", "use"]);
const ALLOWED_HREF_PROTOCOLS = new Set(["http:", "https:", "mailto:", "tel:"]);
const ALLOWED_GLOBAL_CONTENT_ATTRS = new Set([
  "class",
  "id",
  "viewbox",
  "width",
  "height",
  "x",
  "y",
  "x1",
  "y1",
  "x2",
  "y2",
  "cx",
  "cy",
  "r",
  "rx",
  "d",
  "points",
  "fill",
  "stroke",
  "stroke-width",
  "stroke-dasharray",
  "stroke-linecap",
  "opacity",
  "filter",
  "font-family",
  "font-size",
  "font-weight",
  "text-anchor",
  "offset",
  "stop-color"
]);
const UNSAFE_STYLE_PATTERN = /url\s*\(|expression|@import|javascript/i;

function isSafeHref(href) {
  if (!href) return false;

  const trimmedHref = href.trim();
  if (trimmedHref.startsWith("#") || trimmedHref.startsWith("/") || trimmedHref.startsWith("./") || trimmedHref.startsWith("../")) {
    return true;
  }

  try {
    return ALLOWED_HREF_PROTOCOLS.has(new URL(trimmedHref, window.location.href).protocol);
  } catch (err) {
    return false;
  }
}

function isSafeStyle(style) {
  return style && !UNSAFE_STYLE_PATTERN.test(style);
}

function sanitizeChapterContent(html) {
  const template = document.createElement("template");
  template.innerHTML = html || "";

  const sanitizeNode = (node) => {
    Array.from(node.childNodes).forEach(child => {
      if (child.nodeType !== Node.ELEMENT_NODE) return;

      const tagName = child.tagName.toLowerCase();
      const isAllowedSvg = ALLOWED_SVG_CONTENT_TAGS.has(tagName) && child.namespaceURI === SVG_NAMESPACE;
      const isAllowedHtml = ALLOWED_HTML_CONTENT_TAGS.has(tagName) && child.namespaceURI !== SVG_NAMESPACE;

      if (REMOVED_CONTENT_TAGS.has(tagName)) {
        child.remove();
        return;
      }

      if (!isAllowedHtml && !isAllowedSvg) {
        sanitizeNode(child);
        child.replaceWith(...Array.from(child.childNodes));
        return;
      }

      Array.from(child.attributes).forEach(attr => {
        const attrName = attr.name.toLowerCase();
        const isSafeAnchorHref = tagName === "a" && attrName === "href" && isSafeHref(attr.value);
        const isSafeGlobalAttr = ALLOWED_GLOBAL_CONTENT_ATTRS.has(attrName);
        const isSafeStyleAttr = attrName === "style" && isSafeStyle(attr.value);

        if (attrName.startsWith("on") || (!isSafeAnchorHref && !isSafeGlobalAttr && !isSafeStyleAttr)) {
          child.removeAttribute(attr.name);
        }
      });

      sanitizeNode(child);
    });
  };

  sanitizeNode(template.content);
  return template.innerHTML;
}

// Lista de Tropas y Enemigos Estructurada (Para renderizado interactivo en el Mazo)
const ENTITY_DECK = [
  {
    id: "card_death_knight",
    name: "Caballero de la Muerte",
    type: "troop",
    role: "Cuerpo a Cuerpo • Tanque",
    description: "Clad en armadura rúnica pesada. Ataca lentamente con un mandoble impregnado de fuego azul y bloquea proyectiles.",
    stats: { "Costo": "4 Cenizas", "HP": "1,100", "Daño": "75/s" },
    icon: `<svg viewBox="0 0 100 100" width="80" height="80">
      <defs>
        <linearGradient id="grad-dk-shield" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1e293b" />
          <stop offset="100%" stop-color="#0b1329" />
        </linearGradient>
        <linearGradient id="grad-cyan-glow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#22d3ee" />
          <stop offset="100%" stop-color="#06b6d4" />
        </linearGradient>
      </defs>
      <path d="M15 85 L85 15 M20 15 L80 85" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
      <path d="M15 85 L22 78 M85 15 L78 22 M20 15 L27 22 M80 85 L73 78" stroke="#06b6d4" stroke-width="4" stroke-linecap="round"/>
      <path d="M25 20 Q50 15 75 20 Q75 60 50 85 Q25 60 25 20 Z" fill="url(#grad-dk-shield)" stroke="#06b6d4" stroke-width="2"/>
      <path d="M50 30 L50 65 M40 40 L60 40 M42 55 L58 55" fill="none" stroke="url(#grad-cyan-glow)" stroke-width="3" stroke-linecap="round"/>
      <circle cx="43" cy="35" r="2.5" fill="#fff" filter="drop-shadow(0 0 3px #00ffff)"/>
      <circle cx="57" cy="35" r="2.5" fill="#fff" filter="drop-shadow(0 0 3px #00ffff)"/>
    </svg>`
  },
  {
    id: "card_spectral_crossbow",
    name: "Ballestera Espectral",
    type: "troop",
    role: "A Distancia • DPS",
    description: "Una arquera incorpórea que dispara saetas cargadas de energía helada. Puede atacar a unidades aéreas.",
    stats: { "Costo": "3 Cenizas", "HP": "310", "Daño": "42/s" },
    icon: `<svg viewBox="0 0 100 100" width="80" height="80">
      <defs>
        <linearGradient id="grad-bow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fbbf24" />
          <stop offset="100%" stop-color="#d97706" />
        </linearGradient>
      </defs>
      <line x1="25" y1="25" x2="25" y2="75" stroke="#fef08a" stroke-width="1.5" opacity="0.6"/>
      <path d="M 25 25 Q 75 50 25 75" fill="none" stroke="url(#grad-bow)" stroke-width="4.5" stroke-linecap="round" filter="drop-shadow(0 0 5px rgba(245,158,11,0.4))"/>
      <line x1="15" y1="50" x2="65" y2="50" stroke="#22d3ee" stroke-width="3" stroke-linecap="round" filter="drop-shadow(0 0 4px #00ffff)"/>
      <polygon points="65,46 75,50 65,54" fill="#22d3ee"/>
      <path d="M12 43 L20 50 L12 57" fill="none" stroke="#fbbf24" stroke-width="2"/>
    </svg>`
  },
  {
    id: "card_plague_necromancer",
    name: "Nigromante de la Plaga",
    type: "troop",
    role: "Distancia • Invocador",
    description: "Lanza proyectiles necróticos de salpicadura y resucita a dos pequeños esqueletos de combate cada 8 segundos.",
    stats: { "Costo": "5 Cenizas", "HP": "480", "Daño": "55/s" },
    icon: `<svg viewBox="0 0 100 100" width="80" height="80">
      <defs>
        <linearGradient id="grad-hood" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#4c1d95" />
          <stop offset="100%" stop-color="#1e1b4b" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="35" fill="none" stroke="#4ade80" stroke-width="2" stroke-dasharray="8 4" opacity="0.5"/>
      <path d="M 25 75 Q 50 15 75 75 Q 50 85 25 75 Z" fill="url(#grad-hood)" stroke="#8b5cf6" stroke-width="2"/>
      <path d="M 38 68 Q 50 48 62 68 Q 50 78 38 68 Z" fill="#f8fafc" stroke="#475569" stroke-width="1"/>
      <circle cx="44" cy="62" r="4" fill="#0f172a"/>
      <circle cx="56" cy="62" r="4" fill="#0f172a"/>
      <circle cx="44" cy="62" r="1.5" fill="#4ade80" filter="drop-shadow(0 0 2px #22c55e)"/>
      <circle cx="56" cy="62" r="1.5" fill="#4ade80" filter="drop-shadow(0 0 2px #22c55e)"/>
      <polygon points="50,66 48,70 52,70" fill="#0f172a"/>
      <path d="M 45 72 L 55 72" stroke="#475569" stroke-width="1.5"/>
    </svg>`
  },
  {
    id: "card_grave_robber",
    name: "Duende Saqueador de Tumbas",
    type: "enemy",
    role: "Veloz • Ladrón de Éter",
    description: "Se escabulle en las sombras. Ignora a tus guerreros y corre directamente a robar el éter de tus Extractores.",
    stats: { "Dificultad": "Baja", "Velocidad": "Muy Rápida", "Objetivo": "Almacenes" },
    icon: `<svg viewBox="0 0 100 100" width="80" height="80">
      <defs>
        <linearGradient id="grad-goblin" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ec4899" />
          <stop offset="100%" stop-color="#9d174d" />
        </linearGradient>
      </defs>
      <path d="M 10 38 Q 30 40 40 46 L 30 60 Z" fill="url(#grad-goblin)" stroke="#f472b6" stroke-width="1"/>
      <path d="M 90 38 Q 70 40 60 46 L 70 60 Z" fill="url(#grad-goblin)" stroke="#f472b6" stroke-width="1"/>
      <path d="M30 46 Q50 35 70 46 Q72 65 50 78 Q28 65 30 46 Z" fill="url(#grad-goblin)" stroke="#9d174d" stroke-width="2"/>
      <path d="M 36 50 Q 42 45 46 52" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
      <path d="M 64 50 Q 58 45 54 52" fill="none" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
      <circle cx="42" cy="51" r="1.5" fill="#fff"/>
      <circle cx="58" cy="51" r="1.5" fill="#fff"/>
      <path d="M 40 74 Q 50 68 60 74 Q 70 90 50 92 Q 30 90 40 74 Z" fill="#78350f" stroke="#451a03" stroke-width="1.5"/>
      <circle cx="50" cy="83" r="3" fill="#22d3ee" filter="drop-shadow(0 0 3px #00ffff)"/>
    </svg>`
  },
  {
    id: "card_stone_gargoyle",
    name: "Gárgola de Piedra",
    type: "enemy",
    role: "Aéreo • Hostigador",
    description: "Una bestia voladora tallada en granito. Escupe fuego fatuo azul y es inmune a las trampas terrestres.",
    stats: { "Dificultad": "Media", "HP": "550", "Daño": "50/s" },
    icon: `<svg viewBox="0 0 100 100" width="80" height="80">
      <defs>
        <linearGradient id="grad-wing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#475569" />
          <stop offset="100%" stop-color="#1e293b" />
        </linearGradient>
      </defs>
      <path d="M 50 45 Q 25 15 10 40 Q 30 45 50 50 Z" fill="url(#grad-wing)" stroke="#64748b" stroke-width="1.5"/>
      <path d="M 50 45 Q 75 15 90 40 Q 70 45 50 50 Z" fill="url(#grad-wing)" stroke="#64748b" stroke-width="1.5"/>
      <path d="M 50 50 L 50 82 L 45 78 L 50 82 L 55 78" stroke="#334155" stroke-width="2" stroke-linecap="round"/>
      <circle cx="50" cy="45" r="14" fill="#334155" stroke="#475569" stroke-width="2"/>
      <polygon points="44,43 48,41 46,45" fill="#f97316" filter="drop-shadow(0 0 2px #f97316)"/>
      <polygon points="56,43 52,41 54,45" fill="#f97316" filter="drop-shadow(0 0 2px #f97316)"/>
      <path d="M 44 35 L 40 22 L 48 32" fill="#334155" stroke="#475569" stroke-width="1.5"/>
      <path d="M 56 35 L 60 22 L 52 32" fill="#334155" stroke="#475569" stroke-width="1.5"/>
    </svg>`
  },
  {
    id: "card_ash_lord",
    name: "Señor de la Ceniza",
    type: "enemy",
    role: "Jefe de Área • Nigromante",
    description: "El guardián supremo de las catacumbas. Invoca lluvias de ceniza que dañan a tus tropas en toda la arena.",
    stats: { "Dificultad": "Extrema", "HP": "8,500", "Daño": "160/s" },
    icon: `<svg viewBox="0 0 100 100" width="80" height="80">
      <defs>
        <linearGradient id="grad-fire" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stop-color="#b91c1c" />
          <stop offset="60%" stop-color="#ef4444" />
          <stop offset="100%" stop-color="#f43f5e" />
        </linearGradient>
      </defs>
      <path d="M 20 65 C 20 20, 80 20, 80 65 C 80 85, 20 85, 20 65 Z" fill="none" stroke="url(#grad-fire)" stroke-width="2" opacity="0.3" filter="blur(2px)"/>
      <polygon points="25,35 32,8 43,24 50,4 57,24 68,8 75,35 50,45" fill="#111827" stroke="#ef4444" stroke-width="1.5"/>
      <circle cx="50" cy="18" r="2" fill="#ef4444" filter="drop-shadow(0 0 3px #ef4444)"/>
      <path d="M34 50 Q50 36 66 50 Q66 70 50 82 Q34 70 34 50 Z" fill="url(#grad-fire)" stroke="#4c0519" stroke-width="2"/>
      <circle cx="44" cy="54" r="5" fill="#000"/>
      <circle cx="56" cy="54" r="5" fill="#000"/>
      <polygon points="44,52 46,56 42,56" fill="#fff" filter="drop-shadow(0 0 3px #f43f5e)"/>
      <polygon points="56,52 54,56 58,56" fill="#fff" filter="drop-shadow(0 0 3px #f43f5e)"/>
    </svg>`
  }
];

// Inicialización de la Web App
function init() {
  gddChapters = getGddDatabase();
  generateParticles(20);
  renderDashboard();
  renderDeck();
  setupEventListeners();
}

// Generar partículas CSS flotantes de fondo
function generateParticles(num) {
  for (let i = 0; i < num; i++) {
    const p = document.createElement("div");
    p.className = "particle";
    
    // Posición y escala aleatorias
    p.style.left = `${Math.random() * 100}vw`;
    const size = Math.random() * 8 + 3;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    
    // Retraso de animación aleatorio
    p.style.animationDelay = `${Math.random() * 20}s`;
    
    backgroundParticles.appendChild(p);
  }
}

// Renderizar el Dashboard de Capítulos del GDD
function renderDashboard() {
  gddDashboard.innerHTML = "";
  
  const filtered = gddChapters.filter(ch => {
    const q = searchQuery.toLowerCase().trim();
    return ch.title.toLowerCase().includes(q) ||
           ch.summary.toLowerCase().includes(q) ||
           ch.content.toLowerCase().includes(q);
  });

  if (filtered.length === 0) {
    gddDashboard.innerHTML = `
      <div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 4rem 2rem;">
        <p>No se encontraron capítulos con esos criterios.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(chapter => {
    const card = document.createElement("div");
    card.className = `dashboard-card cat-${chapter.category}`;
    card.dataset.id = chapter.id;

    const chapterNumberStr = chapter.title.split('.')[0] || "0";
    const cleanTitle = chapter.title.substring(chapter.title.indexOf('.') + 1).trim();

    const cardNumber = document.createElement("div");
    cardNumber.className = "card-number";
    cardNumber.textContent = `Capítulo ${chapterNumberStr}`;

    const cardTitle = document.createElement("h3");
    cardTitle.className = "dashboard-card-title";
    cardTitle.textContent = cleanTitle;

    const cardSummary = document.createElement("p");
    cardSummary.className = "dashboard-card-summary";
    cardSummary.textContent = chapter.summary;

    const cardAction = document.createElement("span");
    cardAction.className = "card-action-link";
    cardAction.append(document.createTextNode("Examinar"));

    const arrowIcon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    arrowIcon.setAttribute("viewBox", "0 0 24 24");
    arrowIcon.setAttribute("width", "16");
    arrowIcon.setAttribute("height", "16");
    arrowIcon.setAttribute("fill", "none");
    arrowIcon.setAttribute("stroke", "currentColor");
    arrowIcon.setAttribute("stroke-width", "2.5");

    const arrowLine = document.createElementNS("http://www.w3.org/2000/svg", "line");
    arrowLine.setAttribute("x1", "5");
    arrowLine.setAttribute("y1", "12");
    arrowLine.setAttribute("x2", "19");
    arrowLine.setAttribute("y2", "12");

    const arrowHead = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    arrowHead.setAttribute("points", "12 5 19 12 12 19");

    arrowIcon.append(arrowLine, arrowHead);
    cardAction.append(arrowIcon);
    card.append(cardNumber, cardTitle, cardSummary, cardAction);

    card.addEventListener("click", () => openViewer(chapter.id));

    gddDashboard.appendChild(card);
  });
}

// Renderizar el Mazo de Tropas Interactivo
function renderDeck() {
  deckGrid.innerHTML = "";
  
  const filtered = ENTITY_DECK.filter(entity => {
    if (activeDeckFilter === "all") return true;
    return entity.type === activeDeckFilter;
  });

  filtered.forEach(entity => {
    const card = document.createElement("div");
    card.className = `gdd-entity-card ${entity.type}`;
    
    // Crear bloque de estadísticas
    let statsHtml = "";
    Object.entries(entity.stats).forEach(([key, val]) => {
      statsHtml += `<span><strong>${key}:</strong> ${val}</span>`;
    });

    card.innerHTML = `
      <div class="gdd-entity-visual">
        ${entity.icon}
      </div>
      <div class="gdd-entity-info">
        <span class="gdd-entity-role">${entity.type === 'troop' ? 'Aliado' : 'Campaña PvE'} • ${entity.role}</span>
        <h4>${entity.name}</h4>
        <p class="gdd-entity-desc">${entity.description}</p>
        <div class="gdd-entity-stats">
          ${statsHtml}
        </div>
      </div>
    `;

    deckGrid.appendChild(card);
  });
}

// Abrir el Visor de Capítulos
function openViewer(id) {
  const chapter = gddChapters.find(ch => ch.id === id);
  if (!chapter) return;

  activeChapterId = id;

  const categories = {
    concept: "Concepto y Visión",
    gameplay: "Mecánicas de Juego",
    pvp_pve: "Sistemas PvP / PvE",
    tech: "Tecnología",
    roadmap: "Roadmap"
  };

  viewerCategoryTag.innerText = categories[chapter.category] || chapter.category;
  viewerCategoryTag.className = `viewer-category-tag tag-${chapter.category}`;
  
  // Renderizar contenido
  viewerContent.innerHTML = "";

  const viewerTitle = document.createElement("h1");
  viewerTitle.textContent = chapter.title;

  const viewerTextBody = document.createElement("div");
  viewerTextBody.className = "viewer-text-body";
  viewerTextBody.innerHTML = sanitizeChapterContent(chapter.content);

  viewerContent.append(viewerTitle, viewerTextBody);

  viewerOverlay.classList.add("open");
}

// Cerrar el Visor de Capítulos
function closeViewer() {
  viewerOverlay.classList.remove("open");
}

// Abrir el Drawer de Edición/Creación
function openDrawer(edit = false) {
  if (edit) {
    const chapter = gddChapters.find(ch => ch.id === activeChapterId);
    if (!chapter) return;

    drawerTitle.innerText = "Editar Grimorio de Diseño";
    chapterIdInput.value = chapter.id;
    chapterTitleInput.value = chapter.title;
    chapterCategorySelect.value = chapter.category;
    chapterSummaryInput.value = chapter.summary;
    chapterContentInput.value = chapter.content.trim();
  } else {
    drawerTitle.innerText = "Revelar Nuevo Capítulo";
    chapterIdInput.value = "";
    chapterTitleInput.value = "";
    chapterCategorySelect.value = "concept";
    chapterSummaryInput.value = "";
    chapterContentInput.value = `<h2>Nueva Sección</h2>
<p>Escribe tu contenido rúnico aquí...</p>

<div class="note-box">
  <strong>Consejo Nigromántico:</strong> Agrega notas o advertencias para el equipo dentro de este contenedor.
</div>`;
  }

  // Cerrar el visor si está abierto
  closeViewer();
  drawerOverlay.classList.add("open");
}

// Cerrar el Drawer
function closeDrawer() {
  drawerOverlay.classList.remove("open");
  chapterForm.reset();
}

// Procesar el formulario de guardado
function handleFormSubmit(e) {
  e.preventDefault();

  const id = chapterIdInput.value;
  const title = chapterTitleInput.value.trim();
  const category = chapterCategorySelect.value;
  const summary = chapterSummaryInput.value.trim();
  const content = chapterContentInput.value.trim();

  const chapterData = {
    id: id || `chapter_${Date.now()}`,
    title,
    category,
    summary,
    content
  };

  if (id) {
    gddChapters = updateChapterInDatabase(chapterData);
    showToast("Capítulo actualizado en el Grimorio local");
  } else {
    gddChapters = addChapterToDatabase(chapterData);
    activeChapterId = chapterData.id;
    showToast("¡Nuevo capítulo escrito en las sombras!");
  }

  renderDashboard();
  closeDrawer();
  
  // Abrir la modal de exportación para guardar en código
  openJsonModal(chapterData);
}

// Mostrar exportador de JSON
function openJsonModal(chapter) {
  const exportable = {
    ...chapter,
    id: chapter.id.replace("chapter_", "")
  };
  jsonCodePreview.innerText = JSON.stringify(exportable, null, 2);
  jsonModalOverlay.classList.add("open");
}

function closeJsonModal() {
  jsonModalOverlay.classList.remove("open");
}

async function copyJsonToClipboard() {
  const code = jsonCodePreview.innerText;

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(code);
      showToast("¡Código copiado al grimorio físico!");
      return;
    }

    let copied = false;
    const textarea = document.createElement("textarea");

    try {
      textarea.value = code;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.top = "-9999px";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      copied = document.execCommand("copy");
    } finally {
      textarea.remove();
    }

    if (copied) {
      showToast("¡Código copiado al grimorio físico!");
      return;
    }

    throw new Error("No clipboard copy method succeeded");
  } catch (err) {
    console.error("Error al copiar", err);
    showToast("No se pudo copiar el código. Selecciónalo manualmente.");
  }
}

// Configurar escuchadores de eventos
function setupEventListeners() {
  // Buscador del Dashboard
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderDashboard();
  });

  // Filtros del Mazo de Tropas
  deckFilterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      deckFilterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeDeckFilter = btn.dataset.filter;
      renderDeck();
    });
  });

  // Acciones principales
  btnAddNew.addEventListener("click", () => openDrawer(false));
  btnEditChapter.addEventListener("click", () => openDrawer(true));
  
  btnReset.addEventListener("click", () => {
    if (confirm("¿Seguro de que deseas restablecer el Grimorio al estado inicial? Tus capítulos locales se perderán.")) {
      gddChapters = resetGddDatabaseToDefault();
      if (gddChapters.length > 0) activeChapterId = gddChapters[0].id;
      renderDashboard();
      showToast("Grimorio restablecido");
    }
  });

  // Cerrar el visor de lectura
  btnCloseViewer.addEventListener("click", closeViewer);
  viewerOverlay.addEventListener("click", (e) => {
    if (e.target === viewerOverlay) closeViewer();
  });

  // Cerrar el drawer de edición
  btnCloseDrawer.addEventListener("click", closeDrawer);
  btnCancelDrawer.addEventListener("click", closeDrawer);
  drawerOverlay.addEventListener("click", (e) => {
    if (e.target === drawerOverlay) closeDrawer();
  });

  // Exportar JSON Cerrar & Copiar
  btnCloseJsonModal.addEventListener("click", closeJsonModal);
  btnCopyJson.addEventListener("click", copyJsonToClipboard);
  jsonModalOverlay.addEventListener("click", (e) => {
    if (e.target === jsonModalOverlay) closeJsonModal();
  });

  // Envío del formulario
  chapterForm.addEventListener("submit", handleFormSubmit);

  // Cerrar todo con Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeViewer();
      closeDrawer();
      closeJsonModal();
    }
  });
}

// Mostrar Toast
function showToast(message) {
  toastText.innerText = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// Inicializar al cargar
document.addEventListener("DOMContentLoaded", init);
