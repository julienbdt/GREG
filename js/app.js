/* ==========================================================================
   Agrég' SII-IC Trainer — Moteur applicatif v1.1 (SPA locale sans serveur)
   ========================================================================== */
(function () {
  const STORAGE_KEY = "agreg_sii_ic_state_v1";
  const SYNC_URL_KEY = "agreg_sii_ic_firebase_url_v2";
  // 👇 COLLE L'URL DE TA BASE FIREBASE REALTIME DATABASE ICI ENTRE LES GUILLEMETS 👇
  // Exemple : "https://greg-agreg-default-rtdb.europe-west1.firebasedatabase.app"
  const FIREBASE_DB_URL = "https://console.firebase.google.com/project/greg-agreg/database/greg-agreg-default-rtdb/data/~2F";
  const MODULE_ORDER = [
    "maths",
    "meca",
    "elec",
    "asserv",
    "info",
    "construction",
    "energetique",
    "pedago"
  ];

  const defaultState = {
    theme: "light",
    examDate: "2027-01-27",
    lessonStatus: {},      // { "maths_f1": "todo" | "review" | "done" }
    flashcardLevel: {},    // { "maths_fc1": 0 (revoir) | 1 (moyen) | 2 (acquis) }
    drillStats: { attempted: 0, correct: 0 },
    sprintCount: 0,
    sprintSelectedMods: ["maths"],
    sprintLength: 8,
        sprintMode: "qcm",
    lastView: "dashboard",
    lastModule: "maths",
    lastSubtab: "lessons",
    lastLessonIndex: 0,
    updatedAt: 0
  };

  let state = loadState();
  let currentView = "dashboard";
  let currentSubtab = "lessons";
  let currentLessonIdx = 0;
  let currentDrillIdx = 0;
  let currentDrillObj = null;
  let fcState = { mode: "flashcards", idx: 0, flipped: false, qcmIdx: 0, qcmAnswered: false, qcmScore: 0 };
  let sprintState = null;

  // ------------------------------------------------------------------------
  // Persistence & KaTeX helper
  // ------------------------------------------------------------------------
  let syncTimer = null;
  let syncStatusText = "";

  function getSyncUrl() {
    const localUrl = (localStorage.getItem(SYNC_URL_KEY) || "").trim();
    const raw = localUrl || (FIREBASE_DB_URL || "").trim();
    if (!raw || !raw.startsWith("http")) return "";
    return raw.replace(/\/+$/, "");
  }

  function getFirebaseEndpoint() {
    const base = getSyncUrl();
    if (!base) return "";
    return base.endsWith(".json") ? base : `${base}/greg_progress.json`;
  }

  function setSyncIndicator(text, tone = "muted") {
    syncStatusText = text;
    const chip = document.getElementById("syncStatusChip");
    if (!chip) return;
    if (!text) {
      chip.style.display = "none";
      return;
    }
    chip.style.display = "inline-flex";
    chip.textContent = text;
    chip.style.color = tone === "ok" ? "var(--success)" : (tone === "err" ? "var(--danger)" : "var(--text-muted)");
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      const hasProgress =
        Object.keys(parsed.lessonStatus || {}).length > 0 ||
        Object.keys(parsed.flashcardLevel || {}).length > 0 ||
        ((parsed.drillStats && parsed.drillStats.attempted) || 0) > 0 ||
        (parsed.sprintCount || 0) > 0;
      return {
        ...structuredClone(defaultState),
        ...parsed,
        updatedAt: parsed.updatedAt || (hasProgress ? 1 : 0),
        lessonStatus: { ...(parsed.lessonStatus || {}) },
        flashcardLevel: { ...(parsed.flashcardLevel || {}) },
        drillStats: { attempted: 0, correct: 0, ...(parsed.drillStats || {}) },
        sprintSelectedMods: Array.isArray(parsed.sprintSelectedMods) && parsed.sprintSelectedMods.length
          ? parsed.sprintSelectedMods
          : ["maths"]
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState(syncToCloud = true) {
    if (syncToCloud) {
      state.updatedAt = Date.now();
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Impossible de sauvegarder dans localStorage :", e);
    }
    if (syncToCloud && getSyncUrl()) {
      scheduleCloudPush();
    }
  }

  function scheduleCloudPush() {
    if (syncTimer) clearTimeout(syncTimer);
    setSyncIndicator("☁️ Envoi...", "muted");
    syncTimer = setTimeout(() => {
      pushCloudState();
    }, 900);
  }

  async function pushCloudState() {
    const endpoint = getFirebaseEndpoint();
    if (!endpoint) return;
    try {
      setSyncIndicator("☁️ Envoi...", "muted");
      const res = await fetch(endpoint, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state)
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      setSyncIndicator("☁️ Synchro OK", "ok");
    } catch (e) {
      console.warn("Erreur envoi Firebase :", e);
      setSyncIndicator("☁️ Hors ligne", "err");
    }
  }

  async function pullCloudState(forceNotify = false) {
    const endpoint = getFirebaseEndpoint();
    if (!endpoint) return;
    try {
      setSyncIndicator("☁️ Synchro...", "muted");
      const res = await fetch(endpoint + "?t=" + Date.now(), { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const cloud = await res.json();
      const cloudTs = (cloud && typeof cloud.updatedAt === "number") ? cloud.updatedAt : 0;
      const localTs = state.updatedAt || 0;

      if (cloud && cloudTs > localTs) {
        state = {
          ...structuredClone(defaultState),
          ...cloud,
          lessonStatus: { ...(cloud.lessonStatus || {}) },
          flashcardLevel: { ...(cloud.flashcardLevel || {}) },
          drillStats: { attempted: 0, correct: 0, ...(cloud.drillStats || {}) },
          sprintSelectedMods: Array.isArray(cloud.sprintSelectedMods) && cloud.sprintSelectedMods.length
            ? cloud.sprintSelectedMods
            : ["maths"]
        };
        saveState(false);
        applyTheme();
        updateCountdown();
        renderSidebar();
        if (currentView === "dashboard") renderDashboard();
        else if (window.AGREG_DATA[currentView]) renderModuleView(window.AGREG_DATA[currentView]);
        setSyncIndicator("☁️ Synchro OK", "ok");
        if (forceNotify) alert("Progression récupérée depuis Firebase !");
      } else if (localTs > cloudTs) {
        await pushCloudState();
        if (forceNotify) alert("Progression locale envoyée vers Firebase !");
      } else {
        setSyncIndicator("☁️ Synchro OK", "ok");
        if (forceNotify) alert("Ta progression est déjà à jour !");
      }
    } catch (e) {
      console.warn("Erreur lecture Firebase :", e);
      setSyncIndicator("☁️ Hors ligne", "err");
      if (forceNotify) alert("Impossible de joindre Firebase. Vérifie l'URL de ta base et les règles de lecture/écriture.");
    }
  }

  window.renderMathSafe = function (el) {
    if (!el) return;
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false
        });
      } catch (e) {
        console.warn("KaTeX error:", e);
      }
    }
  };

  function getModules() {
    return MODULE_ORDER.map((id) => window.AGREG_DATA[id]).filter(Boolean);
  }

  function getModuleProgress(mod) {
    if (!mod || !mod.ready || !mod.lessons || !mod.lessons.length) return { pct: 0, done: 0, review: 0, total: 0 };
    const total = mod.lessons.length;
    const done = mod.lessons.filter((l) => state.lessonStatus[l.id] === "done").length;
    const review = mod.lessons.filter((l) => state.lessonStatus[l.id] === "review").length;
    return { pct: Math.round((done / total) * 100), done, review, total };
  }

  function getGlobalProgress() {
    const mods = getModules().filter((m) => m.ready);
    let totalL = 0, doneL = 0, totalFC = 0, doneFC = 0;
    mods.forEach((m) => {
      totalL += (m.lessons || []).length;
      doneL += (m.lessons || []).filter((l) => state.lessonStatus[l.id] === "done").length;
      totalFC += (m.flashcards || []).length;
      doneFC += (m.flashcards || []).filter((c) => state.flashcardLevel[c.id] === 2).length;
    });
    return { totalL, doneL, totalFC, doneFC };
  }

  // ------------------------------------------------------------------------
  // Theme & Countdown
  // ------------------------------------------------------------------------
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeToggleBtn");
    if (btn) btn.textContent = state.theme === "dark" ? "☀️ Mode clair" : "🌙 Mode sombre";
  }

  function updateCountdown() {
    const chip = document.getElementById("countdownChip");
    if (!chip) return;
    const target = new Date(state.examDate + "T08:00:00");
    const now = new Date();
    const diffDays = Math.ceil((target - now) / (1000 * 60 * 60 * 24));
    chip.textContent = diffDays >= 0 ? `Écrits : J-${diffDays}` : `Écrits : J+${Math.abs(diffDays)}`;
  }

  // ------------------------------------------------------------------------
  // Sidebar Navigation
  // ------------------------------------------------------------------------
  function renderSidebar() {
    const container = document.getElementById("moduleNavItems");
    if (!container) return;
    const mods = getModules();
    container.innerHTML = mods.map((m) => {
      const active = currentView === m.id ? "active" : "";
      const prog = getModuleProgress(m);
      const badgeHtml = m.ready
        ? `<span class="nav-badge ready">${prog.pct}%</span>`
        : `<span class="nav-badge soon">Bientôt</span>`;
      return `
        <button class="nav-item ${active}" data-view="${m.id}">
          <span class="nav-icon">${m.icon}</span>
          <span class="nav-label">${m.shortTitle}</span>
          ${badgeHtml}
        </button>
      `;
    }).join("");

    document.querySelectorAll(".nav-item[data-view]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === currentView);
      btn.onclick = () => {
        navigateTo(btn.dataset.view);
        closeSidebar();
      };
    });
  }

  function openSidebar() {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebarBackdrop").classList.add("open");
  }
  function closeSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarBackdrop").classList.remove("open");
  }

  // ------------------------------------------------------------------------
  // Router
  // ------------------------------------------------------------------------
  function navigateTo(view, subtab = "lessons", lessonIdx = 0) {
    currentView = view;
    if (view !== "dashboard") {
      state.lastModule = view;
      currentSubtab = subtab;
      currentLessonIdx = lessonIdx;
    }
    state.lastView = view;
    saveState(false);
    renderSidebar();
    updateBottomNav();
    if (view === "dashboard") {
      document.getElementById("topbarTitle").textContent = "Tableau de bord — Agrég' SII-IC";
      renderDashboard();
    } else {
      const mod = window.AGREG_DATA[view];
      document.getElementById("topbarTitle").textContent = `${mod.icon} ${mod.title}`;
      renderModuleView(mod);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateBottomNav() {
    document.querySelectorAll(".bottom-nav-btn").forEach((b) => {
      const act = b.dataset.action;
      let isActive = false;
      if (act === "dashboard" && currentView === "dashboard") isActive = true;
      if (act === "current-lessons" && currentView !== "dashboard" && currentSubtab === "lessons") isActive = true;
      if (act === "current-drills" && currentView !== "dashboard" && currentSubtab === "drills") isActive = true;
      b.classList.toggle("active", isActive);
    });
  }

  // ------------------------------------------------------------------------
  // Dashboard View
  // ------------------------------------------------------------------------
  function renderDashboard() {
    const main = document.getElementById("mainContent");
    const g = getGlobalProgress();
    const rate = state.drillStats.attempted
      ? Math.round((state.drillStats.correct / state.drillStats.attempted) * 100)
      : 0;
    const mods = getModules();

    main.innerHTML = `
      <section class="hero-banner">
        <div>
          <h1>Préparation Écrits — Agrégation Interne SII (Option IC)</h1>
          <p>
            Stratégie Pareto 80/20 calibrée sur les annales 2022–2026 : verrouille l'Épreuve 1 commune (coeff. 2, 66,7 % de l'admissibilité) et sécurise les deux piliers de l'Épreuve 2 (Structure/RDM & Énergétique).
          </p>
        </div>
        <div class="hero-actions">
          <button class="btn-hero-sprint sprint-mobile-only" id="dashSprintBtn">⚡ Lancer un Sprint 5 min</button>
          <button class="btn-primary" id="dashResumeBtn" style="background:rgba(255,255,255,0.16);border:1px solid rgba(255,255,255,0.35);">
            📘 Reprendre : ${window.AGREG_DATA[state.lastModule]?.shortTitle || "Maths"}
          </button>
        </div>
      </section>

      <section class="grid-4" style="margin-bottom:20px;">
        <div class="stat-tile">
          <div class="stat-label">Fiches maîtrisées</div>
          <div class="stat-value">${g.doneL} / ${g.totalL}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${g.totalL ? Math.round((g.doneL / g.totalL) * 100) : 0}%"></div></div>
        </div>
        <div class="stat-tile">
          <div class="stat-label">Flashcards acquises</div>
          <div class="stat-value">${g.doneFC} / ${g.totalFC}</div>
          <div class="progress-track"><div class="progress-fill" style="width:${g.totalFC ? Math.round((g.doneFC / g.totalFC) * 100) : 0}%"></div></div>
        </div>
        <div class="stat-tile">
          <div class="stat-label">Exercices générés</div>
          <div class="stat-value">${state.drillStats.correct} / ${state.drillStats.attempted}</div>
          <div class="stat-sub">Réussite : ${rate}%</div>
        </div>
        <div class="stat-tile">
          <div class="stat-label">Sprints mobile réalisés</div>
          <div class="stat-value">${state.sprintCount}</div>
          <div class="stat-sub">Disponible sur smartphone</div>
        </div>
      </section>

      <section class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <h2 style="margin:0;font-size:1.1rem;">🎯 Les 4 réflexes exigés par le jury (à appliquer sur CHAQUE calcul)</h2>
          <span class="badge badge-indisp">Audit 2022–2026</span>
        </div>
        <div class="reflexes-grid">
          <div class="reflex-step"><strong>1. Hypothèses</strong>Poser explicitement le modèle (liaisons parfaites, régime permanent, repère galiléen).</div>
          <div class="reflex-step"><strong>2. Expression littérale</strong>Isoler la formule analytique AVANT tout chiffre. Un résultat brut ne rapporte rien.</div>
          <div class="reflex-step"><strong>3. Homogénéité SI</strong>Vérifier les unités ($\\text{rad/s}, \\text{m}^3\\text{/s}, \\text{Pa}, \\text{m}^4$) avant de taper à la calculatrice.</div>
          <div class="reflex-step"><strong>4. AN + Conclusion</strong>Encadrer le résultat avec son unité SI et conclure explicitement face à l'exigence SysML.</div>
        </div>
      </section>

      <h2 style="margin:22px 0 12px;font-size:1.15rem;">📚 Plan directeur des 8 modules</h2>
      <section class="grid-2">
        ${mods.map((m) => {
          const prog = getModuleProgress(m);
          const critClass = m.criticite === "Indispensable" ? "badge-indisp" : (m.criticite === "Fréquent" ? "badge-freq" : "badge-socle");
          return `
            <div class="module-card" data-open-mod="${m.id}">
              <div>
                <div class="module-card-top">
                  <span class="badge ${critClass}">${m.criticite} • ${m.epreuve}</span>
                  <span class="badge ${m.ready ? "badge-ready" : "badge-soon"}">${m.ready ? "Disponible ✓" : "En préparation"}</span>
                </div>
                <h3>${m.icon} ${m.title}</h3>
                <p>${m.description}</p>
              </div>
              <div>
                ${m.ready ? `
                  <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--text-muted);">
                    <span>${prog.done}/${prog.total} fiches maîtrisées${prog.review ? ` • 🟡 ${prog.review} à revoir` : ""}</span>
                    <span>${(m.flashcards || []).length + (m.qcm || []).length} quiz • ${(window.AGREG_DRILLS[m.id] || []).length} générateurs</span>
                  </div>
                  <div class="progress-track"><div class="progress-fill" style="width:${prog.pct}%"></div></div>
                ` : `
                  <div style="font-size:0.78rem;color:var(--text-muted);">
                    Feuille de route prête (${(m.roadmap || []).length} fiches prévues) — cliquez pour voir le programme.
                  </div>
                `}
              </div>
            </div>
          `;
        }).join("")}
      </section>

      <section class="card" style="margin-top:18px;">
        <h3 style="margin-top:0;font-size:1rem;">💾 Sauvegarde & synchronisation PC ↔ Smartphone</h3>
        <p style="font-size:0.86rem;color:var(--text-muted);margin:0 0 12px;">
          Ta progression est enregistrée automatiquement dans ce navigateur (<code>localStorage</code>). Pour transférer tes progrès entre ton PC et ton téléphone, clique sur <strong>Exporter</strong>, envoie le fichier <code>.json</code> sur l'autre appareil, puis clique sur <strong>Importer</strong>.
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;">
          <button class="btn-primary btn-sm" id="dashSyncNowBtn">${getSyncUrl() ? "☁️ Synchroniser maintenant" : "☁️ Configurer Synchro Firebase"}</button>
          ${getSyncUrl() ? `<button class="btn-secondary btn-sm" id="dashEditSyncUrlBtn">⚙️ Modifier URL Synchro</button>` : ""}
          <button class="btn-secondary btn-sm" id="dashExportBtn">⬇ Exporter (.json)</button>
          <label class="btn-secondary btn-sm" for="importInput" style="cursor:pointer;">⬆ Importer (.json)</label>
          <button class="btn-secondary btn-sm" id="dashDateBtn">📅 Date écrits (${state.examDate})</button>
          <button class="btn-secondary btn-sm" id="dashResetBtn" style="color:var(--danger);">🗑 Réinitialiser</button>
        </div>
      </section>
    `;

    const sprintBtn = main.querySelector("#dashSprintBtn");
    if (sprintBtn) sprintBtn.onclick = () => openSprintSetupModal();
    main.querySelector("#dashResumeBtn").onclick = () => navigateTo(state.lastModule || "maths", "lessons", 0);
    main.querySelectorAll("[data-open-mod]").forEach((card) => {
      card.onclick = () => navigateTo(card.dataset.openMod, "lessons", 0);
    });
    main.querySelector("#dashSyncNowBtn").onclick = () => {
      if (!getSyncUrl()) {
        const u = prompt("Colle l'URL de ta base Firebase Realtime Database (ex. https://greg-agreg-default-rtdb.europe-west1.firebasedatabase.app) :");
        if (u && u.trim().startsWith("http")) {
          localStorage.setItem(SYNC_URL_KEY, u.trim());
          pullCloudState(true);
          renderDashboard();
        }
      } else {
        pullCloudState(true);
      }
    };
    const editSyncBtn = main.querySelector("#dashEditSyncUrlBtn");
    if (editSyncBtn) {
      editSyncBtn.onclick = () => {
        const u = prompt("URL Firebase Realtime Database (laisser vide pour utiliser celle du fichier app.js) :", localStorage.getItem(SYNC_URL_KEY) || getSyncUrl());
        if (u !== null) {
          localStorage.setItem(SYNC_URL_KEY, u.trim());
          renderDashboard();
        }
      };
    }
    main.querySelector("#dashExportBtn").onclick = exportProgress;
    main.querySelector("#dashDateBtn").onclick = promptExamDate;
    main.querySelector("#dashResetBtn").onclick = () => {
      if (confirm("Réinitialiser toute ta progression locale ?")) {
        state = structuredClone(defaultState);
        saveState();
        applyTheme();
        updateCountdown();
        navigateTo("dashboard");
      }
    };
    window.renderMathSafe(main);
  }

  // ------------------------------------------------------------------------
  // Module View
  // ------------------------------------------------------------------------
  function renderModuleView(mod) {
    const main = document.getElementById("mainContent");
    if (!mod.ready) {
      main.innerHTML = `
        <div class="card">
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <span class="badge badge-indisp">${mod.criticite} • ${mod.epreuve}</span>
            <span class="badge badge-soon">Module à générer à l'étape suivante</span>
          </div>
          <h2 style="margin:0 0 8px;">${mod.icon} ${mod.title}</h2>
          <p style="color:var(--text-muted);">${mod.description}</p>
          <h3>📋 Programme calibré par l'audit 2022–2026</h3>
          <ul style="padding-left:20px;">
            ${(mod.roadmap || []).map((item) => `<li style="margin-bottom:6px;">${item}</li>`).join("")}
          </ul>
          <div class="box-method">
            <div class="box-title">Comment activer ce module ?</div>
            Demande-moi simplement : <em>« Génère le fichier <code>data/${mod.id}.js</code> »</em>, puis remplace le fichier du même nom dans ton dossier <code>data/</code> et rafraîchis la page (F5).
          </div>
          <button class="btn-primary" id="backDashBtn">← Retour au tableau de bord</button>
        </div>
      `;
      main.querySelector("#backDashBtn").onclick = () => navigateTo("dashboard");
      return;
    }

    const prog = getModuleProgress(mod);
    const hasSim = typeof window.AGREG_SIMS[mod.id] === "function";
    const hasDrills = Array.isArray(window.AGREG_DRILLS[mod.id]) && window.AGREG_DRILLS[mod.id].length > 0;

    main.innerHTML = `
      <div class="card" style="padding:16px 20px;margin-bottom:16px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
          <div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
              <span class="badge badge-indisp">${mod.criticite}</span>
              <span class="badge badge-socle">${mod.epreuve}</span>
            </div>
            <p style="margin:4px 0 0;font-size:0.88rem;color:var(--text-muted);">${mod.description}</p>
          </div>
          <div style="min-width:190px;text-align:right;">
            <div style="font-size:0.82rem;font-weight:700;">Avancement : ${prog.done}/${prog.total} fiches (${prog.pct}%)</div>
            <div class="progress-track"><div class="progress-fill" style="width:${prog.pct}%"></div></div>
          </div>
        </div>
      </div>

      <div class="subtabs" id="moduleSubtabs">
        <button class="subtab-btn ${currentSubtab === "lessons" ? "active" : ""}" data-sub="lessons">📘 Fiches (${mod.lessons.length})</button>
        <button class="subtab-btn ${currentSubtab === "qcm" ? "active" : ""}" data-sub="qcm">✅ QCM mental (${(mod.qcm || []).length})</button>
        <button class="subtab-btn ${currentSubtab === "flashcards" ? "active" : ""}" data-sub="flashcards">🗂 Flashcards (${(mod.flashcards || []).length})</button>
        ${hasDrills ? `<button class="subtab-btn ${currentSubtab === "drills" ? "active" : ""}" data-sub="drills">🎯 Exercices (${window.AGREG_DRILLS[mod.id].length})</button>` : ""}
        ${hasSim ? `<button class="subtab-btn ${currentSubtab === "sim" ? "active" : ""}" data-sub="sim">🧪 Labos</button>` : ""}
      </div>

      <div id="moduleSubcontent"></div>
    `;

    main.querySelectorAll(".subtab-btn").forEach((btn) => {
      btn.onclick = () => {
        currentSubtab = btn.dataset.sub;
        updateBottomNav();
        renderModuleView(mod);
      };
    });

    const subEl = main.querySelector("#moduleSubcontent");
    if (currentSubtab === "lessons") renderLessonsTab(mod, subEl);
    else if (currentSubtab === "qcm") renderQcmTab(mod, subEl);
    else if (currentSubtab === "flashcards") renderFlashcardsTab(mod, subEl);
    else if (currentSubtab === "sim" && hasSim) {
      window.AGREG_SIMS[mod.id](subEl);
      window.renderMathSafe(subEl);
    }
    else if (currentSubtab === "drills" && hasDrills) renderDrillsTab(mod, subEl);
    else renderQcmTab(mod, subEl);
  }

  // ------------------------------------------------------------------------
  // Subtab 1 : Lessons
  // ------------------------------------------------------------------------
  function renderLessonsTab(mod, container) {
    if (currentLessonIdx >= mod.lessons.length) currentLessonIdx = 0;
    const lesson = mod.lessons[currentLessonIdx];
    const status = state.lessonStatus[lesson.id] || "todo";

    const statusIcon = (id) => {
      const s = state.lessonStatus[id] || "todo";
      if (s === "done") return "✅";
      if (s === "review") return "🟡";
      return "⚪";
    };

    const critClass = lesson.criticite === "Indispensable" ? "badge-indisp" : (lesson.criticite === "Fréquent" ? "badge-freq" : "badge-socle");

    container.innerHTML = `
      <div class="lessons-layout">
        <aside class="lesson-toc">
          ${mod.lessons.map((l, i) => `
            <button class="lesson-toc-item ${i === currentLessonIdx ? "active" : ""}" data-lidx="${i}">
              <span class="lesson-toc-title">${statusIcon(l.id)} ${l.shortTitle}</span>
              <span class="lesson-toc-meta"><span>${l.criticite}</span><span>${l.readTime}</span></span>
            </button>
          `).join("")}
        </aside>

        <article class="card lesson-article">
          <h2>${lesson.title}</h2>
          <div class="lesson-meta-row">
            <span class="badge ${critClass}">${lesson.criticite}</span>
            <span class="badge badge-socle">⏱ ${lesson.readTime}</span>
            <span style="font-size:0.8rem;color:var(--text-muted);">📌 ${lesson.annales}</span>
          </div>

          <div class="box-key">
            <div class="box-title">⭐ L'essentiel à retenir (sans formulaire)</div>
            ${lesson.essentials}
          </div>

          ${lesson.sections.map((sec) => `
            <div class="lesson-section">
              <h3>${sec.heading}</h3>
              ${sec.html}
            </div>
          `).join("")}

          <div class="box-trap">
            <div class="box-title">⚠️ Pièges classiques relevés par les jurys</div>
            ${lesson.traps}
          </div>

          <div class="box-example">
            <div class="box-title">✅ Exemple type annales (Rédaction 4 étapes concours)</div>
            ${lesson.workedExample}
          </div>

          <div class="mastery-bar">
            <div class="mastery-btns">
              <button class="mastery-btn ${status === "todo" ? "active-todo" : ""}" data-setstatus="todo">⚪ À découvrir</button>
              <button class="mastery-btn ${status === "review" ? "active-review" : ""}" data-setstatus="review">🟡 À revoir</button>
              <button class="mastery-btn ${status === "done" ? "active-done" : ""}" data-setstatus="done">✅ Maîtrisée</button>
            </div>
            <div style="display:flex;gap:8px;">
              ${currentLessonIdx > 0 ? `<button class="btn-secondary btn-sm" id="prevLessonBtn">← Précédente</button>` : ""}
              ${currentLessonIdx < mod.lessons.length - 1 ? `<button class="btn-primary btn-sm" id="nextLessonBtn">Fiche suivante →</button>` : ""}
            </div>
          </div>
        </article>
      </div>
    `;

    container.querySelectorAll("[data-lidx]").forEach((btn) => {
      btn.onclick = () => {
        currentLessonIdx = Number(btn.dataset.lidx);
        renderLessonsTab(mod, container);
        window.scrollTo({ top: 0, behavior: "smooth" });
      };
    });

    container.querySelectorAll("[data-setstatus]").forEach((btn) => {
      btn.onclick = () => {
        state.lessonStatus[lesson.id] = btn.dataset.setstatus;
        saveState();
        renderSidebar();
        renderModuleView(mod);
      };
    });

    const prev = container.querySelector("#prevLessonBtn");
    if (prev) prev.onclick = () => { currentLessonIdx--; renderLessonsTab(mod, container); window.scrollTo({ top: 0, behavior: "smooth" }); };
    const next = container.querySelector("#nextLessonBtn");
    if (next) next.onclick = () => { currentLessonIdx++; renderLessonsTab(mod, container); window.scrollTo({ top: 0, behavior: "smooth" }); };

    window.renderMathSafe(container);
  }

  // ------------------------------------------------------------------------
  // Subtab 3 : Drills (Infinite Exercise Generators + Bouton Formules)
  // ------------------------------------------------------------------------
  function renderDrillsTab(mod, container) {
    const generators = window.AGREG_DRILLS[mod.id] || [];
    if (currentDrillIdx >= generators.length) currentDrillIdx = 0;
    const gen = generators[currentDrillIdx];
    currentDrillObj = gen.generate();

    container.innerHTML = `
      <div class="drill-selector">
        ${generators.map((g, i) => `
          <button class="drill-pill ${i === currentDrillIdx ? "active" : ""}" data-didx="${i}">${g.title}</button>
        `).join("")}
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <div>
            <h3 style="margin:0;">${gen.title}</h3>
            <div style="font-size:0.82rem;color:var(--text-muted);">${gen.desc}</div>
          </div>
          <button class="btn-outline btn-sm" id="regenDrillBtn">🔄 Nouveau tirage</button>
        </div>

        <div class="drill-prompt">${currentDrillObj.prompt}</div>

        <div id="drillInteractiveArea"></div>

        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
          <button class="btn-outline btn-sm" id="showFormulasBtn">📖 Formules à utiliser</button>
          <button class="btn-secondary btn-sm" id="showHintBtn">💡 Indice</button>
          <button class="btn-secondary btn-sm" id="revealSolBtn">👁 Voir le corrigé</button>
        </div>
        <div id="drillFormulasBox" style="display:none;margin-top:10px;" class="box-key"></div>
        <div id="drillHintBox" style="display:none;margin-top:10px;" class="box-method"></div>
        <div id="drillFeedbackBox"></div>
      </div>
    `;

    const area = container.querySelector("#drillInteractiveArea");
    const fb = container.querySelector("#drillFeedbackBox");
    let answered = false;

    function showFeedback(isOk, extraMsg = "") {
      fb.innerHTML = `
        <div class="feedback-box ${isOk ? "feedback-ok" : "feedback-ko"}">
          <div style="font-weight:800;margin-bottom:6px;">${isOk ? "✅ Exact !" : "❌ Pas tout à fait."} ${extraMsg}</div>
          <div style="font-size:0.9rem;">${currentDrillObj.solution}</div>
          <div style="margin-top:12px;">
            <button class="btn-primary btn-sm" id="nextGenBtn">Exercice suivant →</button>
          </div>
        </div>
      `;
      fb.querySelector("#nextGenBtn").onclick = () => renderDrillsTab(mod, container);
      window.renderMathSafe(fb);
    }

    if (currentDrillObj.type === "number") {
      area.innerHTML = `
        <div class="drill-input-row">
          <input type="text" inputmode="decimal" class="drill-input" id="drillNumInput" placeholder="Ta réponse (ex. 12.5)" autocomplete="off" />
          <span class="drill-unit">${currentDrillObj.unit}</span>
          <button class="btn-primary" id="checkNumBtn">Vérifier</button>
        </div>
      `;
      const input = area.querySelector("#drillNumInput");
      const checkBtn = area.querySelector("#checkNumBtn");
      const verify = () => {
        if (answered) return;
        const raw = input.value.trim().replace(",", ".").replace(/\s+/g, "");
        const val = parseFloat(raw);
        if (isNaN(val)) {
          input.focus();
          return;
        }
        answered = true;
        const ans = currentDrillObj.answer;
        const tol = Math.max(Math.abs(ans) * (currentDrillObj.tolerance || 0.02), 0.015);
        const ok = Math.abs(val - ans) <= tol;
        state.drillStats.attempted++;
        if (ok) state.drillStats.correct++;
        saveState();
        showFeedback(ok, ok ? "" : `(Attendu : ${ans} ${currentDrillObj.unit})`);
      };
      checkBtn.onclick = verify;
      input.addEventListener("keydown", (e) => { if (e.key === "Enter") verify(); });
    } else if (currentDrillObj.type === "mcq") {
      area.innerHTML = `
        <div class="choice-grid">
          ${currentDrillObj.choices.map((c, idx) => `<button class="choice-btn" data-cidx="${idx}">${c}</button>`).join("")}
        </div>
      `;
      area.querySelectorAll(".choice-btn").forEach((btn) => {
        btn.onclick = () => {
          if (answered) return;
          answered = true;
          const picked = Number(btn.dataset.cidx);
          const ok = picked === currentDrillObj.correctIndex;
          area.querySelectorAll(".choice-btn").forEach((b, i) => {
            b.disabled = true;
            if (i === currentDrillObj.correctIndex) b.classList.add("correct");
            else if (i === picked && !ok) b.classList.add("wrong");
          });
          state.drillStats.attempted++;
          if (ok) state.drillStats.correct++;
          saveState();
          showFeedback(ok);
        };
      });
    }

    container.querySelectorAll("[data-didx]").forEach((btn) => {
      btn.onclick = () => { currentDrillIdx = Number(btn.dataset.didx); renderDrillsTab(mod, container); };
    });
    container.querySelector("#regenDrillBtn").onclick = () => renderDrillsTab(mod, container);

    container.querySelector("#showFormulasBtn").onclick = () => {
      const fBox = container.querySelector("#drillFormulasBox");
      if (fBox.style.display === "block") {
        fBox.style.display = "none";
        return;
      }
      fBox.style.display = "block";
      fBox.innerHTML = `<div class="box-title">📖 Formules utiles</div>${currentDrillObj.formulas || currentDrillObj.hint}`;
      window.renderMathSafe(fBox);
    };

    container.querySelector("#showHintBtn").onclick = () => {
      const h = container.querySelector("#drillHintBox");
      if (h.style.display === "block") {
        h.style.display = "none";
        return;
      }
      h.style.display = "block";
      h.innerHTML = `<strong>💡 Indice méthode :</strong> ${currentDrillObj.hint}`;
      window.renderMathSafe(h);
    };

    container.querySelector("#revealSolBtn").onclick = () => {
      if (!answered) {
        answered = true;
        showFeedback(false, "(Corrigé affiché)");
      }
    };

    window.renderMathSafe(container);
  }

  // ------------------------------------------------------------------------
  // Subtab 4 : Flashcards & QCM
  // ------------------------------------------------------------------------
  // Helpers Fiche associée + Mélange aléatoire des choix QCM
  function getLessonShortTitle(mod, lessonId) {
    if (!mod || !lessonId || !mod.lessons) return "";
    const found = mod.lessons.find((l) => l.id === lessonId);
    return found ? found.shortTitle : "";
  }

  function shuffleQcmChoices(q) {
    const indexed = q.choices.map((text, origIdx) => ({ text, isCorrect: origIdx === q.answer }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    return indexed;
  }

  // ------------------------------------------------------------------------
  // Subtab : QCM Calcul Mental (séparé des Flashcards + filtre par fiche)
  // ------------------------------------------------------------------------
  function renderQcmTab(mod, container) {
    const allQcms = mod.qcm || [];
    if (!allQcms.length) { container.innerHTML = "<p>Aucun QCM.</p>"; return; }
    if (fcState.qcmModId !== mod.id) {
      fcState.qcmModId = mod.id;
      fcState.qcmFilter = "all";
      fcState.qcmIdx = 0;
      fcState.qcmScore = 0;
      fcState.qcmTotal = 0;
    }

    const qcms = fcState.qcmFilter === "all"
      ? allQcms
      : allQcms.filter((q) => q.lessonId === fcState.qcmFilter);

    if (!qcms.length) { fcState.qcmFilter = "all"; renderQcmTab(mod, container); return; }
    if (fcState.qcmIdx >= qcms.length) fcState.qcmIdx = 0;

    const q = qcms[fcState.qcmIdx];
    const lessonLbl = getLessonShortTitle(mod, q.lessonId);
    const shuffled = shuffleQcmChoices(q);

    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <div class="drill-selector" style="margin:0;">
          <button class="drill-pill ${fcState.qcmFilter === "all" ? "active" : ""}" data-qf="all">Toutes (${allQcms.length})</button>
          ${mod.lessons.map((l, idx) => {
            const cnt = allQcms.filter((x) => x.lessonId === l.id).length;
            return `<button class="drill-pill ${fcState.qcmFilter === l.id ? "active" : ""}" data-qf="${l.id}">F${idx + 1} (${cnt})</button>`;
          }).join("")}
        </div>
        <button class="btn-primary btn-sm sprint-mobile-only" id="modSprintQcmBtn">⚡ Sprint QCM</button>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
          <span class="badge badge-socle">📘 ${lessonLbl || mod.shortTitle}</span>
          <span style="font-size:0.82rem;color:var(--text-muted);font-weight:600;">
            QCM ${fcState.qcmIdx + 1}/${qcms.length} • Score : ${fcState.qcmScore}/${fcState.qcmTotal}
          </span>
        </div>
        <div class="drill-prompt">${q.question}</div>
        <div class="choice-grid">
          ${shuffled.map((item, idx) => `<button class="choice-btn" data-qidx="${idx}">${item.text}</button>`).join("")}
        </div>
        <div id="qcmFb"></div>
      </div>
    `;

    container.querySelectorAll("[data-qf]").forEach((b) => {
      b.onclick = () => {
        fcState.qcmFilter = b.dataset.qf;
        fcState.qcmIdx = 0;
        renderQcmTab(mod, container);
      };
    });
    const msBtn = container.querySelector("#modSprintQcmBtn");
    if (msBtn) msBtn.onclick = () => openSprintSetupModal(mod.id, "qcm");

    let done = false;
    container.querySelectorAll(".choice-btn").forEach((btn) => {
      btn.onclick = () => {
        if (done) return;
        done = true;
        const picked = Number(btn.dataset.qidx);
        const ok = shuffled[picked].isCorrect;
        fcState.qcmTotal++;
        if (ok) fcState.qcmScore++;
        container.querySelectorAll(".choice-btn").forEach((b, i) => {
          b.disabled = true;
          if (shuffled[i].isCorrect) b.classList.add("correct");
          else if (i === picked && !ok) b.classList.add("wrong");
        });
        const fb = container.querySelector("#qcmFb");
        fb.innerHTML = `
          <div class="feedback-box ${ok ? "feedback-ok" : "feedback-ko"}">
            <strong>${ok ? "✅ Bonne réponse !" : "❌ Raté."}</strong>
            <span style="font-size:0.78rem;color:var(--text-muted);margin-left:6px;">(${lessonLbl})</span><br>
            ${q.explanation}
            <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn-primary btn-sm" id="qcmNextBtn">Question suivante →</button>
              <button class="btn-secondary btn-sm" id="qcmRandBtn">🎲 Question aléatoire</button>
            </div>
          </div>
        `;
        fb.querySelector("#qcmNextBtn").onclick = () => {
          fcState.qcmIdx = (fcState.qcmIdx + 1) % qcms.length;
          renderQcmTab(mod, container);
        };
        fb.querySelector("#qcmRandBtn").onclick = () => {
          fcState.qcmIdx = Math.floor(Math.random() * qcms.length);
          renderQcmTab(mod, container);
        };
        window.renderMathSafe(fb);
      };
    });
    window.renderMathSafe(container);
  }

  // ------------------------------------------------------------------------
  // Subtab : Flashcards (séparées des QCM + filtre par fiche + badge fiche)
  // ------------------------------------------------------------------------
  function renderFlashcardsTab(mod, container) {
    const allCards = mod.flashcards || [];
    if (!allCards.length) { container.innerHTML = "<p>Aucune flashcard.</p>"; return; }
    if (fcState.fcModId !== mod.id) {
      fcState.fcModId = mod.id;
      fcState.fcFilter = "all";
      fcState.idx = 0;
      fcState.flipped = false;
    }

    const cards = fcState.fcFilter === "all"
      ? allCards
      : allCards.filter((c) => c.lessonId === fcState.fcFilter);

    if (!cards.length) { fcState.fcFilter = "all"; renderFlashcardsTab(mod, container); return; }
    if (fcState.idx >= cards.length) fcState.idx = 0;

    const acquired = cards.filter((c) => state.flashcardLevel[c.id] === 2).length;
    const card = cards[fcState.idx];
    const lessonLbl = getLessonShortTitle(mod, card.lessonId);
    const lvl = state.flashcardLevel[card.id];
    const lvlLabel = lvl === 2 ? "✅ Acquise" : (lvl === 1 ? "🟡 Moyenne" : (lvl === 0 ? "🔴 À revoir" : "⚪ Nouvelle"));

    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
        <div class="drill-selector" style="margin:0;">
          <button class="drill-pill ${fcState.fcFilter === "all" ? "active" : ""}" data-ff="all">Toutes (${allCards.length})</button>
          ${mod.lessons.map((l, idx) => {
            const cnt = allCards.filter((x) => x.lessonId === l.id).length;
            return `<button class="drill-pill ${fcState.fcFilter === l.id ? "active" : ""}" data-ff="${l.id}">F${idx + 1} (${cnt})</button>`;
          }).join("")}
        </div>
        <button class="btn-primary btn-sm sprint-mobile-only" id="modSprintFcBtn">⚡ Sprint Flashcards</button>
      </div>

      <div class="flashcard-stage">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;font-size:0.82rem;color:var(--text-muted);margin-bottom:8px;">
          <span class="badge badge-socle">📘 ${lessonLbl || card.tag || ""}</span>
          <span>Carte ${fcState.idx + 1}/${cards.length} • ${acquired} acquises • ${lvlLabel}</span>
        </div>
        <div class="flashcard" id="fcCard">
          <span class="flashcard-side-label">${fcState.flipped ? "RÉPONSE" : "QUESTION"}</span>
          <span class="flashcard-tag">${card.tag || ""}</span>
          <div class="flashcard-content">${fcState.flipped ? card.back : card.front}</div>
          <div class="flashcard-hint">${fcState.flipped ? "Évalue ta maîtrise ci-dessous" : "Touche la carte pour retourner"}</div>
        </div>

        ${fcState.flipped ? `
          <div class="flashcard-rate-row">
            <button class="btn-danger btn-sm" data-rate="0">🔴 À revoir</button>
            <button class="btn-secondary btn-sm" data-rate="1">🟡 Moyen</button>
            <button class="btn-success btn-sm" data-rate="2">🟢 Acquis ✓</button>
          </div>
        ` : `
          <div class="flashcard-rate-row">
            <button class="btn-secondary btn-sm" id="fcPrev">← Précédente</button>
            <button class="btn-primary btn-sm" id="fcFlip">Retourner</button>
            <button class="btn-secondary btn-sm" id="fcNext">Suivante →</button>
          </div>
        `}
      </div>
    `;

    container.querySelectorAll("[data-ff]").forEach((b) => {
      b.onclick = () => {
        fcState.fcFilter = b.dataset.ff;
        fcState.idx = 0;
        fcState.flipped = false;
        renderFlashcardsTab(mod, container);
      };
    });
    const msBtn = container.querySelector("#modSprintFcBtn");
    if (msBtn) msBtn.onclick = () => openSprintSetupModal(mod.id, "flashcards");

    container.querySelector("#fcCard").onclick = () => { fcState.flipped = !fcState.flipped; renderFlashcardsTab(mod, container); };
    const flipBtn = container.querySelector("#fcFlip");
    if (flipBtn) flipBtn.onclick = () => { fcState.flipped = true; renderFlashcardsTab(mod, container); };
    const prevBtn = container.querySelector("#fcPrev");
    if (prevBtn) prevBtn.onclick = () => { fcState.idx = (fcState.idx - 1 + cards.length) % cards.length; fcState.flipped = false; renderFlashcardsTab(mod, container); };
    const nextBtn = container.querySelector("#fcNext");
    if (nextBtn) nextBtn.onclick = () => { fcState.idx = (fcState.idx + 1) % cards.length; fcState.flipped = false; renderFlashcardsTab(mod, container); };

    container.querySelectorAll("[data-rate]").forEach((btn) => {
      btn.onclick = () => {
        state.flashcardLevel[card.id] = Number(btn.dataset.rate);
        saveState();
        fcState.idx = (fcState.idx + 1) % cards.length;
        fcState.flipped = false;
        renderFlashcardsTab(mod, container);
      };
    });
    window.renderMathSafe(container);
  }

  // ------------------------------------------------------------------------
  // Sprint 5 minutes (Smartphone) — QCM Mental / Flashcards séparés + Fiche affichée
  // ------------------------------------------------------------------------
  function openSprintSetupModal(preselectModId = null, preselectMode = null) {
    const mods = getModules();
    const readyMods = mods.filter((m) => m.ready);
    const defaultSel = preselectModId
      ? [preselectModId]
      : state.sprintSelectedMods.filter((id) => readyMods.some((m) => m.id === id));
    const selectedSet = new Set(defaultSel.length ? defaultSel : readyMods.map((m) => m.id));
    let chosenMode = preselectMode || state.sprintMode || "qcm";
    let chosenLen = state.sprintLength || 8;

    document.getElementById("sprintTitle").textContent = "⚡ Configurer ton Sprint";
    document.getElementById("sprintMeta").textContent = "100 % calcul mental (sans calculatrice) • Priorité fiches À revoir";
    document.getElementById("sprintProgressFill").style.width = "0%";
    const body = document.getElementById("sprintBody");

    body.innerHTML = `
      <div style="margin-bottom:12px;">
        <div style="font-size:0.84rem;font-weight:700;margin-bottom:6px;">1. Type d'entraînement :</div>
        <div class="drill-selector" style="margin:0;">
          <button type="button" class="drill-pill sprint-mode-btn ${chosenMode === "qcm" ? "active" : ""}" data-smode="qcm">✅ QCM mental</button>
          <button type="button" class="drill-pill sprint-mode-btn ${chosenMode === "flashcards" ? "active" : ""}" data-smode="flashcards">🗂 Flashcards</button>
          <button type="button" class="drill-pill sprint-mode-btn ${chosenMode === "mix" ? "active" : ""}" data-smode="mix">🔀 Mixte</button>
        </div>
      </div>

      <div style="font-size:0.84rem;font-weight:700;margin-bottom:4px;">2. Modules à réviser :</div>
      <div class="sprint-mod-list">
        ${mods.map((m) => {
          const prog = getModuleProgress(m);
          const nQcm = (m.qcm || []).length;
          const nFc = (m.flashcards || []).length;
          const checked = m.ready && selectedSet.has(m.id) ? "checked" : "";
          return `
            <label class="sprint-mod-option ${m.ready ? "" : "disabled"}">
              <span class="sprint-mod-left">
                <input type="checkbox" class="sprint-mod-cb" value="${m.id}" ${checked} ${m.ready ? "" : "disabled"} />
                <span>${m.icon} ${m.shortTitle}</span>
              </span>
              <span class="sprint-mod-stats">
                ${m.ready
                  ? `<strong>${nQcm}</strong> QCM • ${nFc} cartes<br>🟡 ${prog.review} à revoir • ✅ ${prog.done}/${prog.total}`
                  : `Bientôt`}
              </span>
            </label>
          `;
        }).join("")}
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:14px;flex-wrap:wrap;">
        <span style="font-size:0.84rem;font-weight:700;">3. Questions :</span>
        <div class="drill-selector" style="margin:0;">
          ${[6, 10, 15].map((n) => `
            <button type="button" class="drill-pill sprint-len-btn ${chosenLen === n ? "active" : ""}" data-len="${n}">${n}</button>
          `).join("")}
        </div>
      </div>

      <div style="display:flex;gap:10px;">
        <button class="btn-hero-sprint" id="launchSprintBtn" style="flex:1;">🚀 Démarrer le Sprint</button>
      </div>
    `;

    body.querySelectorAll(".sprint-mode-btn").forEach((b) => {
      b.onclick = () => {
        chosenMode = b.dataset.smode;
        body.querySelectorAll(".sprint-mode-btn").forEach((el) => el.classList.toggle("active", el.dataset.smode === chosenMode));
      };
    });

    body.querySelectorAll(".sprint-len-btn").forEach((b) => {
      b.onclick = () => {
        chosenLen = Number(b.dataset.len);
        body.querySelectorAll(".sprint-len-btn").forEach((el) => el.classList.toggle("active", Number(el.dataset.len) === chosenLen));
      };
    });

    body.querySelector("#launchSprintBtn").onclick = () => {
      const pickedIds = Array.from(body.querySelectorAll(".sprint-mod-cb:checked")).map((cb) => cb.value);
      if (!pickedIds.length) {
        alert("Sélectionne au moins un module.");
        return;
      }
      state.sprintSelectedMods = pickedIds;
      state.sprintLength = chosenLen;
      state.sprintMode = chosenMode;
      saveState();
      startSprintSession(pickedIds, chosenLen, chosenMode);
    };

    document.getElementById("sprintModal").classList.add("open");
  }

  function startSprintSession(modIds, count, mode = "qcm") {
    const mods = modIds.map((id) => window.AGREG_DATA[id]).filter((m) => m && m.ready);

    let pool = [];
    mods.forEach((m) => {
      const lessonStatusWeight = (lessonId) => {
        const s = lessonId ? (state.lessonStatus[lessonId] || "todo") : "todo";
        if (s === "review") return { w: 0.5, badge: "🟡 À revoir" };
        if (s === "done") return { w: 4.8, badge: "✅ Entretien" };
        return { w: 2.2, badge: "" };
      };

      if (mode === "flashcards" || mode === "mix") {
        (m.flashcards || []).forEach((fc) => {
          const lw = lessonStatusWeight(fc.lessonId);
          const lvl = state.flashcardLevel[fc.id];
          const fcAdj = lvl === 0 ? -0.7 : (lvl === undefined ? 0 : (lvl === 1 ? 0.7 : 2.4));
          pool.push({
            kind: "fc",
            weight: lw.w + fcAdj,
            lessonBadge: lw.badge,
            lessonTitle: getLessonShortTitle(m, fc.lessonId),
            rand: Math.random(),
            modTitle: m.shortTitle,
            data: fc
          });
        });
      }

      if (mode === "qcm" || mode === "mix") {
        (m.qcm || []).forEach((q) => {
          const lw = lessonStatusWeight(q.lessonId);
          pool.push({
            kind: "qcm",
            weight: lw.w + 0.1,
            lessonBadge: lw.badge,
            lessonTitle: getLessonShortTitle(m, q.lessonId),
            rand: Math.random(),
            modTitle: m.shortTitle,
            data: q
          });
        });
      }
    });

    pool.sort((a, b) => (a.weight + a.rand * 1.8) - (b.weight + b.rand * 1.8));
    const items = pool.slice(0, Math.min(count, pool.length));

    const modeLbl = mode === "qcm" ? "Sprint QCM mental" : (mode === "flashcards" ? "Sprint Flashcards" : "Sprint Mixte");
    document.getElementById("sprintTitle").textContent = `⚡ ${modeLbl}`;
    sprintState = {
      items,
      idx: 0,
      flipped: false,
      good: 0,
      mode,
      startTime: Date.now(),
      filterTitle: mods.length === 1 ? mods[0].shortTitle : `${mods.length} modules`
    };
    renderSprintStep();
  }

  function closeSprintModal() {
    document.getElementById("sprintModal").classList.remove("open");
    sprintState = null;
  }

  function renderSprintStep() {
    if (!sprintState) return;
    const body = document.getElementById("sprintBody");
    const meta = document.getElementById("sprintMeta");
    const fill = document.getElementById("sprintProgressFill");
    const { items, idx } = sprintState;

    if (idx >= items.length) {
      fill.style.width = "100%";
      const elapsedSec = Math.max(1, Math.round((Date.now() - sprintState.startTime) / 1000));
      const mins = Math.floor(elapsedSec / 60);
      const secs = elapsedSec % 60;
      state.sprintCount++;
      saveState();
      meta.textContent = "Session terminée !";
      body.innerHTML = `
        <div style="text-align:center;padding:16px 6px;">
          <div style="font-size:2.6rem;">🏆</div>
          <h3 style="margin:8px 0;">Sprint terminé en ${mins}m ${secs}s !</h3>
          <p style="font-size:1.05rem;">Score : <strong>${sprintState.good} / ${items.length}</strong> réflexes validés.</p>
          <p style="font-size:0.86rem;color:var(--text-muted);">Tes fiches « À revoir » et cartes ratées reviendront en priorité au prochain sprint.</p>
          <div style="display:flex;gap:10px;justify-content:center;margin-top:18px;flex-wrap:wrap;">
            <button class="btn-primary" id="sprintAgainBtn">⚡ Nouveau Sprint</button>
            <button class="btn-secondary" id="sprintDoneBtn">Fermer</button>
          </div>
        </div>
      `;
      body.querySelector("#sprintAgainBtn").onclick = () => openSprintSetupModal(null, sprintState.mode);
      body.querySelector("#sprintDoneBtn").onclick = () => { closeSprintModal(); if (currentView === "dashboard") renderDashboard(); };
      return;
    }

    const item = items[idx];
    fill.style.width = `${Math.round((idx / items.length) * 100)}%`;
    meta.textContent = `${sprintState.filterTitle} • Étape ${idx + 1}/${items.length}`;
    const priorityPill = item.lessonBadge ? `<span class="badge badge-freq">${item.lessonBadge}</span>` : "";
    const fichePill = item.lessonTitle ? `<span class="badge badge-ready">📘 ${item.lessonTitle}</span>` : "";

    if (item.kind === "fc") {
      const fc = item.data;
      body.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
          <span class="badge badge-socle">FLASHCARD • ${item.modTitle}</span>
          ${fichePill}
          ${priorityPill}
        </div>
        <div class="flashcard" id="spCard" style="min-height:190px;">
          <span class="flashcard-side-label">${sprintState.flipped ? "RÉPONSE" : "QUESTION"}</span>
          <span class="flashcard-tag">${fc.tag || ""}</span>
          <div class="flashcard-content">${sprintState.flipped ? fc.back : fc.front}</div>
          <div class="flashcard-hint">${sprintState.flipped ? "Auto-évalue-toi :" : "Touche pour révéler la réponse"}</div>
        </div>
        <div class="flashcard-rate-row">
          ${sprintState.flipped ? `
            <button class="btn-danger btn-sm" data-srate="0">🔴 À revoir</button>
            <button class="btn-secondary btn-sm" data-srate="1">🟡 Moyen</button>
            <button class="btn-success btn-sm" data-srate="2">🟢 Maîtrisé ✓</button>
          ` : `<button class="btn-primary" id="spFlipBtn">Afficher la réponse</button>`}
        </div>
      `;
      body.querySelector("#spCard").onclick = () => { sprintState.flipped = !sprintState.flipped; renderSprintStep(); };
      const fbBtn = body.querySelector("#spFlipBtn");
      if (fbBtn) fbBtn.onclick = () => { sprintState.flipped = true; renderSprintStep(); };
      body.querySelectorAll("[data-srate]").forEach((b) => {
        b.onclick = () => {
          const r = Number(b.dataset.srate);
          state.flashcardLevel[fc.id] = r;
          if (r >= 1) sprintState.good++;
          saveState();
          sprintState.idx++;
          sprintState.flipped = false;
          renderSprintStep();
        };
      });
    } else {
      const q = item.data;
      const shuffled = shuffleQcmChoices(q);
      body.innerHTML = `
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
          <span class="badge badge-socle">QCM • ${item.modTitle}</span>
          ${fichePill}
          ${priorityPill}
        </div>
        <div class="drill-prompt">${q.question}</div>
        <div class="choice-grid">
          ${shuffled.map((c, i) => `<button class="choice-btn" data-spq="${i}">${c.text}</button>`).join("")}
        </div>
        <div id="spQcmFb"></div>
      `;
      let locked = false;
      body.querySelectorAll(".choice-btn").forEach((b) => {
        b.onclick = () => {
          if (locked) return;
          locked = true;
          const picked = Number(b.dataset.spq);
          const ok = shuffled[picked].isCorrect;
          if (ok) sprintState.good++;
          body.querySelectorAll(".choice-btn").forEach((el, i) => {
            el.disabled = true;
            if (shuffled[i].isCorrect) el.classList.add("correct");
            else if (i === picked && !ok) el.classList.add("wrong");
          });
          const fb = body.querySelector("#spQcmFb");
          fb.innerHTML = `
            <div class="feedback-box ${ok ? "feedback-ok" : "feedback-ko"}">
              <strong>${ok ? "✅ Exact !" : "❌ Attention."}</strong><br>${q.explanation}
              <div style="margin-top:10px;"><button class="btn-primary btn-sm" id="spNextBtn">Continuer →</button></div>
            </div>
          `;
          fb.querySelector("#spNextBtn").onclick = () => { sprintState.idx++; renderSprintStep(); };
          window.renderMathSafe(fb);
        };
      });
    }
    window.renderMathSafe(body);
  }

  // ------------------------------------------------------------------------
  // Export / Import JSON & Exam Date
  // ------------------------------------------------------------------------
  function exportProgress() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `progression-agreg-sii-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function importProgress(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        state = {
          ...structuredClone(defaultState),
          ...imported,
          lessonStatus: { ...(imported.lessonStatus || {}) },
          flashcardLevel: { ...(imported.flashcardLevel || {}) },
          drillStats: { attempted: 0, correct: 0, ...(imported.drillStats || {}) }
        };
        saveState();
        applyTheme();
        updateCountdown();
        navigateTo(currentView);
        alert("Progression importée avec succès !");
      } catch {
        alert("Fichier JSON invalide.");
      }
    };
    reader.readAsText(file);
  }

  function promptExamDate() {
    const val = prompt("Date du 1er écrit (format AAAA-MM-JJ) :", state.examDate);
    if (val && /^\d{4}-\d{2}-\d{2}$/.test(val)) {
      state.examDate = val;
      saveState();
      updateCountdown();
      if (currentView === "dashboard") renderDashboard();
    }
  }

  // ------------------------------------------------------------------------
  // Boot & Event Bindings
  // ------------------------------------------------------------------------
  function init() {
    applyTheme();
    updateCountdown();

    document.getElementById("openSidebarBtn").onclick = openSidebar;
    document.getElementById("closeSidebarBtn").onclick = closeSidebar;
    document.getElementById("sidebarBackdrop").onclick = closeSidebar;
    document.getElementById("themeToggleBtn").onclick = () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
      if (currentView !== "dashboard" && currentSubtab === "sim") {
        renderModuleView(window.AGREG_DATA[currentView]);
      }
    };
    document.getElementById("countdownChip").onclick = promptExamDate;
    const sbSprint = document.getElementById("sidebarSprintBtn");
    if (sbSprint) sbSprint.onclick = () => { closeSidebar(); openSprintSetupModal(); };
    document.getElementById("closeSprintBtn").onclick = closeSprintModal;
    document.getElementById("sprintModal").onclick = (e) => { if (e.target.id === "sprintModal") closeSprintModal(); };
    document.getElementById("exportBtn").onclick = exportProgress;
    document.getElementById("importInput").onchange = (e) => importProgress(e.target.files[0]);

    document.querySelectorAll(".bottom-nav-btn").forEach((btn) => {
      btn.onclick = () => {
        const act = btn.dataset.action;
        if (act === "dashboard") navigateTo("dashboard");
        else if (act === "current-lessons") navigateTo(state.lastModule || "maths", "lessons", 0);
        else if (act === "current-drills") navigateTo(state.lastModule || "maths", "qcm", 0);
        else if (act === "sprint") openSprintSetupModal();
        else if (act === "menu") openSidebar();
      };
    });

    // Pastille de statut Cloud Sync dans la topbar
    const topActions = document.querySelector(".topbar-actions");
    if (topActions && !document.getElementById("syncStatusChip")) {
      const chip = document.createElement("button");
      chip.id = "syncStatusChip";
      chip.type = "button";
      chip.title = "Cliquer pour forcer la synchronisation Firebase";
      chip.style.cssText = "display:none;align-items:center;gap:4px;background:var(--surface-alt);border:1px solid var(--border);border-radius:99px;padding:4px 9px;font-size:0.75rem;font-weight:700;cursor:pointer;";
      chip.onclick = () => pullCloudState(true);
      topActions.insertBefore(chip, topActions.firstChild);
    }

    renderSidebar();
    navigateTo("dashboard");
    pullCloudState(false);

    window.addEventListener("load", () => {
      window.renderMathSafe(document.getElementById("mainContent"));
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
