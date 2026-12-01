/* ==========================================================================
   Simulateurs interactifs Canvas (Labos visuels par module) — v1.1
   ========================================================================== */
window.AGREG_SIMS = window.AGREG_SIMS || {};

window.AGREG_SIMS.maths = function renderMathsSimulators(container) {
  container.innerHTML = `
    <!-- LABO 1 : CERCLE TRIGONOMÉTRIQUE COMPLET -->
    <div class="card">
      <h3 style="margin-top:0;">⭕ Labo 1 — Cercle trigonométrique interactif (balayage complet $0^\\circ \\to 360^\\circ$)</h3>
      <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;">
        Glisse directement le point <strong>M</strong> sur le cercle (ou utilise le curseur / les angles remarquables) pour voir en temps réel les valeurs et les signes de <strong>$\\cos(\\theta)$</strong> (horizontal, vert), <strong>$\\sin(\\theta)$</strong> (vertical, rouge) et <strong>$\\tan(\\theta)$</strong> (orange).
      </p>
      <div class="sim-grid">
        <div class="sim-controls">
          <div class="slider-group">
            <label><span>Angle $\\theta$ (degrés)</span><span id="trigDegVal">30°</span></label>
            <input type="range" id="trigDegSlider" min="0" max="360" step="1" value="30" />
          </div>
          <div style="display:flex;gap:8px;margin-bottom:10px;">
            <button type="button" class="btn-primary btn-sm" id="trigPlayBtn" style="flex:1;">▶ Balayer le cercle</button>
            <button type="button" class="btn-secondary btn-sm" id="trigZeroBtn">↺ 0°</button>
          </div>
          <div style="font-size:0.78rem;font-weight:700;color:var(--text-muted);margin-bottom:4px;">Angles remarquables :</div>
          <div class="preset-angles" id="trigPresets">
            ${[
              [0, "0"], [30, "π/6"], [45, "π/4"], [60, "π/3"], [90, "π/2"],
              [120, "2π/3"], [135, "3π/4"], [150, "5π/6"], [180, "π"],
              [210, "7π/6"], [225, "5π/4"], [240, "4π/3"], [270, "3π/2"],
              [300, "5π/3"], [315, "7π/4"], [330, "11π/6"], [360, "2π"]
            ].map(([deg, lbl]) => `<button type="button" class="preset-btn" data-tdeg="${deg}">${deg}° (${lbl})</button>`).join("")}
          </div>
          <div class="box-method" style="margin:10px 0 0;padding:10px 12px;font-size:0.8rem;">
            <strong>Repère visuel :</strong><br>
            • <span style="color:#16a34a;font-weight:700;">cos(θ)</span> = ombre sur l'axe horizontal (couche = cos)<br>
            • <span style="color:#dc2626;font-weight:700;">sin(θ)</span> = hauteur sur l'axe vertical<br>
            • <span style="color:#ea580c;font-weight:700;">tan(θ)</span> = pente $\\sin/\\cos$ (interceptée sur $x=1$)
          </div>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="trigCanvas" width="460" height="360" style="cursor:grab;touch-action:none;"></canvas>
          <div class="sim-readout" id="trigReadout"></div>
        </div>
      </div>
    </div>

    <!-- LABO 2 : PROJECTIONS SUR REPÈRE INCLINÉ -->
    <div class="card">
      <h3 style="margin-top:0;">📐 Labo 2 — Projections sur repère incliné (type Siège LuneXplorer E1 2026)</h3>
      <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;">
        Fais varier l'angle $\\alpha$ et l'intensité du vecteur $\\vec{F}$ porté par $\\vec{x}_1$ (ex. force centrifuge) pour visualiser immédiatement le rôle de $\\cos\\alpha$ et $\\sin\\alpha$ ainsi que les signes des projections.
      </p>
      <div class="sim-grid">
        <div class="sim-controls">
          <div class="slider-group">
            <label><span>Angle d'inclinaison $\\alpha$</span><span id="simProjAlphaVal">16.5°</span></label>
            <input type="range" id="simProjAlpha" min="-45" max="75" step="0.5" value="16.5" />
          </div>
          <div class="slider-group">
            <label><span>Norme $\\|\\vec{F}\\|$ (selon $\\vec{x}_1$)</span><span id="simProjNormVal">100 N</span></label>
            <input type="range" id="simProjNorm" min="20" max="200" step="5" value="100" />
          </div>
          <div class="box-method" style="margin:10px 0 0;padding:10px 12px;font-size:0.82rem;">
            <strong>Test mental rapide (0°) :</strong><br>
            Quand $\\alpha \\to 0^\\circ$, $\\vec{x}_p$ se confond avec $\\vec{x}_1$ ($\\cos 0 = 1$) et $\\vec{z}_p$ est orthogonal à $\\vec{x}_1$ ($\\sin 0 = 0$).
          </div>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="simProjCanvas" width="480" height="300"></canvas>
          <div class="sim-readout" id="simProjReadout"></div>
        </div>
      </div>
    </div>

    <!-- LABO 3 : EDO 1ER ET 2ND ORDRE -->
    <div class="card">
      <h3 style="margin-top:0;">📈 Labo 3 — Équations différentielles 1er et 2nd ordre (Réponse à un échelon)</h3>
      <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;">
        Prépare le pont vers l'Automatique et la Thermique : observe la différence visuelle fondamentale entre un <strong>1er ordre</strong> (tangente non nulle à l'origine, jamais de dépassement) et un <strong>2nd ordre</strong> (tangente horizontale en $t=0$, dépassement si $\\xi &lt; 1$).
      </p>
      <div class="sim-grid">
        <div class="sim-controls">
          <div class="slider-group">
            <label><span>Ordre du modèle</span><span id="simOdeOrderVal">2nd ordre</span></label>
            <select id="simOdeOrder" class="drill-input" style="min-width:100%;padding:7px;">
              <option value="1">1er ordre : τ·s' + s = K·E</option>
              <option value="2" selected>2nd ordre : s''/ω₀² + 2ξ/ω₀·s' + s = K·E</option>
            </select>
          </div>
          <div class="slider-group" id="simTauGroup" style="display:none;">
            <label><span>Constante de temps $\\tau$</span><span id="simTauVal">1.5 s</span></label>
            <input type="range" id="simTau" min="0.3" max="4" step="0.1" value="1.5" />
          </div>
          <div class="slider-group" id="simXiGroup">
            <label><span>Amortissement $\\xi$</span><span id="simXiVal">0.40</span></label>
            <input type="range" id="simXi" min="0.1" max="2.0" step="0.05" value="0.40" />
          </div>
          <div class="slider-group" id="simW0Group">
            <label><span>Pulsation propre $\\omega_0$</span><span id="simW0Val">2.0 rad/s</span></label>
            <input type="range" id="simW0" min="0.5" max="5.0" step="0.1" value="2.0" />
          </div>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="simOdeCanvas" width="520" height="290"></canvas>
          <div class="sim-readout" id="simOdeReadout"></div>
        </div>
      </div>
    </div>
  `;

  function drawArrow(ctx, x1, y1, x2, y2, color, width = 2.5, dashed = false) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    if (dashed) ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const hl = 8;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hl * Math.cos(ang - 0.35), y2 - hl * Math.sin(ang - 0.35));
    ctx.lineTo(x2 - hl * Math.cos(ang + 0.35), y2 - hl * Math.sin(ang + 0.35));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // ========================================================================
  // LABO 1 : Cercle trigonométrique complet (0° -> 360°)
  // ========================================================================
  const trigSlider = container.querySelector("#trigDegSlider");
  const trigCanvas = container.querySelector("#trigCanvas");
  const trigCtx = trigCanvas.getContext("2d");
  const trigPlayBtn = container.querySelector("#trigPlayBtn");
  const trigZeroBtn = container.querySelector("#trigZeroBtn");
  let trigAnimId = null;

  const exactAngles = {
    0: { rad: "0", cos: "1", sin: "0" },
    30: { rad: "\\pi/6", cos: "\\sqrt{3}/2", sin: "1/2" },
    45: { rad: "\\pi/4", cos: "\\sqrt{2}/2", sin: "\\sqrt{2}/2" },
    60: { rad: "\\pi/3", cos: "1/2", sin: "\\sqrt{3}/2" },
    90: { rad: "\\pi/2", cos: "0", sin: "1" },
    120: { rad: "2\\pi/3", cos: "-1/2", sin: "\\sqrt{3}/2" },
    135: { rad: "3\\pi/4", cos: "-\\sqrt{2}/2", sin: "\\sqrt{2}/2" },
    150: { rad: "5\\pi/6", cos: "-\\sqrt{3}/2", sin: "1/2" },
    180: { rad: "\\pi", cos: "-1", sin: "0" },
    210: { rad: "7\\pi/6", cos: "-\\sqrt{3}/2", sin: "-1/2" },
    225: { rad: "5\\pi/4", cos: "-\\sqrt{2}/2", sin: "-\\sqrt{2}/2" },
    240: { rad: "4\\pi/3", cos: "-1/2", sin: "-\\sqrt{3}/2" },
    270: { rad: "3\\pi/2", cos: "0", sin: "-1" },
    300: { rad: "5\\pi/3", cos: "1/2", sin: "-\\sqrt{3}/2" },
    315: { rad: "7\\pi/4", cos: "\\sqrt{2}/2", sin: "-\\sqrt{2}/2" },
    330: { rad: "11\\pi/6", cos: "\\sqrt{3}/2", sin: "-1/2" },
    360: { rad: "2\\pi", cos: "1", sin: "0" }
  };

  const cx = 195, cy = 180, R = 128;

  function drawTrigCircle() {
    const deg = parseFloat(trigSlider.value);
    const rad = (deg * Math.PI) / 180;
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    container.querySelector("#trigDegVal").textContent = `${deg}°`;

    // Highlight active preset button
    container.querySelectorAll("[data-tdeg]").forEach((b) => {
      b.classList.toggle("active", Number(b.dataset.tdeg) === Math.round(deg));
    });

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const W = trigCanvas.width, H = trigCanvas.height;
    trigCtx.clearRect(0, 0, W, H);

    const gridCol = isDark ? "#334155" : "#cbd5e1";
    const textCol = isDark ? "#e2e8f0" : "#0f172a";
    const mutedCol = isDark ? "#94a3b8" : "#64748b";

    // Quadrants subtle labels
    trigCtx.font = "bold 12px sans-serif";
    trigCtx.fillStyle = isDark ? "rgba(148,163,184,0.35)" : "rgba(100,116,139,0.4)";
    trigCtx.fillText("Q1 (+, +)", cx + 38, cy - 52);
    trigCtx.fillText("Q2 (−, +)", cx - 92, cy - 52);
    trigCtx.fillText("Q3 (−, −)", cx - 92, cy + 62);
    trigCtx.fillText("Q4 (+, −)", cx + 38, cy + 62);

    // Axes X (cos) et Y (sin)
    drawArrow(trigCtx, cx - R - 28, cy, cx + R + 35, cy, mutedCol, 1.5);
    drawArrow(trigCtx, cx, cy + R + 28, cx, cy - R - 28, mutedCol, 1.5);
    trigCtx.fillStyle = "#16a34a";
    trigCtx.font = "bold 12px sans-serif";
    trigCtx.fillText("cos(θ)", cx + R + 38, cy + 4);
    trigCtx.fillStyle = "#dc2626";
    trigCtx.fillText("sin(θ)", cx - 18, cy - R - 34);

    // Axe tangente x = +1
    trigCtx.save();
    trigCtx.strokeStyle = isDark ? "rgba(234,88,12,0.35)" : "rgba(234,88,12,0.4)";
    trigCtx.setLineDash([4, 4]);
    trigCtx.lineWidth = 1.5;
    trigCtx.beginPath();
    trigCtx.moveTo(cx + R, 12);
    trigCtx.lineTo(cx + R, H - 12);
    trigCtx.stroke();
    trigCtx.fillStyle = "#ea580c";
    trigCtx.fillText("tan(θ)", cx + R + 6, 24);
    trigCtx.restore();

    // Cercle unité
    trigCtx.strokeStyle = isDark ? "#60a5fa" : "#2563eb";
    trigCtx.lineWidth = 2.2;
    trigCtx.beginPath();
    trigCtx.arc(cx, cy, R, 0, Math.PI * 2);
    trigCtx.stroke();

    // Ticks 1, -1
    trigCtx.fillStyle = mutedCol;
    trigCtx.font = "11px sans-serif";
    trigCtx.fillText("+1", cx + R + 4, cy + 14);
    trigCtx.fillText("−1", cx - R - 20, cy + 14);
    trigCtx.fillText("+1", cx + 6, cy - R - 4);
    trigCtx.fillText("−1", cx + 6, cy + R + 13);

    // Secteur d'angle θ (sens trigonométrique = anti-horaire)
    if (deg > 0) {
      trigCtx.save();
      trigCtx.fillStyle = "rgba(245, 158, 11, 0.16)";
      trigCtx.beginPath();
      trigCtx.moveTo(cx, cy);
      trigCtx.arc(cx, cy, 36, 0, -rad, true);
      trigCtx.closePath();
      trigCtx.fill();
      trigCtx.strokeStyle = "#f59e0b";
      trigCtx.lineWidth = 2;
      trigCtx.beginPath();
      trigCtx.arc(cx, cy, 36, 0, -rad, true);
      trigCtx.stroke();
      trigCtx.restore();
    }

    // Point M(cos, sin) -> en écran y inversé
    const mx = cx + R * c;
    const my = cy - R * s;

    // Lignes pointillées de projection
    trigCtx.save();
    trigCtx.setLineDash([4, 3]);
    trigCtx.lineWidth = 1.4;
    trigCtx.strokeStyle = "#16a34a";
    trigCtx.beginPath(); trigCtx.moveTo(mx, my); trigCtx.lineTo(mx, cy); trigCtx.stroke();
    trigCtx.strokeStyle = "#dc2626";
    trigCtx.beginPath(); trigCtx.moveTo(mx, my); trigCtx.lineTo(cx, my); trigCtx.stroke();
    trigCtx.restore();

    // Segment cos(θ) sur l'axe X (vert épais)
    trigCtx.strokeStyle = "#16a34a";
    trigCtx.lineWidth = 4;
    trigCtx.beginPath(); trigCtx.moveTo(cx, cy); trigCtx.lineTo(mx, cy); trigCtx.stroke();

    // Segment sin(θ) sur l'axe Y (rouge épais)
    trigCtx.strokeStyle = "#dc2626";
    trigCtx.lineWidth = 4;
    trigCtx.beginPath(); trigCtx.moveTo(cx, cy); trigCtx.lineTo(cx, my); trigCtx.stroke();

    // Droite OM prolongée jusqu'à x = +1 pour tangente (si cos != 0)
    if (Math.abs(c) > 0.08) {
      const tVal = s / c;
      const ty = cy - R * tVal;
      if (ty >= 8 && ty <= H - 8) {
        trigCtx.save();
        trigCtx.strokeStyle = "rgba(234,88,12,0.5)";
        trigCtx.setLineDash([3, 3]);
        trigCtx.lineWidth = 1.3;
        trigCtx.beginPath(); trigCtx.moveTo(cx, cy); trigCtx.lineTo(cx + R, ty); trigCtx.stroke();
        trigCtx.restore();
        trigCtx.strokeStyle = "#ea580c";
        trigCtx.lineWidth = 3.5;
        trigCtx.beginPath(); trigCtx.moveTo(cx + R, cy); trigCtx.lineTo(cx + R, ty); trigCtx.stroke();
        trigCtx.fillStyle = "#ea580c";
        trigCtx.beginPath(); trigCtx.arc(cx + R, ty, 4, 0, Math.PI * 2); trigCtx.fill();
      }
    }

    // Rayon OM
    trigCtx.strokeStyle = textCol;
    trigCtx.lineWidth = 2.5;
    trigCtx.beginPath(); trigCtx.moveTo(cx, cy); trigCtx.lineTo(mx, my); trigCtx.stroke();

    // Point M draggable
    trigCtx.fillStyle = "#2563eb";
    trigCtx.beginPath(); trigCtx.arc(mx, my, 7, 0, Math.PI * 2); trigCtx.fill();
    trigCtx.strokeStyle = "#fff";
    trigCtx.lineWidth = 2;
    trigCtx.stroke();

    // Label M
    trigCtx.fillStyle = textCol;
    trigCtx.font = "bold 13px sans-serif";
    trigCtx.fillText("M", mx + (c >= 0 ? 10 : -20), my + (s >= 0 ? -8 : 16));

    // Readout values
    const ex = exactAngles[Math.round(deg)];
    const radStr = ex ? `$${ex.rad}$ (${rad.toFixed(2)} rad)` : `${rad.toFixed(3)} rad`;
    const cosStr = ex ? `$${ex.cos}$ (${c.toFixed(3)})` : c.toFixed(3);
    const sinStr = ex ? `$${ex.sin}$ (${s.toFixed(3)})` : s.toFixed(3);
    const tanStr = Math.abs(c) < 1e-4 ? "Non définie ($\\pm\\infty$)" : (s / c).toFixed(3);
    const quad = deg === 0 || deg === 360 ? "Axe $+x$"
      : deg === 90 ? "Axe $+y$"
      : deg === 180 ? "Axe $-x$"
      : deg === 270 ? "Axe $-y$"
      : deg < 90 ? "Quadrant I ($\cos>0, \sin>0$)"
      : deg < 180 ? "Quadrant II ($\cos<0, \sin>0$)"
      : deg < 270 ? "Quadrant III ($\cos<0, \sin<0$)"
      : "Quadrant IV ($\cos>0, \sin<0$)";

    container.querySelector("#trigReadout").innerHTML = `
      <div class="readout-item"><span>Angle $\\theta$</span><strong>${deg}°</strong><small>${radStr}</small></div>
      <div class="readout-item"><span>$\\cos(\\theta)$ (horizontal)</span><strong style="color:#16a34a;">${cosStr}</strong><small>Abscisse de M</small></div>
      <div class="readout-item"><span>$\\sin(\\theta)$ (vertical)</span><strong style="color:#dc2626;">${sinStr}</strong><small>Ordonnée de M</small></div>
      <div class="readout-item"><span>$\\tan(\\theta) = \\sin/\\cos$</span><strong style="color:#ea580c;">${tanStr}</strong><small>${quad}</small></div>
    `;
    if (window.renderMathSafe) window.renderMathSafe(container.querySelector("#trigReadout"));
  }

  // Interaction clic/glisser direct sur le cercle (PC + tactile smartphone)
  let draggingTrig = false;
  function updateAngleFromPointer(evt) {
    const rect = trigCanvas.getBoundingClientRect();
    const scaleX = trigCanvas.width / rect.width;
    const scaleY = trigCanvas.height / rect.height;
    const clientX = evt.touches ? evt.touches[0].clientX : evt.clientX;
    const clientY = evt.touches ? evt.touches[0].clientY : evt.clientY;
    const px = (clientX - rect.left) * scaleX;
    const py = (clientY - rect.top) * scaleY;
    let ang = Math.atan2(-(py - cy), px - cx) * (180 / Math.PI);
    if (ang < 0) ang += 360;
    trigSlider.value = Math.round(ang);
    drawTrigCircle();
  }
  trigCanvas.addEventListener("mousedown", (e) => { draggingTrig = true; updateAngleFromPointer(e); });
  window.addEventListener("mousemove", (e) => { if (draggingTrig) updateAngleFromPointer(e); });
  window.addEventListener("mouseup", () => { draggingTrig = false; });
  trigCanvas.addEventListener("touchstart", (e) => { draggingTrig = true; updateAngleFromPointer(e); }, { passive: true });
  trigCanvas.addEventListener("touchmove", (e) => { if (draggingTrig) updateAngleFromPointer(e); }, { passive: true });
  trigCanvas.addEventListener("touchend", () => { draggingTrig = false; });

  trigSlider.addEventListener("input", drawTrigCircle);
  container.querySelectorAll("[data-tdeg]").forEach((b) => {
    b.onclick = () => { trigSlider.value = b.dataset.tdeg; drawTrigCircle(); };
  });
  trigZeroBtn.onclick = () => { trigSlider.value = 0; drawTrigCircle(); };

  trigPlayBtn.onclick = () => {
    if (trigAnimId) {
      cancelAnimationFrame(trigAnimId);
      trigAnimId = null;
      trigPlayBtn.textContent = "▶ Balayer le cercle";
      return;
    }
    trigPlayBtn.textContent = "⏸ Pause";
    let lastTs = 0;
    function step(ts) {
      if (!document.body.contains(trigCanvas)) { trigAnimId = null; return; }
      if (ts - lastTs > 30) {
        lastTs = ts;
        let v = (parseFloat(trigSlider.value) + 1) % 361;
        trigSlider.value = v;
        drawTrigCircle();
      }
      trigAnimId = requestAnimationFrame(step);
    }
    trigAnimId = requestAnimationFrame(step);
  };

  drawTrigCircle();

  // ========================================================================
  // LABO 2 : Projections sur repère incliné
  // ========================================================================
  const alphaIn = container.querySelector("#simProjAlpha");
  const normIn = container.querySelector("#simProjNorm");
  const projCanvas = container.querySelector("#simProjCanvas");
  const projCtx = projCanvas.getContext("2d");

  function updateProj() {
    const aDeg = parseFloat(alphaIn.value);
    const a = (aDeg * Math.PI) / 180;
    const F = parseFloat(normIn.value);
    container.querySelector("#simProjAlphaVal").textContent = `${aDeg}°`;
    container.querySelector("#simProjNormVal").textContent = `${F} N`;

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const W = projCanvas.width, H = projCanvas.height;
    projCtx.clearRect(0, 0, W, H);

    const ox = 155, oy = 185;
    const axisLen = 115;
    const vecLen = 60 + (F / 200) * 110;

    const muted = isDark ? "#64748b" : "#94a3b8";
    const textCol = isDark ? "#e2e8f0" : "#0f172a";
    drawArrow(projCtx, ox, oy, ox + axisLen + 55, oy, muted, 1.5, true);
    drawArrow(projCtx, ox, oy, ox, oy - axisLen, muted, 1.5, true);
    projCtx.fillStyle = muted;
    projCtx.font = "bold 13px sans-serif";
    projCtx.fillText("x₁", ox + axisLen + 60, oy + 4);
    projCtx.fillText("z₀", ox - 18, oy - axisLen + 4);

    const xpX = Math.cos(a), xpY = Math.sin(a);
    const zpX = Math.sin(a), zpY = -Math.cos(a);

    drawArrow(projCtx, ox, oy, ox + xpX * 150, oy + xpY * 150, "#2563eb", 2);
    drawArrow(projCtx, ox, oy, ox + zpX * 125, oy + zpY * 125, "#0284c7", 2);
    projCtx.fillStyle = "#2563eb";
    projCtx.fillText("xₚ", ox + xpX * 158, oy + xpY * 158);
    projCtx.fillStyle = "#0284c7";
    projCtx.fillText("zₚ", ox + zpX * 133, oy + zpY * 133);

    projCtx.save();
    projCtx.strokeStyle = "#f59e0b";
    projCtx.lineWidth = 2;
    projCtx.beginPath();
    projCtx.arc(ox, oy, 48, 0, a, a < 0);
    projCtx.stroke();
    projCtx.fillStyle = "#d97706";
    projCtx.fillText(`α = ${aDeg}°`, ox + 56, oy + (a >= 0 ? 18 : -10));
    projCtx.restore();

    const fx = ox + vecLen, fy = oy;
    drawArrow(projCtx, ox, oy, fx, fy, "#dc2626", 3.5);
    projCtx.fillStyle = "#dc2626";
    projCtx.font = "bold 14px sans-serif";
    projCtx.fillText("F", fx + 6, fy - 6);

    const px = ox + (vecLen * Math.cos(a)) * xpX;
    const py = oy + (vecLen * Math.cos(a)) * xpY;
    const zx = ox + (vecLen * Math.sin(a)) * zpX;
    const zy = oy + (vecLen * Math.sin(a)) * zpY;

    projCtx.save();
    projCtx.strokeStyle = "#16a34a";
    projCtx.setLineDash([4, 4]);
    projCtx.lineWidth = 1.5;
    projCtx.beginPath(); projCtx.moveTo(fx, fy); projCtx.lineTo(px, py); projCtx.stroke();
    projCtx.beginPath(); projCtx.moveTo(fx, fy); projCtx.lineTo(zx, zy); projCtx.stroke();
    projCtx.restore();

    drawArrow(projCtx, ox, oy, px, py, "#16a34a", 3);
    drawArrow(projCtx, ox, oy, zx, zy, "#ea580c", 3);

    projCtx.fillStyle = textCol;
    projCtx.beginPath(); projCtx.arc(ox, oy, 4, 0, Math.PI * 2); projCtx.fill();

    const Fxp = (F * Math.cos(a)).toFixed(1);
    const Fzp = (F * Math.sin(a)).toFixed(1);
    const check = Math.sqrt(Fxp * Fxp + Fzp * Fzp).toFixed(1);
    container.querySelector("#simProjReadout").innerHTML = `
      <div class="readout-item"><span>Composante sur $\\vec{x}_p$</span><strong style="color:#16a34a;">${Fxp} N</strong><small>$F\\cos(\\alpha)$</small></div>
      <div class="readout-item"><span>Composante sur $\\vec{z}_p$</span><strong style="color:#ea580c;">${Fzp} N</strong><small>$F\\sin(\\alpha)$</small></div>
      <div class="readout-item"><span>Vérif. Pythagore</span><strong>${check} N</strong><small>$\\sqrt{F_{xp}^2 + F_{zp}^2} = F$</small></div>
    `;
    if (window.renderMathSafe) window.renderMathSafe(container.querySelector("#simProjReadout"));
  }

  alphaIn.addEventListener("input", updateProj);
  normIn.addEventListener("input", updateProj);
  updateProj();

  // ========================================================================
  // LABO 3 : EDO 1er & 2nd ordre
  // ========================================================================
  const orderSel = container.querySelector("#simOdeOrder");
  const tauIn = container.querySelector("#simTau");
  const xiIn = container.querySelector("#simXi");
  const w0In = container.querySelector("#simW0");
  const odeCanvas = container.querySelector("#simOdeCanvas");
  const odeCtx = odeCanvas.getContext("2d");

  function updateOde() {
    const order = orderSel.value;
    const is1 = order === "1";
    container.querySelector("#simTauGroup").style.display = is1 ? "block" : "none";
    container.querySelector("#simXiGroup").style.display = is1 ? "none" : "block";
    container.querySelector("#simW0Group").style.display = is1 ? "none" : "block";
    container.querySelector("#simOdeOrderVal").textContent = is1 ? "1er ordre" : "2nd ordre";

    const tau = parseFloat(tauIn.value);
    const xi = parseFloat(xiIn.value);
    const w0 = parseFloat(w0In.value);
    container.querySelector("#simTauVal").textContent = `${tau.toFixed(1)} s`;
    container.querySelector("#simXiVal").textContent = xi.toFixed(2);
    container.querySelector("#simW0Val").textContent = `${w0.toFixed(1)} rad/s`;

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const W = odeCanvas.width, H = odeCanvas.height;
    odeCtx.clearRect(0, 0, W, H);

    const padL = 46, padR = 18, padT = 22, padB = 34;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const tMax = 10;
    const yMax = 1.8;

    const toX = (t) => padL + (t / tMax) * plotW;
    const toY = (y) => padT + plotH - (y / yMax) * plotH;

    odeCtx.strokeStyle = isDark ? "#1f2937" : "#e2e8f0";
    odeCtx.lineWidth = 1;
    for (let t = 0; t <= tMax; t += 2) {
      odeCtx.beginPath(); odeCtx.moveTo(toX(t), padT); odeCtx.lineTo(toX(t), H - padB); odeCtx.stroke();
    }
    for (let y = 0; y <= 1.6; y += 0.2) {
      odeCtx.beginPath(); odeCtx.moveTo(padL, toY(y)); odeCtx.lineTo(W - padR, toY(y)); odeCtx.stroke();
    }

    odeCtx.fillStyle = "rgba(22, 163, 74, 0.12)";
    odeCtx.fillRect(padL, toY(1.05), plotW, toY(0.95) - toY(1.05));

    odeCtx.strokeStyle = "#16a34a";
    odeCtx.setLineDash([6, 4]);
    odeCtx.lineWidth = 1.5;
    odeCtx.beginPath(); odeCtx.moveTo(padL, toY(1)); odeCtx.lineTo(W - padR, toY(1)); odeCtx.stroke();
    odeCtx.setLineDash([]);

    odeCtx.strokeStyle = isDark ? "#94a3b8" : "#334155";
    odeCtx.lineWidth = 1.8;
    odeCtx.beginPath();
    odeCtx.moveTo(padL, padT); odeCtx.lineTo(padL, H - padB); odeCtx.lineTo(W - padR, H - padB);
    odeCtx.stroke();

    odeCtx.fillStyle = isDark ? "#cbd5e1" : "#334155";
    odeCtx.font = "11px sans-serif";
    odeCtx.fillText("s(t)/KE", 4, padT + 4);
    odeCtx.fillText("1.0", 18, toY(1) + 4);
    odeCtx.fillText("0", 28, toY(0) + 4);
    odeCtx.fillText("Temps t (s)", W - 75, H - 8);
    for (let t = 2; t <= tMax; t += 2) odeCtx.fillText(`${t}s`, toX(t) - 6, H - 18);

    function evalY(t) {
      if (is1) return 1 - Math.exp(-t / tau);
      if (xi < 1) {
        const s = Math.sqrt(1 - xi * xi);
        const wp = w0 * s;
        return 1 - (Math.exp(-xi * w0 * t) / s) * Math.sin(wp * t + Math.acos(xi));
      } else if (Math.abs(xi - 1) < 1e-4) {
        return 1 - (1 + w0 * t) * Math.exp(-w0 * t);
      } else {
        const sq = Math.sqrt(xi * xi - 1);
        const r1 = w0 * (xi - sq);
        const r2 = w0 * (xi + sq);
        return 1 - (r2 * Math.exp(-r1 * t) - r1 * Math.exp(-r2 * t)) / (r2 - r1);
      }
    }

    if (is1) {
      odeCtx.strokeStyle = "#f59e0b";
      odeCtx.setLineDash([4, 4]);
      odeCtx.lineWidth = 1.6;
      odeCtx.beginPath();
      odeCtx.moveTo(toX(0), toY(0));
      odeCtx.lineTo(toX(tau), toY(1));
      odeCtx.stroke();
      odeCtx.setLineDash([]);
    }

    odeCtx.strokeStyle = "#2563eb";
    odeCtx.lineWidth = 3;
    odeCtx.beginPath();
    let t5 = 0;
    const N = 400;
    for (let i = 0; i <= N; i++) {
      const t = (i / N) * tMax;
      const y = evalY(t);
      if (Math.abs(y - 1) > 0.05) t5 = t;
      const cx2 = toX(t), cy2 = toY(Math.min(y, yMax));
      if (i === 0) odeCtx.moveTo(cx2, cy2);
      else odeCtx.lineTo(cx2, cy2);
    }
    odeCtx.stroke();

    if (is1) {
      container.querySelector("#simOdeReadout").innerHTML = `
        <div class="readout-item"><span>Régime</span><strong>Apériodique (1er ordre)</strong><small>Tangente non nulle en $t=0$</small></div>
        <div class="readout-item"><span>Dépassement $D\\%$</span><strong>0 %</strong><small>Jamais de dépassement</small></div>
        <div class="readout-item"><span>$t_{5\\%} = 3\\tau$</span><strong>${(3 * tau).toFixed(2)} s</strong><small>63 % atteint à $t=\\tau$</small></div>
      `;
    } else {
      const reg = xi < 1 ? "Pseudo-périodique" : (Math.abs(xi - 1) < 1e-4 ? "Critique (ξ=1)" : "Apériodique (ξ>1)");
      const D = xi < 1 ? (100 * Math.exp((-Math.PI * xi) / Math.sqrt(1 - xi * xi))).toFixed(1) : "0.0";
      container.querySelector("#simOdeReadout").innerHTML = `
        <div class="readout-item"><span>Régime</span><strong>${reg}</strong><small>Tangente horizontale en $t=0$</small></div>
        <div class="readout-item"><span>Dépassement $D\\%$</span><strong>${D} %</strong><small>Indice clé d'un 2nd ordre !</small></div>
        <div class="readout-item"><span>$t_{5\\%}$ estimé</span><strong>${t5 < tMax - 0.1 ? t5.toFixed(2) + " s" : "> 10 s"}</strong><small>Entrée dans la bande $\\pm 5\\%$</small></div>
      `;
    }
    if (window.renderMathSafe) window.renderMathSafe(container.querySelector("#simOdeReadout"));
  }

  orderSel.addEventListener("change", updateOde);
  tauIn.addEventListener("input", updateOde);
  xiIn.addEventListener("input", updateOde);
  w0In.addEventListener("input", updateOde);
  updateOde();
};


