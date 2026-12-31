window.AGREG_DATA.elec = {
  "id": "elec",
  "shortTitle": "3. Électricité",
  "title": "Électricité & Électrotechnique (Triphasé, MAS, MCC & Motorisation)",
  "icon": "⚡",
  "criticite": "Fréquent",
  "epreuve": "Épreuve 1 (4/5)",
  "ready": true,
  "description": "Un fort levier de différenciation en Épreuve 1 (très peu de candidats maîtrisent cette partie selon le jury) : alternatif sinusoïdal, triphasé étoile/triangle & cos φ, Machine Asynchrone (glissement, modèle R/g), variateurs, services S1/S6, MCC & électronique de puissance.",
  "lessons": [
    {
      "id": "elec_f1",
      "shortTitle": "F1. Alternatif & Puissances",
      "title": "Fiche 1 — Lois générales, alternatif sinusoïdal & triangle des puissances",
      "criticite": "Indispensable",
      "readTime": "12 min",
      "annales": "E1 2022, E1 2024, E1 2025 (Q13–14, Q22), E1 2026 (Q18–26)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Loi d'Ohm :</strong> en continu $U = R\\cdot I$ &nbsp;|&nbsp; en alternatif sinusoïdal $U = |\\underline{Z}|\\cdot I$ avec $|\\underline{Z}| = \\sqrt{R^2 + X^2}$.</li>\n                <li><strong>Pulsation du réseau :</strong> $\\omega = 2\\pi f$ (à $f = 50\\text{ Hz}$, $\\omega = 100\\pi \\approx \\mathbf{314{,}2\\text{ rad/s}}$).</li>\n                <li><strong>Puissances en monophasé :</strong>\n                  $$P = U\\cdot I\\cdot\\cos\\varphi\\text{ [W]} \\quad|\\quad Q = U\\cdot I\\cdot\\sin\\varphi\\text{ [var]} \\quad|\\quad S = U\\cdot I = \\sqrt{P^2 + Q^2}\\text{ [VA]}$$\n                </li>\n                <li><strong>Facteur de puissance :</strong> $\\cos\\varphi = \\dfrac{P}{S}$ (toujours entre $0$ et $1$).</li>\n                <li><strong>Bilan moteur :</strong> $\\eta = \\dfrac{P_{\\text{utile (arbre)}}}{P_{\\text{absorbée (élec)}}} \\implies P_a = \\dfrac{P_u}{\\eta}$ (et $P_{\\text{Joule}} = R I^2$ par résistance).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Comprendre simplement P, Q et S (le triangle des puissances)",
          "html": "\n                      <p>En courant continu (une pile), la puissance est juste $P = U\\cdot I$. En courant alternatif sinusoïdal ($50\\text{ Hz}$), les bobines des moteurs créent un décalage dans le temps (un déphasage $\\varphi$) entre la tension et le courant. On distingue alors <strong>3 puissances</strong> reliées par Pythagore :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 170\" width=\"440\" height=\"162\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Analogie de la bière / flux -->\n    <rect x=\"6\" y=\"8\" width=\"208\" height=\"154\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"110\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">Image mentale : P, Q et S</text>\n    <!-- Verre / barre -->\n    <rect x=\"28\" y=\"42\" width=\"44\" height=\"28\" fill=\"rgba(245,158,11,0.30)\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n    <text x=\"50\" y=\"60\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#b45309\">Q</text>\n    <rect x=\"28\" y=\"70\" width=\"44\" height=\"72\" fill=\"rgba(22,163,74,0.28)\" stroke=\"#16a34a\" stroke-width=\"1.8\"/>\n    <text x=\"50\" y=\"110\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#166534\">P</text>\n    <text x=\"82\" y=\"55\" font-size=\"10\" font-weight=\"bold\" fill=\"#d97706\">Q (var) : champ</text>\n    <text x=\"82\" y=\"68\" font-size=\"9.5\" fill=\"#64748b\">magnétique (bobines)</text>\n    <text x=\"82\" y=\"96\" font-size=\"10\" font-weight=\"bold\" fill=\"#16a34a\">P (W) : puissance</text>\n    <text x=\"82\" y=\"109\" font-size=\"9.5\" fill=\"#64748b\">utile (travail / chaleur)</text>\n    <text x=\"82\" y=\"134\" font-size=\"10\" font-weight=\"bold\" fill=\"#2563eb\">S (VA) : total qui</text>\n    <text x=\"82\" y=\"147\" font-size=\"9.5\" fill=\"#64748b\">dimensionne les câbles</text>\n\n    <!-- Droite : Triangle des puissances -->\n    <rect x=\"226\" y=\"8\" width=\"228\" height=\"154\" rx=\"8\" fill=\"rgba(22,163,74,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"340\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">Triangle des puissances (Pythagore)</text>\n    <polygon points=\"256,130 398,130 398,52\" fill=\"rgba(37,99,235,0.12)\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n    <rect x=\"388\" y=\"120\" width=\"10\" height=\"10\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"1.5\"/>\n    <text x=\"327\" y=\"146\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#16a34a\">P = S·cos(φ) [W]</text>\n    <text x=\"404\" y=\"95\" font-size=\"11\" font-weight=\"bold\" fill=\"#d97706\">Q [var]</text>\n    <text x=\"308\" y=\"82\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">S = √(P²+Q²)</text>\n    <path d=\"M 294 130 A 38 38 0 0 0 289 112\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2\"/>\n    <text x=\"300\" y=\"124\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">φ</text>\n  </svg>\n  <div class=\"svg-caption\">En alternatif, le courant crée à la fois du travail utile (P) et du champ magnétique (Q). Plus cos(φ) est proche de 1, moins on transporte de courant inutile !</div>\n</div>\n\n                      <p><strong>Théorème de Boucherot (très pratique !) :</strong> sur toute une installation, les puissances actives $P$ <strong>s'additionnent</strong> ($P_{\\text{tot}} = \\sum P_i$) et les puissances réactives $Q$ <strong>s'additionnent</strong> ($Q_{\\text{tot}} = \\sum Q_i$). En revanche, on n'additionne JAMAIS directement des $S$ : on recalcule $S_{\\text{tot}} = \\sqrt{P_{\\text{tot}}^2 + Q_{\\text{tot}}^2}$.</p>\n                    "
        },
        {
          "heading": "2. Bilan énergétique d'un moteur électrique",
          "html": "\n                      <p>Retiens une règle absolue quand tu lis une fiche technique ou une plaque signalétique de moteur (E1 2025 DT8/DT10, E1 2026 DT8) : <strong>la puissance nominale affichée ($13{,}5\\text{ kW}$, $15\\text{ kW}$...) est toujours la puissance mécanique UTILE $P_u$ disponible sur l'arbre</strong>, jamais la puissance électrique consommée !</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 140\" width=\"440\" height=\"134\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"eArrB\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#2563eb\"/></marker>\n      <marker id=\"eArrG\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#16a34a\"/></marker>\n      <marker id=\"eArrR\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#dc2626\"/></marker>\n    </defs>\n    <!-- Entrée électrique -->\n    <rect x=\"8\" y=\"24\" width=\"122\" height=\"58\" rx=\"8\" fill=\"rgba(37,99,235,0.12)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <text x=\"69\" y=\"46\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#1e3a8a\">Puissance absorbée</text>\n    <text x=\"69\" y=\"65\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#2563eb\">P_a = √3·U·I·cosφ</text>\n\n    <line x1=\"130\" y1=\"53\" x2=\"168\" y2=\"53\" stroke=\"#2563eb\" stroke-width=\"3\" marker-end=\"url(#eArrB)\"/>\n\n    <!-- Moteur -->\n    <rect x=\"172\" y=\"18\" width=\"116\" height=\"70\" rx=\"10\" fill=\"rgba(245,158,11,0.12)\" stroke=\"#d97706\" stroke-width=\"2\"/>\n    <text x=\"230\" y=\"46\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#b45309\">MOTEUR</text>\n    <text x=\"230\" y=\"66\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#334155\">η = P_u / P_a</text>\n\n    <line x1=\"288\" y1=\"53\" x2=\"326\" y2=\"53\" stroke=\"#16a34a\" stroke-width=\"3\" marker-end=\"url(#eArrG)\"/>\n\n    <!-- Sortie mécanique -->\n    <rect x=\"330\" y=\"24\" width=\"122\" height=\"58\" rx=\"8\" fill=\"rgba(22,163,74,0.12)\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <text x=\"391\" y=\"46\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#166534\">Puissance utile</text>\n    <text x=\"391\" y=\"65\" text-anchor=\"middle\" font-size=\"10.5\" fill=\"#16a34a\">P_u = C_u · Ω</text>\n\n    <!-- Pertes -->\n    <line x1=\"230\" y1=\"88\" x2=\"230\" y2=\"114\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#eArrR)\"/>\n    <text x=\"230\" y=\"130\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">Pertes (Joule RI², fer, mécaniques) = P_a − P_u</text>\n  </svg>\n  <div class=\"svg-caption\">La puissance indiquée sur la plaque signalétique d'un moteur est TOUJOURS sa puissance mécanique UTILE P_u (sur l'arbre) !</div>\n</div>\n"
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Croire que la puissance nominale plaque = puissance électrique absorbée :</strong> faux ! Pour trouver la facture électrique ou le courant $I$, il faut <strong>diviser</strong> $P_u$ par le rendement $\\eta$ : $P_a = P_u / \\eta$.</li>\n                <li><strong>Confondre $\\cos\\varphi$ (facteur de puissance) et $\\eta$ (rendement) :</strong> un moteur peut avoir $\\eta = 0{,}90$ et $\\cos\\varphi = 0{,}80$ ; les deux sont différents et tous deux $< 1$.</li>\n                <li><strong>Oublier que $\\omega = 2\\pi f = 314{,}2\\text{ rad/s}$</strong> (en $50\\text{ Hz}$), et non $50$ !</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (inspiré Q22 E1 2025 — Agitateur Val de Briey) :</strong> Un moteur asynchrone de puissance nominale $P_N = 15\\text{ kW}$ fournit une puissance mécanique utile $P_u = 8\\,500\\text{ W}$ à $850\\text{ tr/min}$. À ce taux de charge, son rendement lu sur la fiche constructeur vaut $\\eta = 87\\,\\%$. Calculer le taux de charge et la puissance électrique absorbée $P_{\\text{abs}}$.</p>\n              <p><strong>1. Taux de charge :</strong> $\\text{Taux} = \\dfrac{P_u}{P_N} = \\dfrac{8\\,500}{15\\,000} \\approx \\mathbf{56{,}7\\,\\%}$ (proche de $50\\,\\%$, ce qui justifie $\\eta \\approx 87\\,\\%$).</p>\n              <p><strong>2. Expression littérale :</strong> $\\eta = \\dfrac{P_u}{P_{\\text{abs}}} \\implies P_{\\text{abs}} = \\dfrac{P_u}{\\eta}$.</p>\n              <p><strong>3. Application numérique :</strong> $P_{\\text{abs}} = \\dfrac{8\\,500}{0{,}87} \\approx \\mathbf{9\\,770\\text{ W} \\approx 9{,}77\\text{ kW}}$.</p>\n              <p><strong>4. Vérification :</strong> $P_{\\text{abs}} > P_u$ (les pertes internes représentent $1\\,270\\text{ W}$ dissipés en chaleur).</p>\n            "
    },
    {
      "id": "elec_f2",
      "shortTitle": "F2. Triphasé, cos φ & Neutre",
      "title": "Fiche 2 — Systèmes triphasés (Étoile / Triangle), Relèvement cos φ & Régimes de neutre",
      "criticite": "Indispensable",
      "readTime": "15 min",
      "annales": "E1 2026 (Q18–Q20 LuneXplorer), E1 2025 (DT8/DT10), E1 2022",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Deux tensions sur un réseau triphasé 230/400 V :</strong>\n                  <ul>\n                    <li><strong>Tension simple $V$</strong> (entre 1 Phase et le Neutre) $= \\mathbf{230\\text{ V}}$.</li>\n                    <li><strong>Tension composée $U$</strong> (entre 2 Phases) $= \\mathbf{400\\text{ V}} = \\sqrt{3}\\cdot V$ (car $230 \\times \\sqrt{3} \\approx 400$).</li>\n                  </ul>\n                </li>\n                <li><strong>Couplage Étoile ($Y$) :</strong> chaque bobine reçoit $V = U/\\sqrt{3} = 230\\text{ V}$, et le courant bobine $J = I$ (courant de ligne).</li>\n                <li><strong>Couplage Triangle ($\\Delta$) :</strong> chaque bobine reçoit $U = 400\\text{ V}$, et le courant bobine $J = I/\\sqrt{3}$.</li>\n                <li><strong>Puissances en triphasé (valable en Étoile ET en Triangle !) :</strong>\n                  $$P = \\sqrt{3}\\,U\\,I\\,\\cos\\varphi \\quad|\\quad Q = \\sqrt{3}\\,U\\,I\\,\\sin\\varphi \\quad|\\quad S = \\sqrt{3}\\,U\\,I$$\n                </li>\n                <li><strong>Relèvement du facteur de puissance ($\cos\varphi_1 \to \cos\varphi_2$) :</strong> batterie de condensateurs fournissant $Q_c = P\\cdot(\\tan\\varphi_1 - \\tan\\varphi_2)$ (capacité par condensateur en Triangle : $C_\\Delta = \\dfrac{Q_c}{3\\,\\omega\\,U^2}$).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Étoile ou Triangle : comment choisir le bon couplage sans jamais se tromper ?",
          "html": "\n                      <p>Sur la plaque signalétique d'un moteur triphasé, on lit toujours deux tensions (ex. <strong>230/400 V</strong> ou <strong>400/690 V</strong>). La règle est ultra-simple : <strong>le plus petit chiffre est la tension maximale qu'un enroulement (une bobine) supporte sans griller</strong>.</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 185\" width=\"440\" height=\"176\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Couplage ÉTOILE (Y) -->\n    <rect x=\"6\" y=\"8\" width=\"218\" height=\"168\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"115\" y=\"26\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">Couplage ÉTOILE (Y)</text>\n    <!-- Centre neutre N -->\n    <circle cx=\"96\" cy=\"94\" r=\"4\" fill=\"#0f172a\"/>\n    <text x=\"104\" y=\"98\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">N</text>\n    <!-- 3 branches -->\n    <line x1=\"96\" y1=\"94\" x2=\"96\" y2=\"46\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n    <line x1=\"96\" y1=\"94\" x2=\"54\" y2=\"122\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n    <line x1=\"96\" y1=\"94\" x2=\"138\" y2=\"122\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n    <!-- Bobines (rectangles) -->\n    <rect x=\"90\" y=\"56\" width=\"12\" height=\"24\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <rect x=\"65\" y=\"102\" width=\"22\" height=\"11\" transform=\"rotate(-33 76 107)\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <rect x=\"105\" y=\"102\" width=\"22\" height=\"11\" transform=\"rotate(33 116 107)\" fill=\"#ffffff\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <!-- Phases -->\n    <text x=\"96\" y=\"42\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">Ph1</text>\n    <text x=\"42\" y=\"128\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">Ph2</text>\n    <text x=\"150\" y=\"128\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">Ph3</text>\n    <!-- Tension simple V -->\n    <text x=\"172\" y=\"64\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#16a34a\">V = U/√3</text>\n    <text x=\"172\" y=\"79\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#16a34a\">= 230 V</text>\n    <text x=\"172\" y=\"100\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">J = I</text>\n    <text x=\"115\" y=\"152\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#1e3a8a\">Chaque bobine reçoit V = 230 V</text>\n    <text x=\"115\" y=\"166\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#64748b\">Moteur 230/400V sur réseau 400V</text>\n\n    <!-- Droite : Couplage TRIANGLE (Δ) -->\n    <rect x=\"236\" y=\"8\" width=\"218\" height=\"168\" rx=\"8\" fill=\"rgba(245,158,11,0.05)\" stroke=\"#cbd5e1\"/>\n    <text x=\"345\" y=\"26\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#b45309\">Couplage TRIANGLE (Δ)</text>\n    <!-- Triangle -->\n    <polygon points=\"325,48 282,122 368,122\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.5\"/>\n    <rect x=\"314\" y=\"116\" width=\"22\" height=\"12\" fill=\"#ffffff\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n    <rect x=\"292\" y=\"78\" width=\"22\" height=\"12\" transform=\"rotate(-60 303 84)\" fill=\"#ffffff\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n    <rect x=\"336\" y=\"78\" width=\"22\" height=\"12\" transform=\"rotate(60 347 84)\" fill=\"#ffffff\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n    <text x=\"325\" y=\"42\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">Ph1</text>\n    <text x=\"270\" y=\"128\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">Ph2</text>\n    <text x=\"380\" y=\"128\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">Ph3</text>\n    <text x=\"412\" y=\"66\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">U = 400 V</text>\n    <text x=\"412\" y=\"86\" text-anchor=\"middle\" font-size=\"10\" fill=\"#334155\">J = I/√3</text>\n    <text x=\"345\" y=\"152\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#92400e\">Chaque bobine reçoit U = 400 V</text>\n    <text x=\"345\" y=\"166\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#64748b\">Moteur 400/690V sur réseau 400V</text>\n  </svg>\n  <div class=\"svg-caption\">Règle infaillible : on compare la PLUS PETITE tension de la plaque moteur (tension max d'une bobine) avec U = 400 V du réseau !</div>\n</div>\n\n                      <table class=\"data-table\">\n                        <thead><tr><th>Plaque moteur</th><th>Tension max d'1 bobine</th><th>Réseau 230/400 V (U = 400 V)</th><th>Couplage obligatoire</th></tr></thead>\n                        <tbody>\n                          <tr><td><strong>230 / 400 V</strong> (E1 2026)</td><td>$230\\text{ V}$</td><td>$U = 400\\text{ V}$ est trop grand ! Il faut $V = 230\\text{ V}$</td><td><strong>ÉTOILE ($Y$)</strong></td></tr>\n                          <tr><td><strong>400 / 690 V</strong> (E1 2025)</td><td>$400\\text{ V}$</td><td>$U = 400\\text{ V}$ correspond exactement !</td><td><strong>TRIANGLE ($\\Delta$)</strong></td></tr>\n                        </tbody>\n                      </table>\n                    "
        },
        {
          "heading": "2. Retenir les formules de puissance triphasée en 1 coup d'œil",
          "html": "\n                      <p>En triphasé équilibré, la puissance totale vaut <strong>3 fois la puissance d'une seule phase</strong> : $P = 3\\cdot V\\cdot J\\cdot\\cos\\varphi$.</p>\n                      <ul>\n                        <li>En Étoile : $V = U/\\sqrt{3}$ et $J = I \\implies P = 3\\cdot\\frac{U}{\\sqrt{3}}\\cdot I\\cos\\varphi = \\mathbf{\\sqrt{3}\\,U\\,I\\cos\\varphi}$.</li>\n                        <li>En Triangle : $V_{\\text{bob}} = U$ et $J = I/\\sqrt{3} \\implies P = 3\\cdot U\\cdot\\frac{I}{\\sqrt{3}}\\cos\\varphi = \\mathbf{\\sqrt{3}\\,U\\,I\\cos\\varphi}$.</li>\n                      </ul>\n                      <p><em>Magique :</em> que le moteur soit couplé en Étoile ou en Triangle, la formule vue depuis le réseau est <strong>toujours $P = \\sqrt{3}\\,U\\,I\\cos\\varphi$</strong> !</p>\n                    "
        },
        {
          "heading": "3. Relèvement du cos φ & Régimes de neutre (TT, TN, IT)",
          "html": `
            <p><strong>Relèvement du facteur de puissance :</strong> un $\\cos\\varphi$ trop faible ($< 0{,}93$) entraîne des pénalités Enedis et surdimensionne les câbles. On branche en parallèle une <strong>batterie de condensateurs</strong> (qui fournit du réactif négatif $-Q_c$) :</p>
            $$Q_c = P\\cdot(\\tan\\varphi_1 - \\tan\\varphi_2) \\qquad\\implies\\qquad C_\\Delta = \\frac{Q_c}{3\\,\\omega\\,U^2} \\quad (\\text{3 fois plus petite qu'en Étoile !})$$
            <p><strong>Les 3 régimes de neutre (Schémas de Liaison à la Terre — sécurité électrique) :</strong></p>
            <table class="data-table">
              <thead><tr><th>Schéma</th><th>Neutre transfo / Masses</th><th>Comportement au 1er défaut d'isolement</th></tr></thead>
              <tbody>
                <tr><td><strong>TT</strong> (Domestique / Public)</td><td>Neutre à la <strong>T</strong>erre / Masses à la <strong>T</strong>erre</td><td>Coupure immédiate par <strong>DDR</strong> (différentiel 30 mA).</td></tr>
                <tr><td><strong>TN</strong> (Industrie / Tertiaire)</td><td>Neutre à la <strong>T</strong>erre / Masses au <strong>N</strong>eutre</td><td>Défaut = court-circuit phase-neutre $\\to$ coupure par <strong>disjoncteur</strong>.</td></tr>
                <tr><td><strong>IT</strong> (Hôpital / Site critique)</td><td>Neutre <strong>I</strong>solé / Masses à la <strong>T</strong>erre</td><td><strong>Pas de coupure au 1er défaut</strong> (continuité de service + alarme CPI) ; coupure obligatoire au 2e défaut.</td></tr>
              </tbody>
            </table>
          `
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Confondre $U$ (400 V) et $V$ (230 V) :</strong> dans $P = \\sqrt{3}\\,U\\,I\\cos\\varphi$, $U$ est la tension <em>entre phases</em> ($400\\text{ V}$), tandis que dans le schéma équivalent d'une phase (Q20–Q21 E1 2026), on utilise $V = 230\\text{ V}$ !</li>\n                <li><strong>Oublier le facteur $3$</strong> quand on passe d'une phase au moteur complet (ex. puissance transmise au rotor $P_{tr} = \\mathbf{3}\\cdot\\frac{R}{g}\\cdot I^2$).</li>\n                <li><strong>Inverser les couplages :</strong> un moteur 230/400 V branché en Triangle sur un réseau 400 V reçoit $400\\text{ V}$ sur des bobines de $230\\text{ V}$ $\\implies$ il grille !</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (Q18 & Q20 E1 2026 — Moteur HQL 100X Oemer) :</strong> Le moteur $13{,}5\\text{ kW}$ porte l'indication $230/400\\text{ V}$ — $50\\text{ Hz}$ — $I_n = 27{,}2\\text{ A}$ — $\\cos\\varphi = 0{,}80$. Il est alimenté par le réseau triphasé $400\\text{ V}$ entre phases et couplé en étoile. 1) Quelle est la tension efficace $V$ aux bornes d'un enroulement statorique ? 2) Calculer la puissance absorbée $P_a$ et le rendement nominal $\\eta$.</p>\n              <p><strong>1. Tension aux bornes d'un enroulement (couplage étoile) :</strong>\n              $$V = \\frac{U}{\\sqrt{3}} = \\frac{400}{\\sqrt{3}} \\approx \\mathbf{230\\text{ V}}$$ (tension simple, parfaitement adaptée à un moteur 230/400 V).</p>\n              <p><strong>2. Puissance électrique absorbée :</strong>\n              $$P_a = \\sqrt{3}\\cdot U\\cdot I_n\\cdot\\cos\\varphi = \\sqrt{3}\\times 400 \\times 27{,}2 \\times 0{,}80 \\approx \\mathbf{15\\,076\\text{ W} \\approx 15{,}1\\text{ kW}}$$</p>\n              <p><strong>3. Rendement nominal :</strong> $\\eta = \\dfrac{P_u}{P_a} = \\dfrac{13\\,500}{15\\,076} \\approx \\mathbf{89{,}5\\,\\%}$ (cohérent avec les $89{,}8\\,\\%$ du catalogue DT8 !).</p>\n            "
    },
    {
      "id": "elec_f3",
      "shortTitle": "F3. MAS : Synchronisme & Glissement",
      "title": "Fiche 3 — Machine Asynchrone (MAS) : synchronisme, paires de pôles, glissement & zone linéaire",
      "criticite": "Indispensable",
      "readTime": "13 min",
      "annales": "E1 2026 (Q19 paires de pôles), E1 2025 (DT10), E1 2022 (zone linéaire C = K(ns - n))",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Vitesse de synchronisme (du champ tournant statorique) :</strong>\n                  $$n_s\\text{ [tr/min]} = \\frac{60\\cdot f}{p} \\qquad\\text{ou}\\qquad \\Omega_s\\text{ [rad/s]} = \\frac{\\omega}{p} = \\frac{2\\pi f}{p}$$\n                  avec $f$ la fréquence ($50\\text{ Hz}$) et $p$ le <strong>nombre de paires de pôles</strong> (entier : $1, 2, 3\\dots$).\n                </li>\n                <li><strong>Vitesses de synchronisme à $50\\text{ Hz}$ à connaître de tête :</strong> $p=1 \\to 3000\\text{ tr/min}$ ; $p=2 \\to 1500$ ; $p=3 \\to 1000$ ; $p=4 \\to 750$.</li>\n                <li><strong>Glissement $g$ (sans unité, ou en %) :</strong>\n                  $$g = \\frac{n_s - n}{n_s} = \\frac{\\Omega_s - \\Omega}{\\Omega_s} \\implies n = n_s\\cdot(1 - g)$$\n                  Au démarrage ($n = 0$) : $\\mathbf{g = 1}$. À vide ($n \\approx n_s$) : $g \\approx 0$. En charge nominale : $g \\approx 1\\text{ à }5\\,\\%$.\n                </li>\n                <li><strong>Zone utile (linéaire, E1 2022) :</strong> autour du point nominal, la courbe couple-vitesse est une droite : $\\mathbf{C_m = K\\cdot(n_s - n)}$.</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Comment fonctionne une Machine Asynchrone (et d'où vient le glissement) ?",
          "html": "\n                      <p>Les 3 bobines du stator alimentées en triphasé créent un <strong>champ magnétique qui tourne</strong> à la vitesse exacte $n_s = 60f/p$. Ce champ entraîne le rotor par induction — mais pour qu'il y ait un courant induit (et donc un couple), le rotor doit toujours tourner <strong>un tout petit peu moins vite</strong> que le champ ($n < n_s$). C'est cet écart relatif qu'on appelle le <strong>glissement $g$</strong> :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 165\" width=\"440\" height=\"158\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Stator champ tournant + Rotor -->\n    <rect x=\"6\" y=\"8\" width=\"212\" height=\"148\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"112\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">Pourquoi « Asynchrone » ?</text>\n    <circle cx=\"82\" cy=\"88\" r=\"46\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"3\" stroke-dasharray=\"6,4\"/>\n    <circle cx=\"82\" cy=\"88\" r=\"28\" fill=\"rgba(22,163,74,0.18)\" stroke=\"#16a34a\" stroke-width=\"2.5\"/>\n    <text x=\"82\" y=\"85\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#166534\">Rotor</text>\n    <text x=\"82\" y=\"99\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#166534\">n (1480)</text>\n    <text x=\"166\" y=\"64\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#2563eb\">Champ stator</text>\n    <text x=\"166\" y=\"79\" text-anchor=\"middle\" font-size=\"10\" fill=\"#2563eb\">n_s = 60f/p</text>\n    <text x=\"166\" y=\"94\" text-anchor=\"middle\" font-size=\"10\" fill=\"#64748b\">(1500 tr/min)</text>\n    <text x=\"166\" y=\"124\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">n &lt; n_s toujours !</text>\n    <text x=\"112\" y=\"148\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#475569\">Le rotor « court après » le champ tournant</text>\n\n    <!-- Droite : Zone linéaire utile C(n) -->\n    <rect x=\"228\" y=\"8\" width=\"226\" height=\"148\" rx=\"8\" fill=\"rgba(22,163,74,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"341\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#16a34a\">Caractéristique Couple C(n)</text>\n    <line x1=\"252\" y1=\"130\" x2=\"438\" y2=\"130\" stroke=\"#64748b\" stroke-width=\"1.6\"/>\n    <line x1=\"252\" y1=\"130\" x2=\"252\" y2=\"38\" stroke=\"#64748b\" stroke-width=\"1.6\"/>\n    <text x=\"441\" y=\"134\" font-size=\"10\" fill=\"#64748b\">n</text>\n    <text x=\"236\" y=\"44\" font-size=\"10\" fill=\"#64748b\">C</text>\n    <!-- Courbe MAS -->\n    <path d=\"M 252 98 Q 318 96 362 50 L 420 130\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n    <!-- Zone linéaire surlignée -->\n    <line x1=\"376\" y1=\"70\" x2=\"420\" y2=\"130\" stroke=\"#16a34a\" stroke-width=\"4.5\"/>\n    <circle cx=\"362\" cy=\"50\" r=\"4\" fill=\"#dc2626\"/>\n    <text x=\"352\" y=\"44\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#dc2626\">C_max</text>\n    <circle cx=\"252\" cy=\"98\" r=\"4\" fill=\"#d97706\"/>\n    <text x=\"260\" y=\"92\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#d97706\">C_d (g=1)</text>\n    <circle cx=\"420\" cy=\"130\" r=\"4\" fill=\"#0f172a\"/>\n    <text x=\"420\" y=\"144\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">n_s (g=0)</text>\n    <text x=\"340\" y=\"114\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#16a34a\">Zone utile : C = K(n_s−n)</text>\n  </svg>\n  <div class=\"svg-caption\">Le rotor tourne toujours légèrement moins vite que le champ statorique (glissement g de 1 à 5 %). Dans la zone utile (verte), C(n) est une droite !</div>\n</div>\n"
        },
        {
          "heading": "2. Trouver le nombre de paires de pôles p en 2 secondes (Q19 E1 2026)",
          "html": "\n                      <p>Sur une plaque moteur, on te donne toujours la vitesse nominale réelle $n_n$ (par exemple $1480\\text{ tr/min}$ en E1 2026, ou $980\\text{ tr/min}$ en E1 2025, ou $2870\\text{ tr/min}$ en E1 2022). Comme $n_n$ est toujours <strong>juste en dessous</strong> de la vitesse de synchronisme $n_s$ :</p>\n                      <table class=\"data-table\">\n                        <thead><tr><th>Vitesse nominale $n_n$ lue</th><th>Vitesse de synchronisme $n_s$ (juste au-dessus)</th><th>Paires de pôles $p = 60f/n_s$</th><th>Nombre de pôles ($2p$)</th></tr></thead>\n                        <tbody>\n                          <tr><td>$2850\\text{ à }2980\\text{ tr/min}$</td><td>$3000\\text{ tr/min}$</td><td><strong>$p = 1$</strong></td><td>2 pôles</td></tr>\n                          <tr><td>$1420\\text{ à }1490\\text{ tr/min}$</td><td>$1500\\text{ tr/min}$</td><td><strong>$p = 2$</strong></td><td>4 pôles</td></tr>\n                          <tr><td>$940\\text{ à }990\\text{ tr/min}$</td><td>$1000\\text{ tr/min}$</td><td><strong>$p = 3$</strong></td><td>6 pôles</td></tr>\n                          <tr><td>$700\\text{ à }745\\text{ tr/min}$</td><td>$750\\text{ tr/min}$</td><td><strong>$p = 4$</strong></td><td>8 pôles</td></tr>\n                        </tbody>\n                      </table>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Confondre le nombre de pôles ($2p$) et le nombre de PAIRES de pôles ($p$) :</strong> un moteur « 4 pôles » a $\\mathbf{p = 2}$ paires de pôles ($n_s = 60\\times 50 / 2 = 1500\\text{ tr/min}$).</li>\n                <li><strong>Calculer $p$ avec $n_n$ au lieu de $n_s$ :</strong> $p$ est un <strong>entier</strong> ! Si $60\\times 50 / 1480 = 2{,}03$, cela signifie $p = 2$ (et $n_s = 1500\\text{ tr/min}$).</li>\n                <li><strong>Inverser le numérateur du glissement :</strong> $g = (n_s - n)/n_s$ est toujours <strong>positif</strong> en moteur ($0 \\le g \\le 1$).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (E1 2022 — Ventilateur MAS) :</strong> Un moteur asynchrone $50\\text{ Hz}$ tourne à $n_n = 2870\\text{ tr/min}$ pour un couple nominal $C_n = 7{,}32\\text{ N}\\cdot\\text{m}$. 1) Déterminer $p$, $n_s$ et le glissement nominal $g_n$. 2) Déterminer la pente $K$ de la caractéristique linéaire $C(n) = K(n_s - n)$.</p>\n              <p><strong>1. Synchronisme & Paires de pôles :</strong> La vitesse de synchronisme juste supérieure à $2870\\text{ tr/min}$ est $n_s = 3000\\text{ tr/min}$, soit $p = \\dfrac{60\\times 50}{3000} = \\mathbf{1\\text{ paire de pôles}}$ (moteur 2 pôles).</p>\n              <p><strong>2. Glissement nominal :</strong> $g_n = \\dfrac{n_s - n_n}{n_s} = \\dfrac{3000 - 2870}{3000} = \\dfrac{130}{3000} \\approx \\mathbf{0{,}0433 = 4{,}33\\,\\%}$.</p>\n              <p><strong>3. Pente $K$ en zone utile :</strong> $C_n = K(n_s - n_n) \\implies K = \\dfrac{C_n}{n_s - n_n} = \\dfrac{7{,}32}{3000 - 2870} \\approx \\mathbf{0{,}0563\\text{ N}\\cdot\\text{m}\\cdot(\\text{tr/min})^{-1}}$.</p>\n              <p><strong>4. Application :</strong> Pour n'importe quel couple résistant $C_r$ en zone utile, on trouve aussitôt la vitesse : $n = n_s - C_r / K$ !</p>\n            "
    },
    {
      "id": "elec_f4",
      "shortTitle": "F4. Modèle équivalent MAS",
      "title": "Fiche 4 — Schéma équivalent (R/g, X), Couple maximal & Couple de démarrage",
      "criticite": "Fréquent",
      "readTime": "15 min",
      "annales": "E1 2026 (Q21 à Q26 — gros bloc de 6 questions !)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Puissance transmise au rotor (les 3 phases) :</strong> $P_{tr} = 3\\cdot\\dfrac{R}{g}\\cdot I^2 = C_{em}\\cdot\\Omega_s$ (et si pertes méca négligées, $C_m = C_{em}$).</li>\n                <li><strong>Expression du couple moteur en fonction de $g$ :</strong>\n                  $$C_m(g) = \\frac{3 V^2}{\\Omega_s}\\cdot\\frac{\\dfrac{R}{g}}{\\left(\\dfrac{R}{g}\\right)^2 + X^2} = \\frac{3\\,p\\,V^2}{\\omega}\\cdot\\frac{R\\,g}{R^2 + (X\\,g)^2}$$\n                </li>\n                <li><strong>Couple maximal (en dérivant $dC_m/dg = 0$) :</strong> atteint pour $\\mathbf{g_{C\\max} = \\dfrac{R}{X}}$, et vaut :\n                  $$\\mathbf{C_{\\max} = \\frac{3\\,p\\,V^2}{2\\,\\omega\\,X}} \\quad (\\text{ne dépend PAS de } R\\text{ !})$$\n                </li>\n                <li><strong>Couple de démarrage ($n = 0 \\implies g = 1$) :</strong> $\\mathbf{C_d = \\dfrac{3\\,p\\,V^2}{\\omega}\\cdot\\dfrac{R}{R^2 + X^2}}$.</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Tout découle d'un seul petit circuit série (R/g et X)",
          "html": "\n                      <p>Le bloc Q21–Q26 de l'E1 2026 a impressionné beaucoup de candidats, mais il repose uniquement sur <strong>un circuit série de 2 composants</strong> (une résistance fictive $R/g$ et une bobine $X = L\\omega$) soumis à la tension simple $V = 230\\text{ V}$ :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 155\" width=\"440\" height=\"148\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"mArrV\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#2563eb\"/></marker>\n      <marker id=\"mArrI\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#dc2626\"/></marker>\n    </defs>\n    <!-- Schéma équivalent 1 phase -->\n    <rect x=\"6\" y=\"8\" width=\"210\" height=\"138\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"111\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">Modèle 1 phase (E1 2026 Q21)</text>\n    <!-- Fil haut + courant I -->\n    <line x1=\"48\" y1=\"46\" x2=\"152\" y2=\"46\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <line x1=\"74\" y1=\"46\" x2=\"108\" y2=\"46\" stroke=\"#dc2626\" stroke-width=\"2.5\" marker-end=\"url(#mArrI)\"/>\n    <text x=\"90\" y=\"40\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">I</text>\n    <!-- Tension V -->\n    <line x1=\"48\" y1=\"124\" x2=\"48\" y2=\"54\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#mArrV)\"/>\n    <text x=\"34\" y=\"92\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">V</text>\n    <!-- Fil bas -->\n    <line x1=\"48\" y1=\"128\" x2=\"152\" y2=\"128\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <!-- Bobine X = Lω -->\n    <line x1=\"152\" y1=\"46\" x2=\"152\" y2=\"56\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <path d=\"M 152 56 C 164 56, 164 65, 152 65 C 164 65, 164 74, 152 74 C 164 74, 164 83, 152 83\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.2\"/>\n    <text x=\"184\" y=\"73\" font-size=\"11\" font-weight=\"bold\" fill=\"#d97706\">X = Lω</text>\n    <!-- Résistance R/g -->\n    <line x1=\"152\" y1=\"83\" x2=\"152\" y2=\"92\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <rect x=\"142\" y=\"92\" width=\"20\" height=\"28\" fill=\"#ffffff\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <line x1=\"152\" y1=\"120\" x2=\"152\" y2=\"128\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <text x=\"184\" y=\"110\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#16a34a\">R / g</text>\n\n    <!-- Encart formules clés droite -->\n    <rect x=\"226\" y=\"8\" width=\"228\" height=\"138\" rx=\"8\" fill=\"rgba(22,163,74,0.05)\" stroke=\"#16a34a\"/>\n    <text x=\"340\" y=\"26\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#166534\">Les 3 résultats clés (à savoir retrouver)</text>\n    <text x=\"236\" y=\"50\" font-size=\"10.5\" fill=\"#334155\">1. Impédance : |Z|² = (R/g)² + X²</text>\n    <text x=\"236\" y=\"72\" font-size=\"10.5\" fill=\"#334155\">2. Couple max atteint pour :</text>\n    <text x=\"340\" y=\"92\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#dc2626\">g_Cmax = R / X</text>\n    <text x=\"236\" y=\"114\" font-size=\"10.5\" fill=\"#334155\">3. Couple maximal (indépendant de R) :</text>\n    <text x=\"340\" y=\"134\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">C_max = 3·p·V² / (2·ω·X)</text>\n  </svg>\n  <div class=\"svg-caption\">Schéma équivalent simplifié d'une phase statorique (Q21–Q26 E1 2026) : tout découle de la loi d'Ohm I = V/|Z| !</div>\n</div>\n\n                      <p><strong>La chaîne de démonstration en 4 lignes (à savoir refaire les yeux fermés) :</strong></p>\n                      <ol>\n                        <li>Impédance série : $|\\underline{Z}| = \\sqrt{(R/g)^2 + X^2} \\implies I^2 = \\dfrac{V^2}{(R/g)^2 + X^2}$.</li>\n                        <li>Couple moteur : $C_m = \\dfrac{P_{tr}}{\\Omega_s} = \\dfrac{3}{\\Omega_s}\\cdot\\dfrac{R}{g}\\cdot I^2 = \\dfrac{3 V^2}{\\Omega_s}\\cdot\\dfrac{R/g}{(R/g)^2 + X^2}$ (et $\\Omega_s = \\omega/p$).</li>\n                        <li>Maximum ($dC_m/dg = 0$) : la dérivée de $\\dfrac{g}{R^2 + X^2 g^2}$ s'annule quand $R^2 - X^2 g^2 = 0 \\implies \\mathbf{g_{C\\max} = R/X}$.</li>\n                        <li>En remplaçant $g = R/X$ dans $C_m$, $R/g$ devient $X$, donc le dénominateur devient $X^2 + X^2 = 2X^2$ $\\implies \\mathbf{C_{\\max} = \\dfrac{3 p V^2}{2\\omega X}}$.</li>\n                      </ol>\n                      <p><em>Manipule le <strong>Labo 1 interactif (Simulateur MAS)</strong> pour voir comment $R$ décale la position du pic sans changer sa hauteur $C_{\\max}$, tandis que $X$ et $V$ changent $C_{\\max}$ !</em></p>\n                    "
        },
        {
          "heading": "2. Identifier L puis R à partir du catalogue constructeur (Q24 & Q26 E1 2026)",
          "html": "\n                      <ul>\n                        <li><strong>Étape 1 — Trouver $X$ puis $L$ grâce à $C_{\\max}$ :</strong> on lit $C_{\\max}/C_n$ dans le tableau constructeur, on calcule $C_{\\max}$, puis on isole $X = \\dfrac{3 p V^2}{2\\omega C_{\\max}}$ et enfin $L = \\dfrac{X}{\\omega} = \\dfrac{X}{2\\pi f}$.</li>\n                        <li><strong>Étape 2 — Trouver $R$ grâce à $C_d$ ($g = 1$) :</strong> on écrit $C_d = \\dfrac{3 p V^2}{\\omega}\\cdot\\dfrac{R}{R^2 + X^2}$, ce qui donne l'équation du 2nd degré $R^2 - \\left(\\dfrac{3pV^2}{\\omega C_d}\\right)R + X^2 = 0$. Elle donne 2 racines positives : on retient <strong>la plus petite</strong> (qui assure un meilleur rendement !).</li>\n                      </ul>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Mettre $U = 400\\text{ V}$ au lieu de $V = 230\\text{ V}$ dans les formules du modèle équivalent :</strong> $V$ est la tension aux bornes d'<strong>un enroulement</strong> (en étoile sur réseau 400 V, $V = 230\\text{ V}$ !).</li>\n                <li><strong>Oublier le carré sur $\\omega$ quand on passe de $X = L\\omega$ à $L$ :</strong> $C_{\\max} = \\frac{3pV^2}{2\\omega(L\\omega)} = \\frac{3pV^2}{2\\omega^2 L}$ !</li>\n                <li><strong>Retenir la grande racine de $R$ :</strong> une grande résistance rotorique augmenterait les pertes Joule $3RI^2$ et effondrerait le rendement nominal.</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (Q24 E1 2026 — Identification de $L$) :</strong> Moteur HQL 100X : $V = 230\\text{ V}$, $f = 50\\text{ Hz}$ ($\\omega = 100\\pi\\text{ rad/s}$), $p = 2$, $C_n = 86\\text{ N}\\cdot\\text{m}$ et $C_{\\max}/C_n = 2{,}56$. Déterminer $C_{\\max}$, la réactance $X$ et l'inductance de fuite $L$.</p>\n              <p><strong>1. Couple maximal :</strong> $C_{\\max} = 2{,}56 \\times 86 = 220{,}2\\text{ N}\\cdot\\text{m}$.</p>\n              <p><strong>2. Réactance $X$ :</strong> $C_{\\max} = \\dfrac{3 p V^2}{2\\omega X} \\implies X = \\dfrac{3\\times 2\\times 230^2}{2\\times 100\\pi \\times 220{,}2} \\approx \\mathbf{2{,}295\\,\\Omega}$.</p>\n              <p><strong>3. Inductance $L$ :</strong> $X = L\\omega \\implies L = \\dfrac{X}{\\omega} = \\dfrac{2{,}295}{100\\pi} \\approx \\mathbf{0{,}0073\\text{ H} = 7{,}3\\text{ mH}}$.</p>\n              <p><strong>4. Vérification :</strong> Ordre de grandeur cohérent (quelques millihenrys pour un moteur industriel de 13,5 kW).</p>\n            "
    },
    {
      "id": "elec_f5",
      "shortTitle": "F5. Variateurs & Services S1/S6",
      "title": "Fiche 5 — Variateurs de vitesse (commande U/f) & Services moteurs (S1 / S6)",
      "criticite": "Fréquent",
      "readTime": "11 min",
      "annales": "E1 2026 (Q15 déclassement S6-46%), E1 2025 (Q21–Q23 variateur agitateur), E1 2022",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Variateur de vitesse (commande scalaire $U/f = \\text{cte}$) :</strong> pour faire varier la vitesse d'une MAS sans perdre de couple maximal, le variateur baisse la fréquence $f$ <strong>et</strong> la tension $U$ proportionnellement (car $C_{\\max} \\propto (V/f)^2$).</li>\n                <li><strong>Gain énergétique avec un variateur (pompes, ventilateurs, agitateurs) :</strong> pour un couple quadratique ($C_r \\propto n^2$), la puissance évolue comme le <strong>cube de la vitesse</strong> ($P \\propto n^3$) ! Réduire la vitesse de $20\\,\\%$ divise la puissance par deux ($0{,}8^3 = 0{,}51$).</li>\n                <li><strong>Service continu S1 :</strong> fonctionnement permanent à $100\\,\\%$ de $P_N$ (équilibre thermique).</li>\n                <li><strong>Service intermittent S6-$x\\%$ (Q15 E1 2026) :</strong> fonctionnement périodique avec temps en charge $t_{\\text{charge}}$ sur un cycle total $t_{\\text{cycle}}$ :\n                  $$\\mathbf{x\\% = \\frac{t_{\\text{charge}}}{t_{\\text{cycle}}}\\times 100}$$\n                  Plus $x\\%$ est petit, plus le moteur refroidit entre deux cycles, et plus il peut être <strong>sur-sollicité</strong> (ex. $130\\,\\%$ à $145\\,\\%$ de $P_N$).\n                </li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Service continu S1 vs Service intermittent S6 (le « déclassement » E1 2026)",
          "html": "\n                      <p>Un moteur électrique n'est pas limité par sa force mécanique, mais par sa <strong>température</strong> (l'isolant des bobines fond s'il chauffe trop). Si un moteur ne force que 7 minutes toutes les 15 minutes (comme la centrifugeuse LuneXplorer entre deux groupes de visiteurs), il a le temps de refroidir et on peut acheter un moteur plus petit (et moins cher) :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 155\" width=\"440\" height=\"148\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Service S1 continu -->\n    <rect x=\"6\" y=\"8\" width=\"215\" height=\"138\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"113\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">Service S1 (Continu 100 %)</text>\n    <line x1=\"26\" y1=\"118\" x2=\"205\" y2=\"118\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <line x1=\"26\" y1=\"118\" x2=\"26\" y2=\"40\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <rect x=\"28\" y=\"64\" width=\"170\" height=\"53\" fill=\"rgba(37,99,235,0.18)\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <text x=\"113\" y=\"94\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#1e3a8a\">P_nom (100 %)</text>\n    <text x=\"113\" y=\"136\" text-anchor=\"middle\" font-size=\"10\" fill=\"#475569\">Équilibre thermique atteint</text>\n\n    <!-- Droite : Service S6 intermittent -->\n    <rect x=\"234\" y=\"8\" width=\"220\" height=\"138\" rx=\"8\" fill=\"rgba(22,163,74,0.05)\" stroke=\"#16a34a\"/>\n    <text x=\"344\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#166534\">Service S6-x% (Intermittent)</text>\n    <line x1=\"252\" y1=\"118\" x2=\"440\" y2=\"118\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <line x1=\"252\" y1=\"118\" x2=\"252\" y2=\"40\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <line x1=\"252\" y1=\"68\" x2=\"438\" y2=\"68\" stroke=\"#2563eb\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/>\n    <text x=\"436\" y=\"63\" text-anchor=\"end\" font-size=\"9\" fill=\"#2563eb\">100%</text>\n    <!-- Créneaux surpuissants -->\n    <rect x=\"256\" y=\"44\" width=\"44\" height=\"73\" fill=\"rgba(22,163,74,0.28)\" stroke=\"#16a34a\" stroke-width=\"1.8\"/>\n    <rect x=\"300\" y=\"106\" width=\"44\" height=\"11\" fill=\"rgba(148,163,184,0.25)\" stroke=\"#94a3b8\"/>\n    <rect x=\"344\" y=\"44\" width=\"44\" height=\"73\" fill=\"rgba(22,163,74,0.28)\" stroke=\"#16a34a\" stroke-width=\"1.8\"/>\n    <rect x=\"388\" y=\"106\" width=\"44\" height=\"11\" fill=\"rgba(148,163,184,0.25)\" stroke=\"#94a3b8\"/>\n    <text x=\"278\" y=\"82\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#166534\">130%</text>\n    <text x=\"322\" y=\"100\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#64748b\">Refroidit</text>\n    <text x=\"344\" y=\"136\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#166534\">x% = t_charge / t_cycle (E1 2026 Q15)</text>\n  </svg>\n  <div class=\"svg-caption\">En service S6, le moteur refroidit entre deux missions : il peut donc fournir 120 % à 145 % de sa puissance nominale sans griller !</div>\n</div>\n"
        },
        {
          "heading": "2. Pourquoi le variateur de vitesse maintient U/f constant ?",
          "html": "\n                      <p>Regarde la formule du couple maximal vue en Fiche 4 : $C_{\\max} = \\dfrac{3 p V^2}{2\\omega X} = \\dfrac{3 p V^2}{2 (2\\pi f)^2 L} \\propto \\left(\\dfrac{V}{f}\\right)^2$.</p>\n                      <ul>\n                        <li>Si on change $f$ pour régler la vitesse $n_s = 60f/p$ <strong>en gardant le rapport $V/f$ constant</strong>, la courbe $C(n)$ se décale simplement vers la gauche <strong>en gardant exactement la même hauteur $C_{\\max}$</strong> !</li>\n                        <li>Au-delà de la fréquence nominale ($f > 50\\text{ Hz}$), on ne peut plus augmenter la tension $V$ (plafonnée au réseau), donc le couple maximal baisse : c'est le fonctionnement à puissance constante (défluxage).</li>\n                      </ul>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Mal lire la courbe S6 :</strong> si tu calcules S6-46 %, c'est entre S6-40 % et S6-50 %. Par sécurité (approche conservatrice d'ingénieur), on prend la courbe la plus défavorable (S6-50 % = $130\\,\\%$) ou on interpole proprement ($135\\,\\%$).</li>\n                <li><strong>Oublier la conversion minutes $\\leftrightarrow$ secondes</strong> dans $x\\% = t_{\\text{charge}} / t_{\\text{cycle}}$ (420 s / 900 s = 46,7 %, et non 420 / 15 !).</li>\n                <li><strong>Confondre réduction de vitesse et réduction linéaire de puissance :</strong> sur un ventilateur ou un agitateur, $-20\\,\\%$ de vitesse fait baisser la puissance mécanique de près de $50\\,\\%$ ($0{,}8^3 = 0{,}512$ !).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (Q15 E1 2026 — Moteur 13,5 kW en scénario 2g) :</strong> La mission dure $420\\text{ s}$ pour un temps de cycle total de $15\\text{ min}$. Le besoin moteur calculé vaut $17{,}1\\text{ kW}$. Sachant qu'en S6-50 % le moteur admet $130\\,\\%$ de sa puissance nominale ($13{,}5\\text{ kW}$), valider le choix du moteur.</p>\n              <p><strong>1. Conversion dans la même unité :</strong> $t_{\\text{charge}} = 420\\text{ s}$ et $t_{\\text{cycle}} = 15 \\times 60 = 900\\text{ s}$.</p>\n              <p><strong>2. Facteur de marche S6-$x\\%$ :</strong> $x\\% = \\dfrac{420}{900}\\times 100 \\approx \\mathbf{46{,}7\\,\\%}$ (soit un service S6-46 %).</p>\n              <p><strong>3. Puissance admissible (en prenant la courbe sécuritaire S6-50 % $\\to 130\\,\\%$) :</strong>\n              $$P_{\\text{adm}} = 1{,}30 \\times 13{,}5 = \\mathbf{17{,}55\\text{ kW}}$$</p>\n              <p><strong>4. Conclusion :</strong> $P_{\\text{adm}} = 17{,}55\\text{ kW} > 17{,}10\\text{ kW}$ : après prise en compte du service intermittent S6, le moteur de $13{,}5\\text{ kW}$ convient parfaitement !</p>\n            "
    },
    {
      "id": "elec_f6",
      "shortTitle": "F6. MCC & Électronique de puissance",
      "title": "Fiche 6 — Machine à Courant Continu (MCC), Hacheur 4 quadrants & Onduleur MLI",
      "criticite": "Fréquent",
      "readTime": "13 min",
      "annales": "E1 2022–2024 (Vérins électriques, asservissements de position/vitesse, variateurs)",
      "essentials": `
        <ul style="margin:0;padding-left:18px;">
          <li><strong>Les 4 équations fondamentales de la MCC (à aimants permanents, constante $k$ en $\\text{V}\\cdot\\text{s/rad}$ ou $\\text{N}\\cdot\\text{m/A}$) :</strong>
            $$\\mathbf{E = k\\cdot\\Omega} \\quad|\\quad \\mathbf{C_{em} = k\\cdot I} \\quad|\\quad \\mathbf{U = E + R\\cdot I + L\\frac{dI}{dt}} \\quad|\\quad \\mathbf{J\\frac{d\\Omega}{dt} = C_{em} - C_r}$$
            (En régime permanent : $L\\frac{dI}{dt} = 0 \\implies U = k\\Omega + R I$.)
          </li>
          <li><strong>Hacheur (Convertisseur DC $\\to$ DC variable) :</strong> découpe une tension continue $U_0$ à haute fréquence avec un <strong>rapport cyclique $\\alpha \\in [0, 1]$</strong> :
            <ul>
              <li>Hacheur série (1 quadrant) : $\\mathbf{U_{\\text{moy}} = \\alpha \\cdot U_0}$.</li>
              <li>Hacheur en pont en H (4 quadrants, réversible) : $\\mathbf{U_{\\text{moy}} = (2\\alpha - 1)\\cdot U_0}$ (permet les 2 sens de rotation ET le freinage par récupération !).</li>
            </ul>
          </li>
          <li><strong>Onduleur MLI (Convertisseur DC $\\to$ AC triphasé) :</strong> cœur du variateur de vitesse de la MAS ; crée 3 tensions sinusoïdales équivalentes de fréquence $f$ et d'amplitude $U$ réglables par Modulation de Largeur d'Impulsion.</li>
        </ul>
      `,
      "sections": [
        {
          "heading": "1. Modèle électromécanique de la MCC & Pont en H (Hacheur 4Q)",
          "html": `
            <p>La Machine à Courant Continu est l'actionneur roi des sujets d'asservissement (position de volet, robot, vérin) car sa vitesse est directement proportionnelle à la tension $U$ et son couple directement proportionnel au courant $I$ :</p>
            <div class="svg-figure">
              <svg viewBox="0 0 460 155" width="440" height="148" xmlns="http://www.w3.org/2000/svg">
                <!-- Gauche : Modèle MCC -->
                <rect x="6" y="8" width="218" height="138" rx="8" fill="rgba(37,99,235,0.04)" stroke="#cbd5e1"/>
                <text x="115" y="25" text-anchor="middle" font-size="11" font-weight="bold" fill="#2563eb">Modèle MCC (Induit)</text>
                <line x1="34" y1="54" x2="72" y2="54" stroke="#0f172a" stroke-width="2"/>
                <rect x="72" y="45" width="38" height="18" fill="#ffffff" stroke="#d97706" stroke-width="2"/>
                <text x="91" y="58" text-anchor="middle" font-size="10" font-weight="bold" fill="#b45309">R</text>
                <line x1="110" y1="54" x2="146" y2="54" stroke="#0f172a" stroke-width="2"/>
                <circle cx="146" cy="84" r="18" fill="rgba(22,163,74,0.14)" stroke="#16a34a" stroke-width="2.2"/>
                <text x="146" y="88" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">E = kΩ</text>
                <line x1="146" y1="54" x2="146" y2="66" stroke="#0f172a" stroke-width="2"/>
                <line x1="146" y1="102" x2="146" y2="116" stroke="#0f172a" stroke-width="2"/>
                <line x1="34" y1="116" x2="146" y2="116" stroke="#0f172a" stroke-width="2"/>
                <text x="24" y="88" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#2563eb">U</text>
                <text x="54" y="46" font-size="10.5" font-weight="bold" fill="#dc2626">I →</text>
                <text x="115" y="136" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0f172a">U = k·Ω + R·I   •   C_em = k·I</text>

                <!-- Droite : Hacheur / Onduleur -->
                <rect x="234" y="8" width="220" height="138" rx="8" fill="rgba(245,158,11,0.05)" stroke="#cbd5e1"/>
                <text x="344" y="25" text-anchor="middle" font-size="11" font-weight="bold" fill="#b45309">Convertisseurs statiques (MLI)</text>
                <text x="246" y="48" font-size="10" font-weight="bold" fill="#2563eb">• Hacheur (DC → DC) :</text>
                <text x="254" y="64" font-size="9.5" fill="#334155">1Q : U_moy = α · U₀</text>
                <text x="254" y="79" font-size="9.5" fill="#334155">4Q (Pont H) : U_moy = (2α − 1)·U₀</text>
                <line x1="246" y1="90" x2="442" y2="90" stroke="#cbd5e1"/>
                <text x="246" y="108" font-size="10" font-weight="bold" fill="#16a34a">• Onduleur MLI (DC → AC) :</text>
                <text x="254" y="124" font-size="9.5" fill="#334155">Pilote la MAS (f et U variables)</text>
                <text x="254" y="139" font-size="9.2" fill="#64748b">Rendement très élevé (&gt; 95 %)</text>
              </svg>
              <div class="svg-caption">La constante électromécanique k est IDENTIQUE dans E = k·Ω et C = k·I (car en SI, P_em = E·I = C·Ω) !</div>
            </div>
          `
        },
        {
          "heading": "2. Les 4 quadrants de fonctionnement d'une machine électrique",
          "html": `
            <ul>
              <li><strong>Quadrants 1 &amp; 3 (Moteur, $C \\cdot \\Omega > 0$) :</strong> la machine reçoit de l'énergie électrique et entraîne la charge (sens avant ou sens arrière).</li>
              <li><strong>Quadrants 2 &amp; 4 (Génératrice / Freinage, $C \\cdot \\Omega < 0$) :</strong> la charge entraîne la machine (ex. descente d'un ascenseur ou ralentissement d'une centrifugeuse) $\\implies$ énergie mécanique renvoyée vers la batterie ou dissipée dans une résistance de freinage.</li>
            </ul>
          `
        }
      ],
      "traps": `
        <ul style="margin:0;padding-left:18px;">
          <li><strong>Oublier que $k_e = k_t = k$ en unités SI :</strong> si l'énoncé donne la constante de couple $k_t = 0{,}25\\text{ N}\\cdot\\text{m/A}$, alors la constante de vitesse vaut exactement $k_e = 0{,}25\\text{ V}\\cdot\\text{s/rad}$ (attention si $k_e$ est donné en $\\text{V/(1000 tr/min)}$, convertir en $\\text{rad/s}$ !).</li>
          <li><strong>Calculer le courant de démarrage ($\\Omega = 0$) avec $E \\neq 0$ :</strong> à l'arrêt ($\\Omega = 0$), $E = 0$, donc le courant de démarrage vaut $I_d = U / R$ (très élevé !).</li>
          <li><strong>Confondre redresseur (AC $\\to$ DC), hacheur (DC $\\to$ DC) et onduleur (DC $\\to$ AC).</strong></li>
        </ul>
      `,
      "workedExample": `
        <p><strong>Énoncé (MCC pilotée par hacheur 4Q) :</strong> Une MCC ($R = 0{,}8\\,\\Omega$, $k = 0{,}20\\text{ N}\\cdot\\text{m/A}$) est alimentée par un hacheur pont en H sous $U_0 = 24\\text{ V}$ avec un rapport cyclique $\\alpha = 0{,}75$. En régime permanent, le couple résistant vaut $C_r = 0{,}50\\text{ N}\\cdot\\text{m}$ (pertes méca négligées). Calculer $U_{\\text{moy}}$, $I$ et $\\Omega$.</p>
        <p><strong>1. Tension moyenne (pont en H) :</strong> $U_{\\text{moy}} = (2\\alpha - 1)\\cdot U_0 = (2\\times 0{,}75 - 1)\\times 24 = \\mathbf{12{,}0\\text{ V}}$.</p>
        <p><strong>2. Courant en régime permanent :</strong> $C_{em} = C_r = k\\cdot I \\implies I = \\dfrac{0{,}50}{0{,}20} = \\mathbf{2{,}5\\text{ A}}$.</p>
        <p><strong>3. Vitesse de rotation :</strong> $E = U_{\\text{moy}} - R\\cdot I = 12{,}0 - 0{,}8\\times 2{,}5 = 10{,}0\\text{ V} \\implies \\Omega = \\dfrac{E}{k} = \\dfrac{10{,}0}{0{,}20} = \\mathbf{50\\text{ rad/s}}$ (soit $477\\text{ tr/min}$).</p>
      `
    }
  ],
  "flashcards": [
    {
      "id": "elec_fc1",
      "lessonId": "elec_f1",
      "tag": "F1 • Alternatif",
      "front": "Quelle est la pulsation $\\omega$ du réseau électrique français ($f = 50\\text{ Hz}$) ?",
      "back": "$$\\omega = 2\\pi f = 100\\pi \\approx \\mathbf{314{,}2\\text{ rad}\\cdot\\text{s}^{-1}}$$"
    },
    {
      "id": "elec_fc2",
      "lessonId": "elec_f1",
      "tag": "F1 • Puissances",
      "front": "Donner les noms, symboles et unités des 3 puissances en alternatif ($P, Q, S$) et la relation qui les lie.",
      "back": "• Active $P$ [<strong>W</strong>]<br>• Réactive $Q$ [<strong>var</strong>]<br>• Apparente $S$ [<strong>VA</strong>]<br>$$S = \\sqrt{P^2 + Q^2} \\quad ; \\quad \\cos\\varphi = \\frac{P}{S}$$"
    },
    {
      "id": "elec_fc3",
      "lessonId": "elec_f1",
      "tag": "F1 • Puissances",
      "front": "Que dit le théorème de Boucherot pour une installation comprenant plusieurs charges ?",
      "back": "Les puissances <strong>actives $P$ s'additionnent</strong> et les puissances <strong>réactives $Q$ s'additionnent</strong>. Puis $S_{\\text{tot}} = \\sqrt{P_{\\text{tot}}^2 + Q_{\\text{tot}}^2}$ (jamais $\\sum S_i$ !)."
    },
    {
      "id": "elec_fc4",
      "lessonId": "elec_f1",
      "tag": "F1 • Moteur",
      "front": "La puissance nominale indiquée sur la plaque d'un moteur ($15\\text{ kW}$) est-elle sa puissance électrique absorbée ou sa puissance mécanique utile ?",
      "back": "C'est TOUJOURS sa <strong>puissance mécanique utile $P_u$</strong> sur l'arbre ! La puissance électrique absorbée vaut $P_a = P_u / \\eta > P_u$."
    },
    {
      "id": "elec_fc5",
      "lessonId": "elec_f1",
      "tag": "F1 • Lois",
      "front": "Quelle est l'expression des pertes par effet Joule dans une résistance $R$ parcourue par un courant efficace $I$ ?",
      "back": "$$P_J = R\\cdot I^2$$ (En triphasé sur 3 résistances identiques : $P_J = 3\\,R\\,I^2$)."
    },
    {
      "id": "elec_fc6",
      "lessonId": "elec_f1",
      "tag": "F1 • Rendement",
      "front": "Comment relier la puissance mécanique sur l'arbre $P_u$, le couple utile $C_u$, la vitesse $\\Omega$, le rendement $\\eta$ et la puissance absorbée $P_a$ ?",
      "back": "$$P_u = C_u\\cdot\\Omega = \\eta\\cdot P_a$$"
    },
    {
      "id": "elec_fc7",
      "lessonId": "elec_f2",
      "tag": "F2 • Triphasé",
      "front": "Sur le réseau triphasé $230/400\\text{ V}$, quelle relation relie tension composée $U$ (entre phases) et tension simple $V$ (phase-neutre) ?",
      "back": "$$U = \\sqrt{3}\\cdot V$$ ($400\\text{ V} \\approx \\sqrt{3}\\times 230\\text{ V}$)."
    },
    {
      "id": "elec_fc8",
      "lessonId": "elec_f2",
      "tag": "F2 • Couplage",
      "front": "En couplage <strong>Étoile ($Y$)</strong> sur un réseau $230/400\\text{ V}$, quelle tension et quel courant reçoit chaque enroulement ?",
      "back": "Tension : $V = U/\\sqrt{3} = \\mathbf{230\\text{ V}}$ (tension simple).<br>Courant : $J = I$ (courant de ligne)."
    },
    {
      "id": "elec_fc9",
      "lessonId": "elec_f2",
      "tag": "F2 • Couplage",
      "front": "En couplage <strong>Triangle ($\\Delta$)</strong> sur un réseau $230/400\\text{ V}$, quelle tension et quel courant reçoit chaque enroulement ?",
      "back": "Tension : $U = \\mathbf{400\\text{ V}}$ (tension composée).<br>Courant : $J = I/\\sqrt{3}$."
    },
    {
      "id": "elec_fc10",
      "lessonId": "elec_f2",
      "tag": "F2 • Couplage",
      "front": "Quel couplage choisir sur un réseau $400\\text{ V}$ entre phases pour : (1) un moteur $230/400\\text{ V}$ ? (2) un moteur $400/690\\text{ V}$ ?",
      "back": "(1) $230/400\\text{ V} \\implies$ <strong>Étoile ($Y$)</strong> (bobine limitée à 230 V).<br>(2) $400/690\\text{ V} \\implies$ <strong>Triangle ($\\Delta$)</strong> (bobine supporte 400 V)."
    },
    {
      "id": "elec_fc11",
      "lessonId": "elec_f2",
      "tag": "F2 • Triphasé",
      "front": "Donner la formule de la puissance active $P$ absorbée par un récepteur triphasé équilibré (en Étoile ou en Triangle).",
      "back": "$$P = \\sqrt{3}\\cdot U\\cdot I\\cdot\\cos\\varphi$$ (avec $U = 400\\text{ V}$ entre phases et $I$ le courant de ligne)."
    },
    {
      "id": "elec_fc12",
      "lessonId": "elec_f2",
      "tag": "F2 • Triphasé",
      "front": "Comment exprimer la puissance réactive $Q$ et la puissance apparente $S$ en triphasé équilibré ?",
      "back": "$$Q = \\sqrt{3}\\,U\\,I\\,\\sin\\varphi \\qquad ; \\qquad S = \\sqrt{3}\\,U\\,I$$"
    },
    {
      "id": "elec_fc13",
      "lessonId": "elec_f3",
      "tag": "F3 • MAS",
      "front": "Donner la formule de la vitesse de synchronisme $n_s$ (en $\\text{tr/min}$) et $\\Omega_s$ (en $\\text{rad/s}$) d'une MAS.",
      "back": "$$n_s = \\frac{60\\cdot f}{p} \\qquad ; \\qquad \\Omega_s = \\frac{\\omega}{p} = \\frac{2\\pi f}{p}$$ ($p$ = nombre de <strong>paires</strong> de pôles)."
    },
    {
      "id": "elec_fc14",
      "lessonId": "elec_f3",
      "tag": "F3 • MAS",
      "front": "Quelles sont les vitesses de synchronisme à $50\\text{ Hz}$ pour $p = 1, 2, 3, 4$ paires de pôles ?",
      "back": "$p=1 \\to 3000\\text{ tr/min}$<br>$p=2 \\to 1500\\text{ tr/min}$<br>$p=3 \\to 1000\\text{ tr/min}$<br>$p=4 \\to 750\\text{ tr/min}$."
    },
    {
      "id": "elec_fc15",
      "lessonId": "elec_f3",
      "tag": "F3 • Glissement",
      "front": "Donner la définition du glissement $g$ d'une MAS et la relation donnant $n$ en fonction de $n_s$ et $g$.",
      "back": "$$g = \\frac{n_s - n}{n_s} = \\frac{\\Omega_s - \\Omega}{\\Omega_s} \\iff n = n_s(1 - g)$$"
    },
    {
      "id": "elec_fc16",
      "lessonId": "elec_f3",
      "tag": "F3 • Glissement",
      "front": "Que vaut le glissement $g$ : (1) au démarrage ($n=0$) ? (2) à la vitesse de synchronisme ($n=n_s$) ? (3) en régime nominal ?",
      "back": "(1) Démarrage : $\\mathbf{g = 1}$.<br>(2) Synchronisme : $\\mathbf{g = 0}$.<br>(3) Nominal : $g \\approx 1\\text{ à }5\\,\\%$ ($0{,}01$ à $0{,}05$)."
    },
    {
      "id": "elec_fc17",
      "lessonId": "elec_f3",
      "tag": "F3 • MAS",
      "front": "Un moteur triphasé $50\\text{ Hz}$ est annoncé « 6 pôles, $980\\text{ tr/min}$ » (E1 2025). Combien vaut $p$, $n_s$ et $g$ ?",
      "back": "$6\\text{ pôles} \\implies p = 3$ paires de pôles, $n_s = 1000\\text{ tr/min}$ et $g = \\frac{1000 - 980}{1000} = 2\\,\\%$."
    },
    {
      "id": "elec_fc18",
      "lessonId": "elec_f3",
      "tag": "F3 • Zone utile",
      "front": "Quelle équation simple modélise le couple $C_m(n)$ d'une MAS dans sa zone utile (E1 2022) ?",
      "back": "$$C_m = K\\cdot(n_s - n)$$ (droite passant par $C=0$ en $n=n_s$, de pente $K = \\dfrac{C_n}{n_s - n_n}$)."
    },
    {
      "id": "elec_fc19",
      "lessonId": "elec_f4",
      "tag": "F4 • Modèle MAS",
      "front": "Dans le schéma équivalent simplifié d'une phase de MAS (E1 2026), quels deux composants sont en série sous la tension $V$ ?",
      "back": "La réactance de fuite $\\mathbf{X = L\\omega}$ en série avec la résistance fictive $\\mathbf{R/g}$.<br>D'où $|\\underline{Z}|^2 = (R/g)^2 + X^2$."
    },
    {
      "id": "elec_fc20",
      "lessonId": "elec_f4",
      "tag": "F4 • Modèle MAS",
      "front": "Quelle relation lie la puissance transmise au rotor $P_{tr}$ (pour les 3 phases) au couple électromagnétique $C_{em}$ ?",
      "back": "$$P_{tr} = 3\\cdot\\frac{R}{g}\\cdot I^2 = C_{em}\\cdot\\Omega_s$$ (Attention : on divise par $\\Omega_s$, pas par $\\Omega$ !)"
    },
    {
      "id": "elec_fc21",
      "lessonId": "elec_f4",
      "tag": "F4 • Couple max",
      "front": "Pour quelle valeur du glissement $g_{C\\max}$ le couple d'une MAS est-il maximal ?",
      "back": "$$g_{C\\max} = \\frac{R}{X} = \\frac{R}{L\\omega}$$ (obtenu en résolvant $dC_m/dg = 0$, Q22 E1 2026)."
    },
    {
      "id": "elec_fc22",
      "lessonId": "elec_f4",
      "tag": "F4 • Couple max",
      "front": "Donner l'expression du couple maximal $C_{\\max}$ d'une MAS. Dépend-il de la résistance rotorique $R$ ?",
      "back": "$$C_{\\max} = \\frac{3\\,p\\,V^2}{2\\,\\omega\\,X}$$ <strong>Non !</strong> $C_{\\max}$ ne dépend PAS de $R$ (changer $R$ déplace le pic sans changer sa hauteur)."
    },
    {
      "id": "elec_fc23",
      "lessonId": "elec_f4",
      "tag": "F4 • Démarrage",
      "front": "Comment obtenir l'expression du couple de démarrage $C_d$ à partir de $C_m(g)$ ?",
      "back": "On pose $\\mathbf{g = 1}$ : $$C_d = \\frac{3\\,p\\,V^2}{\\omega}\\cdot\\frac{R}{R^2 + X^2}$$"
    },
    {
      "id": "elec_fc24",
      "lessonId": "elec_f4",
      "tag": "F4 • Pertes rotor",
      "front": "Dans une MAS, quelle relation simple relie les pertes Joule rotoriques $P_{Jr}$ à la puissance transmise au rotor $P_{tr}$ et au glissement $g$ ?",
      "back": "$$P_{Jr} = g\\cdot P_{tr}$$ (d'où l'intérêt d'un glissement $g$ et d'une résistance $R$ faibles pour un bon rendement !)."
    },
    {
      "id": "elec_fc25",
      "lessonId": "elec_f5",
      "tag": "F5 • Variateur",
      "front": "Quelle loi de commande utilise un variateur de vitesse pour faire varier $n_s$ tout en gardant le couple maximal $C_{\\max}$ constant ?",
      "back": "La commande scalaire à <strong>$\\dfrac{U}{f} = \\text{constante}$</strong> (car $C_{\\max} \\propto (V/f)^2$)."
    },
    {
      "id": "elec_fc26",
      "lessonId": "elec_f5",
      "tag": "F5 • Variateur",
      "front": "Sur un ventilateur ou un agitateur (couple quadratique $C_r \\propto n^2$), comment évolue la puissance si on réduit la vitesse de $20\\,\\%$ ?",
      "back": "La puissance évolue en $n^3$ : $0{,}8^3 = 0{,}512$, soit près de <strong>$50\\,\\%$ d'économie d'énergie</strong> ! (Q23 E1 2025)"
    },
    {
      "id": "elec_fc27",
      "lessonId": "elec_f5",
      "tag": "F5 • Services",
      "front": "Que signifient les services moteurs normalisés <strong>S1</strong> et <strong>S6-$x\\%$</strong> ?",
      "back": "• <strong>S1</strong> : service continu à charge constante ($100\\,\\%$ de $P_N$).<br>• <strong>S6-$x\\%$</strong> : service périodique à charge intermittente ($x\\% = \\frac{t_{\\text{charge}}}{t_{\\text{cycle}}}\\times 100$)."
    },
    {
      "id": "elec_fc28",
      "lessonId": "elec_f5",
      "tag": "F5 • Services",
      "front": "Pourquoi un moteur en service S6-40 % peut-il fournir jusqu'à $140\\,\\%$ de sa puissance nominale S1 sans danger ?",
      "back": "Parce que la limite d'un moteur est <strong>thermique</strong> : les phases à vide/repos entre deux cycles lui permettent de refroidir."
    },
    {
      "id": "elec_fc29",
      "lessonId": "elec_f5",
      "tag": "F5 • Rendement",
      "front": "Qu'est-ce que le taux de charge d'un moteur ? Comment évolue le rendement $\\eta$ entre $50\\,\\%$ et $100\\,\\%$ de charge ?",
      "back": "Taux de charge $= P_u / P_N$. Le rendement d'un moteur asynchrone est généralement optimal autour de $75\\,\\%$ de charge et reste très bon entre $50\\,\\%$ et $100\\,\\%$."
    },
    {
      "id": "elec_fc30",
      "lessonId": "elec_f5",
      "tag": "F5 • Variateur",
      "front": "Que se passe-t-il si un variateur pilote une MAS au-delà de sa fréquence nominale ($f > 50\\text{ Hz}$, tension plafonnée à $400\\text{ V}$) ?",
      "back": "Comme $V$ ne peut plus augmenter, $V/f$ diminue : le couple maximal <strong>diminue</strong> (zone de fonctionnement à puissance constante)."
    },
    {
      "id": "elec_fc31",
      "lessonId": "elec_f6",
      "tag": "F6 • MCC",
      "front": "Écrire les 3 équations de base d'une <strong>Machine à Courant Continu (MCC)</strong> en régime permanent ($E, C_{em}, U$).",
      "back": "$$E = k\\cdot\\Omega \\qquad ; \\qquad C_{em} = k\\cdot I \\qquad ; \\qquad U = E + R\\cdot I$$ (avec la même constante $k$ en unités SI !)"
    },
    {
      "id": "elec_fc32",
      "lessonId": "elec_f6",
      "tag": "F6 • Hacheur",
      "front": "Donner la tension moyenne $U_{\\text{moy}}$ délivrée par un hacheur (tension bus $U_0$, rapport cyclique $\\alpha$) : (1) 1 quadrant ; (2) 4 quadrants (pont en H).",
      "back": "(1) Hacheur 1Q : $U_{\\text{moy}} = \\alpha\\cdot U_0$.<br>(2) Hacheur 4Q (pont en H) : $\\mathbf{U_{\\text{moy}} = (2\\alpha - 1)\\cdot U_0}$."
    },
    {
      "id": "elec_fc33",
      "lessonId": "elec_f6",
      "tag": "F6 • Convertisseurs",
      "front": "Quel type de conversion réalisent : (1) un redresseur ? (2) un hacheur ? (3) un onduleur ?",
      "back": "(1) Redresseur : AC $\\to$ DC.<br>(2) Hacheur : DC $\\to$ DC variable.<br>(3) Onduleur : DC $\\to$ AC (fréquence/tension variables)."
    },
    {
      "id": "elec_fc34",
      "lessonId": "elec_f2",
      "tag": "F2 • cos φ",
      "front": "Quelle puissance réactive $Q_c$ doit fournir une batterie de condensateurs pour relever le facteur de puissance d'une installation de $\\cos\\varphi_1$ à $\\cos\\varphi_2$ ?",
      "back": "$$Q_c = P\\cdot(\\tan\\varphi_1 - \\tan\\varphi_2)$$"
    },
    {
      "id": "elec_fc35",
      "lessonId": "elec_f2",
      "tag": "F2 • Neutre",
      "front": "Quel régime de neutre (TT, TN ou IT) assure la <strong>continuité de service au 1er défaut d'isolement</strong> (hôpitaux, sites critiques) ?",
      "back": "Le régime <strong>IT</strong> (Neutre isolé) : le 1er défaut ne coupe pas l'alimentation mais déclenche une alarme (CPI)."
    }
  ],
  "qcm": [
    {
      "lessonId": "elec_f1",
      "question": "Une charge consomme $P = 8\\text{ kW}$ et $Q = 6\\text{ kvar}$. Que vaut sa puissance apparente $S$ et son facteur de puissance $\\cos\\varphi$ ?",
      "choices": [
        "$S = 10\\text{ kVA}$ et $\\cos\\varphi = 0{,}80$",
        "$S = 14\\text{ kVA}$ et $\\cos\\varphi = 0{,}57$",
        "$S = 10\\text{ kVA}$ et $\\cos\\varphi = 0{,}60$",
        "$S = 48\\text{ kVA}$ et $\\cos\\varphi = 0{,}80$"
      ],
      "answer": 0,
      "explanation": "$S = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10\\text{ kVA}$, puis $\\cos\\varphi = P/S = 8/10 = 0{,}80$."
    },
    {
      "lessonId": "elec_f1",
      "question": "Un moteur fournit $P_u = 9\\text{ kW}$ sur son arbre avec un rendement $\\eta = 90\\,\\%$. Quelle puissance électrique $P_a$ absorbe-t-il ?",
      "choices": [
        "$10\\text{ kW}$",
        "$8{,}1\\text{ kW}$",
        "$9{,}9\\text{ kW}$",
        "$9{,}0\\text{ kW}$"
      ],
      "answer": 0,
      "explanation": "$P_a = P_u / \\eta = 9 / 0{,}90 = 10\\text{ kW}$ ($1\\text{ kW}$ de pertes)."
    },
    {
      "lessonId": "elec_f1",
      "question": "À la fréquence réseau $f = 50\\text{ Hz}$, quelle est la réactance $X = L\\omega$ d'une inductance $L = 10\\text{ mH}$ ?",
      "choices": [
        "$3{,}14\\,\\Omega$",
        "$0{,}50\\,\\Omega$",
        "$31{,}4\\,\\Omega$",
        "$0{,}314\\,\\Omega$"
      ],
      "answer": 0,
      "explanation": "$X = L\\cdot 2\\pi f = 0{,}010 \\times 100\\pi = \\pi \\approx 3{,}14\\,\\Omega$."
    },
    {
      "lessonId": "elec_f1",
      "question": "Une résistance $R = 2\\,\\Omega$ est parcourue par un courant $I = 10\\text{ A}$. Quelle puissance dissipe-t-elle par effet Joule ?",
      "choices": [
        "$200\\text{ W}$",
        "$20\\text{ W}$",
        "$40\\text{ W}$",
        "$50\\text{ W}$"
      ],
      "answer": 0,
      "explanation": "$P_J = R\\cdot I^2 = 2 \\times 10^2 = 200\\text{ W}$."
    },
    {
      "lessonId": "elec_f2",
      "question": "Un moteur asynchrone porte la mention $230/400\\text{ V}$ et on le branche sur le réseau triphasé standard $230/400\\text{ V}$ ($400\\text{ V}$ entre phases). Quel couplage faut-il réaliser ?",
      "choices": [
        "Couplage Étoile ($Y$) — chaque bobine reçoit $230\\text{ V}$",
        "Couplage Triangle ($\\Delta$) — chaque bobine reçoit $400\\text{ V}$",
        "Peu importe le couplage",
        "Impossible à brancher sur ce réseau"
      ],
      "answer": 0,
      "explanation": "La plus petite tension ($230\\text{ V}$) est la tension max d'une bobine. En Étoile sur un réseau $400\\text{ V}$, chaque bobine reçoit $400/\\sqrt{3} = 230\\text{ V}$ (Q20 E1 2026)."
    },
    {
      "lessonId": "elec_f2",
      "question": "Un moteur porte la mention $400/690\\text{ V}$ (type E1 2025 DT8) sur un réseau triphasé $400\\text{ V}$ entre phases. Quel couplage choisit-on ?",
      "choices": [
        "Couplage Triangle ($\\Delta$)",
        "Couplage Étoile ($Y$)",
        "Couplage monophasé",
        "Il faut un transformateur"
      ],
      "answer": 0,
      "explanation": "Chaque bobine supporte $400\\text{ V}$ : on couple en Triangle pour qu'elle reçoive les $400\\text{ V}$ entre phases."
    },
    {
      "lessonId": "elec_f2",
      "question": "Un moteur triphasé sous $U = 400\\text{ V}$ absorbe un courant de ligne $I = 10\\text{ A}$ avec $\\cos\\varphi = 0{,}5$ ($\\sqrt{3} \\approx 1{,}73$). Quelle est sa puissance active absorbée $P_a$ ?",
      "choices": [
        "$3{,}46\\text{ kW}$",
        "$2{,}00\\text{ kW}$",
        "$6{,}92\\text{ kW}$",
        "$4{,}00\\text{ kW}$"
      ],
      "answer": 0,
      "explanation": "$P_a = \\sqrt{3} \\times 400 \\times 10 \\times 0{,}5 = 1{,}73 \\times 2000 = 3460\\text{ W} = 3{,}46\\text{ kW}$."
    },
    {
      "lessonId": "elec_f2",
      "question": "Dans un récepteur triphasé couplé en Triangle ($\\Delta$) parcouru par un courant de ligne $I = 17{,}3\\text{ A}$, quel est le courant $J$ dans chaque enroulement ?",
      "choices": [
        "$10\\text{ A}$",
        "$17{,}3\\text{ A}$",
        "$30\\text{ A}$",
        "$5{,}8\\text{ A}$"
      ],
      "answer": 0,
      "explanation": "En Triangle, $J = I / \\sqrt{3} = 17{,}3 / 1{,}732 \\approx 10\\text{ A}$."
    },
    {
      "lessonId": "elec_f3",
      "question": "Un moteur asynchrone alimenté en $50\\text{ Hz}$ tourne à $n_n = 1480\\text{ tr/min}$ (E1 2026 Q19). Quel est son nombre de <strong>paires de pôles</strong> $p$ ?",
      "choices": [
        "$p = 2$",
        "$p = 4$",
        "$p = 1$",
        "$p = 3$"
      ],
      "answer": 0,
      "explanation": "$n_s = 1500\\text{ tr/min}$ juste au-dessus de $1480$, donc $p = 60f / n_s = 3000 / 1500 = 2$ paires de pôles (moteur 4 pôles)."
    },
    {
      "lessonId": "elec_f3",
      "question": "Un moteur asynchrone a $n_s = 1500\\text{ tr/min}$ et tourne en charge à $n_n = 1440\\text{ tr/min}$. Quel est son glissement nominal $g_n$ ?",
      "choices": [
        "$4{,}0\\,\\%$",
        "$2{,}0\\,\\%$",
        "$6{,}0\\,\\%$",
        "$0{,}4\\,\\%$"
      ],
      "answer": 0,
      "explanation": "$g_n = (1500 - 1440) / 1500 = 60 / 1500 = 4 / 100 = 4{,}0\\,\\%$."
    },
    {
      "lessonId": "elec_f3",
      "question": "Un moteur asynchrone 6 pôles ($p = 3$) alimenté en $50\\text{ Hz}$ a un glissement de $2\\,\\%$ (DT10 E1 2025). Quelle est sa vitesse réelle de rotation $n$ ?",
      "choices": [
        "$980\\text{ tr/min}$",
        "$1470\\text{ tr/min}$",
        "$1020\\text{ tr/min}$",
        "$950\\text{ tr/min}$"
      ],
      "answer": 0,
      "explanation": "$n_s = 60\\times 50 / 3 = 1000\\text{ tr/min}$, donc $n = 1000\\times(1 - 0{,}02) = 980\\text{ tr/min}$."
    },
    {
      "lessonId": "elec_f3",
      "question": "Dans sa zone linéaire ($n_s = 1500\\text{ tr/min}$), une MAS développe $C_n = 60\\text{ N}\\cdot\\text{m}$ à $1440\\text{ tr/min}$. À quelle vitesse tourne-t-elle pour un couple résistant réduit de moitié ($30\\text{ N}\\cdot\\text{m}$) ?",
      "choices": [
        "$1470\\text{ tr/min}$",
        "$1410\\text{ tr/min}$",
        "$720\\text{ tr/min}$",
        "$1485\\text{ tr/min}$"
      ],
      "answer": 0,
      "explanation": "Comme $C = K(n_s - n)$, diviser le couple par 2 divise l'écart $(n_s - n)$ par 2 : $60 / 2 = 30\\text{ tr/min}$, donc $n = 1500 - 30 = 1470\\text{ tr/min}$."
    },
    {
      "lessonId": "elec_f4",
      "question": "Dans le modèle équivalent simplifié de la MAS ($R/g$ et $X$), pour quel glissement le couple électromagnétique est-il maximal ?",
      "choices": [
        "$g_{C\\max} = R / X$",
        "$g_{C\\max} = X / R$",
        "$g_{C\\max} = 1$",
        "$g_{C\\max} = R \\cdot X$"
      ],
      "answer": 0,
      "explanation": "La dérivée $dC_m/dg = 0$ conduit à $R^2 - (Xg)^2 = 0 \\implies g_{C\\max} = R/X$ (Q22 E1 2026)."
    },
    {
      "lessonId": "elec_f4",
      "question": "Si l'on double la résistance rotorique $R$ d'une machine asynchrone (à $V$, $f$ et $X$ constants), que devient la valeur du couple maximal $C_{\\max}$ ?",
      "choices": [
        "Il ne change pas (seul $g_{C\\max}$ double)",
        "Il est multiplié par 2",
        "Il est divisé par 2",
        "Il est multiplié par 4"
      ],
      "answer": 0,
      "explanation": "$C_{\\max} = \\frac{3pV^2}{2\\omega X}$ est indépendant de $R$ ! Augmenter $R$ décale seulement le pic vers les plus forts glissements (ce qui augmente $C_d$)."
    },
    {
      "lessonId": "elec_f4",
      "question": "Une MAS a $R = 0{,}5\\,\\Omega$ et $X = 2{,}5\\,\\Omega$. Quel est son glissement au couple maximal $g_{C\\max} = R/X$ ?",
      "choices": [
        "$0{,}20$ ($20\\,\\%$)",
        "$5{,}0$",
        "$0{,}05$ ($5\\,\\%$)",
        "$0{,}50$ ($50\\,\\%$)"
      ],
      "answer": 0,
      "explanation": "$g_{C\\max} = R / X = 0{,}5 / 2{,}5 = 1 / 5 = 0{,}20 = 20\\,\\%$."
    },
    {
      "lessonId": "elec_f4",
      "question": "La résolution de l'équation du couple de démarrage d'une MAS donne deux résistances $R_1 = 0{,}56\\,\\Omega$ et $R_2 = 9{,}51\\,\\Omega$ (Q26 E1 2026). Laquelle retient-on et pourquoi ?",
      "choices": [
        "$R_1 = 0{,}56\\,\\Omega$ (limite les pertes Joule et maximise le rendement)",
        "$R_2 = 9{,}51\\,\\Omega$ (meilleur rendement)",
        "La moyenne des deux",
        "N'importe laquelle"
      ],
      "answer": 0,
      "explanation": "Une petite résistance $R$ réduit les pertes Joule rotoriques $3RI^2$ et assure un faible glissement nominal."
    },
    {
      "lessonId": "elec_f5",
      "question": "Un moteur fonctionne en charge pendant $6\\text{ min}$ sur un cycle complet de $15\\text{ min}$. Quel est son service S6-$x\\%$ ?",
      "choices": [
        "S6-40 %",
        "S6-60 %",
        "S6-25 %",
        "S1 (continu)"
      ],
      "answer": 0,
      "explanation": "$x\\% = (6 / 15) \\times 100 = 40\\,\\%$, soit S6-40 %."
    },
    {
      "lessonId": "elec_f5",
      "question": "Un moteur de puissance nominale $P_N = 10\\text{ kW}$ (en S1) est utilisé en service S6-40 %, où la courbe constructeur autorise $140\\,\\%$ de $P_N$. Quelle puissance peut-il fournir pendant les phases en charge ?",
      "choices": [
        "$14{,}0\\text{ kW}$",
        "$4{,}0\\text{ kW}$",
        "$10{,}0\\text{ kW}$",
        "$6{,}0\\text{ kW}$"
      ],
      "answer": 0,
      "explanation": "$P_{\\text{adm}} = 1{,}40 \\times 10 = 14{,}0\\text{ kW}$."
    },
    {
      "lessonId": "elec_f5",
      "question": "Pour piloter une MAS à $25\\text{ Hz}$ (moitié de $50\\text{ Hz}$) en conservant son couple maximal nominal, quelle tension composée $U$ le variateur doit-il envoyer (réseau $400\\text{ V}$ à $50\\text{ Hz}$) ?",
      "choices": [
        "$200\\text{ V}$ (loi $U/f = \\text{cte}$)",
        "$400\\text{ V}$",
        "$100\\text{ V}$",
        "$800\\text{ V}$"
      ],
      "answer": 0,
      "explanation": "Pour maintenir $U/f = 400/50 = 8\\text{ V/Hz}$ constant, à $25\\text{ Hz}$ il faut $U = 8 \\times 25 = 200\\text{ V}$."
    },
    {
      "lessonId": "elec_f5",
      "question": "Un ventilateur consomme $10\\text{ kW}$ à $1000\\text{ tr/min}$ (profil quadratique $P \\propto n^3$). Si un variateur abaisse sa vitesse à $800\\text{ tr/min}$ ($-20\\,\\%$), sa puissance devient environ :",
      "choices": [
        "$5{,}1\\text{ kW}$",
        "$8{,}0\\text{ kW}$",
        "$6{,}4\\text{ kW}$",
        "$2{,}0\\text{ kW}$"
      ],
      "answer": 0,
      "explanation": "$P_2 = P_1 \\times (800/1000)^3 = 10 \\times 0{,}8^3 = 10 \\times 0{,}512 = 5{,}12\\text{ kW}$."
    },
    {
      "lessonId": "elec_f1",
      "question": "Quelle est l'unité SI de la puissance <strong>réactive $Q$</strong> et de la puissance <strong>apparente $S$</strong> ?",
      "choices": [
        "$Q$ en $\\text{var}$ et $S$ en $\\text{VA}$",
        "$Q$ en $\\text{W}$ et $S$ en $\\text{var}$",
        "Les deux en Watts ($\\text{W}$)",
        "$Q$ en $\\text{VA}$ et $S$ en $\\text{var}$"
      ],
      "answer": 0,
      "explanation": "Active $P$ en $\\text{W}$, Réactive $Q$ en $\\text{var}$, Apparente $S$ en $\\text{VA}$."
    },
    {
      "lessonId": "elec_f1",
      "question": "Deux charges consomment $(P_1=3\\text{ kW}, Q_1=2\\text{ kvar})$ et $(P_2=1\\text{ kW}, Q_2=1\\text{ kvar})$. Par Boucherot, que vaut la puissance apparente totale $S_{\\text{tot}}$ ?",
      "choices": [
        "$5\\text{ kVA}$",
        "$7\\text{ kVA}$",
        "$4\\text{ kVA}$",
        "$3\\text{ kVA}$"
      ],
      "answer": 0,
      "explanation": "$P_{\\text{tot}} = 3+1 = 4\\text{ kW}$, $Q_{\\text{tot}} = 2+1 = 3\\text{ kvar}$, d'où $S_{\\text{tot}} = \\sqrt{4^2 + 3^2} = 5\\text{ kVA}$."
    },
    {
      "lessonId": "elec_f2",
      "question": "Sur le réseau triphasé français $230/400\\text{ V}$, que vaut la tension simple $V$ (phase-neutre) et la tension composée $U$ (entre phases) ?",
      "choices": [
        "$V = 230\\text{ V}$ et $U = 400\\text{ V}$",
        "$V = 400\\text{ V}$ et $U = 230\\text{ V}$",
        "$V = 230\\text{ V}$ et $U = 690\\text{ V}$",
        "$V = 115\\text{ V}$ et $U = 230\\text{ V}$"
      ],
      "answer": 0,
      "explanation": "$U = \\sqrt{3}\\cdot V \\approx 1{,}732 \\times 230 \\approx 400\\text{ V}$."
    },
    {
      "lessonId": "elec_f2",
      "question": "En couplage <strong>Étoile ($Y$)</strong>, quelle relation lie le courant dans une bobine $J$ et le courant de ligne $I$ ?",
      "choices": [
        "$J = I$ (identiques)",
        "$J = I / \\sqrt{3}$",
        "$J = I \\cdot \\sqrt{3}$",
        "$J = I / 3$"
      ],
      "answer": 0,
      "explanation": "En Étoile, chaque fil de ligne arrive directement dans une bobine : $J = I$."
    },
    {
      "lessonId": "elec_f3",
      "question": "Quelle est la vitesse de synchronisme $n_s$ d'une MAS à <strong>8 pôles</strong> ($p = 4$ paires de pôles) alimentée en $50\\text{ Hz}$ ?",
      "choices": [
        "$750\\text{ tr/min}$",
        "$1500\\text{ tr/min}$",
        "$1000\\text{ tr/min}$",
        "$375\\text{ tr/min}$"
      ],
      "answer": 0,
      "explanation": "$n_s = 60\\times 50 / 4 = 3000 / 4 = 750\\text{ tr/min}$."
    },
    {
      "lessonId": "elec_f3",
      "question": "Que vaut le glissement $g$ d'une machine asynchrone au tout premier instant du <strong>démarrage</strong> ($n = 0$) ?",
      "choices": [
        "$g = 1$ ($100\\,\\%$)",
        "$g = 0$",
        "$g = 0{,}5$",
        "$g = -1$"
      ],
      "answer": 0,
      "explanation": "$g = (n_s - 0) / n_s = 1$."
    },
    {
      "lessonId": "elec_f4",
      "question": "Dans une MAS, la puissance transmise au rotor vaut $P_{tr} = 10\\text{ kW}$ pour un glissement $g = 4\\,\\%$. Que valent les pertes Joule rotoriques $P_{Jr} = g\\cdot P_{tr}$ ?",
      "choices": [
        "$400\\text{ W}$",
        "$4\\text{ kW}$",
        "$40\\text{ W}$",
        "$9{,}6\\text{ kW}$"
      ],
      "answer": 0,
      "explanation": "$P_{Jr} = 0{,}04 \\times 10\\,000 = 400\\text{ W}$."
    },
    {
      "lessonId": "elec_f4",
      "question": "Si on divise par $2$ la tension $V$ d'alimentation d'une MAS (à fréquence fixe), son couple maximal $C_{\\max} \\propto V^2$ est divisé par :",
      "choices": [
        "$4$",
        "$2$",
        "$8$",
        "Il ne change pas"
      ],
      "answer": 0,
      "explanation": "$C_{\\max}$ est proportionnel à $V^2$ : diviser $V$ par $2$ divise $C_{\\max}$ par $2^2 = 4$."
    },
    {
      "lessonId": "elec_f5",
      "question": "Quel service normalisé correspond à un fonctionnement <strong>continu permanent</strong> à $100\\,\\%$ de la puissance nominale ?",
      "choices": [
        "Service <strong>S1</strong>",
        "Service S6-40 %",
        "Service S3",
        "Service S6-100 %"
      ],
      "answer": 0,
      "explanation": "S1 désigne le service continu à charge constante."
    },
    {
      "lessonId": "elec_f5",
      "question": "Si un variateur passe la fréquence d'une MAS de $50\\text{ Hz}$ à $25\\text{ Hz}$ en mode $U/f = \\text{cte}$, la vitesse de synchronisme $n_s$ est :",
      "choices": [
        "Divisée par $2$ (et $C_{\\max}$ reste constant)",
        "Divisée par $4$",
        "Multipliée par $2$",
        "Inchangée"
      ],
      "answer": 0,
      "explanation": "$n_s = 60f/p$ est proportionnelle à $f$, et garder $U/f$ constant maintient $C_{\\max}$ constant !"
    },
    {
      "lessonId": "elec_f6",
      "question": "Une MCC ($k = 0{,}25\\text{ N}\\cdot\\text{m/A}$) est parcourue par un courant d'induit $I = 4\\text{ A}$. Quel couple électromagnétique $C_{em}$ développe-t-elle ?",
      "choices": [
        "$1{,}0\\text{ N}\\cdot\\text{m}$",
        "$16\\text{ N}\\cdot\\text{m}$",
        "$0{,}0625\\text{ N}\\cdot\\text{m}$",
        "$4{,}25\\text{ N}\\cdot\\text{m}$"
      ],
      "answer": 0,
      "explanation": "$C_{em} = k\\cdot I = 0{,}25 \\times 4 = 1{,}0\\text{ N}\\cdot\\text{m}$."
    },
    {
      "lessonId": "elec_f6",
      "question": "Un hacheur 4 quadrants (pont en H) alimenté sous $U_0 = 48\\text{ V}$ est commandé avec un rapport cyclique $\\alpha = 0{,}5$. Quelle tension moyenne $U_{\\text{moy}}$ reçoit le moteur ?",
      "choices": [
        "$0\\text{ V}$ (arrêt)",
        "$24\\text{ V}$",
        "$48\\text{ V}$",
        "$-24\\text{ V}$"
      ],
      "answer": 0,
      "explanation": "En pont en H, $U_{\\text{moy}} = (2\\alpha - 1)\\cdot U_0 = (2\\times 0{,}5 - 1)\\times 48 = 0\\text{ V}$ !"
    },
    {
      "lessonId": "elec_f6",
      "question": "Quel convertisseur statique permet de piloter une Machine Asynchrone triphasée à fréquence et tension variables depuis un bus continu ?",
      "choices": [
        "Un <strong>onduleur MLI</strong> (DC $\\to$ AC)",
        "Un hacheur série (DC $\\to$ DC)",
        "Un redresseur à diodes (AC $\\to$ DC)",
        "Un transformateur"
      ],
      "answer": 0,
      "explanation": "L'onduleur MLI convertit la tension continue du bus en un système triphasé de fréquence $f$ et tension $U$ réglables."
    },
    {
      "lessonId": "elec_f2",
      "question": "Dans quel régime de neutre (SLT) la protection des personnes au 1er défaut d'isolement est-elle assurée par un <strong>disjoncteur différentiel (DDR)</strong> ?",
      "choices": [
        "Régime <strong>TT</strong>",
        "Régime IT",
        "Régime TN-C",
        "Aucun"
      ],
      "answer": 0,
      "explanation": "En régime TT (domestique/public), le courant de défaut passe par la terre et est détecté immédiatement par un DDR (30 mA)."
    }
  ]
};
