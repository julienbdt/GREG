window.AGREG_DATA.construction = {
  "id": "construction",
  "shortTitle": "6. Construction & RDM",
  "title": "Construction, RDM, Eurocodes, ACV & Chantier",
  "icon": "🏗️",
  "criticite": "Indispensable",
  "epreuve": "Épreuve 2 (4/5) & Épreuve 1 (3/5)",
  "ready": true,
  "description": "Cœur de l'option Ingénierie des Constructions : descente de charges & Eurocodes 0/1, diagrammes N/V/Mf, contraintes/flèches/flambement/cisaillement, Béton Armé (EC2), Construction Métallique (EC3) & Bois (EC5), ACV/FDES/Module D, géotechnique/chantier, treillis & assemblages.",
  "lessons": [
    {
      "id": "const_f1",
      "shortTitle": "F1. Charges & Eurocodes 0/1",
      "title": "Fiche 1 — Actions, Descente de charges & Combinaisons ELU / ELS (Eurocodes 0 & 1)",
      "criticite": "Indispensable",
      "readTime": "13 min",
      "annales": "E2 2023, E2 2024, E2 2025 (Q1–Q10 neige/vent/ELU), E2 2026",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Types d'actions (EC1) :</strong>\n                  <ul>\n                    <li><strong>Permanentes $G$ :</strong> poids propre structure (béton armé $\\mathbf{25\\text{ kN/m}^3}$, acier $\\mathbf{78{,}5\\text{ kN/m}^3}$, bois $\\approx 5\\text{ kN/m}^3$) + revêtements.</li>\n                    <li><strong>Variables $Q$ :</strong> exploitation (logement $1{,}5\\text{ kN/m}^2$, bureaux $2{,}5\\text{ kN/m}^2$, public $4\\text{ à }5\\text{ kN/m}^2$), neige $S$, vent $W$.</li>\n                  </ul>\n                </li>\n                <li><strong>Combinaison ELU (État Limite Ultime — sécurité / résistance) :</strong>\n                  $$E_d = \\mathbf{1{,}35\\,G + 1{,}5\\,Q_1} + \\sum_{i>1} 1{,}5\\,\\psi_{0,i}\\,Q_i$$\n                  (Si $G$ est <em>favorable</em> — ex. stabilité au soulèvement ou renversement : $\\mathbf{0{,}9\\,G}$ ou $1{,}0\\,G$ !)\n                </li>\n                <li><strong>Combinaisons ELS (État Limite de Service — confort / flèche / fissuration) :</strong>\n                  <ul>\n                    <li><strong>Caractéristique :</strong> $E_{\\text{ser}} = \\mathbf{1{,}0\\,G + 1{,}0\\,Q_1} + \\sum \\psi_{0,i} Q_i$</li>\n                    <li><strong>Quasi-permanente (fluage, flèche long terme) :</strong> $G + \\sum \\psi_{2,i} Q_i$</li>\n                  </ul>\n                </li>\n                <li><strong>Descente de charges :</strong> charge surfacique $q_s$ [$\\text{kN/m}^2$] $\\times$ largeur de bande reprise $b$ [$\\text{m}$] $=$ charge linéique $q_l$ [$\\text{kN/m}$].</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Visualiser la descente de charges et la logique ELU / ELS",
          "html": "\n                      <p>Dans un bâtiment, la gravité fait descendre chaque charge étape par étape jusqu'au sol. À chaque étage, l'unité change : on passe de $\\text{kN/m}^2$ (plancher) à $\\text{kN/m}$ (poutre/mur) puis à $\\text{kN}$ (poteau) et enfin $\\text{MPa}$ (contrainte sous la semelle) :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 175\" width=\"440\" height=\"168\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"cArrD\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#dc2626\"/></marker>\n    </defs>\n    <!-- Gauche : Descente de charges -->\n    <rect x=\"6\" y=\"8\" width=\"214\" height=\"158\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"113\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">Cheminement des charges</text>\n    <!-- Flèches G + Q -->\n    <line x1=\"55\" y1=\"34\" x2=\"55\" y2=\"52\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#cArrD)\"/>\n    <line x1=\"113\" y1=\"34\" x2=\"113\" y2=\"52\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#cArrD)\"/>\n    <line x1=\"171\" y1=\"34\" x2=\"171\" y2=\"52\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#cArrD)\"/>\n    <text x=\"113\" y=\"42\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#dc2626\">G (poids) + Q (exploit.)</text>\n    <!-- Dalle -->\n    <rect x=\"28\" y=\"55\" width=\"170\" height=\"18\" fill=\"rgba(37,99,235,0.22)\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <text x=\"113\" y=\"68\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#1e3a8a\">1. Dalle (kN/m²)</text>\n    <!-- Poutre -->\n    <rect x=\"44\" y=\"73\" width=\"138\" height=\"18\" fill=\"rgba(245,158,11,0.24)\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n    <text x=\"113\" y=\"86\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#92400e\">2. Poutre (× bande → kN/m)</text>\n    <!-- Poteaux -->\n    <rect x=\"52\" y=\"91\" width=\"22\" height=\"44\" fill=\"rgba(22,163,74,0.22)\" stroke=\"#16a34a\" stroke-width=\"1.8\"/>\n    <rect x=\"152\" y=\"91\" width=\"22\" height=\"44\" fill=\"rgba(22,163,74,0.22)\" stroke=\"#16a34a\" stroke-width=\"1.8\"/>\n    <text x=\"113\" y=\"117\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#166534\">3. Poteaux (kN)</text>\n    <!-- Semelles -->\n    <polygon points=\"36,154 44,135 82,135 90,154\" fill=\"rgba(100,116,139,0.25)\" stroke=\"#475569\" stroke-width=\"1.8\"/>\n    <polygon points=\"136,154 144,135 182,135 190,154\" fill=\"rgba(100,116,139,0.25)\" stroke=\"#475569\" stroke-width=\"1.8\"/>\n    <text x=\"113\" y=\"150\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"bold\" fill=\"#334155\">4. Sol (MPa)</text>\n\n    <!-- Droite : ELU vs ELS -->\n    <rect x=\"230\" y=\"8\" width=\"224\" height=\"158\" rx=\"8\" fill=\"rgba(220,38,38,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"342\" y=\"26\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">Combinaisons Eurocode 0</text>\n    <rect x=\"242\" y=\"36\" width=\"200\" height=\"54\" rx=\"6\" fill=\"rgba(220,38,38,0.09)\" stroke=\"#dc2626\"/>\n    <text x=\"342\" y=\"53\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">ELU (Sécurité / Rupture)</text>\n    <text x=\"342\" y=\"70\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">p_u = 1,35·G + 1,5·Q</text>\n    <text x=\"342\" y=\"84\" text-anchor=\"middle\" font-size=\"9\" fill=\"#991b1b\">Résistance acier/béton, flambement</text>\n\n    <rect x=\"242\" y=\"98\" width=\"200\" height=\"58\" rx=\"6\" fill=\"rgba(22,163,74,0.09)\" stroke=\"#16a34a\"/>\n    <text x=\"342\" y=\"115\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#166534\">ELS (Service / Confort)</text>\n    <text x=\"342\" y=\"132\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">p_ser = 1,0·G + 1,0·Q</text>\n    <text x=\"342\" y=\"147\" text-anchor=\"middle\" font-size=\"9\" fill=\"#166534\">Flèche (L/300), fissuration, vibrations</text>\n  </svg>\n  <div class=\"svg-caption\">Descente de charges (surfacique kN/m² → linéique kN/m → ponctuelle kN → contrainte sol) et différence fondamentale ELU vs ELS.</div>\n</div>\n\n                      <p><strong>Pourquoi ne majore-t-on pas les charges à l'ELS ?</strong> Parce que l'ELU vérifie que le bâtiment <em>ne s'effondre pas</em> lors d'un événement exceptionnel (d'où les coefficients de sécurité $1{,}35$ et $1{,}50$), alors que l'ELS vérifie que le plancher <em>ne vibre pas et ne fléchit pas trop</em> en usage normal de tous les jours (coefficients $1{,}0$).</p>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Oublier le coefficient $\\psi_0$ sur la 2e action variable :</strong> quand il y a du vent ET de la neige, on ne cumule pas $1{,}5 W + 1{,}5 S$ à plein régime, on choisit une action variable <em>de base</em> ($1{,}5 Q_1$) et l'autre est <em>d'accompagnement</em> ($1{,}5 \\psi_0 Q_2$) !</li>\n                <li><strong>Utiliser $1{,}35 G$ pour une charge permanente FAVORABLE :</strong> pour vérifier qu'un mur ou un bassin ne se renverse/soulève pas, le poids propre $G$ <em>aide</em> la stabilité $\\implies$ on le minore à $0{,}9 G$ (ou $1{,}0 G$), jamais $1{,}35 G$ !</li>\n                <li><strong>Oublier de convertir les $\\text{kg/m}^3$ en $\\text{kN/m}^3$ :</strong> béton armé $= 2500\\text{ kg/m}^3 \\approx 25\\text{ kN/m}^3$.</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (descente de charges poutre de plancher) :</strong> Une dalle béton armé d'épaisseur $e = 20\\text{ cm}$ ($\\gamma = 25\\text{ kN/m}^3$) + revêtement $g_{\\text{rev}} = 1{,}2\\text{ kN/m}^2$ porte sur des poutres parallèles espacées d'entraxe $b = 4{,}0\\text{ m}$ (poids propre poutre $g_p = 3{,}0\\text{ kN/m}$). Charge d'exploitation bureaux : $q = 2{,}5\\text{ kN/m}^2$. Calculer les charges linéiques ELU ($p_u$) et ELS ($p_{\\text{ser}}$) sur une poutre courante.</p>\n              <p><strong>1. Charge permanente surfacique dalle :</strong> $g_{\\text{dalle}} = 0{,}20 \\times 25 + 1{,}2 = 6{,}2\\text{ kN/m}^2$.</p>\n              <p><strong>2. Passage en charge linéique sur la poutre (bande de $4{,}0\\text{ m}$) :</strong><br>\n              • $G = 6{,}2 \\times 4{,}0 + 3{,}0 = \\mathbf{27{,}8\\text{ kN/m}}$<br>\n              • $Q = 2{,}5 \\times 4{,}0 = \\mathbf{10{,}0\\text{ kN/m}}$</p>\n              <p><strong>3. Combinaisons Eurocode 0 :</strong><br>\n              • <strong>ELU :</strong> $p_u = 1{,}35 \\times 27{,}8 + 1{,}5 \\times 10{,}0 = 37{,}53 + 15{,}0 = \\mathbf{52{,}53\\text{ kN/m}}$<br>\n              • <strong>ELS :</strong> $p_{\\text{ser}} = 27{,}8 + 10{,}0 = \\mathbf{37{,}8\\text{ kN/m}}$.</p>\n            "
    },
    {
      "id": "const_f2",
      "shortTitle": "F2. Diagrammes N, V, Mf",
      "title": "Fiche 2 — Efforts intérieurs (N, V, Mf), Coupure & Formulaires de poutres",
      "criticite": "Indispensable",
      "readTime": "14 min",
      "annales": "E2 2023, E2 2024, E2 2025 (Q13–Q15 portique), E2 2026",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Les 3 efforts intérieurs dans une section (en 2D) :</strong>\n                  <ul>\n                    <li><strong>Effort normal $N(x)$ :</strong> le long de la poutre ($>0$ traction, $<0$ compression).</li>\n                    <li><strong>Effort tranchant $V(x)$ :</strong> perpendiculaire à la poutre (cisaille la section).</li>\n                    <li><strong>Moment fléchissant $M_f(x)$ :</strong> fait courber la poutre (tend une face, comprime l'autre).</li>\n                  </ul>\n                </li>\n                <li><strong>Relations différentielles magiques (vérification immédiate !) :</strong>\n                  $$\\frac{dV}{dx} = -q(x) \\qquad\\text{et}\\qquad \\frac{dM_f}{dx} = V(x) \\quad (\\text{donc } V = 0 \\iff M_f \\text{ maximal !})$$\n                </li>\n                <li><strong>4 valeurs maximales à connaître par cœur :</strong>\n                  <ul>\n                    <li>Poutre sur 2 appuis, charge répartie $q$ : $R_A = R_B = \\dfrac{qL}{2}$, $\\mathbf{M_{\\max} = \\dfrac{qL^2}{8}}$ (au milieu).</li>\n                    <li>Poutre sur 2 appuis, force ponctuelle $F$ au milieu : $R_A = R_B = \\dfrac{F}{2}$, $\\mathbf{M_{\\max} = \\dfrac{FL}{4}}$.</li>\n                    <li>Console encastrée, force $F$ en bout : $\\mathbf{|M_{\\max}| = F\\cdot L}$ (à l'encastrement).</li>\n                    <li>Console encastrée, charge répartie $q$ : $\\mathbf{|M_{\\max}| = \\dfrac{qL^2}{2}}$ (à l'encastrement).</li>\n                  </ul>\n                </li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Les 2 diagrammes de référence en un coup d'œil",
          "html": "\n                      <p>Pour obtenir $N(x), V(x), M_f(x)$ dans une poutre, on calcule d'abord les réactions d'appui (PFS), puis on fait une <strong>coupure fictive</strong> à l'abscisse $x$ et on équilibre le tronçon de gauche. Retiens visuellement les deux allures fondamentales :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 195\" width=\"440\" height=\"186\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Poutre 2 appuis charge répartie q -->\n    <rect x=\"6\" y=\"8\" width=\"218\" height=\"178\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"115\" y=\"24\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#2563eb\">Poutre 2 appuis — Charge q (kN/m)</text>\n    <!-- Poutre -->\n    <line x1=\"28\" y1=\"54\" x2=\"202\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"3.5\"/>\n    <rect x=\"28\" y=\"38\" width=\"174\" height=\"14\" fill=\"rgba(220,38,38,0.16)\" stroke=\"#dc2626\" stroke-width=\"1.2\"/>\n    <text x=\"115\" y=\"48\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"bold\" fill=\"#dc2626\">q (uniforme)</text>\n    <polygon points=\"28,56 22,66 34,66\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n    <polygon points=\"202,56 196,66 208,66\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n    <!-- Diagramme V(x) -->\n    <line x1=\"28\" y1=\"98\" x2=\"202\" y2=\"98\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <polygon points=\"28,98 28,76 115,98\" fill=\"rgba(245,158,11,0.28)\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n    <polygon points=\"115,98 202,120 202,98\" fill=\"rgba(245,158,11,0.28)\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n    <text x=\"18\" y=\"82\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#b45309\">V</text>\n    <text x=\"58\" y=\"84\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#b45309\">+qL/2</text>\n    <text x=\"172\" y=\"116\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#b45309\">−qL/2</text>\n    <!-- Diagramme Mf(x) -->\n    <line x1=\"28\" y1=\"138\" x2=\"202\" y2=\"138\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <path d=\"M 28 138 Q 115 196 202 138\" fill=\"rgba(37,99,235,0.22)\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n    <text x=\"16\" y=\"156\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#2563eb\">Mf</text>\n    <text x=\"115\" y=\"176\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#2563eb\">M_max = q·L² / 8</text>\n\n    <!-- Droite : Console encastrée à gauche -->\n    <rect x=\"234\" y=\"8\" width=\"220\" height=\"178\" rx=\"8\" fill=\"rgba(220,38,38,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"344\" y=\"24\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">Console (Encastrée) — Force F au bout</text>\n    <!-- Encastrement -->\n    <line x1=\"262\" y1=\"36\" x2=\"262\" y2=\"70\" stroke=\"#0f172a\" stroke-width=\"3.5\"/>\n    <line x1=\"262\" y1=\"54\" x2=\"424\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"3.5\"/>\n    <line x1=\"424\" y1=\"32\" x2=\"424\" y2=\"51\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n    <text x=\"434\" y=\"45\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">F</text>\n    <!-- Diagramme V(x) -->\n    <line x1=\"262\" y1=\"106\" x2=\"424\" y2=\"106\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <rect x=\"262\" y=\"84\" width=\"162\" height=\"22\" fill=\"rgba(245,158,11,0.28)\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n    <text x=\"248\" y=\"98\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#b45309\">V</text>\n    <text x=\"344\" y=\"99\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#b45309\">Constant = F</text>\n    <!-- Diagramme Mf(x) -->\n    <line x1=\"262\" y1=\"168\" x2=\"424\" y2=\"168\" stroke=\"#64748b\" stroke-width=\"1.2\"/>\n    <polygon points=\"262,168 262,130 424,168\" fill=\"rgba(220,38,38,0.22)\" stroke=\"#dc2626\" stroke-width=\"2.2\"/>\n    <text x=\"246\" y=\"152\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#dc2626\">Mf</text>\n    <text x=\"322\" y=\"144\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">|M_max| = F·L</text>\n    <text x=\"344\" y=\"180\" text-anchor=\"middle\" font-size=\"9\" fill=\"#64748b\">(Avec charge q : |M_max| = q·L²/2)</text>\n  </svg>\n  <div class=\"svg-caption\">Les 2 cas canoniques de RDM : le moment maximal est toujours là où l'effort tranchant V(x) s'annule ou à l'encastrement !</div>\n</div>\n\n                      <p><strong>Règle de contrôle en 3 secondes :</strong></p>\n                      <ul>\n                        <li>Sous une charge <em>ponctuelle</em> : $V(x)$ est <strong>constant</strong> (en escalier) et $M_f(x)$ est <strong>linéaire</strong> (segments de droite).</li>\n                        <li>Sous une charge <em>répartie uniforme $q$</em> : $V(x)$ est <strong>linéaire</strong> (droite inclinée de pente $-q$) et $M_f(x)$ est <strong>parabolique</strong>.</li>\n                        <li>Sur une <em>articulation</em> (appui simple ou rotule), le moment fléchissant est <strong>toujours nul ($M_f = 0$)</strong> !</li>\n                      </ul>\n                      <p><em>Manipule le <strong>Labo 1 interactif (Poutre RDM)</strong> pour tracer en direct $V(x)$ et $M_f(x)$ et voir où se situe le maximum !</em></p>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Confondre $qL^2/8$ (poutre sur 2 appuis) et $qL^2/2$ (console) :</strong> une console de même portée subit un moment <strong>4 fois plus grand</strong> qu'une poutre sur 2 appuis !</li>\n                <li><strong>Oublier que la fibre tendue suit le signe du moment :</strong> en travée sur 2 appuis ($M_f > 0$), la poutre sourit $\\to$ fibre tendue en <strong>bas</strong> (aciers en bas) ; sur appui intermédiaire ou en console ($M_f < 0$), la poutre fait la tête $\\to$ fibre tendue en <strong>haut</strong> (chapeaux d'aciers en haut !).</li>\n                <li><strong>Oublier une force de réaction d'appui</strong> quand on fait la coupure à l'abscisse $x$.</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé :</strong> Une poutre de portée $L = 6{,}0\\text{ m}$ sur 2 appuis simples supporte une charge répartie ELU $p_u = 20\\text{ kN/m}$ et une charge ponctuelle au milieu $F_u = 30\\text{ kN}$. Calculer $V_{\\max}$ (aux appuis) et $M_{f,\\max}$ (à mi-portée) par principe de superposition.</p>\n              <p><strong>1. Réactions d'appui (symétrie) :</strong> $R_A = R_B = \\dfrac{p_u L}{2} + \\dfrac{F_u}{2} = \\dfrac{20\\times 6}{2} + \\dfrac{30}{2} = 60 + 15 = \\mathbf{75\\text{ kN}}$ ($\\implies V_{\\max} = 75\\text{ kN}$).</p>\n              <p><strong>2. Moment maximal à mi-portée ($x = L/2$, par superposition) :</strong>\n              $$M_{f,\\max} = \\frac{p_u L^2}{8} + \\frac{F_u L}{4} = \\frac{20\\times 6^2}{8} + \\frac{30\\times 6}{4} = 90 + 45 = \\mathbf{135\\text{ kN}\\cdot\\text{m}}$$</p>\n              <p><strong>3. Vérification :</strong> Unités cohérentes ($\\text{kN/m}\\times\\text{m}^2 = \\text{kN}\\cdot\\text{m}$).</p>\n            "
    },
    {
      "id": "const_f3",
      "shortTitle": "F3. RDM : σ, τ, Flèche & Euler",
      "title": "Fiche 3 — RDM : Contraintes (Flexion, Cisaillement, Torsion), Inertie, Flèche & Euler",
      "criticite": "Indispensable",
      "readTime": "16 min",
      "annales": "E2 2023, E2 2025 (Q3 vibration, Q16–Q20 PRS & flambement), E2 2026",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Contrainte normale en flexion composée ($N$ + $M_f$) :</strong>\n                  $$\\sigma(y) = \\frac{N}{A} \\pm \\frac{M_f \\cdot y}{I_G} \\qquad \\left(\\text{flexion simple : } \\sigma_{\\max} = \\frac{|M_f|}{W_{\\text{el}}} \\text{ avec } W_{\\text{el}} = \\frac{I_G}{v}\\right)$$\n                </li>\n                <li><strong>Contrainte de cisaillement (Jourawski) &amp; Torsion :</strong>\n                  $$\\tau = \\frac{V\\cdot S_z}{I_G\\cdot b} \\quad (\\text{rectangle : } \\mathbf{\\tau_{\\max} = \\frac{3}{2}\\frac{V}{b\\,h}}) \\qquad | \\qquad \\text{Torsion (arbre rond) : } \\mathbf{\\tau_{\\max} = \\frac{M_t\\cdot R}{I_0}}$$\n                </li>\n                <li><strong>Moment quadratique $I_G$ ($\\text{m}^4$ ou $\\text{cm}^4$, avec $1\\text{ cm}^4 = 10^{-8}\\text{ m}^4$) :</strong>\n                  <ul>\n                    <li>Rectangle $b\\times h$ : $\\mathbf{I_G = \\dfrac{b\\,h^3}{12}}$ &nbsp;|&nbsp; Disque plein : $I_G = \\dfrac{\\pi D^4}{64}$ ($I_0 = \\dfrac{\\pi D^4}{32}$) &nbsp;|&nbsp; Tube creux : $I_G = \\dfrac{\\pi(D^4 - d^4)}{64}$.</li>\n                    <li><strong>Huygens (profilé en I / PRS) :</strong> $\\mathbf{I_{\\text{tot}} = \\sum (I_{G,i} + A_i\\,d_i^2)}$.</li>\n                  </ul>\n                </li>\n                <li><strong>Flèche maximale ELS (poutre 2 appuis, charge répartie $q$) :</strong>\n                  $$f_{\\max} = \\mathbf{\\frac{5\\,q\\,L^4}{384\\,E\\,I}} \\le f_{\\text{adm}} \\quad \\left(\\text{souvent } \\frac{L}{250} \\text{ ou } \\frac{L}{300}\\right)$$\n                </li>\n                <li><strong>Flambement d'Euler (poteau comprimé de longueur de flambement $L_f = k\\cdot L$) :</strong>\n                  $$\\mathbf{N_{cr} = \\frac{\\pi^2\\,E\\,I_{\\min}}{L_f^2}} \\qquad (k = 1\\text{ bi-articulé},\\; 0{,}5\\text{ bi-encastré},\\; 0{,}7\\text{ enc-art},\\; 2\\text{ mât libre})$$\n                </li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Flexion, Inertie et Flambement d'Euler en images",
          "html": "\n                      <p>En RDM, deux lois géométriques dominent tout le dimensionnement des bâtiments : en flexion, la hauteur $h$ intervient au <strong>cube</strong> ($bh^3/12$, d'où les profilés en I avec la matière loin du centre) ; en compression, un poteau élancé cède par <strong>flambement</strong> bien avant d'écraser le matériau :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 170\" width=\"440\" height=\"162\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Section en flexion -->\n    <rect x=\"6\" y=\"8\" width=\"218\" height=\"154\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"115\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">Flexion simple : σ = Mf·y / I_G</text>\n    <!-- Section rectangle b x h -->\n    <rect x=\"30\" y=\"42\" width=\"46\" height=\"84\" fill=\"rgba(100,116,139,0.20)\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <line x1=\"20\" y1=\"84\" x2=\"195\" y2=\"84\" stroke=\"#64748b\" stroke-width=\"1.2\" stroke-dasharray=\"4,3\"/>\n    <text x=\"53\" y=\"139\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">b</text>\n    <text x=\"18\" y=\"88\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">G</text>\n    <!-- Diagramme contraintes papillon -->\n    <polygon points=\"145,84 145,42 106,42\" fill=\"rgba(220,38,38,0.26)\" stroke=\"#dc2626\" stroke-width=\"1.8\"/>\n    <polygon points=\"145,84 145,126 184,126\" fill=\"rgba(22,163,74,0.26)\" stroke=\"#16a34a\" stroke-width=\"1.8\"/>\n    <text x=\"122\" y=\"38\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#dc2626\">Compression (−)</text>\n    <text x=\"166\" y=\"140\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#16a34a\">Traction (+)</text>\n    <text x=\"115\" y=\"155\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#2563eb\">I_G = b·h³/12  (h est au CUBE !)</text>\n\n    <!-- Droite : Flambement d'Euler (4 cas Lf) -->\n    <rect x=\"234\" y=\"8\" width=\"220\" height=\"154\" rx=\"8\" fill=\"rgba(245,158,11,0.05)\" stroke=\"#cbd5e1\"/>\n    <text x=\"344\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#b45309\">Flambement Euler : N_cr = π²EI / L_f²</text>\n    <!-- 4 petits poteaux -->\n    <g transform=\"translate(248, 38)\">\n      <!-- Bi-articulé k=1 -->\n      <path d=\"M 16 0 Q 32 36 16 72\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.4\"/>\n      <circle cx=\"16\" cy=\"0\" r=\"3\" fill=\"#0f172a\"/><circle cx=\"16\" cy=\"72\" r=\"3\" fill=\"#0f172a\"/>\n      <text x=\"16\" y=\"88\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#2563eb\">k = 1</text>\n      <text x=\"16\" y=\"100\" text-anchor=\"middle\" font-size=\"8.2\" fill=\"#64748b\">Art-Art</text>\n      <!-- Bi-encastré k=0.5 -->\n      <path d=\"M 68 0 C 68 22, 82 22, 82 36 C 82 50, 68 50, 68 72\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"2.4\"/>\n      <line x1=\"58\" y1=\"0\" x2=\"78\" y2=\"0\" stroke=\"#0f172a\" stroke-width=\"2.5\"/><line x1=\"58\" y1=\"72\" x2=\"78\" y2=\"72\" stroke=\"#0f172a\" stroke-width=\"2.5\"/>\n      <text x=\"68\" y=\"88\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#16a34a\">k = 0,5</text>\n      <text x=\"68\" y=\"100\" text-anchor=\"middle\" font-size=\"8.2\" fill=\"#64748b\">Enc-Enc</text>\n      <!-- Enc-Art k=0.7 -->\n      <path d=\"M 122 0 Q 138 28 122 72\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.4\"/>\n      <circle cx=\"122\" cy=\"0\" r=\"3\" fill=\"#0f172a\"/><line x1=\"112\" y1=\"72\" x2=\"132\" y2=\"72\" stroke=\"#0f172a\" stroke-width=\"2.5\"/>\n      <text x=\"122\" y=\"88\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#d97706\">k = 0,7</text>\n      <text x=\"122\" y=\"100\" text-anchor=\"middle\" font-size=\"8.2\" fill=\"#64748b\">Enc-Art</text>\n      <!-- Mât libre k=2 -->\n      <path d=\"M 174 72 Q 174 34 192 2\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.4\"/>\n      <line x1=\"164\" y1=\"72\" x2=\"184\" y2=\"72\" stroke=\"#0f172a\" stroke-width=\"2.5\"/>\n      <text x=\"176\" y=\"88\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#dc2626\">k = 2</text>\n      <text x=\"176\" y=\"100\" text-anchor=\"middle\" font-size=\"8.2\" fill=\"#64748b\">Mât libre</text>\n    </g>\n    <text x=\"344\" y=\"155\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#0f172a\">Flambement autour de l'axe d'inertie MINIMALE I_min !</text>\n  </svg>\n  <div class=\"svg-caption\">En flexion, la contrainte est maximale aux fibres extrêmes (±h/2). En compression, le flambement dépend du carré de L_f = k·L !</div>\n</div>\n\n                      <p><strong>Astuce « profilé en I / PRS » (E2 2025) :</strong> pour un profilé composé d'une âme verticale et de deux semelles (largeur $b$, épaisseur $t_f$) situées à la distance $d$ du centre de gravité, les semelles apportent l'essentiel de l'inertie grâce au terme de Huygens $2 \\times (b\\cdot t_f)\\cdot d^2$ !</p>\n                      <p><em>Teste le <strong>Labo 2 interactif (Flambement d'Euler)</strong> pour comparer les 4 liaisons ($k = 0{,}5 ; 0{,}7 ; 1 ; 2$) et voir que passer de bi-articulé à bi-encastré multiplie la charge critique par <strong>4</strong> !</em></p>\n                    "
        },
        {
          "heading": "2. Cisaillement (Jourawski) & Torsion simple (Arbres de transmission)",
          "html": `
            <ul>
              <li><strong>Cisaillement de flexion (Jourawski) :</strong> contrairement à $\\sigma$ (max aux bords), la contrainte tangentielle $\\tau$ est <strong>maximale sur la fibre neutre (en $G$)</strong> et nulle aux bords !
                <ul>
                  <li>Section rectangulaire $b\\times h$ : $\\tau_{\\max} = \\mathbf{\\dfrac{3}{2}\\cdot\\dfrac{V}{b\\cdot h}}$ (soit $1{,}5\\times$ la contrainte moyenne $V/S$).</li>
                  <li>Profilé métallique en I (IPE/HEA) : l'âme reprend quasi $100\\,\\%$ de l'effort tranchant $\\implies \\tau_{\\text{moy}} \\approx \\dfrac{V}{A_v} \\le \\dfrac{f_y}{\\sqrt{3}\\,\\gamma_{M0}}$ (critère de Von Mises).</li>
                </ul>
              </li>
              <li><strong>Torsion simple (arbre cylindrique de diamètre $D$, couple $M_t$) :</strong> $\\tau_{\\max} = \\dfrac{M_t\\cdot R}{I_0}$ avec $I_0 = \\dfrac{\\pi D^4}{32}$ (et angle de torsion unitaire $\\theta = \\dfrac{M_t}{G\\cdot I_0}$).</li>
            </ul>
          `
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Utiliser le mauvais axe d'inertie pour le flambement :</strong> un poteau flambe TOUJOURS autour de son <strong>axe faible ($I_{\\min} = I_z$ sur un IPE/HEA)</strong>, jamais autour de $I_y$ (sauf s'il est maintenu latéralement) !</li>\n                <li><strong>Oublier de convertir $I$ en $\\text{m}^4$ ($1\\text{ cm}^4 = 10^{-8}\\text{ m}^4$)</strong> et $E$ en $\\text{Pa}$ ($210\\text{ GPa} = 210\\times 10^9\\text{ Pa}$) dans $f_{\\max}$ ou $N_{cr}$.</li>\n                <li><strong>Inverser $b$ et $h$ dans $b h^3 / 12$ :</strong> c'est la dimension <strong>parallèle à l'effort</strong> (la hauteur $h$) qui est au cube !</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (vérification d'un poteau tubulaire acier au flambement — type E2 2025) :</strong> Un tube creux acier ($E = 210\\text{ GPa}$) de diamètre extérieur $D = 160\\text{ mm}$, diamètre intérieur $d = 140\\text{ mm}$ et longueur $L = 4{,}5\\text{ m}$ est bi-articulé ($k = 1$). Calculer son inertie $I$ puis sa charge critique d'Euler $N_{cr}$ en $\\text{kN}$.</p>\n              <p><strong>1. Inertie du tube creux (en unités SI) :</strong> $D = 0{,}160\\text{ m}$, $d = 0{,}140\\text{ m}$,\n              $$I = \\frac{\\pi(D^4 - d^4)}{64} = \\frac{\\pi(0{,}16^4 - 0{,}14^4)}{64} = \\frac{\\pi(6{,}554 - 3{,}842)\\times 10^{-4}}{64} \\approx \\mathbf{1{,}331\\times 10^{-5}\\text{ m}^4} \\; (1331\\text{ cm}^4)$$</p>\n              <p><strong>2. Longueur de flambement :</strong> Bi-articulé $\\implies L_f = 1 \\times 4{,}5 = 4{,}5\\text{ m}$.</p>\n              <p><strong>3. Charge critique d'Euler :</strong>\n              $$N_{cr} = \\frac{\\pi^2 E I}{L_f^2} = \\frac{\\pi^2 \\times 210\\times 10^9 \\times 1{,}331\\times 10^{-5}}{4{,}5^2} \\approx 1\\,362\\,000\\text{ N} = \\mathbf{1\\,362\\text{ kN}}$$</p>\n            "
    },
    {
      "id": "const_f4",
      "shortTitle": "F4. Béton Armé (Eurocode 2)",
      "title": "Fiche 4 — Béton Armé (Eurocode 2) : classes, flexion, enrobage & armatures transversales",
      "criticite": "Indispensable",
      "readTime": "15 min",
      "annales": "E1 2026 (coque Terradome), E2 2026 (bassin C40/50, sections min EC2-1/EC2-3, plans ferraillage)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Classe de béton C$f_{ck}$/$f_{ck,\\text{cube}}$ (ex. C30/37 ou C40/50) :</strong> le 1er nombre est la résistance caractéristique en compression sur cylindre $f_{ck}$ (en $\\text{MPa}$). Résistance de calcul ELU :\n                  $$f_{cd} = \\frac{f_{ck}}{\\gamma_c} = \\frac{f_{ck}}{\\mathbf{1{,}5}} \\qquad (\\text{ex. C30/37} \\to f_{cd} = 20\\text{ MPa})$$\n                </li>\n                <li><strong>Acier de béton armé B500B :</strong> $f_{yk} = 500\\text{ MPa} \\implies$ résistance de calcul ELU : $\\mathbf{f_{yd} = \\dfrac{500}{1{,}15} = 434{,}8\\text{ MPa}}$.</li>\n                <li><strong>Dimensionnement express en flexion simple (ELU) :</strong> bras de levier interne $z \\approx 0{,}9\\,d$ (avec hauteur utile $d \\approx 0{,}9\\,h$), d'où la section d'acier tendu :\n                  $$\\mathbf{A_s = \\frac{M_{Ed}}{z \\cdot f_{yd}}} \\qquad (\\text{toujours vérifier } A_s \\ge A_{s,\\min}\\text{ !})$$\n                </li>\n                <li><strong>Armatures transversales (cadres/étriers — effort tranchant $V_{Ed}$) :</strong> reprennent la fissuration inclinée à $45^\\circ$ près des appuis ($V_{Rd,s} = \\dfrac{A_{sw}}{s}\\cdot z\\cdot f_{ywd} \\ge V_{Ed}$).</li>\n                <li><strong>Enrobage nominal $c_{\\text{nom}}$ :</strong> épaisseur de béton protégeant les aciers contre la corrosion et le feu ($c_{\\text{nom}} = c_{\\min} + \\Delta c_{\\text{dev}}$, typiquement $30\\text{ à }55\\text{ mm}$ selon la classe d'exposition XC, XD, XS).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Comment travaille une poutre ou un voile en Béton Armé ?",
          "html": "\n                      <p>Le béton résiste très bien à la compression ($30\\text{ à }50\\text{ MPa}$), mais il est très faible en traction ($f_{ctm} \\approx 2{,}9\\text{ à }3{,}5\\text{ MPa}$, soit 10 fois moins !). On place donc des barres d'acier haute adhérence (HA) <strong>exactement là où le béton serait tendu</strong> :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 165\" width=\"440\" height=\"158\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Section poutre BA -->\n    <rect x=\"6\" y=\"8\" width=\"212\" height=\"148\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"112\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">Section Béton Armé (EC2)</text>\n    <!-- Béton -->\n    <rect x=\"46\" y=\"38\" width=\"76\" height=\"98\" fill=\"rgba(148,163,184,0.22)\" stroke=\"#334155\" stroke-width=\"2\"/>\n    <!-- Zone comprimée haut -->\n    <rect x=\"47\" y=\"39\" width=\"74\" height=\"28\" fill=\"rgba(220,38,38,0.24)\"/>\n    <text x=\"84\" y=\"57\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"bold\" fill=\"#991b1b\">Béton comprimé</text>\n    <!-- Cadre + armatures tendues bas -->\n    <rect x=\"54\" y=\"46\" width=\"60\" height=\"82\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"1.3\" stroke-dasharray=\"3,2\"/>\n    <circle cx=\"62\" cy=\"122\" r=\"4.5\" fill=\"#16a34a\"/>\n    <circle cx=\"84\" cy=\"122\" r=\"4.5\" fill=\"#16a34a\"/>\n    <circle cx=\"106\" cy=\"122\" r=\"4.5\" fill=\"#16a34a\"/>\n    <!-- Cote d (hauteur utile) -->\n    <line x1=\"136\" y1=\"38\" x2=\"136\" y2=\"122\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <text x=\"142\" y=\"84\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#2563eb\">d (hauteur</text>\n    <text x=\"142\" y=\"96\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#2563eb\">utile)</text>\n    <!-- Enrobage c_nom -->\n    <line x1=\"136\" y1=\"122\" x2=\"136\" y2=\"136\" stroke=\"#d97706\" stroke-width=\"2\"/>\n    <text x=\"142\" y=\"133\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#b45309\">c_nom</text>\n    <text x=\"112\" y=\"150\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#166534\">Aciers A_s en zone TENDUE !</text>\n\n    <!-- Droite : Équilibre interne M_Ed = F_s · z -->\n    <rect x=\"228\" y=\"8\" width=\"226\" height=\"148\" rx=\"8\" fill=\"rgba(22,163,74,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"341\" y=\"26\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#166534\">Principe de dimensionnement ELU</text>\n    <text x=\"240\" y=\"50\" font-size=\"10.5\" fill=\"#334155\">• Béton C30/37 : f_cd = f_ck / 1,5</text>\n    <text x=\"240\" y=\"68\" font-size=\"10.5\" fill=\"#334155\">• Acier B500B : f_yd = 500 / 1,15 = 435 MPa</text>\n    <text x=\"240\" y=\"92\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#2563eb\">• Bras de levier interne : z ≈ 0,9 · d</text>\n    <rect x=\"244\" y=\"102\" width=\"194\" height=\"42\" rx=\"6\" fill=\"#ffffff\" stroke=\"#16a34a\" stroke-width=\"1.8\"/>\n    <text x=\"341\" y=\"121\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#166534\">A_s = M_Ed / (z · f_yd)</text>\n    <text x=\"341\" y=\"137\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#64748b\">(Vérifier A_s ≥ A_s,min EC2 !)</text>\n  </svg>\n  <div class=\"svg-caption\">En béton armé, le béton résiste à la compression (≈ 30–40 MPa) et les barres d'acier HA (500 MPa) reprennent toute la traction !</div>\n</div>\n\n                      <p><strong>Lecture rapide d'un plan de ferraillage (E2 2026) :</strong> l'annotation <code>4 HA12 e=15</code> signifie 4 barres Haute Adhérence de diamètre $\\varnothing = 12\\text{ mm}$ espacées de $15\\text{ cm}$. Aire d'une barre : $A_1 = \\dfrac{\\pi \\varnothing^2}{4}$ (repères utiles : $\\varnothing 10 \\to 0{,}79\\text{ cm}^2$, $\\varnothing 12 \\to 1{,}13\\text{ cm}^2$, $\\varnothing 16 \\to 2{,}01\\text{ cm}^2$, $\\varnothing 20 \\to 3{,}14\\text{ cm}^2$).</p>\n                    "
        },
        {
          "heading": "2. Classes d'exposition & Sections minimales de non-fragilité (EC2)",
          "html": "\n                      <table class=\"data-table\">\n                        <thead><tr><th>Classe d'exposition</th><th>Environnement concret</th><th>Impact conception</th></tr></thead>\n                        <tbody>\n                          <tr><td><strong>XC1 à XC4</strong></td><td>Carbonatation (intérieur sec à extérieur pluie)</td><td>Enrobage $25\\text{–}40\\text{ mm}$</td></tr>\n                          <tr><td><strong>XS1–XS3 / XD1–XD3</strong></td><td>Chlorures (bord de mer / sels de déverglaçage)</td><td>Béton dense (C35/45+), enrobage $45\\text{–}55\\text{ mm}$</td></tr>\n                          <tr><td><strong>XA1–XA3</strong></td><td>Attaque chimique (eaux usées, sols agressifs)</td><td>Ciment résistant sulfates, C40/50</td></tr>\n                        </tbody>\n                      </table>\n                      <p><strong>Condition de non-fragilité ($A_{s,\\min}$) :</strong> même si le moment calculé est faible, l'EC2 impose une section minimale d'acier ($A_{s,\\min} = 0{,}26\\,\\frac{f_{ctm}}{f_{yk}}\\,b_t\\,d \\ge 0{,}0013\\,b_t\\,d$) pour éviter une rupture brutale dès la première fissure du béton !</p>\n                    "
        },
        {
          "heading": "3. Armatures transversales (Cadres / Étriers) & Effort tranchant",
          "html": `
            <p>Près des appuis d'une poutre, l'effort tranchant $V_{Ed}$ est maximal et tend à ouvrir des <strong>fissures inclinées à $45^\\circ$</strong>. Le modèle du <strong>treillis de Mörsch</strong> (bielles de béton comprimées à $45^\\circ$ + cadres verticaux tendus) donne l'espacement $s$ des cadres de section $A_{sw}$ :</p>
            $$\\frac{A_{sw}}{s} \\ge \\frac{V_{Ed}}{z \\cdot f_{ywd}} \\qquad (\\text{avec } z = 0{,}9\\,d \\text{ et } \\theta = 45^\\circ)$$
            <p><em>Réflexe lecture de plan :</em> sur une poutre BA, les cadres sont toujours <strong>très resserrés près des appuis</strong> (là où $|V(x)|$ est grand) et plus espacés au milieu de la travée (là où $V(x) \\approx 0$).</p>
          `
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Confondre hauteur totale $h$ et hauteur utile $d$ :</strong> $d$ est la distance entre la fibre la plus comprimée et le centre de gravité des aciers tendus ($d = h - c_{\\text{nom}} - \\varnothing_{\\text{cadre}} - \\varnothing/2 \\approx 0{,}9\\,h$).</li>\n                <li><strong>Oublier les coefficients partiels matériaux $\\gamma_c = 1{,}5$ et $\\gamma_s = 1{,}15$</strong> à l'ELU !</li>\n                <li><strong>Utiliser le 2e chiffre de C40/50 ($50\\text{ MPa}$) :</strong> en Europe/EC2, tous les calculs se font avec $f_{ck} = \\mathbf{40\\text{ MPa}}$ (résistance sur cylindre).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (pré-dimensionnement ELU poutre BA) :</strong> Une poutre rectangulaire ($b = 25\\text{ cm}$, $h = 50\\text{ cm}$, $d = 45\\text{ cm}$) en béton C30/37 et acier B500B subit un moment ELU $M_{Ed} = 180\\text{ kN}\\cdot\\text{m}$. Estimer la section d'acier tendu $A_s$ (en $\\text{cm}^2$) et choisir un nombre de barres HA16 ($2{,}01\\text{ cm}^2$/barre).</p>\n              <p><strong>1. Contrainte de calcul acier :</strong> $f_{yd} = \\dfrac{500}{1{,}15} = 434{,}8\\text{ MPa} = 434{,}8\\times 10^6\\text{ Pa}$.</p>\n              <p><strong>2. Bras de levier estimé :</strong> $z \\approx 0{,}9\\,d = 0{,}9 \\times 0{,}45 = 0{,}405\\text{ m}$.</p>\n              <p><strong>3. Section d'acier :</strong>\n              $$A_s = \\frac{M_{Ed}}{z\\cdot f_{yd}} = \\frac{180\\times 10^3}{0{,}405 \\times 434{,}8\\times 10^6} \\approx 1{,}022\\times 10^{-3}\\text{ m}^2 = \\mathbf{10{,}22\\text{ cm}^2}$$</p>\n              <p><strong>4. Choix commercial :</strong> $10{,}22 / 2{,}01 = 5{,}08 \\implies$ on retient <strong>6 HA16</strong> ($12{,}06\\text{ cm}^2 \\ge 10{,}22\\text{ cm}^2$).</p>\n            "
    },
    {
      "id": "const_f5",
      "shortTitle": "F5. Acier (EC3) & Bois (EC5)",
      "title": "Fiche 5 — Construction Métallique (Eurocode 3) & Bases Bois (Eurocode 5)",
      "criticite": "Fréquent",
      "readTime": "12 min",
      "annales": "E2 2023 (charpente), E2 2025 (Q16–Q22 PRS acier S355, flexion composée, flambement)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Nuances d'acier EC3 ($E = 210\\text{ GPa}$) :</strong> S235 ($f_y = 235\\text{ MPa}$), S275 ($275\\text{ MPa}$), S355 ($355\\text{ MPa}$). Coefficients partiels : $\\mathbf{\\gamma_{M0} = 1{,}0}$ (résistance section) et $\\mathbf{\\gamma_{M1} = 1{,}0}$ (instabilité bâtiment).</li>\n                <li><strong>Résistances de calcul EC3 (sections de classe 1 ou 2) :</strong>\n                  <ul>\n                    <li><strong>Traction / Compression pure :</strong> $N_{Ed} \\le N_{pl,Rd} = \\dfrac{A\\cdot f_y}{\\gamma_{M0}}$.</li>\n                    <li><strong>Flexion simple :</strong> $M_{Ed} \\le M_{pl,Rd} = \\dfrac{W_{pl}\\cdot f_y}{\\gamma_{M0}}$ (en classe 3 : $W_{el}$).</li>\n                    <li><strong>Flambement (EC3) :</strong> $N_{Ed} \\le N_{b,Rd} = \\mathbf{\\chi \\cdot \\dfrac{A\\cdot f_y}{\\gamma_{M1}}}$ où $\\chi \\in ]0, 1]$ est le facteur de réduction (fonction de l'élancement réduit $\\bar{\\lambda} = \\sqrt{A f_y / N_{cr}}$).</li>\n                  </ul>\n                </li>\n                <li><strong>Classes de sections EC3 :</strong> Classe 1–2 = plastique ($W_{pl}$) ; Classe 3 = élastique ($W_{el}$) ; Classe 4 = voilement local (section réduite $A_{\\text{eff}}$).</li>\n                <li><strong>Bois (Eurocode 5) :</strong> matériau <strong>anisotrope</strong> et sensible à l'humidité et à la durée de charge $\\implies$ résistance de calcul :\n                  $$f_d = \\mathbf{k_{\\text{mod}}\\cdot \\frac{f_k}{\\gamma_M}} \\qquad (\\gamma_M = 1{,}25\\text{ lamellé-collé GL24h},\\; 1{,}30\\text{ bois massif C24})$$\n                </li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Flexion composée et instabilités en Acier (EC3 — E2 2025)",
          "html": "\n                      <p>Dans un portique métallique (comme la grande halle de l'E2 2025), un poteau ou un arbalétrier subit à la fois de la compression $N_{Ed}$ et de la flexion $M_{Ed}$. On vérifie alors le <strong>taux de travail combiné</strong> (critère d'interaction) :</p>\n                      $$\\frac{N_{Ed}}{N_{Rd}} + \\frac{M_{Ed}}{M_{Rd}} \\le 1{,}0 \\qquad (\\text{ou } \\le 100\\,\\%)$$\n                      <p><strong>Ne pas confondre les 3 instabilités de l'acier :</strong></p>\n                      <table class=\"data-table\">\n                        <thead><tr><th>Instabilité</th><th>Sollicitation</th><th>Phénomène physique</th></tr></thead>\n                        <tbody>\n                          <tr><td><strong>Flambement ($\\chi$)</strong></td><td>Compression $N$</td><td>Le poteau se cintre latéralement autour de son axe faible.</td></tr>\n                          <tr><td><strong>Déversement ($\\chi_{LT}$)</strong></td><td>Flexion $M_y$</td><td>La semelle comprimée d'une poutre élancée part sur le côté en tordant la poutre.</td></tr>\n                          <tr><td><strong>Voilement local</strong></td><td>Compression locale</td><td>Cloquage d'une paroi trop mince (âme ou semelle de classe 4).</td></tr>\n                        </tbody>\n                      </table>\n                    "
        },
        {
          "heading": "2. Spécificités du Bois (Eurocode 5) : k_mod et k_def",
          "html": "\n                      <ul>\n                        <li><strong>$k_{\\text{mod}}$ (résistance ELU) :</strong> dépend de la <strong>classe de service</strong> (1 = intérieur sec, 2 = abrité, 3 = extérieur exposé) et de la <strong>durée de charge</strong> (permanente $\\approx 0{,}6$, moyen terme $\\approx 0{,}8$, instantanée/vent $\\approx 1{,}1$).</li>\n                        <li><strong>$k_{\\text{def}}$ (fluage ELS) :</strong> le bois se déforme lentement sous charge permanente : $w_{\\text{fin}} = w_{\\text{inst}}\\cdot(1 + k_{\\text{def}})$ (avec $k_{\\text{def}} = 0{,}6$ en classe 1, $0{,}8$ en classe 2).</li>\n                      </ul>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Oublier le facteur de réduction $\\chi$</strong> dans la vérification d'un poteau acier comprimé : on compare $N_{Ed}$ à $\\chi\\cdot N_{pl,Rd}$, pas à $N_{pl,Rd}$ seul !</li>\n                <li><strong>Utiliser $W_{pl}$ sur une section de classe 3 :</strong> en classe 3, on n'atteint pas la rotule plastique, il faut utiliser $W_{el}$.</li>\n                <li><strong>Oublier $k_{\\text{mod}}$ en Eurocode 5</strong> lors du calcul de $f_{m,d}$ (un bois sous charge permanente perd 40 % de sa résistance instantanée : $k_{\\text{mod}} = 0{,}60$ !).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (vérification poteau acier EC3) :</strong> Un poteau HEA 200 en acier S355 ($A = 53{,}8\\text{ cm}^2$, $f_y = 355\\text{ MPa}$, $\\gamma_{M1} = 1{,}0$) supporte une compression ELU $N_{Ed} = 1100\\text{ kN}$. Son facteur de réduction au flambement vaut $\\chi = 0{,}68$. Vérifier la stabilité du poteau et calculer son taux de travail.</p>\n              <p><strong>1. Effort plastique de section :</strong> $N_{pl,Rd} = A\\cdot f_y = (53{,}8\\times 10^{-4})\\times (355\\times 10^6) = 1\\,909{,}9\\text{ kN}$.</p>\n              <p><strong>2. Effort résistant au flambement :</strong> $N_{b,Rd} = \\chi\\cdot \\dfrac{N_{pl,Rd}}{\\gamma_{M1}} = 0{,}68 \\times 1\\,909{,}9 = \\mathbf{1\\,298{,}7\\text{ kN}}$.</p>\n              <p><strong>3. Taux de travail :</strong> $\\dfrac{N_{Ed}}{N_{b,Rd}} = \\dfrac{1100}{1298{,}7} = \\mathbf{84{,}7\\,\\%} \\le 100\\,\\%$ : le poteau est <strong>validé</strong> vis-à-vis du flambement !</p>\n            "
    },
    {
      "id": "const_f6",
      "shortTitle": "F6. ACV, FDES & Bilan Carbone",
      "title": "Fiche 6 — ACV du bâtiment, FDES, RE2020 & Module D (Réemploi)",
      "criticite": "Fréquent",
      "readTime": "11 min",
      "annales": "E2 2024 (ACV & bilan carbone), E1 2026 (Q3–Q5 bilan carbone coque & réemploi)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>FDES (Fiche de Déclaration Environnementale et Sanitaire) :</strong> carte d'identité environnementale d'un matériau (base <strong>INIES</strong>), exprimée par <strong>Unité Fonctionnelle (UF)</strong> (ex. $1\\text{ m}^2$ de mur pour 50 ans, ou $1\\text{ kg}$ d'acier).</li>\n                <li><strong>Calcul d'impact carbone :</strong> $\\text{Impact [kg eq. CO}_2] = \\text{Quantité [UF]} \\times \\text{Facteur d'émission FDES [kg eq. CO}_2/\\text{UF]}$.</li>\n                <li><strong>Modules EN 15978 :</strong> <strong>A1–A3</strong> (production), <strong>A4–A5</strong> (transport/chantier), <strong>B</strong> (exploitation 50 ans), <strong>C1–C4</strong> (fin de vie) et <strong>Module D</strong> (bénéfices au-delà du cycle de vie : recyclage/réemploi, toujours déclaré <strong>séparément</strong> !).</li>\n                <li><strong>RE2020 — ACV dynamique :</strong> une émission de $\\text{CO}_2$ aujourd'hui (année 0) pèse plus lourd dans le réchauffement qu'une émission dans 50 ans $\\implies$ favorise les <strong>matériaux biosourcés (bois, paille)</strong> qui stockent du carbone pendant toute la vie du bâtiment.</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Lire les étapes A, B, C et D d'une ACV bâtiment",
          "html": "\n                      <p>Dans les sujets récents (E2 2024, E1 2026 Q3–Q5), le jury vérifie que tu sais exploiter une FDES sans commettre l'erreur d'inclure le Module D dans l'indicateur $I_c$ construction :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 155\" width=\"440\" height=\"148\" xmlns=\"http://www.w3.org/2000/svg\">\n    <text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">Modules du cycle de vie ACV d'un bâtiment (Norme EN 15978 / RE2020)</text>\n    <!-- A1-A3 -->\n    <rect x=\"10\" y=\"34\" width=\"102\" height=\"72\" rx=\"6\" fill=\"rgba(220,38,38,0.12)\" stroke=\"#dc2626\" stroke-width=\"1.8\"/>\n    <text x=\"61\" y=\"54\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">A1 – A3</text>\n    <text x=\"61\" y=\"70\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#0f172a\">Production</text>\n    <text x=\"61\" y=\"84\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#475569\">Extraction,</text>\n    <text x=\"61\" y=\"96\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#475569\">fabrication</text>\n\n    <!-- A4-A5 -->\n    <rect x=\"118\" y=\"34\" width=\"76\" height=\"72\" rx=\"6\" fill=\"rgba(245,158,11,0.12)\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n    <text x=\"156\" y=\"54\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#b45309\">A4 – A5</text>\n    <text x=\"156\" y=\"70\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#0f172a\">Chantier</text>\n    <text x=\"156\" y=\"84\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#475569\">Transport,</text>\n    <text x=\"156\" y=\"96\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#475569\">mise en œuvre</text>\n\n    <!-- B -->\n    <rect x=\"200\" y=\"34\" width=\"72\" height=\"72\" rx=\"6\" fill=\"rgba(37,99,235,0.10)\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <text x=\"236\" y=\"54\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">B1 – B7</text>\n    <text x=\"236\" y=\"70\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#0f172a\">Vie (50 ans)</text>\n    <text x=\"236\" y=\"84\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#475569\">Entretien,</text>\n    <text x=\"236\" y=\"96\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#475569\">énergie (B6)</text>\n\n    <!-- C -->\n    <rect x=\"278\" y=\"34\" width=\"72\" height=\"72\" rx=\"6\" fill=\"rgba(100,116,139,0.14)\" stroke=\"#475569\" stroke-width=\"1.8\"/>\n    <text x=\"314\" y=\"54\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#334155\">C1 – C4</text>\n    <text x=\"314\" y=\"70\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#0f172a\">Fin de vie</text>\n    <text x=\"314\" y=\"84\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#475569\">Déconstruction,</text>\n    <text x=\"314\" y=\"96\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#475569\">déchets</text>\n\n    <!-- Module D séparé -->\n    <line x1=\"357\" y1=\"30\" x2=\"357\" y2=\"112\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/>\n    <rect x=\"364\" y=\"34\" width=\"88\" height=\"72\" rx=\"6\" fill=\"rgba(22,163,74,0.14)\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <text x=\"408\" y=\"54\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#166534\">Module D</text>\n    <text x=\"408\" y=\"70\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"bold\" fill=\"#166534\">Hors frontière</text>\n    <text x=\"408\" y=\"84\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#166534\">Réemploi /</text>\n    <text x=\"408\" y=\"96\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#166534\">Recyclage (−)</text>\n\n    <text x=\"230\" y=\"128\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">Ic_construction = A1–A5 + B1–B5 + C1–C4  (Module D déclaré À PART !)</text>\n    <text x=\"230\" y=\"145\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#475569\">Unité : kg eq. CO₂ / m² (SHAB ou SU) — Données issues des FDES (Base INIES)</text>\n  </svg>\n  <div class=\"svg-caption\">Piège classique E1 2026 / E2 2024 : le Module D (bénéfices du recyclage/réemploi) est toujours comptabilisé séparément !</div>\n</div>\n\n                      <p><strong>Les 2 leviers majeurs pour baisser le bilan carbone d'une structure :</strong></p>\n                      <ul>\n                        <li><strong>Béton bas carbone :</strong> remplacer une part du clinker (CEM I très émissif $\\approx 300\\text{ kg CO}_2/\\text{m}^3$) par des laitiers ou cendres (CEM III / CEM V $\\approx 150\\text{–}200\\text{ kg CO}_2/\\text{m}^3$).</li>\n                        <li><strong>Acier recyclé / Réemploi :</strong> l'acier issu de filière électrique (ferrailles recyclées) émet 3 à 4 fois moins de $\\text{CO}_2$ que l'acier primaire de haut-fourneau ; le <strong>réemploi</strong> direct d'un profilé évite totalement les modules A1–A3 !</li>\n                      </ul>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Additionner le Module D (négatif) dans l'impact total A+B+C :</strong> interdit par la norme EN 15978 et la RE2020 ! Le Module D est un indicateur informatif à part.</li>\n                <li><strong>Oublier le nombre de renouvellements</strong> sur la durée de vie de référence de $50\\text{ ans}$ (un équipement de durée de vie $25\\text{ ans}$ est compté $50/25 = 2$ fois !).</li>\n                <li><strong>Oublier les pertes de chantier</strong> (chutes de $5\\text{ à }10\\,\\%$) si elles ne sont pas déjà incluses dans l'UF de la FDES.</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (type Q4 E1 2026) :</strong> Une structure utilise $450\\text{ m}^3$ de béton. Variante 1 (CEM I) : $295\\text{ kg eq. CO}_2/\\text{m}^3$ (modules A+C) et Module D $= -15\\text{ kg/m}^3$. Variante 2 (CEM III bas carbone) : $185\\text{ kg eq. CO}_2/\\text{m}^3$. Calculer l'économie de $\\text{CO}_2$ (en tonnes) sur le périmètre réglementaire A+C.</p>\n              <p><strong>1. Périmètre réglementaire :</strong> On exclut le Module D (déclaré séparément).</p>\n              <p><strong>2. Impacts totaux :</strong><br>\n              • Variante 1 : $450 \\times 295 = 132\\,750\\text{ kg} = \\mathbf{132{,}75\\text{ t eq. CO}_2}$<br>\n              • Variante 2 : $450 \\times 185 = 83\\,250\\text{ kg} = \\mathbf{83{,}25\\text{ t eq. CO}_2}$.</p>\n              <p><strong>3. Gain :</strong> $132{,}75 - 83{,}25 = \\mathbf{49{,}5\\text{ t eq. CO}_2}$ (soit $\\mathbf{-37{,}3\\,\\%}$ d'émissions !).</p>\n            "
    },
    {
      "id": "const_f7",
      "shortTitle": "F7. Géotechnique & Chantier",
      "title": "Fiche 7 — Géotechnique (Semelles, Archimède, Rankine) & Procédés de chantier (Coffrages)",
      "criticite": "Fréquent",
      "readTime": "13 min",
      "annales": "E2 2025 (fondations), E2 2026 (soulèvement nappe, coffrages courbes, poussée béton frais)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Dimensionnement d'une semelle de fondation :</strong> $\\sigma_{\\text{sol}} = \\dfrac{N}{S_{\\text{semelle}}} \\le q_{\\text{adm}}$ (avec $S = B\\cdot L$ pour une semelle isolée, ou $B \\ge N_l / q_{\\text{adm}}$ pour une semelle filante par mètre linéaire).</li>\n                <li><strong>Stabilité au soulèvement sous nappe phréatique (Archimède — E2 2026) :</strong>\n                  $$F_{\\text{Archimède}} = \\rho_{\\text{eau}}\\cdot g \\cdot V_{\\text{immergé}} \\qquad\\text{et vérification ELU :}\\qquad \\mathbf{0{,}9\\,G_{\\text{stab}} \\ge 1{,}1\\,F_{\\text{Archimède}}}$$\n                </li>\n                <li><strong>Poussée active des terres (Rankine, sol pulvérulent d'angle de frottement $\\varphi$) :</strong>\n                  $$K_a = \\tan^2\\!\\left(45^\\circ - \\frac{\\varphi}{2}\\right) = \\frac{1 - \\sin\\varphi}{1 + \\sin\\varphi} \\quad;\\quad p(z) = K_a\\,\\gamma\\,z \\quad;\\quad F_{\\text{tot}} = \\frac{1}{2}K_a\\,\\gamma\\,H^2 \\text{ (à } H/3\\text{)}$$\n                </li>\n                <li><strong>Poussée du béton frais sur un coffrage / banche :</strong> tant que le béton est liquide, pression hydrostatique $p(h) = \\rho_b\\,g\\,h \\approx 25\\,h$ [$\\text{kPa}$] (plafonnée si la vitesse de bétonnage $v_b$ est lente car le béton du bas commence à faire prise !).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Archimède (bassin vide) et Poussée triangulaire (terres / coffrages)",
          "html": "\n                      <p>Deux vérifications incontournables en Génie Civil (toutes deux au cœur de l'E2 2026) : vérifier qu'un bassin ou un sous-sol <strong>vide</strong> ne flotte pas comme un bateau quand la nappe monte, et calculer l'effort de poussée sur un mur de soutènement ou une banche :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 165\" width=\"440\" height=\"158\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"gArrB\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#0284c7\"/></marker>\n      <marker id=\"gArrR\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#dc2626\"/></marker>\n    </defs>\n    <!-- Gauche : Soulèvement nappe (Archimède E2 2026) -->\n    <rect x=\"6\" y=\"8\" width=\"218\" height=\"148\" rx=\"8\" fill=\"rgba(2,132,199,0.05)\" stroke=\"#cbd5e1\"/>\n    <text x=\"115\" y=\"25\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0284c7\">Sous-pression de nappe (Archimède)</text>\n    <!-- Bassin vide dans la nappe -->\n    <rect x=\"20\" y=\"54\" width=\"190\" height=\"62\" fill=\"rgba(2,132,199,0.14)\"/>\n    <line x1=\"20\" y1=\"54\" x2=\"210\" y2=\"54\" stroke=\"#0284c7\" stroke-width=\"1.5\" stroke-dasharray=\"4,2\"/>\n    <text x=\"36\" y=\"49\" font-size=\"9\" font-weight=\"bold\" fill=\"#0284c7\">Nappe H</text>\n    <polygon points=\"62,40 72,40 72,96 158,96 158,40 168,40 168,108 62,108\" fill=\"#cbd5e1\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n    <!-- Poids G descendant -->\n    <line x1=\"115\" y1=\"48\" x2=\"115\" y2=\"86\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#gArrR)\"/>\n    <text x=\"122\" y=\"72\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">G (poids)</text>\n    <!-- Poussée Archimède montante -->\n    <line x1=\"86\" y1=\"130\" x2=\"86\" y2=\"112\" stroke=\"#0284c7\" stroke-width=\"2.2\" marker-end=\"url(#gArrB)\"/>\n    <line x1=\"115\" y1=\"130\" x2=\"115\" y2=\"112\" stroke=\"#0284c7\" stroke-width=\"2.2\" marker-end=\"url(#gArrB)\"/>\n    <line x1=\"144\" y1=\"130\" x2=\"144\" y2=\"112\" stroke=\"#0284c7\" stroke-width=\"2.2\" marker-end=\"url(#gArrB)\"/>\n    <text x=\"115\" y=\"146\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#0369a1\">Stabilité : 0,9·G ≥ 1,1·F_Archimède</text>\n\n    <!-- Droite : Poussée triangulaire (Terres / Béton frais) -->\n    <rect x=\"234\" y=\"8\" width=\"220\" height=\"148\" rx=\"8\" fill=\"rgba(245,158,11,0.05)\" stroke=\"#cbd5e1\"/>\n    <text x=\"344\" y=\"25\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#b45309\">Poussée triangulaire (Terres / Coffrage)</text>\n    <!-- Voile / banche -->\n    <rect x=\"260\" y=\"38\" width=\"14\" height=\"84\" fill=\"#94a3b8\" stroke=\"#334155\" stroke-width=\"1.8\"/>\n    <!-- Triangle de pression -->\n    <polygon points=\"274,38 274,122 362,122\" fill=\"rgba(220,38,38,0.22)\" stroke=\"#dc2626\" stroke-width=\"1.8\"/>\n    <!-- Resultante au tiers inférieur h/3 -->\n    <line x1=\"335\" y1=\"94\" x2=\"278\" y2=\"94\" stroke=\"#dc2626\" stroke-width=\"2.8\" marker-end=\"url(#gArrR)\"/>\n    <text x=\"342\" y=\"98\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">F = ½·p_max·h</text>\n    <text x=\"342\" y=\"112\" font-size=\"9.5\" fill=\"#991b1b\">(appliquée à h/3 !)</text>\n    <text x=\"318\" y=\"135\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#0f172a\">Terres : p = K_a·γ·h  •  Béton : ρ·g·h</text>\n    <text x=\"344\" y=\"149\" text-anchor=\"middle\" font-size=\"9\" fill=\"#64748b\">K_a = tan²(45° − φ/2) (Rankine)</text>\n  </svg>\n  <div class=\"svg-caption\">Deux grands classiques E2 2025/2026 : soulèvement d'un ouvrage enterré vide (Archimède) et poussée triangulaire appliquée à h/3 de la base !</div>\n</div>\n\n                      <p><strong>Culture chantier (banches & rotation de coffrages — E2 2026) :</strong></p>\n                      <ul>\n                        <li><strong>Cales trapézoïdales en coffrage courbe :</strong> pour coffrer un voile circulaire de rayon $R$ avec des panneaux droits, on insère des cales dont l'écart de largeur entre extérieur et intérieur vaut $\\Delta l = e_{\\text{voile}}\\cdot\\Delta\\theta$.</li>\n                        <li><strong>Cycle de rotation d'une banche :</strong> généralement <strong>1 levée par jour</strong> (décoffrage le matin après prise 12–16 h, nettoyage/huilage, ferraillage, fermeture, bétonnage l'après-midi).</li>\n                      </ul>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Vérifier le soulèvement d'un bassin PLEIN d'eau :</strong> le cas le plus défavorable est toujours le <strong>bassin VIDE</strong> (en construction ou en maintenance) avec la nappe au niveau le plus haut !</li>\n                <li><strong>Appliquer la résultante d'une poussée triangulaire au milieu ($h/2$) :</strong> le centre de gravité d'un triangle est au <strong>tiers inférieur ($h/3$ depuis la base)</strong> !</li>\n                <li><strong>Oublier le facteur $1/2$</strong> dans l'aire du triangle de pression ($F = \\mathbf{\\frac{1}{2}} p_{\\max}\\cdot h$, pas $p_{\\max}\\cdot h$ !).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (stabilité au soulèvement d'un bassin enterré — type E2 2026) :</strong> Un bassin cylindrique vide de diamètre extérieur $D = 12\\text{ m}$ est immergé sur une hauteur $H = 4{,}0\\text{ m}$ dans une nappe ($\\gamma_{\\text{eau}} = 10\\text{ kN/m}^3$). Son poids propre béton vaut $G = 4\\,800\\text{ kN}$. Vérifier la stabilité au soulèvement à l'ELU ($0{,}9\\,G \\ge 1{,}1\\,F_A$).</p>\n              <p><strong>1. Volume immergé :</strong> $V_{\\text{imm}} = \\dfrac{\\pi D^2}{4}\\cdot H = \\dfrac{\\pi \\times 12^2}{4}\\times 4{,}0 \\approx 452{,}4\\text{ m}^3$.</p>\n              <p><strong>2. Poussée d'Archimède :</strong> $F_A = \\gamma_{\\text{eau}}\\cdot V_{\\text{imm}} = 10 \\times 452{,}4 = \\mathbf{4\\,524\\text{ kN}}$.</p>\n              <p><strong>3. Vérification ELU (UPL) :</strong><br>\n              • Action stabilisatrice : $0{,}9\\,G = 0{,}9 \\times 4\\,800 = \\mathbf{4\\,320\\text{ kN}}$<br>\n              • Action déstabilisatrice : $1{,}1\\,F_A = 1{,}1 \\times 4\\,524 = \\mathbf{4\\,976\\text{ kN}}$.</p>\n              <p><strong>4. Conclusion :</strong> $4\\,320 < 4\\,976\\text{ kN}$ $\\implies$ <strong>risque de soulèvement !</strong> Il faut lester (épaissir le radier / débord de radier) ou ancrer par micropieux tendus.</p>\n            "
    },
    {
      "id": "const_f8",
      "shortTitle": "F8. Treillis & Assemblages EC3",
      "title": "Fiche 8 — Treillis (Nœuds & Ritter) & Assemblages métalliques (Boulons & Soudures EC3)",
      "criticite": "Fréquent",
      "readTime": "13 min",
      "annales": "E2 2023–2025 (Poutres treillis, contreventements, attaches boulonnées & soudées EC3)",
      "essentials": `
        <ul style="margin:0;padding-left:18px;">
          <li><strong>Treillis isostatique :</strong> barres bi-articulées chargées uniquement aux nœuds $\\implies$ chaque barre travaille en <strong>effort normal pur</strong> (traction $N > 0$ ou compression $N < 0$).</li>
          <li><strong>2 méthodes de calcul d'un treillis :</strong>
            <ul>
              <li><strong>Méthode des nœuds :</strong> isoler un nœud comportant au plus 2 barres inconnues et écrire $\\sum F_x = 0$ et $\\sum F_y = 0$.</li>
              <li><strong>Méthode de Ritter (coupure) :</strong> couper au plus <strong>3 barres non concourantes</strong> et écrire l'équilibre des moments au point d'intersection des 2 autres barres pour trouver directement la 3e !</li>
            </ul>
          </li>
          <li><strong>Boulons en cisaillement (EC3, $\\gamma_{M2} = 1{,}25$) :</strong>
            $$F_{v,Rd} = \\frac{\\alpha_v \\cdot f_{ub} \\cdot A_s}{\\gamma_{M2}} \\qquad (\\text{classe } 8.8 \\implies f_{ub} = 800\\text{ MPa},\\; \\alpha_v = 0{,}6)$$
            Vérifier aussi la <strong>pression diamétrale</strong> $F_{b,Rd}$ sur la tôle (risque d'ovalisation du trou).
          </li>
          <li><strong>Soudures d'angle :</strong> dimensionnées par la <strong>gorge $a$</strong> (hauteur du triangle rectangle inscrit dans le cordon, section résistante $= a \\cdot L_{\\text{eff}}$).</li>
        </ul>
      `,
      "sections": [
        {
          "heading": "1. Méthode de Ritter & Assemblages boulonnés EC3",
          "html": `
            <div class="svg-figure">
              <svg viewBox="0 0 460 155" width="440" height="148" xmlns="http://www.w3.org/2000/svg">
                <!-- Gauche : Treillis + coupure Ritter -->
                <rect x="6" y="8" width="222" height="138" rx="8" fill="rgba(37,99,235,0.04)" stroke="#cbd5e1"/>
                <text x="117" y="25" text-anchor="middle" font-size="11" font-weight="bold" fill="#2563eb">Treillis : Coupure de Ritter (≤ 3 barres)</text>
                <polyline points="28,116 74,56 120,116 166,56 208,116" fill="none" stroke="#0f172a" stroke-width="2.2"/>
                <line x1="28" y1="116" x2="208" y2="116" stroke="#0f172a" stroke-width="2.2"/>
                <line x1="74" y1="56" x2="166" y2="56" stroke="#0f172a" stroke-width="2.2"/>
                <!-- Coupure rouge -->
                <line x1="106" y1="40" x2="88" y2="130" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,3"/>
                <text x="117" y="138" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#dc2626">Couper 3 barres → ΣM au nœud opposé !</text>

                <!-- Droite : Boulon en cisaillement -->
                <rect x="236" y="8" width="218" height="138" rx="8" fill="rgba(22,163,74,0.04)" stroke="#cbd5e1"/>
                <text x="345" y="25" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">Boulon EC3 (Classe 8.8)</text>
                <rect x="256" y="54" width="106" height="18" fill="rgba(148,163,184,0.35)" stroke="#334155"/>
                <rect x="316" y="72" width="106" height="18" fill="rgba(148,163,184,0.35)" stroke="#334155"/>
                <rect x="334" y="42" width="14" height="60" fill="rgba(37,99,235,0.45)" stroke="#2563eb" stroke-width="1.8"/>
                <text x="345" y="118" text-anchor="middle" font-size="10" font-weight="bold" fill="#0f172a">f_ub = 800 MPa • f_yb = 640 MPa</text>
                <text x="345" y="136" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#166534">F_v,Rd = α_v · f_ub · A_s / 1,25</text>
              </svg>
              <div class="svg-caption">Classe d'un boulon X.Y (ex. 8.8 ou 10.9) : f_ub = X × 100 MPa et f_yb = f_ub × (Y / 10) !</div>
            </div>
          `
        }
      ],
      "traps": `
        <ul style="margin:0;padding-left:18px;">
          <li><strong>Couper 4 barres ou plus dans la méthode de Ritter :</strong> en 2D, le PFS ne donne que 3 équations $\\implies$ maximum <strong>3 barres coupées</strong> !</li>
          <li><strong>Oublier le nombre de plans de cisaillement :</strong> un boulon en <em>double cisaillement</em> (chape) résiste à $2 \\times F_{v,Rd}$.</li>
          <li><strong>Confondre $f_y$ de la poutre (S355) et $f_{ub}$ du boulon (classe 8.8 $\\to 800\\text{ MPa}$).</strong></li>
        </ul>
      `,
      "workedExample": `
        <p><strong>Énoncé (Assemblage boulonné EC3) :</strong> Un tirant transmet un effort ELU $N_{Ed} = 180\\text{ kN}$ via $4$ boulons M16 classe 8.8 ($A_s = 157\\text{ mm}^2$, $f_{ub} = 800\\text{ MPa}$, $\\alpha_v = 0{,}6$, $\\gamma_{M2} = 1{,}25$) travaillant en <strong>cisaillement simple</strong>. Vérifier l'assemblage.</p>
        <p><strong>1. Résistance d'un boulon :</strong> $F_{v,Rd} = \\dfrac{0{,}6 \\times 800 \\times 157}{1{,}25} = 60\\,288\\text{ N} \\approx \\mathbf{60{,}3\\text{ kN}}$.</p>
        <p><strong>2. Résistance des 4 boulons :</strong> $F_{\\text{tot},Rd} = 4 \\times 60{,}3 = \\mathbf{241{,}2\\text{ kN}}$.</p>
        <p><strong>3. Conclusion :</strong> $N_{Ed} = 180\\text{ kN} \\le 241{,}2\\text{ kN}$ (taux $74{,}6\\,\\%$) $\\implies$ assemblage validé au cisaillement !</p>
      `
    }
  ],
  "flashcards": [
    {
      "id": "const_fc1",
      "lessonId": "const_f1",
      "tag": "F1 • EC0",
      "front": "Écrire la combinaison fondamentale <strong>ELU</strong> et la combinaison caractéristique <strong>ELS</strong> (Eurocode 0) pour 1 charge permanente $G$ et 1 variable $Q$.",
      "back": "• <strong>ELU :</strong> $1{,}35\\,G + 1{,}5\\,Q$ (sécurité / rupture).<br>• <strong>ELS :</strong> $1{,}0\\,G + 1{,}0\\,Q$ (flèche / fissuration / confort)."
    },
    {
      "id": "const_fc2",
      "lessonId": "const_f1",
      "tag": "F1 • EC1",
      "front": "Donner les poids volumiques usuels (en $\\text{kN/m}^3$) du béton armé, de l'acier et du bois résineux.",
      "back": "• Béton armé : $\\mathbf{25\\text{ kN/m}^3}$<br>• Acier : $\\mathbf{78{,}5\\text{ kN/m}^3}$<br>• Bois résineux : $\\approx 5\\text{ kN/m}^3$."
    },
    {
      "id": "const_fc3",
      "lessonId": "const_f1",
      "tag": "F1 • EC0",
      "front": "Dans une combinaison ELU avec 2 charges variables (ex. neige $S$ et vent $W$), quel coefficient applique-t-on à la 2e action variable ?",
      "back": "Le coefficient de combinaison $\\mathbf{\\psi_0}$ : $1{,}35\\,G + 1{,}5\\,Q_1 + 1{,}5\\,\\psi_{0,2}\\,Q_2$."
    },
    {
      "id": "const_fc4",
      "lessonId": "const_f1",
      "tag": "F1 • DDC",
      "front": "Comment passe-t-on d'une charge surfacique de plancher $q_s$ ($\\text{kN/m}^2$) à une charge linéique sur une poutre $q_l$ ($\\text{kN/m}$) ?",
      "back": "En multipliant par la <strong>largeur de bande reprise $b$</strong> (entraxe entre poutres) : $q_l = q_s \\times b$ (+ poids propre de la poutre)."
    },
    {
      "id": "const_fc5",
      "lessonId": "const_f1",
      "tag": "F1 • EC0",
      "front": "Quel coefficient applique-t-on au poids propre $G$ lorsqu'il est <strong>favorable</strong> (stabilité au soulèvement ou au renversement) ?",
      "back": "On ne le majore JAMAIS à $1{,}35$ ! On le minore à $\\mathbf{0{,}9\\,G}$ (ou $1{,}0\\,G$ selon le cas ELU)."
    },
    {
      "id": "const_fc6",
      "lessonId": "const_f2",
      "tag": "F2 • RDM",
      "front": "Quelles relations différentielles relient la charge répartie $q(x)$, l'effort tranchant $V(x)$ et le moment fléchissant $M_f(x)$ ?",
      "back": "$$\\frac{dV}{dx} = -q(x) \\qquad \\text{et} \\qquad \\frac{dM_f}{dx} = V(x)$$ (Conséquence : $M_f$ est extrémal là où $V(x) = 0$ !)"
    },
    {
      "id": "const_fc7",
      "lessonId": "const_f2",
      "tag": "F2 • Formulaire",
      "front": "Pour une poutre sur 2 appuis de portée $L$, que vaut $M_{f,\\max}$ : (1) sous charge répartie $q$ ? (2) sous force ponctuelle $F$ au milieu ?",
      "back": "(1) Charge répartie $q$ : $\\mathbf{M_{\\max} = \\dfrac{qL^2}{8}}$.<br>(2) Force $F$ au milieu : $\\mathbf{M_{\\max} = \\dfrac{FL}{4}}$."
    },
    {
      "id": "const_fc8",
      "lessonId": "const_f2",
      "tag": "F2 • Formulaire",
      "front": "Pour une console encastrée de longueur $L$, que vaut $|M_{f,\\max}|$ à l'encastrement : (1) sous force $F$ en bout ? (2) sous charge répartie $q$ ?",
      "back": "(1) Force $F$ en bout : $\\mathbf{|M_{\\max}| = F\\cdot L}$.<br>(2) Charge répartie $q$ : $\\mathbf{|M_{\\max}| = \\dfrac{qL^2}{2}}$."
    },
    {
      "id": "const_fc9",
      "lessonId": "const_f2",
      "tag": "F2 • Signes",
      "front": "Sur une poutre en béton armé, où place-t-on les armatures principales : (1) en travée ($M_f > 0$) ? (2) en console ou sur appui intermédiaire ($M_f < 0$) ?",
      "back": "Toujours en <strong>zone tendue</strong> :<br>(1) En travée : en <strong>bas</strong>.<br>(2) En console / sur appui : en <strong>haut</strong> (chapeaux)."
    },
    {
      "id": "const_fc10",
      "lessonId": "const_f2",
      "tag": "F2 • Appuis",
      "front": "Que vaut toujours le moment fléchissant $M_f$ au droit d'une articulation (rotule ou appui simple d'extrémité) ?",
      "back": "<strong>Zéro ($M_f = 0$) !</strong> (Une articulation ne peut transmettre aucun moment.)"
    },
    {
      "id": "const_fc11",
      "lessonId": "const_f3",
      "tag": "F3 • Contraintes",
      "front": "Écrire la formule de la contrainte normale $\\sigma(y)$ en flexion composée ($N$ et $M_f$).",
      "back": "$$\\sigma(y) = \\frac{N}{A} \\pm \\frac{M_f \\cdot y}{I_G}$$ (En flexion simple : $\\sigma_{\\max} = |M_f| / W_{el}$ avec $W_{el} = I_G / v$.)"
    },
    {
      "id": "const_fc12",
      "lessonId": "const_f3",
      "tag": "F3 • Inertie",
      "front": "Donner le moment quadratique $I_G$ : (1) d'un rectangle $b\\times h$ ; (2) d'un disque plein de diamètre $D$ ; (3) formule de Huygens.",
      "back": "(1) Rectangle : $I_G = \\dfrac{bh^3}{12}$.<br>(2) Disque : $I_G = \\dfrac{\\pi D^4}{64}$.<br>(3) Huygens : $I_\\Delta = I_G + A\\cdot d^2$."
    },
    {
      "id": "const_fc13",
      "lessonId": "const_f3",
      "tag": "F3 • Flèche",
      "front": "Donner la formule de la flèche maximale (ELS) d'une poutre sur 2 appuis sous charge répartie uniforme $q$.",
      "back": "$$f_{\\max} = \\frac{5\\,q\\,L^4}{384\\,E\\,I}$$ (À comparer à $L/250$ ou $L/300$ !)"
    },
    {
      "id": "const_fc14",
      "lessonId": "const_f3",
      "tag": "F3 • Euler",
      "front": "Écrire la formule de la charge critique de flambement d'Euler $N_{cr}$. Autour de quel axe flambe un poteau ?",
      "back": "$$N_{cr} = \\frac{\\pi^2\\,E\\,I_{\\min}}{L_f^2}$$ Il flambe toujours autour de l'axe d'<strong>inertie minimale $I_{\\min}$</strong> !"
    },
    {
      "id": "const_fc15",
      "lessonId": "const_f3",
      "tag": "F3 • Euler",
      "front": "Donner les 4 valeurs du coefficient de longueur de flambement $k$ ($L_f = kL$) selon les liaisons d'extrémité.",
      "back": "• Bi-articulé : $\\mathbf{k = 1}$<br>• Bi-encastré : $\\mathbf{k = 0{,}5}$<br>• Encastré-articulé : $\\mathbf{k = 0{,}7}$<br>• Encastré-libre (mât) : $\\mathbf{k = 2}$."
    },
    {
      "id": "const_fc16",
      "lessonId": "const_f4",
      "tag": "F4 • EC2",
      "front": "Pour un béton <strong>C40/50</strong>, que vaut $f_{ck}$ et que vaut sa résistance de calcul en compression ELU $f_{cd}$ ?",
      "back": "$f_{ck} = \\mathbf{40\\text{ MPa}}$ (1er chiffre = cylindre) et $f_{cd} = \\dfrac{40}{1{,}5} \\approx \\mathbf{26{,}7\\text{ MPa}}$."
    },
    {
      "id": "const_fc17",
      "lessonId": "const_f4",
      "tag": "F4 • EC2",
      "front": "Pour un acier de béton armé <strong>B500B</strong>, que vaut sa résistance de calcul ELU $f_{yd}$ ?",
      "back": "$$f_{yd} = \\frac{f_{yk}}{\\gamma_s} = \\frac{500}{1{,}15} = \\mathbf{434{,}8\\text{ MPa}}$$"
    },
    {
      "id": "const_fc18",
      "lessonId": "const_f4",
      "tag": "F4 • EC2",
      "front": "Donner la formule rapide d'estimation de la section d'acier tendu $A_s$ en flexion simple ELU.",
      "back": "$$A_s = \\frac{M_{Ed}}{z\\cdot f_{yd}} \\qquad (\\text{avec } z \\approx 0{,}9\\,d)$$"
    },
    {
      "id": "const_fc19",
      "lessonId": "const_f4",
      "tag": "F4 • EC2",
      "front": "Quel est le rôle de l'enrobage nominal $c_{\\text{nom}}$ en béton armé ? De quoi dépend-il ?",
      "back": "Protéger les armatures contre la <strong>corrosion</strong> (carbonatation XC, chlorures XS/XD), assurer l'adhérence acier-béton et la <strong>tenue au feu</strong>."
    },
    {
      "id": "const_fc20",
      "lessonId": "const_f4",
      "tag": "F4 • EC2",
      "front": "Pourquoi l'Eurocode 2 impose-t-il une section minimale d'armatures $A_{s,\\min}$ (condition de non-fragilité) ?",
      "back": "Pour éviter une <strong>rupture brutale</strong> de la pièce dès l'apparition de la première fissure de traction dans le béton."
    },
    {
      "id": "const_fc21",
      "lessonId": "const_f5",
      "tag": "F5 • EC3",
      "front": "En Eurocode 3, que valent les limites élastiques $f_y$ des aciers S235, S275 et S355, et leur module d'Young $E$ ?",
      "back": "$f_y = 235 / 275 / 355\\text{ MPa}$ et $E = \\mathbf{210\\text{ GPa}}$ (identique pour tous les aciers !)."
    },
    {
      "id": "const_fc22",
      "lessonId": "const_f5",
      "tag": "F5 • EC3",
      "front": "En Eurocode 3, écrire la condition de vérification au flambement d'un poteau comprimé ($N_{Ed}$).",
      "back": "$$N_{Ed} \\le N_{b,Rd} = \\chi\\cdot\\frac{A\\cdot f_y}{\\gamma_{M1}}$$ (avec $\\chi \\le 1$ facteur de réduction et $\\gamma_{M1} = 1{,}0$)."
    },
    {
      "id": "const_fc23",
      "lessonId": "const_f5",
      "tag": "F5 • EC3",
      "front": "Quelle différence y a-t-il entre le <strong>flambement</strong> et le <strong>déversement</strong> d'une poutre métallique ?",
      "back": "• <strong>Flambement</strong> : instabilité en <em>compression</em>.<br>• <strong>Déversement</strong> : dérobement latéral + torsion de la semelle comprimée en <em>flexion</em>."
    },
    {
      "id": "const_fc24",
      "lessonId": "const_f5",
      "tag": "F5 • EC3",
      "front": "En Eurocode 3, quel module de flexion utilise-t-on pour une section de classe 1–2 vs une section de classe 3 ?",
      "back": "• Classe 1 ou 2 : module <strong>plastique $W_{pl}$</strong>.<br>• Classe 3 : module <strong>élastique $W_{el}$</strong>."
    },
    {
      "id": "const_fc25",
      "lessonId": "const_f5",
      "tag": "F5 • EC5",
      "front": "En construction bois (EC5), à quoi servent les coefficients $k_{\\text{mod}}$ et $k_{\\text{def}}$ ?",
      "back": "• <strong>$k_{\\text{mod}}$ (ELU)</strong> : ajuste la résistance selon l'humidité et la durée de charge ($f_d = k_{\\text{mod}} f_k / \\gamma_M$).<br>• <strong>$k_{\\text{def}}$ (ELS)</strong> : prend en compte le fluage ($w_{\\text{fin}} = w_{\\text{inst}}(1 + k_{\\text{def}})$)."
    },
    {
      "id": "const_fc26",
      "lessonId": "const_f6",
      "tag": "F6 • ACV",
      "front": "Que signifie le sigle <strong>FDES</strong> et où consulte-t-on ces fiches en France ?",
      "back": "<strong>Fiche de Déclaration Environnementale et Sanitaire</strong>, disponible dans la base publique <strong>INIES</strong>."
    },
    {
      "id": "const_fc27",
      "lessonId": "const_f6",
      "tag": "F6 • ACV",
      "front": "Que représente le <strong>Module D</strong> dans une ACV bâtiment (EN 15978) ? L'additionne-t-on dans $I_{c,\\text{construction}}$ ?",
      "back": "Les bénéfices et charges <strong>hors frontières du système</strong> (recyclage, réemploi, valorisation). <strong>NON</strong>, il est toujours déclaré séparément !"
    },
    {
      "id": "const_fc28",
      "lessonId": "const_f6",
      "tag": "F6 • RE2020",
      "front": "Pourquoi l'<strong>ACV dynamique</strong> de la RE2020 avantage-t-elle les matériaux biosourcés (bois, paille) ?",
      "back": "Parce qu'elle pondère plus fortement les émissions précoces : le bois <strong>stocke du $\\text{CO}_2$</strong> pendant 50 ans et repousse son relargage en fin de vie."
    },
    {
      "id": "const_fc29",
      "lessonId": "const_f6",
      "tag": "F6 • ACV",
      "front": "Que couvrent les modules <strong>A1–A3</strong>, <strong>A4–A5</strong>, <strong>B6</strong> et <strong>C1–C4</strong> d'une ACV ?",
      "back": "• A1–A3 : Fabrication produit.<br>• A4–A5 : Transport & chantier.<br>• B6 : Consommation d'énergie.<br>• C1–C4 : Fin de vie / déconstruction."
    },
    {
      "id": "const_fc30",
      "lessonId": "const_f6",
      "tag": "F6 • Carbone",
      "front": "Quels sont les 2 principaux leviers pour réduire l'empreinte carbone d'une structure en béton armé ?",
      "back": "1) Utiliser des <strong>bétons bas carbone</strong> (ciments CEM III / CEM V à faible taux de clinker).<br>2) Utiliser des <strong>aciers recyclés</strong> (filière électrique) et optimiser les quantités de matière."
    },
    {
      "id": "const_fc31",
      "lessonId": "const_f7",
      "tag": "F7 • Géotech",
      "front": "Écrire la condition de vérification au soulèvement sous nappe phréatique (ELU UPL) d'un bassin vide.",
      "back": "$$0{,}9\\,G_{\\text{stab}} \\ge 1{,}1\\,F_{\\text{Archimède}} \\quad \\text{avec } F_A = \\rho_{\\text{eau}}\\,g\\,V_{\\text{immergé}}$$"
    },
    {
      "id": "const_fc32",
      "lessonId": "const_f7",
      "tag": "F7 • Géotech",
      "front": "Quelle est la formule du coefficient de poussée active des terres $K_a$ (Rankine) pour un sol d'angle de frottement $\\varphi$ ?",
      "back": "$$K_a = \\tan^2\\!\\left(45^\\circ - \\frac{\\varphi}{2}\\right) = \\frac{1 - \\sin\\varphi}{1 + \\sin\\varphi}$$ (Ex. pour $\\varphi = 30^\\circ$, $K_a = 1/3 \\approx 0{,}33$ !)"
    },
    {
      "id": "const_fc33",
      "lessonId": "const_f7",
      "tag": "F7 • Géotech",
      "front": "Pour un diagramme de poussée triangulaire de hauteur $H$ et pression maximale $p_{\\max}$ en pied, que vaut la résultante $F$ et où s'applique-t-elle ?",
      "back": "$$F = \\frac{1}{2}\\,p_{\\max}\\,H$$ Appliquée au <strong>tiers inférieur ($H/3$ au-dessus de la base)</strong> !"
    },
    {
      "id": "const_fc34",
      "lessonId": "const_f7",
      "tag": "F7 • Semelle",
      "front": "Comment pré-dimensionner la largeur $B$ d'une semelle filante sous un mur apportant une charge linéique $N_l$ sur un sol de contrainte admissible $q_{\\text{adm}}$ ?",
      "back": "$$\\frac{N_l}{B} \\le q_{\\text{adm}} \\implies B \\ge \\frac{N_l}{q_{\\text{adm}}}$$"
    },
    {
      "id": "const_fc35",
      "lessonId": "const_f7",
      "tag": "F7 • Chantier",
      "front": "Pourquoi la poussée réelle du béton frais sur une banche de grande hauteur n'augmente-t-elle pas toujours jusqu'en bas en $\\rho g H$ ?",
      "back": "Parce que si la vitesse de bétonnage est modérée, le béton coulé en pied <strong>commence sa prise</strong> et cesse de se comporter comme un fluide hydrostatique."
    },
    {
      "id": "const_fc36",
      "lessonId": "const_f3",
      "tag": "F3 • Cisaillement",
      "front": "Pour une poutre rectangulaire $b\\times h$ soumise à un effort tranchant $V$, où la contrainte de cisaillement $\\tau$ est-elle maximale et combien vaut-elle ?",
      "back": "Maximale sur la <strong>fibre neutre ($y = 0$)</strong> : $$\\tau_{\\max} = \\frac{3}{2}\\cdot\\frac{V}{b\\cdot h}$$"
    },
    {
      "id": "const_fc37",
      "lessonId": "const_f3",
      "tag": "F3 • Torsion",
      "front": "Écrire la contrainte tangentielle maximale $\\tau_{\\max}$ dans un arbre cylindrique plein (rayon $R$, moment polaire $I_0 = \\pi D^4/32$) soumis à un couple $M_t$.",
      "back": "$$\\tau_{\\max} = \\frac{M_t \\cdot R}{I_0}$$"
    },
    {
      "id": "const_fc38",
      "lessonId": "const_f4",
      "tag": "F4 • Effort tranchant",
      "front": "Quel est le rôle des <strong>cadres et étriers</strong> (armatures transversales) dans une poutre en béton armé ? Où sont-ils le plus resserrés ?",
      "back": "Reprendre l'<strong>effort tranchant $V_{Ed}$</strong> (fissures à $45^\\circ$). Ils sont le plus resserrés <strong>près des appuis</strong> !"
    },
    {
      "id": "const_fc39",
      "lessonId": "const_f8",
      "tag": "F8 • Treillis",
      "front": "Quelle est la règle d'or de la <strong>méthode de Ritter</strong> pour trouver l'effort dans une barre de treillis ?",
      "back": "Couper au maximum <strong>3 barres non concourantes</strong>, puis écrire $\\sum M_P = 0$ au point $P$ d'intersection des 2 autres barres !"
    },
    {
      "id": "const_fc40",
      "lessonId": "const_f8",
      "tag": "F8 • Boulons EC3",
      "front": "Que signifient les deux chiffres d'un boulon de classe <strong>8.8</strong> (ou 10.9) en Eurocode 3 ?",
      "back": "• 1er chiffre $\\times 100 = f_{ub}$ ($800\\text{ MPa}$).<br>• Produit des 2 chiffres $\\times 10 = f_{yb}$ ($8\\times 8\\times 10 = 640\\text{ MPa}$)."
    },
    {
      "id": "const_fc41",
      "lessonId": "const_f8",
      "tag": "F8 • Soudures",
      "front": "Quelle dimension géométrique d'un cordon de <strong>soudure d'angle</strong> sert à calculer sa résistance en Eurocode 3 ?",
      "back": "La <strong>gorge $a$</strong> (hauteur du plus grand triangle inscrit dans la section transversale du cordon)."
    }
  ],
  "qcm": [
    {
      "lessonId": "const_f1",
      "question": "Une poutre supporte une charge permanente $G = 20\\text{ kN/m}$ et une charge d'exploitation $Q = 10\\text{ kN/m}$. Quelle est la charge linéique de calcul à l'<strong>ELU</strong> ?",
      "choices": [
        "$42{,}0\\text{ kN/m}$",
        "$30{,}0\\text{ kN/m}$",
        "$45{,}0\\text{ kN/m}$",
        "$40{,}5\\text{ kN/m}$"
      ],
      "answer": 0,
      "explanation": "$p_u = 1{,}35\\times 20 + 1{,}5\\times 10 = 27 + 15 = 42{,}0\\text{ kN/m}$."
    },
    {
      "lessonId": "const_f1",
      "question": "Pour vérifier la flèche maximale ($\\le L/300$) d'un plancher en bureaux, quelle combinaison de charges utilise-t-on ?",
      "choices": [
        "Combinaison ELS ($G + Q$, sans coefficients $1{,}35 / 1{,}5$)",
        "Combinaison ELU ($1{,}35 G + 1{,}5 Q$)",
        "Uniquement le poids propre $G$",
        "Combinaison accidentelle"
      ],
      "answer": 0,
      "explanation": "La flèche est un critère de confort et d'intégrité des cloisons : elle se vérifie toujours à l'<strong>ELS</strong>."
    },
    {
      "lessonId": "const_f1",
      "question": "Quel est le poids propre surfacique d'une dalle pleine en béton armé d'épaisseur $e = 24\\text{ cm}$ ($\\gamma = 25\\text{ kN/m}^3$) ?",
      "choices": [
        "$6{,}0\\text{ kN/m}^2$",
        "$600\\text{ kN/m}^2$",
        "$2{,}4\\text{ kN/m}^2$",
        "$10{,}4\\text{ kN/m}^2$"
      ],
      "answer": 0,
      "explanation": "$g = e \\times \\gamma = 0{,}24 \\times 25 = 6{,}0\\text{ kN/m}^2$."
    },
    {
      "lessonId": "const_f2",
      "question": "Une poutre sur 2 appuis de portée $L = 8\\text{ m}$ supporte une charge uniformément répartie $q = 10\\text{ kN/m}$. Que vaut son moment fléchissant maximal $M_{f,\\max}$ ?",
      "choices": [
        "$80\\text{ kN}\\cdot\\text{m}$",
        "$40\\text{ kN}\\cdot\\text{m}$",
        "$320\\text{ kN}\\cdot\\text{m}$",
        "$160\\text{ kN}\\cdot\\text{m}$"
      ],
      "answer": 0,
      "explanation": "$M_{\\max} = qL^2 / 8 = 10 \\times 8^2 / 8 = 80\\text{ kN}\\cdot\\text{m}$."
    },
    {
      "lessonId": "const_f2",
      "question": "Une console (balcon) encastrée de portée $L = 2\\text{ m}$ supporte une charge répartie $q = 10\\text{ kN/m}$. Que vaut $|M_{f,\\max}|$ à l'encastrement ?",
      "choices": [
        "$20\\text{ kN}\\cdot\\text{m}$ ($qL^2/2$)",
        "$5\\text{ kN}\\cdot\\text{m}$ ($qL^2/8$)",
        "$40\\text{ kN}\\cdot\\text{m}$",
        "$10\\text{ kN}\\cdot\\text{m}$"
      ],
      "answer": 0,
      "explanation": "En console sous charge répartie : $|M_{\\max}| = qL^2/2 = 10 \\times 2^2 / 2 = 20\\text{ kN}\\cdot\\text{m}$."
    },
    {
      "lessonId": "const_f2",
      "question": "Sur une poutre chargée, à l'abscisse $x_0$ où l'effort tranchant $V(x)$ change de signe (passe par $0$), que présente la courbe du moment fléchissant $M_f(x)$ ?",
      "choices": [
        "Un extremum (maximum ou minimum local)",
        "Une valeur obligatoirement nulle",
        "Un saut brutal",
        "Une pente verticale"
      ],
      "answer": 0,
      "explanation": "Comme $dM_f/dx = V(x)$, $V(x_0) = 0$ signifie que la tangente de $M_f$ est horizontale $\\implies$ extremum local !"
    },
    {
      "lessonId": "const_f3",
      "question": "On double la hauteur $h$ d'une poutre rectangulaire en bois tout en gardant la même largeur $b$. Son moment quadratique $I_G = bh^3/12$ est multiplié par :",
      "choices": [
        "$8$ ($2^3$)",
        "$2$",
        "$4$",
        "$16$"
      ],
      "answer": 0,
      "explanation": "La hauteur $h$ intervient au <strong>cube</strong> : doubler $h$ multiplie l'inertie par $2^3 = 8$ !"
    },
    {
      "lessonId": "const_f3",
      "question": "Un poteau bi-articulé ($k = 1$) a une charge critique d'Euler $N_{cr} = 500\\text{ kN}$. Si on l'encastre à ses deux extrémités ($k = 0{,}5$), sa nouvelle charge critique devient :",
      "choices": [
        "$2000\\text{ kN}$ ($\\times 4$)",
        "$1000\\text{ kN}$ ($\\times 2$)",
        "$125\\text{ kN}$ ($/ 4$)",
        "$500\\text{ kN}$ (inchangée)"
      ],
      "answer": 0,
      "explanation": "$N_{cr} \\propto 1 / L_f^2$ : diviser $L_f$ par 2 multiplie la charge critique par $2^2 = 4$ !"
    },
    {
      "lessonId": "const_f3",
      "question": "Une poutre de portée $L = 6\\text{ m}$ doit respecter une flèche ELS maximale de $L/300$. Quelle est la flèche limite admissible en millimètres ?",
      "choices": [
        "$20\\text{ mm}$",
        "$2\\text{ mm}$",
        "$30\\text{ mm}$",
        "$60\\text{ mm}$"
      ],
      "answer": 0,
      "explanation": "$f_{\\text{adm}} = 6000\\text{ mm} / 300 = 20\\text{ mm}$."
    },
    {
      "lessonId": "const_f4",
      "question": "Que vaut la résistance de calcul en compression ELU $f_{cd}$ d'un béton de classe <strong>C30/37</strong> ($\\gamma_c = 1{,}5$) ?",
      "choices": [
        "$20{,}0\\text{ MPa}$",
        "$24{,}7\\text{ MPa}$",
        "$30{,}0\\text{ MPa}$",
        "$37{,}0\\text{ MPa}$"
      ],
      "answer": 0,
      "explanation": "On utilise $f_{ck} = 30\\text{ MPa}$ (cylindre) : $f_{cd} = 30 / 1{,}5 = 20{,}0\\text{ MPa}$."
    },
    {
      "lessonId": "const_f4",
      "question": "Quelle est l'aire totale de <strong>4 barres HA12</strong> ($\\varnothing = 12\\text{ mm}$, $1{,}13\\text{ cm}^2$/barre) ?",
      "choices": [
        "$4{,}52\\text{ cm}^2$",
        "$1{,}13\\text{ cm}^2$",
        "$18{,}1\\text{ cm}^2$",
        "$48\\text{ cm}^2$"
      ],
      "answer": 0,
      "explanation": "$A_s = 4 \\times \\pi \\times 1{,}2^2 / 4 = 4 \\times 1{,}131 = 4{,}52\\text{ cm}^2$."
    },
    {
      "lessonId": "const_f4",
      "question": "En béton armé, dans un balcon en console encastré dans le mur de façade, où doit-on impérativement placer les aciers principaux de flexion ?",
      "choices": [
        "En partie <strong>supérieure</strong> (zone tendue)",
        "En partie inférieure",
        "Uniquement au milieu de l'épaisseur",
        "N'importe où"
      ],
      "answer": 0,
      "explanation": "En console, le moment fléchissant est négatif : la face supérieure s'allonge (traction) $\\implies$ aciers en haut !"
    },
    {
      "lessonId": "const_f5",
      "question": "Un tirant en acier S355 ($f_y = 355\\text{ MPa}$, $\\gamma_{M0} = 1{,}0$) de section $A = 20\\text{ cm}^2$ travaille en traction pure. Quel effort maximal $N_{pl,Rd}$ peut-il supporter ?",
      "choices": [
        "$710\\text{ kN}$",
        "$71\\text{ kN}$",
        "$7100\\text{ kN}$",
        "$355\\text{ kN}$"
      ],
      "answer": 0,
      "explanation": "$20\\text{ cm}^2 = 2000\\text{ mm}^2$ et $1\\text{ MPa} = 1\\text{ N/mm}^2 \\implies N = 2000 \\times 355 = 710\\,000\\text{ N} = 710\\text{ kN}$."
    },
    {
      "lessonId": "const_f5",
      "question": "En Eurocode 5 (Bois), une poutre a $f_{m,k} = 25\\text{ MPa}$, $k_{\\text{mod}} = 0{,}8$ et $\\gamma_M = 1{,}25$. Quelle est sa résistance de calcul $f_{m,d} = k_{\\text{mod}}\\cdot f_{m,k} / \\gamma_M$ ?",
      "choices": [
        "$16\\text{ MPa}$",
        "$20\\text{ MPa}$",
        "$25\\text{ MPa}$",
        "$10\\text{ MPa}$"
      ],
      "answer": 0,
      "explanation": "$25 \\times 0{,}8 = 20\\text{ MPa}$, puis $20 / 1{,}25 = 20 \\times 0{,}8 = 16\\text{ MPa}$ (calcul mental !)."
    },
    {
      "lessonId": "const_f5",
      "question": "Pour un poteau métallique en flexion composée ($N_{Ed}$ et $M_{Ed}$), la vérification simplifiée de section impose :",
      "choices": [
        "$\\dfrac{N_{Ed}}{N_{Rd}} + \\dfrac{M_{Ed}}{M_{Rd}} \\le 1$",
        "$\\dfrac{N_{Ed}}{N_{Rd}} \\times \\dfrac{M_{Ed}}{M_{Rd}} \\le 1$",
        "$N_{Ed} + M_{Ed} \\le f_y$",
        "Vérifier uniquement $M_{Ed} \\le M_{Rd}$"
      ],
      "answer": 0,
      "explanation": "La somme des taux de travail en effort normal et en flexion doit rester inférieure ou égale à 1 (100 %)."
    },
    {
      "lessonId": "const_f6",
      "question": "Dans une ACV réglementaire RE2020 ($I_{c,\\text{construction}}$), comment traite-t-on la valeur négative du <strong>Module D</strong> (recyclage/réemploi en fin de vie) ?",
      "choices": [
        "On le déclare séparément, sans le soustraire de $I_{c,\\text{construction}}$",
        "On le soustrait directement du module A1–A3",
        "On le multiplie par 1,35",
        "On l'ajoute à la consommation d'énergie B6"
      ],
      "answer": 0,
      "explanation": "Selon la norme EN 15978 et la RE2020, le Module D (hors frontières du système) est toujours affiché à part."
    },
    {
      "lessonId": "const_f6",
      "question": "Un équipement technique a une durée de vie typique (DVT) de $25\\text{ ans}$ et un impact de $400\\text{ kg eq. CO}_2$ par installation. Sur une période d'étude de $50\\text{ ans}$, son impact cumulé vaut :",
      "choices": [
        "$800\\text{ kg eq. CO}_2$ (1 installation + 1 renouvellement)",
        "$400\\text{ kg eq. CO}_2$",
        "$200\\text{ kg eq. CO}_2$",
        "$1200\\text{ kg eq. CO}_2$"
      ],
      "answer": 0,
      "explanation": "Sur 50 ans, un composant de DVT 25 ans est installé à $t=0$ puis renouvelé à $t=25\\text{ ans}$ $\\implies 50/25 = 2$ fois."
    },
    {
      "lessonId": "const_f6",
      "question": "Quelle base de données française officielle regroupe les FDES des produits de construction ?",
      "choices": [
        "La base INIES",
        "La base Eurocode",
        "La base Simscape",
        "La base DTU"
      ],
      "answer": 0,
      "explanation": "La base nationale de référence pour les FDES et PEP est la base <strong>INIES</strong>."
    },
    {
      "lessonId": "const_f7",
      "question": "Un mur porteur transmet une charge linéique ELS $N_l = 240\\text{ kN/m}$ sur un sol de contrainte admissible $q_{\\text{els}} = 0{,}20\\text{ MPa}$ ($200\\text{ kPa}$). Quelle largeur minimale $B$ faut-il pour la semelle filante ?",
      "choices": [
        "$1{,}20\\text{ m}$",
        "$0{,}83\\text{ m}$",
        "$4{,}80\\text{ m}$",
        "$0{,}48\\text{ m}$"
      ],
      "answer": 0,
      "explanation": "$q_{\\text{els}} = 0{,}20\\text{ MPa} = 200\\text{ kN/m}^2$, donc $B \\ge 240 / 200 = 1{,}20\\text{ m}$."
    },
    {
      "lessonId": "const_f7",
      "question": "Un mur de soutènement de hauteur $H = 4\\text{ m}$ retient un sable ($\\gamma = 18\\text{ kN/m}^3$, $K_a = 1/3$). Que vaut la résultante de poussée par mètre linéaire $F = \\frac{1}{2} K_a \\gamma H^2$ ?",
      "choices": [
        "$48\\text{ kN/m}$ (appliquée à $1{,}33\\text{ m}$ de la base)",
        "$96\\text{ kN/m}$ (appliquée à $2{,}0\\text{ m}$)",
        "$24\\text{ kN/m}$",
        "$144\\text{ kN/m}$"
      ],
      "answer": 0,
      "explanation": "$F = 0{,}5 \\times (1/3) \\times 18 \\times 4^2 = 3 \\times 16 = 48\\text{ kN/m}$, appliquée à $H/3 = 4/3 = 1{,}33\\text{ m}$ du pied !"
    },
    {
      "lessonId": "const_f7",
      "question": "Pour vérifier qu'un bassin enterré ne se soulève pas sous la poussée d'Archimède de la nappe phréatique (E2 2026), dans quel état faut-il faire le calcul ?",
      "choices": [
        "Bassin <strong>vide</strong> et nappe à son niveau le plus haut",
        "Bassin plein d'eau et nappe basse",
        "Bassin plein d'eau et nappe haute",
        "Uniquement après remplissage"
      ],
      "answer": 0,
      "explanation": "Bassin vide = poids stabilisateur minimal ; nappe haute = poussée d'Archimède maximale (cas le plus défavorable)."
    },
    {
      "lessonId": "const_f1",
      "question": "Une poutre supporte $G = 10\\text{ kN/m}$ et $Q = 10\\text{ kN/m}$. Que vaut la charge de calcul à l'<strong>ELU</strong> ($1{,}35 G + 1{,}5 Q$) ?",
      "choices": [
        "$28{,}5\\text{ kN/m}$",
        "$20{,}0\\text{ kN/m}$",
        "$30{,}0\\text{ kN/m}$",
        "$25{,}0\\text{ kN/m}$"
      ],
      "answer": 0,
      "explanation": "$1{,}35\\times 10 + 1{,}5\\times 10 = 13{,}5 + 15 = 28{,}5\\text{ kN/m}$."
    },
    {
      "lessonId": "const_f1",
      "question": "Quel est le poids volumique réglementaire du <strong>béton armé</strong> à connaître de tête ?",
      "choices": [
        "$25\\text{ kN/m}^3$",
        "$10\\text{ kN/m}^3$",
        "$78{,}5\\text{ kN/m}^3$",
        "$5\\text{ kN/m}^3$"
      ],
      "answer": 0,
      "explanation": "Béton armé $= 25\\text{ kN/m}^3$ (eau $= 10$, acier $= 78{,}5$, bois $\\approx 5$)."
    },
    {
      "lessonId": "const_f1",
      "question": "Quel est le rôle des <strong>États Limites Ultimes (ELU)</strong> par rapport aux <strong>ELS</strong> ?",
      "choices": [
        "ELU = sécurité/rupture (non-effondrement) ; ELS = confort/flèche/fissuration",
        "ELU = flèche ; ELS = rupture",
        "Ils utilisent exactement les mêmes coefficients",
        "ELS s'applique uniquement à l'acier"
      ],
      "answer": 0,
      "explanation": "ELU vérifie la résistance ultime (avec $1{,}35/1{,}5$) ; ELS vérifie l'aptitude au service (flèche, fissures)."
    },
    {
      "lessonId": "const_f2",
      "question": "Une poutre sur 2 appuis de portée $L = 4\\text{ m}$ porte une force ponctuelle $F = 20\\text{ kN}$ en son milieu. Que vaut le moment maximal $M_{\\max} = FL/4$ ?",
      "choices": [
        "$20\\text{ kN}\\cdot\\text{m}$",
        "$80\\text{ kN}\\cdot\\text{m}$",
        "$10\\text{ kN}\\cdot\\text{m}$",
        "$40\\text{ kN}\\cdot\\text{m}$"
      ],
      "answer": 0,
      "explanation": "$M_{\\max} = F L / 4 = 20 \\times 4 / 4 = 20\\text{ kN}\\cdot\\text{m}$."
    },
    {
      "lessonId": "const_f2",
      "question": "Une console (encastrée à gauche) de longueur $L = 3\\text{ m}$ porte une force ponctuelle $F = 10\\text{ kN}$ à son extrémité libre. Que vaut $|M_{\\max}|$ à l'encastrement ?",
      "choices": [
        "$30\\text{ kN}\\cdot\\text{m}$ ($F\\cdot L$)",
        "$15\\text{ kN}\\cdot\\text{m}$",
        "$7{,}5\\text{ kN}\\cdot\\text{m}$",
        "$10\\text{ kN}\\cdot\\text{m}$"
      ],
      "answer": 0,
      "explanation": "En console avec force en bout : $|M_{\\max}| = F\\cdot L = 10\\times 3 = 30\\text{ kN}\\cdot\\text{m}$."
    },
    {
      "lessonId": "const_f2",
      "question": "Pour une poutre sur 2 appuis de portée $L = 6\\text{ m}$ sous charge répartie $q = 10\\text{ kN/m}$, quelle est la valeur de l'effort tranchant maximal $|V_{\\max}|$ aux appuis ?",
      "choices": [
        "$30\\text{ kN}$ ($qL/2$)",
        "$60\\text{ kN}$ ($qL$)",
        "$45\\text{ kN}$",
        "$15\\text{ kN}$"
      ],
      "answer": 0,
      "explanation": "Par symétrie, chaque appui reprend la moitié de la charge totale : $V_{\\max} = qL/2 = 10\\times 6 / 2 = 30\\text{ kN}$."
    },
    {
      "lessonId": "const_f3",
      "question": "Quelle est la formule du moment quadratique $I_G$ d'une section rectangulaire de largeur $b$ et hauteur $h$ ?",
      "choices": [
        "$I_G = \\dfrac{b\\,h^3}{12}$",
        "$I_G = \\dfrac{b\\,h^2}{6}$",
        "$I_G = b\\,h$",
        "$I_G = \\dfrac{b^3 h}{12}$"
      ],
      "answer": 0,
      "explanation": "En flexion autour de l'axe horizontal, la hauteur $h$ est au cube : $I_G = bh^3/12$."
    },
    {
      "lessonId": "const_f3",
      "question": "Pour un poteau <strong>encastré en pied et libre en tête (mât)</strong>, quel est son coefficient de longueur de flambement $k$ ($L_f = k\\cdot L$) ?",
      "choices": [
        "$k = 2{,}0$ (charge critique divisée par $4$)",
        "$k = 0{,}5$",
        "$k = 1{,}0$",
        "$k = 0{,}7$"
      ],
      "answer": 0,
      "explanation": "Un mât libre en tête a $L_f = 2L$, ce qui divise $N_{cr} \\propto 1/L_f^2$ par $4$ !"
    },
    {
      "lessonId": "const_f3",
      "question": "Un tirant de section $S = 1000\\text{ mm}^2$ subit un effort de traction $N = 100\\text{ kN}$ ($100\\,000\\text{ N}$). Quelle est la contrainte normale $\\sigma = N/S$ en $\\text{MPa}$ ?",
      "choices": [
        "$100\\text{ MPa}$",
        "$10\\text{ MPa}$",
        "$1000\\text{ MPa}$",
        "$0{,}1\\text{ MPa}$"
      ],
      "answer": 0,
      "explanation": "$1\\text{ MPa} = 1\\text{ N/mm}^2$, donc $\\sigma = 100\\,000 / 1000 = 100\\text{ MPa}$ !"
    },
    {
      "lessonId": "const_f4",
      "question": "Dans un béton noté <strong>C25/30</strong>, que représente le premier chiffre ($25$) ?",
      "choices": [
        "$f_{ck} = 25\\text{ MPa}$ (résistance caractéristique sur cylindre à 28 jours)",
        "La résistance en traction du béton",
        "Le dosage en ciment ($250\\text{ kg/m}^3$)",
        "L'épaisseur minimale de la dalle en cm"
      ],
      "answer": 0,
      "explanation": "En Eurocode 2, le 1er chiffre est toujours $f_{ck}$ sur cylindre (le 2e est sur cube, non utilisé dans $f_{cd}$)."
    },
    {
      "lessonId": "const_f4",
      "question": "Dans le calcul simplifié d'une poutre en béton armé (EC2), quel est l'ordre de grandeur usuel du bras de levier interne $z$ en fonction de la hauteur utile $d$ ?",
      "choices": [
        "$z \\approx 0{,}9\\,d$",
        "$z \\approx 0{,}5\\,d$",
        "$z \\approx 2\\,d$",
        "$z \\approx 0{,}1\\,d$"
      ],
      "answer": 0,
      "explanation": "En prédimensionnement ELU, $z \\approx 0{,}9\\,d$, d'où $A_s \\approx M_{Ed} / (0{,}9\\,d\\cdot f_{yd})$."
    },
    {
      "lessonId": "const_f4",
      "question": "Pour un acier de béton armé B500B ($f_{yk} = 500\\text{ MPa}$, $\\gamma_s = 1{,}15$), que vaut environ sa résistance de calcul $f_{yd} = f_{yk}/\\gamma_s$ ?",
      "choices": [
        "$\\approx 435\\text{ MPa}$",
        "$500\\text{ MPa}$",
        "$235\\text{ MPa}$",
        "$333\\text{ MPa}$"
      ],
      "answer": 0,
      "explanation": "$f_{yd} = 500 / 1{,}15 \\approx 434{,}8 \\approx 435\\text{ MPa}$ (valeur réflexe EC2 !)."
    },
    {
      "lessonId": "const_f5",
      "question": "En Eurocode 3 (Acier), que vaut la limite élastique $f_y$ d'un acier de nuance <strong>S235</strong> ?",
      "choices": [
        "$235\\text{ MPa}$",
        "$235\\text{ GPa}$",
        "$355\\text{ MPa}$",
        "$23{,}5\\text{ MPa}$"
      ],
      "answer": 0,
      "explanation": "Dans S235, S275, S355, le nombre indique directement $f_y$ en $\\text{MPa}$ !"
    },
    {
      "lessonId": "const_f5",
      "question": "Un poteau acier a une résistance plastique $N_{pl,Rd} = 1000\\text{ kN}$ et un facteur de réduction au flambement $\\chi = 0{,}60$. Quelle est sa résistance au flambement $N_{b,Rd}$ ?",
      "choices": [
        "$600\\text{ kN}$",
        "$1667\\text{ kN}$",
        "$400\\text{ kN}$",
        "$1000\\text{ kN}$"
      ],
      "answer": 0,
      "explanation": "$N_{b,Rd} = \\chi\\cdot N_{pl,Rd} = 0{,}60 \\times 1000 = 600\\text{ kN}$."
    },
    {
      "lessonId": "const_f5",
      "question": "En Eurocode 5 (Bois), de quels deux paramètres dépend le coefficient modificatif $k_{\\text{mod}}$ ?",
      "choices": [
        "Classe de service (humidité) et durée de chargement",
        "Uniquement la portée de la poutre",
        "La couleur du bois",
        "Le prix au mètre cube"
      ],
      "answer": 0,
      "explanation": "Le bois résiste moins bien sous charge permanente et en milieu humide : $k_{\\text{mod}}$ traduit ces deux effets."
    },
    {
      "lessonId": "const_f6",
      "question": "Quelle est la période de référence réglementaire d'une Analyse du Cycle de Vie (ACV) bâtiment en <strong>RE2020</strong> ?",
      "choices": [
        "$50\\text{ ans}$",
        "$10\\text{ ans}$",
        "$20\\text{ ans}$",
        "$100\\text{ ans}$"
      ],
      "answer": 0,
      "explanation": "L'ACV dynamique RE2020 est calculée sur une durée de vie conventionnelle de $50\\text{ ans}$."
    },
    {
      "lessonId": "const_f6",
      "question": "Que signifie l'acronyme <strong>FDES</strong> dans l'évaluation environnementale des matériaux de construction ?",
      "choices": [
        "Fiche de Déclaration Environnementale et Sanitaire",
        "Facteur de Déperdition Énergétique Saisonnier",
        "Fiche de Dimensionnement Eurocode Structure",
        "Format de Données Électroniques Standard"
      ],
      "answer": 0,
      "explanation": "Une FDES (ou PEP pour les équipements CVC/élec) fournit les impacts carbone normalisés d'un produit sur son cycle de vie."
    },
    {
      "lessonId": "const_f6",
      "question": "En RE2020, quelle est la différence entre les indicateurs $I_{c,\\text{construction}}$ et $I_{c,\\text{énergie}}$ ?",
      "choices": [
        "Construction = impact des matériaux/équipements ; Énergie = impact des consommations sur 50 ans",
        "Ils sont identiques",
        "Construction = coût en euros ; Énergie = kWh",
        "Énergie ne concerne que le chantier"
      ],
      "answer": 0,
      "explanation": "La RE2020 impose un plafond distinct pour le carbone incorporé ($I_{c,\\text{construction}}$) et le carbone d'exploitation ($I_{c,\\text{énergie}}$)."
    },
    {
      "lessonId": "const_f7",
      "question": "À quelle hauteur au-dessus du pied s'applique la résultante de poussée des terres (diagramme triangulaire) sur un mur de soutènement de hauteur $H = 6\\text{ m}$ ?",
      "choices": [
        "$2\\text{ m}$ ($H/3$)",
        "$3\\text{ m}$ ($H/2$)",
        "$4\\text{ m}$ ($2H/3$)",
        "$1\\text{ m}$ ($H/6$)"
      ],
      "answer": 0,
      "explanation": "Le centre de gravité d'un triangle est situé au tiers de sa hauteur depuis la base : $H/3 = 6/3 = 2\\text{ m}$."
    },
    {
      "lessonId": "const_f7",
      "question": "Un bassin vide de volume immergé $V = 50\\text{ m}^3$ baigne dans une nappe phréatique ($\\gamma_{\\text{eau}} = 10\\text{ kN/m}^3$). Que vaut la poussée d'Archimède $F_A$ ?",
      "choices": [
        "$500\\text{ kN}$",
        "$50\\text{ kN}$",
        "$5000\\text{ kN}$",
        "$5\\text{ kN}$"
      ],
      "answer": 0,
      "explanation": "$F_A = \\gamma_{\\text{eau}}\\cdot V = 10 \\times 50 = 500\\text{ kN}$ (vers le haut !)."
    },
    {
      "lessonId": "const_f7",
      "question": "Quand utilise-t-on des <strong>fondations profondes (pieux / micropieux)</strong> plutôt que des semelles superficielles ?",
      "choices": [
        "Lorsque le bon sol porteur est situé en profondeur (sol de surface trop faible)",
        "Pour toutes les maisons individuelles sur rocher",
        "Uniquement pour réduire l'isolation thermique",
        "Quand il n'y a aucune charge verticale"
      ],
      "answer": 0,
      "explanation": "Les pieux vont chercher une couche résistante en profondeur (efforts en pointe + frottement latéral)."
    },
    {
      "lessonId": "const_f3",
      "question": "Une poutre rectangulaire de section $S = 200\\text{ cm}^2$ subit un effort tranchant $V = 100\\text{ kN}$ ($\\tau_{\\text{moy}} = 5\\text{ MPa}$). Que vaut la contrainte de cisaillement maximale $\\tau_{\\max}$ au centre ?",
      "choices": [
        "$7{,}5\\text{ MPa}$ ($1{,}5 \\times \\tau_{\\text{moy}}$)",
        "$5{,}0\\text{ MPa}$",
        "$10{,}0\\text{ MPa}$",
        "$2{,}5\\text{ MPa}$"
      ],
      "answer": 0,
      "explanation": "Pour une section rectangulaire, $\\tau_{\\max} = \\frac{3}{2}\\frac{V}{S} = 1{,}5 \\times 5 = 7{,}5\\text{ MPa}$."
    },
    {
      "lessonId": "const_f4",
      "question": "Sur un plan de ferraillage d'une poutre en béton armé sur 2 appuis, où les <strong>cadres transversaux</strong> sont-ils le plus resserrés ?",
      "choices": [
        "Près des <strong>appuis</strong> (là où l'effort tranchant $V$ est maximal)",
        "Au milieu de la travée",
        "Uniquement en partie supérieure",
        "Ils ont toujours le même espacement"
      ],
      "answer": 0,
      "explanation": "Les cadres reprennent l'effort tranchant $V(x)$, qui est maximal aux appuis et nul à mi-portée."
    },
    {
      "lessonId": "const_f8",
      "question": "Dans la <strong>méthode de Ritter</strong> (coupure d'un treillis 2D), combien de barres inconnues au maximum peut-on couper simultanément ?",
      "choices": [
        "$3$ barres (non concourantes)",
        "$2$ barres",
        "$4$ barres",
        "$6$ barres"
      ],
      "answer": 0,
      "explanation": "Le PFS en 2D fournit 3 équations : on peut donc couper au maximum 3 barres non concourantes."
    },
    {
      "lessonId": "const_f8",
      "question": "Un boulon de classe <strong>10.9</strong> en Eurocode 3 a quelle résistance ultime $f_{ub}$ et quelle limite élastique $f_{yb}$ ?",
      "choices": [
        "$f_{ub} = 1000\\text{ MPa}$ et $f_{yb} = 900\\text{ MPa}$",
        "$f_{ub} = 100\\text{ MPa}$ et $f_{yb} = 90\\text{ MPa}$",
        "$f_{ub} = 900\\text{ MPa}$ et $f_{yb} = 1000\\text{ MPa}$",
        "$f_{ub} = 1090\\text{ MPa}$ et $f_{yb} = 500\\text{ MPa}$"
      ],
      "answer": 0,
      "explanation": "Classe $10.9 \\implies f_{ub} = 10\\times 100 = 1000\\text{ MPa}$ et $f_{yb} = 1000 \\times 0{,}9 = 900\\text{ MPa}$."
    },
    {
      "lessonId": "const_f8",
      "question": "Si un boulon travaille en <strong>double cisaillement</strong> (chape à 2 plans de cisaillement) au lieu d'un cisaillement simple, sa résistance au cisaillement $F_{v,Rd}$ est :",
      "choices": [
        "Multipliée par $2$",
        "Divisée par $2$",
        "Inchangée",
        "Multipliée par $4$"
      ],
      "answer": 0,
      "explanation": "L'effort se répartit sur 2 sections cisaillées de la tige : la résistance double !"
    }
  ]
};