/* ==========================================================================
   Simulateurs Mécanique (window.AGREG_SIMS.meca)
   Labo 1 : Centrifugeuse LuneXplorer (Cinématique & Cahier des charges)
   Labo 2 : Chaîne de puissance interactive (Moteur -> Réducteur -> Charge)
   ========================================================================== */
window.AGREG_SIMS.meca = function renderMecaSimulators(container) {
  container.innerHTML = `
    <!-- LABO 1 : CENTRIFUGEUSE LUNEXPLORER -->
    <div class="card">
      <h3 style="margin-top:0;">🚀 Labo 1 — Simulateur Centrifugeuse (Cinématique type LuneXplorer E1 2026)</h3>
      <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;">
        Ajuste le rayon $R$, la vitesse $N$ et l'accélération angulaire $\\ddot{\\theta}$ pour observer les vecteurs <strong>$\\vec{V}$</strong> (vert), <strong>$\\vec{\\Gamma}_n$</strong> (rouge, vers le centre) et <strong>$\\vec{\\Gamma}_t$</strong> (orange, latéral) et vérifier en direct les exigences du cahier des charges !
      </p>
      <div class="sim-grid">
        <div class="sim-controls">
          <div class="slider-group">
            <label><span>Rayon d'assise $R$</span><span id="centRVal">6.8 m</span></label>
            <input type="range" id="centR" min="2.0" max="10.0" step="0.1" value="6.8" />
          </div>
          <div class="slider-group">
            <label><span>Vitesse $N$ (tr/min)</span><span id="centNVal">19.9 tr/min</span></label>
            <input type="range" id="centN" min="0" max="30" step="0.1" value="19.9" />
          </div>
          <div class="slider-group">
            <label><span>Accél. angulaire $\\ddot{\\theta}$</span><span id="centAVal">0.14 rad/s²</span></label>
            <input type="range" id="centA" min="0" max="0.40" step="0.01" value="0.14" />
          </div>
          <div style="display:flex;gap:8px;margin-bottom:8px;">
            <button type="button" class="btn-secondary btn-sm" id="centPreset2g" style="flex:1;">Scénario 2g</button>
            <button type="button" class="btn-primary btn-sm" id="centPreset3g" style="flex:1;">Scénario 3g</button>
          </div>
          <div id="centChecks" style="font-size:0.8rem;margin-top:8px;"></div>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="centCanvas" width="440" height="320"></canvas>
          <div class="sim-readout" id="centReadout"></div>
        </div>
      </div>
    </div>

    <!-- LABO 2 : CHAÎNE DE PUISSANCE -->
    <div class="card">
      <h3 style="margin-top:0;">⚙️ Labo 2 — Chaîne de puissance (Moteur → Réducteur → Charge)</h3>
      <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;">
        Fais varier le besoin en sortie (couple $C_s$, vitesse $N_s$), le rapport de réduction $i = N_m/N_s$ et les rendements pour voir comment la puissance et le couple évoluent en remontant vers le moteur.
      </p>
      <div class="sim-grid">
        <div class="sim-controls">
          <div class="slider-group">
            <label><span>Couple utile charge $C_s$</span><span id="chCsVal">4000 N·m</span></label>
            <input type="range" id="chCs" min="500" max="10000" step="100" value="4000" />
          </div>
          <div class="slider-group">
            <label><span>Vitesse sortie $N_s$</span><span id="chNsVal">10 tr/min</span></label>
            <input type="range" id="chNs" min="2" max="40" step="1" value="10" />
          </div>
          <div class="slider-group">
            <label><span>Rapport $i = N_m / N_s$</span><span id="chIVal">100</span></label>
            <input type="range" id="chI" min="10" max="150" step="5" value="100" />
          </div>
          <div class="slider-group">
            <label><span>Rendement réducteur $\\eta_r$</span><span id="chErVal">93 %</span></label>
            <input type="range" id="chEr" min="70" max="99" step="1" value="93" />
          </div>
          <div class="slider-group">
            <label><span>Rendement moteur $\\eta_m$</span><span id="chEmVal">89 %</span></label>
            <input type="range" id="chEm" min="70" max="96" step="1" value="89" />
          </div>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="chCanvas" width="520" height="240"></canvas>
          <div class="sim-readout" id="chReadout"></div>
        </div>
      </div>
    </div>
  `;

  function drawArrow(ctx, x1, y1, x2, y2, color, width = 2.5) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    const ang = Math.atan2(y2 - y1, x2 - x1);
    const hl = 8;
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - hl * Math.cos(ang - 0.35), y2 - hl * Math.sin(ang - 0.35));
    ctx.lineTo(x2 - hl * Math.cos(ang + 0.35), y2 - hl * Math.sin(ang + 0.35));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // --- LABO 1 : Centrifugeuse ---
  const rIn = container.querySelector("#centR");
  const nIn = container.querySelector("#centN");
  const aIn = container.querySelector("#centA");
  const centCanvas = container.querySelector("#centCanvas");
  const centCtx = centCanvas.getContext("2d");
  let theta = 0.4;
  let lastT = performance.now();

  function updateCentUI() {
    const R = parseFloat(rIn.value);
    const N = parseFloat(nIn.value);
    const alpha = parseFloat(aIn.value);
    container.querySelector("#centRVal").textContent = `${R.toFixed(1)} m`;
    container.querySelector("#centNVal").textContent = `${N.toFixed(1)} tr/min`;
    container.querySelector("#centAVal").textContent = `${alpha.toFixed(2)} rad/s²`;

    const w = (2 * Math.PI * N) / 60;
    const V = R * w;
    const an = R * w * w;
    const an_g = an / 9.81;
    const at = R * alpha;
    const at_g = at / 9.81;

    const okN = N <= 22.0;
    const okV = V <= 14.5;
    const okLat = at_g <= 0.101;

    container.querySelector("#centChecks").innerHTML = `
      <div style="padding:8px 10px;border-radius:8px;background:var(--surface);border:1px solid var(--border);line-height:1.55;">
        <strong>Cahier des charges (Ex. 1.30.2.1.2) :</strong><br>
        ${okN ? "✅" : "❌"} $N \\le 22\\text{ tr/min}$ (${N.toFixed(1)})<br>
        ${okV ? "✅" : "❌"} $V \\le 14{,}5\\text{ m/s}$ (${V.toFixed(1)} m/s)<br>
        ${okLat ? "✅" : "❌"} Accél. latérale $\\le 0{,}1g$ (${at_g.toFixed(3)} g)
      </div>
    `;

    container.querySelector("#centReadout").innerHTML = `
      <div class="readout-item"><span>Vitesse $\\omega$</span><strong>${w.toFixed(2)} rad/s</strong><small>${N.toFixed(1)} tr/min</small></div>
      <div class="readout-item"><span>Vitesse $V = R\\omega$</span><strong style="color:#16a34a;">${V.toFixed(1)} m/s</strong><small>Tangente au cercle</small></div>
      <div class="readout-item"><span>Centripète $R\\omega^2$</span><strong style="color:#dc2626;">${an_g.toFixed(2)} g</strong><small>${an.toFixed(1)} m/s² (ventre-dos)</small></div>
      <div class="readout-item"><span>Latérale $R\\ddot{\\theta}$</span><strong style="color:#ea580c;">${at_g.toFixed(3)} g</strong><small>${at.toFixed(2)} m/s²</small></div>
    `;
    if (window.renderMathSafe) {
      window.renderMathSafe(container.querySelector("#centChecks"));
      window.renderMathSafe(container.querySelector("#centReadout"));
    }
  }

  function animateCent(now) {
    if (!document.body.contains(centCanvas)) return;
    const dt = Math.min((now - lastT) / 1000, 0.05);
    lastT = now;

    const R = parseFloat(rIn.value);
    const N = parseFloat(nIn.value);
    const alpha = parseFloat(aIn.value);
    const w = (2 * Math.PI * N) / 60;
    theta += w * dt * 0.55; // léger ralenti visuel pour bien lire les vecteurs

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const W = centCanvas.width, H = centCanvas.height;
    centCtx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2;
    const rPx = 32 + (R / 10) * 95;

    // Cercle trajectoire
    centCtx.strokeStyle = isDark ? "#334155" : "#cbd5e1";
    centCtx.lineWidth = 2;
    centCtx.setLineDash([5, 4]);
    centCtx.beginPath(); centCtx.arc(cx, cy, rPx, 0, Math.PI * 2); centCtx.stroke();
    centCtx.setLineDash([]);

    // Centre O
    centCtx.fillStyle = isDark ? "#e2e8f0" : "#0f172a";
    centCtx.beginPath(); centCtx.arc(cx, cy, 6, 0, Math.PI * 2); centCtx.fill();

    // Nacelle G
    const ux = Math.cos(theta), uy = -Math.sin(theta); // x1 (radial sortant)
    const tx = -Math.sin(theta), ty = -Math.cos(theta); // y1 (tangent sens trigo)
    const gx = cx + rPx * ux, gy = cy + rPx * uy;

    // Bras OG
    centCtx.strokeStyle = "#2563eb";
    centCtx.lineWidth = 4;
    centCtx.beginPath(); centCtx.moveTo(cx, cy); centCtx.lineTo(gx, gy); centCtx.stroke();

    // Vecteur Vitesse (vert, tangent)
    const vLen = Math.min(85, (R * w) * 4.5);
    if (vLen > 4) {
      drawArrow(centCtx, gx, gy, gx + tx * vLen, gy + ty * vLen, "#16a34a", 3);
      centCtx.fillStyle = "#16a34a";
      centCtx.font = "bold 12px sans-serif";
      centCtx.fillText("V", gx + tx * (vLen + 12) - 4, gy + ty * (vLen + 12) + 4);
    }

    // Vecteur Accélération centripète (rouge, vers O)
    const anLen = Math.min(rPx - 8, (R * w * w) * 2.4);
    if (anLen > 4) {
      drawArrow(centCtx, gx, gy, gx - ux * anLen, gy - uy * anLen, "#dc2626", 3.2);
      centCtx.fillStyle = "#dc2626";
      centCtx.font = "bold 11px sans-serif";
      centCtx.fillText("Γn", gx - ux * (anLen * 0.55) + tx * 14, gy - uy * (anLen * 0.55) + ty * 14);
    }

    // Vecteur Accélération tangentielle (orange)
    const atLen = Math.min(60, (R * alpha) * 22);
    if (atLen > 4) {
      drawArrow(centCtx, gx, gy, gx + tx * atLen, gy + ty * atLen, "#ea580c", 2.5);
    }

    // Point G (nacelle)
    centCtx.fillStyle = "#2563eb";
    centCtx.beginPath(); centCtx.arc(gx, gy, 9, 0, Math.PI * 2); centCtx.fill();
    centCtx.strokeStyle = "#fff";
    centCtx.lineWidth = 2;
    centCtx.stroke();

    requestAnimationFrame(animateCent);
  }

  rIn.addEventListener("input", updateCentUI);
  nIn.addEventListener("input", updateCentUI);
  aIn.addEventListener("input", updateCentUI);
  container.querySelector("#centPreset2g").onclick = () => { rIn.value = 6.8; nIn.value = 16.2; aIn.value = 0.14; updateCentUI(); };
  container.querySelector("#centPreset3g").onclick = () => { rIn.value = 6.8; nIn.value = 19.9; aIn.value = 0.14; updateCentUI(); };
  updateCentUI();
  requestAnimationFrame(animateCent);

  // --- LABO 2 : Chaîne de puissance ---
  const csIn = container.querySelector("#chCs");
  const nsIn = container.querySelector("#chNs");
  const iIn = container.querySelector("#chI");
  const erIn = container.querySelector("#chEr");
  const emIn = container.querySelector("#chEm");
  const chCanvas = container.querySelector("#chCanvas");
  const chCtx = chCanvas.getContext("2d");

  function updateChain() {
    const Cs = parseFloat(csIn.value);
    const Ns = parseFloat(nsIn.value);
    const i = parseFloat(iIn.value);
    const er = parseFloat(erIn.value) / 100;
    const em = parseFloat(emIn.value) / 100;

    container.querySelector("#chCsVal").textContent = `${Cs} N·m`;
    container.querySelector("#chNsVal").textContent = `${Ns} tr/min`;
    container.querySelector("#chIVal").textContent = `${i}`;
    container.querySelector("#chErVal").textContent = `${Math.round(er * 100)} %`;
    container.querySelector("#chEmVal").textContent = `${Math.round(em * 100)} %`;

    const ws = (2 * Math.PI * Ns) / 60;
    const Pu = Cs * ws; // W
    const Pm = Pu / er; // W (sortie moteur)
    const Pabs = Pm / em; // W (élec absorbée)
    const Nm = Ns * i;
    const wm = ws * i;
    const Cm = Pm / wm;
    const eg = er * em;

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const W = chCanvas.width, H = chCanvas.height;
    chCtx.clearRect(0, 0, W, H);
    const txt = isDark ? "#f1f5f9" : "#0f172a";
    const mut = isDark ? "#94a3b8" : "#475569";

    function box(x, y, w, h, title, sub1, sub2, border, bg) {
      chCtx.fillStyle = bg;
      chCtx.strokeStyle = border;
      chCtx.lineWidth = 2;
      chCtx.beginPath();
      chCtx.roundRect(x, y, w, h, 8);
      chCtx.fill();
      chCtx.stroke();
      chCtx.fillStyle = txt;
      chCtx.font = "bold 12px sans-serif";
      chCtx.textAlign = "center";
      chCtx.fillText(title, x + w / 2, y + 22);
      chCtx.fillStyle = border;
      chCtx.font = "bold 11.5px sans-serif";
      chCtx.fillText(sub1, x + w / 2, y + 44);
      chCtx.fillStyle = mut;
      chCtx.font = "10.5px sans-serif";
      chCtx.fillText(sub2, x + w / 2, y + 62);
    }

    // Blocs
    box(14, 52, 128, 76, "1. Moteur", `P_abs = ${(Pabs/1000).toFixed(2)} kW`, `η_m = ${Math.round(em*100)}%`, "#2563eb", "rgba(37,99,235,0.10)");
    box(194, 52, 134, 76, "2. Réducteur", `i = ${i} • η_r = ${Math.round(er*100)}%`, `P_m = ${(Pm/1000).toFixed(2)} kW`, "#d97706", "rgba(245,158,11,0.10)");
    box(380, 52, 128, 76, "3. Charge utile", `P_u = ${(Pu/1000).toFixed(2)} kW`, `${Cs} N·m @ ${Ns} tr/m`, "#16a34a", "rgba(22,163,74,0.10)");

    // Flèches flux
    drawArrow(chCtx, 142, 90, 192, 90, "#2563eb", 2.8);
    drawArrow(chCtx, 328, 90, 378, 90, "#16a34a", 2.8);

    // Pertes vers le bas
    const lossM = (Pabs - Pm) / 1000;
    const lossR = (Pm - Pu) / 1000;
    drawArrow(chCtx, 78, 128, 78, 174, "#dc2626", 2);
    drawArrow(chCtx, 261, 128, 261, 174, "#dc2626", 2);
    chCtx.fillStyle = "#dc2626";
    chCtx.font = "bold 11px sans-serif";
    chCtx.textAlign = "center";
    chCtx.fillText(`Pertes : −${lossM.toFixed(2)} kW`, 78, 192);
    chCtx.fillText(`Pertes : −${lossR.toFixed(2)} kW`, 261, 192);

    chCtx.fillStyle = mut;
    chCtx.font = "11px sans-serif";
    chCtx.fillText(`η_global = ${(eg*100).toFixed(1)}%   •   P_u = ${(Pu/1000).toFixed(2)} kW   /   P_abs = ${(Pabs/1000).toFixed(2)} kW`, W / 2, 224);

    container.querySelector("#chReadout").innerHTML = `
      <div class="readout-item"><span>Vitesse moteur $N_m$</span><strong>${Nm.toFixed(0)} tr/min</strong><small>${wm.toFixed(1)} rad/s ($i\\times N_s$)</small></div>
      <div class="readout-item"><span>Couple moteur $C_m$</span><strong style="color:#2563eb;">${Cm.toFixed(1)} N·m</strong><small>$C_s / (i\\cdot\\eta_r)$</small></div>
      <div class="readout-item"><span>Puissance arbre $P_m$</span><strong style="color:#d97706;">${(Pm/1000).toFixed(2)} kW</strong><small>$P_u / \\eta_r$</small></div>
      <div class="readout-item"><span>Puissance élec. $P_{\\text{abs}}$</span><strong style="color:#dc2626;">${(Pabs/1000).toFixed(2)} kW</strong><small>$P_u / \\eta_{\\text{global}}$</small></div>
    `;
    if (window.renderMathSafe) window.renderMathSafe(container.querySelector("#chReadout"));
  }

  [csIn, nsIn, iIn, erIn, emIn].forEach((el) => el.addEventListener("input", updateChain));
  updateChain();
};


