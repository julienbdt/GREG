window.AGREG_DATA.meca = {
  "id": "meca",
  "shortTitle": "2. Mécanique",
  "title": "Mécanique (Cinématique, Statique, Dynamique & Chaînes de puissance)",
  "icon": "⚙️",
  "criticite": "Indispensable",
  "epreuve": "Épreuve 1 (4/5) & Socle E2",
  "ready": true,
  "description": "Le pilier de l'Épreuve 1 (souvent traité trop superficiellement selon le jury) : cinématique vectorielle, statique, torseurs & hyperstatisme, inerties & PFD, Théorème de l'Énergie Cinétique (TEC), chaînes de puissance et frottement sec (Coulomb).",
  "lessons": [
    {
      "id": "meca_f1",
      "shortTitle": "F1. Cinématique du solide",
      "title": "Fiche 1 — Paramétrage & Cinématique (vitesse, accélération, transmissions)",
      "criticite": "Indispensable",
      "readTime": "14 min",
      "annales": "E1 2026 (Q8–Q9 LuneXplorer), E1 2025 (Q15 agitateur), E1 2024 (Roland-Garros)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Translation rectiligne</strong> (position $x(t)$) : $V = \\dot{x}$ ($\\text{m/s}$) &nbsp;|&nbsp; $a = \\ddot{x}$ ($\\text{m/s}^2$).</li>\n                <li><strong>Rotation autour d'un axe fixe</strong> (rayon $R$ constant, angle $\\theta(t)$) :\n                  $$\\vec{V}_{G\\in 1/0} = R\\,\\dot{\\theta}\\,\\vec{y}_1 \\qquad\\text{et}\\qquad \\vec{\\Gamma}_{G\\in 1/0} = \\underbrace{R\\,\\ddot{\\theta}\\,\\vec{y}_1}_{\\text{tangentielle}} \\underbrace{- R\\,\\dot{\\theta}^2\\,\\vec{x}_1}_{\\text{centripète (normale)}}$$\n                </li>\n                <li><strong>Conversion vitesse :</strong> $\\dot{\\theta} = \\omega = \\dfrac{2\\pi N}{60}$ ($\\text{rad/s}$), $1g = 9{,}81\\text{ m/s}^2$.</li>\n                <li><strong>Contact sans glissement</strong> (2 roues/engrenages) : $R_1\\omega_1 = R_2\\omega_2$ &nbsp;|&nbsp; <strong>Vis-écrou (pas $p$)</strong> : $V = \\dfrac{p}{2\\pi}\\omega$.</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Visualiser la vitesse et les 2 accélérations d'un mouvement circulaire",
          "html": "\n                      <p>Quand un objet tourne en rond au bout d'un bras de longueur $R$ (une nacelle de centrifugeuse, une pale d'agitateur), sa vitesse est toujours <strong>tangente au cercle</strong> ($V = R\\omega$). Mais attention à son accélération : elle possède <strong>deux morceaux</strong> qu'il ne faut jamais confondre :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 195\" width=\"440\" height=\"186\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"mArrG\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#16a34a\"/></marker>\n      <marker id=\"mArrR\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"mArrO\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#ea580c\"/></marker>\n      <marker id=\"mArrB\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <!-- Trajectoire circulaire -->\n    <circle cx=\"125\" cy=\"105\" r=\"76\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"1.8\" stroke-dasharray=\"5,4\"/>\n    <circle cx=\"125\" cy=\"105\" r=\"4\" fill=\"#0f172a\"/>\n    <text x=\"112\" y=\"120\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">O</text>\n    <!-- Rayon OG à 25° -->\n    <line x1=\"125\" y1=\"105\" x2=\"194\" y2=\"73\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n    <text x=\"155\" y=\"102\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">R · x₁</text>\n    <circle cx=\"194\" cy=\"73\" r=\"5\" fill=\"#2563eb\"/>\n    <text x=\"204\" y=\"79\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">G</text>\n    <!-- Vitesse V -->\n    <line x1=\"194\" y1=\"73\" x2=\"167\" y2=\"16\" stroke=\"#16a34a\" stroke-width=\"3\" marker-end=\"url(#mArrG)\"/>\n    <text x=\"176\" y=\"25\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#16a34a\">V = R·θ̇·y₁</text>\n    <!-- Accélération normale -->\n    <line x1=\"194\" y1=\"73\" x2=\"144\" y2=\"96\" stroke=\"#dc2626\" stroke-width=\"3\" marker-end=\"url(#mArrR)\"/>\n    <text x=\"122\" y=\"75\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">Γ_n = −R·θ̇²·x₁</text>\n    <!-- Accélération tangentielle -->\n    <line x1=\"194\" y1=\"73\" x2=\"180\" y2=\"43\" stroke=\"#ea580c\" stroke-width=\"2.5\" marker-end=\"url(#mArrO)\"/>\n    <text x=\"195\" y=\"48\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#ea580c\">Γ_t = R·θ̈·y₁</text>\n\n    <!-- Encart explicatif droite -->\n    <rect x=\"258\" y=\"16\" width=\"194\" height=\"162\" rx=\"8\" fill=\"rgba(37,99,235,0.05)\" stroke=\"#cbd5e1\"/>\n    <text x=\"355\" y=\"36\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">2 composantes d'accélération</text>\n    <text x=\"268\" y=\"60\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">1. Normale (centripète) :</text>\n    <text x=\"268\" y=\"76\" font-size=\"10.5\" fill=\"#334155\">−R·θ̇²·x₁ (pointe vers le centre O)</text>\n    <text x=\"268\" y=\"91\" font-size=\"10\" fill=\"#64748b\">Existe même à vitesse constante !</text>\n    <text x=\"268\" y=\"116\" font-size=\"11\" font-weight=\"bold\" fill=\"#ea580c\">2. Tangentielle (latérale) :</text>\n    <text x=\"268\" y=\"132\" font-size=\"10.5\" fill=\"#334155\">+R·θ̈·y₁ (colinéaire à la vitesse)</text>\n    <text x=\"268\" y=\"147\" font-size=\"10\" fill=\"#64748b\">Nulle si la rotation est constante.</text>\n    <text x=\"355\" y=\"168\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#16a34a\">θ̇ = ω = 2πN/60 [rad/s]</text>\n  </svg>\n  <div class=\"svg-caption\">Mouvement circulaire : la vitesse est tangente, l'accélération centripète pointe TOUJOURS vers le centre O (E1 2026).</div>\n</div>\n\n                      <p><strong>Comment le retrouver en 2 lignes (sans apprendre par cœur) ?</strong> On écrit $\\vec{OG} = R\\,\\vec{x}_1$ et on dérive deux fois en utilisant la règle de la Fiche 3 Maths ($\\frac{d\\vec{x}_1}{dt} = +\\dot{\\theta}\\vec{y}_1$ et $\\frac{d\\vec{y}_1}{dt} = -\\dot{\\theta}\\vec{x}_1$) :</p>\n                      $$\\vec{V} = \\frac{d(R\\vec{x}_1)}{dt} = R\\dot{\\theta}\\,\\vec{y}_1 \\implies \\vec{\\Gamma} = \\frac{d(R\\dot{\\theta}\\vec{y}_1)}{dt} = R\\ddot{\\theta}\\,\\vec{y}_1 + R\\dot{\\theta}(-\\dot{\\theta}\\vec{x}_1) = R\\ddot{\\theta}\\,\\vec{y}_1 - R\\dot{\\theta}^2\\,\\vec{x}_1$$\n                      <p><em>Teste immédiatement le <strong>Labo 1 interactif (Centrifugeuse)</strong> pour voir les vecteurs $\\vec{V}$, $\\vec{\\Gamma}_n$ et $\\vec{\\Gamma}_t$ évoluer en temps réel !</em></p>\n                    "
        },
        {
          "heading": "2. Passer d'un solide à l'autre : les lois entrée-sortie cinématiques",
          "html": "\n                      <p>Dans un mécanisme, un moteur tourne vite ($\\omega_1$) et entraîne une charge qui tourne lentement ($\\omega_2$) ou qui avance en ligne droite ($V$). Tout repose sur une idée simple : <strong>au point de contact entre deux pièces qui ne glissent pas, les deux points ont la même vitesse</strong> :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 145\" width=\"440\" height=\"138\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Roue de friction / engrenage -->\n    <rect x=\"6\" y=\"8\" width=\"218\" height=\"128\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"115\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">Contact sans glissement (Roues)</text>\n    <circle cx=\"62\" cy=\"76\" r=\"24\" fill=\"rgba(37,99,235,0.14)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <text x=\"62\" y=\"80\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#1e3a8a\">R₁, ω₁</text>\n    <circle cx=\"128\" cy=\"76\" r=\"42\" fill=\"rgba(22,163,74,0.12)\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <text x=\"128\" y=\"80\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#166534\">R₂, ω₂</text>\n    <circle cx=\"86\" cy=\"76\" r=\"3.5\" fill=\"#dc2626\"/>\n    <text x=\"115\" y=\"128\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\">V_contact = R₁·ω₁ = R₂·ω₂</text>\n\n    <!-- Droite : Vis-écrou / Pignon-crémaillère -->\n    <rect x=\"234\" y=\"8\" width=\"220\" height=\"128\" rx=\"8\" fill=\"rgba(245,158,11,0.05)\" stroke=\"#cbd5e1\"/>\n    <text x=\"344\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#b45309\">Rotation ↔ Translation</text>\n    <rect x=\"252\" y=\"48\" width=\"184\" height=\"32\" rx=\"5\" fill=\"#ffffff\" stroke=\"#e2e8f0\"/>\n    <text x=\"344\" y=\"68\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">Pignon-crémaillère : V = R · ω</text>\n    <rect x=\"252\" y=\"88\" width=\"184\" height=\"38\" rx=\"5\" fill=\"#ffffff\" stroke=\"#e2e8f0\"/>\n    <text x=\"344\" y=\"105\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">Vis-écrou (pas p) : V = (p / 2π) · ω</text>\n    <text x=\"344\" y=\"120\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#64748b\">1 tour (2π rad) fait avancer d'un pas p</text>\n  </svg>\n  <div class=\"svg-caption\">Lois entrée-sortie cinématiques : la vitesse au point de contact est la même pour les deux pièces qui roulent sans glisser.</div>\n</div>\n"
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Croire que l'accélération est nulle à vitesse de rotation constante :</strong> faux ! Même si $\\ddot{\\theta} = 0$, l'accélération centripète $-R\\dot{\\theta}^2\\vec{x}_1$ est bien là (c'est elle qui crée les $3g$ dans la centrifugeuse !).</li>\n                <li><strong>Oublier de convertir $N$ ($\\text{tr/min}$) en $\\omega$ ($\\text{rad/s}$)</strong> avant d'élever au carré dans $R\\omega^2$.</li>\n                <li><strong>Confondre le diamètre $D$ et le rayon $R$</strong> dans $V = R\\omega$ et $a_n = R\\omega^2$ (en E1 2026, l'énoncé donnait $2R = 13{,}6\\text{ m}$, donc $R = 6{,}8\\text{ m}$ !).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (Q8–Q9 E1 2026 — LuneXplorer) :</strong> Un passager tourne sur un rayon $R = 6{,}8\\text{ m}$. 1) Quelle fréquence de rotation $n$ (en $\\text{tr/min}$) donne une accélération centripète de $3g$ ? 2) Quelle accélération angulaire maximale $\\ddot{\\theta}$ respecte une accélération latérale $< 0{,}1g$ ?</p>\n              <p><strong>1. Hypothèses & Expressions littérales :</strong> Mouvement circulaire de rayon $R$ constant : $a_n = R\\dot{\\theta}^2$ et $a_t = R\\ddot{\\theta}$.</p>\n              <p><strong>2. Calcul de $n$ pour $a_n = 3g$ :</strong>\n              $$\\dot{\\theta} = \\sqrt{\\frac{3g}{R}} = \\sqrt{\\frac{3\\times 9{,}81}{6{,}8}} \\approx 2{,}08\\text{ rad/s} \\implies n = \\frac{60\\dot{\\theta}}{2\\pi} \\approx \\mathbf{19{,}86\\text{ tr/min}}$$</p>\n              <p><strong>3. Accélération angulaire max pour $a_t \\le 0{,}1g$ :</strong>\n              $$\\ddot{\\theta}_{\\max} = \\frac{0{,}1g}{R} = \\frac{0{,}1\\times 9{,}81}{6{,}8} \\approx \\mathbf{0{,}144\\text{ rad/s}^2} \\quad (\\text{soit } 8{,}25^\\circ/\\text{s}^2)$$</p>\n              <p><strong>4. Conclusion :</strong> $19{,}86 < 22\\text{ tr/min}$ et $8{,}25 < 8{,}5^\\circ/\\text{s}^2$ : l'exigence 1.30.2.1.2 du cahier des charges est validée.</p>\n            "
    },
    {
      "id": "meca_f2",
      "shortTitle": "F2. Statique, Torseurs & Hyperstatisme",
      "title": "Fiche 2 — Isolement, BAME, Liaisons, PFS, Babar & Hyperstatisme",
      "criticite": "Indispensable",
      "readTime": "16 min",
      "annales": "E1 2025 (Q16–Q18 agitateur), E2 2023–2026 (portiques, poutres, coffrages)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Démarche statique obligatoire (4 étapes) :</strong> 1) <strong>Isoler</strong> un solide (ou un ensemble) $\\to$ 2) Faire le <strong>BAME</strong> (Bilan des Actions Mécaniques Extérieures) $\\to$ 3) Écrire le <strong>PFS</strong> $\\to$ 4) Résoudre.</li>\n                <li><strong>Principe Fondamental de la Statique (PFS) :</strong> à l'équilibre,\n                  $$\\sum \\vec{F}_{\\text{ext}} = \\vec{0} \\qquad\\text{et}\\qquad \\sum \\vec{M}_{A,\\text{ext}} = \\vec{0} \\quad (\\text{en n'importe quel point } A)$$\n                </li>\n                <li><strong>Torseur d'action mécanique :</strong> c'est le duo $\\{\\mathcal{T}\\} = \\begin{Bmatrix} \\vec{R} \\\\ \\vec{M}_O \\end{Bmatrix}_O$.</li>\n                <li><strong>Transport du moment d'un point $O$ vers un point $A$ (Babar) :</strong> $\\mathbf{\\vec{M}_A = \\vec{M}_O + \\vec{AO}\\wedge\\vec{R}}$.</li>\n                <li><strong>Degré d'hyperstatisme $h$ :</strong> $h = m - E_s + I_s$ (avec $E_s = 6(p-1)$ en 3D ou $3(p-1)$ en 2D). Si $h = 0$ : <strong>isostatique</strong> (résoluble par le PFS seul) ; si $h > 0$ : <strong>hyperstatique</strong> (nécessite la RDM / déformations).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Les 4 liaisons mécaniques à reconnaître instantanément en 2D",
          "html": "\n                      <p>Une liaison mécanique, c'est un contact entre deux pièces. Pour savoir quelles forces ou quels couples elle peut transmettre, pose-toi une seule question : <strong>« Qu'est-ce que cette liaison empêche de bouger ? »</strong> Chaque mouvement bloqué crée une inconnue d'effort !</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 165\" width=\"440\" height=\"158\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"lArrR\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#dc2626\"/></marker>\n    </defs>\n    <!-- 1. Appui simple / Ponctuel -->\n    <rect x=\"6\" y=\"8\" width=\"106\" height=\"148\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"59\" y=\"25\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#2563eb\">Appui simple</text>\n    <polygon points=\"59,62 45,84 73,84\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <circle cx=\"51\" cy=\"89\" r=\"3.5\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n    <circle cx=\"67\" cy=\"89\" r=\"3.5\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n    <line x1=\"38\" y1=\"94\" x2=\"80\" y2=\"94\" stroke=\"#64748b\" stroke-width=\"2\"/>\n    <line x1=\"59\" y1=\"62\" x2=\"59\" y2=\"36\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#lArrR)\"/>\n    <text x=\"59\" y=\"114\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">1 inconnue</text>\n    <text x=\"59\" y=\"129\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">Y_A uniquement</text>\n    <text x=\"59\" y=\"145\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#16a34a\">Libre : Tx, Rz</text>\n\n    <!-- 2. Articulation / Pivot -->\n    <rect x=\"120\" y=\"8\" width=\"106\" height=\"148\" rx=\"8\" fill=\"rgba(22,163,74,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"173\" y=\"25\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#16a34a\">Pivot / Articulation</text>\n    <polygon points=\"173,62 159,88 187,88\" fill=\"none\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <circle cx=\"173\" cy=\"62\" r=\"4.5\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <line x1=\"152\" y1=\"88\" x2=\"194\" y2=\"88\" stroke=\"#64748b\" stroke-width=\"2\"/>\n    <line x1=\"173\" y1=\"58\" x2=\"173\" y2=\"36\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#lArrR)\"/>\n    <line x1=\"148\" y1=\"62\" x2=\"168\" y2=\"62\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#lArrR)\"/>\n    <text x=\"173\" y=\"114\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">2 inconnues</text>\n    <text x=\"173\" y=\"129\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">X_A et Y_A (M=0)</text>\n    <text x=\"173\" y=\"145\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#16a34a\">Libre : Rz seul</text>\n\n    <!-- 3. Encastrement -->\n    <rect x=\"234\" y=\"8\" width=\"106\" height=\"148\" rx=\"8\" fill=\"rgba(220,38,38,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"287\" y=\"25\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">Encastrement</text>\n    <line x1=\"258\" y1=\"44\" x2=\"258\" y2=\"94\" stroke=\"#0f172a\" stroke-width=\"3\"/>\n    <line x1=\"258\" y1=\"69\" x2=\"312\" y2=\"69\" stroke=\"#2563eb\" stroke-width=\"4\"/>\n    <line x1=\"264\" y1=\"90\" x2=\"264\" y2=\"73\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#lArrR)\"/>\n    <line x1=\"242\" y1=\"69\" x2=\"256\" y2=\"69\" stroke=\"#dc2626\" stroke-width=\"2\" marker-end=\"url(#lArrR)\"/>\n    <path d=\"M 275 56 A 14 14 0 1 0 285 80\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n    <text x=\"287\" y=\"114\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">3 inconnues</text>\n    <text x=\"287\" y=\"129\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">X_A, Y_A et M_A</text>\n    <text x=\"287\" y=\"145\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#dc2626\">0 liberté (bloqué)</text>\n\n    <!-- 4. Glissière -->\n    <rect x=\"348\" y=\"8\" width=\"106\" height=\"148\" rx=\"8\" fill=\"rgba(245,158,11,0.05)\" stroke=\"#cbd5e1\"/>\n    <text x=\"401\" y=\"25\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#b45309\">Glissière (axe x)</text>\n    <rect x=\"378\" y=\"55\" width=\"46\" height=\"24\" fill=\"rgba(245,158,11,0.2)\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <line x1=\"362\" y1=\"67\" x2=\"440\" y2=\"67\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <line x1=\"401\" y1=\"92\" x2=\"401\" y2=\"80\" stroke=\"#dc2626\" stroke-width=\"2.2\" marker-end=\"url(#lArrR)\"/>\n    <path d=\"M 388 45 A 14 14 0 0 1 414 45\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n    <text x=\"401\" y=\"114\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">2 inconnues</text>\n    <text x=\"401\" y=\"129\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">Y_A et M_A (X=0)</text>\n    <text x=\"401\" y=\"145\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#16a34a\">Libre : Tx seul</text>\n  </svg>\n  <div class=\"svg-caption\">Règle simple en 2D : chaque mouvement BLOQUÉ crée une inconnue d'effort (en rouge), chaque mouvement LIBRE a un effort nul.</div>\n</div>\n\n                      <p><strong>Application directe en E2 (Construction) :</strong> un pied de poteau avec deux goujons rapprochés laisse une légère rotation possible $\\to$ on le modélise par une <strong>articulation (pivot)</strong> ($X_A, Y_A$, moment nul). Une poutre treillis boulonnée sur 10 m de hauteur bloque tout $\\to$ <strong>encastrement</strong> (Q6–Q7 E2 2025) !</p>\n                    "
        },
        {
          "heading": "2. Le torseur et la relation de transport (Babar) expliqués simplement",
          "html": "\n                      <p>Un torseur sert à résumer l'effet global d'une action mécanique (par exemple toute la poussée du fluide sur une pale) en <strong>un seul point</strong> : sa force totale $\\vec{R}$ et son moment total $\\vec{M}_O$.</p>\n                      <p>Mais si tu connais le moment au milieu de la pale ($O$) et que tu veux connaître le couple sur l'axe du moteur ($A$), la force $\\vec{R}$ crée un <strong>bras de levier supplémentaire</strong> égal à $\\vec{AO}\\wedge\\vec{R}$ :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 450 165\" width=\"435\" height=\"158\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"bArrR\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"bArrB\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <!-- Bras d'agitateur AO -->\n    <circle cx=\"80\" cy=\"135\" r=\"8\" fill=\"#e2e8f0\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <text x=\"58\" y=\"140\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">A</text>\n    <line x1=\"80\" y1=\"127\" x2=\"80\" y2=\"42\" stroke=\"#2563eb\" stroke-width=\"4\" marker-end=\"url(#bArrB)\"/>\n    <text x=\"90\" y=\"96\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">AO = a · y₁</text>\n    <!-- Pale en O -->\n    <rect x=\"74\" y=\"22\" width=\"12\" height=\"40\" fill=\"rgba(37,99,235,0.22)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <circle cx=\"80\" cy=\"42\" r=\"3.5\" fill=\"#dc2626\"/>\n    <text x=\"60\" y=\"46\" font-size=\"12\" font-weight=\"bold\" fill=\"#dc2626\">O</text>\n    <!-- Force F en O -->\n    <line x1=\"80\" y1=\"42\" x2=\"165\" y2=\"42\" stroke=\"#dc2626\" stroke-width=\"3\" marker-end=\"url(#bArrR)\"/>\n    <text x=\"132\" y=\"34\" font-size=\"12\" font-weight=\"bold\" fill=\"#dc2626\">F (en O)</text>\n    <!-- Moment en O -->\n    <path d=\"M 94 26 A 16 16 0 0 1 94 56\" fill=\"none\" stroke=\"#f59e0b\" stroke-width=\"2\"/>\n    <text x=\"108\" y=\"60\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#d97706\">M_O</text>\n\n    <!-- Boîte explication Babar -->\n    <rect x=\"200\" y=\"14\" width=\"242\" height=\"136\" rx=\"8\" fill=\"rgba(22,163,74,0.05)\" stroke=\"#16a34a\"/>\n    <text x=\"321\" y=\"34\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#166534\">Transport d'un torseur (Babar)</text>\n    <text x=\"212\" y=\"56\" font-size=\"11\" fill=\"#334155\">1. La résultante ne change JAMAIS : R</text>\n    <text x=\"212\" y=\"78\" font-size=\"11\" fill=\"#334155\">2. Le moment en A s'obtient par :</text>\n    <text x=\"321\" y=\"102\" text-anchor=\"middle\" font-size=\"12.5\" font-weight=\"bold\" fill=\"#2563eb\">M_A = M_O + AO ∧ F</text>\n    <text x=\"212\" y=\"124\" font-size=\"10\" fill=\"#64748b\">Astuce d'ordre des lettres : A = O + AO</text>\n    <text x=\"212\" y=\"139\" font-size=\"10\" fill=\"#dc2626\" font-weight=\"bold\">Attention : AO va du nouveau vers l'ancien !</text>\n  </svg>\n  <div class=\"svg-caption\">Relation de transport d'un moment (Q18 E1 2025 — Agitateur) : mémorise « M_A = M_O + AO ∧ R ».</div>\n</div>\n"
        },
        {
          "heading": "3. L'astuce de résolution du PFS qui fait gagner 10 minutes",
          "html": "\n                      <p>Dans le plan 2D, le PFS donne <strong>3 équations scalaires</strong> : $\\sum F_x = 0$, $\\sum F_y = 0$ et $\\sum M_{A,z} = 0$.</p>\n                      <ul>\n                        <li><strong>Règle d'or :</strong> écris TOUJOURS l'équation des moments <strong>au point où se trouvent le plus d'inconnues</strong> (par exemple un pivot $A$ où passent $X_A$ et $Y_A$). Comme leur bras de levier en $A$ est nul, $X_A$ et $Y_A$ disparaissent de l'équation et tu trouves l'autre appui $Y_B$ en une ligne !</li>\n                        <li><strong>Isolement d'un sous-ensemble :</strong> les efforts <em>intérieurs</em> entre deux pièces faisant partie du même ensemble isolé s'annulent deux à deux (action = réaction). Pour trouver un effort dans une articulation interne, il suffit de « couper » et d'isoler une seule moitié (ex. demi-portique ABC en Q14 E2 2025).</li>\n                      </ul>\n                    "
        },
        {
          "heading": "4. Liaisons usuelles en 3D & Degré d'hyperstatisme h",
          "html": `
            <p>En 3D, chaque solide possède <strong>6 degrés de liberté</strong> (3 translations + 3 rotations). Pour chaque liaison parfaite, $\\text{ddl} + N_{\\text{inconnues}} = 6$ :</p>
            <table class="data-table">
              <thead><tr><th>Liaison (3D)</th><th>ddl libres</th><th>Inconnues statiques ($I_s$)</th><th>Composantes nulles (effort)</th></tr></thead>
              <tbody>
                <tr><td><strong>Encastrement</strong></td><td>0</td><td><strong>6</strong> ($X,Y,Z,L,M,N$)</td><td>Aucune</td></tr>
                <tr><td><strong>Pivot</strong> (axe $\\vec{z}$)</td><td>1 ($R_z$)</td><td><strong>5</strong> ($X,Y,Z,L,M$)</td><td>$N = 0$</td></tr>
                <tr><td><strong>Glissière</strong> (axe $\\vec{x}$)</td><td>1 ($T_x$)</td><td><strong>5</strong> ($Y,Z,L,M,N$)</td><td>$X = 0$</td></tr>
                <tr><td><strong>Pivot glissant</strong> (axe $\\vec{x}$)</td><td>2 ($T_x, R_x$)</td><td><strong>4</strong> ($Y,Z,M,N$)</td><td>$X = 0, L = 0$</td></tr>
                <tr><td><strong>Rotule</strong> (centre $O$)</td><td>3 ($R_x,R_y,R_z$)</td><td><strong>3</strong> ($X,Y,Z$)</td><td>$L = M = N = 0$</td></tr>
                <tr><td><strong>Appui plan</strong> (normale $\\vec{z}$)</td><td>3 ($T_x,T_y,R_z$)</td><td><strong>3</strong> ($Z,L,M$)</td><td>$X = Y = N = 0$</td></tr>
                <tr><td><strong>Ponctuelle</strong> (normale $\\vec{z}$)</td><td>5</td><td><strong>1</strong> ($Z$)</td><td>$X=Y=L=M=N=0$</td></tr>
              </tbody>
            </table>
            <p><strong>Calcul du degré d'hyperstatisme $h$ :</strong> pour un mécanisme de $p$ pièces (bâti compris), $m$ mobilités indépendantes ($m = m_u + m_i$) et $I_s$ inconnues statiques totales :</p>
            $$\\mathbf{h = m - E_s + I_s} \\qquad \\text{avec } E_s = 6(p - 1) \\text{ en 3D (ou } 3(p-1) \\text{ en 2D)}$$
            <ul>
              <li>$h = 0$ : système <strong>isostatique</strong> (aucune contrainte de montage, calculable par le PFS seul).</li>
              <li>$h > 0$ : système <strong>hyperstatique de degré $h$</strong> (plus rigide, mais nécessite des tolérances géométriques serrées ; en RDM, il faut ajouter $h$ équations de déformation).</li>
            </ul>
          `
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Inverser $\\vec{AO}$ et $\\vec{OA}$ dans Babar :</strong> la formule est $\\vec{M}_A = \\vec{M}_O + \\vec{AO}\\wedge\\vec{R}$ (et non $\\vec{OA}\\wedge\\vec{R}$ !). Moyen mnémotechnique : on lit $A$ en premier, puis $O$ $\\implies \\vec{AO}$.</li>\n                <li><strong>Oublier de préciser clairement le système isolé</strong> : le jury attend toujours « On isole le solide $S$ » avant le bilan des forces.</li>\n                <li><strong>Ajouter le moment en $O$ avec le bras de levier de mauvais signe :</strong> vérifie toujours que $\\vec{M}_O$ et $\\vec{AO}\\wedge\\vec{R}$ tournent dans le même sens quand la force pousse du même côté !</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (Q18 E1 2025 — Agitateur de méthaniseur) :</strong> On connaît au centre $O$ d'une pale la force de traînée $\\vec{F} = K\\left(a^2 h + \\frac{h^3}{12}\\right)\\vec{x}_1$ et le moment $\\vec{M}_O = -K\\frac{a h^3}{6}\\vec{z}_0$ (avec $K = \\frac{1}{2}\\rho C_x L \\dot{\\theta}^2$). Sachant que $\\vec{AO} = a\\,\\vec{y}_1$, calculer le moment total en $A$ (sur l'axe de rotation) puis le couple résistant $C_r$ des 4 pales.</p>\n              <p><strong>1. Formule de transport (Babar) :</strong> $\\vec{M}_A = \\vec{M}_O + \\vec{AO}\\wedge\\vec{F}$.</p>\n              <p><strong>2. Calcul du produit vectoriel :</strong> $\\vec{AO}\\wedge\\vec{F} = (a\\vec{y}_1)\\wedge\\left[K\\left(a^2 h + \\frac{h^3}{12}\\right)\\vec{x}_1\\right] = -K\\left(a^3 h + \\frac{a h^3}{12}\\right)\\vec{z}_0$ (car $\\vec{y}_1\\wedge\\vec{x}_1 = -\\vec{z}_0$).</p>\n              <p><strong>3. Addition des deux moments (même signe !) :</strong>\n              $$\\vec{M}_A = -K\\left(\\frac{a h^3}{6} + a^3 h + \\frac{a h^3}{12}\\right)\\vec{z}_0 = -K\\left(a^3 h + \\frac{a h^3}{4}\\right)\\vec{z}_0$$</p>\n              <p><strong>4. Pour les 4 pales :</strong> $C_r = 4|\\vec{M}_A\\cdot\\vec{z}_0| = 4\\times \\frac{1}{2}\\rho C_x L \\dot{\\theta}^2\\left(a^3 h + \\frac{a h^3}{4}\\right) = \\mathbf{2\\rho C_x L\\dot{\\theta}^2\\left(a^3 h + \\frac{a h^3}{4}\\right)}$.</p>\n            "
    },
    {
      "id": "meca_f3",
      "shortTitle": "F3. Inertie & PFD",
      "title": "Fiche 3 — Moments d'inertie & Principe Fondamental de la Dynamique (PFD)",
      "criticite": "Indispensable",
      "readTime": "14 min",
      "annales": "E1 2026 (Q10 PFD passager, Q11 inertie, DR1 PFD rotation)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Moment d'inertie $J_\\Delta$ ($\\text{kg}\\cdot\\text{m}^2$) :</strong> c'est la « paresse à tourner ». Plus la masse est loin de l'axe, plus $J_\\Delta$ est énorme (en $R^2$ !).</li>\n                <li><strong>Inerties à connaître :</strong> Cylindre plein $\\frac{1}{2}mR^2$ &nbsp;|&nbsp; Cylindre creux $m\\frac{R^2+r^2}{2}$ &nbsp;|&nbsp; Masse ponctuelle $mR^2$ &nbsp;|&nbsp; <strong>Huygens :</strong> $J_\\Delta = J_G + m d^2$.</li>\n                <li><strong>PFD en translation :</strong> $\\displaystyle\\sum \\vec{F}_{\\text{ext}\\to S} = m\\,\\vec{\\Gamma}_{G/R_0}$ (dans un repère galiléen $R_0$).</li>\n                <li><strong>PFD en rotation autour d'un axe fixe $\\Delta$ :</strong> $\\displaystyle\\sum M_{\\Delta,\\text{ext}\\to S} = J_\\Delta \\cdot \\dot{\\omega}$ (ou $C_{\\text{moteur}} - C_{\\text{résistant}} = J_\\Delta\\,\\ddot{\\theta}$).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Comprendre le moment d'inertie J en un coup d'œil",
          "html": "\n                      <p>En ligne droite, la résistance à l'accélération est simplement la <strong>masse $m$</strong> (en $\\text{kg}$). En rotation, la masse ne suffit pas : il est beaucoup plus difficile de faire tourner un haltère tenu à bout de bras que collé contre soi. C'est ce que mesure le <strong>moment d'inertie $J_\\Delta = \\int r^2\\,dm$</strong> (en $\\text{kg}\\cdot\\text{m}^2$) :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 155\" width=\"440\" height=\"148\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- 1. Cylindre plein -->\n    <rect x=\"6\" y=\"10\" width=\"106\" height=\"135\" rx=\"8\" fill=\"rgba(37,99,235,0.05)\" stroke=\"#cbd5e1\"/>\n    <circle cx=\"59\" cy=\"62\" r=\"30\" fill=\"rgba(37,99,235,0.22)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <circle cx=\"59\" cy=\"62\" r=\"3\" fill=\"#dc2626\"/>\n    <line x1=\"59\" y1=\"62\" x2=\"89\" y2=\"62\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n    <text x=\"74\" y=\"57\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\">R</text>\n    <text x=\"59\" y=\"110\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\">Cylindre plein</text>\n    <text x=\"59\" y=\"128\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">J = ½ m·R²</text>\n\n    <!-- 2. Cylindre creux -->\n    <rect x=\"120\" y=\"10\" width=\"106\" height=\"135\" rx=\"8\" fill=\"rgba(22,163,74,0.05)\" stroke=\"#cbd5e1\"/>\n    <circle cx=\"173\" cy=\"62\" r=\"30\" fill=\"rgba(22,163,74,0.22)\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <circle cx=\"173\" cy=\"62\" r=\"16\" fill=\"#ffffff\" stroke=\"#16a34a\" stroke-width=\"1.8\"/>\n    <circle cx=\"173\" cy=\"62\" r=\"3\" fill=\"#dc2626\"/>\n    <text x=\"173\" y=\"110\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\">Cylindre creux</text>\n    <text x=\"173\" y=\"128\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#16a34a\">J = m(R²+r²)/2</text>\n\n    <!-- 3. Masse ponctuelle -->\n    <rect x=\"234\" y=\"10\" width=\"106\" height=\"135\" rx=\"8\" fill=\"rgba(245,158,11,0.06)\" stroke=\"#cbd5e1\"/>\n    <circle cx=\"264\" cy=\"62\" r=\"3.5\" fill=\"#dc2626\"/>\n    <line x1=\"264\" y1=\"62\" x2=\"314\" y2=\"62\" stroke=\"#64748b\" stroke-width=\"2\"/>\n    <circle cx=\"314\" cy=\"62\" r=\"9\" fill=\"#f59e0b\" stroke=\"#b45309\" stroke-width=\"1.8\"/>\n    <text x=\"289\" y=\"55\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\">R</text>\n    <text x=\"287\" y=\"110\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\">Masse à distance R</text>\n    <text x=\"287\" y=\"128\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#d97706\">J = m·R²</text>\n\n    <!-- 4. Huygens -->\n    <rect x=\"348\" y=\"10\" width=\"106\" height=\"135\" rx=\"8\" fill=\"rgba(220,38,38,0.05)\" stroke=\"#dc2626\"/>\n    <line x1=\"368\" y1=\"26\" x2=\"368\" y2=\"92\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"4,2\"/>\n    <line x1=\"414\" y1=\"26\" x2=\"414\" y2=\"92\" stroke=\"#2563eb\" stroke-width=\"1.5\" stroke-dasharray=\"3,2\"/>\n    <circle cx=\"414\" cy=\"60\" r=\"16\" fill=\"rgba(37,99,235,0.16)\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <text x=\"414\" y=\"64\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#1e3a8a\">G</text>\n    <line x1=\"368\" y1=\"60\" x2=\"414\" y2=\"60\" stroke=\"#0f172a\" stroke-width=\"1.5\"/>\n    <text x=\"391\" y=\"54\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\">d</text>\n    <text x=\"401\" y=\"110\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">Huygens (décalé)</text>\n    <text x=\"401\" y=\"128\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">J_Δ = J_G + m·d²</text>\n  </svg>\n  <div class=\"svg-caption\">Plus la matière est éloignée de l'axe de rotation, plus le moment d'inertie J (en kg·m²) est grand (facteur R² !).</div>\n</div>\n\n                      <p><strong>Additivité :</strong> l'inertie totale d'un ensemble de pièces solidaires tournant autour du même axe $\\Delta$ est tout simplement la <strong>somme des inerties</strong> : $J_{\\text{total}} = J_1 + J_2 + \\dots$ (ex. $J_{eq} = J_{eq1} + J_{eq2}$ en E1 2026).</p>\n                    "
        },
        {
          "heading": "2. Le PFD en translation et en rotation : la même logique !",
          "html": "\n                      <p>Le PFD est simplement la généralisation du PFS quand le système accélère (au lieu de $= 0$, on écrit $= m\\vec{\\Gamma}$ ou $= J\\dot{\\omega}$) :</p>\n                      <table class=\"data-table\">\n                        <thead><tr><th>Mouvement</th><th>Équation du PFD</th><th>Signification concrète</th></tr></thead>\n                        <tbody>\n                          <tr><td><strong>Translation</strong></td><td>$\\sum \\vec{F}_{\\text{ext}} = m\\,\\vec{\\Gamma}_G$</td><td>Force nette ($\\text{N}$) $=$ Masse ($\\text{kg}$) $\\times$ Accélération ($\\text{m/s}^2$)</td></tr>\n                          <tr><td><strong>Rotation (axe fixe $\\Delta$)</strong></td><td>$\\sum M_{\\Delta,\\text{ext}} = J_\\Delta\\,\\dot{\\omega}$</td><td>Couple net ($\\text{N}\\cdot\\text{m}$) $=$ Inertie ($\\text{kg}\\cdot\\text{m}^2$) $\\times$ Accél. angulaire ($\\text{rad/s}^2$)</td></tr>\n                        </tbody>\n                      </table>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 440 175\" width=\"425\" height=\"168\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"pArrR\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"pArrB\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#2563eb\"/></marker>\n      <marker id=\"pArrG\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#16a34a\"/></marker>\n    </defs>\n    <!-- Siège incliné de 16.5° -->\n    <line x1=\"120\" y1=\"140\" x2=\"152\" y2=\"32\" stroke=\"#475569\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n    <line x1=\"56\" y1=\"140\" x2=\"120\" y2=\"140\" stroke=\"#475569\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n    <!-- Centre de gravité G -->\n    <circle cx=\"112\" cy=\"96\" r=\"6\" fill=\"#2563eb\"/>\n    <text x=\"95\" y=\"92\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">G</text>\n    <!-- Axes xp et zp -->\n    <line x1=\"112\" y1=\"96\" x2=\"195\" y2=\"120\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#pArrB)\"/>\n    <text x=\"198\" y=\"128\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">xₚ (ventre-dos)</text>\n    <line x1=\"112\" y1=\"96\" x2=\"136\" y2=\"24\" stroke=\"#0284c7\" stroke-width=\"2\" marker-end=\"url(#pArrB)\"/>\n    <text x=\"142\" y=\"28\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0284c7\">zₚ</text>\n    <!-- Force centripète résultante -->\n    <line x1=\"112\" y1=\"96\" x2=\"36\" y2=\"96\" stroke=\"#dc2626\" stroke-width=\"3.2\" marker-end=\"url(#pArrR)\"/>\n    <text x=\"20\" y=\"84\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">m·Γ_n</text>\n    <!-- Poids -->\n    <line x1=\"112\" y1=\"96\" x2=\"112\" y2=\"154\" stroke=\"#16a34a\" stroke-width=\"2.2\" marker-end=\"url(#pArrG)\"/>\n    <text x=\"118\" y=\"160\" font-size=\"11\" font-weight=\"bold\" fill=\"#16a34a\">P = m·g</text>\n\n    <!-- Encart PFD -->\n    <rect x=\"242\" y=\"16\" width=\"190\" height=\"142\" rx=\"8\" fill=\"rgba(37,99,235,0.05)\" stroke=\"#cbd5e1\"/>\n    <text x=\"337\" y=\"36\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">PFD = ΣF_ext = m·Γ</text>\n    <text x=\"252\" y=\"60\" font-size=\"10.5\" fill=\"#334155\">• Sur xₚ : F_x = −m·Rθ̇²cosα</text>\n    <text x=\"258\" y=\"75\" font-size=\"9.5\" fill=\"#16a34a\">→ plaque au dossier (3g)</text>\n    <text x=\"252\" y=\"96\" font-size=\"10.5\" fill=\"#334155\">• Sur y₁ : F_y = +m·Rθ̈</text>\n    <text x=\"258\" y=\"111\" font-size=\"9.5\" fill=\"#d97706\">→ effort latéral (&lt; 0,1mg)</text>\n    <text x=\"252\" y=\"132\" font-size=\"10.5\" fill=\"#334155\">• Sur zₚ : F_z = −m·Rθ̇²sinα</text>\n    <text x=\"258\" y=\"147\" font-size=\"9.5\" fill=\"#2563eb\">→ maintient dans le siège</text>\n  </svg>\n  <div class=\"svg-caption\">Application du PFD sur le passager (Q10 E1 2026) : les signes confirment l'absence de décollement.</div>\n</div>\n"
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Confondre moment d'inertie dynamique $J$ ($\\text{kg}\\cdot\\text{m}^2$) et moment quadratique RDM $I_G$ ($\\text{m}^4$) :</strong> le premier sert en dynamique (PFD/TEC), le second en RDM (flexion/flambement).</li>\n                <li><strong>Oublier le poids ou un couple résistant dans le BAME</strong> avant d'appliquer le PFD. (Astuce : pour un axe de rotation <em>vertical</em> comme le LuneXplorer, le poids est parallèle à l'axe $\\Delta$, donc son moment autour de $\\Delta$ est nul !)</li>\n                <li><strong>Mettre la force centrifuge dans le bilan des forces en repère galiléen :</strong> dans un repère fixe $R_0$, la force centrifuge n'existe pas — c'est le siège qui pousse le passager vers le centre ($-mR\\dot{\\theta}^2\\vec{x}_1$).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (DR1 E1 2026 — Évaluation Terminale SI LuneXplorer) :</strong> L'ensemble tournant $S = S_1 + S_2$ autour de l'axe vertical $\\Delta$ a une inertie totale $J_{eq} = 363\\,300\\text{ kg}\\cdot\\text{m}^2$ et doit accélérer à $\\dot{\\omega}_{\\text{colonne}} = 0{,}144\\text{ rad/s}^2$ (liaisons parfaites). Déterminer le couple à fournir au plateau $C_{\\text{colonne}}$.</p>\n              <p><strong>1. Isolement & Hypothèses :</strong> On isole $S = S_1 + S_2$, solide en rotation autour de l'axe fixe vertical $\\Delta$ dans le repère galiléen $R_0$. Liaisons parfaites.</p>\n              <p><strong>2. BAME autour de $\\Delta$ :</strong> Poids (parallèle à $\\Delta \\implies M_\\Delta(\\vec{P}) = 0$), actions de liaison pivot (parfaites $\\implies M_\\Delta = 0$), couple moteur transmis $C_{\\text{colonne}}$.</p>\n              <p><strong>3. PFD en rotation autour de $\\Delta$ :</strong> $\\sum M_{\\Delta,\\text{ext}} = J_{eq}\\cdot\\dot{\\omega}_{\\text{colonne}} \\implies C_{\\text{colonne}} = J_{eq}\\cdot\\dot{\\omega}_{\\text{colonne}}$.</p>\n              <p><strong>4. Application numérique :</strong> $C_{\\text{colonne}} = 363\\,300 \\times 0{,}144 = \\mathbf{52\\,315\\text{ N}\\cdot\\text{m} \\approx 52{,}3\\text{ kN}\\cdot\\text{m}}$.</p>\n            "
    },
    {
      "id": "meca_f4",
      "shortTitle": "F4. Énergétique & TEC",
      "title": "Fiche 4 — Énergie cinétique, Inertie équivalente & TEC",
      "criticite": "Indispensable",
      "readTime": "14 min",
      "annales": "E1 2026 (Q12–Q13 LuneXplorer), E1 2025 (Q19 agitateur), E1 2022–2024",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Énergie cinétique ($E_c$ en Joules) :</strong>\n                  $$\\text{Translation : } E_c = \\frac{1}{2} m V^2 \\qquad | \\qquad \\text{Rotation : } E_c = \\frac{1}{2} J_\\Delta \\omega^2$$\n                </li>\n                <li><strong>Théorème de l'Énergie Cinétique (TEC) :</strong> $\\mathbf{\\dfrac{dE_c}{dt} = \\sum P_{\\text{ext}} + \\sum P_{\\text{int}}}$ (et pour des liaisons parfaites, $P_{\\text{int}} = 0$ !).</li>\n                <li><strong>Puissance mécanique :</strong> $P = \\vec{F}\\cdot\\vec{V}$ (translation) &nbsp;|&nbsp; $P = C\\cdot\\omega$ (rotation). Positif si moteur, négatif si résistant.</li>\n                <li><strong>Inertie équivalente ramenée à un arbre (vitesse $\\omega_1$) :</strong> on écrit $E_{c,\\text{total}} = \\frac{1}{2}J_{eq}\\omega_1^2$, d'où :\n                  $$J_{eq} = J_1 + J_2\\left(\\frac{\\omega_2}{\\omega_1}\\right)^2 + m\\left(\\frac{V}{\\omega_1}\\right)^2$$\n                </li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Pourquoi le TEC est l'outil préféré des sujets d'Agrégation ?",
          "html": "\n                      <p>Quand un système comporte un moteur, un réducteur, un arbre et une charge, appliquer le PFD pièce par pièce oblige à calculer toutes les forces internes entre dents d'engrenages. Avec le <strong>TEC</strong>, on isole <strong>tout le système d'un seul bloc</strong> : les liaisons parfaites ne consomment aucune puissance ($P_{\\text{int}} = 0$), et on obtient l'équation du couple moteur en 3 lignes !</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 155\" width=\"440\" height=\"148\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"tArrG\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#16a34a\"/></marker>\n      <marker id=\"tArrR\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#dc2626\"/></marker>\n    </defs>\n    <!-- Flèche puissance motrice -->\n    <rect x=\"8\" y=\"38\" width=\"112\" height=\"58\" rx=\"8\" fill=\"rgba(22,163,74,0.12)\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <text x=\"64\" y=\"61\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#166534\">+ P_motrice</text>\n    <text x=\"64\" y=\"79\" text-anchor=\"middle\" font-size=\"10\" fill=\"#166534\">C_m · ω_m (&gt; 0)</text>\n    <line x1=\"120\" y1=\"67\" x2=\"152\" y2=\"67\" stroke=\"#16a34a\" stroke-width=\"3\" marker-end=\"url(#tArrG)\"/>\n\n    <!-- Système isolé -->\n    <rect x=\"155\" y=\"18\" width=\"150\" height=\"98\" rx=\"12\" fill=\"rgba(37,99,235,0.08)\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n    <text x=\"230\" y=\"42\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#1e3a8a\">Système Σ</text>\n    <text x=\"230\" y=\"64\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">Ec = ½ J_eq · ω²</text>\n    <text x=\"230\" y=\"84\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">dEc/dt = J_eq · ω̇ · ω</text>\n    <text x=\"230\" y=\"104\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#16a34a\">Liaisons parfaites : P_int = 0</text>\n\n    <!-- Flèche puissance résistante -->\n    <line x1=\"305\" y1=\"67\" x2=\"337\" y2=\"67\" stroke=\"#dc2626\" stroke-width=\"3\" marker-end=\"url(#tArrR)\"/>\n    <rect x=\"340\" y=\"38\" width=\"112\" height=\"58\" rx=\"8\" fill=\"rgba(220,38,38,0.10)\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n    <text x=\"396\" y=\"61\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#991b1b\">− P_résistante</text>\n    <text x=\"396\" y=\"79\" text-anchor=\"middle\" font-size=\"10\" fill=\"#991b1b\">−C_r · ω (&lt; 0)</text>\n\n    <!-- Équation bilan bas -->\n    <text x=\"230\" y=\"140\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">TEC :  J_eq · ω̇ · ω  =  P_motrice  −  P_résistante  (on simplifie par ω !)</text>\n  </svg>\n  <div class=\"svg-caption\">Le TEC est un bilan de puissances : si P_motrice &gt; P_résistante, le système accélère (dEc/dt &gt; 0).</div>\n</div>\n"
        },
        {
          "heading": "2. Calculer une inertie équivalente sans se tromper",
          "html": "\n                      <p>Si un moteur tourne à $\\omega_m$ et entraîne un plateau qui tourne $100$ fois moins vite ($\\omega_s = \\omega_m / 100$), le plateau « paraît » beaucoup plus léger vu du moteur ! Pour trouver l'inertie équivalente ramenée sur l'arbre moteur, écris simplement la somme des énergies cinétiques :</p>\n                      $$E_{c,\\text{tot}} = \\frac{1}{2} J_m \\omega_m^2 + \\frac{1}{2} J_s \\omega_s^2 = \\frac{1}{2} \\underbrace{\\left[ J_m + J_s \\left(\\frac{\\omega_s}{\\omega_m}\\right)^2 \\right]}_{J_{eq,\\text{moteur}}} \\omega_m^2$$\n                      <p><strong>Conséquence géniale :</strong> grâce au carré du rapport de réduction, une inertie énorme $J_s$ vue à travers un réducteur $i = 100$ est divisée par $100^2 = 10\\,000$ sur l'arbre moteur !</p>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Oublier le signe MOINS devant la puissance résistante</strong> ($-C_r\\cdot\\omega$) ou devant le poids qui monte ($-mgV$).</li>\n                <li><strong>Oublier que $\\dfrac{d}{dt}\\left(\\frac{1}{2}J\\omega^2\\right) = J\\dot{\\omega}\\omega$</strong> (puis simplifier par $\\omega \\neq 0$ des deux côtés de l'équation !).</li>\n                <li><strong>Oublier le rendement $\\eta_r$ du réducteur dans le TEC</strong> : si le réducteur n'est pas parfait, la puissance fournie en sortie de réducteur vaut $P_e = \\eta_r \\cdot C_m \\cdot \\omega_m$ (comme en Q19 E1 2025).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (Q19 E1 2025 — Agitateur de méthaniseur) :</strong> On donne l'inertie équivalente $J_{eq}$ ramenée sur l'arbre de brassage (vitesse $\\dot{\\theta}$), le couple résistant du digestat $C_r$, le rapport de transmission $i_{\\text{eff}} = \\omega_m / \\dot{\\theta} = 100{,}8$ et le rendement réducteur $\\eta_r = 0{,}933$. Exprimer $C_m$ par le TEC.</p>\n              <p><strong>1. Isolement & Énergie cinétique :</strong> On isole l'ensemble en mouvement $\\Sigma$. $E_c = \\frac{1}{2}J_{eq}\\dot{\\theta}^2 \\implies \\dfrac{dE_c}{dt} = J_{eq}\\ddot{\\theta}\\dot{\\theta}$.</p>\n              <p><strong>2. Bilan des puissances :</strong> Liaisons parfaites hors réducteur ($P_{\\text{int}} = 0$). Puissance motrice disponible sur l'arbre de brassage : $P_e = \\eta_r C_m \\omega_m = \\eta_r i_{\\text{eff}} C_m \\dot{\\theta}$. Puissance résistante : $P_r = -C_r\\dot{\\theta}$.</p>\n              <p><strong>3. Application du TEC :</strong>\n              $$J_{eq}\\ddot{\\theta}\\dot{\\theta} = \\eta_r i_{\\text{eff}} C_m \\dot{\\theta} - C_r \\dot{\\theta}$$</p>\n              <p><strong>4. Simplification par $\\dot{\\theta} \\neq 0$ :</strong> $\\mathbf{C_m = \\dfrac{J_{eq}\\ddot{\\theta} + C_r}{\\eta_r \\cdot i_{\\text{eff}}}}$ (en régime permanent $\\ddot{\\theta} = 0$, on retrouve simplement $C_m = \\dfrac{C_r}{\\eta_r \\cdot i_{\\text{eff}}}$).</p>\n            "
    },
    {
      "id": "meca_f5",
      "shortTitle": "F5. Chaînes de puissance",
      "title": "Fiche 5 — Chaînes de puissance, Réducteurs, Rendements & Moteurs en parallèle",
      "criticite": "Indispensable",
      "readTime": "12 min",
      "annales": "E1 2026 (Q14 — 5/6 moteurs), E1 2025 (Q13–Q14 Prémix), E1 2022–2024",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Rendement $\\eta$ (toujours $\\le 1$) :</strong> $\\eta = \\dfrac{P_{\\text{sortie}}}{P_{\\text{entrée}}} = \\dfrac{P_{\\text{utile}}}{P_{\\text{absorbée}}}$. En série, les rendements se <strong>multiplient</strong> : $\\eta_{\\text{global}} = \\eta_1 \\cdot \\eta_2 \\cdot \\eta_3$.</li>\n                <li><strong>Règle anti-erreur sur le rapport de réduction :</strong> peu importe si le sujet appelle le rapport $r < 1$ ou $i > 1$, un réducteur fait TOUJOURS tourner le moteur <strong>plus vite</strong> que la charge ($\\omega_m > \\omega_s$) avec un couple <strong>plus petit</strong> ($C_m < C_s$).</li>\n                <li><strong>Remonter vers le moteur :</strong> on <strong>divise</strong> par le rendement ($P_m = P_s / \\eta$) et on divise par le nombre de moteurs $n_{\\text{mot}}$ s'ils travaillent en parallèle !</li>\n                <li><strong>Relation puissance-couple :</strong> $P = C\\cdot\\omega \\iff C = \\dfrac{P}{\\omega}$ (avec $\\omega$ en $\\text{rad/s}$ !).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Lire une chaîne de puissance dans les deux sens",
          "html": "\n                      <p>Dans un sujet de concours, tu connais presque toujours le besoin à la fin (la charge utile $P_u, C_s, \\omega_s$) et on te demande de <strong>dimensionner le moteur au début</strong>. Comme chaque élément perd un peu d'énergie par frottement, le moteur doit toujours fournir <em>plus</em> de puissance que ce qui arrive à la charge :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 165\" width=\"440\" height=\"158\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"cArrB\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#2563eb\"/></marker>\n      <marker id=\"cArrR\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#dc2626\"/></marker>\n    </defs>\n    <!-- Blocs -->\n    <rect x=\"10\" y=\"32\" width=\"102\" height=\"58\" rx=\"8\" fill=\"rgba(37,99,235,0.12)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <text x=\"61\" y=\"55\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#1e3a8a\">Moteur</text>\n    <text x=\"61\" y=\"74\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">η_m • P_m</text>\n\n    <line x1=\"112\" y1=\"61\" x2=\"152\" y2=\"61\" stroke=\"#2563eb\" stroke-width=\"2.5\" marker-end=\"url(#cArrB)\"/>\n    <text x=\"132\" y=\"51\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#2563eb\">ω_m, C_m</text>\n\n    <rect x=\"155\" y=\"32\" width=\"132\" height=\"58\" rx=\"8\" fill=\"rgba(245,158,11,0.12)\" stroke=\"#d97706\" stroke-width=\"2\"/>\n    <text x=\"221\" y=\"54\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#b45309\">Réducteur</text>\n    <text x=\"221\" y=\"73\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">r = ω_s/ω_m &lt; 1 • η_r</text>\n\n    <line x1=\"287\" y1=\"61\" x2=\"328\" y2=\"61\" stroke=\"#2563eb\" stroke-width=\"2.5\" marker-end=\"url(#cArrB)\"/>\n    <text x=\"307\" y=\"51\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#2563eb\">ω_s, C_s</text>\n\n    <rect x=\"331\" y=\"32\" width=\"118\" height=\"58\" rx=\"8\" fill=\"rgba(22,163,74,0.12)\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <text x=\"390\" y=\"55\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#166534\">Charge utile</text>\n    <text x=\"390\" y=\"74\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">P_u = C_s · ω_s</text>\n\n    <!-- Flèche sens inverse (dimensionnement) -->\n    <line x1=\"385\" y1=\"114\" x2=\"72\" y2=\"114\" stroke=\"#dc2626\" stroke-width=\"2.5\" stroke-dasharray=\"5,3\" marker-end=\"url(#cArrR)\"/>\n    <text x=\"230\" y=\"107\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">Dimensionnement (on remonte de la charge vers le moteur : on DIVISE par η !)</text>\n    <text x=\"230\" y=\"138\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">P_m = P_u / η_r   •   ω_m &gt; ω_s (moteur vite)   •   C_m &lt; C_s (couple réduit)</text>\n  </svg>\n  <div class=\"svg-caption\">Dans un réducteur, la vitesse diminue mais le couple augmente. Pour dimensionner le moteur, on remonte en divisant par les rendements.</div>\n</div>\n\n                      <p><strong>Double vérification d'ordre de grandeur (systématique en copie !) :</strong></p>\n                      <ul>\n                        <li>Est-ce que $P_{\\text{moteur}} > P_{\\text{sortie}}$ ? Si non, tu as multiplié par $\\eta$ au lieu de diviser !</li>\n                        <li>Est-ce que $C_{\\text{moteur}} < C_{\\text{charge}}$ ? Si non, tu as inversé le rapport de réduction !</li>\n                      </ul>\n                    "
        },
        {
          "heading": "2. Cas fréquents : réducteurs en série et moteurs en parallèle",
          "html": "\n                      <ul>\n                        <li><strong>Deux étages de réduction en série (ex. LuneXplorer E1 2026) :</strong> un réducteur à engrenages ($i_1 = 1/12{,}88$) suivi d'une roue de friction sur disque ($i_2 = D_{\\text{roue}}/D_{\\text{disque}} = 500/4000 = 1/8$). Les rapports se <strong>multiplient</strong> : $i_{\\text{tot}} = i_1 \\times i_2 = \\dfrac{1}{12{,}88 \\times 8} \\approx 0{,}0097$ (soit un facteur $103$).</li>\n                        <li><strong>$N$ moteurs identiques en parallèle (ex. 5 moteurs en mode dégradé 2g en E1 2026) :</strong> la puissance totale de la colonne se partage équitablement entre les $N$ chaînes, donc $P_{\\text{roue}} = \\dfrac{P_{\\text{colonne}}}{N \\cdot \\eta_{\\text{roue}}}$.</li>\n                        <li><strong>Énergie consommée sur l'année (E1 2025) :</strong> $E_{\\text{an}}\\text{ [kWh]} = P_{\\text{abs}}\\text{ [kW]} \\times \\text{taux de marche} \\times 24 \\times 365$.</li>\n                      </ul>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Multiplier par $\\eta$ au lieu de diviser</strong> quand on remonte de la charge vers le moteur : erreur classique qui sous-dimensionne le moteur !</li>\n                <li><strong>Se tromper de sens dans le rapport de réduction $i$ :</strong> un sujet écrit $i = 0{,}0097$ ($\\omega_s/\\omega_m < 1$, E1 2026) et l'autre $i_{\\text{eff}} = 100{,}8$ ($\\omega_m/\\omega_s > 1$, E1 2025). Vérifie TOUJOURS physiquement que $\\omega_m > \\omega_s$ !</li>\n                <li><strong>Oublier le rendement du moteur lui-même</strong> quand on demande la puissance électrique <em>absorbée</em> ($P_{\\text{abs}} = P_{\\text{utile moteur}} / \\eta_{\\text{moteur}}$).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (Q14 E1 2026 — Scénario 2g avec 5 moteurs) :</strong> La colonne demande $P_{\\text{colonne}} = 81\\,700\\text{ W}$ à $\\omega_{\\text{colonne}} = 1{,}73\\text{ rad/s}$. 5 groupes motoréducteurs identiques entraînent le disque par friction ($\\eta_{\\text{roue}} = 0{,}98$, $\\eta_{\\text{red}} = 0{,}975$, rapport global $i_{\\text{tot}} = \\omega_{\\text{colonne}}/\\omega_{\\text{mot}} = 0{,}0097$). Calculer $P_{\\text{moteur}}$ et $C_{\\text{moteur}}$.</p>\n              <p><strong>1. Puissance par roue de friction :</strong> $P_{\\text{roue}} = \\dfrac{P_{\\text{colonne}}}{5 \\times \\eta_{\\text{roue}}} = \\dfrac{81\\,700}{5 \\times 0{,}98} = 16\\,673\\text{ W}$.</p>\n              <p><strong>2. Puissance utile par moteur :</strong> $P_{\\text{moteur}} = \\dfrac{P_{\\text{roue}}}{\\eta_{\\text{red}}} = \\dfrac{16\\,673}{0{,}975} = \\mathbf{17\\,101\\text{ W} \\approx 17{,}1\\text{ kW}}$.</p>\n              <p><strong>3. Vitesse & Couple moteur :</strong> $\\omega_{\\text{mot}} = \\dfrac{\\omega_{\\text{colonne}}}{i_{\\text{tot}}} = \\dfrac{1{,}73}{0{,}0097} \\approx 178{,}4\\text{ rad/s}$, d'où :\n              $$C_{\\text{moteur}} = \\frac{P_{\\text{moteur}}}{\\omega_{\\text{mot}}} = \\frac{17\\,101}{178{,}4} \\approx \\mathbf{95{,}9\\text{ N}\\cdot\\text{m}}$$</p>\n              <p><strong>4. Conclusion :</strong> En service continu S1 ($13{,}5\\text{ kW}$), le moteur est trop faible ($17{,}1 > 13{,}5\\text{ kW}$) ; il faudra vérifier le fonctionnement intermittent S6 !</p>\n            "
    },
    {
      "id": "meca_f6",
      "shortTitle": "F6. Frottement (Coulomb) & Arc-boutement",
      "title": "Fiche 6 — Frottement sec (Lois de Coulomb), Cône de frottement & Irréversibilité",
      "criticite": "Fréquent",
      "readTime": "13 min",
      "annales": "E1 2023–2026 (Roues de friction, freins, vérins vis-écrou, adhérence)",
      "essentials": `
        <ul style="margin:0;padding-left:18px;">
          <li><strong>Décomposition de l'action de contact $\\vec{R}_{1\\to 2}$ :</strong> $\\vec{R} = \\vec{N} + \\vec{T}$ (composante normale $\\vec{N}$ perpendiculaire au contact, composante tangentielle $\\vec{T}$ dans le plan tangent).</li>
          <li><strong>Lois de Coulomb (coefficient de frottement $f = \\tan\\varphi$, où $\\varphi$ est l'angle de frottement) :</strong>
            <ul>
              <li><strong>Adhérence ($\\vec{V}_g = \\vec{0}$, pas de glissement) :</strong> $\\mathbf{\\|\\vec{T}\\| \\le f \\cdot \\|\\vec{N}\\|}$ (le vecteur $\\vec{R}$ reste à l'<strong>intérieur</strong> du cône de frottement).</li>
              <li><strong>Glissement ($\\vec{V}_g \\neq \\vec{0}$) :</strong> $\\mathbf{\\|\\vec{T}\\| = f \\cdot \\|\\vec{N}\\|}$ et $\\vec{T}$ est <strong>opposé au sens de la vitesse de glissement</strong> ($\\vec{T} \\cdot \\vec{V}_g < 0$, donc puissance dissipée en chaleur !).</li>
            </ul>
          </li>
          <li><strong>Irréversibilité d'un système vis-écrou (angle d'hélice $\\alpha$, frottement $\\varphi$) :</strong> si $\\mathbf{\\alpha < \\varphi}$ (soit $\\tan\\alpha < f$), le système est <strong>irréversible</strong> (la charge ne peut pas redescendre toute seule quand on coupe le moteur — sécurité intrinsèque !).</li>
        </ul>
      `,
      "sections": [
        {
          "heading": "1. Le cône de frottement : visualiser adhérence vs glissement",
          "html": `
            <p>Imagine un bloc posé sur une table rugueuse. Si tu pousses doucement horizontalement, il ne bouge pas : la table répond par une force tangentielle $T$ qui équilibre ta poussée, tant que l'effort résultant $\\vec{R}$ reste dans le <strong>cône de frottement</strong> de demi-angle au sommet $\\varphi = \\arctan(f)$ :</p>
            <div class="svg-figure">
              <svg viewBox="0 0 460 165" width="440" height="158" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <marker id="fArrB" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#2563eb"/></marker>
                  <marker id="fArrR" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#dc2626"/></marker>
                  <marker id="fArrG" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 Z" fill="#16a34a"/></marker>
                </defs>
                <!-- Sol -->
                <line x1="20" y1="138" x2="215" y2="138" stroke="#0f172a" stroke-width="3"/>
                <!-- Cône de frottement -->
                <polygon points="118,138 66,34 170,34" fill="rgba(22,163,74,0.12)" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="4,3"/>
                <line x1="118" y1="138" x2="118" y2="28" stroke="#2563eb" stroke-width="2.4" marker-end="url(#fArrB)"/>
                <text x="124" y="34" font-size="11" font-weight="bold" fill="#2563eb">N (normale)</text>
                <!-- Vecteur R sur le bord du cône -->
                <line x1="118" y1="138" x2="164" y2="46" stroke="#dc2626" stroke-width="2.8" marker-end="url(#fArrR)"/>
                <text x="172" y="54" font-size="11" font-weight="bold" fill="#dc2626">R (glissement)</text>
                <!-- Composante T -->
                <line x1="118" y1="138" x2="164" y2="138" stroke="#d97706" stroke-width="3"/>
                <text x="142" y="153" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#b45309">T = f·N</text>
                <text x="134" y="88" font-size="11" font-weight="bold" fill="#166534">φ</text>
                <text x="118" y="18" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#166534">Cône d'adhérence (tan φ = f)</text>

                <!-- Encart droite -->
                <rect x="234" y="12" width=\"220\" height="142" rx="8" fill="rgba(37,99,235,0.05)" stroke="#cbd5e1"/>
                <text x="344" y="32" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">Lois de Coulomb (en 2 cas)</text>
                <text x="244" y="56" font-size="10.5" font-weight="bold" fill="#16a34a">1. Adhérence (V_g = 0) :</text>
                <text x="244" y="72" font-size="10" fill="#334155">‖T‖ ≤ f · ‖N‖  (R dans le cône)</text>
                <text x="244" y="96" font-size="10.5" font-weight="bold" fill="#dc2626">2. Glissement (V_g ≠ 0) :</text>
                <text x="244" y="112" font-size="10" fill="#334155">‖T‖ = f · ‖N‖  (R sur le bord)</text>
                <text x="244" y="128" font-size="10" fill="#dc2626">T opposé à V_g (dissipe chaleur)</text>
                <text x="344" y="146" text-anchor="middle" font-size="9.5" fill="#64748b">Ex : acier/acier sec f ≈ 0,15 à 0,20</text>
              </svg>
              <div class="svg-caption">Tant que R reste dans le cône vert, il y a adhérence. Dès que R touche le bord, le solide glisse (T = f·N).</div>
            </div>
          `
        },
        {
          "heading": "2. Arc-boutement & Rendement d'un système vis-écrou",
          "html": `
            <ul>
              <li><strong>Arc-boutement (blocage géométrique) :</strong> dans un tiroir ou un coulisseau trop court poussé de travers (excentration $e$), le frottement bloque le mouvement <em>quelle que soit la force appliquée</em> dès que $e > \\dfrac{L}{2f}$ (solution : allonger le guidage $L$ ou réduire $f$ avec des billes/téflon).</li>
              <li><strong>Rendement d'un vis-écrou en montée :</strong> $\\eta = \\dfrac{\\tan\\alpha}{\\tan(\\alpha + \\varphi)}$ (avec $\\tan\\alpha = \\dfrac{p}{\\pi d_m}$). Si $\\alpha < \\varphi$, le rendement est inférieur à $50\\,\\%$, mais le mécanisme est <strong>irréversible</strong> (idéal pour un cric ou un vérin de levage !).</li>
            </ul>
          `
        }
      ],
      "traps": `
        <ul style="margin:0;padding-left:18px;">
          <li><strong>Écrire $T = f \\cdot N$ alors que le solide est immobile (adhérence) :</strong> FAUX ! À l'arrêt, on a seulement l'inégalité $T \\le f \\cdot N$ (la valeur exacte de $T$ est donnée par le PFS, pas par $f\\cdot N$, sauf à la <em>limite du glissement</em> !).</li>
          <li><strong>Se tromper de sens pour $\\vec{T}_{1\\to 2}$ :</strong> la force de frottement exercée par le sol $1$ sur le solide $2$ est toujours opposée à la vitesse de glissement $\\vec{V}_{2/1}$ (elle freine le glissement !).</li>
          <li><strong>Oublier le facteur $2$ sur un frein à disque</strong> (2 plaquettes serrant des deux côtés du disque : couple de freinage $C_f = 2 \\cdot f \\cdot N \\cdot R_m$).</li>
        </ul>
      `,
      "workedExample": `
        <p><strong>Énoncé (Roue de friction — type LuneXplorer E1 2026) :</strong> Une roue de friction de rayon $R = 0{,}25\\text{ m}$ doit transmettre un effort tangentiel $T = 1\\,800\\text{ N}$ sans glisser sur le disque central. Le coefficient d'adhérence bandage/acier vaut $f = 0{,}45$. Calculer l'effort normal minimal de serrage $N_{\\min}$ à appliquer par le vérin presseur (avec un coefficient de sécurité $s = 1{,}5$).</p>
        <p><strong>1. Condition de non-glissement (Coulomb) :</strong> Pour assurer l'adhérence, il faut $T \\le f \\cdot N \\implies N \\ge \\dfrac{T}{f}$.</p>
        <p><strong>2. Prise en compte de la sécurité :</strong> $N_{\\min} = s \\cdot \\dfrac{T}{f}$.</p>
        <p><strong>3. Application numérique :</strong> $N_{\\min} = 1{,}5 \\times \\dfrac{1\\,800}{0{,}45} = 1{,}5 \\times 4\\,000 = \\mathbf{6\\,000\\text{ N} = 6{,}0\\text{ kN}}$.</p>
        <p><strong>4. Conclusion :</strong> Le vérin presseur doit maintenir au moins $6{,}0\\text{ kN}$ sur chaque roue pour garantir l'entraînement sans patinage.</p>
      `
    }
  ],
  "flashcards": [
    {
      "id": "meca_fc1",
      "lessonId": "meca_f1",
      "tag": "F1 • Cinématique",
      "front": "Pour un point $G$ en rotation circulaire de rayon $R$ constant ($\\vec{OG} = R\\vec{x}_1$), donner $\\vec{V}_{G/0}$ et $\\vec{\\Gamma}_{G/0}$.",
      "back": "$$\\vec{V}_{G/0} = R\\dot{\\theta}\\,\\vec{y}_1$$ $$\\vec{\\Gamma}_{G/0} = R\\ddot{\\theta}\\,\\vec{y}_1 - R\\dot{\\theta}^2\\,\\vec{x}_1$$"
    },
    {
      "id": "meca_fc2",
      "lessonId": "meca_f1",
      "tag": "F1 • Cinématique",
      "front": "Vers où pointe toujours l'accélération normale (centripète) $\\vec{\\Gamma}_n = -R\\dot{\\theta}^2\\vec{x}_1$ ?",
      "back": "<strong>Vers le centre de rotation $O$</strong> (et elle existe même si la vitesse de rotation est constante !)."
    },
    {
      "id": "meca_fc3",
      "lessonId": "meca_f1",
      "tag": "F1 • Cinématique",
      "front": "Quelle est la relation entre vitesse linéaire $V$, rayon $R$ et fréquence de rotation $N$ (en $\\text{tr/min}$) ?",
      "back": "$$V = R\\cdot\\omega = R\\cdot\\frac{2\\pi N}{60}$$ (ne pas confondre $R$ et $D = 2R$ !)."
    },
    {
      "id": "meca_fc4",
      "lessonId": "meca_f1",
      "tag": "F1 • Cinématique",
      "front": "Dans une centrifugeuse de rayon $R$, comment calculer $\\dot{\\theta}$ pour atteindre une accélération centripète de $3g$ ?",
      "back": "$R\\dot{\\theta}^2 = 3g \\implies \\dot{\\theta} = \\sqrt{\\dfrac{3g}{R}}$ (avec $g = 9{,}81\\text{ m/s}^2$)."
    },
    {
      "id": "meca_fc5",
      "lessonId": "meca_f1",
      "tag": "F1 • Cinématique",
      "front": "Pour deux roues (ou engrenages) en contact sans glissement de rayons $R_1, R_2$, quelle relation relie $\\omega_1$ et $\\omega_2$ ?",
      "back": "Même vitesse au point de contact : $$R_1\\omega_1 = R_2\\omega_2 \\iff \\frac{\\omega_2}{\\omega_1} = \\frac{R_1}{R_2} = \\frac{D_1}{D_2} = \\frac{Z_1}{Z_2}$$"
    },
    {
      "id": "meca_fc6",
      "lessonId": "meca_f1",
      "tag": "F1 • Cinématique",
      "front": "Pour un système vis-écrou de pas $p$ (en mètres), quelle est la vitesse de translation $V$ en fonction de $\\omega$ (en $\\text{rad/s}$) ?",
      "back": "$$V = \\frac{p}{2\\pi}\\cdot\\omega$$ (1 tour $= 2\\pi$ rad fait avancer d'un pas $p$)."
    },
    {
      "id": "meca_fc7",
      "lessonId": "meca_f2",
      "tag": "F2 • Statique",
      "front": "Quelles sont les 4 étapes obligatoires pour rédiger une étude statique au concours ?",
      "back": "1) <strong>Isoler</strong> le système $S$.<br>2) Faire le <strong>BAME</strong> (Bilan des Actions Mécaniques Extérieures).<br>3) Appliquer le <strong>PFS</strong>.<br>4) Résoudre (commencer par le moment au point ayant le plus d'inconnues)."
    },
    {
      "id": "meca_fc8",
      "lessonId": "meca_f2",
      "tag": "F2 • Statique",
      "front": "Énoncer les deux équations vectorielles du Principe Fondamental de la Statique (PFS).",
      "back": "$$\\sum \\vec{F}_{\\text{ext}\\to S} = \\vec{0} \\qquad\\text{et}\\qquad \\sum \\vec{M}_{A,\\text{ext}\\to S} = \\vec{0}$$"
    },
    {
      "id": "meca_fc9",
      "lessonId": "meca_f2",
      "tag": "F2 • Liaisons",
      "front": "En 2D, combien d'inconnues statiques possède : (1) un appui simple ? (2) un pivot/articulation ? (3) un encastrement ?",
      "back": "(1) Appui simple : <strong>1</strong> ($Y_A$).<br>(2) Pivot/articulation : <strong>2</strong> ($X_A, Y_A$, moment nul).<br>(3) Encastrement : <strong>3</strong> ($X_A, Y_A, M_A$)."
    },
    {
      "id": "meca_fc10",
      "lessonId": "meca_f2",
      "tag": "F2 • Liaisons",
      "front": "En 2D, quelles sont les inconnues statiques d'une liaison glissière parfaite d'axe $\\vec{x}$ ?",
      "back": "<strong>2 inconnues :</strong> l'effort perpendiculaire $Y_A$ et le moment $M_A$. L'effort $X_A$ le long de l'axe de glissement est nul."
    },
    {
      "id": "meca_fc11",
      "lessonId": "meca_f2",
      "tag": "F2 • Torseurs",
      "front": "Écrire la relation de transport d'un moment d'un point $O$ vers un point $A$ (relation de Babar / Varignon).",
      "back": "$$\\vec{M}_A = \\vec{M}_O + \\vec{AO} \\wedge \\vec{R}$$ (Astuce d'ordre : $A = O + AO$, et la résultante $\\vec{R}$ ne change pas !)"
    },
    {
      "id": "meca_fc12",
      "lessonId": "meca_f2",
      "tag": "F2 • Statique",
      "front": "Que peut-on dire immédiatement d'une barre bi-articulée (ex. tube de contreventement E2 2025) soumise à seulement 2 forces à ses extrémités ?",
      "back": "Les 2 forces sont <strong>directement opposées et portées par la droite reliant les deux articulations</strong> : la barre travaille uniquement en <strong>traction ou compression pure</strong>."
    },
    {
      "id": "meca_fc13",
      "lessonId": "meca_f3",
      "tag": "F3 • Inertie",
      "front": "Quelle est l'unité SI d'un moment d'inertie dynamique $J_\\Delta$ ? Ne pas confondre avec quoi ?",
      "back": "Unité : $\\mathbf{\\text{kg}\\cdot\\text{m}^2}$. À ne pas confondre avec le <em>moment quadratique</em> RDM $I_G$ (en $\\text{m}^4$, purement géométrique)."
    },
    {
      "id": "meca_fc14",
      "lessonId": "meca_f3",
      "tag": "F3 • Inertie",
      "front": "Donner le moment d'inertie autour de son axe de révolution : (1) d'un cylindre plein ; (2) d'un cylindre creux.",
      "back": "(1) Cylindre plein : $J = \\dfrac{1}{2}mR^2$.<br>(2) Cylindre creux : $J = m\\dfrac{R^2 + r^2}{2}$ (signe $+$ !)."
    },
    {
      "id": "meca_fc15",
      "lessonId": "meca_f3",
      "tag": "F3 • Inertie",
      "front": "Énoncer le théorème de Huygens pour un solide de masse $m$ tournant autour d'un axe $\\Delta$ décalé d'une distance $d$ de son centre de gravité $G$.",
      "back": "$$J_\\Delta = J_G + m\\cdot d^2$$"
    },
    {
      "id": "meca_fc16",
      "lessonId": "meca_f3",
      "tag": "F3 • PFD",
      "front": "Écrire le Principe Fondamental de la Dynamique (PFD) pour un solide en rotation autour d'un axe fixe $\\Delta$.",
      "back": "$$\\sum M_{\\Delta,\\text{ext}\\to S} = J_\\Delta \\cdot \\dot{\\omega}$$ (ou $C_{\\text{moteur}} - C_{\\text{résistant}} = J_\\Delta\\cdot\\ddot{\\theta}$)."
    },
    {
      "id": "meca_fc17",
      "lessonId": "meca_f3",
      "tag": "F3 • PFD",
      "front": "Écrire le PFD en translation (théorème de la résultante dynamique) dans un repère galiléen $R_0$.",
      "back": "$$\\sum \\vec{F}_{\\text{ext}\\to S} = m\\cdot\\vec{\\Gamma}_{G/R_0}$$"
    },
    {
      "id": "meca_fc18",
      "lessonId": "meca_f3",
      "tag": "F3 • PFD",
      "front": "Pour un plateau tournant autour d'un axe <em>vertical</em> $\\Delta$, que vaut le moment du poids autour de $\\Delta$ ?",
      "back": "<strong>Zéro !</strong> Une force parallèle à l'axe de rotation (ou qui coupe l'axe) a un moment nul autour de cet axe."
    },
    {
      "id": "meca_fc19",
      "lessonId": "meca_f4",
      "tag": "F4 • TEC",
      "front": "Donner l'expression de l'énergie cinétique $E_c$ en translation puis en rotation autour d'un axe fixe.",
      "back": "Translation : $E_c = \\dfrac{1}{2} m V^2$<br>Rotation : $E_c = \\dfrac{1}{2} J_\\Delta \\omega^2$ (en Joules)."
    },
    {
      "id": "meca_fc20",
      "lessonId": "meca_f4",
      "tag": "F4 • TEC",
      "front": "Énoncer le Théorème de l'Énergie Cinétique (TEC) sous sa forme puissance.",
      "back": "$$\\frac{dE_c}{dt} = \\sum P_{\\text{ext}} + \\sum P_{\\text{int}}$$ (Avec liaisons parfaites : $\\sum P_{\\text{int}} = 0$.)"
    },
    {
      "id": "meca_fc21",
      "lessonId": "meca_f4",
      "tag": "F4 • TEC",
      "front": "Quel est le grand avantage du TEC par rapport au PFD sur un mécanisme à plusieurs solides ?",
      "back": "Il donne directement une <strong>équation scalaire</strong> (pas de vecteurs) et <strong>élimine automatiquement les efforts inconnus</strong> dans toutes les liaisons parfaites !"
    },
    {
      "id": "meca_fc22",
      "lessonId": "meca_f4",
      "tag": "F4 • TEC",
      "front": "Pour un ensemble en rotation d'inertie $J_{eq}$, que vaut la dérivée $\\dfrac{dE_c}{dt}$ ?",
      "back": "$$\\frac{dE_c}{dt} = \\frac{d}{dt}\\left(\\frac{1}{2}J_{eq}\\omega^2\\right) = J_{eq}\\cdot\\dot{\\omega}\\cdot\\omega$$"
    },
    {
      "id": "meca_fc23",
      "lessonId": "meca_f4",
      "tag": "F4 • Inertie éq.",
      "front": "Comment ramener une inertie de sortie $J_s$ (tournant à $\\omega_s$) sur l'arbre moteur (tournant à $\\omega_m$) ?",
      "back": "Par conservation de $E_c$ : $$J_{s,\\text{ramenée}} = J_s \\cdot \\left(\\frac{\\omega_s}{\\omega_m}\\right)^2$$ (rapport au carré !)"
    },
    {
      "id": "meca_fc24",
      "lessonId": "meca_f4",
      "tag": "F4 • Puissance",
      "front": "Comment exprime-t-on la puissance d'une force $\\vec{F}$ et la puissance d'un couple $C$ ? Quel est le signe d'une action résistante ?",
      "back": "$P = \\vec{F}\\cdot\\vec{V}$ et $P = C\\cdot\\omega$ (en Watts).<br>Action motrice $\\implies P > 0$ ; action résistante $\\implies P < 0$."
    },
    {
      "id": "meca_fc25",
      "lessonId": "meca_f5",
      "tag": "F5 • Chaîne",
      "front": "Si 3 composants en série ont des rendements $\\eta_1, \\eta_2, \\eta_3$, quel est le rendement global $\\eta_{\\text{global}}$ ?",
      "back": "Les rendements en série se <strong>multiplient</strong> : $$\\eta_{\\text{global}} = \\eta_1 \\times \\eta_2 \\times \\eta_3$$"
    },
    {
      "id": "meca_fc26",
      "lessonId": "meca_f5",
      "tag": "F5 • Chaîne",
      "front": "Quand on remonte de la charge utile ($P_u$) vers le moteur ($P_m$) à travers un réducteur de rendement $\\eta_r$, multiplie-t-on ou divise-t-on par $\\eta_r$ ?",
      "back": "On <strong>DIVISE</strong> par $\\eta_r$ : $P_m = \\dfrac{P_u}{\\eta_r} > P_u$ (le moteur doit compenser les pertes !)."
    },
    {
      "id": "meca_fc27",
      "lessonId": "meca_f5",
      "tag": "F5 • Chaîne",
      "front": "Dans un réducteur de vitesse, comment évoluent la vitesse $\\omega$ et le couple $C$ entre l'entrée (moteur) et la sortie (charge) ?",
      "back": "La vitesse <strong>diminue</strong> ($\\omega_s < \\omega_m$) et le couple <strong>augmente</strong> ($C_s > C_m$)."
    },
    {
      "id": "meca_fc28",
      "lessonId": "meca_f5",
      "tag": "F5 • Chaîne",
      "front": "Un réducteur a un rapport $i = \\omega_m / \\omega_s = 100$ et un rendement $\\eta_r = 0{,}9$. Pour un couple résistant en sortie $C_s$, que vaut le couple moteur $C_m$ (en régime permanent) ?",
      "back": "$$C_m = \\frac{C_s}{i \\cdot \\eta_r}$$ (vérif : $C_m$ est bien environ 100 fois plus petit que $C_s$, et légèrement majoré par $1/\\eta_r$)."
    },
    {
      "id": "meca_fc29",
      "lessonId": "meca_f5",
      "tag": "F5 • Chaîne",
      "front": "Si $n$ moteurs identiques entraînent en parallèle une colonne demandant $P_{\\text{col}}$ via des roues de rendement $\\eta_{\\text{roue}}$, quelle puissance fournit chaque réducteur ?",
      "back": "$$P_{\\text{roue}} = \\frac{P_{\\text{col}}}{n \\cdot \\eta_{\\text{roue}}}$$ (Ex. Q14 E1 2026 avec $n = 5$ moteurs en mode 2g)."
    },
    {
      "id": "meca_fc30",
      "lessonId": "meca_f5",
      "tag": "F5 • Énergie",
      "front": "Comment calculer l'énergie électrique consommée sur une année (en $\\text{kWh}$) pour un moteur absorbant $P_{\\text{abs}}$ (en $\\text{kW}$) et fonctionnant $40\\,\\%$ du temps ?",
      "back": "$$E_{\\text{an}} = P_{\\text{abs}} \\times 0{,}40 \\times 24 \\times 365 \\quad [\\text{kWh}]$$ (Q14 E1 2025)."
    },
    {
      "id": "meca_fc31",
      "lessonId": "meca_f6",
      "tag": "F6 • Coulomb",
      "front": "Énoncer les lois de Coulomb : (1) en <strong>adhérence</strong> ($V_g = 0$) ; (2) en <strong>glissement</strong> ($V_g \\neq 0$).",
      "back": "(1) Adhérence : $\\|\\vec{T}\\| \\le f\\cdot\\|\\vec{N}\\|$ ($\\vec{R}$ dans le cône).<br>(2) Glissement : $\\|\\vec{T}\\| = f\\cdot\\|\\vec{N}\\|$ et $\\vec{T}$ opposé à $\\vec{V}_g$."
    },
    {
      "id": "meca_fc32",
      "lessonId": "meca_f6",
      "tag": "F6 • Coulomb",
      "front": "Quelle relation relie le coefficient de frottement $f$ et le demi-angle au sommet $\\varphi$ du cône de frottement ?",
      "back": "$$f = \\tan(\\varphi) \\iff \\varphi = \\arctan(f)$$"
    },
    {
      "id": "meca_fc33",
      "lessonId": "meca_f6",
      "tag": "F6 • Irréversibilité",
      "front": "À quelle condition un système <strong>vis-écrou</strong> (angle d'hélice $\\alpha$, angle de frottement $\\varphi$) est-il <strong>irréversible</strong> ?",
      "back": "Dès que $\\mathbf{\\alpha < \\varphi}$ (soit $\\tan\\alpha < f$) : la charge ne peut pas faire tourner la vis en redescendant."
    },
    {
      "id": "meca_fc34",
      "lessonId": "meca_f6",
      "tag": "F6 • Arc-boutement",
      "front": "Qu'est-ce que l'<strong>arc-boutement</strong> dans un guidage en translation ? Comment l'éviter ?",
      "back": "Blocage géométrique dû au frottement quand la force est trop excentrée ($e > L / (2f)$). On l'évite en <strong>allongeant le guidage $L$</strong> ou en <strong>diminuant $f$</strong>."
    },
    {
      "id": "meca_fc35",
      "lessonId": "meca_f2",
      "tag": "F2 • Hyperstatisme",
      "front": "Écrire la formule du degré d'hyperstatisme $h$ en 3D et indiquer ce que signifie $h = 0$ vs $h > 0$.",
      "back": "$$h = m - 6(p - 1) + I_s$$ • $h = 0$ : isostatique (PFS suffit).<br>• $h > 0$ : hyperstatique (nécessite la RDM / déformations)."
    }
  ],
  "qcm": [
    {
      "lessonId": "meca_f1",
      "question": "Un point tourne sur un cercle de rayon $R = 5\\text{ m}$ à vitesse angulaire constante $\\omega = 2\\text{ rad/s}$. Que vaut la norme de son accélération ?",
      "choices": [
        "$20\\text{ m/s}^2$ (centripète)",
        "$0\\text{ m/s}^2$",
        "$10\\text{ m/s}^2$",
        "$4\\text{ m/s}^2$"
      ],
      "answer": 0,
      "explanation": "À vitesse constante, $\\ddot{\\theta} = 0$, mais l'accélération normale vaut $a_n = R\\omega^2 = 5 \\times 2^2 = 20\\text{ m/s}^2$."
    },
    {
      "lessonId": "meca_f1",
      "question": "Dans une centrifugeuse de rayon $R = 6{,}8\\text{ m}$, quelle vitesse linéaire $V$ a le passager si $\\omega = 2\\text{ rad/s}$ ?",
      "choices": [
        "$13{,}6\\text{ m/s}$",
        "$3{,}4\\text{ m/s}$",
        "$27{,}2\\text{ m/s}$",
        "$6{,}8\\text{ m/s}$"
      ],
      "answer": 0,
      "explanation": "$V = R\\cdot\\omega = 6{,}8 \\times 2 = 13{,}6\\text{ m/s}$."
    },
    {
      "lessonId": "meca_f1",
      "question": "Une roue de friction de diamètre $D_1 = 500\\text{ mm}$ entraîne sans glissement un disque de diamètre $D_2 = 4000\\text{ mm}$. Si le disque tourne à $20\\text{ tr/min}$, la roue tourne à :",
      "choices": [
        "$160\\text{ tr/min}$",
        "$2{,}5\\text{ tr/min}$",
        "$80\\text{ tr/min}$",
        "$400\\text{ tr/min}$"
      ],
      "answer": 0,
      "explanation": "La petite roue tourne $D_2/D_1 = 4000/500 = 8$ fois plus vite que le grand disque : $8 \\times 20 = 160\\text{ tr/min}$."
    },
    {
      "lessonId": "meca_f1",
      "question": "Un système vis-écrou a un pas $p = 10\\text{ mm}$ et tourne à $N = 600\\text{ tr/min}$ ($10\\text{ tr/s}$). Quelle est la vitesse de translation de l'écrou ?",
      "choices": [
        "$0{,}10\\text{ m/s}$",
        "$1{,}0\\text{ m/s}$",
        "$6{,}0\\text{ m/s}$",
        "$0{,}01\\text{ m/s}$"
      ],
      "answer": 0,
      "explanation": "À $10\\text{ tr/s}$, la vis avance de $10 \\times 10\\text{ mm} = 100\\text{ mm/s} = 0{,}10\\text{ m/s}$."
    },
    {
      "lessonId": "meca_f2",
      "question": "Une poutre horizontale de portée $L = 6\\text{ m}$ repose sur un pivot en $A$ ($x=0$) et un appui simple en $B$ ($x=6\\text{ m}$). Une charge verticale $F = 12\\text{ kN}$ est posée à $x = 2\\text{ m}$ de $A$. Que vaut la réaction verticale $Y_B$ ?",
      "choices": [
        "$4\\text{ kN}$",
        "$6\\text{ kN}$",
        "$8\\text{ kN}$",
        "$12\\text{ kN}$"
      ],
      "answer": 0,
      "explanation": "Moment en $A$ : $Y_B \\times 6 - 12 \\times 2 = 0 \\implies Y_B = 24 / 6 = 4\\text{ kN}$ (et $Y_A = 12 - 4 = 8\\text{ kN}$)."
    },
    {
      "lessonId": "meca_f2",
      "question": "On connaît en $O$ le torseur $\\vec{R} = 100\\,\\vec{x}$ (N) et $\\vec{M}_O = -50\\,\\vec{z}$ (N·m). Avec $\\vec{AO} = 2\\,\\vec{y}$ (m), que vaut le moment $\\vec{M}_A$ ?",
      "choices": [
        "$-250\\,\\vec{z}\\text{ N}\\cdot\\text{m}$",
        "$+150\\,\\vec{z}\\text{ N}\\cdot\\text{m}$",
        "$-50\\,\\vec{z}\\text{ N}\\cdot\\text{m}$",
        "$+250\\,\\vec{z}\\text{ N}\\cdot\\text{m}$"
      ],
      "answer": 0,
      "explanation": "$\\vec{M}_A = \\vec{M}_O + \\vec{AO}\\wedge\\vec{R} = -50\\vec{z} + (2\\vec{y})\\wedge(100\\vec{x}) = -50\\vec{z} - 200\\vec{z} = -250\\vec{z}\\text{ N}\\cdot\\text{m}$."
    },
    {
      "lessonId": "meca_f2",
      "question": "En 2D, une liaison pivot parfaite en $A$ (articulation) introduit dans le PFS :",
      "choices": [
        "2 inconnues ($X_A, Y_A$) et un moment nul ($M_A = 0$)",
        "3 inconnues ($X_A, Y_A, M_A$)",
        "1 seule inconnue ($Y_A$)",
        "Aucune inconnue"
      ],
      "answer": 0,
      "explanation": "Le pivot bloque les 2 translations ($X_A, Y_A$) mais laisse la rotation libre ($M_A = 0$)."
    },
    {
      "lessonId": "meca_f2",
      "question": "Pour résoudre efficacement un PFS en 2D sur une poutre avec un pivot en $A$ et un appui simple en $B$, par quelle équation faut-il commencer ?",
      "choices": [
        "L'équation des moments en $A$ (élimine $X_A$ et $Y_A$)",
        "L'équation des moments au milieu de la poutre",
        "L'équation des forces selon $Y$",
        "L'équation des moments en $B$"
      ],
      "answer": 0,
      "explanation": "Écrire $\\sum M_A = 0$ annule les 2 inconnues passant par $A$ ($X_A$ et $Y_A$) et donne directement $Y_B$ en une seule ligne !"
    },
    {
      "lessonId": "meca_f3",
      "question": "Un cylindre plein homogène a une masse $m = 100\\text{ kg}$ et un rayon $R = 2\\text{ m}$. Que vaut son moment d'inertie autour de son axe ?",
      "choices": [
        "$200\\text{ kg}\\cdot\\text{m}^2$",
        "$400\\text{ kg}\\cdot\\text{m}^2$",
        "$100\\text{ kg}\\cdot\\text{m}^2$",
        "$50\\text{ kg}\\cdot\\text{m}^2$"
      ],
      "answer": 0,
      "explanation": "Cylindre plein : $J = \\frac{1}{2}mR^2 = 0{,}5 \\times 100 \\times 2^2 = 200\\text{ kg}\\cdot\\text{m}^2$."
    },
    {
      "lessonId": "meca_f3",
      "question": "Un plateau d'inertie $J = 500\\text{ kg}\\cdot\\text{m}^2$ subit un couple résistant $C_r = 200\\text{ N}\\cdot\\text{m}$. Quel couple moteur $C_m$ faut-il pour lui donner une accélération angulaire $\\dot{\\omega} = 0{,}5\\text{ rad/s}^2$ ?",
      "choices": [
        "$450\\text{ N}\\cdot\\text{m}$",
        "$250\\text{ N}\\cdot\\text{m}$",
        "$50\\text{ N}\\cdot\\text{m}$",
        "$700\\text{ N}\\cdot\\text{m}$"
      ],
      "answer": 0,
      "explanation": "PFD : $C_m - C_r = J\\dot{\\omega} \\implies C_m = 200 + 500\\times 0{,}5 = 450\\text{ N}\\cdot\\text{m}$."
    },
    {
      "lessonId": "meca_f3",
      "question": "Si on double le rayon $R$ d'un disque tout en gardant la même masse $m$, son moment d'inertie $J = \\frac{1}{2}mR^2$ est multiplié par :",
      "choices": [
        "$4$",
        "$2$",
        "$8$",
        "$1/2$"
      ],
      "answer": 0,
      "explanation": "$J$ est proportionnel au <strong>carré</strong> du rayon ($R^2$) : doubler $R$ multiplie $J$ par $2^2 = 4$."
    },
    {
      "lessonId": "meca_f3",
      "question": "Un solide de masse $m = 10\\text{ kg}$ a une inertie $J_G = 2\\text{ kg}\\cdot\\text{m}^2$ autour de son centre de gravité $G$. Que vaut son inertie autour d'un axe parallèle situé à $d = 0{,}5\\text{ m}$ de $G$ ?",
      "choices": [
        "$4{,}5\\text{ kg}\\cdot\\text{m}^2$",
        "$7{,}0\\text{ kg}\\cdot\\text{m}^2$",
        "$2{,}5\\text{ kg}\\cdot\\text{m}^2$",
        "$2{,}0\\text{ kg}\\cdot\\text{m}^2$"
      ],
      "answer": 0,
      "explanation": "Théorème de Huygens : $J_\\Delta = J_G + md^2 = 2 + 10 \\times 0{,}5^2 = 2 + 2{,}5 = 4{,}5\\text{ kg}\\cdot\\text{m}^2$."
    },
    {
      "lessonId": "meca_f4",
      "question": "Un volant d'inertie $J = 100\\text{ kg}\\cdot\\text{m}^2$ tourne à $\\omega = 10\\text{ rad/s}$. Quelle est son énergie cinétique $E_c$ ?",
      "choices": [
        "$5\\,000\\text{ J}$",
        "$10\\,000\\text{ J}$",
        "$500\\text{ J}$",
        "$1\\,000\\text{ J}$"
      ],
      "answer": 0,
      "explanation": "$E_c = \\frac{1}{2}J\\omega^2 = 0{,}5 \\times 100 \\times 10^2 = 5\\,000\\text{ J}$ ($5\\text{ kJ}$)."
    },
    {
      "lessonId": "meca_f4",
      "question": "Une colonne d'inertie $J_{eq} = 100\\,000\\text{ kg}\\cdot\\text{m}^2$ accélère à $\\dot{\\omega} = 0{,}2\\text{ rad/s}^2$ lorsqu'elle passe à $\\omega = 2\\text{ rad/s}$ (frottements négligés). Quelle puissance $P = dE_c/dt$ faut-il fournir ?",
      "choices": [
        "$40\\text{ kW}$",
        "$20\\text{ kW}$",
        "$200\\text{ kW}$",
        "$10\\text{ kW}$"
      ],
      "answer": 0,
      "explanation": "TEC : $P = J_{eq}\\cdot\\dot{\\omega}\\cdot\\omega = 100\\,000 \\times 0{,}2 \\times 2 = 40\\,000\\text{ W} = 40\\text{ kW}$."
    },
    {
      "lessonId": "meca_f4",
      "question": "Un tambour d'inertie $J_s = 1000\\text{ kg}\\cdot\\text{m}^2$ est entraîné par un moteur via un réducteur de rapport $\\omega_m / \\omega_s = 10$. Quelle est l'inertie de ce tambour ramenée sur l'arbre moteur ?",
      "choices": [
        "$10\\text{ kg}\\cdot\\text{m}^2$",
        "$100\\text{ kg}\\cdot\\text{m}^2$",
        "$100\\,000\\text{ kg}\\cdot\\text{m}^2$",
        "$1\\text{ kg}\\cdot\\text{m}^2$"
      ],
      "answer": 0,
      "explanation": "$J_{\\text{ramenée}} = J_s \\times (\\omega_s / \\omega_m)^2 = 1000 \\times (1/10)^2 = 1000 / 100 = 10\\text{ kg}\\cdot\\text{m}^2$."
    },
    {
      "lessonId": "meca_f4",
      "question": "Dans l'application du TEC à un système complet avec liaisons parfaites, que vaut la puissance des actions mécaniques intérieures $\\sum P_{\\text{int}}$ ?",
      "choices": [
        "$0\\text{ W}$",
        "$\\frac{1}{2}J\\omega^2$",
        "$-C_r\\omega$",
        "$+C_m\\omega$"
      ],
      "answer": 0,
      "explanation": "Dans une liaison parfaite (sans frottement), la puissance des efforts intérieurs est toujours rigoureusement nulle."
    },
    {
      "lessonId": "meca_f5",
      "question": "Une charge demande $P_u = 10\\text{ kW}$ derrière un réducteur de rendement $\\eta_r = 0{,}80$. Quelle puissance utile doit fournir le moteur ?",
      "choices": [
        "$12{,}5\\text{ kW}$",
        "$8{,}0\\text{ kW}$",
        "$10{,}8\\text{ kW}$",
        "$9{,}2\\text{ kW}$"
      ],
      "answer": 0,
      "explanation": "On remonte vers le moteur en divisant par le rendement : $P_m = 10 / 0{,}80 = 12{,}5\\text{ kW}$."
    },
    {
      "lessonId": "meca_f5",
      "question": "Une chaîne comprend un moteur ($\\eta_m = 0{,}90$), un réducteur ($\\eta_r = 0{,}80$) et une pompe ($\\eta_p = 0{,}50$). Quel est le rendement global ?",
      "choices": [
        "$36\\,\\%$",
        "$73\\,\\%$",
        "$50\\,\\%$",
        "$40\\,\\%$"
      ],
      "answer": 0,
      "explanation": "En série, les rendements se multiplient : $0{,}9 \\times 0{,}8 \\times 0{,}5 = 0{,}72 \\times 0{,}5 = 0{,}36 = 36\\,\\%$."
    },
    {
      "lessonId": "meca_f5",
      "question": "Un arbre de brassage demande $C_s = 4000\\text{ N}\\cdot\\text{m}$ derrière un réducteur de rapport $i = \\omega_m/\\omega_s = 100$ et rendement $\\eta_r = 0{,}80$. Quel couple moteur $C_m$ faut-il (régime permanent) ?",
      "choices": [
        "$50\\text{ N}\\cdot\\text{m}$",
        "$32\\text{ N}\\cdot\\text{m}$",
        "$40\\text{ N}\\cdot\\text{m}$",
        "$320\\,000\\text{ N}\\cdot\\text{m}$"
      ],
      "answer": 0,
      "explanation": "$C_m = \\dfrac{C_s}{i\\cdot\\eta_r} = \\dfrac{4000}{100 \\times 0{,}80} = 50\\text{ N}\\cdot\\text{m}$."
    },
    {
      "lessonId": "meca_f5",
      "question": "Un moteur délivre $P_m = 15\\text{ kW}$ à $\\omega_m = 150\\text{ rad/s}$. Quel couple $C_m$ fournit-il sur son arbre ?",
      "choices": [
        "$100\\text{ N}\\cdot\\text{m}$",
        "$2250\\text{ N}\\cdot\\text{m}$",
        "$10\\text{ N}\\cdot\\text{m}$",
        "$0{,}1\\text{ N}\\cdot\\text{m}$"
      ],
      "answer": 0,
      "explanation": "$C_m = P_m / \\omega_m = 15\\,000 / 150 = 100\\text{ N}\\cdot\\text{m}$."
    },
    {
      "lessonId": "meca_f1",
      "question": "Si on double la vitesse angulaire $\\omega$ d'une centrifugeuse à rayon $R$ constant, l'accélération centripète $a_n = R\\omega^2$ est multipliée par :",
      "choices": [
        "$4$",
        "$2$",
        "$8$",
        "$1/2$"
      ],
      "answer": 0,
      "explanation": "$a_n$ dépend de $\\omega^2$ : doubler $\\omega$ multiplie $a_n$ par $2^2 = 4$."
    },
    {
      "lessonId": "meca_f1",
      "question": "Une roue tourne à rayon $R = 2\\text{ m}$ avec une accélération angulaire $\\ddot{\\theta} = 0{,}5\\text{ rad/s}^2$. Que vaut l'accélération tangentielle $a_t = R\\ddot{\\theta}$ ?",
      "choices": [
        "$1{,}0\\text{ m/s}^2$",
        "$0{,}25\\text{ m/s}^2$",
        "$2{,}0\\text{ m/s}^2$",
        "$0{,}5\\text{ m/s}^2$"
      ],
      "answer": 0,
      "explanation": "$a_t = R\\cdot\\ddot{\\theta} = 2 \\times 0{,}5 = 1{,}0\\text{ m/s}^2$."
    },
    {
      "lessonId": "meca_f2",
      "question": "En 2D, combien d'inconnues statiques introduit un <strong>encastrement</strong> parfait ?",
      "choices": [
        "$3$ ($X_A, Y_A, M_A$)",
        "$2$ ($X_A, Y_A$)",
        "$1$ ($Y_A$)",
        "$6$"
      ],
      "answer": 0,
      "explanation": "L'encastrement en 2D bloque les 2 translations et la rotation : 3 inconnues."
    },
    {
      "lessonId": "meca_f2",
      "question": "Une barre bi-articulée sans poids propre est en équilibre sous 2 forces appliquées à ses extrémités $A$ et $B$. Quelle est la direction de ces forces ?",
      "choices": [
        "Portées par la droite $(AB)$, égales et opposées",
        "Perpendiculaires à $(AB)$",
        "Quelconques",
        "Nulles"
      ],
      "answer": 0,
      "explanation": "Un solide soumis à 2 forces en équilibre a ses deux forces colinéaires à la droite reliant les deux points d'application (traction ou compression pure)."
    },
    {
      "lessonId": "meca_f3",
      "question": "Un plateau tourne autour d'un axe <strong>vertical</strong> $\\Delta$. Que vaut le moment de son poids $\\vec{P}$ autour de $\\Delta$ ?",
      "choices": [
        "$0\\text{ N}\\cdot\\text{m}$",
        "$m g R$",
        "$-m g R$",
        "$\\frac{1}{2}m g R$"
      ],
      "answer": 0,
      "explanation": "Le poids est parallèle à l'axe vertical $\\Delta$, son moment autour de $\\Delta$ est donc rigoureusement nul !"
    },
    {
      "lessonId": "meca_f3",
      "question": "Une masse ponctuelle $m = 5\\text{ kg}$ tourne à distance $R = 2\\text{ m}$ d'un axe $\\Delta$. Quel est son moment d'inertie $J_\\Delta = m R^2$ ?",
      "choices": [
        "$20\\text{ kg}\\cdot\\text{m}^2$",
        "$10\\text{ kg}\\cdot\\text{m}^2$",
        "$50\\text{ kg}\\cdot\\text{m}^2$",
        "$4\\text{ kg}\\cdot\\text{m}^2$"
      ],
      "answer": 0,
      "explanation": "$J_\\Delta = m R^2 = 5 \\times 2^2 = 20\\text{ kg}\\cdot\\text{m}^2$."
    },
    {
      "lessonId": "meca_f4",
      "question": "Un chariot de masse $m = 10\\text{ kg}$ avance à $V = 4\\text{ m/s}$. Quelle est son énergie cinétique $E_c = \\frac{1}{2}m V^2$ ?",
      "choices": [
        "$80\\text{ J}$",
        "$40\\text{ J}$",
        "$160\\text{ J}$",
        "$20\\text{ J}$"
      ],
      "answer": 0,
      "explanation": "$E_c = 0{,}5 \\times 10 \\times 4^2 = 5 \\times 16 = 80\\text{ J}$."
    },
    {
      "lessonId": "meca_f4",
      "question": "Un treuil lève une charge de poids $P = 2000\\text{ N}$ à vitesse constante $V = 0{,}5\\text{ m/s}$. Quelle est la puissance mécanique développée par le poids ?",
      "choices": [
        "$-1000\\text{ W}$ (résistant)",
        "$+1000\\text{ W}$",
        "$-4000\\text{ W}$",
        "$0\\text{ W}$"
      ],
      "answer": 0,
      "explanation": "Le poids s'oppose à la montée : $P(\\vec{P}) = -2000 \\times 0{,}5 = -1000\\text{ W}$."
    },
    {
      "lessonId": "meca_f5",
      "question": "4 moteurs identiques en parallèle entraînent une plateforme demandant $P_{\\text{tot}} = 40\\text{ kW}$ (rendement $100\\,\\%$). Quelle puissance fournit chaque moteur ?",
      "choices": [
        "$10\\text{ kW}$",
        "$40\\text{ kW}$",
        "$160\\text{ kW}$",
        "$20\\text{ kW}$"
      ],
      "answer": 0,
      "explanation": "En parallèle, les puissances se partagent équitablement : $40 / 4 = 10\\text{ kW}$ par moteur."
    },
    {
      "lessonId": "meca_f5",
      "question": "Dans un réducteur de vitesse ($\\omega_s < \\omega_m$), que fait le couple entre l'entrée moteur et la sortie charge ?",
      "choices": [
        "Il augmente ($C_s > C_m$)",
        "Il diminue ($C_s < C_m$)",
        "Il reste identique",
        "Il s'annule"
      ],
      "answer": 0,
      "explanation": "À puissance (quasi) conservée ($P = C\\omega$), baisser la vitesse augmente proportionnellement le couple !"
    },
    {
      "lessonId": "meca_f6",
      "question": "Un bloc de poids $N = 200\\text{ N}$ repose sur un plan horizontal avec un coefficient d'adhérence $f = 0{,}30$. Quelle force horizontale maximale peut-on appliquer sans qu'il glisse ?",
      "choices": [
        "$60\\text{ N}$",
        "$200\\text{ N}$",
        "$667\\text{ N}$",
        "$30\\text{ N}$"
      ],
      "answer": 0,
      "explanation": "Condition d'adhérence de Coulomb : $T_{\\max} = f \\cdot N = 0{,}30 \\times 200 = 60\\text{ N}$."
    },
    {
      "lessonId": "meca_f6",
      "question": "Un bloc immobile ($V_g = 0$) de poids $N = 100\\text{ N}$ ($f = 0{,}5$) est tiré horizontalement par une force $F = 20\\text{ N}$. Que vaut l'effort tangentiel de frottement $T$ ?",
      "choices": [
        "$20\\text{ N}$ (donné par le PFS, car $20 \\le 50\\text{ N}$)",
        "$50\\text{ N}$ ($f\\cdot N$)",
        "$0\\text{ N}$",
        "$100\\text{ N}$"
      ],
      "answer": 0,
      "explanation": "Piège classique : en adhérence, $T$ équilibre exactement la sollicitation ($20\\text{ N}$) tant qu'il reste inférieur au seuil $f\\cdot N = 50\\text{ N}$ !"
    },
    {
      "lessonId": "meca_f6",
      "question": "Un système vis-écrou a un angle d'hélice $\\alpha = 4^\\circ$ et un angle de frottement $\\varphi = 9^\\circ$. Ce mécanisme est :",
      "choices": [
        "<strong>Irréversible</strong> ($\\alpha < \\varphi$)",
        "Réversible",
        "De rendement supérieur à $80\\,\\%$",
        "Impossible à actionner"
      ],
      "answer": 0,
      "explanation": "Comme $\\alpha < \\varphi$, la charge ne peut pas redescendre seule : le système est irréversible."
    },
    {
      "lessonId": "meca_f2",
      "question": "En 3D, combien d'inconnues statiques introduit une liaison <strong>rotule</strong> parfaite ?",
      "choices": [
        "$3$ ($X, Y, Z$ ; les 3 moments sont nuls)",
        "$5$",
        "$1$",
        "$6$"
      ],
      "answer": 0,
      "explanation": "La rotule laisse les 3 rotations libres (3 moments nuls) et bloque les 3 translations ($X, Y, Z$)."
    }
  ]
};
