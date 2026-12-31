window.AGREG_DATA.maths = {
  "id": "maths",
  "shortTitle": "1. Maths (Socle)",
  "title": "Mathématiques indispensables (Lycée → Bac+2)",
  "icon": "📐",
  "criticite": "Indispensable",
  "epreuve": "Transversal E1 & E2",
  "ready": true,
  "description": "Le socle calculatoire expliqué simplement et en images : conversions SI, homogénéité, cercle trigonométrique & projections, vecteurs, dérivées/intégrales, logarithmes (dB, bits, DTLM), 2nd degré, complexes, EDO 1er/2nd ordre et incertitudes.",
  "lessons": [
    {
      "id": "maths_f1",
      "shortTitle": "F1. Unités SI & Homogénéité",
      "title": "Fiche 1 — Unités SI, conversions réflexes & homogénéité",
      "criticite": "Indispensable",
      "readTime": "12 min",
      "annales": "Reproche n°2 du jury (2022–2026) — Présent dans 100 % des sujets",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Règle d'or :</strong> si tu convertis <em>toutes</em> tes données en unités de base ($\\text{m}$, $\\text{kg}$, $\\text{s}$, $\\text{A}$, $\\text{K}$) avant de calculer, ton résultat sort forcément dans la bonne unité SI ($\\text{N}$, $\\text{W}$, $\\text{Pa}$, $\\text{J}$).</li>\n                <li><strong>Vitesse de rotation :</strong> $\\omega\\text{ [rad/s]} = \\dfrac{2\\pi\\,N\\text{ [tr/min]}}{60} \\approx \\dfrac{N}{9{,}55}$</li>\n                <li><strong>Débits :</strong> $1\\text{ m}^3\\text{/h} = \\dfrac{1}{3600}\\text{ m}^3\\text{/s}$ &nbsp;|&nbsp; $1\\text{ L/s} = 10^{-3}\\text{ m}^3\\text{/s} = 3{,}6\\text{ m}^3\\text{/h}$</li>\n                <li><strong>Pressions & Contraintes :</strong> $1\\text{ bar} = 10^5\\text{ Pa} \\approx 10{,}2\\text{ mCE}$ &nbsp;|&nbsp; $\\mathbf{1\\text{ MPa} = 1\\text{ N/mm}^2}$</li>\n                <li><strong>Puissances de longueurs (piège n°1 !) :</strong> $1\\text{ cm}^2 = 10^{-4}\\text{ m}^2$, $1\\text{ cm}^3 = 10^{-6}\\text{ m}^3$, $\\mathbf{1\\text{ cm}^4 = 10^{-8}\\text{ m}^4}$, $\\mathbf{1\\text{ mm}^4 = 10^{-12}\\text{ m}^4}$.</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Pourquoi les puissances de 10 explosent quand on change de dimension ?",
          "html": "\n                      <p>Une erreur très fréquente consiste à croire que $1\\text{ cm}^2 = 10^{-2}\\text{ m}^2$. En réalité, quand on passe d'une longueur à une surface, un volume ou un moment quadratique (en RDM), <strong>le facteur de conversion est multiplié par lui-même autant de fois que la puissance</strong> :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 155\" width=\"440\" height=\"148\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- 1D : cm -->\n    <rect x=\"10\" y=\"18\" width=\"98\" height=\"122\" rx=\"8\" fill=\"rgba(37,99,235,0.06)\" stroke=\"#cbd5e1\"/>\n    <text x=\"59\" y=\"37\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">Longueur (1D)</text>\n    <line x1=\"28\" y1=\"72\" x2=\"90\" y2=\"72\" stroke=\"#2563eb\" stroke-width=\"3.5\"/>\n    <circle cx=\"28\" cy=\"72\" r=\"3\" fill=\"#2563eb\"/><circle cx=\"90\" cy=\"72\" r=\"3\" fill=\"#2563eb\"/>\n    <text x=\"59\" y=\"64\" text-anchor=\"middle\" font-size=\"11\" fill=\"#334155\">1 cm</text>\n    <text x=\"59\" y=\"102\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">10⁻² m</text>\n    <text x=\"59\" y=\"124\" text-anchor=\"middle\" font-size=\"10\" fill=\"#64748b\">exposant 1</text>\n\n    <!-- 2D : cm2 -->\n    <rect x=\"122\" y=\"18\" width=\"98\" height=\"122\" rx=\"8\" fill=\"rgba(22,163,74,0.06)\" stroke=\"#cbd5e1\"/>\n    <text x=\"171\" y=\"37\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#16a34a\">Surface (2D)</text>\n    <rect x=\"150\" y=\"50\" width=\"42\" height=\"36\" fill=\"rgba(22,163,74,0.22)\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <text x=\"171\" y=\"72\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#166534\">1 cm²</text>\n    <text x=\"171\" y=\"104\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">10⁻⁴ m²</text>\n    <text x=\"171\" y=\"124\" text-anchor=\"middle\" font-size=\"10\" fill=\"#64748b\">(10⁻²)²</text>\n\n    <!-- 3D : cm3 -->\n    <rect x=\"234\" y=\"18\" width=\"98\" height=\"122\" rx=\"8\" fill=\"rgba(245,158,11,0.07)\" stroke=\"#cbd5e1\"/>\n    <text x=\"283\" y=\"37\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#d97706\">Volume (3D)</text>\n    <rect x=\"262\" y=\"58\" width=\"32\" height=\"28\" fill=\"rgba(245,158,11,0.25)\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n    <polygon points=\"262,58 273,48 305,48 294,58\" fill=\"rgba(245,158,11,0.15)\" stroke=\"#d97706\" stroke-width=\"1.5\"/>\n    <polygon points=\"294,58 305,48 305,76 294,86\" fill=\"rgba(245,158,11,0.35)\" stroke=\"#d97706\" stroke-width=\"1.5\"/>\n    <text x=\"283\" y=\"104\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">10⁻⁶ m³</text>\n    <text x=\"283\" y=\"124\" text-anchor=\"middle\" font-size=\"10\" fill=\"#64748b\">(10⁻²)³</text>\n\n    <!-- 4D : cm4 -->\n    <rect x=\"346\" y=\"18\" width=\"104\" height=\"122\" rx=\"8\" fill=\"rgba(220,38,38,0.07)\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n    <text x=\"398\" y=\"37\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#dc2626\">Inertie RDM</text>\n    <text x=\"398\" y=\"68\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#dc2626\">I (cm⁴)</text>\n    <text x=\"398\" y=\"84\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#991b1b\">Profilés acier</text>\n    <text x=\"398\" y=\"104\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#dc2626\">10⁻⁸ m⁴</text>\n    <text x=\"398\" y=\"124\" text-anchor=\"middle\" font-size=\"10\" fill=\"#991b1b\">(10⁻²)⁴ !</text>\n  </svg>\n  <div class=\"svg-caption\">À chaque dimension ajoutée, on multiplie l'exposant de 10 : c'est pour cela que 1 cm⁴ = 10⁻⁸ m⁴.</div>\n</div>\n\n                      <p>De la même façon, avec les millimètres ($1\\text{ mm} = 10^{-3}\\text{ m}$) : $1\\text{ mm}^2 = 10^{-6}\\text{ m}^2$, $1\\text{ mm}^3 = 10^{-9}\\text{ m}^3$ et $1\\text{ mm}^4 = 10^{-12}\\text{ m}^4$.</p>\n                    "
        },
        {
          "heading": "2. Deux conversions que l'on retrouve dans presque tous les sujets",
          "html": "\n                      <p>En SII-IC, deux passerelles reviennent constamment : passer des <strong>tours par minute</strong> aux <strong>radians par seconde</strong> (pour les moteurs, pompes, centrifugeuses), et passer des <strong>bars / MPa</strong> aux <strong>Pascals / mCE</strong> (pour l'hydraulique et la RDM) :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 150\" width=\"440\" height=\"145\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Roue tr/min -> rad/s -->\n    <rect x=\"8\" y=\"10\" width=\"215\" height=\"130\" rx=\"8\" fill=\"rgba(37,99,235,0.05)\" stroke=\"#cbd5e1\"/>\n    <text x=\"115\" y=\"29\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">Rotation : tr/min ↔ rad/s</text>\n    <circle cx=\"64\" cy=\"82\" r=\"34\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n    <path d=\"M 64 48 A 34 34 0 1 1 34 66\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"3\"/>\n    <text x=\"64\" y=\"86\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">1 tour</text>\n    <text x=\"64\" y=\"100\" text-anchor=\"middle\" font-size=\"10\" fill=\"#d97706\">= 2π rad</text>\n    <text x=\"158\" y=\"68\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">ω = 2π·N / 60</text>\n    <text x=\"158\" y=\"88\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#16a34a\">≈ N / 9,55</text>\n    <text x=\"158\" y=\"112\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#64748b\">Ex : 1500 tr/min ≈ 157 rad/s</text>\n\n    <!-- Droite : Colonne d'eau 1 bar = 10.2 mCE -->\n    <rect x=\"236\" y=\"10\" width=\"215\" height=\"130\" rx=\"8\" fill=\"rgba(2,132,199,0.05)\" stroke=\"#cbd5e1\"/>\n    <text x=\"343\" y=\"29\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0284c7\">Pression : bar ↔ Pa ↔ mCE</text>\n    <rect x=\"260\" y=\"46\" width=\"32\" height=\"76\" fill=\"rgba(2,132,199,0.25)\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n    <text x=\"276\" y=\"88\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#0369a1\">Eau</text>\n    <line x1=\"252\" y1=\"46\" x2=\"252\" y2=\"122\" stroke=\"#0284c7\" stroke-width=\"1.5\"/>\n    <text x=\"247\" y=\"88\" text-anchor=\"end\" font-size=\"10\" font-weight=\"bold\" fill=\"#0284c7\">10,2 m</text>\n    <text x=\"372\" y=\"65\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">1 bar = 10⁵ Pa</text>\n    <text x=\"372\" y=\"85\" text-anchor=\"middle\" font-size=\"11\" fill=\"#0284c7\">≈ 10,2 mCE</text>\n    <text x=\"372\" y=\"110\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">1 MPa = 1 N/mm²</text>\n  </svg>\n  <div class=\"svg-caption\">Deux images mentales qui sauvent des points : 1 tour = 2π rad (en 60 s) et 1 bar ≈ une colonne d'eau de 10 m.</div>\n</div>\n\n                      <table class=\"data-table\">\n                        <thead><tr><th>Grandeur</th><th>Unité SI</th><th>Pièges fréquents dans les sujets</th></tr></thead>\n                        <tbody>\n                          <tr><td>Force $F$</td><td>$\\text{N}$</td><td>$1\\text{ daN} = 10\\text{ N}$ ; $1\\text{ kN} = 10^3\\text{ N}$ ; $1\\text{ tonne} \\approx 10\\text{ kN}$ (exact : $9{,}81\\text{ kN}$)</td></tr>\n                          <tr><td>Énergie $E$</td><td>$\\text{J}$ ($\\text{W}\\cdot\\text{s}$)</td><td>$1\\text{ kWh} = 1000\\text{ W}\\times 3600\\text{ s} = \\mathbf{3{,}6\\text{ MJ}}$</td></tr>\n                          <tr><td>Inertie $J$ vs $I_G$</td><td>$\\text{kg}\\cdot\\text{m}^2$ vs $\\text{m}^4$</td><td>$J$ (dynamique) dépend de la <strong>masse</strong> ; $I_G$ (RDM) dépend uniquement de la <strong>forme</strong> !</td></tr>\n                          <tr><td>Résistance thermique</td><td>$\\text{K/W}$ vs $\\text{m}^2\\cdot\\text{K/W}$</td><td>Globale $R_{th} = e/(\\lambda S)$ en $\\text{K/W}$ ; surfacique $R = e/\\lambda$ en $\\text{m}^2\\cdot\\text{K/W}$</td></tr>\n                        </tbody>\n                      </table>\n                    "
        },
        {
          "heading": "3. Vérifier l'homogénéité d'une formule en 10 secondes",
          "html": "\n                      <p>Vérifier l'homogénéité, c'est simplement vérifier que l'on ne compare pas des « mètres » avec des « kilogrammes » :</p>\n                      <ol>\n                        <li><strong>Dans une addition $A + B$ :</strong> $A$ et $B$ doivent avoir exactement la même unité (ex. dans Bernoulli en mCE, les 3 termes sont des mètres).</li>\n                        <li><strong>Dans $\\sin(\\dots)$, $\\cos(\\dots)$, $\\ln(\\dots)$, $e^{(\\dots)}$ :</strong> ce qui est à l'intérieur est toujours <strong>sans unité</strong> (un rapport de deux grandeurs identiques, ou un angle en radians).</li>\n                        <li><strong>Astuce « béton / acier » :</strong> $1\\text{ MPa} = 1\\text{ N/mm}^2$. Si tu exprimes les forces en $\\text{N}$ et les cotes en $\\text{mm}$, tes contraintes sortent directement en $\\text{MPa}$ sans aucune puissance de 10 à manipuler !</li>\n                      </ol>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Utiliser $N$ (en tr/min) au lieu de $\\omega$ (en rad/s)</strong> dans $P = C\\cdot\\omega$ ou $a_n = R\\omega^2$ : résultat faux d'un facteur $\\approx 9{,}55$ (ou $91$ au carré !).</li>\n                <li><strong>Oublier l'exposant 4</strong> sur les moments quadratiques en $\\text{cm}^4$ lus dans les catalogues de poutrelles acier.</li>\n                <li><strong>Ajouter $273{,}15$ à un écart de température $\\Delta T$ :</strong> entre $19\\,^\\circ\\text{C}$ et $-4\\,^\\circ\\text{C}$, l'écart vaut $23\\,^\\circ\\text{C} = \\mathbf{23\\text{ K}}$ (jamais $23 + 273{,}15$ !).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (Q3 E2 2025 — Passerelle métallique) :</strong> Calculer la fréquence propre $f_1 = \\dfrac{\\pi}{2L^2}\\sqrt{\\dfrac{E\\cdot I}{\\rho\\cdot S}}$ d'une poutre HEA 400 de portée $L = 11{,}20\\text{ m}$, avec $E = 210\\text{ GPa}$, $I = 45\\,069\\text{ cm}^4$ et $\\rho S = 295\\text{ kg}\\cdot\\text{m}^{-1}$.</p>\n              <p><strong>1. Conversion en unités SI :</strong> $L = 11{,}20\\text{ m}$ ; $E = 210\\times 10^9\\text{ Pa}$ ; $I = 45\\,069\\times 10^{-8}\\text{ m}^4$ ; $\\rho S = 295\\text{ kg}\\cdot\\text{m}^{-1}$.</p>\n              <p><strong>2. Contrôle d'homogénéité :</strong> $\\left[\\dfrac{E\\cdot I}{\\rho S}\\right] = \\dfrac{(\\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2})\\cdot\\text{m}^4}{\\text{kg}\\cdot\\text{m}^{-1}} = \\text{m}^4\\cdot\\text{s}^{-2} \\implies \\sqrt{\\cdots}$ en $\\text{m}^2\\cdot\\text{s}^{-1} \\implies$ divisé par $L^2$ donne $\\text{s}^{-1} = \\text{Hz}$.</p>\n              <p><strong>3. Application numérique :</strong> $f_1 = \\dfrac{\\pi}{2\\times 11{,}20^2}\\sqrt{\\dfrac{210\\times 10^9 \\times 45\\,069\\times 10^{-8}}{295}} \\approx \\mathbf{7{,}09\\text{ Hz}}$.</p>\n              <p><strong>4. Conclusion :</strong> $f_1 = 7{,}09\\text{ Hz} > 5\\text{ Hz}$ (plage 4 SETRA), le confort vibratoire est validé.</p>\n            "
    },
    {
      "id": "maths_f2",
      "shortTitle": "F2. Géométrie & Projections",
      "title": "Fiche 2 — Géométrie, cercle trigonométrique & projections de repères",
      "criticite": "Indispensable",
      "readTime": "14 min",
      "annales": "E1 2026 (Terradome & siège 16,5°), E2 2025 (portique 2,2°), E2 2026 (bassin circulaire)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Sphère coupée à hauteur $h$ :</strong> par Pythagore, le rayon du cercle de coupe vaut $R_{\\text{coupe}} = \\sqrt{2rh - h^2}$.</li>\n                <li><strong>Volumes usuels :</strong> Cylindre $V = \\pi R^2 h = \\dfrac{\\pi D^2}{4}h$ &nbsp;|&nbsp; Cône $V = \\dfrac{1}{3}\\pi R^2 h$ &nbsp;|&nbsp; Sphère $V = \\dfrac{4}{3}\\pi R^3$ &nbsp;|&nbsp; Guldin $V = 2\\pi R_G S$.</li>\n                <li><strong>Cercle trigonométrique :</strong> $\\cos(\\theta)$ = abscisse (horizontale), $\\sin(\\theta)$ = ordonnée (verticale), $\\cos^2\\theta + \\sin^2\\theta = 1$, $\\tan\\theta = \\dfrac{\\sin\\theta}{\\cos\\theta}$.</li>\n                <li><strong>Projections d'un repère $R_1$ tourné de $+\\theta$ autour de $\\vec{z}_0$ :</strong>\n                  $$\\vec{x}_1 = \\cos\\theta\\,\\vec{x}_0 + \\sin\\theta\\,\\vec{y}_0 \\qquad\\text{et}\\qquad \\vec{y}_1 = -\\sin\\theta\\,\\vec{x}_0 + \\cos\\theta\\,\\vec{y}_0$$\n                </li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Pythagore dans une sphère & volumes usuels (métré béton / acier)",
          "html": "\n                      <p>Dans les sujets de construction, on calcule souvent un volume de béton ou un rayon de coupe dans un dôme. L'astuce consiste toujours à <strong>repérer un triangle rectangle</strong> sur la vue en coupe :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 430 215\" width=\"415\" height=\"205\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"arrB\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\">\n        <path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#2563eb\"/>\n      </marker>\n    </defs>\n    <circle cx=\"165\" cy=\"118\" r=\"82\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"5,4\"/>\n    <path d=\"M 98.7 166 A 82 82 0 1 1 231.3 166 Z\" fill=\"rgba(37,99,235,0.10)\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n    <line x1=\"86\" y1=\"166\" x2=\"244\" y2=\"166\" stroke=\"#0f172a\" stroke-width=\"3\"/>\n    <polygon points=\"165,118 165,166 231.3,166\" fill=\"rgba(245,158,11,0.24)\" stroke=\"#d97706\" stroke-width=\"2\"/>\n    <rect x=\"165\" y=\"156\" width=\"10\" height=\"10\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"1.5\"/>\n    <circle cx=\"165\" cy=\"118\" r=\"3.5\" fill=\"#dc2626\"/>\n    <text x=\"148\" y=\"122\" font-size=\"13\" font-weight=\"bold\" fill=\"#dc2626\">O</text>\n    <line x1=\"62\" y1=\"36\" x2=\"62\" y2=\"166\" stroke=\"#2563eb\" stroke-width=\"1.8\" marker-end=\"url(#arrB)\"/>\n    <line x1=\"57\" y1=\"36\" x2=\"165\" y2=\"36\" stroke=\"#94a3b8\" stroke-width=\"1\" stroke-dasharray=\"3,3\"/>\n    <text x=\"45\" y=\"104\" font-size=\"13\" font-weight=\"bold\" fill=\"#2563eb\">h</text>\n    <text x=\"202\" y=\"138\" font-size=\"13\" font-weight=\"bold\" fill=\"#d97706\">r</text>\n    <text x=\"170\" y=\"147\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#b45309\">h − r</text>\n    <text x=\"192\" y=\"183\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#0f172a\">R_radier</text>\n    <text x=\"266\" y=\"72\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">Triangle orange (Pythagore) :</text>\n    <text x=\"266\" y=\"94\" font-size=\"12\" fill=\"#334155\">R² + (h − r)² = r²</text>\n    <text x=\"266\" y=\"116\" font-size=\"12\" fill=\"#334155\">R² = r² − (h² − 2rh + r²)</text>\n    <text x=\"266\" y=\"140\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#2563eb\">⇒ R = √(2rh − h²)</text>\n  </svg>\n  <div class=\"svg-caption\">Couper une sphère à plat crée un cercle dont le rayon se trouve en 2 lignes par Pythagore (E1 2026 — Q2).</div>\n</div>\n\n                      <p>Pour les réservoirs, cuves ou bassins (E2 2026), retiens ces 4 formules visuelles :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 155\" width=\"440\" height=\"148\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Cylindre -->\n    <rect x=\"8\" y=\"10\" width=\"138\" height=\"135\" rx=\"8\" fill=\"rgba(37,99,235,0.05)\" stroke=\"#cbd5e1\"/>\n    <ellipse cx=\"77\" cy=\"40\" rx=\"34\" ry=\"10\" fill=\"rgba(37,99,235,0.18)\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <line x1=\"43\" y1=\"40\" x2=\"43\" y2=\"95\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <line x1=\"111\" y1=\"40\" x2=\"111\" y2=\"95\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <path d=\"M 43 95 A 34 10 0 0 0 111 95\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <text x=\"77\" y=\"72\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#1e3a8a\">R, h</text>\n    <text x=\"77\" y=\"121\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">V = π·R²·h</text>\n    <text x=\"77\" y=\"136\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#64748b\">= (π·D²/4)·h</text>\n\n    <!-- Cône -->\n    <rect x=\"160\" y=\"10\" width=\"138\" height=\"135\" rx=\"8\" fill=\"rgba(22,163,74,0.05)\" stroke=\"#cbd5e1\"/>\n    <polygon points=\"229,30 195,95 263,95\" fill=\"rgba(22,163,74,0.16)\" stroke=\"#16a34a\" stroke-width=\"1.8\"/>\n    <ellipse cx=\"229\" cy=\"95\" rx=\"34\" ry=\"9\" fill=\"rgba(22,163,74,0.12)\" stroke=\"#16a34a\" stroke-width=\"1.8\"/>\n    <text x=\"229\" y=\"121\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">V = (1/3)π·R²·h</text>\n    <text x=\"229\" y=\"136\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#64748b\">Sphère : (4/3)π·R³</text>\n\n    <!-- Guldin -->\n    <rect x=\"312\" y=\"10\" width=\"140\" height=\"135\" rx=\"8\" fill=\"rgba(245,158,11,0.06)\" stroke=\"#cbd5e1\"/>\n    <line x1=\"342\" y1=\"26\" x2=\"342\" y2=\"104\" stroke=\"#dc2626\" stroke-width=\"1.6\" stroke-dasharray=\"4,3\"/>\n    <polygon points=\"384,56 426,64 426,78 384,70\" fill=\"rgba(245,158,11,0.32)\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n    <circle cx=\"405\" cy=\"67\" r=\"3\" fill=\"#dc2626\"/>\n    <line x1=\"342\" y1=\"67\" x2=\"405\" y2=\"67\" stroke=\"#0f172a\" stroke-width=\"1.4\"/>\n    <text x=\"373\" y=\"62\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">R_G</text>\n    <text x=\"405\" y=\"92\" text-anchor=\"middle\" font-size=\"10\" fill=\"#b45309\">Surface S</text>\n    <text x=\"382\" y=\"121\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">V = 2π·R_G·S</text>\n    <text x=\"382\" y=\"136\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#64748b\">Théorème de Guldin</text>\n  </svg>\n  <div class=\"svg-caption\">Volumes de base + Guldin (très utile pour les bassins circulaires en béton armé, ex. E2 2026).</div>\n</div>\n"
        },
        {
          "heading": "2. Ne plus jamais inverser cosinus et sinus (la règle du petit angle)",
          "html": "\n                      <p>Projeter une force $\\vec{F}$ sur deux axes perpendiculaires, c'est simplement <strong>regarder son ombre sur l'axe horizontal et sur l'axe vertical</strong>. Pour ne jamais confondre $\\cos$ et $\\sin$ :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 440 180\" width=\"425\" height=\"172\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"arrG\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#16a34a\"/></marker>\n      <marker id=\"arrRed\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"arrBl\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <!-- Axes -->\n    <line x1=\"40\" y1=\"145\" x2=\"270\" y2=\"145\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n    <line x1=\"40\" y1=\"145\" x2=\"40\" y2=\"25\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n    <!-- Vecteur F à 22° -->\n    <line x1=\"40\" y1=\"145\" x2=\"225\" y2=\"70\" stroke=\"#2563eb\" stroke-width=\"3\" marker-end=\"url(#arrBl)\"/>\n    <text x=\"132\" y=\"96\" font-size=\"13\" font-weight=\"bold\" fill=\"#2563eb\">F (hypoténuse)</text>\n    <!-- Projections -->\n    <line x1=\"225\" y1=\"70\" x2=\"225\" y2=\"145\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/>\n    <line x1=\"225\" y1=\"70\" x2=\"40\" y2=\"70\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/>\n    <line x1=\"40\" y1=\"145\" x2=\"225\" y2=\"145\" stroke=\"#16a34a\" stroke-width=\"4\" marker-end=\"url(#arrG)\"/>\n    <line x1=\"40\" y1=\"145\" x2=\"40\" y2=\"70\" stroke=\"#dc2626\" stroke-width=\"4\" marker-end=\"url(#arrRed)\"/>\n    <!-- Angle petit 22° -->\n    <path d=\"M 96 145 A 56 56 0 0 0 92 124\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2.2\"/>\n    <text x=\"102\" y=\"136\" font-size=\"12\" font-weight=\"bold\" fill=\"#d97706\">α petit (≈20°)</text>\n    <text x=\"135\" y=\"165\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#16a34a\">Grande composante = F·cos(α)</text>\n    <text x=\"52\" y=\"55\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#dc2626\">Petite = F·sin(α)</text>\n\n    <!-- Encart astuce -->\n    <rect x=\"282\" y=\"25\" width=\"148\" height=\"125\" rx=\"8\" fill=\"rgba(245,158,11,0.10)\" stroke=\"#f59e0b\"/>\n    <text x=\"356\" y=\"46\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#b45309\">Astuce infaillible :</text>\n    <text x=\"292\" y=\"68\" font-size=\"10.5\" fill=\"#334155\">1. Dessine α ≈ 20°</text>\n    <text x=\"292\" y=\"86\" font-size=\"10.5\" fill=\"#334155\">(JAMAIS 45° !)</text>\n    <text x=\"292\" y=\"108\" font-size=\"10.5\" fill=\"#16a34a\" font-weight=\"bold\">• Long côté → cos(α)</text>\n    <text x=\"292\" y=\"126\" font-size=\"10.5\" fill=\"#dc2626\" font-weight=\"bold\">• Court côté → sin(α)</text>\n    <text x=\"292\" y=\"142\" font-size=\"9.5\" fill=\"#64748b\">Si α=0 : cos=1, sin=0</text>\n  </svg>\n  <div class=\"svg-caption\">En dessinant toujours un petit angle au brouillon, il devient visuellement impossible d'inverser cos et sin.</div>\n</div>\n\n                      <p><strong>Entraîne-toi dans les Labos 1 et 2 interactifs</strong> (onglet « Labos interactifs ») : balaye le <strong>cercle trigonométrique de $0^\\circ$ à $360^\\circ$</strong> pour ancrer les signes dans chaque quadrant, puis fais varier l'angle du siège incliné !</p>\n                    "
        },
        {
          "heading": "3. Degrés, radians, longueur d'arc et pente en %",
          "html": "\n                      <ul>\n                        <li><strong>Passer des degrés aux radians :</strong> $180^\\circ = \\pi\\text{ rad}$, donc $\\theta_{\\text{rad}} = \\theta_{\\text{deg}} \\times \\dfrac{\\pi}{180}$.</li>\n                        <li><strong>Longueur d'un arc de cercle :</strong> $s = R \\cdot \\theta_{\\text{rad}}$ (très utile pour calculer la largeur des cales d'un coffrage courbe en E2 2026 !).</li>\n                        <li><strong>Pente d'une toiture ou d'une conduite en % :</strong> une pente de $3\\,\\%$ signifie qu'on monte de $3\\text{ m}$ quand on avance de $100\\text{ m}$ à l'horizontale, donc $\\tan\\alpha = 0{,}03$.</li>\n                      </ul>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Calculatrice dans le mauvais mode (RAD au lieu de DEG, ou inversement) :</strong> vérifie l'écran de ta calculatrice avant chaque $\\cos$, $\\sin$ ou $\\tan$ !</li>\n                <li><strong>Confondre rayon $R$ et diamètre $D$ :</strong> $D = 2R$, donc $R^2 = D^2/4$. Oublier le $/4$ multiplie ton volume par 4 !</li>\n                <li><strong>Dessiner un angle de $45^\\circ$ au brouillon :</strong> à $45^\\circ$, $\\cos = \\sin$, donc ton dessin ne t'aide plus du tout. Dessine toujours $\\approx 20^\\circ$.</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (Q9–Q10 E1 2026 — LuneXplorer) :</strong> Le passager subit une accélération horizontale $\\vec{\\Gamma}_n = -R\\dot{\\theta}^2\\,\\vec{x}_1$. Son dossier est incliné d'un petit angle $\\alpha = 16{,}5^\\circ$ tel que $(\\vec{x}_1, \\vec{x}_p) = (\\vec{z}_0, \\vec{z}_p) = \\alpha$. Exprimer $\\vec{\\Gamma}_n$ dans le repère passager $(\\vec{x}_p, \\vec{z}_p)$.</p>\n              <p><strong>1. Image mentale ($\\alpha = 16{,}5^\\circ$ petit) :</strong> $\\vec{x}_1$ est presque aligné avec $\\vec{x}_p$ (grande composante $\\to \\cos\\alpha$) et légèrement dirigé vers $+\\vec{z}_p$ (petite composante $\\to \\sin\\alpha$).</p>\n              <p><strong>2. Expression littérale :</strong> $\\vec{x}_1 = \\cos\\alpha\\,\\vec{x}_p + \\sin\\alpha\\,\\vec{z}_p$, d'où :\n              $$\\vec{\\Gamma}_n = -R\\dot{\\theta}^2\\cos\\alpha\\,\\vec{x}_p - R\\dot{\\theta}^2\\sin\\alpha\\,\\vec{z}_p$$</p>\n              <p><strong>3. Vérification :</strong> Si $\\alpha = 0^\\circ$, $\\vec{\\Gamma}_n = -R\\dot{\\theta}^2\\vec{x}_p$ (cohérent) et $\\cos^2\\alpha + \\sin^2\\alpha = 1$.</p>\n              <p><strong>4. Sens physique :</strong> La composante en $\\cos\\alpha$ plaque le passager dans son dossier ($3g$), celle en $\\sin\\alpha$ le maintient au fond du siège.</p>\n            "
    },
    {
      "id": "maths_f3",
      "shortTitle": "F3. Calcul vectoriel",
      "title": "Fiche 3 — Produit scalaire, produit vectoriel & dérivation d'un vecteur",
      "criticite": "Indispensable",
      "readTime": "14 min",
      "annales": "E1 2025 (Q15–Q18 agitateur — gros reproche du jury), E1 2026 (Q8 cinématique)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Produit scalaire (donne un NOMBRE) :</strong> $\\vec{u}\\cdot\\vec{v} = \\|\\vec{u}\\|\\,\\|\\vec{v}\\|\\cos\\theta = u_x v_x + u_y v_y + u_z v_z$. Vaut $0$ si $\\vec{u}\\perp\\vec{v}$.</li>\n                <li><strong>Produit vectoriel (donne un VECTEUR perpendiculaire) :</strong> en 2D, $\\vec{OM}\\wedge\\vec{F} = (x F_y - y F_x)\\,\\vec{z}$. Attention : inverser l'ordre change le signe ($\\vec{v}\\wedge\\vec{u} = -\\vec{u}\\wedge\\vec{v}$).</li>\n                <li><strong>Dériver un vecteur qui tourne à la vitesse $\\dot{\\theta}$ autour de $\\vec{z}_0$ :</strong>\n                  $$\\left.\\frac{d\\vec{x}_1}{dt}\\right|_{R_0} = +\\dot{\\theta}\\,\\vec{y}_1 \\qquad\\text{et}\\qquad \\left.\\frac{d\\vec{y}_1}{dt}\\right|_{R_0} = -\\dot{\\theta}\\,\\vec{x}_1$$\n                </li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Produit scalaire : mesurer « la part utile » d'un vecteur sur un axe",
          "html": "\n                      <p>Imagine que tu tires un chariot avec une corde inclinée : seule la partie de ta force dirigée <em>dans le sens du rail</em> fait avancer le chariot. Le <strong>produit scalaire</strong> sert exactement à calculer cette composante utile (ou une puissance $P = \\vec{F}\\cdot\\vec{V}$) :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 440 140\" width=\"425\" height=\"135\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"arrS1\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#2563eb\"/></marker>\n      <marker id=\"arrS2\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#16a34a\"/></marker>\n    </defs>\n    <!-- Cas général -->\n    <rect x=\"8\" y=\"8\" width=\"250\" height=\"124\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"133\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">Produit scalaire = « l'ombre » sur l'autre axe</text>\n    <line x1=\"30\" y1=\"104\" x2=\"235\" y2=\"104\" stroke=\"#64748b\" stroke-width=\"2\" marker-end=\"url(#arrS2)\"/>\n    <text x=\"238\" y=\"108\" font-size=\"12\" font-weight=\"bold\" fill=\"#64748b\">v</text>\n    <line x1=\"30\" y1=\"104\" x2=\"155\" y2=\"45\" stroke=\"#2563eb\" stroke-width=\"3\" marker-end=\"url(#arrS1)\"/>\n    <text x=\"86\" y=\"64\" font-size=\"12\" font-weight=\"bold\" fill=\"#2563eb\">u</text>\n    <line x1=\"155\" y1=\"45\" x2=\"155\" y2=\"104\" stroke=\"#16a34a\" stroke-width=\"1.6\" stroke-dasharray=\"4,3\"/>\n    <line x1=\"30\" y1=\"104\" x2=\"155\" y2=\"104\" stroke=\"#16a34a\" stroke-width=\"4\"/>\n    <text x=\"93\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#16a34a\">‖u‖·cos(θ) = composante utile</text>\n\n    <!-- Cas perpendiculaire -->\n    <rect x=\"272\" y=\"8\" width=\"160\" height=\"124\" rx=\"8\" fill=\"rgba(220,38,38,0.05)\" stroke=\"#cbd5e1\"/>\n    <text x=\"352\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">Si u ⊥ v (90°)</text>\n    <line x1=\"308\" y1=\"102\" x2=\"395\" y2=\"102\" stroke=\"#64748b\" stroke-width=\"2.2\"/>\n    <line x1=\"308\" y1=\"102\" x2=\"308\" y2=\"42\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n    <rect x=\"308\" y=\"90\" width=\"12\" height=\"12\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"1.5\"/>\n    <text x=\"358\" y=\"74\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#dc2626\">u · v = 0</text>\n    <text x=\"352\" y=\"122\" text-anchor=\"middle\" font-size=\"10\" fill=\"#64748b\">Aucune ombre !</text>\n  </svg>\n  <div class=\"svg-caption\">Le produit scalaire mesure « combien deux vecteurs vont dans la même direction » (résultat = un simple nombre).</div>\n</div>\n"
        },
        {
          "heading": "2. Produit vectoriel : l'outil du moment (l'effet d'une clé sur un écrou)",
          "html": "\n                      <p>Pour dévisser un écrou en $O$, tu appliques une force $\\vec{F}$ au bout d'une clé de longueur $\\vec{OM}$. Plus la clé est longue et plus tu pousses perpendiculairement, plus ça tourne fort : c'est le <strong>moment</strong> $\\vec{M}_O = \\vec{OM}\\wedge\\vec{F}$.</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 450 175\" width=\"435\" height=\"168\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"arrM\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#dc2626\"/></marker>\n    </defs>\n    <!-- Gauche : Cercle cyclique -->\n    <rect x=\"6\" y=\"8\" width=\"195\" height=\"158\" rx=\"8\" fill=\"rgba(22,163,74,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"103\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#16a34a\">Règle cyclique (Base directe)</text>\n    <circle cx=\"103\" cy=\"92\" r=\"44\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/>\n    <circle cx=\"103\" cy=\"48\" r=\"14\" fill=\"#2563eb\"/><text x=\"103\" y=\"53\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"bold\" font-size=\"12\">x</text>\n    <circle cx=\"141\" cy=\"114\" r=\"14\" fill=\"#2563eb\"/><text x=\"141\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"bold\" font-size=\"12\">y</text>\n    <circle cx=\"65\" cy=\"114\" r=\"14\" fill=\"#2563eb\"/><text x=\"65\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-weight=\"bold\" font-size=\"12\">z</text>\n    <text x=\"103\" y=\"96\" text-anchor=\"middle\" fill=\"#16a34a\" font-weight=\"bold\" font-size=\"12\">Sens +</text>\n    <text x=\"103\" y=\"154\" text-anchor=\"middle\" fill=\"#334155\" font-size=\"10.5\">x∧y=+z • y∧x=−z</text>\n\n    <!-- Droite : Moment = Clé sur écrou -->\n    <rect x=\"212\" y=\"8\" width=\"232\" height=\"158\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"328\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">Moment = Effet de rotation (clé)</text>\n    <!-- Ecrou O -->\n    <circle cx=\"246\" cy=\"112\" r=\"12\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <circle cx=\"246\" cy=\"112\" r=\"4\" fill=\"#0f172a\"/>\n    <text x=\"234\" y=\"138\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">Pivot O</text>\n    <!-- Bras de levier OM -->\n    <line x1=\"258\" y1=\"112\" x2=\"380\" y2=\"112\" stroke=\"#2563eb\" stroke-width=\"5\" stroke-linecap=\"round\"/>\n    <text x=\"319\" y=\"102\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">Bras OM (longueur d)</text>\n    <!-- Force F vers le haut -->\n    <line x1=\"380\" y1=\"112\" x2=\"380\" y2=\"48\" stroke=\"#dc2626\" stroke-width=\"3\" marker-end=\"url(#arrM)\"/>\n    <text x=\"390\" y=\"64\" font-size=\"12\" font-weight=\"bold\" fill=\"#dc2626\">Force F</text>\n    <!-- Flèche rotation -->\n    <path d=\"M 264 90 A 28 28 0 0 0 226 92\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2.5\"/>\n    <text x=\"328\" y=\"152\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">M_O = OM ∧ F = +d·F·z (sens +)</text>\n  </svg>\n  <div class=\"svg-caption\">Le produit vectoriel donne l'axe et le sens de rotation (sens anti-horaire = +z, sens horaire = −z).</div>\n</div>\n\n                      <p>En coordonnées 3D générales (si les 3 composantes sont non nulles), on utilise le calcul en croix :\n                      $$\\vec{u}\\wedge\\vec{v} = \\begin{pmatrix} u_y v_z - u_z v_y \\\\ u_z v_x - u_x v_z \\\\ u_x v_y - u_y v_x \\end{pmatrix}$$\n                      Dans 90 % des exercices de SII-IC (plan 2D $(\\vec{x},\\vec{y})$), seule la 3e ligne sert : $M_z = x F_y - y F_x$.</p>\n                    "
        },
        {
          "heading": "3. Dériver un vecteur qui tourne (formule de Bour simplifiée)",
          "html": "\n                      <p>Si tu tiens un bâton de longueur fixe $R$ et que tu le fais tourner, son extrémité <strong>bouge</strong> ! Sa vitesse n'est donc pas nulle : même si $R$ est constant, le vecteur unitaire $\\vec{x}_1(t)$ change de direction à chaque instant :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 430 160\" width=\"415\" height=\"154\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"arrDR\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#dc2626\"/></marker>\n    </defs>\n    <!-- Repère fixe -->\n    <line x1=\"95\" y1=\"130\" x2=\"220\" y2=\"130\" stroke=\"#94a3b8\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/>\n    <line x1=\"95\" y1=\"130\" x2=\"95\" y2=\"20\" stroke=\"#94a3b8\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/>\n    <text x=\"226\" y=\"134\" font-size=\"11.5\" fill=\"#64748b\">x₀ (fixe)</text>\n    <text x=\"90\" y=\"14\" font-size=\"11.5\" fill=\"#64748b\">y₀</text>\n    <!-- Repère tournant -->\n    <line x1=\"95\" y1=\"130\" x2=\"195\" y2=\"85\" stroke=\"#2563eb\" stroke-width=\"2.8\"/>\n    <line x1=\"95\" y1=\"130\" x2=\"50\" y2=\"30\" stroke=\"#0284c7\" stroke-width=\"2.8\"/>\n    <text x=\"200\" y=\"84\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#2563eb\">x₁(t)</text>\n    <text x=\"32\" y=\"28\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#0284c7\">y₁(t)</text>\n    <!-- Dérivée de x1 -->\n    <line x1=\"195\" y1=\"85\" x2=\"173\" y2=\"36\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#arrDR)\"/>\n    <text x=\"178\" y=\"34\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">dx₁/dt = +θ̇·y₁</text>\n    <!-- Angle -->\n    <path d=\"M 142 130 A 47 47 0 0 0 137 111\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n    <text x=\"148\" y=\"122\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#d97706\">θ(t)</text>\n    <!-- Encart -->\n    <rect x=\"258\" y=\"22\" width=\"164\" height=\"114\" rx=\"8\" fill=\"rgba(220,38,38,0.06)\" stroke=\"#dc2626\"/>\n    <text x=\"340\" y=\"42\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">Règle simple (+90°)</text>\n    <text x=\"268\" y=\"64\" font-size=\"10.5\" fill=\"#334155\">Dériver un vecteur qui</text>\n    <text x=\"268\" y=\"79\" font-size=\"10.5\" fill=\"#334155\">tourne = le faire pivoter</text>\n    <text x=\"268\" y=\"94\" font-size=\"10.5\" fill=\"#334155\">de +90° et multiplier</text>\n    <text x=\"268\" y=\"109\" font-size=\"10.5\" fill=\"#334155\">par sa vitesse θ̇ :</text>\n    <text x=\"340\" y=\"127\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">x₁ → +y₁ → −x₁</text>\n  </svg>\n  <div class=\"svg-caption\">Même si sa longueur vaut toujours 1, un vecteur qui tourne change de direction : sa dérivée n'est jamais nulle !</div>\n</div>\n\n                      <p>La formule générale (dite de <strong>Bour</strong>) s'écrit : $\\left.\\dfrac{d\\vec{u}}{dt}\\right|_{R_0} = \\left.\\dfrac{d\\vec{u}}{dt}\\right|_{R_1} + \\vec{\\Omega}_{1/0}\\wedge\\vec{u}$. Pour un vecteur unitaire fixe dans $R_1$ ($\\vec{x}_1$ ou $\\vec{y}_1$), le premier terme est nul, il reste juste $\\dot{\\theta}\\vec{z}_0 \\wedge \\vec{u}$ !</p>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Oublier le signe moins dans $\\vec{y}_1\\wedge\\vec{x}_1 = -\\vec{z}_0$</strong> ou dans $\\frac{d\\vec{y}_1}{dt} = -\\dot{\\theta}\\vec{x}_1$ (sanctionné en E1 2025).</li>\n                <li><strong>Écrire $\\frac{d(R\\vec{x}_1)}{dt} = \\vec{0}$</strong> parce que $R$ est constant : faux dès que le repère $R_1$ tourne !</li>\n                <li><strong>Confondre le résultat d'un produit scalaire (un nombre) et d'un produit vectoriel (un vecteur avec une flèche).</strong></li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (Q15 & Q16 E1 2025 — Pale d'agitateur) :</strong> Un bras tourne autour de $(A,\\vec{z}_0)$ d'angle $\\theta(t)$. Un point $M$ est à $\\vec{AM} = (a + y)\\vec{y}_1$ ($a, y$ constants). 1) Calculer $\\vec{V}_{M/0}$. 2) Calculer $\\vec{dM}_O = \\vec{OM}\\wedge \\vec{dF}$ avec $\\vec{OM} = y\\vec{y}_1$ et $\\vec{dF} = p(y)\\,dy\\,\\vec{x}_1$.</p>\n              <p><strong>1. Hypothèses :</strong> $a$ et $y$ constants dans $R_1$ ; rotation $\\vec{\\Omega}_{1/0} = \\dot{\\theta}\\vec{z}_0$.</p>\n              <p><strong>2. Vitesse :</strong> $\\vec{y}_1$ pivoté de $+90^\\circ$ donne $-\\vec{x}_1$, donc :\n              $$\\vec{V}_{M/0} = (a+y)\\left.\\frac{d\\vec{y}_1}{dt}\\right|_{R_0} = \\mathbf{-\\dot{\\theta}(a+y)\\,\\vec{x}_1}$$</p>\n              <p><strong>3. Moment élémentaire :</strong> $\\vec{y}_1 \\wedge \\vec{x}_1 = -\\vec{z}_0$ (sens inverse du cycle), donc :\n              $$\\vec{dM}_O = (y\\vec{y}_1)\\wedge(p(y)\\,dy\\,\\vec{x}_1) = \\mathbf{-p(y)\\,y\\,dy\\,\\vec{z}_0}$$</p>\n              <p><strong>4. Vérification :</strong> La pale va vers $-\\vec{x}_1$, la résistance du fluide pousse vers $+\\vec{x}_1$ : le signe est physiquement cohérent.</p>\n            "
    },
    {
      "id": "maths_f4",
      "shortTitle": "F4. Dérivées & Intégrales",
      "title": "Fiche 4 — Dérivation (pente & max), intégrales simples & triples",
      "criticite": "Fréquent",
      "readTime": "15 min",
      "annales": "E1 2026 (Q11 inertie, Q22 couple max MAS), E1 2025 (Q17 intégrale pale), E2 2025 (Q29 DTLM)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Dérivée = pente / vitesse de variation :</strong> au sommet d'une courbe (max ou min), la pente est nulle $\\implies \\mathbf{f'(x) = 0}$.</li>\n                <li><strong>Dérivées réflexes :</strong> $(u\\cdot v)' = u'v + uv'$ &nbsp;|&nbsp; $\\left(\\dfrac{u}{v}\\right)' = \\dfrac{u'v - uv'}{v^2}$ &nbsp;|&nbsp; $(u^2)' = 2u'u$ &nbsp;|&nbsp; $(\\ln u)' = \\dfrac{u'}{u}$.</li>\n                <li><strong>Intégrale = somme de petites tranches (aire) :</strong> $\\displaystyle\\int x^n\\,dx = \\frac{x^{n+1}}{n+1}$ ($n\\neq -1$) &nbsp;|&nbsp; $\\displaystyle\\int \\frac{1}{x}\\,dx = \\ln|x|$.</li>\n                <li><strong>Raccourci parité sur $[-h/2, +h/2]$ :</strong> $\\int y\\,dy = 0$ (impaire) &nbsp;|&nbsp; $\\int y^2\\,dy = \\dfrac{h^3}{12}$ (paire).</li>\n                <li><strong>Petit volume cylindrique :</strong> $dV = \\mathbf{r}\\,dr\\,d\\theta\\,dz$ (ne jamais oublier le $r$ !).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Dériver : à quoi ça sert concrètement en ingénierie ?",
          "html": "\n                      <p>Ne vois pas la dérivée comme un calcul abstrait : c'est simplement <strong>la pente de la courbe</strong> (ou la vitesse à laquelle une grandeur change dans le temps). En concours, cela sert dans 3 cas précis :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 440 165\" width=\"425\" height=\"158\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Axes -->\n    <line x1=\"40\" y1=\"138\" x2=\"265\" y2=\"138\" stroke=\"#64748b\" stroke-width=\"1.8\"/>\n    <line x1=\"40\" y1=\"138\" x2=\"40\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.8\"/>\n    <text x=\"270\" y=\"142\" font-size=\"11\" fill=\"#64748b\">g (glissement)</text>\n    <text x=\"16\" y=\"22\" font-size=\"11\" fill=\"#64748b\">C(g)</text>\n    <!-- Courbe couple MAS -->\n    <path d=\"M 40 138 Q 95 20 140 42 T 255 96\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\"/>\n    <!-- Sommet max à (118, 41) -->\n    <line x1=\"72\" y1=\"41\" x2=\"165\" y2=\"41\" stroke=\"#dc2626\" stroke-width=\"2.2\" stroke-dasharray=\"5,3\"/>\n    <circle cx=\"118\" cy=\"41\" r=\"5\" fill=\"#dc2626\"/>\n    <line x1=\"118\" y1=\"41\" x2=\"118\" y2=\"138\" stroke=\"#dc2626\" stroke-width=\"1.3\" stroke-dasharray=\"3,3\"/>\n    <text x=\"118\" y=\"153\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">g_max = R/X</text>\n    <text x=\"118\" y=\"30\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">Sommet : pente = 0 (C' = 0)</text>\n    <!-- Tangente montante -->\n    <line x1=\"46\" y1=\"115\" x2=\"80\" y2=\"55\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <text x=\"48\" y=\"68\" font-size=\"10\" font-weight=\"bold\" fill=\"#16a34a\">pente &gt; 0</text>\n    <!-- Encart -->\n    <rect x=\"280\" y=\"24\" width=\"152\" height=\"106\" rx=\"8\" fill=\"rgba(37,99,235,0.06)\" stroke=\"#2563eb\"/>\n    <text x=\"356\" y=\"45\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">Image mentale :</text>\n    <text x=\"290\" y=\"66\" font-size=\"10.5\" fill=\"#334155\">La dérivée f'(x) est la</text>\n    <text x=\"290\" y=\"82\" font-size=\"10.5\" fill=\"#334155\">pente de la route.</text>\n    <text x=\"290\" y=\"102\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">Tout en haut d'une</text>\n    <text x=\"290\" y=\"118\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">colline, la route est</text>\n    <text x=\"290\" y=\"132\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">plate ⇒ f'(x) = 0 !</text>\n  </svg>\n  <div class=\"svg-caption\">Chercher un maximum (couple max moteur, moment fléchissant max RDM) revient toujours à résoudre f'(x) = 0.</div>\n</div>\n\n                      <ul>\n                        <li><strong>Trouver un maximum :</strong> on pose $f'(x) = 0$ (ex. glissement du couple max d'un moteur asynchrone en Q22 E1 2026 : $g_{C\\max} = R/X$).</li>\n                        <li><strong>Passer de l'énergie à la puissance (TEC) :</strong> $E_c = \\frac{1}{2}J\\omega(t)^2 \\implies P = \\dfrac{dE_c}{dt} = J\\dot{\\omega}\\omega$ (attention : la dérivée de $\\omega^2$ par rapport au temps vaut $2\\dot{\\omega}\\omega$ !).</li>\n                        <li><strong>Vérifier ses diagrammes RDM :</strong> la dérivée du moment fléchissant $M_f(x)$ donne l'effort tranchant $V(x)$ (au signe près). Donc quand $V(x)$ passe par $0$, $M_f(x)$ est à son maximum !</li>\n                      </ul>\n                    "
        },
        {
          "heading": "2. Intégrer : additionner une infinité de petites tranches (et le raccourci de parité)",
          "html": "\n                      <p>Intégrer une fonction entre $a$ et $b$, c'est <strong>calculer l'aire coincée entre la courbe et l'axe horizontal</strong> (en comptant positif au-dessus et négatif en dessous). Quand l'intervalle est centré autour de $0$ (comme une pale de $-h/2$ à $+h/2$), la symétrie fait la moitié du travail à ta place :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 450 155\" width=\"435\" height=\"148\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Impaire (annulation) -->\n    <rect x=\"8\" y=\"8\" width=\"210\" height=\"138\" rx=\"8\" fill=\"rgba(220,38,38,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"113\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">Fonction IMPAIRE (y, y³)</text>\n    <line x1=\"25\" y1=\"84\" x2=\"200\" y2=\"84\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <line x1=\"113\" y1=\"36\" x2=\"113\" y2=\"128\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <polygon points=\"113,84 180,44 180,84\" fill=\"rgba(22,163,74,0.28)\"/>\n    <polygon points=\"113,84 46,124 46,84\" fill=\"rgba(220,38,38,0.28)\"/>\n    <line x1=\"46\" y1=\"124\" x2=\"180\" y2=\"44\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n    <text x=\"158\" y=\"75\" font-size=\"12\" font-weight=\"bold\" fill=\"#16a34a\">+A</text>\n    <text x=\"64\" y=\"102\" font-size=\"12\" font-weight=\"bold\" fill=\"#dc2626\">−A</text>\n    <text x=\"46\" y=\"78\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#475569\">−h/2</text>\n    <text x=\"180\" y=\"96\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#475569\">+h/2</text>\n    <text x=\"113\" y=\"138\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">Aire totale = +A − A = 0 !</text>\n\n    <!-- Droite : Paire (addition) -->\n    <rect x=\"232\" y=\"8\" width=\"210\" height=\"138\" rx=\"8\" fill=\"rgba(22,163,74,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"337\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#16a34a\">Fonction PAIRE (1, y²)</text>\n    <line x1=\"250\" y1=\"106\" x2=\"424\" y2=\"106\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <line x1=\"337\" y1=\"36\" x2=\"337\" y2=\"118\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <path d=\"M 272 48 Q 337 164 402 48 L 402 106 L 272 106 Z\" fill=\"rgba(37,99,235,0.22)\"/>\n    <path d=\"M 272 48 Q 337 164 402 48\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n    <text x=\"300\" y=\"92\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">+A</text>\n    <text x=\"366\" y=\"92\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">+A</text>\n    <text x=\"337\" y=\"138\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#16a34a\">Aire totale = 2A = h³/12</text>\n  </svg>\n  <div class=\"svg-caption\">L'intégrale est la somme algébrique des aires : sur [−h/2, +h/2], les puissances impaires s'annulent immédiatement !</div>\n</div>\n"
        },
        {
          "heading": "3. L'intégrale triple en cylindrique : moins effrayante qu'elle n'en a l'air !",
          "html": "\n                      <p>Une intégrale triple $\\iiint$ impressionne, mais pour un cylindre homogène ($\\rho = \\text{cte}$), <strong>elle se découpe en 3 petites intégrales indépendantes multipliées entre elles</strong> (une sur le rayon $r$, une sur le tour complet $\\theta$, une sur la hauteur $z$) :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 420 190\" width=\"405\" height=\"182\" xmlns=\"http://www.w3.org/2000/svg\">\n    <line x1=\"120\" y1=\"12\" x2=\"120\" y2=\"178\" stroke=\"#dc2626\" stroke-width=\"1.8\" stroke-dasharray=\"6,3\"/>\n    <text x=\"126\" y=\"22\" font-size=\"13\" font-weight=\"bold\" fill=\"#dc2626\">Axe Δ</text>\n    <ellipse cx=\"120\" cy=\"45\" rx=\"75\" ry=\"20\" fill=\"rgba(37,99,235,0.08)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <ellipse cx=\"120\" cy=\"45\" rx=\"38\" ry=\"10\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <line x1=\"45\" y1=\"45\" x2=\"45\" y2=\"145\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <line x1=\"195\" y1=\"45\" x2=\"195\" y2=\"145\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <path d=\"M 45 145 A 75 20 0 0 0 195 145\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <line x1=\"82\" y1=\"45\" x2=\"82\" y2=\"145\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n    <line x1=\"158\" y1=\"45\" x2=\"158\" y2=\"145\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n    <line x1=\"120\" y1=\"45\" x2=\"158\" y2=\"45\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <text x=\"132\" y=\"40\" font-size=\"11\" font-weight=\"bold\" fill=\"#16a34a\">R_int</text>\n    <line x1=\"120\" y1=\"145\" x2=\"195\" y2=\"145\" stroke=\"#d97706\" stroke-width=\"2\"/>\n    <text x=\"150\" y=\"139\" font-size=\"11\" font-weight=\"bold\" fill=\"#d97706\">R_ext</text>\n    <line x1=\"30\" y1=\"45\" x2=\"30\" y2=\"145\" stroke=\"#475569\" stroke-width=\"1.5\"/>\n    <text x=\"16\" y=\"100\" font-size=\"12\" font-weight=\"bold\" fill=\"#475569\">h</text>\n    <text x=\"230\" y=\"55\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">Petit bloc cylindrique :</text>\n    <text x=\"230\" y=\"78\" font-size=\"13\" font-weight=\"bold\" fill=\"#2563eb\">dV = r · dr · dθ · dz</text>\n    <text x=\"230\" y=\"102\" font-size=\"11.5\" fill=\"#475569\">r varie de R_int à R_ext</text>\n    <text x=\"230\" y=\"120\" font-size=\"11.5\" fill=\"#475569\">θ fait 1 tour : 0 à 2π</text>\n    <text x=\"230\" y=\"138\" font-size=\"11.5\" fill=\"#475569\">z monte de 0 à h</text>\n    <text x=\"230\" y=\"164\" font-size=\"12\" font-weight=\"bold\" fill=\"#16a34a\">⇒ J = m (R_ext² + R_int²) / 2</text>\n  </svg>\n  <div class=\"svg-caption\">Paramétrage cylindrique de l'intégrale triple d'inertie (E1 2026 — Q11).</div>\n</div>\n"
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Oublier le facteur $r$ dans $dV = r\\,dr\\,d\\theta\\,dz$ :</strong> la largeur d'une petite tranche angulaire $d\\theta$ vaut $r\\,d\\theta$ (plus on s'éloigne du centre, plus l'arc est grand !).</li>\n                <li><strong>Oublier $\\dot{\\omega}$ en dérivant $\\omega(t)^2$ par rapport au temps :</strong> $\\frac{d(\\omega^2)}{dt} = 2\\omega\\dot{\\omega}$, pas $2\\omega$.</li>\n                <li><strong>Mettre un signe moins dans le moment d'inertie du cylindre creux :</strong> c'est $J = m\\dfrac{R^2 \\mathbf{+} r^2}{2}$ (et non $R^2 - r^2$).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (Q11 E1 2026 — Cabines LuneXplorer) :</strong> Calculer le moment d'inertie $J_\\Delta = \\iiint r'^2 \\rho\\,r'\\,dr'\\,d\\theta\\,dz$ d'un cylindre creux homogène de masse $m$, hauteur $h$, rayon intérieur $r$ et rayon extérieur $R$.</p>\n              <p><strong>1. Séparation des 3 intégrales simples :</strong>\n              $$J_\\Delta = \\rho \\left(\\int_r^R r'^3\\,dr'\\right)\\left(\\int_0^{2\\pi} d\\theta\\right)\\left(\\int_0^h dz\\right) = \\rho \\left[\\frac{r'^4}{4}\\right]_r^R \\cdot (2\\pi) \\cdot h = \\rho \\cdot 2\\pi h \\cdot \\frac{R^4 - r^4}{4}$$</p>\n              <p><strong>2. Astuce algébrique ($a^2 - b^2$) :</strong> $R^4 - r^4 = (R^2 - r^2)(R^2 + r^2)$.</p>\n              <p><strong>3. Faire apparaître la masse $m = \\rho \\cdot \\pi h (R^2 - r^2)$ :</strong>\n              $$J_\\Delta = \\underbrace{\\rho \\pi h (R^2 - r^2)}_{m} \\cdot \\frac{R^2 + r^2}{2} = \\mathbf{m\\frac{R^2 + r^2}{2}}$$</p>\n              <p><strong>4. Vérification rapide :</strong> Si le cylindre est plein ($r = 0$), on retrouve $J = \\frac{1}{2}mR^2$. Unité : $\\text{kg}\\cdot\\text{m}^2$.</p>\n            "
    },
    {
      "id": "maths_f5",
      "shortTitle": "F5. Log, Décibels & Binaire",
      "title": "Fiche 5 — Logarithmes (ln vs log₁₀), décibels, DTLM & codage binaire",
      "criticite": "Fréquent",
      "readTime": "12 min",
      "annales": "E1 2026 (Q29 codeur 29 bits), E2 2025 (Q29–Q30 DTLM, Q42–Q44 acoustique dB)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>L'idée simple du logarithme :</strong> il transforme les <strong>multiplications en additions</strong> ($\\ln(ab) = \\ln a + \\ln b$) et fait <strong>descendre les exposants</strong> ($\\ln(a^n) = n\\ln a$).</li>\n                <li><strong>Codage binaire (codeur) :</strong> pour coder $R$ positions avec $n$ bits, $2^n \\ge R \\iff \\mathbf{n = \\left\\lceil\\dfrac{\\ln R}{\\ln 2}\\right\\rceil}$ (entier supérieur).</li>\n                <li><strong>Décibels (acoustique) :</strong> $L_{\\text{tot}} = 10\\log_{10}\\!\\left(\\sum 10^{L_i/10}\\right)$. Retiens : 2 sources identiques $= \\mathbf{+3\\text{ dB}}$ ; écart $\\ge 10\\text{ dB} \\implies +0{,}4\\text{ dB}$ (négligeable).</li>\n                <li><strong>Échangeur (DTLM) :</strong> $\\text{DTLM} = \\dfrac{\\Delta T_1 - \\Delta T_2}{\\ln(\\Delta T_1 / \\Delta T_2)}$ (avec $\\ln$, jamais $\\log_{10}$ !).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. À quoi servent les logarithmes ? (et ne plus confondre ln et log₁₀)",
          "html": "\n                      <p>En ingénierie, le logarithme sert à deux choses très concrètes : <strong>compresser des grandeurs gigantesques</strong> (comme l'intensité sonore, qui varie de $1$ à $10^{12}$, d'où les décibels) et <strong>sortir une inconnue coincée en exposant</strong> (comme $n$ dans $2^n = 15\\,394$).</p>\n                      <table class=\"data-table\">\n                        <thead><tr><th>Touche calculatrice</th><th>Réciproque</th><th>Quand l'utiliser au concours ?</th></tr></thead>\n                        <tbody>\n                          <tr><td><strong><code>LN</code> ($\\ln$)</strong></td><td>$e^x$</td><td>Thermique (DTLM échangeur, paroi cylindrique $\\ln(r_2/r_1)$), intégrale $\\int dx/x$, nombre de bits $\\ln(R)/\\ln(2)$.</td></tr>\n                          <tr><td><strong><code>LOG</code> ($\\log_{10}$)</strong></td><td>$10^x$</td><td>Acoustique ($10\\log_{10}$), diagramme de Bode ($20\\log_{10}$), hydraulique (Colebrook).</td></tr>\n                        </tbody>\n                      </table>\n                    "
        },
        {
          "heading": "2. Décibels et Codeur binaire en images",
          "html": "\n                      <p>Voici les deux situations qui tombent le plus souvent à l'écrit (E2 2025 et E1 2026) :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 165\" width=\"440\" height=\"158\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Addition dB -->\n    <rect x=\"6\" y=\"8\" width=\"218\" height=\"148\" rx=\"8\" fill=\"rgba(245,158,11,0.06)\" stroke=\"#cbd5e1\"/>\n    <text x=\"115\" y=\"26\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#b45309\">Règles visuelles des Décibels (dB)</text>\n    <rect x=\"20\" y=\"42\" width=\"190\" height=\"44\" rx=\"6\" fill=\"#ffffff\" stroke=\"#e2e8f0\"/>\n    <text x=\"115\" y=\"60\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">🔊 60 dB  +  🔊 60 dB</text>\n    <text x=\"115\" y=\"78\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#16a34a\">= 63 dB  (toujours +3 dB !)</text>\n\n    <rect x=\"20\" y=\"96\" width=\"190\" height=\"48\" rx=\"6\" fill=\"#ffffff\" stroke=\"#e2e8f0\"/>\n    <text x=\"115\" y=\"114\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">🔊 70 dB  +  🔈 60 dB (écart 10)</text>\n    <text x=\"115\" y=\"133\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">= 70,4 dB (la petite est négligeable)</text>\n\n    <!-- Droite : Codeur binaire 29 bits -->\n    <rect x=\"234\" y=\"8\" width=\"220\" height=\"148\" rx=\"8\" fill=\"rgba(37,99,235,0.05)\" stroke=\"#cbd5e1\"/>\n    <text x=\"344\" y=\"26\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">Mot binaire d'un codeur (E1 2026)</text>\n    <rect x=\"248\" y=\"48\" width=\"102\" height=\"34\" rx=\"4\" fill=\"rgba(37,99,235,0.22)\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <text x=\"299\" y=\"69\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#1e3a8a\">15 bits Tours</text>\n    <rect x=\"350\" y=\"48\" width=\"90\" height=\"34\" rx=\"4\" fill=\"rgba(22,163,74,0.22)\" stroke=\"#16a34a\" stroke-width=\"1.8\"/>\n    <text x=\"395\" y=\"69\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#166534\">14 bits Pos.</text>\n    <text x=\"344\" y=\"102\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">Total = 29 bits (0 ou 1)</text>\n    <text x=\"344\" y=\"122\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#16a34a\">2¹⁴ = 16 384 ≥ 15 394 pts/tr</text>\n    <text x=\"344\" y=\"140\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#64748b\">Toujours arrondir n au-dessus !</text>\n  </svg>\n  <div class=\"svg-caption\">Deux applications concrètes des logarithmes : les décibels (log₁₀) et le nombre de bits d'un codeur (ln / ln 2).</div>\n</div>\n\n                      <p><strong>Repères binaires utiles de tête :</strong> $2^8 = 256$, $2^{10} = 1024$, $2^{12} = 4096$, $2^{14} = 16\\,384$, $2^{16} = 65\\,536$.</p>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Additionner des décibels comme des pommes :</strong> $60\\text{ dB} + 60\\text{ dB}$ fait $63\\text{ dB}$, JAMAIS $120\\text{ dB}$ !</li>\n                <li><strong>Arrondir un nombre de bits à l'entier le plus proche :</strong> si tu trouves $13{,}1$ bits, il faut <strong>14 bits</strong> (13 bits ne suffisent pas pour respecter la précision).</li>\n                <li><strong>Confondre <code>LOG</code> et <code>LN</code> dans la DTLM :</strong> erreur d'un facteur $2{,}30$ !</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (Q28–Q29 E1 2026 — Codeur LuneXplorer) :</strong> Plateau de diamètre $D = 14\\,700\\text{ mm}$, précision demandée $p = 3\\text{ mm}$ en périphérie. Trouver la résolution $R$ (pts/tr), le nombre de bits $n$ pour la position, et le nombre de bits restants pour compter les tours sur un codeur 29 bits.</p>\n              <p><strong>1. Expression littérale :</strong> Périmètre $= \\pi D \\implies R = \\dfrac{\\pi D}{p}$ et $n = \\left\\lceil\\dfrac{\\ln R}{\\ln 2}\\right\\rceil$.</p>\n              <p><strong>2. Homogénéité :</strong> $D$ et $p$ en $\\text{mm} \\implies R$ en pts/tr.</p>\n              <p><strong>3. Application numérique :</strong> $R = \\dfrac{\\pi \\times 14\\,700}{3} \\approx \\mathbf{15\\,394\\text{ pts/tr}}$, puis $\\dfrac{\\ln(15\\,394)}{\\ln(2)} \\approx 13{,}91 \\implies \\mathbf{n = 14\\text{ bits}}$.</p>\n              <p><strong>4. Conclusion :</strong> 14 bits codent la position ($2^{14} = 16\\,384 \\ge 15\\,394$) et $29 - 14 = \\mathbf{15\\text{ bits}}$ comptent le nombre de tours.</p>\n            "
    },
    {
      "id": "maths_f6",
      "shortTitle": "F6. 2nd degré, Complexes & EDO",
      "title": "Fiche 6 — Équations du 2nd degré, complexes (impédances) & EDO 1er/2nd ordre",
      "criticite": "Fréquent",
      "readTime": "15 min",
      "annales": "E1 2026 (Q26 équation MAS, Q27 2nd ordre), E2 2025 (PFS portique), Programme commun",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Équation du 2nd degré $ax^2 + bx + c = 0$ :</strong> $\\Delta = b^2 - 4ac$ ; si $\\Delta > 0$, $x_{1,2} = \\dfrac{-b \\pm \\sqrt{\\Delta}}{2a}$. Toujours choisir la racine qui a un <strong>sens physique</strong> !</li>\n                <li><strong>Impédance complexe (électricité) :</strong> $\\underline{Z} = R + jX$ (avec $j^2 = -1$). Son module est simplement Pythagore : $|\\underline{Z}| = \\sqrt{R^2 + X^2}$.</li>\n                <li><strong>1er ordre ($\\tau s' + s = K E_0$) :</strong> démarre incliné, <strong>jamais de dépassement</strong>, $63\\,\\%$ à $t=\\tau$, stabilisé à $95\\,\\%$ en $t_{5\\%} = 3\\tau$.</li>\n                <li><strong>2nd ordre ($\\frac{1}{\\omega_0^2}s'' + \\frac{2\\xi}{\\omega_0}s' + s = K E_0$) :</strong> démarre à plat, <strong>dépassement dès que $\\xi < 1$</strong>.</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Équation du 2nd degré & Triangle des impédances en images",
          "html": "\n                      <p>Les nombres complexes en électricité font souvent peur pour rien : retiens simplement que <strong>la résistance $R$ se met sur l'axe horizontal</strong> et <strong>la bobine $X = L\\omega$ sur l'axe vertical</strong> (grâce au $j$). La taille totale de l'impédance $|\\underline{Z}|$ est alors juste l'hypoténuse du triangle rectangle !</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 165\" width=\"440\" height=\"158\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Parabole 2nd degré -->\n    <rect x=\"6\" y=\"8\" width=\"215\" height=\"148\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"113\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">2nd degré : choisir la bonne racine</text>\n    <line x1=\"22\" y1=\"108\" x2=\"205\" y2=\"108\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <line x1=\"36\" y1=\"36\" x2=\"36\" y2=\"142\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <path d=\"M 46 44 Q 112 192 178 44\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n    <circle cx=\"67\" cy=\"108\" r=\"5\" fill=\"#16a34a\"/>\n    <circle cx=\"157\" cy=\"108\" r=\"5\" fill=\"#94a3b8\"/>\n    <text x=\"67\" y=\"96\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#16a34a\">R₁ = 0,56 Ω ✓</text>\n    <text x=\"160\" y=\"96\" text-anchor=\"middle\" font-size=\"10\" fill=\"#64748b\">R₂ = 9,5 Ω</text>\n    <text x=\"113\" y=\"144\" text-anchor=\"middle\" font-size=\"10\" fill=\"#16a34a\">On garde R₁ (pertes Joule mini)</text>\n\n    <!-- Droite : Triangle des impédances -->\n    <rect x=\"234\" y=\"8\" width=\"220\" height=\"148\" rx=\"8\" fill=\"rgba(245,158,11,0.05)\" stroke=\"#cbd5e1\"/>\n    <text x=\"344\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#b45309\">Impédance = Triangle de Pythagore</text>\n    <polygon points=\"268,125 398,125 398,52\" fill=\"rgba(37,99,235,0.12)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <rect x=\"388\" y=\"115\" width=\"10\" height=\"10\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.5\"/>\n    <text x=\"333\" y=\"141\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">R (réel)</text>\n    <text x=\"405\" y=\"92\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">X = Lω</text>\n    <text x=\"315\" y=\"80\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">|Z| = √(R²+X²)</text>\n    <path d=\"M 304 125 A 36 36 0 0 0 299 108\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n    <text x=\"310\" y=\"119\" font-size=\"11\" font-weight=\"bold\" fill=\"#d97706\">φ</text>\n  </svg>\n  <div class=\"svg-caption\">En électricité, le module d'une impédance complexe Z = R + jX n'est rien d'autre que l'hypoténuse d'un triangle rectangle !</div>\n</div>\n\n                      <p>En électricité sinusoïdale ($\\omega = 2\\pi f$) : $\\underline{Z}_R = R$ ; $\\underline{Z}_L = j L\\omega$ ; $\\underline{Z}_C = \\dfrac{1}{j C\\omega}$. Donc pour une résistance $R/g$ en série avec une bobine $X$ (moteur asynchrone E1 2026) : $|\\underline{Z}| = \\sqrt{(R/g)^2 + X^2}$ et $I^2 = \\dfrac{V^2}{(R/g)^2 + X^2}$.</p>\n                    "
        },
        {
          "heading": "2. Reconnaître un 1er ordre vs un 2nd ordre en un clin d'œil",
          "html": "\n                      <p>Une équation différentielle décrit comment un système (température d'une pièce, vitesse d'un moteur) évolue dans le temps quand on lui donne une consigne brusque (un « échelon »). Voici comment distinguer les deux grands modèles sur un graphique :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 165\" width=\"440\" height=\"158\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : 1er ordre -->\n    <rect x=\"6\" y=\"8\" width=\"216\" height=\"148\" rx=\"8\" fill=\"rgba(22,163,74,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"114\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#16a34a\">1er Ordre : JAMAIS de dépassement</text>\n    <line x1=\"28\" y1=\"132\" x2=\"206\" y2=\"132\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <line x1=\"28\" y1=\"132\" x2=\"28\" y2=\"40\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <line x1=\"28\" y1=\"58\" x2=\"204\" y2=\"58\" stroke=\"#16a34a\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/>\n    <!-- Tangente en 0 -->\n    <line x1=\"28\" y1=\"132\" x2=\"72\" y2=\"58\" stroke=\"#f59e0b\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/>\n    <line x1=\"72\" y1=\"58\" x2=\"72\" y2=\"132\" stroke=\"#f59e0b\" stroke-width=\"1\" stroke-dasharray=\"2,2\"/>\n    <text x=\"72\" y=\"146\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#d97706\">τ</text>\n    <text x=\"155\" y=\"146\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#16a34a\">3τ (95%)</text>\n    <path d=\"M 28 132 Q 55 64 202 59\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.8\"/>\n    <text x=\"122\" y=\"52\" font-size=\"10\" fill=\"#16a34a\">Consigne</text>\n\n    <!-- Droite : 2nd ordre -->\n    <rect x=\"236\" y=\"8\" width=\"218\" height=\"148\" rx=\"8\" fill=\"rgba(220,38,38,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"345\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">2nd Ordre : Dépassement (si ξ &lt; 1)</text>\n    <line x1=\"258\" y1=\"132\" x2=\"438\" y2=\"132\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <line x1=\"258\" y1=\"132\" x2=\"258\" y2=\"40\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <line x1=\"258\" y1=\"74\" x2=\"436\" y2=\"74\" stroke=\"#16a34a\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/>\n    <!-- Courbe 2nd ordre avec tangente horizontale en 0 et overshoot -->\n    <path d=\"M 258 132 C 282 132, 294 42, 318 48 C 340 54, 348 86, 372 80 C 392 75, 410 73, 434 74\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.8\"/>\n    <line x1=\"316\" y1=\"48\" x2=\"316\" y2=\"74\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n    <text x=\"322\" y=\"45\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">Dépassement D%</text>\n    <text x=\"298\" y=\"146\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#475569\">Départ à plat (tangente = 0)</text>\n  </svg>\n  <div class=\"svg-caption\">Un seul coup d'œil suffit à identifier l'ordre : départ incliné sans bosse = 1er ordre ; départ plat + bosse = 2nd ordre.</div>\n</div>\n\n                      <table class=\"data-table\">\n                        <thead><tr><th>Propriété</th><th>1er ordre</th><th>2nd ordre</th></tr></thead>\n                        <tbody>\n                          <tr><td><strong>Départ en $t = 0$</strong></td><td>Pente non nulle (coupe la consigne en $t = \\tau$)</td><td>Pente horizontale ($s'(0) = 0$)</td></tr>\n                          <tr><td><strong>Dépassement</strong></td><td><strong>Impossible</strong></td><td><strong>Oui si $\\xi < 1$</strong></td></tr>\n                          <tr><td><strong>Temps de réponse $t_{5\\%}$</strong></td><td>$t_{5\\%} = 3\\tau$</td><td>Minimal autour de $\\xi \\approx 0{,}7$</td></tr>\n                          <tr><td><strong>En Laplace (CI nulles)</strong></td><td>$H(p) = \\dfrac{K}{1 + \\tau p}$</td><td>$H(p) = \\dfrac{K}{1 + \\frac{2\\xi}{\\omega_0}p + \\frac{1}{\\omega_0^2}p^2}$</td></tr>\n                        </tbody>\n                      </table>\n                      <p><em>Teste le <strong>Labo 3 interactif</strong> pour faire bouger $\\tau$, $\\xi$ et $\\omega_0$ et voir la courbe réagir en direct !</em></p>\n                    "
        },
        {
          "heading": "3. Systèmes linéaires & Matrices de passage (PFS / Cinématique)",
          "html": `
            <p>Un système de 2 ou 3 équations issu d'un PFS s'écrit sous forme matricielle $A \\cdot X = B$. En 2D, pour une rotation d'angle $\\theta$ autour de $\\vec{z}_0$, la <strong>matrice de passage</strong> relie directement les coordonnées :</p>
            $$\\begin{pmatrix} x_0 \\\\ y_0 \\end{pmatrix} = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ y_1 \\end{pmatrix}$$
            <p><em>Propriété utile :</em> une matrice de rotation est <strong>orthogonale</strong>, son inverse est simplement sa transposée ($R^{-1} = R^T$, soit remplacer $\\theta$ par $-\\theta$).</p>
          `
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Additionner $R$ et $X$ directement :</strong> $|\\underline{Z}| = \\sqrt{R^2 + X^2}$ (Pythagore), JAMAIS $R + X$ !</li>\n                <li><strong>Oublier de justifier le choix entre les 2 racines d'un 2nd degré :</strong> le jury attend l'argument physique (ex. plus petite résistance $\\implies$ meilleur rendement).</li>\n                <li><strong>Répondre « 1er ordre » devant une courbe qui a un petit dépassement :</strong> la moindre bosse au-dessus de la consigne impose un <strong>2nd ordre</strong> (Q27 E1 2026).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (Q26 E1 2026 — Résistance rotorique MAS) :</strong> L'équation du couple de démarrage donne $R^2 - 10{,}07\\,R + 5{,}29 = 0$. Déterminer la valeur numérique retenue pour $R$.</p>\n              <p><strong>1. Identification :</strong> $a = 1$, $b = -10{,}07$, $c = 5{,}29$.</p>\n              <p><strong>2. Discriminant :</strong> $\\Delta = (-10{,}07)^2 - 4(1)(5{,}29) = 101{,}40 - 21{,}16 = 80{,}24 \\implies \\sqrt{\\Delta} \\approx 8{,}958$.</p>\n              <p><strong>3. Racines :</strong> $R_1 = \\dfrac{10{,}07 - 8{,}958}{2} \\approx \\mathbf{0{,}56\\,\\Omega}$ et $R_2 = \\dfrac{10{,}07 + 8{,}958}{2} \\approx 9{,}51\\,\\Omega$.</p>\n              <p><strong>4. Conclusion :</strong> On retient la plus petite valeur $\\mathbf{R = 0{,}56\\,\\Omega}$ pour limiter les pertes par effet Joule et maximiser le rendement de la machine.</p>\n            "
    },
    {
      "id": "maths_f7",
      "shortTitle": "F7. Incertitudes & Statistiques",
      "title": "Fiche 7 — Statistiques de mesure, Incertitudes (Type A / Type B) & Chiffres significatifs",
      "criticite": "Fréquent",
      "readTime": "12 min",
      "annales": "E1 2023–2026 (Protocoles expérimentaux, exploitation de mesures & 3 Écarts)",
      "essentials": `
        <ul style="margin:0;padding-left:18px;">
          <li><strong>Moyenne expérimentale ($n$ mesures) :</strong> $\\bar{x} = \\dfrac{1}{n}\\displaystyle\\sum_{i=1}^{n} x_i$ (estime la vraie valeur).</li>
          <li><strong>Écart-type expérimental $s$ :</strong> mesure la dispersion (fidélité) : $s = \\sqrt{\\dfrac{1}{n-1}\\displaystyle\\sum_{i=1}^{n} (x_i - \\bar{x})^2}$.</li>
          <li><strong>Incertitude-type de Type A (répétabilité sur $n$ mesures) :</strong>
            $$\\mathbf{u_A = \\frac{s}{\\sqrt{n}}}$$
          </li>
          <li><strong>Incertitude-type de Type B (constructeur / lecture seule) :</strong> pour une tolérance $\\pm \\Delta$ (loi uniforme),
            $$\\mathbf{u_B = \\frac{\\Delta}{\\sqrt{3}}} \\qquad (\\text{ou } u_B = \\frac{\\text{graduation}}{\\sqrt{12}} \\text{ pour une lecture analogique})$$
          </li>
          <li><strong>Incertitude composée & élargie (niveau de confiance 95 %) :</strong>
            $$u_c = \\sqrt{u_A^2 + u_B^2} \\qquad\\text{et}\\qquad \\mathbf{U = k\\cdot u_c} \\quad (k = 2 \\text{ à } 95\\,\\%)$$
            Écriture finale obligatoire : $\\mathbf{X = \\bar{x} \\pm U\\text{ [unité]}}$ (arrondir $U$ à 1 ou 2 chiffres significatifs, et aligner $\\bar{x}$ sur la même décimale !).
          </li>
        </ul>
      `,
      "sections": [
        {
          "heading": "1. Type A vs Type B : d'où viennent les erreurs de mesure ?",
          "html": `
            <p>Dans un protocole expérimental (lien direct avec la <strong>Fiche 4 Pédagogie</strong>), une mesure brute sans incertitude n'a aucune valeur scientifique : elle ne permet pas de savoir si un écart de $3\\,\\%$ avec le cahier des charges est réel ou dû au capteur.</p>
            <table class="data-table">
              <thead><tr><th>Source</th><th>Méthode d'évaluation</th><th>Formule clé</th></tr></thead>
              <tbody>
                <tr><td><strong>Type A (Aléatoire)</strong></td><td>Répéter $n$ fois la mesure dans les mêmes conditions</td><td>$u_A = s / \\sqrt{n}$</td></tr>
                <tr><td><strong>Type B (Constructeur)</strong></td><td>Lire la fiche technique du capteur (classe, précision $\\pm\\Delta$)</td><td>$u_B = \\Delta / \\sqrt{3}$</td></tr>
                <tr><td><strong>Incertitude élargie</strong></td><td>Combiner les sources indépendantes (Pythagore) puis $\\times k$</td><td>$U = 2\\sqrt{u_A^2 + u_B^2}$</td></tr>
              </tbody>
            </table>
          `
        },
        {
          "heading": "2. Propagation des incertitudes (produits / quotients)",
          "html": `
            <p>Si on calcule une grandeur indirecte comme une puissance $P = U \\cdot I$ ou un rendement $\\eta = P_u / P_a$, les <strong>incertitudes relatives</strong> s'additionnent quadratiquement :</p>
            $$\\frac{u(P)}{P} = \\sqrt{\\left(\\frac{u(U)}{U}\\right)^2 + \\left(\\frac{u(I)}{I}\\right)^2}$$
            <p><em>Règle pratique :</em> si une grandeur est élevée à la puissance $p$ (ex. $V^2$ dans les pertes de charge), son incertitude relative est multipliée par $|p|$ (ex. $2 \\times u(V)/V$).</p>
          `
        }
      ],
      "traps": `
        <ul style="margin:0;padding-left:18px;">
          <li><strong>Oublier le facteur $\\sqrt{n}$ dans $u_A = s / \\sqrt{n}$ :</strong> $s$ est la dispersion d'une mesure isolée ; la moyenne de $n$ mesures est $\\sqrt{n}$ fois plus précise !</li>
          <li><strong>Écrire $12{,}3456 \\pm 0{,}2\\text{ A}$ :</strong> incohérent ! On aligne toujours la dernière décimale de la mesure sur celle de l'incertitude : $\\mathbf{12{,}3 \\pm 0{,}2\\text{ A}}$.</li>
          <li><strong>Additionner $u_A + u_B$ linéairement :</strong> pour des sources indépendantes, on somme toujours en <strong>quadratique</strong> ($\\sqrt{u_A^2 + u_B^2}$).</li>
        </ul>
      `,
      "workedExample": `
        <p><strong>Énoncé (exploitation TP — Mesure de courant moteur) :</strong> 4 mesures répétées donnent $\\bar{I} = 27{,}20\\text{ A}$ avec un écart-type $s = 0{,}30\\text{ A}$. La pince ampèremétrique annonce une précision constructeur $\\Delta = \\pm 0{,}40\\text{ A}$. Exprimer le résultat avec son incertitude élargie à $95\\,\\%$ ($k = 2$).</p>
        <p><strong>1. Incertitudes-types :</strong> $u_A = \\dfrac{0{,}30}{\\sqrt{4}} = 0{,}15\\text{ A}$ et $u_B = \\dfrac{0{,}40}{\\sqrt{3}} \\approx 0{,}231\\text{ A}$.</p>
        <p><strong>2. Incertitude composée :</strong> $u_c = \\sqrt{0{,}15^2 + 0{,}231^2} \\approx 0{,}275\\text{ A}$.</p>
        <p><strong>3. Incertitude élargie ($k = 2$) :</strong> $U = 2 \\times 0{,}275 = 0{,}55\\text{ A} \\approx \\mathbf{0{,}6\\text{ A}}$.</p>
        <p><strong>4. Écriture normalisée :</strong> $\\mathbf{I = 27{,}2 \\pm 0{,}6\\text{ A}}$ (intervalle $[26{,}6\\text{ A} ; 27{,}8\\text{ A}]$).</p>
      `
    }
  ],
  "flashcards": [
    {
      "id": "maths_fc1",
      "lessonId": "maths_f1",
      "tag": "F1 • Unités",
      "front": "Comment convertir une vitesse $N$ (en $\\text{tr/min}$) en vitesse angulaire $\\omega$ (en $\\text{rad/s}$) ?",
      "back": "$$\\omega = \\frac{2\\pi N}{60} \\approx \\frac{N}{9{,}55}$$ (et inversement $N = \\frac{60\\omega}{2\\pi}$)."
    },
    {
      "id": "maths_fc2",
      "lessonId": "maths_f1",
      "tag": "F1 • Unités",
      "front": "Combien vaut $1\\text{ MPa}$ en $\\text{Pa}$ et en $\\text{N/mm}^2$ ?",
      "back": "$1\\text{ MPa} = 10^6\\text{ Pa} = \\mathbf{1\\text{ N/mm}^2}$ (réflexe indispensable en RDM / Eurocodes !)."
    },
    {
      "id": "maths_fc3",
      "lessonId": "maths_f1",
      "tag": "F1 • Unités",
      "front": "Convertir $1\\text{ cm}^4$ et $1\\text{ mm}^4$ en $\\text{m}^4$ (moments quadratiques).",
      "back": "$1\\text{ cm}^4 = (10^{-2})^4 = \\mathbf{10^{-8}\\text{ m}^4}$<br>$1\\text{ mm}^4 = (10^{-3})^4 = \\mathbf{10^{-12}\\text{ m}^4}$."
    },
    {
      "id": "maths_fc4",
      "lessonId": "maths_f1",
      "tag": "F1 • Unités",
      "front": "Convertir $1\\text{ bar}$ en $\\text{Pa}$ et en $\\text{mCE}$ (eau, $g=9{,}81$).",
      "back": "$1\\text{ bar} = 10^5\\text{ Pa} = \\dfrac{10^5}{1000\\times 9{,}81} \\approx \\mathbf{10{,}2\\text{ mCE}}$."
    },
    {
      "id": "maths_fc5",
      "lessonId": "maths_f1",
      "tag": "F1 • Unités",
      "front": "Convertir $1\\text{ kWh}$ en Joules ($\\text{J}$) et en $\\text{MJ}$.",
      "back": "$1\\text{ kWh} = 1000\\text{ W} \\times 3600\\text{ s} = \\mathbf{3{,}6\\times 10^6\\text{ J} = 3{,}6\\text{ MJ}}$."
    },
    {
      "id": "maths_fc6",
      "lessonId": "maths_f1",
      "tag": "F1 • Unités",
      "front": "Quelle est la différence d'unité entre résistance thermique <em>surfacique</em> $R$ et <em>globale</em> $R_{th}$ ?",
      "back": "Surfacique $R = e/\\lambda$ en $\\mathbf{\\text{m}^2\\cdot\\text{K}\\cdot\\text{W}^{-1}}$.<br>Globale $R_{th} = e/(\\lambda S)$ en $\\mathbf{\\text{K}\\cdot\\text{W}^{-1}}$."
    },
    {
      "id": "maths_fc7",
      "lessonId": "maths_f2",
      "tag": "F2 • Géométrie",
      "front": "Dans une sphère de rayon $r$ coupée à hauteur $h$ du sommet (Terradome E1 2026), quelle est la formule du rayon de coupe $R$ ?",
      "back": "Par Pythagore $R^2 + (h-r)^2 = r^2$ :<br>$$R = \\sqrt{2rh - h^2}$$"
    },
    {
      "id": "maths_fc8",
      "lessonId": "maths_f2",
      "tag": "F2 • Géométrie",
      "front": "Donner le volume d'un cylindre en fonction de son diamètre $D$ et sa hauteur $h$.",
      "back": "$$V = \\pi R^2 h = \\frac{\\pi D^2}{4} h$$ (Attention au facteur 4 avec le diamètre !)"
    },
    {
      "id": "maths_fc9",
      "lessonId": "maths_f2",
      "tag": "F2 • Géométrie",
      "front": "Comment calculer le volume d'un ouvrage de révolution de section $S$ et de centre de gravité à distance $R_G$ de l'axe (Guldin) ?",
      "back": "$$V = 2\\pi \\cdot R_G \\cdot S$$ (Utilisé pour le radier du bassin en E2 2026 !)"
    },
    {
      "id": "maths_fc10",
      "lessonId": "maths_f2",
      "tag": "F2 • Trigo",
      "front": "Sur le cercle trigonométrique, que valent $\\cos$ et $\\sin$ pour $30^\\circ$ ($\\pi/6$), $45^\\circ$ ($\\pi/4$) et $60^\\circ$ ($\\pi/3$) ?",
      "back": "$30^\\circ$ : $\\cos=\\frac{\\sqrt{3}}{2}$, $\\sin=\\frac{1}{2}$<br>$45^\\circ$ : $\\cos=\\sin=\\frac{\\sqrt{2}}{2}$<br>$60^\\circ$ : $\\cos=\\frac{1}{2}$, $\\sin=\\frac{\\sqrt{3}}{2}$."
    },
    {
      "id": "maths_fc11",
      "lessonId": "maths_f2",
      "tag": "F2 • Trigo",
      "front": "Quels sont les signes de $\\cos(\\theta)$ et $\\sin(\\theta)$ dans chacun des 4 quadrants du cercle ?",
      "back": "Q1 ($0^\\circ\\text{–}90^\\circ$) : $(+,+)$<br>Q2 ($90^\\circ\\text{–}180^\\circ$) : $(-,+)$<br>Q3 ($180^\\circ\\text{–}270^\\circ$) : $(-,-)$<br>Q4 ($270^\\circ\\text{–}360^\\circ$) : $(+,-)$."
    },
    {
      "id": "maths_fc12",
      "lessonId": "maths_f2",
      "tag": "F2 • Projections",
      "front": "Quel est le test mental en 2 secondes pour ne pas inverser $\\cos\\alpha$ et $\\sin\\alpha$ lors d'une projection ?",
      "back": "Dessiner un petit angle ($\\approx 20^\\circ$) et faire tendre $\\alpha \\to 0$ : si la composante tend vers la norme totale $\\implies \\cos\\alpha$ ; si elle tend vers $0 \\implies \\sin\\alpha$."
    },
    {
      "id": "maths_fc13",
      "lessonId": "maths_f3",
      "tag": "F3 • Vecteurs",
      "front": "Que vaut le produit scalaire $\\vec{u}\\cdot\\vec{v}$ si deux vecteurs sont perpendiculaires ? Et quel est le type du résultat ?",
      "back": "Le résultat est un <strong>nombre</strong> (scalaire), qui vaut <strong>$0$</strong> si $\\vec{u}\\perp\\vec{v}$."
    },
    {
      "id": "maths_fc14",
      "lessonId": "maths_f3",
      "tag": "F3 • Vecteurs",
      "front": "En base directe $(\\vec{x}, \\vec{y}, \\vec{z})$, que valent $\\vec{y}\\wedge\\vec{x}$ et $\\vec{z}\\wedge\\vec{y}$ ?",
      "back": "Sens inverse au cycle $\\vec{x}\\to\\vec{y}\\to\\vec{z}$ :<br>$\\vec{y}\\wedge\\vec{x} = -\\vec{z}$ et $\\vec{z}\\wedge\\vec{y} = -\\vec{x}$."
    },
    {
      "id": "maths_fc15",
      "lessonId": "maths_f3",
      "tag": "F3 • Vecteurs",
      "front": "En 2D dans $(\\vec{x},\\vec{y})$, que vaut le moment $\\vec{M}_O = \\vec{OM}\\wedge\\vec{F}$ ?",
      "back": "$$\\vec{M}_O = (x F_y - y F_x)\\,\\vec{z}$$"
    },
    {
      "id": "maths_fc16",
      "lessonId": "maths_f3",
      "tag": "F3 • Vecteurs",
      "front": "Que valent $\\left.\\dfrac{d\\vec{x}_1}{dt}\\right|_{R_0}$ et $\\left.\\dfrac{d\\vec{y}_1}{dt}\\right|_{R_0}$ pour une rotation $\\theta(t)$ autour de $\\vec{z}_0$ ?",
      "back": "$$\\frac{d\\vec{x}_1}{dt} = +\\dot{\\theta}\\,\\vec{y}_1 \\qquad ; \\qquad \\frac{d\\vec{y}_1}{dt} = -\\dot{\\theta}\\,\\vec{x}_1$$"
    },
    {
      "id": "maths_fc17",
      "lessonId": "maths_f3",
      "tag": "F3 • Vecteurs",
      "front": "Écrire la formule de Bour pour dériver un vecteur $\\vec{u}$ dans un repère fixe $R_0$ depuis un repère tournant $R_1$.",
      "back": "$$\\left.\\frac{d\\vec{u}}{dt}\\right|_{R_0} = \\left.\\frac{d\\vec{u}}{dt}\\right|_{R_1} + \\vec{\\Omega}_{1/0} \\wedge \\vec{u}$$"
    },
    {
      "id": "maths_fc18",
      "lessonId": "maths_f4",
      "tag": "F4 • Dérivées",
      "front": "Quelle est la dérivée d'un quotient $\\left(\\dfrac{u}{v}\\right)'$ ? Et quelle condition donne un extremum (max/min) ?",
      "back": "$$\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$$ Extremum quand le numérateur s'annule : $f'(x) = 0$."
    },
    {
      "id": "maths_fc19",
      "lessonId": "maths_f4",
      "tag": "F4 • Dérivées",
      "front": "Que vaut la dérivée par rapport au temps de l'énergie cinétique $E_c = \\frac{1}{2}J\\omega(t)^2$ ?",
      "back": "$$\\frac{dE_c}{dt} = J\\cdot\\dot{\\omega}\\cdot\\omega$$ (dérivée de $u^2 \\to 2u'u$)."
    },
    {
      "id": "maths_fc20",
      "lessonId": "maths_f4",
      "tag": "F4 • Intégrales",
      "front": "Sur un intervalle symétrique $[-h/2, +h/2]$, que valent $\\int y\\,dy$ et $\\int y^2\\,dy$ ?",
      "back": "$\\displaystyle\\int_{-h/2}^{h/2} y\\,dy = 0$ (impaire).<br>$\\displaystyle\\int_{-h/2}^{h/2} y^2\\,dy = \\frac{h^3}{12}$ (paire)."
    },
    {
      "id": "maths_fc21",
      "lessonId": "maths_f4",
      "tag": "F4 • Intégrales",
      "front": "Quel est l'élément de volume $dV$ en coordonnées cylindriques, et le moment d'inertie d'un cylindre creux ?",
      "back": "$dV = \\mathbf{r}\\,dr\\,d\\theta\\,dz$.<br>Cylindre creux : $$J_\\Delta = m\\frac{R_{ext}^2 + R_{int}^2}{2}$$"
    },
    {
      "id": "maths_fc22",
      "lessonId": "maths_f4",
      "tag": "F4 • Intégrales",
      "front": "Quelle est la primitive de $\\dfrac{1}{x}$ ? Dans quels calculs de SII-IC apparaît-elle ?",
      "back": "$\\displaystyle\\int \\frac{1}{x}\\,dx = \\ln|x|$. Apparaît dans la <strong>DTLM</strong> (échangeurs) et la <strong>conduction cylindrique</strong> ($\\ln(r_2/r_1)$)."
    },
    {
      "id": "maths_fc23",
      "lessonId": "maths_f5",
      "tag": "F5 • Binaire",
      "front": "Comment déterminer le nombre entier de bits $n$ nécessaire pour coder une résolution $R$ pts/tr ?",
      "back": "$$2^n \\ge R \\implies n = \\left\\lceil \\frac{\\ln(R)}{\\ln(2)} \\right\\rceil$$ (arrondir à l'entier <strong>supérieur</strong> !)."
    },
    {
      "id": "maths_fc24",
      "lessonId": "maths_f5",
      "tag": "F5 • Décibels",
      "front": "Combien ajoute-t-on en dB si on additionne : (1) 2 sources identiques ? (2) 2 sources séparées de 10 dB ?",
      "back": "(1) $+10\\log_{10}(2) \\approx \\mathbf{+3{,}0\\text{ dB}}$.<br>(2) $+10\\log_{10}(1{,}1) \\approx \\mathbf{+0{,}41\\text{ dB}}$ (négligeable $< 0{,}5\\text{ dB}$)."
    },
    {
      "id": "maths_fc25",
      "lessonId": "maths_f5",
      "tag": "F5 • Logarithmes",
      "front": "Quelle est la formule de la DTLM d'un échangeur, et quel logarithme utilise-t-elle ?",
      "back": "$$\\text{DTLM} = \\frac{\\Delta T_1 - \\Delta T_2}{\\ln(\\Delta T_1 / \\Delta T_2)}$$ Logarithme <strong>népérien $\\ln$</strong> !"
    },
    {
      "id": "maths_fc26",
      "lessonId": "maths_f5",
      "tag": "F5 • Binaire",
      "front": "Combien d'états distincts code-t-on avec 8 bits, 10 bits et 14 bits ?",
      "back": "$2^8 = 256$ &nbsp;|&nbsp; $2^{10} = 1024$ &nbsp;|&nbsp; $2^{14} = 16\\,384$."
    },
    {
      "id": "maths_fc27",
      "lessonId": "maths_f6",
      "tag": "F6 • 2nd degré",
      "front": "Donner le discriminant $\\Delta$ et les racines de $ax^2 + bx + c = 0$ (pour $\\Delta > 0$).",
      "back": "$\\Delta = b^2 - 4ac$ et $$x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$$ (Ne pas oublier de justifier le choix physique !)"
    },
    {
      "id": "maths_fc28",
      "lessonId": "maths_f6",
      "tag": "F6 • Complexes",
      "front": "Quel est le module de l'impédance complexe $\\underline{Z} = \\frac{R}{g} + j L\\omega$ ?",
      "back": "$$|\\underline{Z}| = \\sqrt{\\left(\\frac{R}{g}\\right)^2 + (L\\omega)^2}$$ (Théorème de Pythagore, jamais la somme simple !)"
    },
    {
      "id": "maths_fc29",
      "lessonId": "maths_f6",
      "tag": "F6 • EDO",
      "front": "Quelles sont les 3 signatures visuelles d'une réponse indicielle du 1er ordre $\\tau s' + s = K E_0$ ?",
      "back": "1) Tangente <strong>non nulle</strong> à $t=0$ (coupe la consigne en $t=\\tau$).<br>2) <strong>Aucun dépassement</strong>.<br>3) $63\\%$ à $t=\\tau$ et $t_{5\\%} = 3\\tau$."
    },
    {
      "id": "maths_fc30",
      "lessonId": "maths_f6",
      "tag": "F6 • EDO",
      "front": "À l'observation d'une courbe temporelle (Q27 E1 2026), quel indice prouve immédiatement que le système est au moins du 2nd ordre ?",
      "back": "La présence d'un <strong>dépassement</strong> (bosse au-dessus de la consigne, $\\xi < 1$) ou d'une <strong>tangente horizontale</strong> au départ."
    },
    {
      "id": "maths_fc31",
      "lessonId": "maths_f7",
      "tag": "F7 • Incertitudes",
      "front": "Donner les formules des incertitudes-types de <strong>Type A</strong> ($n$ mesures, écart-type $s$) et de <strong>Type B</strong> (tolérance constructeur $\\pm\\Delta$).",
      "back": "• Type A : $u_A = \\dfrac{s}{\\sqrt{n}}$<br>• Type B : $u_B = \\dfrac{\\Delta}{\\sqrt{3}}$."
    },
    {
      "id": "maths_fc32",
      "lessonId": "maths_f7",
      "tag": "F7 • Incertitudes",
      "front": "Comment calcule-t-on l'incertitude élargie $U$ à $95\\,\\%$ à partir de $u_A$ et $u_B$ ?",
      "back": "$$U = 2 \\cdot \\sqrt{u_A^2 + u_B^2}$$ (facteur d'élargissement $k = 2$ pour $95\\,\\%$ de confiance)."
    },
    {
      "id": "maths_fc33",
      "lessonId": "maths_f7",
      "tag": "F7 • Écriture",
      "front": "Comment écrire correctement un résultat mesuré à $14{,}287\\text{ V}$ avec une incertitude élargie $U = 0{,}16\\text{ V}$ ?",
      "back": "On arrondit $U$ à $0{,}2\\text{ V}$ (ou $0{,}16\\text{ V}$) et on aligne la mesure sur la même décimale : $\\mathbf{14{,}3 \\pm 0{,}2\\text{ V}}$ (ou $14{,}29 \\pm 0{,}16\\text{ V}$)."
    },
    {
      "id": "maths_fc34",
      "lessonId": "maths_f7",
      "tag": "F7 • Propagation",
      "front": "Pour un produit $P = U\\cdot I$, comment relier l'incertitude relative $u(P)/P$ à celles de $U$ et $I$ ?",
      "back": "$$\\frac{u(P)}{P} = \\sqrt{\\left(\\frac{u(U)}{U}\\right)^2 + \\left(\\frac{u(I)}{I}\\right)^2}$$"
    }
  ],
  "qcm": [
    {
      "lessonId": "maths_f1",
      "question": "Un moteur tourne à $N = 1500\\text{ tr}\\cdot\\text{min}^{-1}$. Sa vitesse angulaire $\\omega$ vaut environ :",
      "choices": [
        "$157{,}1\\text{ rad/s}$",
        "$25{,}0\\text{ rad/s}$",
        "$9425\\text{ rad/s}$",
        "$238{,}7\\text{ rad/s}$"
      ],
      "answer": 0,
      "explanation": "$\\omega = \\frac{2\\pi \\times 1500}{60} = 50\\pi \\approx 157{,}1\\text{ rad/s}$."
    },
    {
      "lessonId": "maths_f1",
      "question": "Un profilé HEA 400 a un moment quadratique $I_y = 45\\,069\\text{ cm}^4$. Quelle est sa valeur en unités SI ($\\text{m}^4$) ?",
      "choices": [
        "$4{,}5069\\times 10^{-4}\\text{ m}^4$",
        "$4{,}5069\\times 10^{-2}\\text{ m}^4$",
        "$450{,}69\\text{ m}^4$",
        "$4{,}5069\\times 10^{-6}\\text{ m}^4$"
      ],
      "answer": 0,
      "explanation": "$1\\text{ cm}^4 = (10^{-2}\\text{ m})^4 = 10^{-8}\\text{ m}^4$, donc $45\\,069 \\times 10^{-8} = 4{,}5069\\times 10^{-4}\\text{ m}^4$."
    },
    {
      "lessonId": "maths_f1",
      "question": "En thermique, une paroi plane a $e = 20\\text{ cm}$, $\\lambda = 0{,}04\\text{ W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$ et surface $S = 10\\text{ m}^2$. Que vaut la résistance <em>globale</em> $R_{th}$ ?",
      "choices": [
        "$0{,}5\\text{ K}\\cdot\\text{W}^{-1}$",
        "$5{,}0\\text{ K}\\cdot\\text{W}^{-1}$",
        "$50\\text{ K}\\cdot\\text{W}^{-1}$",
        "$0{,}05\\text{ K}\\cdot\\text{W}^{-1}$"
      ],
      "answer": 0,
      "explanation": "$e = 0{,}20\\text{ m}$, $R = e/\\lambda = 5\\text{ m}^2\\cdot\\text{K/W}$, donc $R_{th} = R/S = 5/10 = 0{,}5\\text{ K}\\cdot\\text{W}^{-1}$."
    },
    {
      "lessonId": "maths_f1",
      "question": "Un débit d'eau vaut $Q_v = 360\\text{ m}^3\\cdot\\text{h}^{-1}$. Quelle est sa valeur en unités SI ($\\text{m}^3\\cdot\\text{s}^{-1}$) ?",
      "choices": [
        "$0{,}10\\text{ m}^3\\cdot\\text{s}^{-1}$",
        "$6{,}0\\text{ m}^3\\cdot\\text{s}^{-1}$",
        "$0{,}01\\text{ m}^3\\cdot\\text{s}^{-1}$",
        "$1{,}0\\text{ m}^3\\cdot\\text{s}^{-1}$"
      ],
      "answer": 0,
      "explanation": "On divise par $3600$ : $360 / 3600 = 0{,}10\\text{ m}^3\\cdot\\text{s}^{-1}$ (soit $100\\text{ L/s}$)."
    },
    {
      "lessonId": "maths_f2",
      "question": "Un radier circulaire ferme une coque sphérique de rayon $r = 5\\text{ m}$ à hauteur $h = 2\\text{ m}$ du sommet. Que vaut son rayon $R = \\sqrt{2rh - h^2}$ ?",
      "choices": [
        "$4\\text{ m}$",
        "$3\\text{ m}$",
        "$5\\text{ m}$",
        "$2\\text{ m}$"
      ],
      "answer": 0,
      "explanation": "$R = \\sqrt{2\\times 5\\times 2 - 2^2} = \\sqrt{20 - 4} = \\sqrt{16} = 4\\text{ m}$ (calcul mental exact !)."
    },
    {
      "lessonId": "maths_f2",
      "question": "Sur le cercle trigonométrique, pour l'angle $\\theta = 150^\\circ$ ($5\\pi/6$, quadrant II), quels sont les signes de $\\cos\\theta$ et $\\sin\\theta$ ?",
      "choices": [
        "$\\cos\\theta < 0$ et $\\sin\\theta > 0$",
        "$\\cos\\theta > 0$ et $\\sin\\theta > 0$",
        "$\\cos\\theta < 0$ et $\\sin\\theta < 0$",
        "$\\cos\\theta > 0$ et $\\sin\\theta < 0$"
      ],
      "answer": 0,
      "explanation": "À $150^\\circ$, le point $M$ est en haut à gauche : abscisse négative ($\\cos = -\\sqrt{3}/2 < 0$) et ordonnée positive ($\\sin = +1/2 > 0$)."
    },
    {
      "lessonId": "maths_f2",
      "question": "Quelle est la valeur exacte de $\\cos(270^\\circ)$ et $\\sin(270^\\circ)$ (angle $3\\pi/2$) ?",
      "choices": [
        "$\\cos = 0$ et $\\sin = -1$",
        "$\\cos = -1$ et $\\sin = 0$",
        "$\\cos = 0$ et $\\sin = +1$",
        "$\\cos = +1$ et $\\sin = 0$"
      ],
      "answer": 0,
      "explanation": "$270^\\circ$ pointe tout en bas du cercle trigonométrique : abscisse $0$, ordonnée $-1$."
    },
    {
      "lessonId": "maths_f2",
      "question": "Un cylindre de diamètre $D = 2\\text{ m}$ et hauteur $h = 5\\text{ m}$ a un volume égal à :",
      "choices": [
        "$5\\pi \\approx 15{,}7\\text{ m}^3$",
        "$20\\pi \\approx 62{,}8\\text{ m}^3$",
        "$10\\pi \\approx 31{,}4\\text{ m}^3$",
        "$2{,}5\\pi \\approx 7{,}85\\text{ m}^3$"
      ],
      "answer": 0,
      "explanation": "Le rayon vaut $R = D/2 = 1\\text{ m}$, donc $V = \\pi R^2 h = \\pi \\times 1^2 \\times 5 = 5\\pi \\approx 15{,}7\\text{ m}^3$."
    },
    {
      "lessonId": "maths_f3",
      "question": "Un solide $1$ tourne d'angle $\\theta(t)$ autour de $\\vec{z}_0$. Un point $G$ est à $\\vec{OG} = R\\vec{x}_1$ ($R$ constant). Que vaut son accélération $\\vec{\\Gamma}_{1/0}^G$ ?",
      "choices": [
        "$R\\ddot{\\theta}\\vec{y}_1 - R\\dot{\\theta}^2\\vec{x}_1$",
        "$R\\ddot{\\theta}\\vec{x}_1 + R\\dot{\\theta}^2\\vec{y}_1$",
        "$R\\dot{\\theta}\\vec{y}_1$",
        "$-R\\dot{\\theta}^2\\vec{y}_1$"
      ],
      "answer": 0,
      "explanation": "$\\vec{V} = R\\dot{\\theta}\\vec{y}_1$, puis en dérivant $\\vec{y}_1 \\to -\\dot{\\theta}\\vec{x}_1$, on obtient $\\vec{\\Gamma} = R\\ddot{\\theta}\\vec{y}_1 - R\\dot{\\theta}^2\\vec{x}_1$ (Q8 E1 2026)."
    },
    {
      "lessonId": "maths_f3",
      "question": "Une force $\\vec{F} = 200\\,\\vec{y}$ (en $\\text{N}$) s'applique au point $M$ tel que $\\vec{OM} = 3\\,\\vec{x}$ (en $\\text{m}$). Quel est le moment $\\vec{M}_O = \\vec{OM}\\wedge\\vec{F}$ ?",
      "choices": [
        "$+600\\,\\vec{z}\\text{ N}\\cdot\\text{m}$",
        "$-600\\,\\vec{z}\\text{ N}\\cdot\\text{m}$",
        "$\\vec{0}$",
        "$+600\\,\\vec{x}\\text{ N}\\cdot\\text{m}$"
      ],
      "answer": 0,
      "explanation": "$(3\\vec{x})\\wedge(200\\vec{y}) = 600(\\vec{x}\\wedge\\vec{y}) = +600\\,\\vec{z}\\text{ N}\\cdot\\text{m}$."
    },
    {
      "lessonId": "maths_f3",
      "question": "Si $\\vec{u} = 3\\vec{x} - 2\\vec{y}$ et $\\vec{v} = 4\\vec{x} + 6\\vec{y}$, que vaut le produit scalaire $\\vec{u}\\cdot\\vec{v}$ ?",
      "choices": [
        "$0$ (les vecteurs sont orthogonaux)",
        "$24$",
        "$-12$",
        "$12\\vec{z}$"
      ],
      "answer": 0,
      "explanation": "$\\vec{u}\\cdot\\vec{v} = 3\\times 4 + (-2)\\times 6 = 12 - 12 = 0$. Les deux vecteurs sont perpendiculaires !"
    },
    {
      "lessonId": "maths_f4",
      "question": "Quelle est la valeur de l'intégrale $\\displaystyle\\int_{-1}^{1} (3y^3 + 2y + 4)\\,dy$ ?",
      "choices": [
        "$8$",
        "$0$",
        "$10$",
        "$4$"
      ],
      "answer": 0,
      "explanation": "Sur l'intervalle symétrique $[-1,1]$, les termes impairs $3y^3$ et $2y$ s'annulent ! Il reste $\\int_{-1}^1 4\\,dy = 4\\times 2 = 8$."
    },
    {
      "lessonId": "maths_f4",
      "question": "Pour maximiser la fonction $C(g) = K\\dfrac{g}{R^2 + (Xg)^2}$ par rapport à $g > 0$, quelle valeur annule $C'(g)$ ?",
      "choices": [
        "$g = R / X$",
        "$g = X / R$",
        "$g = R \\cdot X$",
        "$g = 1$"
      ],
      "answer": 0,
      "explanation": "La dérivée de $u/v$ s'annule quand $(R^2 + X^2 g^2) - 2 X^2 g^2 = 0 \\iff R^2 = X^2 g^2 \\iff g = R/X$ (Q22 E1 2026)."
    },
    {
      "lessonId": "maths_f4",
      "question": "Dans l'intégrale triple cylindrique d'inertie $J = \\iiint r^2 \\rho\\,dV$, que vaut l'élément de volume $dV$ ?",
      "choices": [
        "$r\\,dr\\,d\\theta\\,dz$",
        "$dr\\,d\\theta\\,dz$",
        "$r^2\\,dr\\,d\\theta\\,dz$",
        "$2\\pi r\\,dr$"
      ],
      "answer": 0,
      "explanation": "En coordonnées cylindriques, la largeur de l'arc vaut $r\\,d\\theta$, donc $dV = r\\,dr\\,d\\theta\\,dz$ (Q11 E1 2026)."
    },
    {
      "lessonId": "maths_f5",
      "question": "Pour un codeur nécessitant une résolution minimale de $R = 1000\\text{ pts/tr}$, combien de bits $n$ faut-il au minimum ($2^n \\ge R$) ?",
      "choices": [
        "$10\\text{ bits}$ ($2^{10} = 1024$)",
        "$9\\text{ bits}$ ($2^9 = 512$)",
        "$8\\text{ bits}$ ($2^8 = 256$)",
        "$12\\text{ bits}$ ($2^{12} = 4096$)"
      ],
      "answer": 0,
      "explanation": "$2^9 = 512 < 1000$ mais $2^{10} = 1024 \\ge 1000$, donc il faut exactement $10\\text{ bits}$."
    },
    {
      "lessonId": "maths_f5",
      "question": "Si l'on somme deux sources sonores de $65\\text{ dB}$ et $65\\text{ dB}$, le niveau résultant vaut :",
      "choices": [
        "$68\\text{ dB}$",
        "$130\\text{ dB}$",
        "$75\\text{ dB}$",
        "$65\\text{ dB}$"
      ],
      "answer": 0,
      "explanation": "Doubler la puissance acoustique ajoute $10\\log_{10}(2) \\approx 3{,}0\\text{ dB}$, soit $65 + 3 = 68\\text{ dB}$."
    },
    {
      "lessonId": "maths_f5",
      "question": "Si un bruit de régénération vaut $54\\text{ dB}$ face à un bruit principal de $64\\text{ dB}$ (écart de $10\\text{ dB}$), la somme vaut :",
      "choices": [
        "$64{,}4\\text{ dB}$",
        "$67{,}0\\text{ dB}$",
        "$65{,}0\\text{ dB}$",
        "$74{,}0\\text{ dB}$"
      ],
      "answer": 0,
      "explanation": "$64 + 10\\log_{10}(1 + 10^{-1}) = 64 + 0{,}414 \\approx 64{,}4\\text{ dB}$ (erreur $< 0{,}5\\text{ dB}$, Q44 E2 2025)."
    },
    {
      "lessonId": "maths_f6",
      "question": "Dans un circuit série $R = 3\\,\\Omega$ et réactance $X = L\\omega = 4\\,\\Omega$, le module $|\\underline{Z}|$ de l'impédance vaut :",
      "choices": [
        "$5\\,\\Omega$",
        "$7\\,\\Omega$",
        "$12\\,\\Omega$",
        "$25\\,\\Omega$"
      ],
      "answer": 0,
      "explanation": "$|\\underline{Z}| = \\sqrt{R^2 + X^2} = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5\\,\\Omega$."
    },
    {
      "lessonId": "maths_f6",
      "question": "Une courbe de réponse à un échelon montre un léger dépassement avant de se stabiliser. Quel est l'ordre minimal du modèle ?",
      "choices": [
        "2nd ordre ($\\xi < 1$)",
        "1er ordre",
        "Ordre 0 (gain pur)",
        "Intégrateur pur"
      ],
      "answer": 0,
      "explanation": "Un système du 1er ordre ne présente jamais de dépassement. Un dépassement signe un système au moins du 2nd ordre sous-amorti ($\\xi < 1$)."
    },
    {
      "lessonId": "maths_f6",
      "question": "Un système du 1er ordre a une constante de temps $\\tau = 2\\text{ s}$. Au bout de combien de temps atteint-il $95\\,\\%$ de sa valeur finale ($t_{5\\%}$) ?",
      "choices": [
        "$6\\text{ s}$",
        "$2\\text{ s}$",
        "$4\\text{ s}$",
        "$10\\text{ s}$"
      ],
      "answer": 0,
      "explanation": "Pour un 1er ordre, $t_{5\\%} = 3\\tau = 3 \\times 2 = 6\\text{ s}$ (à $t = \\tau = 2\\text{ s}$, il n'est qu'à $63\\,\\%$)."
    },
    {
      "lessonId": "maths_f1",
      "question": "Convertir $2\\text{ kWh}$ en mégajoules ($\\text{MJ}$), sachant que $1\\text{ kWh} = 3{,}6\\text{ MJ}$.",
      "choices": [
        "$7{,}2\\text{ MJ}$",
        "$2{,}0\\text{ MJ}$",
        "$36\\text{ MJ}$",
        "$720\\text{ MJ}$"
      ],
      "answer": 0,
      "explanation": "$2 \\times 3{,}6 = 7{,}2\\text{ MJ}$."
    },
    {
      "lessonId": "maths_f1",
      "question": "Un écart de température vaut $\\Delta T = 25\\,^\\circ\\text{C}$. Combien vaut cet écart en Kelvin ($\\text{K}$) ?",
      "choices": [
        "$25\\text{ K}$",
        "$298\\text{ K}$",
        "$248\\text{ K}$",
        "$273\\text{ K}$"
      ],
      "answer": 0,
      "explanation": "Un écart (différence) de température est identique en $^\\circ\\text{C}$ et en $\\text{K}$ : on n'ajoute jamais $273{,}15$ à un $\\Delta T$ !"
    },
    {
      "lessonId": "maths_f2",
      "question": "Que valent $\\cos(60^\\circ)$ et $\\sin(30^\\circ)$ ?",
      "choices": [
        "Tous les deux valent $0{,}5$ ($1/2$)",
        "Tous les deux valent $\\sqrt{3}/2$",
        "$0$ et $1$",
        "$1$ et $0$"
      ],
      "answer": 0,
      "explanation": "$\\cos(60^\\circ) = \\sin(30^\\circ) = 1/2 = 0{,}5$."
    },
    {
      "lessonId": "maths_f2",
      "question": "Une force $F = 100\\text{ N}$ fait un angle $\\alpha = 60^\\circ$ avec l'horizontale. Que vaut sa composante horizontale $F_x = F\\cos(60^\\circ)$ ?",
      "choices": [
        "$50\\text{ N}$",
        "$86{,}6\\text{ N}$",
        "$100\\text{ N}$",
        "$25\\text{ N}$"
      ],
      "answer": 0,
      "explanation": "$\\cos(60^\\circ) = 0{,}5$, donc $F_x = 100 \\times 0{,}5 = 50\\text{ N}$."
    },
    {
      "lessonId": "maths_f3",
      "question": "En base orthonormée directe $(\\vec{x}, \\vec{y}, \\vec{z})$, que vaut $\\vec{y} \\wedge \\vec{x}$ ?",
      "choices": [
        "$-\\vec{z}$",
        "$+\\vec{z}$",
        "$\\vec{0}$",
        "$+\\vec{y}$"
      ],
      "answer": 0,
      "explanation": "On tourne en sens inverse du cycle $\\vec{x} \\to \\vec{y} \\to \\vec{z}$, donc $\\vec{y}\\wedge\\vec{x} = -\\vec{z}$."
    },
    {
      "lessonId": "maths_f3",
      "question": "Si un repère $R_1$ tourne à vitesse $\\dot{\\theta}$ autour de $\\vec{z}_0$, que vaut la dérivée $\\left.\\dfrac{d\\vec{y}_1}{dt}\\right|_{R_0}$ ?",
      "choices": [
        "$-\\dot{\\theta}\\,\\vec{x}_1$",
        "$+\\dot{\\theta}\\,\\vec{x}_1$",
        "$\\vec{0}$",
        "$+\\dot{\\theta}\\,\\vec{z}_0$"
      ],
      "answer": 0,
      "explanation": "Tourner $\\vec{y}_1$ de $+90^\\circ$ donne $-\\vec{x}_1$, d'où $-\\dot{\\theta}\\,\\vec{x}_1$."
    },
    {
      "lessonId": "maths_f3",
      "question": "Si $\\vec{u} = 2\\vec{x} + 3\\vec{y}$ et $\\vec{v} = 5\\vec{x} - 2\\vec{y}$, que vaut le produit scalaire $\\vec{u}\\cdot\\vec{v}$ ?",
      "choices": [
        "$4$",
        "$16$",
        "$-4$",
        "$4\\vec{z}$"
      ],
      "answer": 0,
      "explanation": "$\\vec{u}\\cdot\\vec{v} = 2\\times 5 + 3\\times(-2) = 10 - 6 = 4$ (un nombre, jamais un vecteur)."
    },
    {
      "lessonId": "maths_f4",
      "question": "Que vaut l'intégrale $\\displaystyle\\int_{-2}^{2} (5y^3 - 7y)\\,dy$ ?",
      "choices": [
        "$0$ (fonction impaire sur intervalle symétrique)",
        "$16$",
        "$-16$",
        "$8$"
      ],
      "answer": 0,
      "explanation": "Toute fonction impaire intégrée sur $[-a, +a]$ donne exactement $0$ !"
    },
    {
      "lessonId": "maths_f4",
      "question": "Quelle est la dérivée par rapport au temps $t$ de $E_c(t) = \\frac{1}{2}J\\,\\omega(t)^2$ ?",
      "choices": [
        "$J\\cdot\\dot{\\omega}\\cdot\\omega$",
        "$\\frac{1}{2}J\\cdot\\dot{\\omega}$",
        "$J\\cdot\\omega$",
        "$2J\\cdot\\dot{\\omega}\\cdot\\omega$"
      ],
      "answer": 0,
      "explanation": "La dérivée de $u^2$ est $2u'u$, donc $\\frac{1}{2}J \\times 2\\dot{\\omega}\\omega = J\\dot{\\omega}\\omega$."
    },
    {
      "lessonId": "maths_f4",
      "question": "Quelle est la primitive de $f(x) = \\dfrac{1}{x}$ pour $x > 0$ ?",
      "choices": [
        "$\\ln(x)$",
        "$-1/x^2$",
        "$e^x$",
        "$\\log_{10}(x)$"
      ],
      "answer": 0,
      "explanation": "$(\\ln x)' = 1/x$, d'où l'apparition de $\\ln$ dans la DTLM et la conduction cylindrique."
    },
    {
      "lessonId": "maths_f5",
      "question": "Que vaut la somme acoustique de <strong>4 sources identiques</strong> de $60\\text{ dB}$ chacune ?",
      "choices": [
        "$66\\text{ dB}$ ($+6\\text{ dB}$)",
        "$63\\text{ dB}$ ($+3\\text{ dB}$)",
        "$240\\text{ dB}$",
        "$64\\text{ dB}$"
      ],
      "answer": 0,
      "explanation": "Doubler 2 fois de suite ($1 \\to 2 \\to 4$) ajoute $+3\\text{ dB} + 3\\text{ dB} = +6\\text{ dB}$, soit $66\\text{ dB}$."
    },
    {
      "lessonId": "maths_f5",
      "question": "Combien d'états binaires distincts peut-on coder sur <strong>8 bits</strong> (1 octet) ?",
      "choices": [
        "$256$ ($2^8$)",
        "$128$",
        "$64$",
        "$1024$"
      ],
      "answer": 0,
      "explanation": "$2^8 = 256$ états (de $0$ à $255$ en non signé)."
    },
    {
      "lessonId": "maths_f5",
      "question": "Dans la formule $\\text{DTLM} = \\dfrac{\\Delta T_1 - \\Delta T_2}{\\ln(\\Delta T_1/\\Delta T_2)}$, quel logarithme utilise-t-on ?",
      "choices": [
        "Le logarithme népérien $\\ln$ (base $e$)",
        "Le logarithme décimal $\\log_{10}$",
        "Le logarithme binaire $\\log_2$",
        "Peu importe"
      ],
      "answer": 0,
      "explanation": "La DTLM provient de $\\int dT/T = \\ln(T)$, donc c'est toujours le logarithme népérien $\\ln$."
    },
    {
      "lessonId": "maths_f6",
      "question": "Pour l'équation du 2nd degré $x^2 - 5x + 6 = 0$, quelles sont les deux racines ?",
      "choices": [
        "$x_1 = 2$ et $x_2 = 3$",
        "$x_1 = -2$ et $x_2 = -3$",
        "$x_1 = 1$ et $x_2 = 6$",
        "$x_1 = 2$ et $x_2 = 6$"
      ],
      "answer": 0,
      "explanation": "Somme $2+3 = 5$ et produit $2\\times 3 = 6$ (ou $\\Delta = 25 - 24 = 1$)."
    },
    {
      "lessonId": "maths_f6",
      "question": "Quel est le module de l'impédance complexe $\\underline{Z} = 6 + j\\,8\\;(\\Omega)$ ?",
      "choices": [
        "$10\\,\\Omega$",
        "$14\\,\\Omega$",
        "$48\\,\\Omega$",
        "$7\\,\\Omega$"
      ],
      "answer": 0,
      "explanation": "$|\\underline{Z}| = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10\\,\\Omega$ (triangle 3-4-5 doublé)."
    },
    {
      "lessonId": "maths_f6",
      "question": "À $t = \\tau$, un système du 1er ordre soumis à un échelon a atteint quel pourcentage de sa valeur finale ?",
      "choices": [
        "$63\\,\\%$",
        "$95\\,\\%$",
        "$50\\,\\%$",
        "$100\\,\\%$"
      ],
      "answer": 0,
      "explanation": "$1 - e^{-1} \\approx 0{,}632 = 63\\,\\%$ (et $95\\,\\%$ à $t = 3\\tau$)."
    },
    {
      "lessonId": "maths_f7",
      "question": "On répète $n = 9$ mesures identiques dont l'écart-type vaut $s = 0{,}6\\text{ A}$. Que vaut l'incertitude-type de Type A ($u_A = s/\\sqrt{n}$) ?",
      "choices": [
        "$0{,}2\\text{ A}$",
        "$0{,}6\\text{ A}$",
        "$0{,}067\\text{ A}$",
        "$1{,}8\\text{ A}$"
      ],
      "answer": 0,
      "explanation": "$u_A = s / \\sqrt{n} = 0{,}6 / \\sqrt{9} = 0{,}6 / 3 = 0{,}2\\text{ A}$."
    },
    {
      "lessonId": "maths_f7",
      "question": "Un capteur annonce une précision constructeur $\\pm 0{,}3\\text{ bar}$. Quelle est l'incertitude-type de Type B ($u_B = \\Delta/\\sqrt{3}$, avec $\\sqrt{3}\\approx 1{,}73$) ?",
      "choices": [
        "$\\approx 0{,}17\\text{ bar}$",
        "$0{,}30\\text{ bar}$",
        "$0{,}10\\text{ bar}$",
        "$0{,}52\\text{ bar}$"
      ],
      "answer": 0,
      "explanation": "$u_B = 0{,}3 / \\sqrt{3} \\approx 0{,}173\\text{ bar}$."
    },
    {
      "lessonId": "maths_f7",
      "question": "Quelle est l'écriture scientifique correcte d'une vitesse mesurée à $19{,}864\\text{ tr/min}$ avec une incertitude élargie $U = 0{,}3\\text{ tr/min}$ ?",
      "choices": [
        "$19{,}9 \\pm 0{,}3\\text{ tr/min}$",
        "$19{,}864 \\pm 0{,}3\\text{ tr/min}$",
        "$20 \\pm 0{,}3\\text{ tr/min}$",
        "$19{,}86 \\pm 0{,}3\\text{ tr/min}$"
      ],
      "answer": 0,
      "explanation": "La dernière décimale de la mesure doit toujours correspondre à celle de l'incertitude (ici le dixième)."
    }
  ]
};