/* ==========================================================================
   Simulateurs Électricité (window.AGREG_SIMS.elec)
   Labo 1 : Courbe Couple-Vitesse d'une Machine Asynchrone (Modèle E1 2026)
   Labo 2 : Triangle des puissances & Couplage Triphasé (Étoile / Triangle)
   ========================================================================== */
window.AGREG_SIMS.elec = function renderElecSimulators(container) {
  container.innerHTML = `
    <!-- LABO 1 : SIMULATEUR MAS -->
    <div class="card">
      <h3 style="margin-top:0;">⚡ Labo 1 — Courbe Couple-Vitesse d'une Machine Asynchrone (Modèle E1 2026)</h3>
      <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;">
        Fais varier la résistance rotorique $R$, la réactance $X$, la fréquence $f$ (en mode variateur $U/f = \\text{cte}$ ou libre) et le couple résistant $C_r$ pour voir en direct le <strong>point de fonctionnement</strong>, $C_{\\max}$ (indépendant de $R$ !) et $C_d$.
      </p>
      <div class="sim-grid">
        <div class="sim-controls">
          <div class="slider-group">
            <label><span>Fréquence $f$ (variateur $U/f = \\text{cte}$)</span><span id="masFVal">50 Hz</span></label>
            <input type="range" id="masF" min="15" max="60" step="1" value="50" />
          </div>
          <div class="slider-group">
            <label><span>Paires de pôles $p$</span><span id="masPVal">2 (4 pôles)</span></label>
            <select id="masP" class="drill-input" style="min-width:100%;padding:7px;">
              <option value="1">p = 1 (2 pôles → 3000 tr/min @ 50Hz)</option>
              <option value="2" selected>p = 2 (4 pôles → 1500 tr/min @ 50Hz)</option>
              <option value="3">p = 3 (6 pôles → 1000 tr/min @ 50Hz)</option>
            </select>
          </div>
          <div class="slider-group">
            <label><span>Résistance rotorique $R$</span><span id="masRVal">0.56 Ω</span></label>
            <input type="range" id="masR" min="0.20" max="3.00" step="0.04" value="0.56" />
          </div>
          <div class="slider-group">
            <label><span>Réactance nominale $X_{50}$</span><span id="masXVal">2.30 Ω</span></label>
            <input type="range" id="masX" min="1.20" max="4.50" step="0.05" value="2.30" />
          </div>
          <div class="slider-group">
            <label><span>Couple résistant charge $C_r$</span><span id="masCrVal">86 N·m</span></label>
            <input type="range" id="masCr" min="10" max="250" step="2" value="86" />
          </div>
          <button type="button" class="btn-outline btn-sm" id="masReset2026" style="width:100%;">↺ Paramètres LuneXplorer (E1 2026)</button>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="masCanvas" width="520" height="300"></canvas>
          <div class="sim-readout" id="masReadout"></div>
        </div>
      </div>
    </div>

    <!-- LABO 2 : TRIPHASÉ & TRIANGLE DES PUISSANCES -->
    <div class="card">
      <h3 style="margin-top:0;">🔺 Labo 2 — Triphasé (Étoile / Triangle) & Triangle des puissances</h3>
      <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;">
        Compare le couplage <strong>Étoile ($Y$)</strong> et <strong>Triangle ($\\Delta$)</strong> sur un réseau $400\\text{ V}$ entre phases et observe l'effet du facteur de puissance $\\cos\\varphi$ sur $P$, $Q$ et $S$.
      </p>
      <div class="sim-grid">
        <div class="sim-controls">
          <div class="slider-group">
            <label><span>Couplage du récepteur</span><span id="triCoupVal">Étoile (Y)</span></label>
            <select id="triCoup" class="drill-input" style="min-width:100%;padding:7px;">
              <option value="Y" selected>Étoile (Y) — Moteur 230/400 V</option>
              <option value="D">Triangle (Δ) — Moteur 400/690 V</option>
            </select>
          </div>
          <div class="slider-group">
            <label><span>Courant de ligne $I$</span><span id="triIVal">27.2 A</span></label>
            <input type="range" id="triI" min="5" max="60" step="0.5" value="27.2" />
          </div>
          <div class="slider-group">
            <label><span>Facteur de puissance $\\cos\\varphi$</span><span id="triCosVal">0.80</span></label>
            <input type="range" id="triCos" min="0.40" max="1.00" step="0.01" value="0.80" />
          </div>
          <div class="box-method" style="margin:10px 0 0;padding:10px 12px;font-size:0.8rem;">
            <strong>À observer :</strong><br>
            Changer Étoile ↔ Triangle change la tension et le courant <em>dans chaque bobine</em>, mais vu du réseau, $P = \\sqrt{3}\\,U\\,I\\cos\\varphi$ reste identique pour un même $(U, I, \\cos\\varphi)$ !
          </div>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="triCanvas" width="520" height="270"></canvas>
          <div class="sim-readout" id="triReadout"></div>
        </div>
      </div>
    </div>
  `;

  // --- LABO 1 : Simulateur MAS ---
  const fIn = container.querySelector("#masF");
  const pSel = container.querySelector("#masP");
  const rIn = container.querySelector("#masR");
  const xIn = container.querySelector("#masX");
  const crIn = container.querySelector("#masCr");
  const masCanvas = container.querySelector("#masCanvas");
  const masCtx = masCanvas.getContext("2d");

  function updateMas() {
    const f = parseFloat(fIn.value);
    const p = parseInt(pSel.value, 10);
    const R = parseFloat(rIn.value);
    const X50 = parseFloat(xIn.value);
    const Cr = parseFloat(crIn.value);

    container.querySelector("#masFVal").textContent = `${f} Hz`;
    container.querySelector("#masPVal").textContent = `${p} (${2 * p} pôles)`;
    container.querySelector("#masRVal").textContent = `${R.toFixed(2)} Ω`;
    container.querySelector("#masXVal").textContent = `${X50.toFixed(2)} Ω`;
    container.querySelector("#masCrVal").textContent = `${Cr} N·m`;

    // Loi U/f = cte jusqu'à 50 Hz, plafonné à V = 230 V au-delà
    const V = f <= 50 ? 230 * (f / 50) : 230;
    const w = 2 * Math.PI * f;
    const L = X50 / (2 * Math.PI * 50);
    const X = L * w;
    const ns = (60 * f) / p;

    function torqueAtG(g) {
      if (g <= 1e-6) return 0;
      return ((3 * p * V * V) / w) * ((R * g) / (R * R + (X * g) * (X * g)));
    }

    const gMax = R / X;
    const nCmax = ns * (1 - gMax);
    const Cmax = (3 * p * V * V) / (2 * w * X);
    const Cd = torqueAtG(1);

    // Recherche point de fonctionnement stable (sur la branche droite : g < gMax)
    let nOp = null;
    let gOp = null;
    if (Cr <= Cmax) {
      // Dichotomie sur g in [0, min(1, gMax)]
      let lo = 0, hi = Math.min(1, gMax);
      for (let k = 0; k < 35; k++) {
        const mid = (lo + hi) / 2;
        if (torqueAtG(mid) < Cr) lo = mid;
        else hi = mid;
      }
      gOp = (lo + hi) / 2;
      nOp = ns * (1 - gOp);
    }

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const W = masCanvas.width, H = masCanvas.height;
    masCtx.clearRect(0, 0, W, H);

    const padL = 52, padR = 20, padT = 24, padB = 38;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const nMaxAxis = Math.max(1800, Math.ceil((ns * 1.1) / 300) * 300);
    const cMaxAxis = Math.max(260, Math.ceil((Cmax * 1.18) / 50) * 50);

    const toX = (n) => padL + (n / nMaxAxis) * plotW;
    const toY = (c) => padT + plotH - (c / cMaxAxis) * plotH;

    // Grid
    masCtx.strokeStyle = isDark ? "#1f2937" : "#e2e8f0";
    masCtx.lineWidth = 1;
    for (let c = 0; c <= cMaxAxis; c += 50) {
      masCtx.beginPath(); masCtx.moveTo(padL, toY(c)); masCtx.lineTo(W - padR, toY(c)); masCtx.stroke();
    }
    const nStep = nMaxAxis > 2200 ? 500 : 300;
    for (let n = 0; n <= nMaxAxis; n += nStep) {
      masCtx.beginPath(); masCtx.moveTo(toX(n), padT); masCtx.lineTo(toX(n), H - padB); masCtx.stroke();
    }

    // Axes
    masCtx.strokeStyle = isDark ? "#94a3b8" : "#334155";
    masCtx.lineWidth = 1.8;
    masCtx.beginPath();
    masCtx.moveTo(padL, padT); masCtx.lineTo(padL, H - padB); masCtx.lineTo(W - padR, H - padB);
    masCtx.stroke();

    masCtx.fillStyle = isDark ? "#cbd5e1" : "#334155";
    masCtx.font = "11px sans-serif";
    masCtx.fillText("C (N·m)", 6, padT + 4);
    masCtx.fillText("Vitesse n (tr/min)", W - 108, H - 8);
    for (let n = 0; n <= nMaxAxis; n += nStep) masCtx.fillText(`${n}`, toX(n) - 10, H - 22);
    for (let c = 0; c <= cMaxAxis; c += Math.max(50, Math.round(cMaxAxis / 5 / 50) * 50)) {
      masCtx.fillText(`${c}`, 12, toY(c) + 4);
    }

    // Droite Cr (charge)
    masCtx.strokeStyle = "#dc2626";
    masCtx.setLineDash([6, 4]);
    masCtx.lineWidth = 1.8;
    masCtx.beginPath(); masCtx.moveTo(padL, toY(Cr)); masCtx.lineTo(W - padR, toY(Cr)); masCtx.stroke();
    masCtx.setLineDash([]);
    masCtx.fillStyle = "#dc2626";
    masCtx.font = "bold 11px sans-serif";
    masCtx.fillText(`Cr = ${Cr} N·m`, padL + 8, toY(Cr) - 6);

    // Courbe C(n) complète
    masCtx.strokeStyle = "#2563eb";
    masCtx.lineWidth = 3;
    masCtx.beginPath();
    const Npts = 240;
    for (let k = 0; k <= Npts; k++) {
      const n = (k / Npts) * ns;
      const g = (ns - n) / ns;
      const c = torqueAtG(g);
      const px = toX(n), py = toY(Math.min(c, cMaxAxis));
      if (k === 0) masCtx.moveTo(px, py);
      else masCtx.lineTo(px, py);
    }
    masCtx.stroke();

    // Zone utile stable surlignée en vert (de nCmax à ns)
    if (nCmax >= 0) {
      masCtx.strokeStyle = "#16a34a";
      masCtx.lineWidth = 4;
      masCtx.beginPath();
      for (let k = 0; k <= 80; k++) {
        const n = nCmax + (k / 80) * (ns - nCmax);
        const g = (ns - n) / ns;
        const c = torqueAtG(g);
        const px = toX(n), py = toY(Math.min(c, cMaxAxis));
        if (k === 0) masCtx.moveTo(px, py);
        else masCtx.lineTo(px, py);
      }
      masCtx.stroke();
    }

    // Marqueurs Cd, Cmax, ns, Point de fonctionnement
    // Cd
    masCtx.fillStyle = "#d97706";
    masCtx.beginPath(); masCtx.arc(toX(0), toY(Math.min(Cd, cMaxAxis)), 5, 0, Math.PI * 2); masCtx.fill();
    // Cmax
    if (nCmax >= 0) {
      masCtx.fillStyle = "#dc2626";
      masCtx.beginPath(); masCtx.arc(toX(nCmax), toY(Math.min(Cmax, cMaxAxis)), 5, 0, Math.PI * 2); masCtx.fill();
      masCtx.fillText(`Cmax=${Cmax.toFixed(0)}`, toX(nCmax) - 24, toY(Math.min(Cmax, cMaxAxis)) - 9);
    }
    // Point de fonctionnement
    if (nOp !== null) {
      masCtx.fillStyle = "#16a34a";
      masCtx.beginPath(); masCtx.arc(toX(nOp), toY(Cr), 6.5, 0, Math.PI * 2); masCtx.fill();
      masCtx.strokeStyle = "#fff"; masCtx.lineWidth = 2; masCtx.stroke();
      masCtx.fillStyle = "#16a34a";
      masCtx.fillText(`M (${nOp.toFixed(0)} tr/m)`, toX(nOp) - 35, toY(Cr) - 10);
    }

    container.querySelector("#masReadout").innerHTML = `
      <div class="readout-item"><span>Synchronisme $n_s$</span><strong>${ns.toFixed(0)} tr/min</strong><small>$V = ${V.toFixed(0)}\\text{ V}$ (${f} Hz)</small></div>
      <div class="readout-item"><span>Couple max $C_{\\max}$</span><strong style="color:#dc2626;">${Cmax.toFixed(1)} N·m</strong><small>à $g = R/X = ${(gMax * 100).toFixed(1)}\\,\\%$</small></div>
      <div class="readout-item"><span>Démarrage $C_d$</span><strong style="color:#d97706;">${Cd.toFixed(1)} N·m</strong><small>à $n = 0$ ($g = 1$)</small></div>
      <div class="readout-item"><span>Point stable $M$</span><strong style="color:${nOp !== null ? "#16a34a" : "#dc2626"};">${nOp !== null ? nOp.toFixed(0) + " tr/min" : "Décrochage !"}</strong><small>${nOp !== null ? "g = " + (gOp * 100).toFixed(2) + " %" : "Cr > Cmax"}</small></div>
    `;
    if (window.renderMathSafe) window.renderMathSafe(container.querySelector("#masReadout"));
  }

  [fIn, pSel, rIn, xIn, crIn].forEach((el) => el.addEventListener("input", updateMas));
  pSel.addEventListener("change", updateMas);
  container.querySelector("#masReset2026").onclick = () => {
    fIn.value = 50; pSel.value = "2"; rIn.value = 0.56; xIn.value = 2.30; crIn.value = 86;
    updateMas();
  };
  updateMas();

  // --- LABO 2 : Triphasé & Triangle des puissances ---
  const coupSel = container.querySelector("#triCoup");
  const iIn = container.querySelector("#triI");
  const cosIn = container.querySelector("#triCos");
  const triCanvas = container.querySelector("#triCanvas");
  const triCtx = triCanvas.getContext("2d");

  function updateTri() {
    const coup = coupSel.value;
    const I = parseFloat(iIn.value);
    const cosphi = parseFloat(cosIn.value);
    const phi = Math.acos(cosphi);
    const sinphi = Math.sin(phi);
    const U = 400;

    container.querySelector("#triCoupVal").textContent = coup === "Y" ? "Étoile (Y)" : "Triangle (Δ)";
    container.querySelector("#triIVal").textContent = `${I.toFixed(1)} A`;
    container.querySelector("#triCosVal").textContent = cosphi.toFixed(2);

    const S = (Math.sqrt(3) * U * I) / 1000; // kVA
    const P = S * cosphi; // kW
    const Q = S * sinphi; // kvar
    const Vbob = coup === "Y" ? U / Math.sqrt(3) : U;
    const Jbob = coup === "Y" ? I : I / Math.sqrt(3);

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const W = triCanvas.width, H = triCanvas.height;
    triCtx.clearRect(0, 0, W, H);
    const txt = isDark ? "#f1f5f9" : "#0f172a";
    const mut = isDark ? "#94a3b8" : "#475569";

    // Gauche : schéma du couplage actif
    triCtx.fillStyle = isDark ? "rgba(37,99,235,0.10)" : "rgba(37,99,235,0.05)";
    triCtx.strokeStyle = isDark ? "#334155" : "#cbd5e1";
    triCtx.lineWidth = 1.5;
    triCtx.beginPath(); triCtx.roundRect(12, 16, 200, 236, 10); triCtx.fill(); triCtx.stroke();

    triCtx.fillStyle = "#2563eb";
    triCtx.font = "bold 13px sans-serif";
    triCtx.textAlign = "center";
    triCtx.fillText(coup === "Y" ? "Couplage ÉTOILE (Y)" : "Couplage TRIANGLE (Δ)", 112, 38);

    if (coup === "Y") {
      const cx0 = 112, cy0 = 128;
      triCtx.strokeStyle = "#2563eb"; triCtx.lineWidth = 3;
      triCtx.beginPath();
      triCtx.moveTo(cx0, cy0); triCtx.lineTo(cx0, cy0 - 60);
      triCtx.moveTo(cx0, cy0); triCtx.lineTo(cx0 - 52, cy0 + 36);
      triCtx.moveTo(cx0, cy0); triCtx.lineTo(cx0 + 52, cy0 + 36);
      triCtx.stroke();
      triCtx.fillStyle = txt; triCtx.beginPath(); triCtx.arc(cx0, cy0, 4.5, 0, Math.PI * 2); triCtx.fill();
      triCtx.fillStyle = "#16a34a"; triCtx.font = "bold 12px sans-serif";
      triCtx.fillText("V_bob = 230 V", 112, 204);
      triCtx.fillStyle = mut; triCtx.font = "11.5px sans-serif";
      triCtx.fillText(`J_bob = I = ${Jbob.toFixed(1)} A`, 112, 224);
    } else {
      triCtx.strokeStyle = "#d97706"; triCtx.lineWidth = 3;
      triCtx.beginPath();
      triCtx.moveTo(112, 66); triCtx.lineTo(58, 160); triCtx.lineTo(166, 160); triCtx.closePath();
      triCtx.stroke();
      triCtx.fillStyle = "#dc2626"; triCtx.font = "bold 12px sans-serif";
      triCtx.fillText("V_bob = U = 400 V", 112, 204);
      triCtx.fillStyle = mut; triCtx.font = "11.5px sans-serif";
      triCtx.fillText(`J_bob = I/√3 = ${Jbob.toFixed(1)} A`, 112, 224);
    }

    // Droite : Triangle des puissances dynamique
    const ox = 248, oy = 216;
    const maxLen = 225;
    const scale = maxLen / Math.max(42, S);
    const pLen = P * scale;
    const qLen = Q * scale;

    triCtx.fillStyle = "rgba(37,99,235,0.12)";
    triCtx.strokeStyle = "#2563eb";
    triCtx.lineWidth = 2.5;
    triCtx.beginPath();
    triCtx.moveTo(ox, oy);
    triCtx.lineTo(ox + pLen, oy);
    triCtx.lineTo(ox + pLen, oy - qLen);
    triCtx.closePath();
    triCtx.fill();
    triCtx.stroke();

    // P (vert)
    triCtx.strokeStyle = "#16a34a"; triCtx.lineWidth = 4;
    triCtx.beginPath(); triCtx.moveTo(ox, oy); triCtx.lineTo(ox + pLen, oy); triCtx.stroke();
    // Q (orange)
    triCtx.strokeStyle = "#d97706"; triCtx.lineWidth = 4;
    triCtx.beginPath(); triCtx.moveTo(ox + pLen, oy); triCtx.lineTo(ox + pLen, oy - qLen); triCtx.stroke();

    triCtx.textAlign = "center";
    triCtx.fillStyle = "#16a34a"; triCtx.font = "bold 12px sans-serif";
    triCtx.fillText(`P = ${P.toFixed(1)} kW`, ox + pLen / 2, oy + 20);
    triCtx.fillStyle = "#d97706";
    triCtx.textAlign = "left";
    triCtx.fillText(`Q = ${Q.toFixed(1)} kvar`, ox + pLen + 6, oy - qLen / 2 + 4);
    triCtx.fillStyle = "#2563eb";
    triCtx.textAlign = "center";
    triCtx.fillText(`S = ${S.toFixed(1)} kVA`, ox + pLen / 2 - 14, oy - qLen / 2 - 12);
    triCtx.fillStyle = "#dc2626"; triCtx.font = "bold 11px sans-serif";
    triCtx.fillText(`φ = ${(phi * 180 / Math.PI).toFixed(1)}°`, ox + 36, oy - 8);

    container.querySelector("#triReadout").innerHTML = `
      <div class="readout-item"><span>Tension bobine</span><strong style="color:#2563eb;">${Vbob.toFixed(0)} V</strong><small>Réseau $U = 400\\text{ V}$</small></div>
      <div class="readout-item"><span>Courant bobine $J$</span><strong>${Jbob.toFixed(1)} A</strong><small>Ligne $I = ${I.toFixed(1)}\\text{ A}$</small></div>
      <div class="readout-item"><span>Active $P$</span><strong style="color:#16a34a;">${P.toFixed(2)} kW</strong><small>$\\sqrt{3}UI\\cos\\varphi$</small></div>
      <div class="readout-item"><span>Réactive $Q$ / App. $S$</span><strong style="color:#d97706;">${Q.toFixed(1)} kvar</strong><small>$S = ${S.toFixed(1)}\\text{ kVA}$</small></div>
    `;
    if (window.renderMathSafe) window.renderMathSafe(container.querySelector("#triReadout"));
  }

  coupSel.addEventListener("change", updateTri);
  iIn.addEventListener("input", updateTri);
  cosIn.addEventListener("input", updateTri);
  updateTri();
};


