window.AGREG_DATA.asserv = {
  "id": "asserv",
  "shortTitle": "4. Asservissement",
  "title": "Automatique, Asservissements & Chaîne d'acquisition",
  "icon": "🎛️",
  "criticite": "Fréquent",
  "epreuve": "Épreuve 1 (3/5)",
  "ready": true,
  "description": "Architecture en boucle fermée, schémas-blocs (Black), identification temporelle 1er/2nd ordre, codeurs & CAN, transformée de Laplace, diagrammes de Bode (marges), critère de Routh-Hurwitz, erreur de traînage et réglage PID.",
  "lessons": [
    {
      "id": "asserv_f1",
      "shortTitle": "F1. Boucle fermée & Black",
      "title": "Fiche 1 — Architecture d'un asservissement, Schémas-blocs & Formule de Black",
      "criticite": "Indispensable",
      "readTime": "13 min",
      "annales": "E1 2022, E1 2024, E1 2026 (Q27 boucle de vitesse), Programme commun",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Boucle ouverte (BO) vs Boucle fermée (BF) :</strong> en BO, aucun capteur ne vérifie le résultat (sensible aux perturbations). En BF, un <strong>capteur</strong> mesure la sortie, un <strong>comparateur</strong> calcule l'écart $\\varepsilon = E - M$, et le <strong>correcteur</strong> ajuste la commande.</li>\n                <li><strong>Algèbre des schémas-blocs :</strong>\n                  <ul>\n                    <li>Blocs en <strong>série</strong> : on <strong>multiplie</strong> ($H_{\\text{eq}} = H_1 \\cdot H_2$).</li>\n                    <li>Blocs en <strong>parallèle</strong> : on <strong>additionne</strong> ($H_{\\text{eq}} = H_1 + H_2$).</li>\n                  </ul>\n                </li>\n                <li><strong>FTBO (Fonction de Transfert en Boucle Ouverte) :</strong> produit de tous les blocs dans la boucle : $\\text{FTBO}(p) = C(p)\\cdot H(p)\\cdot B(p)$.</li>\n                <li><strong>Formule de Black (FTBF, à connaître par cœur !) :</strong>\n                  $$\\text{FTBF}(p) = \\frac{S(p)}{E(p)} = \\frac{\\text{Chaîne directe}}{1 + \\text{FTBO}(p)} = \\frac{C(p)H(p)}{1 + C(p)H(p)B(p)}$$\n                  (Si le retour est unitaire $B(p) = 1$, alors $\\text{FTBF} = \\dfrac{\\text{FTBO}}{1 + \\text{FTBO}}$.)\n                </li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Lire un schéma-bloc en 30 secondes (l'image du régulateur de vitesse)",
          "html": "\n                      <p>Pense au <strong>régulateur de vitesse d'une voiture</strong> (consigne $E = 130\\text{ km/h}$). Si une côte arrive (perturbation), la vitesse réelle $S$ baisse à $126\\text{ km/h}$. Le capteur de vitesse renvoie l'information au comparateur, qui détecte un écart $\\varepsilon = +4\\text{ km/h}$ et demande au moteur d'accélérer jusqu'à revenir à $130\\text{ km/h}$ :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 175\" width=\"440\" height=\"168\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"aArrB\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#2563eb\"/></marker>\n      <marker id=\"aArrG\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#16a34a\"/></marker>\n      <marker id=\"aArrR\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"aArrO\" markerWidth=\"7\" markerHeight=\"7\" refX=\"6\" refY=\"3.5\" orient=\"auto\"><path d=\"M0,0 L7,3.5 L0,7 Z\" fill=\"#d97706\"/></marker>\n    </defs>\n    <!-- Consigne E(p) -->\n    <line x1=\"8\" y1=\"62\" x2=\"62\" y2=\"62\" stroke=\"#2563eb\" stroke-width=\"2.4\" marker-end=\"url(#aArrB)\"/>\n    <text x=\"32\" y=\"52\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">E(p)</text>\n    <text x=\"32\" y=\"77\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#64748b\">Consigne</text>\n\n    <!-- Comparateur -->\n    <circle cx=\"76\" cy=\"62\" r=\"13\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n    <text x=\"69\" y=\"57\" font-size=\"11\" font-weight=\"bold\" fill=\"#16a34a\">+</text>\n    <text x=\"72\" y=\"72\" font-size=\"12\" font-weight=\"bold\" fill=\"#dc2626\">−</text>\n\n    <!-- Ecart ε(p) -->\n    <line x1=\"89\" y1=\"62\" x2=\"132\" y2=\"62\" stroke=\"#dc2626\" stroke-width=\"2.2\" marker-end=\"url(#aArrR)\"/>\n    <text x=\"110\" y=\"52\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#dc2626\">ε(p)</text>\n\n    <!-- Bloc Correcteur C(p) -->\n    <rect x=\"135\" y=\"42\" width=\"82\" height=\"40\" rx=\"6\" fill=\"rgba(245,158,11,0.14)\" stroke=\"#d97706\" stroke-width=\"2\"/>\n    <text x=\"176\" y=\"60\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#b45309\">Correcteur</text>\n    <text x=\"176\" y=\"74\" text-anchor=\"middle\" font-size=\"10\" fill=\"#b45309\">C(p)</text>\n\n    <!-- Commande U(p) -->\n    <line x1=\"217\" y1=\"62\" x2=\"255\" y2=\"62\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#aArrB)\"/>\n    <text x=\"236\" y=\"52\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#475569\">U(p)</text>\n\n    <!-- Bloc Système H(p) -->\n    <rect x=\"258\" y=\"42\" width=\"96\" height=\"40\" rx=\"6\" fill=\"rgba(37,99,235,0.12)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <text x=\"306\" y=\"60\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#1e3a8a\">Actionneur +</text>\n    <text x=\"306\" y=\"74\" text-anchor=\"middle\" font-size=\"10\" fill=\"#1e3a8a\">Système H(p)</text>\n\n    <!-- Perturbation -->\n    <line x1=\"306\" y1=\"10\" x2=\"306\" y2=\"39\" stroke=\"#dc2626\" stroke-width=\"2\" stroke-dasharray=\"3,2\" marker-end=\"url(#aArrR)\"/>\n    <text x=\"355\" y=\"22\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#dc2626\">Perturbation (vent, charge)</text>\n\n    <!-- Sortie S(p) -->\n    <line x1=\"354\" y1=\"62\" x2=\"444\" y2=\"62\" stroke=\"#16a34a\" stroke-width=\"2.6\" marker-end=\"url(#aArrG)\"/>\n    <text x=\"418\" y=\"52\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#16a34a\">S(p)</text>\n    <text x=\"418\" y=\"77\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#64748b\">Sortie réelle</text>\n\n    <!-- Chaine de retour + Capteur B(p) -->\n    <circle cx=\"386\" cy=\"62\" r=\"3.5\" fill=\"#16a34a\"/>\n    <line x1=\"386\" y1=\"62\" x2=\"386\" y2=\"126\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <line x1=\"386\" y1=\"126\" x2=\"292\" y2=\"126\" stroke=\"#16a34a\" stroke-width=\"2\" marker-end=\"url(#aArrG)\"/>\n\n    <rect x=\"190\" y=\"108\" width=\"98\" height=\"36\" rx=\"6\" fill=\"rgba(22,163,74,0.12)\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <text x=\"239\" y=\"124\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#166534\">Capteur B(p)</text>\n    <text x=\"239\" y=\"137\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#166534\">(retour unitaire: 1)</text>\n\n    <line x1=\"190\" y1=\"126\" x2=\"76\" y2=\"126\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <line x1=\"76\" y1=\"126\" x2=\"76\" y2=\"78\" stroke=\"#16a34a\" stroke-width=\"2\" marker-end=\"url(#aArrG)\"/>\n    <text x=\"132\" y=\"120\" text-anchor=\"middle\" font-size=\"10\" fill=\"#166534\">Mesure M(p)</text>\n\n    <!-- Formules bas -->\n    <text x=\"230\" y=\"164\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">FTBO = C·H·B   •   FTBF = S/E = (C·H) / (1 + C·H·B)   (Formule de Black)</text>\n  </svg>\n  <div class=\"svg-caption\">Architecture canonique d'un asservissement : on mesure la sortie, on compare à la consigne, et le correcteur corrige l'écart ε.</div>\n</div>\n\n                      <p><strong>Piège sur les signes du comparateur :</strong> dans un asservissement classique, le retour arrive sur la borne <strong>MOINS ($-$)</strong> (contre-réaction négative) $\\implies$ le dénominateur de Black porte un signe <strong>PLUS ($1 + \\text{FTBO}$)</strong> !</p>\n                    "
        },
        {
          "heading": "2. Retrouver la formule de Black en 2 lignes (sans l'oublier le jour J)",
          "html": "\n                      <p>Notons $G(p) = C(p)H(p)$ la chaîne directe et $B(p)$ la chaîne de retour. On lit simplement le schéma :</p>\n                      <ol>\n                        <li>$S = G \\cdot \\varepsilon$ &nbsp; et &nbsp; $\\varepsilon = E - B \\cdot S$.</li>\n                        <li>On remplace $\\varepsilon$ : $S = G(E - B S) \\implies S + G B S = G E \\implies S(1 + G B) = G E \\implies \\mathbf{\\dfrac{S}{E} = \\dfrac{G}{1 + G B}}$.</li>\n                      </ol>\n                      <p><strong>Cas avec perturbation $P(p)$ :</strong> par principe de superposition, on calcule d'abord $\\left.\\frac{S}{E}\\right|_{P=0}$ puis $\\left.\\frac{S}{P}\\right|_{E=0}$ (avec toujours le <strong>même dénominateur</strong> $1 + \\text{FTBO}$ !). Plus le gain de la chaîne directe <em>avant</em> la perturbation est grand, mieux la perturbation est rejetée !</p>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Mettre un signe moins au dénominateur de Black</strong> ($1 - \\text{FTBO}$) alors que le comparateur est soustractif ($+ / -$) : c'est toujours $\\mathbf{1 + \\text{FTBO}}$ !</li>\n                <li><strong>Oublier le gain capteur $K_{\\text{capt}}$ dans la FTBO</strong> (si $B(p) = K_{\\text{capt}} \\neq 1$, la chaîne directe ne contient pas $K_{\\text{capt}}$, mais la FTBO au dénominateur OUI !).</li>\n                <li><strong>Confondre asservissement (poursuite) et régulation :</strong> en <em>régulation</em> la consigne est constante (maintenir $20\\,^\\circ\\text{C}$ face au vent), en <em>asservissement</em> la consigne varie dans le temps (suivre une rampe de vitesse sur le LuneXplorer).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (classique E1) :</strong> Un moteur modélisé par $H(p) = \\dfrac{K}{1 + \\tau p}$ (avec $K = 2$, $\\tau = 0{,}5\\text{ s}$) est commandé en boucle fermée à retour unitaire ($B = 1$) par un correcteur proportionnel $C(p) = K_p = 4$. Calculer la FTBF, son nouveau gain statique $K_{BF}$ et sa nouvelle constante de temps $\\tau_{BF}$.</p>\n              <p><strong>1. FTBO :</strong> $\\text{FTBO}(p) = C(p)H(p) = \\dfrac{K_p K}{1 + \\tau p} = \\dfrac{8}{1 + 0{,}5p}$.</p>\n              <p><strong>2. Formule de Black :</strong>\n              $$\\text{FTBF}(p) = \\frac{\\dfrac{K_p K}{1+\\tau p}}{1 + \\dfrac{K_p K}{1+\\tau p}} = \\frac{K_p K}{1 + K_p K + \\tau p} = \\frac{\\dfrac{K_p K}{1 + K_p K}}{1 + \\dfrac{\\tau}{1 + K_p K}p}$$</p>\n              <p><strong>3. Application numérique :</strong> $K_{BF} = \\dfrac{8}{1 + 8} = \\mathbf{0{,}889}$ (erreur statique $= 1 - 0{,}889 = 11{,}1\\,\\%$) et $\\tau_{BF} = \\dfrac{0{,}5}{1 + 8} \\approx \\mathbf{0{,}056\\text{ s}}$.</p>\n              <p><strong>4. Conclusion :</strong> La boucle fermée a rendu le système <strong>9 fois plus rapide</strong> ($\\tau$ divisé par $1 + K_p K$), mais laisse subsister une erreur statique de $11{,}1\\,\\%$.</p>\n            "
    },
    {
      "id": "asserv_f2",
      "shortTitle": "F2. 1er & 2nd ordre (Temporel)",
      "title": "Fiche 2 — Identification temporelle (1er / 2nd ordre) & Critères de performance",
      "criticite": "Indispensable",
      "readTime": "14 min",
      "annales": "E1 2026 (Q27 identification 2nd ordre), E1 2022–2024",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Les 3 critères d'un asservissement :</strong>\n                  <ol style=\"margin:4px 0;\">\n                    <li><strong>Stabilité :</strong> la sortie converge (mesurée par le dépassement $D\\%$ ou les marges).</li>\n                    <li><strong>Rapidité :</strong> temps de réponse à $5\\,\\%$ ($t_{5\\%}$), instant à partir duquel la courbe reste définitivement dans la bande $\\pm 5\\,\\%$ autour de sa valeur finale.</li>\n                    <li><strong>Précision :</strong> erreur statique $\\varepsilon_s = \\lim_{t\\to\\infty}(E_0 - s(t))$.</li>\n                  </ol>\n                </li>\n                <li><strong>Modèle du 1er ordre :</strong> $H(p) = \\dfrac{K}{1 + \\tau p}$ $\\implies$ pas de dépassement, $s(\\tau) = 0{,}63\\,s_\\infty$, $\\mathbf{t_{5\\%} = 3\\tau}$, tangente à l'origine coupe l'asymptote à $t = \\tau$.</li>\n                <li><strong>Modèle du 2nd ordre :</strong> $H(p) = \\dfrac{K}{1 + \\frac{2\\xi}{\\omega_0}p + \\frac{1}{\\omega_0^2}p^2}$ $\\implies$ tangente horizontale à l'origine.\n                  <ul>\n                    <li>Si $\\xi \\ge 1$ : pas de dépassement (apériodique).</li>\n                    <li>Si $\\xi < 1$ : oscillations amorties (pseudo-périodique), dépassement $\\mathbf{D\\% = 100\\,e^{-\\frac{\\pi\\xi}{\\sqrt{1-\\xi^2}}}}$, pseudo-période $T_p = \\dfrac{2\\pi}{\\omega_0\\sqrt{1-\\xi^2}}$.</li>\n                    <li><strong>Valeur optimale de rapidité :</strong> $\\mathbf{\\xi \\approx 0{,}7}$ ($D\\% \\approx 4{,}6\\,\\%$, et $t_{5\\%} \\approx 3/\\omega_0$).</li>\n                  </ul>\n                </li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Lire les 3 performances sur une réponse indicielle (échelon)",
          "html": "\n                      <p>Dans un sujet d'Agrégation (comme Q27 E1 2026), on te donne souvent une courbe issue d'un essai réel ou d'une simulation Simscape, et on te demande de <strong>vérifier les exigences du cahier des charges SysML</strong> (Stabilité, Rapidité, Précision) :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 185\" width=\"440\" height=\"176\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Axes -->\n    <line x1=\"38\" y1=\"152\" x2=\"310\" y2=\"152\" stroke=\"#64748b\" stroke-width=\"1.8\"/>\n    <line x1=\"38\" y1=\"152\" x2=\"38\" y2=\"18\" stroke=\"#64748b\" stroke-width=\"1.8\"/>\n    <text x=\"315\" y=\"156\" font-size=\"10.5\" fill=\"#64748b\">t</text>\n    <text x=\"16\" y=\"24\" font-size=\"10.5\" fill=\"#64748b\">s(t)</text>\n\n    <!-- Consigne -->\n    <line x1=\"38\" y1=\"62\" x2=\"306\" y2=\"62\" stroke=\"#16a34a\" stroke-width=\"1.5\" stroke-dasharray=\"5,3\"/>\n    <text x=\"44\" y=\"55\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#16a34a\">Consigne E₀</text>\n\n    <!-- Bande +-5% autour de s_infini (y = 74) -->\n    <rect x=\"38\" y=\"68\" width=\"268\" height=\"12\" fill=\"rgba(37,99,235,0.12)\"/>\n    <line x1=\"38\" y1=\"74\" x2=\"306\" y2=\"74\" stroke=\"#2563eb\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n\n    <!-- Courbe 2nd ordre avec erreur statique -->\n    <path d=\"M 38 152 C 62 152, 76 30, 108 38 C 134 45, 148 92, 178 82 C 204 73, 224 72, 304 74\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.8\"/>\n\n    <!-- Dépassement D% -->\n    <line x1=\"106\" y1=\"38\" x2=\"106\" y2=\"74\" stroke=\"#dc2626\" stroke-width=\"2.2\"/>\n    <circle cx=\"106\" cy=\"38\" r=\"3.5\" fill=\"#dc2626\"/>\n    <text x=\"112\" y=\"34\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">Dépassement D%</text>\n\n    <!-- Temps de réponse t5% -->\n    <line x1=\"192\" y1=\"78\" x2=\"192\" y2=\"152\" stroke=\"#d97706\" stroke-width=\"1.8\" stroke-dasharray=\"4,3\"/>\n    <text x=\"192\" y=\"167\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#d97706\">t₅% (Rapidité)</text>\n\n    <!-- Erreur statique -->\n    <line x1=\"286\" y1=\"62\" x2=\"286\" y2=\"74\" stroke=\"#7c3aed\" stroke-width=\"2.5\"/>\n    <text x=\"282\" y=\"54\" text-anchor=\"end\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#7c3aed\">ε_s (Précision)</text>\n\n    <!-- Encart 3 critères droite -->\n    <rect x=\"322\" y=\"16\" width=\"132\" height=\"152\" rx=\"8\" fill=\"rgba(37,99,235,0.05)\" stroke=\"#cbd5e1\"/>\n    <text x=\"388\" y=\"34\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\">Les 3 critères</text>\n    <text x=\"330\" y=\"56\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">1. Stabilité :</text>\n    <text x=\"330\" y=\"70\" font-size=\"9.5\" fill=\"#334155\">D% faible, amorti</text>\n    <text x=\"330\" y=\"94\" font-size=\"10\" font-weight=\"bold\" fill=\"#d97706\">2. Rapidité :</text>\n    <text x=\"330\" y=\"108\" font-size=\"9.5\" fill=\"#334155\">t₅% petit (entre</text>\n    <text x=\"330\" y=\"120\" font-size=\"9.5\" fill=\"#334155\">dans bande ±5%)</text>\n    <text x=\"330\" y=\"144\" font-size=\"10\" font-weight=\"bold\" fill=\"#7c3aed\">3. Précision :</text>\n    <text x=\"330\" y=\"158\" font-size=\"9.5\" fill=\"#334155\">ε_s = E₀ − s(∞) → 0</text>\n  </svg>\n  <div class=\"svg-caption\">Les 3 critères d'un cahier des charges d'asservissement (SysML) : Stabilité (D%), Rapidité (t₅%) et Précision (ε_s).</div>\n</div>\n\n                      <p><strong>Calcul du dépassement relatif $D\\%$ (à connaître sans hésiter) :</strong>\n                      $$D\\% = \\frac{s_{\\max} - s_\\infty}{s_\\infty} \\times 100$$\n                      Attention : on divise bien par la <strong>valeur finale $s_\\infty$</strong> (et non par la consigne $E_0$ s'il y a une erreur statique !).</p>\n                    "
        },
        {
          "heading": "2. Identifier les paramètres d'un 2nd ordre à partir d'une courbe",
          "html": "\n                      <p>Pour trouver $K$, $\\xi$ et $\\omega_0$ sur un graphique de 2nd ordre sous-amorti ($\\xi < 1$), suis ces 3 étapes :</p>\n                      <ol>\n                        <li><strong>Gain statique $K$ :</strong> $K = \\dfrac{s_\\infty}{E_0}$ (valeur finale divisée par la hauteur de l'échelon d'entrée).</li>\n                        <li><strong>Amortissement $\\xi$ :</strong> tu mesures le 1er dépassement $D\\%$ puis tu lis $\\xi$ sur l'abaque (ou par formule inverse). Repères utiles de tête : $D = 5\\,\\% \\leftrightarrow \\xi \\approx 0{,}69$ &nbsp;|&nbsp; $D = 10\\,\\% \\leftrightarrow \\xi \\approx 0{,}59$ &nbsp;|&nbsp; $D = 16\\,\\% \\leftrightarrow \\xi \\approx 0{,}50$.</li>\n                        <li><strong>Pulsation propre $\\omega_0$ :</strong> tu mesures la pseudo-période $T_p$ entre deux sommets consécutifs (ou $t_{\\text{pic}} = T_p/2$) et tu en déduis $\\omega_0 = \\dfrac{2\\pi}{T_p\\sqrt{1-\\xi^2}}$.</li>\n                      </ol>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Lire $t_{5\\%}$ la PREMIÈRE fois que la courbe entre dans la bande $\\pm 5\\,\\%$ :</strong> faux ! Si la courbe ressort ensuite par le haut (dépassement $> 5\\,\\%$), $t_{5\\%}$ est le <strong>dernier</strong> instant d'entrée définitive dans la bande !</li>\n                <li><strong>Confondre pseudo-période $T_p$ et instant du 1er pic $t_{\\text{pic}}$ :</strong> le 1er pic est atteint à la <strong>demi</strong>-pseudo-période ($t_{\\text{pic}} = T_p / 2$).</li>\n                <li><strong>Confondre rapidité optimale ($\\xi \\approx 0{,}7$, petit dépassement de $4{,}6\\,\\%$) et amortissement critique ($\\xi = 1$, zéro dépassement mais plus lent) :</strong> si le cahier des charges interdit <em>tout</em> dépassement, il faut $\\xi \\ge 1$.</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (type Q27 E1 2026) :</strong> Soumis à un échelon de consigne de vitesse $E_0 = 20\\text{ tr/min}$, un système converge vers $s_\\infty = 20\\text{ tr/min}$ après un premier pic à $s_{\\max} = 22\\text{ tr/min}$ atteint à $t_{\\text{pic}} = 1{,}5\\text{ s}$. Identifier l'ordre, le gain $K$, le dépassement $D\\%$, $\\xi$ et $\\omega_0$.</p>\n              <p><strong>1. Ordre & Gain :</strong> Présence d'un dépassement $\\implies$ <strong>2nd ordre sous-amorti</strong> ($\\xi < 1$). $K = \\dfrac{20}{20} = \\mathbf{1}$ (erreur statique nulle).</p>\n              <p><strong>2. Dépassement & Amortissement :</strong> $D\\% = \\dfrac{22 - 20}{20}\\times 100 = \\mathbf{10\\,\\%}$. D'après l'abaque (ou $\\xi = \\frac{|\\ln(0,10)|}{\\sqrt{\\pi^2 + \\ln^2(0,10)}}$), $\\mathbf{\\xi \\approx 0{,}59}$.</p>\n              <p><strong>3. Pulsation propre $\\omega_0$ :</strong> $T_p = 2\\,t_{\\text{pic}} = 3{,}0\\text{ s}$, d'où :\n              $$\\omega_0 = \\frac{2\\pi}{T_p\\sqrt{1-\\xi^2}} = \\frac{2\\pi}{3{,}0\\sqrt{1-0{,}59^2}} \\approx \\mathbf{2{,}60\\text{ rad/s}}$$</p>\n              <p><strong>4. Vérification :</strong> $t_{5\\%}$ estimé $\\approx 4{,}5/\\omega_0 \\approx 1{,}7\\text{ s}$.</p>\n            "
    },
    {
      "id": "asserv_f3",
      "shortTitle": "F3. Codeurs & Acquisition (CAN)",
      "title": "Fiche 3 — Capteurs, Codeurs optiques (absolu / incrémental) & Conversion CAN",
      "criticite": "Indispensable",
      "readTime": "12 min",
      "annales": "E1 2026 (Q28–Q29 codeur absolu 29 bits), E1 2023–2025",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Codeur incrémental :</strong> délivre des impulsions (voies A et B déphasées de $90^\\circ$ pour connaître le sens + top zéro Z). <em>Inconvénient :</em> perd la position en cas de coupure de courant.</li>\n                <li><strong>Codeur absolu (monotour / multitours) :</strong> chaque angle possède un mot binaire unique (souvent en <strong>code Gray</strong>, où 1 seul bit change à la fois pour éviter les erreurs de lecture). Position connue dès l'allumage !</li>\n                <li><strong>Résolution d'un codeur rotatif :</strong> pour une précision linéaire $p$ sur un diamètre $D$ :\n                  $$R\\text{ [pts/tr]} = \\frac{\\pi\\cdot D}{p} \\qquad\\text{et}\\qquad n\\text{ [bits]} = \\left\\lceil\\frac{\\ln R}{\\ln 2}\\right\\rceil \\quad (2^n \\ge R)$$\n                </li>\n                <li><strong>Convertisseur Analogique-Numérique (CAN $n$ bits, pleine échelle $U_{\\text{PE}}$) :</strong>\n                  $$\\text{Quantum (pas de résolution) : } \\mathbf{q = \\frac{U_{\\text{PE}}}{2^n}} \\quad (\\text{ou } \\frac{U_{\\text{PE}}}{2^n - 1})$$\n                </li>\n                <li><strong>Théorème de Shannon (échantillonnage) :</strong> pour ne pas perdre d'information ni créer de repliement, $\\mathbf{f_{\\text{ech}} > 2\\cdot f_{\\max}}$ (en pratique, on prend $5$ à $10\\times f_{\\max}$).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Codeurs optiques & Convertisseur CAN en images",
          "html": "\n                      <p>Pour qu'un microcontrôleur ou un automate puisse asservir une machine, il doit transformer des grandeurs physiques réelles (un angle, une température, une pression) en <strong>nombres binaires</strong> (des $0$ et des $1$). Deux dispositifs clés interviennent :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 165\" width=\"440\" height=\"158\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Codeur incrémental vs absolu -->\n    <rect x=\"6\" y=\"8\" width=\"218\" height=\"148\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"115\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">Codeurs optiques (E1 2026)</text>\n    <circle cx=\"56\" cy=\"78\" r=\"28\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <circle cx=\"56\" cy=\"78\" r=\"18\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"4\" stroke-dasharray=\"5,4\"/>\n    <circle cx=\"56\" cy=\"78\" r=\"7\" fill=\"#0f172a\"/>\n    <text x=\"56\" y=\"121\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">Disque codé</text>\n    <text x=\"150\" y=\"54\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#d97706\">Incrémental :</text>\n    <text x=\"150\" y=\"68\" text-anchor=\"middle\" font-size=\"9.2\" fill=\"#475569\">Compte des tops (A/B)</text>\n    <text x=\"150\" y=\"80\" text-anchor=\"middle\" font-size=\"9.2\" fill=\"#dc2626\">Perd la pos. si coupure</text>\n    <text x=\"150\" y=\"102\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#16a34a\">Absolu (Gray) :</text>\n    <text x=\"150\" y=\"116\" text-anchor=\"middle\" font-size=\"9.2\" fill=\"#475569\">1 code binaire / angle</text>\n    <text x=\"150\" y=\"128\" text-anchor=\"middle\" font-size=\"9.2\" fill=\"#166534\">Position connue à t=0 ✓</text>\n    <text x=\"115\" y=\"147\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#2563eb\">Résolution R = π·D / p  ⇒  2ⁿ ≥ R</text>\n\n    <!-- Droite : CAN (Quantification) -->\n    <rect x=\"234\" y=\"8\" width=\"220\" height=\"148\" rx=\"8\" fill=\"rgba(22,163,74,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"344\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#16a34a\">Convertisseur CAN (n bits)</text>\n    <!-- Escalier -->\n    <line x1=\"254\" y1=\"116\" x2=\"434\" y2=\"116\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <line x1=\"254\" y1=\"116\" x2=\"254\" y2=\"42\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <line x1=\"254\" y1=\"116\" x2=\"414\" y2=\"46\" stroke=\"#94a3b8\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/>\n    <polyline points=\"254,116 286,116 286,102 318,102 318,88 350,88 350,74 382,74 382,60 414,60 414,46\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"2.5\"/>\n    <!-- Pas q -->\n    <line x1=\"354\" y1=\"88\" x2=\"354\" y2=\"74\" stroke=\"#dc2626\" stroke-width=\"2.2\"/>\n    <text x=\"362\" y=\"84\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">Pas q</text>\n    <text x=\"344\" y=\"135\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\">q = U_PE / 2ⁿ  (ou 2ⁿ − 1)</text>\n    <text x=\"344\" y=\"149\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#64748b\">Shannon : f_ech &gt; 2 · f_max</text>\n  </svg>\n  <div class=\"svg-caption\">Chaîne d'acquisition : codeur optique (position numérique) et CAN (conversion tension → binaire avec pas de quantification q).</div>\n</div>\n\n                      <p><strong>Pourquoi un codeur absolu utilise-t-il le code Gray plutôt que le binaire pur ?</strong> En binaire pur, passer de <code>0111</code> (7) à <code>1000</code> (8) fait basculer <strong>4 bits en même temps</strong> : si un capteur optique commute une microseconde en retard, on lit une valeur aberrante (ex. <code>1111</code> = 15 !). En code Gray, un seul bit change entre deux positions voisines.</p>\n                    "
        },
        {
          "heading": "2. Caractéristiques métrologiques d'un capteur (vocabulaire concours)",
          "html": "\n                      <table class=\"data-table\">\n                        <thead><tr><th>Terme</th><th>Signification concrète</th></tr></thead>\n                        <tbody>\n                          <tr><td><strong>Étendue de mesure (EM)</strong></td><td>Plage entre la valeur min et max mesurable (ex. $0$ à $10\\text{ bar}$).</td></tr>\n                          <tr><td><strong>Sensibilité $S$</strong></td><td>Pente de la courbe sortie/entrée (ex. $0{,}5\\text{ V/bar}$ ou $10\\text{ mV}/^\\circ\\text{C}$).</td></tr>\n                          <tr><td><strong>Résolution</strong></td><td>Plus petite variation d'entrée que le capteur/CAN est capable de détecter (liée au pas $q$).</td></tr>\n                          <tr><td><strong>Justesse vs Fidélité</strong></td><td><em>Juste</em> = centré sur la vraie valeur (pas de biais) ; <em>Fidèle</em> = tirs groupés (répétable). <strong>Précis = Juste + Fidèle</strong>.</td></tr>\n                        </tbody>\n                      </table>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Oublier le facteur $\\pi$</strong> dans le périmètre d'un plateau circulaire ($\\text{Périmètre} = \\pi D = 2\\pi R$, pas $D$ !).</li>\n                <li><strong>Arrondir le nombre de bits à l'inférieur</strong> (si $13{,}1$ bits, il faut <strong>14 bits</strong>).</li>\n                <li><strong>Oublier le facteur 2 dans Shannon</strong> ($f_{\\text{ech}} > 2 f_{\\max}$) ou oublier de convertir la période d'échantillonnage $T_e = 1/f_{\\text{ech}}$ en secondes.</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (chaîne d'acquisition température) :</strong> Un capteur de température délivre $0\\text{ à }5\\text{ V}$ pour une plage de $0\\text{ à }100\\,^\\circ\\text{C}$. Il est relié à un CAN 10 bits ($U_{\\text{PE}} = 5\\text{ V}$). 1) Calculer le quantum $q$ en $\\text{mV}$. 2) Quelle est la résolution en température $\\Delta T_{\\min}$ ? 3) Quelle valeur décimale $N$ sort le CAN pour $T = 25\\,^\\circ\\text{C}$ ?</p>\n              <p><strong>1. Quantum du CAN :</strong> $2^{10} = 1024$ niveaux, donc $q = \\dfrac{5}{1024} \\approx 0{,}00488\\text{ V} = \\mathbf{4{,}88\\text{ mV}}$.</p>\n              <p><strong>2. Résolution en température :</strong> Sensibilité $S = \\dfrac{5\\text{ V}}{100\\,^\\circ\\text{C}} = 50\\text{ mV}/^\\circ\\text{C}$, d'où $\\Delta T_{\\min} = \\dfrac{q}{S} = \\dfrac{4{,}88}{50} \\approx \\mathbf{0{,}098\\,^\\circ\\text{C}}$ (ou directement $\\frac{100}{1024} \\approx 0{,}1\\,^\\circ\\text{C}$).</p>\n              <p><strong>3. Mot numérique à $25\\,^\\circ\\text{C}$ :</strong> $U = 25 \\times 0{,}05 = 1{,}25\\text{ V}$, soit $N = \\text{arrondi}\\!\\left(\\dfrac{1{,}25}{q}\\right) = \\mathbf{256}$ (soit un quart de $1024$ !).</p>\n            "
    },
    {
      "id": "asserv_f4",
      "shortTitle": "F4. Laplace, Bode & Routh",
      "title": "Fiche 4 — Bases de Laplace, Diagramme de Bode (Marges) & Critère de Routh-Hurwitz",
      "criticite": "Fréquent",
      "readTime": "16 min",
      "annales": "Programme commun SII (E1) — Indispensable pour la stabilité fréquentielle et algébrique",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Transformée de Laplace (à conditions initiales nulles) :</strong>\n                  <ul>\n                    <li><strong>Dériver</strong> dans le temps $\\iff$ <strong>multiplier par $p$</strong> : $\\mathcal{L}[s'(t)] = p\\,S(p)$ et $\\mathcal{L}[s''(t)] = p^2 S(p)$.</li>\n                    <li><strong>Intégrer</strong> dans le temps $\\iff$ <strong>diviser par $p$</strong> : $\\mathcal{L}\\!\\left[\\int s\\right] = \\dfrac{S(p)}{p}$.</li>\n                  </ul>\n                </li>\n                <li><strong>Théorème de la valeur finale (si système stable) :</strong> $\\displaystyle\\lim_{t\\to\\infty} s(t) = \\lim_{p\\to 0} p\\cdot S(p)$ (avec échelon $E(p) = E_0/p$).</li>\n                <li><strong>Diagramme de Bode (en posant $p = j\\omega$) :</strong>\n                  <ul>\n                    <li><strong>Gain en dB :</strong> $G_{\\text{dB}}(\\omega) = \\mathbf{20\\,\\log_{10}|H(j\\omega)|}$ &nbsp;|&nbsp; <strong>Phase :</strong> $\\varphi(\\omega) = \\arg(H(j\\omega))$ (en degrés).</li>\n                    <li><strong>1er ordre $\\dfrac{K}{1+\\tau p}$ :</strong> cassure à $\\omega_c = 1/\\tau$ ; plat à $20\\log_{10}K$ avant, puis pente $\\mathbf{-20\\text{ dB/déc}}$ ; phase va de $0^\\circ$ à $\\mathbf{-90^\\circ}$ ($-45^\\circ$ à $\\omega_c$).</li>\n                    <li><strong>2nd ordre :</strong> cassure à $\\omega_0$, pente $\\mathbf{-40\\text{ dB/déc}}$, phase va de $0^\\circ$ à $\\mathbf{-180^\\circ}$ ($-90^\\circ$ à $\\omega_0$).</li>\n                    <li><strong>Intégrateur $1/p$ :</strong> pente constante $\\mathbf{-20\\text{ dB/déc}}$ et phase constante $\\mathbf{-90^\\circ}$.</li>\n                  </ul>\n                </li>\n                <li><strong>Marges de stabilité (lues sur le Bode de la FTBO) :</strong>\n                  $$M_\\varphi = 180^\\circ + \\varphi(\\omega_{0\\text{dB}}) \\quad (\\text{visé } \\ge 45^\\circ) \\qquad ; \\qquad M_G = -G_{\\text{dB}}(\\omega_{-180^\\circ}) \\quad (\\text{visé } \\ge 6\\text{ dB})$$\n                </li>\n                <li><strong>Critère algébrique de Routh-Hurwitz (stabilité de la FTBF sans tracer Bode) :</strong> tous les pôles de la FTBF doivent être à partie réelle strictement négative ($\\text{Re}(p_i) < 0$).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Pourquoi utilise-t-on Laplace et Bode ?",
          "html": "\n                      <p>Laplace est une « machine à transformer les équations différentielles en simples fractions ». Par exemple, $\\tau s'(t) + s(t) = K e(t)$ devient instantanément $(\\tau p + 1)S(p) = K E(p)$, donc $H(p) = \\dfrac{K}{1 + \\tau p}$ !</p>\n                      <p>Ensuite, le <strong>diagramme de Bode</strong> répond à une question physique simple : <em>« Si j'envoie une sinusoïde de pulsation $\\omega$ à l'entrée, de combien est-elle amplifiée/atténuée ($G_{\\text{dB}}$) et de combien est-elle retardée ($\\varphi$) ? »</em></p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 205\" width=\"440\" height=\"196\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Haut : Gain (dB) -->\n    <rect x=\"6\" y=\"6\" width=\"448\" height=\"94\" rx=\"6\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"16\" y=\"21\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#2563eb\">Gain G_dB = 20·log₁₀|H(jω)|</text>\n    <!-- Axe 0 dB -->\n    <line x1=\"36\" y1=\"54\" x2=\"438\" y2=\"54\" stroke=\"#0f172a\" stroke-width=\"1.3\" stroke-dasharray=\"4,3\"/>\n    <text x=\"14\" y=\"58\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">0 dB</text>\n    <!-- Courbe gain décroissante -->\n    <path d=\"M 42 26 L 160 26 Q 210 26 248 54 L 395 92\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.6\"/>\n    <circle cx=\"248\" cy=\"54\" r=\"4.5\" fill=\"#16a34a\"/>\n    <text x=\"256\" y=\"47\" font-size=\"10\" font-weight=\"bold\" fill=\"#16a34a\">ω_0dB</text>\n    <!-- Marge de gain M_G à ω_-180 (x = 345) -->\n    <line x1=\"345\" y1=\"54\" x2=\"345\" y2=\"79\" stroke=\"#dc2626\" stroke-width=\"3\"/>\n    <text x=\"353\" y=\"70\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">M_G (&gt; 6 dB)</text>\n\n    <!-- Bas : Phase (°) -->\n    <rect x=\"6\" y=\"106\" width=\"448\" height=\"94\" rx=\"6\" fill=\"rgba(245,158,11,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"16\" y=\"121\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#b45309\">Phase φ(ω) [degrés]</text>\n    <!-- Axe -180° -->\n    <line x1=\"36\" y1=\"176\" x2=\"438\" y2=\"176\" stroke=\"#dc2626\" stroke-width=\"1.5\" stroke-dasharray=\"4,3\"/>\n    <text x=\"10\" y=\"180\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#dc2626\">−180°</text>\n    <!-- Courbe phase -->\n    <path d=\"M 42 126 Q 190 128 248 148 T 345 176 T 432 192\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2.6\"/>\n    <!-- Lignes verticales de correspondance -->\n    <line x1=\"248\" y1=\"54\" x2=\"248\" y2=\"176\" stroke=\"#16a34a\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n    <line x1=\"345\" y1=\"54\" x2=\"345\" y2=\"176\" stroke=\"#dc2626\" stroke-width=\"1.2\" stroke-dasharray=\"3,3\"/>\n    <!-- Marge de phase M_phi à x = 248 -->\n    <line x1=\"248\" y1=\"148\" x2=\"248\" y2=\"176\" stroke=\"#16a34a\" stroke-width=\"3\"/>\n    <circle cx=\"248\" cy=\"148\" r=\"4\" fill=\"#16a34a\"/>\n    <text x=\"255\" y=\"166\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#16a34a\">M_φ (&gt; 45°)</text>\n    <circle cx=\"345\" cy=\"176\" r=\"4\" fill=\"#dc2626\"/>\n    <text x=\"352\" y=\"191\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">ω_−180°</text>\n  </svg>\n  <div class=\"svg-caption\">Stabilité en boucle fermée lue sur le Bode de la FTBO : le système est stable si M_φ &gt; 0° et M_G &gt; 0 dB (confortable si M_φ ≥ 45°).</div>\n</div>\n\n                      <p><strong>Repères dB en automatique ($20\\log_{10}$, différent du $10\\log_{10}$ de l'acoustique !) :</strong></p>\n                      <ul>\n                        <li>$|H| = 1 \\iff \\mathbf{0\\text{ dB}}$ &nbsp;|&nbsp; $|H| = 10 \\iff \\mathbf{+20\\text{ dB}}$ &nbsp;|&nbsp; $|H| = 0{,}1 \\iff \\mathbf{-20\\text{ dB}}$</li>\n                        <li>$|H| = 2 \\iff \\mathbf{+6\\text{ dB}}$ &nbsp;|&nbsp; $|H| = 1/\\sqrt{2} \\approx 0{,}707 \\iff \\mathbf{-3\\text{ dB}}$ (à la pulsation de coupure $\\omega_c$ d'un 1er ordre !).</li>\n                      </ul>\n                      <p><em>Manipule le <strong>Labo 2 interactif (Diagramme de Bode)</strong> pour voir les courbes de gain, de phase et la marge de phase bouger sous tes yeux !</em></p>\n                    "
        },
        {
          "heading": "2. Critère algébrique de Routh-Hurwitz (trouver K_p max sans tracer Bode)",
          "html": `
            <p>Soit le dénominateur de la FTBF (polynôme caractéristique $D(p) = 1 + \\text{FTBO}(p) = 0$) : $a_n p^n + a_{n-1} p^{n-1} + \\dots + a_1 p + a_0 = 0$.</p>
            <ul>
              <li><strong>Condition nécessaire (tous degrés) :</strong> tous les coefficients $a_i$ doivent être <strong>non nuls et de même signe</strong> (si un terme manque ou est négatif $\\implies$ <strong>instable immédiatement</strong> !).</li>
              <li><strong>Degré 1 ou 2 :</strong> la condition de même signe est <strong>nécessaire ET suffisante</strong>.</li>
              <li><strong>Degré 3 ($a_3 p^3 + a_2 p^2 + a_1 p + a_0 = 0$, cas le plus fréquent en concours !) :</strong> stable si et seulement si tous les $a_i > 0$ <strong>ET</strong> :
                $$\\mathbf{a_1 \\cdot a_2 > a_0 \\cdot a_3}$$
                <em>Astuce :</em> cette seule inéquation permet de trouver en 2 lignes la valeur limite $K_{p,\\max}$ qui rend un système du 3e ordre instable !
              </li>
            </ul>
          `
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Utiliser $10\\log_{10}$ au lieu de $20\\log_{10}$</strong> pour un gain en tension/vitesse/position dans Bode !</li>\n                <li><strong>Lire les marges de stabilité sur le Bode de la FTBF :</strong> NON ! Les marges $M_G$ et $M_\\varphi$ se lisent TOUJOURS sur le Bode de la <strong>FTBO</strong> (Boucle Ouverte) !</li>\n                <li><strong>Oublier le facteur $p$ dans le théorème de la valeur finale :</strong> c'est $\\lim_{p\\to 0} \\mathbf{p}\\cdot S(p)$, et on ne peut l'appliquer que si le système est stable.</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (lecture Bode FTBO) :</strong> Une FTBO vaut $T(p) = \\dfrac{10}{p(1 + 0{,}1p)}$. 1) Donner la pente aux basses fréquences et aux hautes fréquences. 2) À $\\omega_{0\\text{dB}} = 8\\text{ rad/s}$, la phase vaut $\\varphi = -129^\\circ$. Calculer la marge de phase $M_\\varphi$ et conclure sur la stabilité en boucle fermée.</p>\n              <p><strong>1. Décomposition :</strong> Un intégrateur ($1/p \\to -20\\text{ dB/déc}$ et $-90^\\circ$) en série avec un 1er ordre de cassure $\\omega_c = 1/0{,}1 = 10\\text{ rad/s}$.</p>\n              <p><strong>2. Pentes asymptotiques :</strong> Pour $\\omega < 10\\text{ rad/s}$ : $\\mathbf{-20\\text{ dB/déc}}$. Pour $\\omega > 10\\text{ rad/s}$ : $-20 - 20 = \\mathbf{-40\\text{ dB/déc}}$.</p>\n              <p><strong>3. Marge de phase :</strong> $M_\\varphi = 180^\\circ + (-129^\\circ) = \\mathbf{51^\\circ}$.</p>\n              <p><strong>4. Conclusion :</strong> $M_\\varphi = 51^\\circ > 45^\\circ$ (et la phase ne coupe jamais $-180^\\circ$, donc $M_G = +\\infty$) : le système en boucle fermée est <strong>stable et bien amorti</strong>.</p>\n            "
    },
    {
      "id": "asserv_f5",
      "shortTitle": "F5. Correcteurs P, PI, PID & Réglage",
      "title": "Fiche 5 — Correcteurs P, PI, PID, Erreur de traînage & Méthodes de réglage",
      "criticite": "Fréquent",
      "readTime": "14 min",
      "annales": "E1 2022–2026 (choix et réglage d'un correcteur face aux exigences SysML)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Théorème fondamental sur la précision (classe $\\alpha$ = nombre d'intégrateurs $1/p$ dans la FTBO) :</strong>\n                  <ul>\n                    <li><strong>Sur un échelon $E_0$ :</strong> Classe 0 $\\implies \\varepsilon_s = \\dfrac{E_0}{1 + K_{BO}}$ ; Classe $\\ge 1 \\implies \\mathbf{\\varepsilon_s = 0}$.</li>\n                    <li><strong>Sur une rampe $v\\cdot t$ (erreur de traînage) :</strong> Classe 0 $\\implies \\varepsilon_v = \\infty$ ; Classe 1 $\\implies \\mathbf{\\varepsilon_v = \\dfrac{v}{K_{BO}}}$ ; Classe $\\ge 2 \\implies \\varepsilon_v = 0$.</li>\n                  </ul>\n                </li>\n                <li><strong>Correcteur PID parallèle :</strong> $C(p) = K_p + \\dfrac{K_i}{p} + K_d\\,p$ (ou forme standard $K_p\\!\\left(1 + \\frac{1}{T_i p} + T_d p\\right)$).</li>\n                <li><strong>Le dilemme de l'automaticien :</strong> augmenter le gain $K_p$ améliore la précision et la rapidité, mais <strong>dégrade la stabilité</strong> (dépassement $D\\%$ augmente, marge de phase baisse).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Le rôle concret des 3 actions P, I et D",
          "html": "\n                      <p>Pour choisir le bon correcteur dans une question de synthèse E1, retiens le rôle exact de chaque lettre :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 150\" width=\"440\" height=\"144\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Action P -->\n    <rect x=\"6\" y=\"10\" width=\"142\" height=\"130\" rx=\"8\" fill=\"rgba(37,99,235,0.06)\" stroke=\"#2563eb\" stroke-width=\"1.6\"/>\n    <text x=\"77\" y=\"30\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#2563eb\">P — Proportionnel</text>\n    <text x=\"77\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">u = K_p · ε(t)</text>\n    <text x=\"16\" y=\"72\" font-size=\"10\" fill=\"#16a34a\" font-weight=\"bold\">+ Plus rapide</text>\n    <text x=\"16\" y=\"88\" font-size=\"10\" fill=\"#16a34a\" font-weight=\"bold\">+ Réduit l'erreur</text>\n    <text x=\"16\" y=\"108\" font-size=\"10\" fill=\"#dc2626\" font-weight=\"bold\">− Trop fort : oscille !</text>\n    <text x=\"16\" y=\"126\" font-size=\"9.5\" fill=\"#64748b\">(ne supprime pas ε_s)</text>\n\n    <!-- Action I -->\n    <rect x=\"159\" y=\"10\" width=\"142\" height=\"130\" rx=\"8\" fill=\"rgba(22,163,74,0.06)\" stroke=\"#16a34a\" stroke-width=\"1.6\"/>\n    <text x=\"230\" y=\"30\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#16a34a\">I — Intégral</text>\n    <text x=\"230\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">K_i / p  (cumul)</text>\n    <text x=\"169\" y=\"72\" font-size=\"10\" fill=\"#16a34a\" font-weight=\"bold\">+ ANNULE ε_s (= 0 !)</text>\n    <text x=\"169\" y=\"88\" font-size=\"10\" fill=\"#16a34a\" font-weight=\"bold\">+ Rejette perturbations</text>\n    <text x=\"169\" y=\"108\" font-size=\"10\" fill=\"#dc2626\" font-weight=\"bold\">− Ralentit / déstabilise</text>\n    <text x=\"169\" y=\"126\" font-size=\"9.5\" fill=\"#64748b\">(ajoute −90° de phase)</text>\n\n    <!-- Action D -->\n    <rect x=\"312\" y=\"10\" width=\"142\" height=\"130\" rx=\"8\" fill=\"rgba(245,158,11,0.07)\" stroke=\"#d97706\" stroke-width=\"1.6\"/>\n    <text x=\"383\" y=\"30\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#b45309\">D — Dérivé</text>\n    <text x=\"383\" y=\"48\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#0f172a\">K_d · p  (anticipe)</text>\n    <text x=\"322\" y=\"72\" font-size=\"10\" fill=\"#16a34a\" font-weight=\"bold\">+ Amortit (D% ↓)</text>\n    <text x=\"322\" y=\"88\" font-size=\"10\" fill=\"#16a34a\" font-weight=\"bold\">+ Stabilise (+phase)</text>\n    <text x=\"322\" y=\"108\" font-size=\"10\" fill=\"#dc2626\" font-weight=\"bold\">− Sensible au bruit</text>\n    <text x=\"322\" y=\"126\" font-size=\"9.5\" fill=\"#64748b\">(toujours filtré en réel)</text>\n  </svg>\n  <div class=\"svg-caption\">Le trio PID en un clin d'œil : P réagit au présent, I corrige les erreurs du passé (précision), D anticipe le futur (stabilité).</div>\n</div>\n\n                      <p><em>Teste le <strong>Labo 1 interactif (Simulateur PID en boucle fermée)</strong> : commence avec un gain $P$ seul (observe l'erreur statique qui reste), puis ajoute un peu d'action $I$ (l'erreur tombe à zéro !), puis ajoute $D$ pour calmer les oscillations !</em></p>\n                    "
        },
        {
          "heading": "2. Tableau de décision rapide face à un cahier des charges SysML",
          "html": "\n                      <table class=\"data-table\">\n                        <thead><tr><th>Problème constaté sur la courbe BF</th><th>Action corrective à proposer au jury</th></tr></thead>\n                        <tbody>\n                          <tr><td><strong>Erreur statique $\\varepsilon_s \\neq 0$</strong> sur un échelon</td><td>Ajouter une action <strong>Intégrale (I)</strong> (passer de P à PI) pour obtenir $\\varepsilon_s = 0$ !</td></tr>\n                          <tr><td><strong>Système trop lent</strong> ($t_{5\\%}$ trop grand)</td><td>Augmenter le gain proportionnel <strong>$K_p$</strong> (attention aux oscillations).</td></tr>\n                          <tr><td><strong>Dépassement $D\\%$ trop fort / oscillations</strong></td><td>Diminuer $K_p$ (ou $K_i$) et/ou ajouter une action <strong>Dérivée (D)</strong> (PID / avance de phase).</td></tr>\n                          <tr><td><strong>Perturbation constante non rejetée</strong></td><td>Placer un intégrateur (action <strong>I</strong>) en amont de la perturbation.</td></tr>\n                        </tbody>\n                      </table>\n                    "
        },
        {
          "heading": "3. Erreur de traînage (rampe) & Méthode pratique de réglage (Ziegler-Nichols)",
          "html": `
            <p><strong>Précision sur une rampe $e(t) = v\\cdot t$ (ex. suivi d'une rampe d'accélération) :</strong></p>
            <table class="data-table">
              <thead><tr><th>Classe $\\alpha$ (nb de $1/p$ dans FTBO)</th><th>Erreur sur échelon $E_0$</th><th>Erreur de traînage sur rampe $v\\cdot t$</th></tr></thead>
              <tbody>
                <tr><td><strong>Classe 0</strong></td><td>$\\varepsilon_s = E_0 / (1 + K_{BO})$</td><td>$\\infty$ (ne suit pas la rampe)</td></tr>
                <tr><td><strong>Classe 1</strong></td><td>$\\mathbf{0}$</td><td>$\\mathbf{\\varepsilon_v = v / K_{BO}}$ (constante finie)</td></tr>
                <tr><td><strong>Classe 2</strong></td><td>$\\mathbf{0}$</td><td>$\\mathbf{0}$</td></tr>
              </tbody>
            </table>
            <p><strong>Réglage expérimental de Ziegler-Nichols (en boucle fermée, sans connaître le modèle !) :</strong></p>
            <ol>
              <li>Mettre $K_i = 0$ et $K_d = 0$, puis augmenter $K_p$ jusqu'à la <strong>limite de pompage</strong> (oscillations entretenues constantes) : on relève le gain critique $K_u$ et la période d'oscillation $T_u$.</li>
              <li>Appliquer le tableau : pour un <strong>PI</strong> ($K_p = 0{,}45\\,K_u$, $T_i = 0{,}83\\,T_u$) ; pour un <strong>PID</strong> ($K_p = 0{,}60\\,K_u$, $T_i = 0{,}50\\,T_u$, $T_d = 0{,}125\\,T_u$).</li>
            </ol>
          `
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Proposer d'augmenter $K_p$ à l'infini pour annuler l'erreur statique :</strong> en pratique, un gain trop grand fait saturer l'actionneur et rend le système instable ! Seule l'action <strong>Intégrale (I)</strong> annule proprement $\\varepsilon_s$.</li>\n                <li><strong>Oublier que l'action Intégrale dégrade la stabilité</strong> (elle ajoute $-90^\\circ$ de phase dans Bode, donc réduit la marge de phase).</li>\n                <li><strong>Utiliser un dérivateur pur $K_d p$ sur un signal bruité :</strong> en réalité, on filtre toujours le terme dérivé pour ne pas amplifier le bruit haute fréquence du capteur.</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (synthèse E1) :</strong> Un système du 1er ordre $H(p) = \\dfrac{0{,}5}{1 + 2p}$ (classe 0) est bouclé avec retour unitaire et un correcteur proportionnel $C(p) = K_p$. 1) Quelle valeur de $K_p$ garantit une erreur statique $\\varepsilon_s \\le 5\\,\\%$ sur un échelon unitaire ? 2) Si le cahier des charges exige désormais $\\varepsilon_s = 0\\,\\%$, quel correcteur choisir ?</p>\n              <p><strong>1. Gain de la FTBO :</strong> $K_{BO} = K_p \\cdot K = 0{,}5\\,K_p$.</p>\n              <p><strong>2. Condition sur l'erreur statique (classe 0) :</strong>\n              $$\\varepsilon_s = \\frac{1}{1 + K_{BO}} \\le 0{,}05 \\iff 1 + 0{,}5\\,K_p \\ge 20 \\iff 0{,}5\\,K_p \\ge 19 \\iff \\mathbf{K_p \\ge 38}$$</p>\n              <p><strong>3. Exigence $\\varepsilon_s = 0\\,\\%$ :</strong> Avec un correcteur P seul, $\\varepsilon_s$ ne peut jamais être rigoureusement nulle. Il faut utiliser un correcteur <strong>PI</strong> ($C(p) = K_p + K_i/p$), qui ajoute un intégrateur dans la FTBO (passage en classe 1 $\\implies \\varepsilon_s = 0$).</p>\n            "
    }
  ],
  "flashcards": [
    {
      "id": "asserv_fc1",
      "lessonId": "asserv_f1",
      "tag": "F1 • Boucle fermée",
      "front": "Quel est le rôle des 3 éléments clés d'un asservissement en boucle fermée : capteur, comparateur, correcteur ?",
      "back": "• <strong>Capteur</strong> : mesure la sortie réelle.<br>• <strong>Comparateur</strong> : calcule l'écart $\\varepsilon = E - M$.<br>• <strong>Correcteur</strong> : élabore la commande pour annuler $\\varepsilon$."
    },
    {
      "id": "asserv_fc2",
      "lessonId": "asserv_f1",
      "tag": "F1 • Black",
      "front": "Écrire la formule de Black donnant la $\\text{FTBF}(p)$ en fonction de la chaîne directe $G(p)$ et de la chaîne de retour $B(p)$ (comparateur $+ / -$).",
      "back": "$$\\text{FTBF}(p) = \\frac{S(p)}{E(p)} = \\frac{G(p)}{1 + G(p)\\cdot B(p)} = \\frac{\\text{Chaîne directe}}{1 + \\text{FTBO}(p)}$$"
    },
    {
      "id": "asserv_fc3",
      "lessonId": "asserv_f1",
      "tag": "F1 • Schémas-blocs",
      "front": "Dans un schéma-bloc, comment simplifier : (1) deux blocs en série ? (2) deux blocs en parallèle ?",
      "back": "(1) En série : on <strong>multiplie</strong> ($H_1 \\cdot H_2$).<br>(2) En parallèle : on <strong>additionne</strong> ($H_1 + H_2$)."
    },
    {
      "id": "asserv_fc4",
      "lessonId": "asserv_f1",
      "tag": "F1 • Black",
      "front": "Pour un système à retour unitaire ($B(p) = 1$), comment s'écrit la $\\text{FTBF}$ en fonction de la $\\text{FTBO}$ ?",
      "back": "$$\\text{FTBF}(p) = \\frac{\\text{FTBO}(p)}{1 + \\text{FTBO}(p)}$$"
    },
    {
      "id": "asserv_fc5",
      "lessonId": "asserv_f1",
      "tag": "F1 • Vocabulaire",
      "front": "Quelle est la différence entre une <strong>régulation</strong> et un <strong>asservissement (poursuite)</strong> ?",
      "back": "• <strong>Régulation</strong> : consigne constante (rejeter les perturbations).<br>• <strong>Asservissement</strong> : consigne variable dans le temps (suivre une trajectoire)."
    },
    {
      "id": "asserv_fc6",
      "lessonId": "asserv_f1",
      "tag": "F1 • Perturbation",
      "front": "Comment le bouclage d'un 1er ordre ($H = K/(1+\\tau p)$) avec un gain $K_p$ modifie-t-il sa constante de temps $\\tau$ ?",
      "back": "Il la <strong>divise</strong> par $(1 + K_p K)$ : $\\tau_{BF} = \\dfrac{\\tau}{1 + K_p K}$. Le système devient donc <strong>plus rapide</strong> !"
    },
    {
      "id": "asserv_fc7",
      "lessonId": "asserv_f2",
      "tag": "F2 • Critères",
      "front": "Quels sont les 3 grands critères de performance d'un système asservi dans un cahier des charges SysML ?",
      "back": "1) <strong>Stabilité</strong> (dépassement $D\\%$, marges).<br>2) <strong>Rapidité</strong> (temps de réponse $t_{5\\%}$).<br>3) <strong>Précision</strong> (erreur statique $\\varepsilon_s$)."
    },
    {
      "id": "asserv_fc8",
      "lessonId": "asserv_f2",
      "tag": "F2 • 1er ordre",
      "front": "Pour un 1er ordre $H(p) = \\dfrac{K}{1 + \\tau p}$ soumis à un échelon, que valent $s(\\tau)$, $t_{5\\%}$ et le dépassement $D\\%$ ?",
      "back": "$s(\\tau) = 63\\,\\%\\,s_\\infty$ &nbsp;|&nbsp; $\\mathbf{t_{5\\%} = 3\\tau}$ &nbsp;|&nbsp; $D\\% = \\mathbf{0\\,\\%}$ (jamais de dépassement)."
    },
    {
      "id": "asserv_fc9",
      "lessonId": "asserv_f2",
      "tag": "F2 • 2nd ordre",
      "front": "Donner la forme canonique d'un système du 2nd ordre et la condition sur $\\xi$ pour qu'il y ait un dépassement.",
      "back": "$$H(p) = \\frac{K}{1 + \\frac{2\\xi}{\\omega_0}p + \\frac{1}{\\omega_0^2}p^2}$$ Dépassement (régime pseudo-périodique) dès que $\\mathbf{\\xi < 1}$."
    },
    {
      "id": "asserv_fc10",
      "lessonId": "asserv_f2",
      "tag": "F2 • 2nd ordre",
      "front": "Comment calcule-t-on le dépassement relatif $D\\%$ à partir de la courbe temporelle ?",
      "back": "$$D\\% = \\frac{s_{\\max} - s_\\infty}{s_\\infty} \\times 100$$ (Toujours divisé par la valeur finale $s_\\infty$ !)"
    },
    {
      "id": "asserv_fc11",
      "lessonId": "asserv_f2",
      "tag": "F2 • 2nd ordre",
      "front": "Quelle valeur d'amortissement $\\xi$ donne le temps de réponse $t_{5\\%}$ le plus court possible pour un 2nd ordre ?",
      "back": "$\\mathbf{\\xi \\approx 0{,}7}$ (plus précisément $0{,}69$, avec un petit dépassement de $4{,}6\\,\\%$ qui reste dans la bande $\\pm 5\\,\\%$ !)."
    },
    {
      "id": "asserv_fc12",
      "lessonId": "asserv_f2",
      "tag": "F2 • 2nd ordre",
      "front": "Donner l'expression de la pseudo-période $T_p$ d'un 2nd ordre sous-amorti ($\\xi < 1$). À quel instant est atteint le 1er pic ?",
      "back": "$$T_p = \\frac{2\\pi}{\\omega_0\\sqrt{1-\\xi^2}}$$ Le 1er pic est atteint à $t_{\\text{pic}} = T_p / 2$."
    },
    {
      "id": "asserv_fc13",
      "lessonId": "asserv_f3",
      "tag": "F3 • Codeurs",
      "front": "Quelle est la différence principale entre un codeur <strong>incrémental</strong> et un codeur <strong>absolu</strong> ?",
      "back": "• <strong>Incrémental</strong> : compte des impulsions (perd la position si coupure de courant).<br>• <strong>Absolu</strong> : associe un code binaire unique à chaque position (connue dès l'allumage)."
    },
    {
      "id": "asserv_fc14",
      "lessonId": "asserv_f3",
      "tag": "F3 • Codeurs",
      "front": "Pourquoi un codeur absolu utilise-t-il le <strong>code Gray</strong> plutôt que le binaire naturel ?",
      "back": "Parce qu'entre deux positions adjacentes, <strong>un seul bit change à la fois</strong>, ce qui supprime les erreurs transitoires de lecture."
    },
    {
      "id": "asserv_fc15",
      "lessonId": "asserv_f3",
      "tag": "F3 • Codeurs",
      "front": "Comment un codeur incrémental détecte-t-il le <strong>sens de rotation</strong> d'un arbre ?",
      "back": "Grâce à deux pistes (voies A et B) <strong>déphasées d'un quart de période ($90^\\circ$)</strong> : selon le sens, A est en avance ou en retard sur B."
    },
    {
      "id": "asserv_fc16",
      "lessonId": "asserv_f3",
      "tag": "F3 • CAN",
      "front": "Donner la formule du quantum (pas de quantification) $q$ d'un convertisseur CAN de $n$ bits et de tension pleine échelle $U_{\\text{PE}}$.",
      "back": "$$q = \\frac{U_{\\text{PE}}}{2^n}$$ (ou $\\frac{U_{\\text{PE}}}{2^n - 1}$, négligeable dès que $n \\ge 8$)."
    },
    {
      "id": "asserv_fc17",
      "lessonId": "asserv_f3",
      "tag": "F3 • Shannon",
      "front": "Énoncer le théorème de Shannon pour l'échantillonnage d'un signal de fréquence maximale $f_{\\max}$.",
      "back": "$$f_{\\text{ech}} > 2\\cdot f_{\\max}$$ (En pratique industrielle, on choisit $f_{\\text{ech}} \\approx 5\\text{ à }10\\,f_{\\max}$)."
    },
    {
      "id": "asserv_fc18",
      "lessonId": "asserv_f3",
      "tag": "F3 • Métrologie",
      "front": "En métrologie, quelle différence y a-t-il entre un capteur <strong>juste</strong>, <strong>fidèle</strong> et <strong>précis</strong> ?",
      "back": "• <strong>Juste</strong> : moyenne des mesures proche de la vraie valeur.<br>• <strong>Fidèle</strong> : mesures très groupées (répétables).<br>• <strong>Précis</strong> = Juste + Fidèle."
    },
    {
      "id": "asserv_fc19",
      "lessonId": "asserv_f4",
      "tag": "F4 • Laplace",
      "front": "À conditions initiales nulles, comment se traduisent en Laplace : (1) la dérivée $s'(t)$ ? (2) la dérivée seconde $s''(t)$ ? (3) l'intégrale $\\int s(t)\\,dt$ ?",
      "back": "(1) $s'(t) \\to p\\,S(p)$<br>(2) $s''(t) \\to p^2 S(p)$<br>(3) $\\int s(t)\\,dt \\to \\dfrac{S(p)}{p}$."
    },
    {
      "id": "asserv_fc20",
      "lessonId": "asserv_f4",
      "tag": "F4 • Laplace",
      "front": "Énoncer le théorème de la valeur finale en Laplace (et sa condition d'application).",
      "back": "Si le système est <strong>stable</strong> : $$\\lim_{t\\to +\\infty} s(t) = \\lim_{p\\to 0} p\\cdot S(p)$$"
    },
    {
      "id": "asserv_fc21",
      "lessonId": "asserv_f4",
      "tag": "F4 • Bode",
      "front": "Quelle est la formule du gain en décibels $G_{\\text{dB}}(\\omega)$ dans un diagramme de Bode ? Que vaut $G_{\\text{dB}}$ si $|H| = 1$, $|H| = 10$ et $|H| = 1/\\sqrt{2}$ ?",
      "back": "$$G_{\\text{dB}} = 20\\log_{10}|H(j\\omega)|$$ $|H|=1 \\to 0\\text{ dB}$ &nbsp;|&nbsp; $|H|=10 \\to +20\\text{ dB}$ &nbsp;|&nbsp; $|H|=1/\\sqrt{2} \\to -3\\text{ dB}$."
    },
    {
      "id": "asserv_fc22",
      "lessonId": "asserv_f4",
      "tag": "F4 • Bode",
      "front": "Donner la pulsation de cassure, la pente haute fréquence et la phase finale d'un 1er ordre $\\dfrac{K}{1+\\tau p}$ puis d'un 2nd ordre.",
      "back": "• <strong>1er ordre</strong> : $\\omega_c = 1/\\tau$, pente $-20\\text{ dB/déc}$, phase $0^\\circ \\to -90^\\circ$.<br>• <strong>2nd ordre</strong> : $\\omega_0$, pente $-40\\text{ dB/déc}$, phase $0^\\circ \\to -180^\\circ$."
    },
    {
      "id": "asserv_fc23",
      "lessonId": "asserv_f4",
      "tag": "F4 • Marges",
      "front": "Sur quel diagramme de Bode (FTBO ou FTBF) lit-on les marges de stabilité $M_\\varphi$ et $M_G$ ? Donner leurs définitions.",
      "back": "Toujours sur la <strong>FTBO</strong> !<br>• $M_\\varphi = 180^\\circ + \\varphi(\\omega_{0\\text{dB}})$ (visé $\\ge 45^\\circ$).<br>• $M_G = -G_{\\text{dB}}(\\omega_{-180^\\circ})$ (visé $\\ge 6\\text{ dB}$)."
    },
    {
      "id": "asserv_fc24",
      "lessonId": "asserv_f4",
      "tag": "F4 • Bode",
      "front": "Quelle est la pente de gain et la phase d'un intégrateur pur $H(p) = K/p$ dans le diagramme de Bode ?",
      "back": "Pente constante de $\\mathbf{-20\\text{ dB/déc}}$ et phase constante de $\\mathbf{-90^\\circ}$ pour toutes les pulsations $\\omega$."
    },
    {
      "id": "asserv_fc25",
      "lessonId": "asserv_f5",
      "tag": "F5 • Précision",
      "front": "Pour un système à retour unitaire soumis à un échelon $E_0$, que vaut l'erreur statique $\\varepsilon_s$ en classe 0 puis en classe $\\ge 1$ ?",
      "back": "• <strong>Classe 0</strong> (aucun $1/p$ dans FTBO) : $\\varepsilon_s = \\dfrac{E_0}{1 + K_{BO}} \\neq 0$.<br>• <strong>Classe $\\ge 1$</strong> (au moins un $1/p$ dans FTBO) : $\\mathbf{\\varepsilon_s = 0}$ !"
    },
    {
      "id": "asserv_fc26",
      "lessonId": "asserv_f5",
      "tag": "F5 • Correcteur P",
      "front": "Quels sont les effets d'une augmentation du gain proportionnel $K_p$ sur la précision, la rapidité et la stabilité ?",
      "back": "• Précision : <strong>meilleure</strong> ($\\varepsilon_s$ diminue).<br>• Rapidité : <strong>meilleure</strong> ($t_{5\\%}$ diminue).<br>• Stabilité : <strong>dégradée</strong> (dépassement $D\\%$ augmente, $M_\\varphi$ diminue)."
    },
    {
      "id": "asserv_fc27",
      "lessonId": "asserv_f5",
      "tag": "F5 • Correcteur I",
      "front": "Quel est l'avantage majeur et l'inconvénient principal de l'action <strong>Intégrale (I)</strong> ?",
      "back": "• <strong>Avantage :</strong> annule rigoureusement l'erreur statique ($\\varepsilon_s = 0$) et rejette les perturbations constantes.<br>• <strong>Inconvénient :</strong> dégrade la stabilité (ajoute $-90^\\circ$ de phase)."
    },
    {
      "id": "asserv_fc28",
      "lessonId": "asserv_f5",
      "tag": "F5 • Correcteur D",
      "front": "Quel est le rôle principal de l'action <strong>Dérivée (D)</strong> dans un correcteur PID ?",
      "back": "Elle <strong>anticipe</strong> les variations de l'écart, apporte de l'avance de phase, <strong>amortit les oscillations</strong> ($D\\%$ baisse) et améliore la stabilité (mais amplifie le bruit haute fréquence)."
    },
    {
      "id": "asserv_fc29",
      "lessonId": "asserv_f5",
      "tag": "F5 • PID",
      "front": "Écrire la fonction de transfert $C(p)$ d'un correcteur PID parallèle.",
      "back": "$$C(p) = K_p + \\frac{K_i}{p} + K_d\\,p$$"
    },
    {
      "id": "asserv_fc30",
      "lessonId": "asserv_f5",
      "tag": "F5 • Réglage",
      "front": "Un système en boucle fermée est rapide et stable, mais se stabilise à $18\\text{ tr/min}$ pour une consigne de $20\\text{ tr/min}$. Quel correcteur recommander ?",
      "back": "Un correcteur <strong>PI</strong> (ajout d'une action Intégrale pour annuler l'erreur statique de $2\\text{ tr/min}$)."
    },
    {
      "id": "asserv_fc31",
      "lessonId": "asserv_f4",
      "tag": "F4 • Routh",
      "front": "Énoncer la condition nécessaire et suffisante de stabilité de <strong>Routh-Hurwitz</strong> pour un polynôme caractéristique du 3e degré $a_3 p^3 + a_2 p^2 + a_1 p + a_0 = 0$.",
      "back": "Tous les coefficients $a_i$ strictement positifs ($> 0$) <strong>ET</strong> $$\\mathbf{a_1 \\cdot a_2 > a_0 \\cdot a_3}$$"
    },
    {
      "id": "asserv_fc32",
      "lessonId": "asserv_f5",
      "tag": "F5 • Rampe",
      "front": "Que vaut l'<strong>erreur de traînage</strong> $\\varepsilon_v$ sur une rampe $e(t) = v\\cdot t$ pour une FTBO de classe 0, classe 1 et classe 2 ?",
      "back": "• Classe 0 : $\\infty$<br>• Classe 1 : $\\mathbf{\\varepsilon_v = \\dfrac{v}{K_{BO}}}$<br>• Classe 2 : $\\mathbf{0}$."
    },
    {
      "id": "asserv_fc33",
      "lessonId": "asserv_f5",
      "tag": "F5 • Ziegler-Nichols",
      "front": "Comment détermine-t-on expérimentalement $K_u$ et $T_u$ dans la méthode de <strong>Ziegler-Nichols</strong> en boucle fermée ?",
      "back": "En correcteur <strong>P seul</strong> ($K_i = K_d = 0$), on augmente $K_p$ jusqu'à obtenir des <strong>oscillations entretenues constantes</strong> (limite de stabilité) : on relève $K_u$ et la période $T_u$."
    },
    {
      "id": "asserv_fc34",
      "lessonId": "asserv_f4",
      "tag": "F4 • Stabilité",
      "front": "Quelle est la condition mathématique générale sur les <strong>pôles de la FTBF</strong> pour qu'un système linéaire soit stable ?",
      "back": "Tous les pôles (racines du dénominateur $1 + \\text{FTBO}(p) = 0$) doivent avoir une <strong>partie réelle strictement négative</strong> ($\\text{Re}(p_i) < 0$)."
    }
  ],
  "qcm": [
    {
      "lessonId": "asserv_f1",
      "question": "Un système en boucle fermée (comparateur $+ / -$) a une chaîne directe $G(p) = 4$ et une chaîne de retour $B(p) = 0{,}5$. Que vaut le gain en boucle fermée $\\text{FTBF} = S/E$ ?",
      "choices": [
        "$4 / 3 \\approx 1{,}33$",
        "$4 / 5 = 0{,}80$",
        "$2$",
        "$4 / (-1) = -4$"
      ],
      "answer": 0,
      "explanation": "Formule de Black : $\\text{FTBF} = \\dfrac{G}{1 + G B} = \\dfrac{4}{1 + 4\\times 0{,}5} = \\dfrac{4}{3} \\approx 1{,}33$."
    },
    {
      "lessonId": "asserv_f1",
      "question": "Dans un schéma-bloc à retour unitaire, on place un correcteur $K_p = 2$ en série avec $H(p) = \\dfrac{2}{1 + 1{,}0\\,p}$. Quelle est la nouvelle constante de temps $\\tau_{BF}$ en boucle fermée ?",
      "choices": [
        "$0{,}20\\text{ s}$ ($1{,}0 / 5$)",
        "$1{,}0\\text{ s}$",
        "$0{,}25\\text{ s}$ ($1{,}0 / 4$)",
        "$5{,}0\\text{ s}$"
      ],
      "answer": 0,
      "explanation": "$K_{BO} = 2\\times 2 = 4$, donc $\\tau_{BF} = \\dfrac{\\tau}{1 + K_{BO}} = \\dfrac{1{,}0}{1 + 4} = 0{,}20\\text{ s}$."
    },
    {
      "lessonId": "asserv_f1",
      "question": "Pour réduire l'influence d'une perturbation extérieure (ex. coup de vent sur une nacelle) sur la sortie d'un système, il faut :",
      "choices": [
        "Fermer la boucle avec un capteur et un gain élevé en amont de la perturbation",
        "Travailler en boucle ouverte",
        "Supprimer le comparateur",
        "Réduire le gain du correcteur à zéro"
      ],
      "answer": 0,
      "explanation": "La boucle fermée mesure l'effet de la perturbation et le corrige automatiquement (d'autant mieux que le gain en amont est élevé)."
    },
    {
      "lessonId": "asserv_f1",
      "question": "Deux blocs $H_1(p)$ et $H_2(p)$ sont placés en <strong>série</strong> sur la chaîne directe. La fonction de transfert équivalente vaut :",
      "choices": [
        "$H_1(p) \\cdot H_2(p)$",
        "$H_1(p) + H_2(p)$",
        "$\\dfrac{H_1(p)}{1 + H_1(p)H_2(p)}$",
        "$H_1(p) / H_2(p)$"
      ],
      "answer": 0,
      "explanation": "Des blocs en série (en cascade) se multiplient."
    },
    {
      "lessonId": "asserv_f2",
      "question": "Un système du 1er ordre soumis à un échelon atteint $63\\,\\%$ de sa valeur finale à $t = 0{,}8\\text{ s}$. Que vaut son temps de réponse à $5\\,\\%$ ($t_{5\\%}$) ?",
      "choices": [
        "$2{,}4\\text{ s}$",
        "$0{,}8\\text{ s}$",
        "$1{,}6\\text{ s}$",
        "$4{,}0\\text{ s}$"
      ],
      "answer": 0,
      "explanation": "$63\\,\\%$ est atteint à $t = \\tau = 0{,}8\\text{ s}$, donc $t_{5\\%} = 3\\tau = 3 \\times 0{,}8 = 2{,}4\\text{ s}$."
    },
    {
      "lessonId": "asserv_f2",
      "question": "La réponse indicielle d'un système atteint un maximum $s_{\\max} = 115$ puis se stabilise à $s_\\infty = 100$. Que vaut le dépassement relatif $D\\%$ ?",
      "choices": [
        "$15\\,\\%$",
        "$13\\,\\%$",
        "$115\\,\\%$",
        "$0\\,\\%$"
      ],
      "answer": 0,
      "explanation": "$D\\% = \\dfrac{115 - 100}{100}\\times 100 = 15\\,\\%$."
    },
    {
      "lessonId": "asserv_f2",
      "question": "Un système du 2nd ordre a un facteur d'amortissement $\\xi = 1{,}4$. Quelle est l'allure de sa réponse à un échelon ?",
      "choices": [
        "Apériodique (sans aucun dépassement, tangente horizontale en $t=0$)",
        "Oscillante avec un grand dépassement",
        "Instable (diverge)",
        "Identique à un 1er ordre avec tangente non nulle en $t=0$"
      ],
      "answer": 0,
      "explanation": "Pour $\\xi \\ge 1$, un 2nd ordre est apériodique (aucun dépassement), mais conserve une tangente horizontale à l'origine."
    },
    {
      "lessonId": "asserv_f2",
      "question": "Quelle valeur d'amortissement $\\xi$ d'un 2nd ordre offre le temps de réponse $t_{5\\%}$ minimal (compromis rapidité / petit dépassement de $4{,}6\\,\\%$) ?",
      "choices": [
        "$\\xi \\approx 0{,}7$",
        "$\\xi = 0{,}1$",
        "$\\xi = 1{,}0$",
        "$\\xi = 2{,}0$"
      ],
      "answer": 0,
      "explanation": "À $\\xi \\approx 0{,}69\\text{–}0{,}70$, le premier pic reste juste sous $+5\\,\\%$, ce qui minimise $t_{5\\%}$."
    },
    {
      "lessonId": "asserv_f3",
      "question": "Un convertisseur CAN 10 bits ($2^{10} = 1024$) a une plage pleine échelle $U_{\\text{PE}} = 10{,}24\\text{ V}$. Que vaut son pas de quantification $q$ ?",
      "choices": [
        "$10\\text{ mV}$",
        "$100\\text{ mV}$",
        "$1\\text{ mV}$",
        "$1{,}024\\text{ V}$"
      ],
      "answer": 0,
      "explanation": "$q = U_{\\text{PE}} / 2^{10} = 10{,}24 / 1024 = 0{,}010\\text{ V} = 10\\text{ mV}$."
    },
    {
      "lessonId": "asserv_f3",
      "question": "Quel est l'intérêt majeur d'un codeur <strong>absolu</strong> par rapport à un codeur incrémental sur un manège ou un robot industriel ?",
      "choices": [
        "Il connaît immédiatement sa position exacte après une coupure de courant",
        "Il coûte beaucoup moins cher",
        "Il ne nécessite qu'un seul fil de signal",
        "Il mesure directement la vitesse sans dérivation"
      ],
      "answer": 0,
      "explanation": "Chaque position mécanique correspond à un mot binaire unique (code Gray) lisible dès la mise sous tension."
    },
    {
      "lessonId": "asserv_f3",
      "question": "Un signal vibratoire contient des fréquences utiles jusqu'à $f_{\\max} = 40\\text{ Hz}$. Selon le théorème de Shannon, la fréquence d'échantillonnage $f_{\\text{ech}}$ doit être strictement supérieure à :",
      "choices": [
        "$80\\text{ Hz}$",
        "$40\\text{ Hz}$",
        "$20\\text{ Hz}$",
        "$4\\text{ Hz}$"
      ],
      "answer": 0,
      "explanation": "Critère de Shannon : $f_{\\text{ech}} > 2\\,f_{\\max} = 2 \\times 40 = 80\\text{ Hz}$."
    },
    {
      "lessonId": "asserv_f3",
      "question": "Sur un codeur absolu 24 bits dont 12 bits servent à coder la position sur 1 tour (monotour), combien de tours entiers distincts les 12 bits restants peuvent-ils compter ?",
      "choices": [
        "$4096$ tours ($2^{12}$)",
        "$24$ tours",
        "$12$ tours",
        "$2048$ tours"
      ],
      "answer": 0,
      "explanation": "Avec 12 bits dédiés aux tours, on code $2^{12} = 4096$ tours distincts."
    },
    {
      "lessonId": "asserv_f4",
      "question": "Dans un diagramme de Bode, un gain $|H(j\\omega)| = 100$ correspond à combien de décibels ($G_{\\text{dB}} = 20\\log_{10}|H|$) ?",
      "choices": [
        "$+40\\text{ dB}$",
        "$+20\\text{ dB}$",
        "$+100\\text{ dB}$",
        "$+6\\text{ dB}$"
      ],
      "answer": 0,
      "explanation": "$G_{\\text{dB}} = 20\\log_{10}(10^2) = 20 \\times 2 = +40\\text{ dB}$."
    },
    {
      "lessonId": "asserv_f4",
      "question": "Pour un filtre passe-bas du 1er ordre $H(p) = \\dfrac{1}{1 + 0{,}05p}$, que vaut la pulsation de coupure $\\omega_c$ et la pente de gain au-delà de $\\omega_c$ ?",
      "choices": [
        "$\\omega_c = 20\\text{ rad/s}$ et pente $-20\\text{ dB/déc}$",
        "$\\omega_c = 0{,}05\\text{ rad/s}$ et pente $-20\\text{ dB/déc}$",
        "$\\omega_c = 20\\text{ rad/s}$ et pente $-40\\text{ dB/déc}$",
        "$\\omega_c = 50\\text{ rad/s}$ et pente $-10\\text{ dB/déc}$"
      ],
      "answer": 0,
      "explanation": "$\\omega_c = 1/\\tau = 1/0{,}05 = 20\\text{ rad/s}$, et un 1er ordre chute à $-20\\text{ dB/déc}$ après sa cassure."
    },
    {
      "lessonId": "asserv_f4",
      "question": "Sur le diagramme de Bode d'une FTBO, à la pulsation de coupure à $0\\text{ dB}$ ($\\omega_{0\\text{dB}}$), on lit une phase $\\varphi = -130^\\circ$. Quelle est la marge de phase $M_\\varphi$ ?",
      "choices": [
        "$50^\\circ$ (système stable et bien amorti)",
        "$-50^\\circ$ (système instable)",
        "$130^\\circ$",
        "$310^\\circ$"
      ],
      "answer": 0,
      "explanation": "$M_\\varphi = 180^\\circ + \\varphi(\\omega_{0\\text{dB}}) = 180^\\circ - 130^\\circ = 50^\\circ > 45^\\circ$."
    },
    {
      "lessonId": "asserv_f4",
      "question": "L'équation différentielle $2\\,s'(t) + s(t) = 5\\,e(t)$ (conditions initiales nulles) donne quelle fonction de transfert $H(p) = S(p)/E(p)$ en Laplace ?",
      "choices": [
        "$H(p) = \\dfrac{5}{1 + 2p}$",
        "$H(p) = \\dfrac{2}{1 + 5p}$",
        "$H(p) = \\dfrac{5p}{1 + 2p}$",
        "$H(p) = \\dfrac{5}{2 + p}$"
      ],
      "answer": 0,
      "explanation": "$(2p + 1)S(p) = 5E(p) \\implies H(p) = \\dfrac{5}{1 + 2p}$."
    },
    {
      "lessonId": "asserv_f5",
      "question": "Une FTBO de classe 0 (aucun intégrateur $1/p$) a un gain statique $K_{BO} = 9$. Pour un échelon d'entrée $E_0 = 100$, quelle est l'erreur statique $\\varepsilon_s$ en boucle fermée à retour unitaire ?",
      "choices": [
        "$10$ ($10\\,\\%$)",
        "$0$",
        "$90$",
        "$11{,}1$"
      ],
      "answer": 0,
      "explanation": "$\\varepsilon_s = \\dfrac{E_0}{1 + K_{BO}} = \\dfrac{100}{1 + 9} = 10$."
    },
    {
      "lessonId": "asserv_f5",
      "question": "Quelle action d'un correcteur PID permet d'annuler rigoureusement l'erreur statique $\\varepsilon_s$ face à un échelon de consigne ?",
      "choices": [
        "L'action Intégrale (I)",
        "L'action Proportionnelle (P)",
        "L'action Dérivée (D)",
        "Aucune, c'est impossible"
      ],
      "answer": 0,
      "explanation": "L'action Intégrale ($K_i/p$) ajoute un intégrateur dans la FTBO (passage en classe $\\ge 1$), ce qui annule $\\varepsilon_s$ sur un échelon."
    },
    {
      "lessonId": "asserv_f5",
      "question": "Lorsqu'on augmente fortement le gain proportionnel $K_p$ d'un asservissement, quel effet indésirable risque-t-on de provoquer ?",
      "choices": [
        "Des oscillations importantes voire une instabilité (baisse de la marge de phase)",
        "Une augmentation de l'erreur statique",
        "Un ralentissement du temps de montée",
        "Une disparition totale du dépassement"
      ],
      "answer": 0,
      "explanation": "Augmenter $K_p$ accélère et précise le système, mais pousse $\\omega_{0\\text{dB}}$ vers les hautes fréquences où la phase approche $-180^\\circ$ (perte de stabilité)."
    },
    {
      "lessonId": "asserv_f5",
      "question": "Un système asservi présente un dépassement trop élevé ($D\\% = 35\\,\\%$) et oscille longtemps. Quelle action du PID permet d'amortir ces oscillations en apportant de l'avance de phase ?",
      "choices": [
        "L'action Dérivée (D)",
        "Augmenter l'action Intégrale (I)",
        "Augmenter encore $K_p$",
        "Supprimer le capteur"
      ],
      "answer": 0,
      "explanation": "L'action Dérivée ($K_d p$) anticipe les variations de l'écart et augmente l'amortissement (diminue $D\\%$) tout en remontant la marge de phase."
    },
    {
      "lessonId": "asserv_f1",
      "question": "Deux blocs $H_1(p)$ et $H_2(p)$ sont placés en <strong>parallèle</strong> (sommés). La fonction de transfert équivalente vaut :",
      "choices": [
        "$H_1(p) + H_2(p)$",
        "$H_1(p)\\cdot H_2(p)$",
        "$H_1(p) / H_2(p)$",
        "$\\frac{H_1}{1+H_1 H_2}$"
      ],
      "answer": 0,
      "explanation": "Des blocs en parallèle s'additionnent ; des blocs en série se multiplient."
    },
    {
      "lessonId": "asserv_f1",
      "question": "Avec un comparateur soustractif ($+ / -$), quel signe figure au dénominateur de la formule de Black $\\text{FTBF} = \\dfrac{G}{1 \\; ? \\; G B}$ ?",
      "choices": [
        "Un signe <strong>$+$</strong> ($1 + G B$)",
        "Un signe $-$ ($1 - G B$)",
        "Un signe $\\times$",
        "Aucun dénominateur"
      ],
      "answer": 0,
      "explanation": "Une contre-réaction négative ($-$ au comparateur) donne toujours $1 + \\text{FTBO}$ au dénominateur."
    },
    {
      "lessonId": "asserv_f2",
      "question": "Un système du 1er ordre de gain statique $K = 3$ est soumis à un échelon $E_0 = 10$. Quelle est sa valeur finale $s_\\infty$ ?",
      "choices": [
        "$30$",
        "$10$",
        "$3$",
        "$13$"
      ],
      "answer": 0,
      "explanation": "$s_\\infty = K \\cdot E_0 = 3 \\times 10 = 30$."
    },
    {
      "lessonId": "asserv_f2",
      "question": "Sur la réponse indicielle d'un 2nd ordre sous-amorti, le 1er pic est atteint à $t_{\\text{pic}} = 2\\text{ s}$. Que vaut la pseudo-période $T_p$ ?",
      "choices": [
        "$4\\text{ s}$",
        "$2\\text{ s}$",
        "$1\\text{ s}$",
        "$6\\text{ s}$"
      ],
      "answer": 0,
      "explanation": "Le 1er pic est atteint à la demi-pseudo-période : $T_p = 2\\,t_{\\text{pic}} = 4\\text{ s}$."
    },
    {
      "lessonId": "asserv_f3",
      "question": "Un CAN 8 bits ($2^8 = 256$) a une pleine échelle de $2{,}56\\text{ V}$. Que vaut son pas de quantification $q$ ?",
      "choices": [
        "$10\\text{ mV}$",
        "$100\\text{ mV}$",
        "$1\\text{ mV}$",
        "$25{,}6\\text{ mV}$"
      ],
      "answer": 0,
      "explanation": "$q = 2{,}56 / 256 = 0{,}01\\text{ V} = 10\\text{ mV}$."
    },
    {
      "lessonId": "asserv_f3",
      "question": "Pourquoi un codeur absolu utilise-t-il le <strong>code Gray</strong> plutôt que le binaire naturel ?",
      "choices": [
        "Un seul bit change entre deux positions voisines (évite les erreurs de lecture)",
        "Il divise le nombre de fils par 2",
        "Il ne nécessite aucune alimentation",
        "Il mesure directement le couple"
      ],
      "answer": 0,
      "explanation": "En code Gray, une seule piste commute à chaque changement de position, évitant les valeurs aberrantes."
    },
    {
      "lessonId": "asserv_f4",
      "question": "Dans un diagramme de Bode, que vaut le gain en décibels d'un bloc de gain $|H| = 0{,}1$ ($10^{-1}$) ?",
      "choices": [
        "$-20\\text{ dB}$",
        "$-10\\text{ dB}$",
        "$+20\\text{ dB}$",
        "$0\\text{ dB}$"
      ],
      "answer": 0,
      "explanation": "$20\\log_{10}(10^{-1}) = -20\\text{ dB}$."
    },
    {
      "lessonId": "asserv_f4",
      "question": "Quelle est la pente haute fréquence et la phase finale d'un système du <strong>2nd ordre</strong> dans le diagramme de Bode ?",
      "choices": [
        "$-40\\text{ dB/déc}$ et $-180^\\circ$",
        "$-20\\text{ dB/déc}$ et $-90^\\circ$",
        "$-60\\text{ dB/déc}$ et $-270^\\circ$",
        "$0\\text{ dB/déc}$ et $0^\\circ$"
      ],
      "answer": 0,
      "explanation": "Chaque ordre ajoute $-20\\text{ dB/déc}$ et $-90^\\circ$ : pour un 2nd ordre, $-40\\text{ dB/déc}$ et $-180^\\circ$."
    },
    {
      "lessonId": "asserv_f5",
      "question": "Une FTBO possède un intégrateur pur ($1/p$, classe 1). Quelle est l'erreur statique $\\varepsilon_s$ en boucle fermée à retour unitaire face à un échelon de consigne ?",
      "choices": [
        "$0$ (rigoureusement nulle)",
        "$1/(1+K_{BO})$",
        "Infinie",
        "$5\\,\\%$"
      ],
      "answer": 0,
      "explanation": "Dès qu'il y a au moins un intégrateur (classe $\\ge 1$) dans la FTBO, l'erreur statique sur un échelon est nulle !"
    },
    {
      "lessonId": "asserv_f5",
      "question": "Quel est le principal inconvénient d'ajouter une action <strong>Intégrale (I)</strong> dans un correcteur ?",
      "choices": [
        "Elle dégrade la stabilité (ajoute $-90^\\circ$ de phase)",
        "Elle augmente l'erreur statique",
        "Elle empêche le rejet des perturbations",
        "Elle annule le gain statique"
      ],
      "answer": 0,
      "explanation": "L'intégrateur $1/p$ ajoute $-90^\\circ$ de déphasage, ce qui réduit la marge de phase."
    },
    {
      "lessonId": "asserv_f4",
      "question": "Le polynôme caractéristique d'une FTBF est $p^3 + 3p^2 + 2p + K = 0$ ($K > 0$). Selon le critère de <strong>Routh-Hurwitz</strong> ($a_1 a_2 > a_0 a_3$), pour quelles valeurs de $K$ le système est-il stable ?",
      "choices": [
        "$0 < K < 6$",
        "$K > 6$",
        "$0 < K < 5$",
        "Pour tout $K > 0$"
      ],
      "answer": 0,
      "explanation": "$a_3 = 1, a_2 = 3, a_1 = 2, a_0 = K \\implies a_1 a_2 > a_0 a_3 \\iff 2\\times 3 > K\\times 1 \\iff K < 6$."
    },
    {
      "lessonId": "asserv_f4",
      "question": "Un système en boucle fermée a pour polynôme caractéristique $p^3 + 2p + 4 = 0$ (le terme en $p^2$ est manquant). Que conclut-on immédiatement par Routh-Hurwitz ?",
      "choices": [
        "Le système est <strong>instable</strong> (coefficient nul)",
        "Le système est stable",
        "Il faut tracer Bode pour conclure",
        "L'erreur statique est nulle"
      ],
      "answer": 0,
      "explanation": "Condition nécessaire de Routh : tous les coefficients doivent être strictement de même signe et non nuls."
    },
    {
      "lessonId": "asserv_f5",
      "question": "Une FTBO de <strong>classe 1</strong> (1 intégrateur) et de gain $K_{BO} = 5$ est soumise à une rampe de consigne $e(t) = 10\\,t$. Que vaut l'erreur de traînage $\\varepsilon_v = v / K_{BO}$ ?",
      "choices": [
        "$2$",
        "$0$",
        "$\\infty$",
        "$50$"
      ],
      "answer": 0,
      "explanation": "En classe 1, l'erreur de traînage sur une rampe de pente $v$ vaut $\\varepsilon_v = v / K_{BO} = 10 / 5 = 2$."
    },
    {
      "lessonId": "asserv_f5",
      "question": "Dans la méthode expérimentale de <strong>Ziegler-Nichols</strong> en boucle fermée, quelle valeur relève-t-on en augmentant $K_p$ seul jusqu'aux oscillations entretenues ?",
      "choices": [
        "Le gain critique $K_u$ et la période d'oscillation $T_u$",
        "La constante de temps $\\tau$ en boucle ouverte",
        "L'erreur statique $\\varepsilon_s$",
        "La fréquence d'échantillonnage $f_{\\text{ech}}$"
      ],
      "answer": 0,
      "explanation": "Ziegler-Nichols en boucle fermée repose sur la mesure du gain limite de pompage $K_u$ et de la période $T_u$."
    }
  ]
};