/* ==========================================================================
   Simulateurs Asservissement (window.AGREG_SIMS.asserv)
   Labo 1 : Boucle fermée & Correcteur PID interactif (avec perturbation)
   Labo 2 : Diagramme de Bode interactif (Gain dB, Phase ° & Marge de phase)
   ========================================================================== */
window.AGREG_SIMS.asserv = function renderAsservSimulators(container) {
  container.innerHTML = `
    <!-- LABO 1 : SIMULATEUR PID EN BOUCLE FERMÉE -->
    <div class="card">
      <h3 style="margin-top:0;">🎛️ Labo 1 — Régulateur PID en boucle fermée (Effet de P, I, D & Perturbation)</h3>
      <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;">
        Commande un procédé du 2nd ordre ($H(p) = \\frac{1}{1 + 1{,}2p + 0{,}6p^2}$) soumis à un échelon de consigne $E_0 = 1{,}0$ puis à une <strong>perturbation constante</strong> à $t = 8\\text{ s}$. Teste P seul, puis PI, puis PID !
      </p>
      <div class="sim-grid">
        <div class="sim-controls">
          <div class="slider-group">
            <label><span>Gain Proportionnel $K_p$</span><span id="pidKpVal">2.0</span></label>
            <input type="range" id="pidKp" min="0.2" max="10.0" step="0.2" value="2.0" />
          </div>
          <div class="slider-group">
            <label><span>Gain Intégral $K_i$</span><span id="pidKiVal">0.0</span></label>
            <input type="range" id="pidKi" min="0.0" max="6.0" step="0.1" value="0.0" />
          </div>
          <div class="slider-group">
            <label><span>Gain Dérivé $K_d$</span><span id="pidKdVal">0.0</span></label>
            <input type="range" id="pidKd" min="0.0" max="4.0" step="0.1" value="0.0" />
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <button type="button" class="btn-secondary btn-xs" id="pidPresetP" style="flex:1;">P seul</button>
            <button type="button" class="btn-secondary btn-xs" id="pidPresetPI" style="flex:1;">PI</button>
            <button type="button" class="btn-primary btn-xs" id="pidPresetPID" style="flex:1;">PID réglé</button>
          </div>
          <div class="box-method" style="margin:8px 0 0;padding:10px 12px;font-size:0.79rem;">
            <strong>Expérience à faire :</strong><br>
            1) En <strong>P seul</strong> : il reste une erreur statique et la perturbation à $t=8\\text{ s}$ dévie la sortie.<br>
            2) En <strong>PI</strong> : l'erreur tombe à 0 et la perturbation est rejetée !<br>
            3) En <strong>PID</strong> : le terme $D$ calme net le dépassement !
          </div>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="pidCanvas" width="520" height="295"></canvas>
          <div class="sim-readout" id="pidReadout"></div>
        </div>
      </div>
    </div>

    <!-- LABO 2 : DIAGRAMME DE BODE INTERACTIF -->
    <div class="card">
      <h3 style="margin-top:0;">📊 Labo 2 — Diagramme de Bode interactif (Gain dB, Phase & Marge de phase $M_\\varphi$)</h3>
      <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;">
        Visualise le lien direct entre fonction de transfert, pulsation de cassure $\\omega_0$, pentes asymptotiques ($-20$ / $-40\\text{ dB/déc}$) et <strong>marge de phase $M_\\varphi$</strong> (en vert).
      </p>
      <div class="sim-grid">
        <div class="sim-controls">
          <div class="slider-group">
            <label><span>Type de FTBO $T(p)$</span></label>
            <select id="bodeType" class="drill-input" style="min-width:100%;padding:7px;">
              <option value="ord1">1er ordre : K / (1 + p/ω₀)</option>
              <option value="ord2">2nd ordre : K / (1 + 2ξp/ω₀ + p²/ω₀²)</option>
              <option value="int1" selected>Intégrateur + 1er ordre : K / [p(1 + p/ω₀)]</option>
            </select>
          </div>
          <div class="slider-group">
            <label><span>Gain $K$</span><span id="bodeKVal">8.0</span></label>
            <input type="range" id="bodeK" min="0.5" max="40" step="0.5" value="8.0" />
          </div>
          <div class="slider-group">
            <label><span>Pulsation cassure $\\omega_0$</span><span id="bodeW0Val">10 rad/s</span></label>
            <input type="range" id="bodeW0" min="1" max="50" step="1" value="10" />
          </div>
          <div class="slider-group" id="bodeXiWrap" style="display:none;">
            <label><span>Amortissement $\\xi$</span><span id="bodeXiVal">0.35</span></label>
            <input type="range" id="bodeXi" min="0.10" max="1.50" step="0.05" value="0.35" />
          </div>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="bodeCanvas" width="520" height="320"></canvas>
          <div class="sim-readout" id="bodeReadout"></div>
        </div>
      </div>
    </div>
  `;

  // ========================================================================
  // LABO 1 : Simulateur PID (intégration RK4 sur 16 s)
  // Procédé : 0.6 y'' + 1.2 y' + y = u + d(t)  avec d(t) = -0.35 pour t >= 8s
  // ========================================================================
  const kpIn = container.querySelector("#pidKp");
  const kiIn = container.querySelector("#pidKi");
  const kdIn = container.querySelector("#pidKd");
  const pidCanvas = container.querySelector("#pidCanvas");
  const pidCtx = pidCanvas.getContext("2d");

  function updatePid() {
    const Kp = parseFloat(kpIn.value);
    const Ki = parseFloat(kiIn.value);
    const Kd = parseFloat(kdIn.value);
    container.querySelector("#pidKpVal").textContent = Kp.toFixed(1);
    container.querySelector("#pidKiVal").textContent = Ki.toFixed(1);
    container.querySelector("#pidKdVal").textContent = Kd.toFixed(1);

    const dt = 0.01;
    const tMax = 16.0;
    const N = Math.floor(tMax / dt);
    const pts = [];
    let y = 0, dy = 0, integ = 0, prevErr = 1;
    let yMax = 0, y8 = 0, t5 = 0;

    for (let k = 0; k <= N; k++) {
      const t = k * dt;
      const ref = 1.0;
      const err = ref - y;
      const derr = k === 0 ? 0 : (err - prevErr) / dt;
      integ += err * dt;
      prevErr = err;

      // Commande PID (avec saturation réaliste +-25)
      let u = Kp * err + Ki * integ + Kd * derr;
      if (u > 25) u = 25;
      if (u < -25) u = -25;

      const dist = t >= 8.0 ? -0.40 : 0.0;
      // 0.6 y'' + 1.2 y' + y = u + dist
      const ddy = (u + dist - 1.2 * dy - y) / 0.6;
      dy += ddy * dt;
      y += dy * dt;

      if (t < 8.0) {
        if (y > yMax) yMax = y;
        y8 = y;
      }
      if (k % 2 === 0) pts.push({ t, y });
    }

    // Estimation t5% sur [0, 8s] autour de y8
    t5 = 0;
    for (let k = 0; k < pts.length; k++) {
      if (pts[k].t >= 8.0) break;
      if (Math.abs(pts[k].y - y8) > 0.05 * Math.max(0.2, Math.abs(y8))) t5 = pts[k].t;
    }

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const W = pidCanvas.width, H = pidCanvas.height;
    pidCtx.clearRect(0, 0, W, H);
    const padL = 44, padR = 16, padT = 22, padB = 34;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const yAxisMax = 1.8;

    const toX = (t) => padL + (t / tMax) * plotW;
    const toY = (v) => padT + plotH - (Math.max(-0.2, Math.min(yAxisMax, v)) / yAxisMax) * plotH;

    // Grid
    pidCtx.strokeStyle = isDark ? "#1f2937" : "#e2e8f0";
    pidCtx.lineWidth = 1;
    for (let t = 0; t <= tMax; t += 2) {
      pidCtx.beginPath(); pidCtx.moveTo(toX(t), padT); pidCtx.lineTo(toX(t), H - padB); pidCtx.stroke();
    }
    for (let v = 0; v <= 1.6; v += 0.2) {
      pidCtx.beginPath(); pidCtx.moveTo(padL, toY(v)); pidCtx.lineTo(W - padR, toY(v)); pidCtx.stroke();
    }

    // Bande +-5% autour de la consigne 1.0
    pidCtx.fillStyle = "rgba(22, 163, 74, 0.10)";
    pidCtx.fillRect(padL, toY(1.05), plotW, toY(0.95) - toY(1.05));

    // Ligne consigne E0 = 1.0
    pidCtx.strokeStyle = "#16a34a";
    pidCtx.setLineDash([6, 4]);
    pidCtx.lineWidth = 1.6;
    pidCtx.beginPath(); pidCtx.moveTo(padL, toY(1)); pidCtx.lineTo(W - padR, toY(1)); pidCtx.stroke();

    // Ligne perturbation à t = 8 s
    pidCtx.strokeStyle = "#dc2626";
    pidCtx.beginPath(); pidCtx.moveTo(toX(8), padT); pidCtx.lineTo(toX(8), H - padB); pidCtx.stroke();
    pidCtx.setLineDash([]);
    pidCtx.fillStyle = "#dc2626";
    pidCtx.font = "bold 10.5px sans-serif";
    pidCtx.fillText("Perturbation (t=8s)", toX(8) + 6, padT + 14);

    // Axes
    pidCtx.strokeStyle = isDark ? "#94a3b8" : "#334155";
    pidCtx.lineWidth = 1.8;
    pidCtx.beginPath();
    pidCtx.moveTo(padL, padT); pidCtx.lineTo(padL, H - padB); pidCtx.lineTo(W - padR, H - padB);
    pidCtx.stroke();

    pidCtx.fillStyle = isDark ? "#cbd5e1" : "#334155";
    pidCtx.font = "11px sans-serif";
    pidCtx.fillText("s(t)", 8, padT + 4);
    pidCtx.fillText("1.0", 16, toY(1) + 4);
    pidCtx.fillText("0", 26, toY(0) + 4);
    for (let t = 0; t <= tMax; t += 4) pidCtx.fillText(`${t}s`, toX(t) - 6, H - 16);

    // Courbe sortie y(t)
    pidCtx.strokeStyle = "#2563eb";
    pidCtx.lineWidth = 2.8;
    pidCtx.beginPath();
    pts.forEach((p, idx) => {
      const px = toX(p.t), py = toY(p.y);
      if (idx === 0) pidCtx.moveTo(px, py);
      else pidCtx.lineTo(px, py);
    });
    pidCtx.stroke();

    const errStatPct = Math.abs(1 - y8) * 100;
    const dPct = y8 > 0.05 ? Math.max(0, ((yMax - y8) / y8) * 100) : 0;
    const yEnd = pts[pts.length - 1].y;
    const distErrPct = Math.abs(1 - yEnd) * 100;

    container.querySelector("#pidReadout").innerHTML = `
      <div class="readout-item"><span>Erreur statique $\\varepsilon_s$</span><strong style="color:${errStatPct < 1 ? "#16a34a" : "#dc2626"};">${errStatPct.toFixed(1)} %</strong><small>${Ki > 0 ? "Annulée par I !" : "Non nulle (P seul)"}</small></div>
      <div class="readout-item"><span>Dépassement $D\\%$</span><strong style="color:${dPct <= 10 ? "#16a34a" : "#d97706"};">${dPct.toFixed(1)} %</strong><small>Pic $s_{\\max} = ${yMax.toFixed(2)}$</small></div>
      <div class="readout-item"><span>Rapidité $t_{5\\%}$</span><strong>${t5 < 7.9 ? t5.toFixed(2) + " s" : "> 8 s"}</strong><small>Avant perturbation</small></div>
      <div class="readout-item"><span>Après perturbation</span><strong style="color:${distErrPct < 2 ? "#16a34a" : "#dc2626"};">écart ${distErrPct.toFixed(1)} %</strong><small>${Ki > 0 ? "Rejetée par I ✓" : "Déviation persistante"}</small></div>
    `;
    if (window.renderMathSafe) window.renderMathSafe(container.querySelector("#pidReadout"));
  }

  [kpIn, kiIn, kdIn].forEach((el) => el.addEventListener("input", updatePid));
  container.querySelector("#pidPresetP").onclick = () => { kpIn.value = 3.0; kiIn.value = 0.0; kdIn.value = 0.0; updatePid(); };
  container.querySelector("#pidPresetPI").onclick = () => { kpIn.value = 3.0; kiIn.value = 2.0; kdIn.value = 0.0; updatePid(); };
  container.querySelector("#pidPresetPID").onclick = () => { kpIn.value = 4.0; kiIn.value = 2.5; kdIn.value = 1.6; updatePid(); };
  updatePid();

  // ========================================================================
  // LABO 2 : Diagramme de Bode interactif
  // ========================================================================
  const bType = container.querySelector("#bodeType");
  const bK = container.querySelector("#bodeK");
  const bW0 = container.querySelector("#bodeW0");
  const bXi = container.querySelector("#bodeXi");
  const bodeCanvas = container.querySelector("#bodeCanvas");
  const bodeCtx = bodeCanvas.getContext("2d");

  function updateBode() {
    const type = bType.value;
    const K = parseFloat(bK.value);
    const w0 = parseFloat(bW0.value);
    const xi = parseFloat(bXi.value);

    container.querySelector("#bodeXiWrap").style.display = type === "ord2" ? "block" : "none";
    container.querySelector("#bodeKVal").textContent = K.toFixed(1);
    container.querySelector("#bodeW0Val").textContent = `${w0} rad/s`;
    container.querySelector("#bodeXiVal").textContent = xi.toFixed(2);

    function evalBode(w) {
      const u = w / w0;
      if (type === "ord1") {
        const mag = K / Math.sqrt(1 + u * u);
        const ph = -Math.atan(u) * (180 / Math.PI);
        return { db: 20 * Math.log10(mag), ph };
      }
      if (type === "ord2") {
        const re = 1 - u * u;
        const im = 2 * xi * u;
        const mag = K / Math.sqrt(re * re + im * im);
        let ph = -Math.atan2(im, re) * (180 / Math.PI);
        return { db: 20 * Math.log10(mag), ph };
      }
      // int1 : K / [j*w*(1 + j*w/w0)]
      const mag = K / (w * Math.sqrt(1 + u * u));
      const ph = -90 - Math.atan(u) * (180 / Math.PI);
      return { db: 20 * Math.log10(mag), ph };
    }

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const W = bodeCanvas.width, H = bodeCanvas.height;
    bodeCtx.clearRect(0, 0, W, H);

    const padL = 48, padR = 16;
    const logMin = -1, logMax = 3; // w from 0.1 to 1000 rad/s
    const plotW = W - padL - padR;
    const toX = (w) => padL + ((Math.log10(w) - logMin) / (logMax - logMin)) * plotW;

    // Top plot: Gain (-60 to +40 dB)
    const gTop = 14, gH = 128;
    const toYg = (db) => gTop + gH - ((Math.max(-60, Math.min(40, db)) + 60) / 100) * gH;

    // Bottom plot: Phase (-190 to +10 deg)
    const pTop = 166, pH = 124;
    const toYp = (ph) => pTop + pH - ((Math.max(-190, Math.min(10, ph)) + 190) / 200) * pH;

    const gridCol = isDark ? "#1f2937" : "#e2e8f0";
    const axisCol = isDark ? "#94a3b8" : "#334155";
    const txtCol = isDark ? "#cbd5e1" : "#334155";

    // Vertical decades
    bodeCtx.strokeStyle = gridCol; bodeCtx.lineWidth = 1;
    for (let dec = logMin; dec <= logMax; dec++) {
      const x = toX(Math.pow(10, dec));
      bodeCtx.beginPath(); bodeCtx.moveTo(x, gTop); bodeCtx.lineTo(x, gTop + gH); bodeCtx.stroke();
      bodeCtx.beginPath(); bodeCtx.moveTo(x, pTop); bodeCtx.lineTo(x, pTop + pH); bodeCtx.stroke();
      bodeCtx.fillStyle = txtCol; bodeCtx.font = "10px sans-serif";
      bodeCtx.fillText(`10^${dec}`, x - 12, pTop + pH + 14);
    }

    // Horizontal lines Gain
    [-40, -20, 0, 20].forEach((db) => {
      const y = toYg(db);
      bodeCtx.strokeStyle = db === 0 ? axisCol : gridCol;
      bodeCtx.setLineDash(db === 0 ? [4, 3] : []);
      bodeCtx.beginPath(); bodeCtx.moveTo(padL, y); bodeCtx.lineTo(W - padR, y); bodeCtx.stroke();
      bodeCtx.setLineDash([]);
      bodeCtx.fillStyle = txtCol; bodeCtx.font = "10px sans-serif";
      bodeCtx.fillText(`${db}dB`, 4, y + 3);
    });

    // Horizontal lines Phase
    [-180, -135, -90, -45, 0].forEach((ph) => {
      const y = toYp(ph);
      bodeCtx.strokeStyle = ph === -180 ? "#dc2626" : gridCol;
      bodeCtx.setLineDash(ph === -180 ? [5, 3] : []);
      bodeCtx.beginPath(); bodeCtx.moveTo(padL, y); bodeCtx.lineTo(W - padR, y); bodeCtx.stroke();
      bodeCtx.setLineDash([]);
      bodeCtx.fillStyle = ph === -180 ? "#dc2626" : txtCol; bodeCtx.font = "10px sans-serif";
      bodeCtx.fillText(`${ph}°`, 6, y + 3);
    });

    // Ligne verticale w0
    const xw0 = toX(w0);
    bodeCtx.strokeStyle = "#f59e0b";
    bodeCtx.setLineDash([3, 3]);
    bodeCtx.beginPath(); bodeCtx.moveTo(xw0, gTop); bodeCtx.lineTo(xw0, pTop + pH); bodeCtx.stroke();
    bodeCtx.setLineDash([]);
    bodeCtx.fillStyle = "#d97706"; bodeCtx.font = "bold 10px sans-serif";
    bodeCtx.fillText(`ω₀=${w0}`, xw0 + 4, gTop + 12);

    // Tracés Gain & Phase + recherche w_0dB
    const N = 300;
    let w0dB = null, prevDb = null, prevW = null;
    bodeCtx.strokeStyle = "#2563eb"; bodeCtx.lineWidth = 2.6;
    bodeCtx.beginPath();
    for (let k = 0; k <= N; k++) {
      const w = Math.pow(10, logMin + (k / N) * (logMax - logMin));
      const { db } = evalBode(w);
      if (prevDb !== null && prevDb >= 0 && db < 0 && w0dB === null) {
        const frac = prevDb / (prevDb - db);
        w0dB = prevW * Math.pow(w / prevW, frac);
      }
      prevDb = db; prevW = w;
      const px = toX(w), py = toYg(db);
      if (k === 0) bodeCtx.moveTo(px, py);
      else bodeCtx.lineTo(px, py);
    }
    bodeCtx.stroke();

    bodeCtx.strokeStyle = "#d97706"; bodeCtx.lineWidth = 2.6;
    bodeCtx.beginPath();
    for (let k = 0; k <= N; k++) {
      const w = Math.pow(10, logMin + (k / N) * (logMax - logMin));
      const { ph } = evalBode(w);
      const px = toX(w), py = toYp(ph);
      if (k === 0) bodeCtx.moveTo(px, py);
      else bodeCtx.lineTo(px, py);
    }
    bodeCtx.stroke();

    // Marge de phase visuelle à w0dB
    let mPhiStr = "∞ (Gain < 0 dB)";
    let mPhiCol = "#16a34a";
    if (w0dB !== null) {
      const { ph } = evalBode(w0dB);
      const mPhi = 180 + ph;
      mPhiStr = `${mPhi.toFixed(1)}°`;
      mPhiCol = mPhi >= 45 ? "#16a34a" : (mPhi > 0 ? "#d97706" : "#dc2626");
      const xc = toX(w0dB);
      bodeCtx.strokeStyle = mPhiCol;
      bodeCtx.setLineDash([3, 3]);
      bodeCtx.beginPath(); bodeCtx.moveTo(xc, toYg(0)); bodeCtx.lineTo(xc, toYp(-180)); bodeCtx.stroke();
      bodeCtx.setLineDash([]);
      bodeCtx.lineWidth = 3.5;
      bodeCtx.beginPath(); bodeCtx.moveTo(xc, toYp(ph)); bodeCtx.lineTo(xc, toYp(-180)); bodeCtx.stroke();
      bodeCtx.fillStyle = mPhiCol;
      bodeCtx.beginPath(); bodeCtx.arc(xc, toYg(0), 4.5, 0, Math.PI * 2); bodeCtx.fill();
      bodeCtx.beginPath(); bodeCtx.arc(xc, toYp(ph), 4.5, 0, Math.PI * 2); bodeCtx.fill();
      bodeCtx.font = "bold 10.5px sans-serif";
      bodeCtx.fillText(`Mφ=${mPhi.toFixed(0)}°`, xc + 6, (toYp(ph) + toYp(-180)) / 2 + 4);
    }

    const slopeHF = type === "ord1" ? "−20 dB/déc" : "−40 dB/déc";
    const phInf = type === "ord1" ? "−90°" : "−180°";
    container.querySelector("#bodeReadout").innerHTML = `
      <div class="readout-item"><span>Cassure $\\omega_0$</span><strong>${w0} rad/s</strong><small>Pente HF : ${slopeHF}</small></div>
      <div class="readout-item"><span>Pulsation $\\omega_{0\\text{dB}}$</span><strong>${w0dB ? w0dB.toFixed(2) + " rad/s" : "Aucune"}</strong><small>Passage à $0\\text{ dB}$</small></div>
      <div class="readout-item"><span>Marge de phase $M_\\varphi$</span><strong style="color:${mPhiCol};">${mPhiStr}</strong><small>Cible : $\\ge 45^\\circ$</small></div>
      <div class="readout-item"><span>Phase asymp. HF</span><strong>${phInf}</strong><small>Marge de gain $M_G = +\\infty$</small></div>
    `;
    if (window.renderMathSafe) window.renderMathSafe(container.querySelector("#bodeReadout"));
  }

  [bType, bK, bW0, bXi].forEach((el) => el.addEventListener("input", updateBode));
  bType.addEventListener("change", updateBode);
  updateBode();
};


/* ==========================================================================
   Simulateurs Info & Python (window.AGREG_SIMS.info)
   Labo 1 : Filtre numérique FIR (Moyenne glissante sur signal bruité — E1 2026)
   Labo 2 : Dichotomie (E1 2025) & Méthode d'Euler explicite (pas h & stabilité)
   ========================================================================== */
window.AGREG_SIMS.info = function renderInfoSimulators(container) {
  container.innerHTML = `
    <!-- LABO 1 : FILTRE NUMERIQUE FIR (MOYENNE GLISSANTE) -->
    <div class="card">
      <h3 style="margin-top:0;">📉 Labo 1 — Filtrage numérique FIR (Moyenne glissante — type E1 2026)</h3>
      <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;">
        Observe le compromis fondamental du filtrage numérique : augmente la taille de fenêtre $N$ pour écraser le <strong>bruit capteur</strong> (gris) et vois le <strong>retard temporel</strong> $(N-1)/2 \\cdot T_e$ apparaître sur le signal filtré (bleu) par rapport au vrai signal (vert) !
      </p>
      <div class="sim-grid">
        <div class="sim-controls">
          <div class="slider-group">
            <label><span>Taille de fenêtre $N$</span><span id="firNVal">5 points</span></label>
            <input type="range" id="firN" min="1" max="31" step="2" value="5" />
          </div>
          <div class="slider-group">
            <label><span>Amplitude du bruit capteur</span><span id="firNoiseVal">0.35</span></label>
            <input type="range" id="firNoise" min="0.0" max="0.8" step="0.05" value="0.35" />
          </div>
          <div class="slider-group">
            <label><span>Fréquence échantillonnage $f_e$</span><span id="firFeVal">50 Hz</span></label>
            <input type="range" id="firFe" min="20" max="200" step="10" value="50" />
          </div>
          <button type="button" class="btn-outline btn-sm" id="firRegenBtn" style="width:100%;">🎲 Nouveau bruit aléatoire</button>
          <div class="box-method" style="margin:10px 0 0;padding:10px 12px;font-size:0.79rem;">
            <strong>Légende :</strong><br>
            • <span style="color:#94a3b8;font-weight:700;">Gris</span> : mesure brute bruitée $x[n]$<br>
            • <span style="color:#16a34a;font-weight:700;">Vert</span> : signal réel sans bruit<br>
            • <span style="color:#2563eb;font-weight:700;">Bleu</span> : signal filtré FIR $y[n]$
          </div>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="firCanvas" width="520" height="280"></canvas>
          <div class="sim-readout" id="firReadout"></div>
        </div>
      </div>
    </div>

    <!-- LABO 2 : DICHOTOMIE & METHODE D'EULER -->
    <div class="card">
      <h3 style="margin-top:0;">🧮 Labo 2 — Méthode d'Euler explicite (Précision & Instabilité pour $h &gt; 2\\tau$)</h3>
      <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;">
        Compare la solution exacte d'un 1er ordre ($\\tau = 1{,}0\\text{ s}$, consigne $= 1{,}0$) avec l'approximation numérique d'Euler $y_{k+1} = y_k + h\\cdot(1 - y_k)/\\tau$. Monte le pas $h$ jusqu'à $2{,}2\\text{ s}$ pour voir la <strong>divergence numérique</strong> !
      </p>
      <div class="sim-grid">
        <div class="sim-controls">
          <div class="slider-group">
            <label><span>Pas de temps $h = \\Delta t$</span><span id="eulHVal">0.40 s</span></label>
            <input type="range" id="eulH" min="0.05" max="2.40" step="0.05" value="0.40" />
          </div>
          <div class="slider-group">
            <label><span>Constante de temps $\\tau$</span><span id="eulTauVal">1.0 s</span></label>
            <input type="range" id="eulTau" min="0.5" max="2.0" step="0.1" value="1.0" />
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px;">
            <button type="button" class="btn-secondary btn-xs" id="eulPrec" style="flex:1;">Précis (h=0.1)</button>
            <button type="button" class="btn-secondary btn-xs" id="eulOsc" style="flex:1;">Oscillant</button>
            <button type="button" class="btn-danger btn-xs" id="eulDiv" style="flex:1;">Divergent !</button>
          </div>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="eulCanvas" width="520" height="270"></canvas>
          <div class="sim-readout" id="eulReadout"></div>
        </div>
      </div>
    </div>
  `;

  // ========================================================================
  // LABO 1 : Filtre FIR (Moyenne glissante)
  // ========================================================================
  const nIn = container.querySelector("#firN");
  const noiseIn = container.querySelector("#firNoise");
  const feIn = container.querySelector("#firFe");
  const firCanvas = container.querySelector("#firCanvas");
  const firCtx = firCanvas.getContext("2d");

  const M = 180;
  let noiseBase = [];
  function genNoise() {
    noiseBase = Array.from({ length: M }, () => (Math.random() * 2 - 1) * 0.65 + (Math.random() * 2 - 1) * 0.35);
  }
  genNoise();

  function updateFir() {
    const N = parseInt(nIn.value, 10);
    const amp = parseFloat(noiseIn.value);
    const fe = parseFloat(feIn.value);
    container.querySelector("#firNVal").textContent = `${N} point${N > 1 ? "s" : ""}`;
    container.querySelector("#firNoiseVal").textContent = amp.toFixed(2);
    container.querySelector("#firFeVal").textContent = `${fe} Hz`;

    // Signal réel : rampe + palier + descente (profil vitesse type LuneXplorer)
    const clean = [];
    const noisy = [];
    for (let i = 0; i < M; i++) {
      let s = 0;
      if (i < 25) s = 0;
      else if (i < 70) s = (i - 25) / 45;
      else if (i < 125) s = 1.0;
      else if (i < 155) s = 1.0 - (i - 125) / 30;
      else s = 0;
      clean.push(s);
      noisy.push(s + amp * noiseBase[i]);
    }

    // Moyenne glissante causale sur N points
    const filt = [];
    let errSq = 0, errRawSq = 0;
    for (let i = 0; i < M; i++) {
      const start = Math.max(0, i - N + 1);
      let sum = 0;
      for (let j = start; j <= i; j++) sum += noisy[j];
      const y = sum / (i - start + 1);
      filt.push(y);
      if (i >= 70 && i < 125) {
        errSq += (y - clean[i]) ** 2;
        errRawSq += (noisy[i] - clean[i]) ** 2;
      }
    }

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const W = firCanvas.width, H = firCanvas.height;
    firCtx.clearRect(0, 0, W, H);
    const padL = 42, padR = 14, padT = 18, padB = 30;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const toX = (i) => padL + (i / (M - 1)) * plotW;
    const toY = (v) => padT + plotH - ((v + 0.5) / 2.2) * plotH;

    // Grid
    firCtx.strokeStyle = isDark ? "#1f2937" : "#e2e8f0";
    firCtx.lineWidth = 1;
    [0, 0.5, 1.0, 1.5].forEach((v) => {
      firCtx.beginPath(); firCtx.moveTo(padL, toY(v)); firCtx.lineTo(W - padR, toY(v)); firCtx.stroke();
    });

    // Axes
    firCtx.strokeStyle = isDark ? "#94a3b8" : "#334155";
    firCtx.lineWidth = 1.6;
    firCtx.beginPath();
    firCtx.moveTo(padL, padT); firCtx.lineTo(padL, H - padB); firCtx.lineTo(W - padR, H - padB);
    firCtx.stroke();

    // Signal brut bruité (gris)
    firCtx.strokeStyle = isDark ? "rgba(148,163,184,0.45)" : "rgba(100,116,139,0.48)";
    firCtx.lineWidth = 1.3;
    firCtx.beginPath();
    noisy.forEach((v, i) => { i === 0 ? firCtx.moveTo(toX(i), toY(v)) : firCtx.lineTo(toX(i), toY(v)); });
    firCtx.stroke();

    // Signal réel sans bruit (vert pointillé)
    firCtx.strokeStyle = "#16a34a";
    firCtx.setLineDash([5, 4]);
    firCtx.lineWidth = 2;
    firCtx.beginPath();
    clean.forEach((v, i) => { i === 0 ? firCtx.moveTo(toX(i), toY(v)) : firCtx.lineTo(toX(i), toY(v)); });
    firCtx.stroke();
    firCtx.setLineDash([]);

    // Signal filtré FIR (bleu épais)
    firCtx.strokeStyle = "#2563eb";
    firCtx.lineWidth = 2.8;
    firCtx.beginPath();
    filt.forEach((v, i) => { i === 0 ? firCtx.moveTo(toX(i), toY(v)) : firCtx.lineTo(toX(i), toY(v)); });
    firCtx.stroke();

    const rmsRaw = Math.sqrt(errRawSq / 55);
    const rmsFilt = Math.sqrt(errSq / 55);
    const delaySamp = (N - 1) / 2;
    const delayMs = (delaySamp / fe) * 1000;

    container.querySelector("#firReadout").innerHTML = `
      <div class="readout-item"><span>Bruit brut (palier)</span><strong>${rmsRaw.toFixed(3)}</strong><small>Écart-type avant filtre</small></div>
      <div class="readout-item"><span>Bruit filtré (palier)</span><strong style="color:#16a34a;">${rmsFilt.toFixed(3)}</strong><small>Divisé par $\\approx \\sqrt{N}$</small></div>
      <div class="readout-item"><span>Retard $(N-1)/2$</span><strong style="color:#d97706;">${delaySamp.toFixed(1)} éch.</strong><small>Décalage vers la droite</small></div>
      <div class="readout-item"><span>Retard temporel</span><strong style="color:#dc2626;">${delayMs.toFixed(1)} ms</strong><small>à $f_e = ${fe}\\text{ Hz}$</small></div>
    `;
    if (window.renderMathSafe) window.renderMathSafe(container.querySelector("#firReadout"));
  }

  [nIn, noiseIn, feIn].forEach((el) => el.addEventListener("input", updateFir));
  container.querySelector("#firRegenBtn").onclick = () => { genNoise(); updateFir(); };
  updateFir();

  // ========================================================================
  // LABO 2 : Méthode d'Euler explicite
  // ========================================================================
  const hIn = container.querySelector("#eulH");
  const tauIn = container.querySelector("#eulTau");
  const eulCanvas = container.querySelector("#eulCanvas");
  const eulCtx = eulCanvas.getContext("2d");

  function updateEuler() {
    const h = parseFloat(hIn.value);
    const tau = parseFloat(tauIn.value);
    container.querySelector("#eulHVal").textContent = `${h.toFixed(2)} s`;
    container.querySelector("#eulTauVal").textContent = `${tau.toFixed(1)} s`;

    const tMax = 8.0;
    const pts = [{ t: 0, y: 0 }];
    let t = 0, y = 0, maxErr = 0;
    while (t < tMax - 1e-6 && pts.length < 400) {
      const dy = (1 - y) / tau;
      y = y + h * dy;
      t = t + h;
      const yExact = 1 - Math.exp(-t / tau);
      maxErr = Math.max(maxErr, Math.abs(y - yExact));
      pts.push({ t, y });
    }

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const W = eulCanvas.width, H = eulCanvas.height;
    eulCtx.clearRect(0, 0, W, H);
    const padL = 44, padR = 16, padT = 18, padB = 32;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const toX = (tv) => padL + (tv / tMax) * plotW;
    const toY = (yv) => padT + plotH - ((Math.max(-0.6, Math.min(2.2, yv)) + 0.6) / 2.8) * plotH;

    // Grid
    eulCtx.strokeStyle = isDark ? "#1f2937" : "#e2e8f0";
    eulCtx.lineWidth = 1;
    [0, 0.5, 1.0, 1.5, 2.0].forEach((v) => {
      eulCtx.beginPath(); eulCtx.moveTo(padL, toY(v)); eulCtx.lineTo(W - padR, toY(v)); eulCtx.stroke();
    });

    // Consigne y = 1
    eulCtx.strokeStyle = "#16a34a";
    eulCtx.setLineDash([5, 4]);
    eulCtx.lineWidth = 1.4;
    eulCtx.beginPath(); eulCtx.moveTo(padL, toY(1)); eulCtx.lineTo(W - padR, toY(1)); eulCtx.stroke();
    eulCtx.setLineDash([]);

    // Axes
    eulCtx.strokeStyle = isDark ? "#94a3b8" : "#334155";
    eulCtx.lineWidth = 1.6;
    eulCtx.beginPath();
    eulCtx.moveTo(padL, padT); eulCtx.lineTo(padL, H - padB); eulCtx.lineTo(W - padR, H - padB);
    eulCtx.stroke();

    eulCtx.fillStyle = isDark ? "#cbd5e1" : "#334155";
    eulCtx.font = "10.5px sans-serif";
    eulCtx.fillText("1.0", 16, toY(1) + 4);
    eulCtx.fillText("0.0", 16, toY(0) + 4);
    for (let ti = 0; ti <= tMax; ti += 2) eulCtx.fillText(`${ti}s`, toX(ti) - 6, H - 14);

    // Solution exacte (vert continu)
    eulCtx.strokeStyle = "#16a34a";
    eulCtx.lineWidth = 2.4;
    eulCtx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const tv = (i / 200) * tMax;
      const yv = 1 - Math.exp(-tv / tau);
      i === 0 ? eulCtx.moveTo(toX(tv), toY(yv)) : eulCtx.lineTo(toX(tv), toY(yv));
    }
    eulCtx.stroke();

    // Courbe Euler (rouge / bleu)
    const ratio = h / tau;
    const col = ratio >= 2.0 ? "#dc2626" : (ratio >= 1.0 ? "#d97706" : "#2563eb");
    eulCtx.strokeStyle = col;
    eulCtx.lineWidth = 2.4;
    eulCtx.beginPath();
    pts.forEach((p, idx) => {
      if (p.t > tMax + 0.01) return;
      idx === 0 ? eulCtx.moveTo(toX(p.t), toY(p.y)) : eulCtx.lineTo(toX(p.t), toY(p.y));
    });
    eulCtx.stroke();

    // Points Euler
    eulCtx.fillStyle = col;
    pts.forEach((p) => {
      if (p.t > tMax + 0.01) return;
      eulCtx.beginPath(); eulCtx.arc(toX(p.t), toY(p.y), 3.5, 0, Math.PI * 2); eulCtx.fill();
    });

    const status = ratio >= 2.0 ? "INSTABLE (Diverge !)" : (ratio > 1.0 ? "Oscillant (h > τ)" : "Stable & monotone");
    container.querySelector("#eulReadout").innerHTML = `
      <div class="readout-item"><span>Rapport $h / \\tau$</span><strong style="color:${col};">${ratio.toFixed(2)}</strong><small>Seuil instabilité : $2{,}00$</small></div>
      <div class="readout-item"><span>Comportement</span><strong style="color:${col};">${status}</strong><small>${pts.length - 1} étapes sur 8 s</small></div>
      <div class="readout-item"><span>Erreur max</span><strong>${maxErr > 9 ? "> 9.0 !" : maxErr.toFixed(3)}</strong><small>Écart vs solution exacte</small></div>
    `;
    if (window.renderMathSafe) window.renderMathSafe(container.querySelector("#eulReadout"));
  }

  [hIn, tauIn].forEach((el) => el.addEventListener("input", updateEuler));
  container.querySelector("#eulPrec").onclick = () => { hIn.value = 0.10; tauIn.value = 1.0; updateEuler(); };
  container.querySelector("#eulOsc").onclick = () => { hIn.value = 1.50; tauIn.value = 1.0; updateEuler(); };
  container.querySelector("#eulDiv").onclick = () => { hIn.value = 2.15; tauIn.value = 1.0; updateEuler(); };
  updateEuler();
};


/* ==========================================================================
   Simulateurs Construction & RDM (window.AGREG_SIMS.construction)
   Labo 1 : Poutre RDM interactive (V(x), Mf(x), Contrainte σ & Flèche ELS)
   Labo 2 : Flambement d'Euler interactif (4 cas k = 0.5 / 0.7 / 1 / 2)
   ========================================================================== */
window.AGREG_SIMS.construction = function renderConstructionSimulators(container) {
  container.innerHTML = `
    <!-- LABO 1 : POUTRE RDM INTERACTIVE -->
    <div class="card">
      <h3 style="margin-top:0;">🏗️ Labo 1 — Poutre RDM interactive (Diagrammes $V(x)$, $M_f(x)$, Contrainte $\\sigma_{\\max}$ & Flèche)</h3>
      <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;">
        Choisis un cas de chargement, règle la portée $L$, la charge et la section rectangulaire $b\\times h$ (bois ou béton/acier) : visualise immédiatement les <strong>diagrammes $V(x)$ et $M_f(x)$</strong> et vérifie la flèche $f_{\\max} \\le L/300$ !
      </p>
      <div class="sim-grid">
        <div class="sim-controls">
          <div class="slider-group">
            <label><span>Type de poutre & chargement</span></label>
            <select id="rdmCase" class="drill-input" style="min-width:100%;padding:7px;">
              <option value="2app_q" selected>2 appuis — Charge répartie q (kN/m)</option>
              <option value="2app_F">2 appuis — Force ponctuelle F à position a</option>
              <option value="cons_q">Console encastrée — Charge répartie q</option>
            </select>
          </div>
          <div class="slider-group">
            <label><span>Portée $L$</span><span id="rdmLVal">6.0 m</span></label>
            <input type="range" id="rdmL" min="2.0" max="12.0" step="0.5" value="6.0" />
          </div>
          <div class="slider-group">
            <label><span id="rdmLoadLbl">Charge répartie $q$</span><span id="rdmLoadVal">15 kN/m</span></label>
            <input type="range" id="rdmLoad" min="5" max="60" step="1" value="15" />
          </div>
          <div class="slider-group" id="rdmPosWrap" style="display:none;">
            <label><span>Position $a / L$</span><span id="rdmPosVal">50 %</span></label>
            <input type="range" id="rdmPos" min="15" max="85" step="5" value="50" />
          </div>
          <div class="slider-group">
            <label><span>Section : largeur $b$ × hauteur $h$</span><span id="rdmSecVal">16 × 36 cm</span></label>
            <input type="range" id="rdmH" min="16" max="60" step="2" value="36" />
          </div>
          <div class="slider-group">
            <label><span>Matériau ($E$)</span></label>
            <select id="rdmMat" class="drill-input" style="min-width:100%;padding:7px;">
              <option value="11.5" selected>Bois Lamellé-Collé GL24h (E = 11,5 GPa)</option>
              <option value="33">Béton C30/37 (E = 33 GPa)</option>
              <option value="210">Acier plein équiv. (E = 210 GPa)</option>
            </select>
          </div>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="rdmCanvas" width="520" height="340"></canvas>
          <div class="sim-readout" id="rdmReadout"></div>
        </div>
      </div>
    </div>

    <!-- LABO 2 : FLAMBEMENT D'EULER -->
    <div class="card">
      <h3 style="margin-top:0;">📏 Labo 2 — Flambement d'Euler (Influence des appuis $k$ & Sécurité)</h3>
      <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;">
        Compare les 4 conditions d'appuis d'un poteau acier ($E = 210\\text{ GPa}$) et observe comment diviser $k$ par 2 multiplie la charge critique $N_{cr}$ par <strong>4</strong> !
      </p>
      <div class="sim-grid">
        <div class="sim-controls">
          <div class="slider-group">
            <label><span>Liaisons d'extrémité ($k$)</span></label>
            <select id="flamK" class="drill-input" style="min-width:100%;padding:7px;">
              <option value="1.0" selected>Bi-articulé (k = 1,0)</option>
              <option value="0.5">Bi-encastré (k = 0,5 → ×4 !)</option>
              <option value="0.7">Encastré-articulé (k = 0,7 → ×2)</option>
              <option value="2.0">Encastré-libre / Mât (k = 2,0 → ÷4 !)</option>
            </select>
          </div>
          <div class="slider-group">
            <label><span>Hauteur du poteau $L$</span><span id="flamLVal">4.5 m</span></label>
            <input type="range" id="flamL" min="2.0" max="10.0" step="0.5" value="4.5" />
          </div>
          <div class="slider-group">
            <label><span>Inertie faible $I_{\\min}$</span><span id="flamIVal">1330 cm⁴</span></label>
            <input type="range" id="flamI" min="200" max="5000" step="50" value="1330" />
          </div>
          <div class="slider-group">
            <label><span>Compression appliquée $N_{Ed}$</span><span id="flamNVal">800 kN</span></label>
            <input type="range" id="flamN" min="100" max="2500" step="50" value="800" />
          </div>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="flamCanvas" width="520" height="240"></canvas>
          <div class="sim-readout" id="flamReadout"></div>
        </div>
      </div>
    </div>
  `;

  // ========================================================================
  // LABO 1 : Poutre RDM
  // ========================================================================
  const cSel = container.querySelector("#rdmCase");
  const lIn = container.querySelector("#rdmL");
  const loadIn = container.querySelector("#rdmLoad");
  const posIn = container.querySelector("#rdmPos");
  const hIn = container.querySelector("#rdmH");
  const matSel = container.querySelector("#rdmMat");
  const rdmCanvas = container.querySelector("#rdmCanvas");
  const rdmCtx = rdmCanvas.getContext("2d");

  function updateRdm() {
    const mode = cSel.value;
    const L = parseFloat(lIn.value);
    const load = parseFloat(loadIn.value);
    const aFrac = parseFloat(posIn.value) / 100;
    const a = aFrac * L;
    const b_cm = 16;
    const h_cm = parseFloat(hIn.value);
    const E = parseFloat(matSel.value) * 1e9;

    container.querySelector("#rdmPosWrap").style.display = mode === "2app_F" ? "block" : "none";
    container.querySelector("#rdmLoadLbl").textContent = mode === "2app_F" ? "Force ponctuelle F" : "Charge répartie q";
    container.querySelector("#rdmLoadVal").textContent = mode === "2app_F" ? `${load} kN` : `${load} kN/m`;
    container.querySelector("#rdmLVal").textContent = `${L.toFixed(1)} m`;
    container.querySelector("#rdmPosVal").textContent = `${Math.round(aFrac * 100)} % (a=${a.toFixed(1)}m)`;
    container.querySelector("#rdmSecVal").textContent = `${b_cm} × ${h_cm} cm`;

    const b = b_cm / 100, h = h_cm / 100;
    const I = (b * h * h * h) / 12;

    let Vmax = 0, Mmax = 0, f_mm = 0, Ra = 0, Rb = 0;
    function evalVM(x) {
      if (mode === "2app_q") {
        const V = load * (L / 2 - x);
        const M = (load * x * (L - x)) / 2;
        return { V, M };
      }
      if (mode === "2app_F") {
        const ra = load * (1 - aFrac);
        const V = x < a ? ra : ra - load;
        const M = x < a ? ra * x : ra * x - load * (x - a);
        return { V, M };
      }
      // cons_q : encastrée à gauche (x=0), libre à droite (x=L)
      const V = load * (L - x);
      const M = -0.5 * load * (L - x) * (L - x);
      return { V, M };
    }

    if (mode === "2app_q") {
      Ra = Rb = (load * L) / 2;
      Vmax = Ra;
      Mmax = (load * L * L) / 8;
      f_mm = ((5 * (load * 1000) * Math.pow(L, 4)) / (384 * E * I)) * 1000;
    } else if (mode === "2app_F") {
      Ra = load * (1 - aFrac);
      Rb = load * aFrac;
      Vmax = Math.max(Ra, Rb);
      Mmax = Ra * a;
      const bLen = L - a;
      // Flèche max approchée sous la charge
      f_mm = (((load * 1000) * a * a * bLen * bLen) / (3 * E * I * L)) * 1000;
    } else {
      Ra = load * L; Rb = 0;
      Vmax = Ra;
      Mmax = (load * L * L) / 2;
      f_mm = (((load * 1000) * Math.pow(L, 4)) / (8 * E * I)) * 1000;
    }

    const sigma_MPa = ((Mmax * 1e3) * (h / 2) / I) / 1e6;
    const fAdm_mm = (L * 1000) / 300;
    const fOk = f_mm <= fAdm_mm;

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const W = rdmCanvas.width, H = rdmCanvas.height;
    rdmCtx.clearRect(0, 0, W, H);
    const padL = 56, padR = 24;
    const plotW = W - padL - padR;
    const toX = (x) => padL + (x / L) * plotW;
    const txt = isDark ? "#e2e8f0" : "#0f172a";
    const mut = isDark ? "#94a3b8" : "#64748b";

    // --- 1. Schéma mécanique (y = 48) ---
    const yBeam = 52;
    rdmCtx.strokeStyle = txt; rdmCtx.lineWidth = 4;
    rdmCtx.beginPath(); rdmCtx.moveTo(toX(0), yBeam); rdmCtx.lineTo(toX(L), yBeam); rdmCtx.stroke();

    if (mode === "cons_q") {
      rdmCtx.strokeStyle = txt; rdmCtx.lineWidth = 4;
      rdmCtx.beginPath(); rdmCtx.moveTo(toX(0), yBeam - 22); rdmCtx.lineTo(toX(0), yBeam + 22); rdmCtx.stroke();
    } else {
      // Appuis triangulaires
      [toX(0), toX(L)].forEach((ax) => {
        rdmCtx.strokeStyle = txt; rdmCtx.lineWidth = 2;
        rdmCtx.beginPath(); rdmCtx.moveTo(ax, yBeam + 2); rdmCtx.lineTo(ax - 8, yBeam + 16); rdmCtx.lineTo(ax + 8, yBeam + 16); rdmCtx.closePath(); rdmCtx.stroke();
      });
    }

    // Charge visuelle
    if (mode === "2app_F") {
      const fx = toX(a);
      rdmCtx.strokeStyle = "#dc2626"; rdmCtx.lineWidth = 3;
      rdmCtx.beginPath(); rdmCtx.moveTo(fx, 14); rdmCtx.lineTo(fx, yBeam - 3); rdmCtx.stroke();
      rdmCtx.fillStyle = "#dc2626"; rdmCtx.font = "bold 11px sans-serif";
      rdmCtx.fillText(`F=${load}kN`, fx + 6, 26);
    } else {
      rdmCtx.fillStyle = "rgba(220,38,38,0.16)";
      rdmCtx.strokeStyle = "#dc2626"; rdmCtx.lineWidth = 1.4;
      rdmCtx.fillRect(toX(0), 26, plotW, 22);
      rdmCtx.strokeRect(toX(0), 26, plotW, 22);
      rdmCtx.fillStyle = "#dc2626"; rdmCtx.font = "bold 11px sans-serif"; rdmCtx.textAlign = "center";
      rdmCtx.fillText(`q = ${load} kN/m  (L = ${L.toFixed(1)} m)`, padL + plotW / 2, 41);
      rdmCtx.textAlign = "left";
    }

    // --- 2. Diagramme V(x) (y = 148, amplitude +-40) ---
    const yV = 148;
    rdmCtx.strokeStyle = mut; rdmCtx.lineWidth = 1.2;
    rdmCtx.beginPath(); rdmCtx.moveTo(padL, yV); rdmCtx.lineTo(W - padR, yV); rdmCtx.stroke();
    rdmCtx.fillStyle = "#b45309"; rdmCtx.font = "bold 11px sans-serif";
    rdmCtx.fillText("V(x)", 8, yV + 4);

    rdmCtx.fillStyle = "rgba(245,158,11,0.24)";
    rdmCtx.strokeStyle = "#d97706"; rdmCtx.lineWidth = 2.2;
    rdmCtx.beginPath();
    rdmCtx.moveTo(toX(0), yV);
    const Np = 120;
    for (let k = 0; k <= Np; k++) {
      const x = (k / Np) * L;
      const { V } = evalVM(x);
      const py = yV - (V / Math.max(1, Vmax)) * 38;
      rdmCtx.lineTo(toX(x), py);
    }
    rdmCtx.lineTo(toX(L), yV);
    rdmCtx.closePath();
    rdmCtx.fill(); rdmCtx.stroke();
    rdmCtx.fillStyle = "#b45309"; rdmCtx.font = "bold 10px sans-serif";
    rdmCtx.fillText(`+${Ra.toFixed(0)} kN`, padL + 4, yV - 42);
    if (mode !== "cons_q") rdmCtx.fillText(`−${Rb.toFixed(0)} kN`, W - padR - 48, yV + 48);

    // --- 3. Diagramme Mf(x) (y = 266, amplitude +-48) ---
    const yM = mode === "cons_q" ? 296 : 244;
    rdmCtx.strokeStyle = mut; rdmCtx.lineWidth = 1.2;
    rdmCtx.beginPath(); rdmCtx.moveTo(padL, yM); rdmCtx.lineTo(W - padR, yM); rdmCtx.stroke();
    rdmCtx.fillStyle = "#2563eb"; rdmCtx.font = "bold 11px sans-serif";
    rdmCtx.fillText("Mf(x)", 6, yM + 4);

    rdmCtx.fillStyle = mode === "cons_q" ? "rgba(220,38,38,0.20)" : "rgba(37,99,235,0.20)";
    rdmCtx.strokeStyle = mode === "cons_q" ? "#dc2626" : "#2563eb";
    rdmCtx.lineWidth = 2.4;
    rdmCtx.beginPath();
    rdmCtx.moveTo(toX(0), yM);
    for (let k = 0; k <= Np; k++) {
      const x = (k / Np) * L;
      const { M } = evalVM(x);
      // Convention génie civil : M > 0 vers le bas (côté fibre tendue !)
      const py = yM + (M / Math.max(1, Mmax)) * 52;
      rdmCtx.lineTo(toX(x), py);
    }
    rdmCtx.lineTo(toX(L), yM);
    rdmCtx.closePath();
    rdmCtx.fill(); rdmCtx.stroke();

    rdmCtx.fillStyle = mode === "cons_q" ? "#dc2626" : "#2563eb";
    rdmCtx.font = "bold 11px sans-serif";
    rdmCtx.textAlign = "center";
    const mLblX = mode === "cons_q" ? padL + 75 : (mode === "2app_F" ? toX(a) : padL + plotW / 2);
    const mLblY = mode === "cons_q" ? yM - 56 : yM + 68;
    rdmCtx.fillText(`|M_max| = ${Mmax.toFixed(1)} kN·m`, mLblX, mLblY);
    rdmCtx.textAlign = "left";

    container.querySelector("#rdmReadout").innerHTML = `
      <div class="readout-item"><span>Tranchant $V_{\\max}$</span><strong style="color:#d97706;">${Vmax.toFixed(1)} kN</strong><small>$R_A=${Ra.toFixed(1)}$, $R_B=${Rb.toFixed(1)}\\text{ kN}$</small></div>
      <div class="readout-item"><span>Moment $|M_{\\max}|$</span><strong style="color:#2563eb;">${Mmax.toFixed(1)} kN·m</strong><small>Fibre tendue : ${mode === "cons_q" ? "HAUT" : "BAS"}</small></div>
      <div class="readout-item"><span>Contrainte $\\sigma_{\\max}$</span><strong>${sigma_MPa.toFixed(1)} MPa</strong><small>$I_G = ${(I * 1e8).toFixed(0)}\\text{ cm}^4$</small></div>
      <div class="readout-item"><span>Flèche $f_{\\max}$ (ELS)</span><strong style="color:${fOk ? "#16a34a" : "#dc2626"};">${f_mm.toFixed(1)} mm</strong><small>Limite $L/300 = ${fAdm_mm.toFixed(1)}\\text{ mm}$ ${fOk ? "✓" : "❌"}</small></div>
    `;
    if (window.renderMathSafe) window.renderMathSafe(container.querySelector("#rdmReadout"));
  }

  [cSel, lIn, loadIn, posIn, hIn, matSel].forEach((el) => {
    el.addEventListener("input", updateRdm);
    el.addEventListener("change", updateRdm);
  });
  updateRdm();

  // ========================================================================
  // LABO 2 : Flambement d'Euler
  // ========================================================================
  const fkSel = container.querySelector("#flamK");
  const flIn = container.querySelector("#flamL");
  const fiIn = container.querySelector("#flamI");
  const fnIn = container.querySelector("#flamN");
  const flamCanvas = container.querySelector("#flamCanvas");
  const flamCtx = flamCanvas.getContext("2d");

  function updateFlam() {
    const k = parseFloat(fkSel.value);
    const L = parseFloat(flIn.value);
    const Icm4 = parseFloat(fiIn.value);
    const Ned = parseFloat(fnIn.value);

    container.querySelector("#flamLVal").textContent = `${L.toFixed(1)} m`;
    container.querySelector("#flamIVal").textContent = `${Icm4} cm⁴`;
    container.querySelector("#flamNVal").textContent = `${Ned} kN`;

    const Lf = k * L;
    const Ncr = (Math.PI * Math.PI * 210e9 * (Icm4 * 1e-8)) / (Lf * Lf) / 1000; // kN
    const ratio = Ned / Ncr;
    const ok = ratio < 1.0;

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const W = flamCanvas.width, H = flamCanvas.height;
    flamCtx.clearRect(0, 0, W, H);
    const txt = isDark ? "#f1f5f9" : "#0f172a";
    const mut = isDark ? "#94a3b8" : "#64748b";

    // Poteau centré à gauche (x = 135)
    const px = 135, yTop = 36, yBot = 204, hPx = yBot - yTop;
    // Axe initial en pointillés
    flamCtx.strokeStyle = mut; flamCtx.setLineDash([4, 3]); flamCtx.lineWidth = 1.5;
    flamCtx.beginPath(); flamCtx.moveTo(px, yTop); flamCtx.lineTo(px, yBot); flamCtx.stroke();
    flamCtx.setLineDash([]);

    // Déformée amplifiée selon le taux de charge
    const amp = Math.min(48, 12 + ratio * 30);
    const col = ok ? (ratio < 0.7 ? "#16a34a" : "#d97706") : "#dc2626";
    flamCtx.strokeStyle = col; flamCtx.lineWidth = 4;
    flamCtx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const s = i / 60; // 0 en bas, 1 en haut
      let dx = 0;
      if (k === 1.0) dx = amp * Math.sin(Math.PI * s);
      else if (k === 0.5) dx = amp * 0.5 * (1 - Math.cos(2 * Math.PI * s));
      else if (k === 0.7) dx = amp * Math.sin(Math.PI * s) * Math.pow(s, 0.55);
      else dx = amp * (1 - Math.cos((Math.PI / 2) * s)); // mât libre
      const yy = yBot - s * hPx;
      i === 0 ? flamCtx.moveTo(px + dx, yy) : flamCtx.lineTo(px + dx, yy);
    }
    flamCtx.stroke();

    // Symboles appuis bas & haut
    flamCtx.strokeStyle = txt; flamCtx.lineWidth = 3;
    if (k !== 1.0) {
      flamCtx.beginPath(); flamCtx.moveTo(px - 20, yBot); flamCtx.lineTo(px + 20, yBot); flamCtx.stroke();
    } else {
      flamCtx.fillStyle = txt; flamCtx.beginPath(); flamCtx.arc(px, yBot, 5, 0, Math.PI * 2); flamCtx.fill();
    }
    if (k === 0.5) {
      flamCtx.beginPath(); flamCtx.moveTo(px - 20, yTop); flamCtx.lineTo(px + 20, yTop); flamCtx.stroke();
    } else if (k === 1.0 || k === 0.7) {
      flamCtx.fillStyle = txt; flamCtx.beginPath(); flamCtx.arc(px, yTop, 5, 0, Math.PI * 2); flamCtx.fill();
    }

    // Flèche effort Ned en haut
    flamCtx.strokeStyle = "#dc2626"; flamCtx.lineWidth = 3;
    flamCtx.beginPath(); flamCtx.moveTo(px, 6); flamCtx.lineTo(px, yTop - 4); flamCtx.stroke();
    flamCtx.fillStyle = "#dc2626"; flamCtx.font = "bold 11.5px sans-serif";
    flamCtx.fillText(`N_Ed = ${Ned} kN`, px + 14, 20);

    // Jauge à droite (N_Ed vs N_cr)
    const gx = 250, gy = 55, gw = 235, gh = 26;
    flamCtx.fillStyle = txt; flamCtx.font = "bold 12px sans-serif";
    flamCtx.fillText("Taux de sollicitation Euler (N_Ed / N_cr)", gx, gy - 10);
    flamCtx.fillStyle = isDark ? "#1f2937" : "#e2e8f0";
    flamCtx.fillRect(gx, gy, gw, gh);
    flamCtx.fillStyle = col;
    flamCtx.fillRect(gx, gy, Math.min(gw, gw * ratio), gh);
    flamCtx.strokeStyle = mut; flamCtx.lineWidth = 1.5;
    flamCtx.strokeRect(gx, gy, gw, gh);

    flamCtx.fillStyle = col; flamCtx.font = "bold 14px sans-serif";
    flamCtx.fillText(ok ? `STABLE (${(ratio * 100).toFixed(0)} % de N_cr)` : `FLAMBEMENT ! (${(ratio * 100).toFixed(0)} % > 100 %)`, gx, gy + 54);

    flamCtx.fillStyle = mut; flamCtx.font = "11.5px sans-serif";
    flamCtx.fillText(`Longueur de flambement : L_f = ${k} × ${L.toFixed(1)} = ${Lf.toFixed(2)} m`, gx, gy + 84);
    flamCtx.fillText(`Charge critique Euler : N_cr = ${Ncr.toFixed(0)} kN`, gx, gy + 106);
    flamCtx.fillText(`Sécurité Euler (N_cr / N_Ed) : ${(Ncr / Ned).toFixed(2)}`, gx, gy + 128);

    container.querySelector("#flamReadout").innerHTML = `
      <div class="readout-item"><span>Longueur $L_f = k\\cdot L$</span><strong>${Lf.toFixed(2)} m</strong><small>$k = ${k}$</small></div>
      <div class="readout-item"><span>Charge critique $N_{cr}$</span><strong style="color:#2563eb;">${Ncr.toFixed(0)} kN</strong><small>$\\pi^2 E I / L_f^2$</small></div>
      <div class="readout-item"><span>Rapport $N_{Ed} / N_{cr}$</span><strong style="color:${col};">${(ratio * 100).toFixed(1)} %</strong><small>${ok ? "Sous le seuil critique ✓" : "Rupture par flambement ❌"}</small></div>
    `;
    if (window.renderMathSafe) window.renderMathSafe(container.querySelector("#flamReadout"));
  }

  [fkSel, flIn, fiIn, fnIn].forEach((el) => {
    el.addEventListener("input", updateFlam);
    el.addEventListener("change", updateFlam);
  });
  updateFlam();
};


/* ==========================================================================
   Simulateurs Énergétique & Fluides (window.AGREG_SIMS.energetique)
   Labo 1 : Point de fonctionnement Pompe / Réseau & Similitude (Vannage vs Variateur)
   Labo 2 : Échangeur Thermique (Profils Tc(x), Tf(x) Co-courant vs Contre-courant)
   ========================================================================== */
window.AGREG_SIMS.energetique = function renderEnergetiqueSimulators(container) {
  container.innerHTML = `
    <!-- LABO 1 : POINT DE FONCTIONNEMENT POMPE / RÉSEAU & SIMILITUDE -->
    <div class="card">
      <h3 style="margin-top:0;">💧 Labo 1 — Point de fonctionnement Pompe / Réseau &amp; Similitude (Variateur vs Vannage)</h3>
      <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;">
        Baisse la vitesse de la pompe ($N/N_0$) ou ferme la vanne (résistance $k$) : visualise le déplacement du <strong>point de fonctionnement $M(Q, H)$</strong> et compare l'économie d'énergie du variateur ($P \\propto N^3$) !
      </p>
      <div class="sim-grid">
        <div class="sim-controls">
          <div class="slider-group">
            <label><span>Vitesse pompe $N / N_0$ (variateur)</span><span id="pmpNVal">100 %</span></label>
            <input type="range" id="pmpN" min="50" max="110" step="2" value="100" />
          </div>
          <div class="slider-group">
            <label><span>Hauteur géométrique $H_g$</span><span id="pmpHgVal">6.0 mCE</span></label>
            <input type="range" id="pmpHg" min="0" max="20" step="1" value="6" />
          </div>
          <div class="slider-group">
            <label><span>Résistance réseau $k$ (vannage)</span><span id="pmpKVal">0.012</span></label>
            <input type="range" id="pmpK" min="0.004" max="0.040" step="0.002" value="0.012" />
          </div>
          <div style="display:flex;gap:6px;margin-top:6px;">
            <button type="button" class="btn-secondary btn-xs" id="pmpClosed" style="flex:1;">Circuit fermé (Hg=0)</button>
            <button type="button" class="btn-primary btn-xs" id="pmpReset" style="flex:1;">↺ Nominal</button>
          </div>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="pmpCanvas" width="520" height="290"></canvas>
          <div class="sim-readout" id="pmpReadout"></div>
        </div>
      </div>
    </div>

    <!-- LABO 2 : ÉCHANGEUR CO-COURANT VS CONTRE-COURANT (DTLM & ε-NUT) -->
    <div class="card">
      <h3 style="margin-top:0;">🔥 Labo 2 — Échangeur Thermique : Profils $T_c(x)$, $T_f(x)$, DTLM &amp; $\\varepsilon$-NUT</h3>
      <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;">
        Bascule entre <strong>Contre-courant</strong> et <strong>Co-courant</strong> et règle la conductance $U\\cdot S$ et les débits calorifiques $\\dot{C}_c, \\dot{C}_f$ : observe que seul le contre-courant permet à $T_{fs}$ de dépasser $T_{cs}$ !
      </p>
      <div class="sim-grid">
        <div class="sim-controls">
          <div class="slider-group">
            <label><span>Configuration d'écoulement</span></label>
            <select id="hxMode" class="drill-input" style="min-width:100%;padding:7px;">
              <option value="cc" selected>Contre-courant (plus efficace)</option>
              <option value="co">Co-courant (parallèle)</option>
            </select>
          </div>
          <div class="slider-group">
            <label><span>Conductance $U\\cdot S$</span><span id="hxUaVal">6.0 kW/K</span></label>
            <input type="range" id="hxUa" min="0.5" max="20.0" step="0.5" value="6.0" />
          </div>
          <div class="slider-group">
            <label><span>Capacité chaud $\\dot{C}_c$</span><span id="hxCcVal">4.0 kW/K</span></label>
            <input type="range" id="hxCc" min="1.5" max="10.0" step="0.5" value="4.0" />
          </div>
          <div class="slider-group">
            <label><span>Capacité froid $\\dot{C}_f$</span><span id="hxCfVal">3.0 kW/K</span></label>
            <input type="range" id="hxCf" min="1.5" max="10.0" step="0.5" value="3.0" />
          </div>
          <div class="slider-group">
            <label><span>Entrées $T_{ce}$ / $T_{fe}$</span><span id="hxTVal">80 °C / 20 °C</span></label>
            <input type="range" id="hxTce" min="50" max="110" step="5" value="80" />
          </div>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="hxCanvas" width="520" height="270"></canvas>
          <div class="sim-readout" id="hxReadout"></div>
        </div>
      </div>
    </div>
  `;

  // ========================================================================
  // LABO 1 : Point de fonctionnement Pompe / Réseau
  // Pompe nominale (N0=100%) : H0(Q) = 32 - 0.011 * Q^2   (Q en m3/h, H en mCE)
  // À vitesse alpha = N/N0 : H(Q) = 32*alpha^2 - 0.011 * Q^2
  // ========================================================================
  const pN = container.querySelector("#pmpN");
  const pHg = container.querySelector("#pmpHg");
  const pK = container.querySelector("#pmpK");
  const pmpCanvas = container.querySelector("#pmpCanvas");
  const pmpCtx = pmpCanvas.getContext("2d");

  function updatePump() {
    const alpha = parseFloat(pN.value) / 100;
    const Hg = parseFloat(pHg.value);
    const k = parseFloat(pK.value);
    container.querySelector("#pmpNVal").textContent = `${Math.round(alpha * 100)} %`;
    container.querySelector("#pmpHgVal").textContent = `${Hg.toFixed(1)} mCE`;
    container.querySelector("#pmpKVal").textContent = k.toFixed(3);

    const Hmax0 = 32, aP = 0.011;
    // Intersection : Hmax0*alpha^2 - aP*Q^2 = Hg + k*Q^2 => Q = sqrt((Hmax0*alpha^2 - Hg)/(aP + k))
    const num = Hmax0 * alpha * alpha - Hg;
    const Qop = num > 0 ? Math.sqrt(num / (aP + k)) : 0;
    const Hop = Hg + k * Qop * Qop;

    // Référence nominale (alpha=1, k=0.012, Hg actuel)
    const num0 = Hmax0 - Hg;
    const Q0 = num0 > 0 ? Math.sqrt(num0 / (aP + 0.012)) : 0;
    const H0 = Hg + 0.012 * Q0 * Q0;

    // Puissance hydraulique (kW) et électrique (eta ~ 0.68)
    const eta = 0.68;
    const Phyd = (1000 * 9.81 * (Qop / 3600) * Hop) / 1000;
    const Pelec = Phyd / eta;
    const Pelec0 = ((1000 * 9.81 * (Q0 / 3600) * H0) / 1000) / eta;

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const W = pmpCanvas.width, H = pmpCanvas.height;
    pmpCtx.clearRect(0, 0, W, H);
    const padL = 48, padR = 18, padT = 18, padB = 34;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const Qmax = 65, HmaxAxis = 40;
    const toX = (q) => padL + (q / Qmax) * plotW;
    const toY = (h) => padT + plotH - (Math.min(HmaxAxis, Math.max(0, h)) / HmaxAxis) * plotH;

    // Grid
    pmpCtx.strokeStyle = isDark ? "#1f2937" : "#e2e8f0";
    pmpCtx.lineWidth = 1;
    for (let h = 0; h <= HmaxAxis; h += 10) {
      pmpCtx.beginPath(); pmpCtx.moveTo(padL, toY(h)); pmpCtx.lineTo(W - padR, toY(h)); pmpCtx.stroke();
    }
    for (let q = 0; q <= Qmax; q += 10) {
      pmpCtx.beginPath(); pmpCtx.moveTo(toX(q), padT); pmpCtx.lineTo(toX(q), H - padB); pmpCtx.stroke();
    }

    // Axes
    pmpCtx.strokeStyle = isDark ? "#94a3b8" : "#334155";
    pmpCtx.lineWidth = 1.6;
    pmpCtx.beginPath();
    pmpCtx.moveTo(padL, padT); pmpCtx.lineTo(padL, H - padB); pmpCtx.lineTo(W - padR, H - padB);
    pmpCtx.stroke();
    pmpCtx.fillStyle = isDark ? "#cbd5e1" : "#334155";
    pmpCtx.font = "10.5px sans-serif";
    pmpCtx.fillText("H (mCE)", 4, padT + 4);
    pmpCtx.fillText("Débit Q (m³/h)", W - 92, H - 8);
    for (let q = 0; q <= 60; q += 10) pmpCtx.fillText(`${q}`, toX(q) - 6, H - 18);
    for (let h = 0; h <= 40; h += 10) pmpCtx.fillText(`${h}`, 16, toY(h) + 4);

    // Courbe pompe nominale 100% (pointillée grise)
    pmpCtx.strokeStyle = isDark ? "rgba(148,163,184,0.45)" : "rgba(100,116,139,0.45)";
    pmpCtx.setLineDash([5, 4]); pmpCtx.lineWidth = 1.8;
    pmpCtx.beginPath();
    for (let q = 0; q <= Qmax; q += 1) {
      const h = Hmax0 - aP * q * q;
      if (h < 0) break;
      q === 0 ? pmpCtx.moveTo(toX(q), toY(h)) : pmpCtx.lineTo(toX(q), toY(h));
    }
    pmpCtx.stroke(); pmpCtx.setLineDash([]);

    // Courbe pompe à vitesse alpha (bleue)
    pmpCtx.strokeStyle = "#2563eb"; pmpCtx.lineWidth = 2.8;
    pmpCtx.beginPath();
    for (let q = 0; q <= Qmax; q += 0.5) {
      const h = Hmax0 * alpha * alpha - aP * q * q;
      if (h < 0) break;
      q === 0 ? pmpCtx.moveTo(toX(q), toY(h)) : pmpCtx.lineTo(toX(q), toY(h));
    }
    pmpCtx.stroke();

    // Courbe réseau Hg + k*Q^2 (rouge)
    pmpCtx.strokeStyle = "#dc2626"; pmpCtx.lineWidth = 2.6;
    pmpCtx.beginPath();
    for (let q = 0; q <= Qmax; q += 0.5) {
      const h = Hg + k * q * q;
      if (h > HmaxAxis) break;
      q === 0 ? pmpCtx.moveTo(toX(q), toY(h)) : pmpCtx.lineTo(toX(q), toY(h));
    }
    pmpCtx.stroke();

    // Point de fonctionnement M
    if (Qop > 0) {
      pmpCtx.strokeStyle = "#16a34a"; pmpCtx.setLineDash([3, 3]); pmpCtx.lineWidth = 1.4;
      pmpCtx.beginPath();
      pmpCtx.moveTo(toX(Qop), toY(Hop)); pmpCtx.lineTo(toX(Qop), H - padB);
      pmpCtx.moveTo(toX(Qop), toY(Hop)); pmpCtx.lineTo(padL, toY(Hop));
      pmpCtx.stroke(); pmpCtx.setLineDash([]);

      pmpCtx.fillStyle = "#16a34a";
      pmpCtx.beginPath(); pmpCtx.arc(toX(Qop), toY(Hop), 6.5, 0, Math.PI * 2); pmpCtx.fill();
      pmpCtx.strokeStyle = "#fff"; pmpCtx.lineWidth = 2; pmpCtx.stroke();
      pmpCtx.fillStyle = "#16a34a"; pmpCtx.font = "bold 11px sans-serif";
      pmpCtx.fillText(`M (${Qop.toFixed(1)} m³/h, ${Hop.toFixed(1)} m)`, toX(Qop) + 8, toY(Hop) - 8);
    }

    const gainPct = Pelec0 > 0 ? ((1 - Pelec / Pelec0) * 100) : 0;
    container.querySelector("#pmpReadout").innerHTML = `
      <div class="readout-item"><span>Débit $Q$</span><strong style="color:#16a34a;">${Qop.toFixed(1)} m³/h</strong><small>${(Qop / 3.6).toFixed(2)} L/s</small></div>
      <div class="readout-item"><span>Hauteur $H_{mt}$</span><strong style="color:#2563eb;">${Hop.toFixed(1)} mCE</strong><small>${(Hop / 10.2).toFixed(2)} bar</small></div>
      <div class="readout-item"><span>Puissance élec.</span><strong style="color:#d97706;">${Pelec.toFixed(2)} kW</strong><small>$P_{\\text{hyd}} = ${Phyd.toFixed(2)}\\text{ kW}$ ($\\eta=68\\%$)</small></div>
      <div class="readout-item"><span>Écart vs Nominal</span><strong style="color:${gainPct >= 0 ? "#16a34a" : "#dc2626"};">${gainPct >= 0 ? "−" + gainPct.toFixed(0) + " %" : "+" + (-gainPct).toFixed(0) + " %"}</strong><small>Ref : ${Pelec0.toFixed(2)} kW</small></div>
    `;
    if (window.renderMathSafe) window.renderMathSafe(container.querySelector("#pmpReadout"));
  }

  [pN, pHg, pK].forEach((el) => el.addEventListener("input", updatePump));
  container.querySelector("#pmpClosed").onclick = () => { pHg.value = 0; pN.value = 80; pK.value = 0.012; updatePump(); };
  container.querySelector("#pmpReset").onclick = () => { pHg.value = 6; pN.value = 100; pK.value = 0.012; updatePump(); };
  updatePump();

  // ========================================================================
  // LABO 2 : Échangeur Co-courant vs Contre-courant (Profils exacts)
  // ========================================================================
  const hxMode = container.querySelector("#hxMode");
  const hxUa = container.querySelector("#hxUa");
  const hxCc = container.querySelector("#hxCc");
  const hxCf = container.querySelector("#hxCf");
  const hxTce = container.querySelector("#hxTce");
  const hxCanvas = container.querySelector("#hxCanvas");
  const hxCtx = hxCanvas.getContext("2d");

  function updateHx() {
    const mode = hxMode.value; // "cc" or "co"
    const UA = parseFloat(hxUa.value); // kW/K
    const Cc = parseFloat(hxCc.value); // kW/K
    const Cf = parseFloat(hxCf.value); // kW/K
    const Tce = parseFloat(hxTce.value);
    const Tfe = 20;

    container.querySelector("#hxUaVal").textContent = `${UA.toFixed(1)} kW/K`;
    container.querySelector("#hxCcVal").textContent = `${Cc.toFixed(1)} kW/K`;
    container.querySelector("#hxCfVal").textContent = `${Cf.toFixed(1)} kW/K`;
    container.querySelector("#hxTVal").textContent = `${Tce} °C / ${Tfe} °C`;

    const Cmin = Math.min(Cc, Cf);
    const Cmax = Math.max(Cc, Cf);
    const Cr = Cmin / Cmax;
    const NUT = UA / Cmin;

    let eps = 0;
    if (mode === "co") {
      eps = (1 - Math.exp(-NUT * (1 + Cr))) / (1 + Cr);
    } else {
      if (Math.abs(1 - Cr) < 1e-4) eps = NUT / (1 + NUT);
      else eps = (1 - Math.exp(-NUT * (1 - Cr))) / (1 - Cr * Math.exp(-NUT * (1 - Cr)));
    }

    const Phi = eps * Cmin * (Tce - Tfe); // kW
    const Tcs = Tce - Phi / Cc;
    const Tfs = Tfe + Phi / Cf;

    const dT1 = mode === "cc" ? (Tce - Tfs) : (Tce - Tfe);
    const dT2 = mode === "cc" ? (Tcs - Tfe) : (Tcs - Tfs);
    const dtlm = Math.abs(dT1 - dT2) < 1e-3 ? dT1 : (dT1 - dT2) / Math.log(dT1 / dT2);

    // Profils spatiaux exacts Tc(u) et Tf(u) pour u = x/L in [0, 1]
    const Np = 80;
    const tcArr = [], tfArr = [];
    for (let i = 0; i <= Np; i++) {
      const u = i / Np;
      if (mode === "co") {
        const expTerm = Math.exp(-UA * (1 / Cc + 1 / Cf) * u);
        const dTu = (Tce - Tfe) * expTerm;
        const tc = Tce - ((Tce - Tfe) - dTu) * (1 / Cc) / (1 / Cc + 1 / Cf);
        const tf = tc - dTu;
        tcArr.push(tc); tfArr.push(tf);
      } else {
        const alpha = UA * (1 / Cc - 1 / Cf);
        if (Math.abs(alpha) < 1e-4) {
          tcArr.push(Tce - (Tce - Tcs) * u);
          tfArr.push(Tfs - (Tfs - Tfe) * u);
        } else {
          const dTu = dT1 * Math.exp(-alpha * u);
          const tc = Tce - (dTu - dT1) / (1 - Cc / Cf);
          const tf = tc - dTu;
          tcArr.push(tc); tfArr.push(tf);
        }
      }
    }

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const W = hxCanvas.width, H = hxCanvas.height;
    hxCtx.clearRect(0, 0, W, H);
    const padL = 46, padR = 26, padT = 20, padB = 32;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const Tmin = 10, Tmax = Math.max(100, Tce + 10);
    const toX = (u) => padL + u * plotW;
    const toY = (T) => padT + plotH - ((T - Tmin) / (Tmax - Tmin)) * plotH;

    // Grid
    hxCtx.strokeStyle = isDark ? "#1f2937" : "#e2e8f0"; hxCtx.lineWidth = 1;
    for (let T = 20; T <= Tmax; T += 20) {
      hxCtx.beginPath(); hxCtx.moveTo(padL, toY(T)); hxCtx.lineTo(W - padR, toY(T)); hxCtx.stroke();
    }

    // Axes
    hxCtx.strokeStyle = isDark ? "#94a3b8" : "#334155"; hxCtx.lineWidth = 1.6;
    hxCtx.beginPath();
    hxCtx.moveTo(padL, padT); hxCtx.lineTo(padL, H - padB); hxCtx.lineTo(W - padR, H - padB);
    hxCtx.stroke();
    hxCtx.fillStyle = isDark ? "#cbd5e1" : "#334155"; hxCtx.font = "10.5px sans-serif";
    hxCtx.fillText("T (°C)", 4, padT + 4);
    hxCtx.fillText("Position x / L le long de l'échangeur", padL + plotW / 2 - 90, H - 8);
    for (let T = 20; T <= Tmax; T += 20) hxCtx.fillText(`${T}°`, 12, toY(T) + 4);

    // Courbe fluide chaud (rouge)
    hxCtx.strokeStyle = "#dc2626"; hxCtx.lineWidth = 3;
    hxCtx.beginPath();
    tcArr.forEach((T, i) => { i === 0 ? hxCtx.moveTo(toX(i / Np), toY(T)) : hxCtx.lineTo(toX(i / Np), toY(T)); });
    hxCtx.stroke();

    // Courbe fluide froid (bleu)
    hxCtx.strokeStyle = "#2563eb"; hxCtx.lineWidth = 3;
    hxCtx.beginPath();
    tfArr.forEach((T, i) => { i === 0 ? hxCtx.moveTo(toX(i / Np), toY(T)) : hxCtx.lineTo(toX(i / Np), toY(T)); });
    hxCtx.stroke();

    // Labels températures aux bouts
    hxCtx.fillStyle = "#dc2626"; hxCtx.font = "bold 10.5px sans-serif";
    hxCtx.fillText(`Tce=${Tce}°`, padL + 4, toY(Tce) - 6);
    hxCtx.fillText(`Tcs=${Tcs.toFixed(1)}°`, W - padR - 58, toY(Tcs) - 6);
    hxCtx.fillStyle = "#2563eb";
    if (mode === "cc") {
      hxCtx.fillText(`Tfs=${Tfs.toFixed(1)}°`, padL + 4, toY(Tfs) + 14);
      hxCtx.fillText(`Tfe=${Tfe}°`, W - padR - 46, toY(Tfe) + 14);
    } else {
      hxCtx.fillText(`Tfe=${Tfe}°`, padL + 4, toY(Tfe) + 14);
      hxCtx.fillText(`Tfs=${Tfs.toFixed(1)}°`, W - padR - 58, toY(Tfs) + 14);
    }

    const cross = Tfs > Tcs;
    container.querySelector("#hxReadout").innerHTML = `
      <div class="readout-item"><span>Puissance $\\Phi$</span><strong style="color:#dc2626;">${Phi.toFixed(1)} kW</strong><small>$U\\cdot S\\cdot\\text{DTLM}$</small></div>
      <div class="readout-item"><span>Efficacité $\\varepsilon$</span><strong style="color:#16a34a;">${(eps * 100).toFixed(1)} %</strong><small>$\\text{NUT} = ${NUT.toFixed(2)}$, $C_r = ${Cr.toFixed(2)}$</small></div>
      <div class="readout-item"><span>DTLM</span><strong style="color:#2563eb;">${dtlm.toFixed(1)} K</strong><small>$\\Delta T_1=${dT1.toFixed(1)}$, $\\Delta T_2=${dT2.toFixed(1)}$</small></div>
      <div class="readout-item"><span>Croisement $T_{fs} > T_{cs}$</span><strong style="color:${cross ? "#16a34a" : "#64748b"};">${cross ? "OUI ✓" : "Non"}</strong><small>${mode === "cc" ? "Possible en contre-courant" : "Impossible en co-courant"}</small></div>
    `;
    if (window.renderMathSafe) window.renderMathSafe(container.querySelector("#hxReadout"));
  }

  [hxMode, hxUa, hxCc, hxCf, hxTce].forEach((el) => {
    el.addEventListener("input", updateHx);
    el.addEventListener("change", updateHx);
  });
  updateHx();
};


/* ==========================================================================
   Simulateurs Pédagogie, SysML & Multiphysique (window.AGREG_SIMS.pedago)
   Labo 1 : Explorateur interactif des 3 Écarts (CdC / Modèle / Réel) & Simscape
   Labo 2 : Générateur de Gabarit Pédagogique + Check-list Anti-Hors-Sujet Jury
   ========================================================================== */
window.AGREG_SIMS.pedago = function renderPedagoSimulators(container) {
  container.innerHTML = `
    <!-- LABO 1 : TRIANGLE DES 3 ÉCARTS INTERACTIF -->
    <div class="card">
      <h3 style="margin-top:0;">🔺 Labo 1 — Diagnostic interactif des 3 Écarts (Attendu / Simulé / Mesuré)</h3>
      <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;">
        Ajuste la valeur exigée par le <strong>Cahier des Charges (SysML)</strong>, la valeur <strong>Simulée (Simscape)</strong> et la valeur <strong>Mesurée (Réel)</strong> : observe en direct le diagnostic automatique des 3 écarts à rédiger en Épreuve 1 !
      </p>
      <div class="sim-grid">
        <div class="sim-controls">
          <div class="slider-group">
            <label><span>Exigence CdC (Seuil mini attendu)</span><span id="ecCdcVal">100</span></label>
            <input type="range" id="ecCdc" min="50" max="150" step="2" value="100" />
          </div>
          <div class="slider-group">
            <label><span>Valeur Simulée (Modèle Simscape)</span><span id="ecSimVal">108</span></label>
            <input type="range" id="ecSim" min="50" max="150" step="1" value="108" />
          </div>
          <div class="slider-group">
            <label><span>Valeur Mesurée (Essai réel)</span><span id="ecMesVal">96</span></label>
            <input type="range" id="ecMes" min="50" max="150" step="1" value="96" />
          </div>
          <div class="box-method" style="margin:8px 0 0;padding:10px 12px;font-size:0.8rem;" id="ecDiagBox"></div>
        </div>
        <div class="sim-canvas-wrap">
          <canvas id="ecCanvas" width="520" height="250"></canvas>
          <div class="sim-readout" id="ecReadout"></div>
        </div>
      </div>
    </div>

    <!-- LABO 2 : GÉNÉRATEUR DE GABARIT PÉDAGOGIQUE + CHECK-LIST JURY -->
    <div class="card">
      <h3 style="margin-top:0;">🎓 Labo 2 — Générateur de Gabarit Pédagogique &amp; Check-list Anti-Hors-Sujet Jury</h3>
      <p style="font-size:0.88rem;color:var(--text-muted);margin-top:0;">
        Sélectionne la <strong>filière</strong>, le <strong>système support</strong> et le <strong>livrable demandé par le sujet E1</strong> pour générer instantanément un plan contextualisé, puis coche les critères de la check-list jury pour vérifier ta rédaction !
      </p>
      <div class="sim-grid">
        <div class="sim-controls">
          <div class="slider-group">
            <label><span>Niveau / Filière visée</span></label>
            <select id="pedClass" class="drill-input" style="min-width:100%;padding:7px;">
              <option value="tle_si" selected>Terminale Spécialité SI (6 h)</option>
              <option value="tle_ac">Terminale STI2D — AC (Construction)</option>
              <option value="tle_ee">Terminale STI2D — EE (Énergie / CVC)</option>
              <option value="pre_i2d">Première STI2D — I2D (Tronc commun)</option>
            </select>
          </div>
          <div class="slider-group">
            <label><span>Système technique du dossier</span></label>
            <select id="pedSys" class="drill-input" style="min-width:100%;padding:7px;">
              <option value="centri" selected>Centrifugeuse LuneXplorer (E1 2026)</option>
              <option value="metha">Agitateur de Méthaniseur (E1 2025)</option>
              <option value="cta">CTA Double-Flux / Free-Cooling (E2)</option>
              <option value="passerelle">Passerelle métallique / Bassin BA (E2)</option>
            </select>
          </div>
          <div class="slider-group">
            <label><span>Livrable demandé par le sujet</span></label>
            <select id="pedDeliv" class="drill-input" style="min-width:100%;padding:7px;">
              <option value="seq" selected>Séquence pédagogique (6–10 h)</option>
              <option value="proto">Protocole expérimental (TP / DR)</option>
              <option value="grille">Grille d'évaluation (3 niveaux)</option>
            </select>
          </div>
          <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);">
            <div style="font-size:0.82rem;font-weight:700;margin-bottom:6px;">✅ Check-list Anti-Hors-Sujet (<span id="pedScore">0/6</span>) :</div>
            <label style="display:flex;gap:7px;font-size:0.8rem;margin-bottom:5px;cursor:pointer;"><input type="checkbox" class="ped-chk"> Classe &amp; compétences du BO citées</label>
            <label style="display:flex;gap:7px;font-size:0.8rem;margin-bottom:5px;cursor:pointer;"><input type="checkbox" class="ped-chk"> Problématique ancrée sur le système réel</label>
            <label style="display:flex;gap:7px;font-size:0.8rem;margin-bottom:5px;cursor:pointer;"><input type="checkbox" class="ped-chk"> Exigence SysML (id + seuil) mentionnée</label>
            <label style="display:flex;gap:7px;font-size:0.8rem;margin-bottom:5px;cursor:pointer;"><input type="checkbox" class="ped-chk"> Sécurité / Unités SI / Progressivité vérifiées</label>
            <label style="display:flex;gap:7px;font-size:0.8rem;margin-bottom:5px;cursor:pointer;"><input type="checkbox" class="ped-chk"> Indicateurs observables (sans « bien/moyen »)</label>
            <label style="display:flex;gap:7px;font-size:0.8rem;cursor:pointer;"><input type="checkbox" class="ped-chk"> Différenciation / Remédiation proposée</label>
          </div>
        </div>
        <div class="sim-canvas-wrap" style="text-align:left;padding:16px;">
          <div id="pedPreview" style="font-size:0.88rem;line-height:1.55;"></div>
        </div>
      </div>
    </div>
  `;

  // ========================================================================
  // LABO 1 : Triangle des 3 Écarts
  // ========================================================================
  const eCdc = container.querySelector("#ecCdc");
  const eSim = container.querySelector("#ecSim");
  const eMes = container.querySelector("#ecMes");
  const ecCanvas = container.querySelector("#ecCanvas");
  const ecCtx = ecCanvas.getContext("2d");

  function updateEcarts() {
    const cdc = parseFloat(eCdc.value);
    const sim = parseFloat(eSim.value);
    const mes = parseFloat(eMes.value);
    container.querySelector("#ecCdcVal").textContent = `${cdc}`;
    container.querySelector("#ecSimVal").textContent = `${sim}`;
    container.querySelector("#ecMesVal").textContent = `${mes}`;

    const ok1 = sim >= cdc;
    const ok2 = mes >= cdc;
    const e3Pct = (Math.abs(mes - sim) / sim) * 100;
    const ok3 = e3Pct <= 5.0;

    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const W = ecCanvas.width, H = ecCanvas.height;
    ecCtx.clearRect(0, 0, W, H);
    const txt = isDark ? "#f1f5f9" : "#0f172a";

    // Barres comparatives visuelles
    const padL = 70, padR = 30, padT = 32, padB = 34;
    const plotW = W - padL - padR, plotH = H - padT - padB;
    const maxV = 160;
    const toH = (v) => (v / maxV) * plotH;

    // Ligne seuil CdC
    const yCdc = padT + plotH - toH(cdc);
    ecCtx.strokeStyle = "#dc2626"; ecCtx.setLineDash([6, 4]); ecCtx.lineWidth = 2;
    ecCtx.beginPath(); ecCtx.moveTo(padL - 10, yCdc); ecCtx.lineTo(W - padR, yCdc); ecCtx.stroke();
    ecCtx.setLineDash([]);
    ecCtx.fillStyle = "#dc2626"; ecCtx.font = "bold 11px sans-serif";
    ecCtx.fillText(`Seuil CdC = ${cdc}`, padL - 6, yCdc - 7);

    const bars = [
      { lbl: "Attendu (CdC)", val: cdc, col: "#dc2626" },
      { lbl: "Simulé (Modèle)", val: sim, col: "#2563eb" },
      { lbl: "Mesuré (Réel)", val: mes, col: "#16a34a" }
    ];
    const bw = 82;
    bars.forEach((b, idx) => {
      const bx = padL + 32 + idx * 138;
      const bh = toH(b.val);
      const by = padT + plotH - bh;
      ecCtx.fillStyle = b.col;
      ecCtx.globalAlpha = 0.24;
      ecCtx.fillRect(bx, by, bw, bh);
      ecCtx.globalAlpha = 1.0;
      ecCtx.strokeStyle = b.col; ecCtx.lineWidth = 2.4;
      ecCtx.strokeRect(bx, by, bw, bh);
      ecCtx.fillStyle = txt; ecCtx.font = "bold 13px sans-serif"; ecCtx.textAlign = "center";
      ecCtx.fillText(`${b.val}`, bx + bw / 2, by - 8);
      ecCtx.font = "bold 11px sans-serif";
      ecCtx.fillText(b.lbl, bx + bw / 2, H - 12);
    });
    ecCtx.textAlign = "left";

    let diag = "";
    if (ok1 && ok2 && ok3) diag = "✅ <strong>Situation idéale :</strong> le modèle est fidèle au réel (Écart 3 ≤ 5 %) et le système respecte le cahier des charges !";
    else if (ok1 && !ok2) diag = "⚠️ <strong>Piège classique !</strong> Le modèle semblait valider le CdC (Écart 1 OK), mais le système réel échoue (Écart 2 KO) : le modèle est trop optimiste (frottements/pertes négligés) $\\to$ <strong>recaler le modèle puis redimensionner</strong> !";
    else if (!ok3) diag = "🔧 <strong>Modèle à recaler :</strong> l'Écart 3 vaut " + e3Pct.toFixed(1) + " % (> 5 %). Il faut affiner les hypothèses physiques du modèle Simscape avant de l'utiliser pour dimensionner.";
    else diag = "❌ <strong>Non conforme au CdC :</strong> le modèle est fidèle mais le système ne tient pas l'exigence attendue $\\to$ modifier le dimensionnement (moteur, isolant, section).";

    container.querySelector("#ecDiagBox").innerHTML = diag;
    container.querySelector("#ecReadout").innerHTML = `
      <div class="readout-item"><span>Écart 1 (CdC / Simu)</span><strong style="color:${ok1 ? "#16a34a" : "#dc2626"};">${ok1 ? "Conforme ✓" : "Non conforme ❌"}</strong><small>${sim} vs ${cdc}</small></div>
      <div class="readout-item"><span>Écart 2 (CdC / Réel)</span><strong style="color:${ok2 ? "#16a34a" : "#dc2626"};">${ok2 ? "Conforme ✓" : "Non conforme ❌"}</strong><small>${mes} vs ${cdc}</small></div>
      <div class="readout-item"><span>Écart 3 (Simu / Réel)</span><strong style="color:${ok3 ? "#16a34a" : "#d97706"};">${e3Pct.toFixed(1)} %</strong><small>${ok3 ? "Modèle validé (≤5%) ✓" : "Modèle à recaler (>5%)"}</small></div>
    `;
    if (window.renderMathSafe) {
      window.renderMathSafe(container.querySelector("#ecDiagBox"));
      window.renderMathSafe(container.querySelector("#ecReadout"));
    }
  }

  [eCdc, eSim, eMes].forEach((el) => el.addEventListener("input", updateEcarts));
  updateEcarts();

  // ========================================================================
  // LABO 2 : Générateur de Gabarit Pédagogique + Check-list Jury
  // ========================================================================
  const pClass = container.querySelector("#pedClass");
  const pSys = container.querySelector("#pedSys");
  const pDeliv = container.querySelector("#pedDeliv");
  const preview = container.querySelector("#pedPreview");
  const chks = container.querySelectorAll(".ped-chk");
  const scoreEl = container.querySelector("#pedScore");

  const classMap = {
    tle_si: { name: "Terminale Spécialité SI", focus: "Modélisation PFD/TEC, multiphysique Simscape, Python et démarche des 3 écarts", comp: "Analyser (C1), Modéliser (C2), Simuler (C3), Expérimenter (C4)" },
    tle_ac: { name: "Terminale STI2D — Spécialité AC", focus: "Descente de charges, Eurocodes, RDM, enveloppe thermique et maquette BIM (IFC)", comp: "O1-Analyser, O3-Modéliser, O4-Expérimenter, O6-Communiquer" },
    tle_ee: { name: "Terminale STI2D — Spécialité EE", focus: "Bilans énergétiques, CTA/CVC, moteurs/variateurs, rendements et ACV", comp: "O1-Analyser, O3-Modéliser, O4-Expérimenter, O6-Communiquer" },
    pre_i2d: { name: "Première STI2D — I2D (Tronc commun)", focus: "Chaîne d'énergie/information, bilans de puissance simples, approche inductive guidée", comp: "CO1-Analyser un besoin, CO3-Identifier flux, CO4-Mesurer" }
  };

  const sysMap = {
    centri: { name: "Centrifugeuse LuneXplorer (E1 2026)", req: "Ex. 1.30.2 (3g ventre-dos, ≤ 0,1g latéral, N ≤ 22 tr/min)", mesure: "accéléromètre 3 axes + codeur optique absolu" },
    metha: { name: "Agitateur de Méthaniseur (E1 2025)", req: "Ex. brassage homogène + rendement énergétique variateur", mesure: "couplemètre + wattmètre triphasé + tachymètre" },
    cta: { name: "CTA Double-Flux avec Free-Cooling (E2)", req: "Ex. efficacité récupérateur ≥ 80 % et bruit ≤ NR 30", mesure: "sondes Pt100 + anémomètre + sonomètre par octave" },
    passerelle: { name: "Passerelle métallique / Bassin BA (E2)", req: "Ex. flèche ELS ≤ L/300, stabilité ELU et impact carbone RE2020", mesure: "comparateur de flèche / jauges de déformation + maquette IFC" }
  };

  function updatePedagoPreview() {
    const cl = classMap[pClass.value];
    const sy = sysMap[pSys.value];
    const dl = pDeliv.value;

    let html = `
      <div style="margin-bottom:10px;padding:10px 12px;border-radius:8px;background:var(--primary-soft);border-left:4px solid var(--primary);">
        <strong>Cadrage :</strong> ${cl.name} &nbsp;•&nbsp; <strong>Support :</strong> ${sy.name}<br>
        <small><strong>Compétences BO :</strong> ${cl.comp} &nbsp;|&nbsp; <strong>Exigence :</strong> ${sy.req}</small>
      </div>
    `;

    if (dl === "seq") {
      html += `
        <h4 style="margin:8px 0 6px;color:var(--primary);">📋 Trame de Séquence Contextualisée (8 h)</h4>
        <ol style="margin:0;padding-left:18px;">
          <li><strong>Séance 1 — Accroche &amp; Problématique (1 h, classe entière) :</strong> Lecture du diagramme SysML <code>req</code> de <em>${sy.name}</em> (${sy.req}) ; formulation de la problématique technique.</li>
          <li><strong>Séance 2 — Modélisation (2 h, TD demi-groupe) :</strong> ${cl.focus}. Construction du modèle analytique + vérification des unités SI.</li>
          <li><strong>Séance 3 — Investigation &amp; TP (3 h, îlots) :</strong> Mesures expérimentales (${sy.mesure}) + comparaison au modèle numérique (<strong>calcul des 3 écarts</strong>).</li>
          <li><strong>Séance 4 — Structuration (1 h, classe entière) :</strong> Co-construction de la <strong>Fiche Connaissances (1 page A4)</strong> + 2 exercices flash.</li>
          <li><strong>Séance 5 — Évaluation &amp; Remédiation (1 h, individuel) :</strong> Devoir sommatif aligné (questions indépendantes avec valeurs de secours) + remédiation différenciée.</li>
        </ol>
      `;
    } else if (dl === "proto") {
      html += `
        <h4 style="margin:8px 0 6px;color:var(--success);">🔬 Trame de Protocole Expérimental (6 blocs)</h4>
        <ol style="margin:0;padding-left:18px;">
          <li><strong>Objectif :</strong> Vérifier sur <em>${sy.name}</em> le respect de <strong>${sy.req}</strong>.</li>
          <li><strong>Chaîne de mesure :</strong> Capteurs choisis (${sy.mesure}), calibre adapté et précision vérifiée.</li>
          <li><strong>Acquisition :</strong> Réglage $f_{\\text{ech}} > 2 f_{\\max}$ (Shannon), durée de l'essai stabilisé, export CSV.</li>
          <li><strong>Mode opératoire &amp; Sécurité :</strong> Vérification carters / EPI / Arrêt d'urgence $\\to$ Tarage (zéro capteur) $\\to$ 3 mesures répétées (fidélité).</li>
          <li><strong>Exploitation :</strong> Filtrage éventuel, conversions SI et calcul de la grandeur cible.</li>
          <li><strong>Conclusion (3 Écarts) :</strong> Calcul de l'écart relatif $\\dfrac{|X_{\\text{mes}} - X_{\\text{sim}}|}{X_{\\text{sim}}}\\times 100$ et validation de l'exigence SysML.</li>
        </ol>
      `;
    } else {
      html += `
        <h4 style="margin:8px 0 6px;color:#b45309;">📊 Modèle de Grille d'Évaluation (Indicateurs observables)</h4>
        <table class="data-table" style="font-size:0.8rem;">
          <thead><tr><th>Critère</th><th>Indicateurs observables</th><th>Niv. 1</th><th>Niv. 2</th><th>Niv. 3</th></tr></thead>
          <tbody>
            <tr><td><strong>Modélisation</strong></td><td>Pose les hypothèses, écrit la loi physique sur <em>${sy.name}</em></td><td>Absent / erroné</td><td>Partiel ou avec guidage</td><td>Complet et justifié</td></tr>
            <tr><td><strong>Rigueur SI</strong></td><td>Conversions SI justes, AN exacte, unité finale présente</td><td>Erreur &gt; ×10 ou sans unité</td><td>1 erreur de conversion mineure</td><td>AN et unités SI exactes</td></tr>
            <tr><td><strong>Conclusion CdC</strong></td><td>Compare au seuil (${sy.req}) et conclut</td><td>Pas de conclusion</td><td>Conclut sans citer le seuil</td><td>Validation chiffrée et argumentée</td></tr>
          </tbody>
        </table>
        <p style="margin:6px 0 0;font-size:0.82rem;"><strong>Remédiation ciblée :</strong> Niv. 1–2 $\\to$ fiche-outil conversions SI + coup de pouce guidé ; Niv. 3 $\\to$ question d'approfondissement (prise en compte des pertes / encrassement).</p>
      `;
    }

    preview.innerHTML = html;
    if (window.renderMathSafe) window.renderMathSafe(preview);
  }

  function updateScore() {
    const checked = Array.from(chks).filter((c) => c.checked).length;
    scoreEl.textContent = `${checked}/${chks.length}`;
    scoreEl.style.color = checked === chks.length ? "#16a34a" : (checked >= 4 ? "#d97706" : "#dc2626");
  }

  [pClass, pSys, pDeliv].forEach((el) => el.addEventListener("change", updatePedagoPreview));
  chks.forEach((c) => c.addEventListener("change", updateScore));
  updatePedagoPreview();
  updateScore();
};
