window.AGREG_DATA.energetique = {
  "id": "energetique",
  "shortTitle": "7. Énergétique & Fluides",
  "title": "Énergétique, Thermique, Fluides & Acoustique",
  "icon": "🔥",
  "criticite": "Indispensable",
  "epreuve": "Épreuve 2 (100 % !) & Épreuve 1 (3/5)",
  "ready": true,
  "description": "Présent dans 100 % des Épreuves 2 (2022–2026) : thermique de l'enveloppe (plane, cylindrique, rayonnement & inertie), CVC/CTA & free-cooling, échangeurs (DTLM/NUT & encrassement), hydraulique en charge (Bernoulli, Moody, pompes & similitude), surface libre (Manning-Strickler), acoustique (Sabine, NR) et psychrométrie / cycles frigorifiques.",
  "lessons": [
    {
      "id": "ener_f1",
      "shortTitle": "F1. Thermique de l'enveloppe",
      "title": "Fiche 1 — Thermique de l'enveloppe : Conduction, Rayonnement, Inertie & RE2020",
      "criticite": "Indispensable",
      "readTime": "15 min",
      "annales": "E1 2025 (Q24–Q25 méthaniseur), E2 2024 (enveloppe), E2 2026 (bilan thermique)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Résistance thermique surfacique d'une couche plane :</strong> $R = \\dfrac{e}{\\lambda}$ [$\\text{m}^2\\cdot\\text{K/W}$] (avec $e$ en $\\text{m}$, $\\lambda$ en $\\text{W/(m}\\cdot\\text{K)}$).</li>\n                <li><strong>Paroi multicouche en série :</strong> $R_{\\text{tot}} = R_{si} + \\sum \\dfrac{e_i}{\\lambda_i} + R_{se}$ et coefficient de transmission surfacique :\n                  $$\\mathbf{U = \\frac{1}{R_{\\text{tot}}}} \\quad [\\text{W/(m}^2\\cdot\\text{K)}] \\qquad \\text{(ex. mur vertical : } R_{si} = 0{,}13,\\; R_{se} = 0{,}04\\text{)}$$\n                </li>\n                <li><strong>Déperditions d'un local (parois + ponts thermiques + renouvellement d'air) :</strong>\n                  $$\\Phi_{\\text{tot}} = \\left(\\sum U_i S_i + \\sum \\psi_j L_j + 0{,}34\\,q_{v,\\text{air}}\\right) \\cdot (T_{\\text{int}} - T_{\\text{ext}}) \\quad [\\text{W}]$$\n                  (avec $q_{v,\\text{air}}$ en $\\text{m}^3/\\text{h}$, $\\psi$ en $\\text{W/(m}\\cdot\\text{K)}$, $L$ en $\\text{m}$).\n                </li>\n                <li><strong>Conduction cylindrique (tuyau ou cuve calorifugée, rayon $r_1 \\to r_2$, longueur $L$) :</strong>\n                  $$\\mathbf{R_{th,\\text{cyl}} = \\frac{\\ln(r_2 / r_1)}{2\\pi\\,\\lambda\\,L}} \\quad [\\text{K/W}] \\qquad\\text{et}\\qquad \\Phi = \\frac{\\Delta T}{R_{th}}$$\n                </li>\n                <li><strong>Rayonnement &amp; Inertie :</strong> Stefan-Boltzmann $\\Phi_{\\text{ray}} = \\varepsilon\\,\\sigma\\,S\\,T^4$ ($T$ en <strong>Kelvins</strong> !) ; constante de temps thermique $\\tau = R_{th}\\cdot C_{th}$ (confort d'été RE2020 : indicateur $\\text{DH}$ en $^\\circ\\text{C}\\cdot\\text{h}$).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Analogie électrique : paroi plane multicouche & paroi cylindrique",
          "html": "\n                      <p>En régime permanent, un flux de chaleur $\\Phi$ (en $\\text{W}$) traverse un mur exactement comme un courant électrique $I$ traverse des résistances en série : la plus grosse chute de température a toujours lieu dans l'isolant (là où $\\lambda \\approx 0{,}032\\text{ à }0{,}040\\text{ W/(m}\\cdot\\text{K)}$ est très faible) :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 175\" width=\"440\" height=\"168\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Mur multicouche + profil T(x) -->\n    <rect x=\"6\" y=\"8\" width=\"232\" height=\"158\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"122\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">Paroi plane : R_tot = R_si + Σ(e_i/λ_i) + R_se</text>\n    <!-- Couches -->\n    <rect x=\"52\" y=\"42\" width=\"44\" height=\"86\" fill=\"rgba(148,163,184,0.30)\" stroke=\"#475569\" stroke-width=\"1.5\"/>\n    <text x=\"74\" y=\"122\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"bold\" fill=\"#334155\">Béton</text>\n    <rect x=\"96\" y=\"42\" width=\"66\" height=\"86\" fill=\"rgba(245,158,11,0.22)\" stroke=\"#d97706\" stroke-width=\"1.5\"/>\n    <text x=\"129\" y=\"122\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"bold\" fill=\"#92400e\">Isolant (λ faible)</text>\n    <rect x=\"162\" y=\"42\" width=\"24\" height=\"86\" fill=\"rgba(100,116,139,0.25)\" stroke=\"#475569\" stroke-width=\"1.5\"/>\n    <text x=\"174\" y=\"122\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"bold\" fill=\"#334155\">End.</text>\n    <!-- Profil de température rouge -->\n    <polyline points=\"20,52 52,58 96,65 162,106 186,109 224,114\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.6\"/>\n    <text x=\"20\" y=\"47\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#dc2626\">T_int</text>\n    <text x=\"202\" y=\"108\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#0284c7\">T_ext</text>\n    <text x=\"122\" y=\"145\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">U = 1 / R_tot [W/(m²·K)]</text>\n    <text x=\"122\" y=\"159\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#dc2626\">Forte chute de T dans l'isolant !</text>\n\n    <!-- Droite : Conduction cylindrique (tuyau calorifugé) -->\n    <rect x=\"246\" y=\"8\" width=\"208\" height=\"158\" rx=\"8\" fill=\"rgba(245,158,11,0.05)\" stroke=\"#cbd5e1\"/>\n    <text x=\"350\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#b45309\">Paroi cylindrique (Tube + Isolant)</text>\n    <circle cx=\"312\" cy=\"84\" r=\"38\" fill=\"rgba(245,158,11,0.24)\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n    <circle cx=\"312\" cy=\"84\" r=\"20\" fill=\"rgba(2,132,199,0.20)\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n    <circle cx=\"312\" cy=\"84\" r=\"2.5\" fill=\"#0f172a\"/>\n    <line x1=\"312\" y1=\"84\" x2=\"332\" y2=\"84\" stroke=\"#0284c7\" stroke-width=\"1.6\"/>\n    <text x=\"322\" y=\"80\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"bold\" fill=\"#0369a1\">r₁</text>\n    <line x1=\"312\" y1=\"84\" x2=\"312\" y2=\"46\" stroke=\"#b45309\" stroke-width=\"1.6\"/>\n    <text x=\"320\" y=\"60\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#b45309\">r₂</text>\n    <text x=\"398\" y=\"68\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#334155\">Longueur L</text>\n    <text x=\"398\" y=\"86\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#334155\">Cond. λ</text>\n    <rect x=\"258\" y=\"128\" width=\"184\" height=\"30\" rx=\"5\" fill=\"#ffffff\" stroke=\"#d97706\"/>\n    <text x=\"350\" y=\"147\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#b45309\">R_th = ln(r₂/r₁) / (2π·λ·L)</text>\n  </svg>\n  <div class=\"svg-caption\">Analogie électrique en thermique : les résistances en série s'additionnent. En cylindrique (calorifugeage), on utilise le logarithme ln(r₂/r₁) !</div>\n</div>\n\n                      <p><strong>Ne jamais confondre les 2 résistances thermiques :</strong></p>\n                      <ul>\n                        <li><strong>Surfacique $R = e/\\lambda$</strong> [$\\text{m}^2\\cdot\\text{K/W}$] : indépendante de la surface $S$, utilisée pour calculer $U = 1/R_{\\text{tot}}$.</li>\n                        <li><strong>Globale $R_{th} = R/S = e/(\\lambda S)$</strong> [$\\text{K/W}$] : donne directement le flux $\\Phi = \\Delta T / R_{th}$ (toujours utilisée en cylindrique car la surface change avec le rayon !).</li>\n                      </ul>\n                    "
        },
        {
          "heading": "2. Rayonnement, Inertie thermique & Confort d'été (RE2020)",
          "html": `
            <ul>
              <li><strong>Rayonnement (Stefan-Boltzmann) :</strong> tout corps à température absolue $T$ (en <strong>Kelvins</strong>) rayonne $\\Phi = \\varepsilon \\cdot \\sigma \\cdot S \\cdot T^4$ (avec $\\sigma = 5{,}67\\times 10^{-8}\\text{ W/(m}^2\\cdot\\text{K}^4)$).</li>
              <li><strong>Apports solaires par vitrage :</strong> $\\Phi_{\\text{sol}} = S_w \\cdot S_{\\text{baie}} \\cdot I_{\\text{sol}}$ où $S_w \\in [0, 1]$ est le <strong>facteur solaire</strong> de la fenêtre (un brise-soleil extérieur ou un vitrage à contrôle solaire réduit fortement $S_w$ en été !).</li>
              <li><strong>Inertie thermique (régime transitoire) :</strong> un local de capacité thermique $C_{th} = m\\cdot c_p$ [$\\text{J/K}$] et de résistance globale $R_{th}$ [$\\text{K/W}$] se comporte comme un circuit RC du 1er ordre de constante de temps $\\mathbf{\\tau = R_{th}\\cdot C_{th}}$ (en secondes). Plus l'inertie (béton à l'intérieur = ITE) est forte, plus le bâtiment amortit et déphase les pics de chaleur !</li>
              <li><strong>Confort d'été RE2020 (Degrés-Heures $\\text{DH}$) :</strong> cumul annuel des écarts de température au-dessus de la température de confort ($26\\text{–}28\\,^\\circ\\text{C}$) ; seuil bas $= 350\\text{ DH}$, plafond réglementaire $= 1250\\text{ DH}$.</li>
            </ul>
          `
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Oublier $R_{si}$ et $R_{se}$</strong> dans le calcul de $U$ d'une paroi extérieure (ou utiliser les mauvaises valeurs : flux horizontal $0{,}13 + 0{,}04 = 0{,}17$ ; ascendant toiture $0{,}10 + 0{,}04 = 0{,}14$).</li>\n                <li><strong>Additionner des coefficients $U$ de couches en série :</strong> on n'additionne JAMAIS des $U$, on additionne toujours des <strong>résistances $R$</strong>, puis $U = 1/R_{\\text{tot}}$ !</li>\n                <li><strong>Utiliser $\\log_{10}$ au lieu de $\\ln$</strong> dans la résistance cylindrique $R_{th} = \\dfrac{\\ln(r_2/r_1)}{2\\pi\\lambda L}$, ou mettre $T$ en $^\\circ\\text{C}$ dans Stefan-Boltzmann ($T^4$ exige des <strong>Kelvins</strong> !).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (paroi extérieure + pont thermique) :</strong> Un mur de façade de surface $S = 40\\text{ m}^2$ est composé de $20\\text{ cm}$ de béton ($\\lambda_b = 1{,}75\\text{ W/(m}\\cdot\\text{K)}$) isolé par $14\\text{ cm}$ de laine minérale ($\\lambda_{\\text{iso}} = 0{,}035\\text{ W/(m}\\cdot\\text{K)}$), avec $R_{si} + R_{se} = 0{,}17\\text{ m}^2\\cdot\\text{K/W}$. On ajoute un pont thermique de plancher $L = 10\\text{ m}$ ($\\psi = 0{,}25\\text{ W/(m}\\cdot\\text{K)}$). Calculer $U_{\\text{mur}}$ et les déperditions pour $T_{\\text{int}} = 20\\,^\\circ\\text{C}$, $T_{\\text{ext}} = -5\\,^\\circ\\text{C}$.</p>\n              <p><strong>1. Résistance totale du mur :</strong> $R_{\\text{tot}} = 0{,}17 + \\dfrac{0{,}20}{1{,}75} + \\dfrac{0{,}14}{0{,}035} = 0{,}17 + 0{,}114 + 4{,}00 = \\mathbf{4{,}284\\text{ m}^2\\cdot\\text{K/W}}$.</p>\n              <p><strong>2. Coefficient $U$ :</strong> $U = \\dfrac{1}{4{,}284} \\approx \\mathbf{0{,}233\\text{ W/(m}^2\\cdot\\text{K)}}$.</p>\n              <p><strong>3. Déperditions ($\\Delta T = 20 - (-5) = 25\\text{ K}$) :</strong>\n              $$\\Phi = (U\\cdot S + \\psi\\cdot L)\\cdot\\Delta T = (0{,}233\\times 40 + 0{,}25\\times 10)\\times 25 = (9{,}34 + 2{,}50)\\times 25 = \\mathbf{296\\text{ W}}$$</p>\n            "
    },
    {
      "id": "ener_f2",
      "shortTitle": "F2. CVC, CTA & Free-Cooling",
      "title": "Fiche 2 — CVC, CTA Double-Flux, Bilans sensible/latent, Free-Cooling & COP",
      "criticite": "Indispensable",
      "readTime": "13 min",
      "annales": "E2 2022 (CTA & ventilation), E2 2025 (CVC), E2 2026 (bilan thermique & free-cooling)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Puissance thermique sensible d'un fluide (eau ou air) :</strong>\n                  $$\\mathbf{P_s = q_m \\cdot c_p \\cdot \\Delta T = \\rho \\cdot q_v \\cdot c_p \\cdot \\Delta T} \\quad [\\text{W}]$$\n                  <ul>\n                    <li><strong>Eau liquide :</strong> $\\rho = 1000\\text{ kg/m}^3$, $c_p = \\mathbf{4185\\text{ J/(kg}\\cdot\\text{K)}}$ ($1{,}163\\text{ W}\\cdot\\text{h/(L}\\cdot\\text{K)}$).</li>\n                    <li><strong>Air sec :</strong> $\\rho \\approx 1{,}2\\text{ kg/m}^3$, $c_p \\approx 1005\\text{ J/(kg}\\cdot\\text{K)}$ $\\implies$ raccourci CVC : $\\mathbf{P\\text{ [W]} \\approx 0{,}34 \\cdot q_v\\text{ [m}^3/\\text{h]} \\cdot \\Delta T}$.</li>\n                  </ul>\n                </li>\n                <li><strong>Puissance totale (air humide — sensible + latente) :</strong> $P_{\\text{tot}} = q_{m,\\text{as}}\\cdot\\Delta h$ (avec $h$ enthalpie spécifique en $\\text{kJ/kg}_{\\text{as}}$ sur le diagramme psychrométrique).</li>\n                <li><strong>Efficacité d'un récupérateur air/air (à débits égaux) :</strong>\n                  $$\\varepsilon = \\frac{T_{\\text{souf,éch}} - T_{\\text{ext}}}{T_{\\text{int}} - T_{\\text{ext}}} \\implies T_{\\text{souf,éch}} = T_{\\text{ext}} + \\varepsilon\\cdot(T_{\\text{int}} - T_{\\text{ext}})$$\n                </li>\n                <li><strong>Performance PAC / Groupe froid :</strong> $\\text{COP}_{\\text{chaud}} = \\dfrac{P_{\\text{chaud}}}{P_{\\text{élec}}}$ &nbsp;|&nbsp; $\\text{EER}_{\\text{froid}} = \\dfrac{P_{\\text{froid}}}{P_{\\text{élec}}}$ (et par 1er principe : $P_{\\text{chaud}} = P_{\\text{froid}} + P_{\\text{élec}} \\implies \\text{COP} = \\text{EER} + 1$).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Fonctionnement d'une CTA Double-Flux et logique du Free-Cooling",
          "html": "\n                      <p>Une Centrale de Traitement d'Air (CTA) double-flux renouvelle l'air hygiénique tout en récupérant 75 à 85 % de la chaleur de l'air extrait. Mais en été ou mi-saison, si l'air extérieur est plus frais que l'intérieur (ex. la nuit ou en data center), il faut <strong>ouvrir le by-pass</strong> pour ne surtout pas réchauffer l'air neuf avec l'air extrait : c'est le <strong>Free-Cooling</strong> !</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 170\" width=\"440\" height=\"162\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"ctArrB\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#2563eb\"/></marker>\n      <marker id=\"ctArrR\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"ctArrG\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#16a34a\"/></marker>\n    </defs>\n    <text x=\"230\" y=\"19\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">CTA Double-Flux avec Récupérateur &amp; By-Pass Free-Cooling</text>\n\n    <!-- Caisson CTA -->\n    <rect x=\"92\" y=\"30\" width=\"276\" height=\"106\" rx=\"8\" fill=\"rgba(148,163,184,0.08)\" stroke=\"#64748b\" stroke-width=\"1.8\"/>\n    <!-- Échangeur au centre -->\n    <rect x=\"182\" y=\"48\" width=\"68\" height=\"70\" rx=\"4\" fill=\"rgba(245,158,11,0.22)\" stroke=\"#d97706\" stroke-width=\"2\"/>\n    <line x1=\"182\" y1=\"48\" x2=\"250\" y2=\"118\" stroke=\"#d97706\" stroke-width=\"1.3\"/>\n    <line x1=\"182\" y1=\"118\" x2=\"250\" y2=\"48\" stroke=\"#d97706\" stroke-width=\"1.3\"/>\n    <text x=\"216\" y=\"86\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#92400e\">Échangeur</text>\n    <text x=\"216\" y=\"98\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"bold\" fill=\"#92400e\">ε ≈ 75–85%</text>\n\n    <!-- Batterie chaude/froide -->\n    <rect x=\"284\" y=\"82\" width=\"44\" height=\"36\" rx=\"4\" fill=\"rgba(220,38,38,0.16)\" stroke=\"#dc2626\" stroke-width=\"1.6\"/>\n    <text x=\"306\" y=\"103\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"bold\" fill=\"#991b1b\">Batt.</text>\n\n    <!-- Air neuf (bas gauche -> échangeur -> batterie -> soufflage bas droite) -->\n    <line x1=\"14\" y1=\"100\" x2=\"178\" y2=\"100\" stroke=\"#2563eb\" stroke-width=\"2.6\" marker-end=\"url(#ctArrB)\"/>\n    <text x=\"50\" y=\"92\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#2563eb\">Air Neuf</text>\n    <text x=\"50\" y=\"114\" text-anchor=\"middle\" font-size=\"9\" fill=\"#2563eb\">(T_ext)</text>\n\n    <line x1=\"250\" y1=\"100\" x2=\"280\" y2=\"100\" stroke=\"#16a34a\" stroke-width=\"2.4\" marker-end=\"url(#ctArrG)\"/>\n    <line x1=\"328\" y1=\"100\" x2=\"444\" y2=\"100\" stroke=\"#dc2626\" stroke-width=\"2.6\" marker-end=\"url(#ctArrR)\"/>\n    <text x=\"412\" y=\"92\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#dc2626\">Soufflage</text>\n    <text x=\"412\" y=\"114\" text-anchor=\"middle\" font-size=\"9\" fill=\"#dc2626\">(T_souf)</text>\n\n    <!-- Air repris (haut droite -> échangeur -> rejet haut gauche) -->\n    <line x1=\"444\" y1=\"62\" x2=\"254\" y2=\"62\" stroke=\"#dc2626\" stroke-width=\"2.4\" marker-end=\"url(#ctArrR)\"/>\n    <text x=\"412\" y=\"54\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#991b1b\">Air Repris</text>\n    <text x=\"412\" y=\"75\" text-anchor=\"middle\" font-size=\"9\" fill=\"#991b1b\">(T_int)</text>\n\n    <line x1=\"182\" y1=\"62\" x2=\"18\" y2=\"62\" stroke=\"#64748b\" stroke-width=\"2.4\" marker-end=\"url(#ctArrB)\"/>\n    <text x=\"50\" y=\"54\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#475569\">Air Rejeté</text>\n\n    <!-- By-pass Free-cooling (en bas) -->\n    <path d=\"M 142 100 L 142 128 L 266 128 L 266 104\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"2\" stroke-dasharray=\"4,2\" marker-end=\"url(#ctArrG)\"/>\n    <text x=\"204\" y=\"125\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"bold\" fill=\"#166534\">By-pass (Free-Cooling été)</text>\n\n    <text x=\"230\" y=\"156\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\">P_sensible = q_m · c_p · ΔT  (Air : ρ·c_p ≈ 0,34 W·h/(m³·K) ≈ 1200 J/(m³·K))</text>\n  </svg>\n  <div class=\"svg-caption\">Hiver : by-pass fermé (récupération de chaleur). Été (si T_ext &lt; T_int) : by-pass ouvert = Free-Cooling gratuit !</div>\n</div>\n\n                      <p><strong>Chaleur sensible vs Chaleur latente (condensation / déshumidification) :</strong></p>\n                      <ul>\n                        <li><strong>Sensible ($q_m c_p \\Delta T$) :</strong> fait varier la température sèche $T$ (sans changement d'état).</li>\n                        <li><strong>Latente ($q_{m,\\text{eau}}\\cdot L_v$ avec $L_v \\approx 2500\\text{ kJ/kg}$) :</strong> correspond à l'évaporation ou la condensation de la vapeur d'eau sur une batterie froide ($T_{\\text{batterie}} < T_{\\text{rosée}}$).</li>\n                      </ul>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Oublier de convertir $q_v$ de $\\text{m}^3/\\text{h}$ en $\\text{m}^3/\\text{s}$</strong> (diviser par $3600$) quand on utilise $P = \\rho q_v c_p \\Delta T$ en unités SI ! (Ou utiliser directement $0{,}34 \\times q_v\\text{ [m}^3/\\text{h]} \\times \\Delta T$ pour l'air.)</li>\n                <li><strong>Oublier le Free-Cooling dans la régulation d'été :</strong> laisser le récupérateur actif quand $T_{\\text{ext}} < T_{\\text{int}}$ en demande de froid est un contre-sens énergétique !</li>\n                <li><strong>Confondre COP chaud et EER froid :</strong> pour une même machine thermodynamique, $\\text{COP}_{\\text{chaud}}$ est toujours plus grand de $+1$ que $\\text{EER}_{\\text{froid}}$.</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (CTA double-flux en hiver) :</strong> Une CTA assure un débit de $q_v = 5\\,000\\text{ m}^3/\\text{h}$ avec $T_{\\text{ext}} = 0\\,^\\circ\\text{C}$, $T_{\\text{int}} = 20\\,^\\circ\\text{C}$, et un échangeur d'efficacité $\\varepsilon = 80\\,\\%$. On souhaite souffler à $T_{\\text{souf}} = 22\\,^\\circ\\text{C}$. Calculer la température en sortie d'échangeur, la puissance récupérée et la puissance à fournir par la batterie chaude.</p>\n              <p><strong>1. Sortie d'échangeur :</strong> $T_{\\text{éch}} = 0 + 0{,}80 \\times (20 - 0) = \\mathbf{16{,}0\\,^\\circ\\text{C}}$.</p>\n              <p><strong>2. Puissance récupérée gratuitement :</strong> $P_{\\text{récup}} = 0{,}34 \\times 5\\,000 \\times (16 - 0) = 27\\,200\\text{ W} = \\mathbf{27{,}2\\text{ kW}}$.</p>\n              <p><strong>3. Appoint batterie chaude (de $16\\,^\\circ\\text{C}$ à $22\\,^\\circ\\text{C}$) :</strong>\n              $$P_{\\text{batt}} = 0{,}34 \\times 5\\,000 \\times (22 - 16) = \\mathbf{10{,}2\\text{ kW}}$$ (sans récupérateur, il aurait fallu $37{,}4\\text{ kW}$ !).</p>\n            "
    },
    {
      "id": "ener_f3",
      "shortTitle": "F3. Échangeurs & Convection",
      "title": "Fiche 3 — Échangeurs thermiques (DTLM, ε-NUT), Convection (Re, Pr, Nu) & Encrassement",
      "criticite": "Indispensable",
      "readTime": "14 min",
      "annales": "E2 2025 (Q26–Q33 dimensionnement échangeur DTLM, Nu, encrassement)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Bilan d'un échangeur adiabatique :</strong>\n                  $$\\Phi = \\dot{C}_c\\,(T_{ce} - T_{cs}) = \\dot{C}_f\\,(T_{fs} - T_{fe}) = \\mathbf{U \\cdot S \\cdot \\text{DTLM}}$$\n                  (avec débit de capacité thermique $\\dot{C} = q_m \\cdot c_p$ en $\\text{W/K}$).\n                </li>\n                <li><strong>Différence de Température Logarithmique Moyenne (DTLM) :</strong>\n                  $$\\mathbf{\\text{DTLM} = \\frac{\\Delta T_1 - \\Delta T_2}{\\ln(\\Delta T_1 / \\Delta T_2)}} \\quad (\\text{si } \\Delta T_1 = \\Delta T_2,\\; \\text{DTLM} = \\Delta T_1\\text{ !})$$\n                  En <strong>contre-courant</strong> : $\\Delta T_1 = T_{ce} - T_{fs}$ et $\\Delta T_2 = T_{cs} - T_{fe}$. En <strong>co-courant</strong> : $\\Delta T_1 = T_{ce} - T_{fe}$ et $\\Delta T_2 = T_{cs} - T_{fs}$.\n                </li>\n                <li><strong>Méthode $\\varepsilon$-NUT (quand les températures de sortie sont inconnues !) :</strong>\n                  $$\\text{NUT} = \\frac{U\\cdot S}{\\dot{C}_{\\min}} \\quad ; \\quad C_r = \\frac{\\dot{C}_{\\min}}{\\dot{C}_{\\max}} \\quad ; \\quad \\Phi = \\varepsilon\\cdot\\dot{C}_{\\min}\\cdot(T_{ce} - T_{fe})$$\n                </li>\n                <li><strong>Coefficient global $U$ avec encrassement $R_f$ et convection (Nusselt) :</strong>\n                  $$\\frac{1}{U} = \\frac{1}{h_1} + \\frac{e}{\\lambda} + \\frac{1}{h_2} + R_{f,1} + R_{f,2} \\qquad\\text{et}\\qquad \\mathbf{h = \\frac{\\text{Nu}\\cdot\\lambda_{\\text{fluide}}}{D_h}}$$\n                </li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Profils de température contre-courant et chaînes de résistances",
          "html": "\n                      <p>Dans un échangeur (comme l'échangeur à plaques de l'E2 2025), le fluide chaud cède sa chaleur au fluide froid à travers une paroi mince métallique. La méthode <strong>DTLM</strong> sert au <em>dimensionnement</em> (trouver $S$ connaissant les 4 températures), tandis que la méthode <strong>$\\varepsilon$-NUT</strong> sert à la <em>simulation</em> (trouver $T_{cs}, T_{fs}$ connaissant $S$) :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 175\" width=\"440\" height=\"168\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"exArrR\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#dc2626\"/></marker>\n      <marker id=\"exArrB\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <!-- Gauche : Profils T(x) Contre-courant -->\n    <rect x=\"6\" y=\"8\" width=\"234\" height=\"158\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"123\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">Échangeur Contre-Courant (T vs x)</text>\n    <line x1=\"34\" y1=\"138\" x2=\"220\" y2=\"138\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <line x1=\"34\" y1=\"138\" x2=\"34\" y2=\"38\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <!-- Fluide chaud (de gauche à droite) -->\n    <path d=\"M 42 48 Q 128 60 212 90\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.6\" marker-end=\"url(#exArrR)\"/>\n    <text x=\"44\" y=\"43\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#dc2626\">T_ce</text>\n    <text x=\"206\" y=\"85\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#dc2626\">T_cs</text>\n    <!-- Fluide froid (de droite à gauche) -->\n    <path d=\"M 212 126 Q 128 106 42 74\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.6\" marker-end=\"url(#exArrB)\"/>\n    <text x=\"204\" y=\"135\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#2563eb\">T_fe</text>\n    <text x=\"42\" y=\"88\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#2563eb\">T_fs</text>\n    <!-- Écarts dT1 et dT2 -->\n    <line x1=\"42\" y1=\"50\" x2=\"42\" y2=\"72\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <text x=\"50\" y=\"65\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#16a34a\">ΔT₁</text>\n    <line x1=\"212\" y1=\"92\" x2=\"212\" y2=\"124\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <text x=\"190\" y=\"112\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#16a34a\">ΔT₂</text>\n    <text x=\"123\" y=\"156\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">T_fs peut dépasser T_cs ! (plus efficace)</text>\n\n    <!-- Droite : Formules DTLM & U -->\n    <rect x=\"248\" y=\"8\" width=\"206\" height=\"158\" rx=\"8\" fill=\"rgba(22,163,74,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"351\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#166534\">Dimensionnement (E2 2025)</text>\n    <rect x=\"258\" y=\"34\" width=\"186\" height=\"32\" rx=\"5\" fill=\"#ffffff\" stroke=\"#2563eb\"/>\n    <text x=\"351\" y=\"54\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">Φ = U · S · DTLM</text>\n    <text x=\"351\" y=\"84\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\">DTLM = (ΔT₁ − ΔT₂) / ln(ΔT₁/ΔT₂)</text>\n    <line x1=\"262\" y1=\"96\" x2=\"440\" y2=\"96\" stroke=\"#cbd5e1\"/>\n    <text x=\"351\" y=\"112\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#b45309\">Coefficient global U (encrassement) :</text>\n    <text x=\"351\" y=\"132\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#334155\">1/U = 1/h₁ + e/λ + 1/h₂ + R_f</text>\n    <text x=\"351\" y=\"152\" text-anchor=\"middle\" font-size=\"9\" fill=\"#64748b\">h via Nusselt : Nu = h·D_h / λ = f(Re, Pr)</text>\n  </svg>\n  <div class=\"svg-caption\">Le contre-courant est la configuration la plus performante : la DTLM y est plus grande qu'en co-courant (et T_fs peut dépasser T_cs).</div>\n</div>\n\n                      <p><strong>Les 3 nombres adimensionnels de la convection forcée :</strong></p>\n                      <ul>\n                        <li><strong>Reynolds</strong> $\\text{Re} = \\dfrac{\\rho V D_h}{\\mu} = \\dfrac{V D_h}{\\nu}$ (régime laminaire $< 2300$, turbulent $> 4000$).</li>\n                        <li><strong>Prandtl</strong> $\\text{Pr} = \\dfrac{\\mu c_p}{\\lambda}$ (propriété du fluide : air $\\approx 0{,}7$, eau $\\approx 4\\text{ à }7$).</li>\n                        <li><strong>Nusselt</strong> $\\text{Nu} = \\dfrac{h D_h}{\\lambda} = f(\\text{Re}, \\text{Pr})$ (ex. Dittus-Boelter turbulent : $\\text{Nu} = 0{,}023\\,\\text{Re}^{0,8}\\text{Pr}^{n}$).</li>\n                      </ul>\n                      <p><em>Manipule le <strong>Labo 2 interactif (Échangeur Co-courant vs Contre-courant)</strong> pour voir les profils $T_c(x)$ et $T_f(x)$ et vérifier que $T_{fs}$ peut dépasser $T_{cs}$ en contre-courant !</em></p>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Confondre $\\Delta T_1, \\Delta T_2$ entre co-courant et contre-courant :</strong> ce sont TOUJOURS les pincements aux <strong>deux extrémités physiques</strong> (gauche et droite) de l'échangeur !</li>\n                <li><strong>Division par zéro dans la DTLM lorsque $\\dot{C}_c = \\dot{C}_f$ en contre-courant :</strong> alors $\\Delta T_1 = \\Delta T_2$, et la limite vaut simplement $\\text{DTLM} = \\Delta T_1$ !</li>\n                <li><strong>Oublier l'encrassement $R_f$ (en $\\text{m}^2\\cdot\\text{K/W}$) :</strong> avec le temps (tartre, boues), $R_f$ augmente $\\implies 1/U$ augmente $\\implies U$ diminue $\\implies$ il faut <strong>surdimensionner la surface $S$</strong> dès la conception !</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (type Q29–Q30 E2 2025) :</strong> Un échangeur à contre-courant transmet $\\Phi = 120\\text{ kW}$. Fluide chaud : $80\\,^\\circ\\text{C} \\to 50\\,^\\circ\\text{C}$. Fluide froid : $20\\,^\\circ\\text{C} \\to 65\\,^\\circ\\text{C}$. Sachant que $U = 2\\,500\\text{ W/(m}^2\\cdot\\text{K)}$, calculer la DTLM et la surface d'échange $S$.</p>\n              <p><strong>1. Pincements aux extrémités (contre-courant) :</strong><br>\n              • Extrémité 1 : $\\Delta T_1 = T_{ce} - T_{fs} = 80 - 65 = \\mathbf{15\\text{ K}}$<br>\n              • Extrémité 2 : $\\Delta T_2 = T_{cs} - T_{fe} = 50 - 20 = \\mathbf{30\\text{ K}}$.</p>\n              <p><strong>2. Calcul de la DTLM :</strong> $\\text{DTLM} = \\dfrac{30 - 15}{\\ln(30/15)} = \\dfrac{15}{\\ln 2} \\approx \\mathbf{21{,}64\\text{ K}}$ (bien compris entre $15$ et $30\\text{ K}$ !).</p>\n              <p><strong>3. Surface d'échange :</strong> $S = \\dfrac{\\Phi}{U\\cdot\\text{DTLM}} = \\dfrac{120\\,000}{2\\,500 \\times 21{,}64} \\approx \\mathbf{2{,}22\\text{ m}^2}$.</p>\n            "
    },
    {
      "id": "ener_f4",
      "shortTitle": "F4. Hydraulique en charge & Pompes",
      "title": "Fiche 4 — Hydraulique & Aéraulique en charge : Bernoulli, Pertes de charge, Pompes & Similitude",
      "criticite": "Indispensable",
      "readTime": "15 min",
      "annales": "E1 2022 (ventilateur), E1 2025 (Q11–13 pompe Prémix), E2 2026 (réseau en charge)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Continuité (conservation du débit) :</strong> $Q_v = S\\cdot V = \\dfrac{\\pi D^2}{4}\\cdot V \\implies V = \\dfrac{4 Q_v}{\\pi D^2}$ (vitesse eau usuelle : $0{,}5\\text{ à }2\\text{ m/s}$).</li>\n                <li><strong>Bernoulli généralisé (en hauteur $\\text{mCE}$) entre 1 et 2 avec pompe $H_{mt}$ :</strong>\n                  $$\\frac{P_1}{\\rho g} + z_1 + \\frac{V_1^2}{2g} + H_{mt} = \\frac{P_2}{\\rho g} + z_2 + \\frac{V_2^2}{2g} + \\Delta H_{1\\to 2}$$\n                </li>\n                <li><strong>Pertes de charge (linéaires Darcy-Weisbach + singulières) :</strong>\n                  $$\\Delta H_{\\text{lin}} = \\lambda\\cdot\\frac{L}{D}\\cdot\\frac{V^2}{2g} \\quad [\\text{mCE}] \\qquad ; \\qquad \\Delta H_{\\text{sing}} = \\zeta\\cdot\\frac{V^2}{2g} \\quad [\\text{mCE}]$$\n                  (en Pascals : multiplier par $\\rho g \\implies \\Delta P = (\\lambda\\frac{L}{D} + \\sum\\zeta)\\cdot\\frac{1}{2}\\rho V^2$ ; $\\lambda$ lu sur Moody selon $\\text{Re}$ et $\\varepsilon/D$, ou $\\lambda = 64/\\text{Re}$ en laminaire !).\n                </li>\n                <li><strong>Puissances pompe & Lois de similitude (vitesse $N$) :</strong>\n                  $$P_{\\text{hyd}} = \\rho\\,g\\,Q_v\\,H_{mt} = Q_v\\,\\Delta P \\quad ; \\quad P_{\\text{élec}} = \\frac{P_{\\text{hyd}}}{\\eta_{\\text{tot}}} \\qquad\\text{et}\\qquad \\mathbf{\\frac{Q_2}{Q_1} = \\frac{N_2}{N_1},\\quad \\frac{H_2}{H_1} = \\left(\\frac{N_2}{N_1}\\right)^2,\\quad \\frac{P_2}{P_1} = \\left(\\frac{N_2}{N_1}\\right)^3}$$\n                </li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Courbe pompe, courbe réseau & intérêt du variateur (similitude)",
          "html": "\n                      <p>Une pompe ne « choisit » pas son débit toute seule : le débit réel qui s'établit est l'<strong>intersection</strong> entre ce que la pompe peut pousser (courbe décroissante) et ce que le réseau résiste ($H_{\\text{réseau}} = H_g + k Q^2$, courbe parabolique croissante) :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 170\" width=\"440\" height=\"162\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Point de fonctionnement Pompe / Réseau -->\n    <rect x=\"6\" y=\"8\" width=\"224\" height=\"154\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"118\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">Point de fonctionnement (H, Q)</text>\n    <line x1=\"34\" y1=\"138\" x2=\"216\" y2=\"138\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <line x1=\"34\" y1=\"138\" x2=\"34\" y2=\"36\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <text x=\"218\" y=\"142\" font-size=\"9.5\" fill=\"#64748b\">Q</text>\n    <text x=\"16\" y=\"42\" font-size=\"9.5\" fill=\"#64748b\">H</text>\n    <!-- Courbe pompe N0 -->\n    <path d=\"M 34 52 Q 125 54 202 132\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n    <text x=\"86\" y=\"49\" font-size=\"9\" font-weight=\"bold\" fill=\"#2563eb\">Pompe (N₀)</text>\n    <!-- Courbe réseau Hg + kQ² -->\n    <path d=\"M 34 110 Q 120 108 196 42\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.4\"/>\n    <text x=\"192\" y=\"38\" text-anchor=\"end\" font-size=\"9\" font-weight=\"bold\" fill=\"#dc2626\">Réseau H_g+kQ²</text>\n    <!-- Point M -->\n    <circle cx=\"144\" cy=\"83\" r=\"5\" fill=\"#16a34a\"/>\n    <text x=\"152\" y=\"87\" font-size=\"10\" font-weight=\"bold\" fill=\"#166534\">M (Q, H)</text>\n    <text x=\"38\" y=\"106\" font-size=\"8.5\" font-weight=\"bold\" fill=\"#dc2626\">H_g</text>\n    <text x=\"118\" y=\"155\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#0f172a\">P_hyd = ρ·g·Q·H_mt  •  P_élec = P_hyd / η</text>\n\n    <!-- Droite : Bernoulli & Similitude -->\n    <rect x=\"238\" y=\"8\" width=\"216\" height=\"154\" rx=\"8\" fill=\"rgba(22,163,74,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"346\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#166534\">Bernoulli &amp; Lois de Similitude</text>\n    <text x=\"248\" y=\"48\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">Bernoulli (en mCE) entre 1 et 2 :</text>\n    <text x=\"346\" y=\"66\" text-anchor=\"middle\" font-size=\"10.2\" font-weight=\"bold\" fill=\"#2563eb\">H_1 + H_mt = H_2 + ΔH_tot</text>\n    <text x=\"346\" y=\"82\" text-anchor=\"middle\" font-size=\"9\" fill=\"#64748b\">avec H = P/(ρg) + z + V²/(2g)</text>\n    <line x1=\"250\" y1=\"92\" x2=\"442\" y2=\"92\" stroke=\"#cbd5e1\"/>\n    <text x=\"248\" y=\"108\" font-size=\"10\" font-weight=\"bold\" fill=\"#b45309\">Lois de similitude (variateur N) :</text>\n    <text x=\"254\" y=\"126\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#166534\">• Q ∝ N  (puissance 1)</text>\n    <text x=\"254\" y=\"141\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#2563eb\">• H ∝ N² (puissance 2)</text>\n    <text x=\"254\" y=\"156\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">• P ∝ N³ (puissance 3 !)</text>\n  </svg>\n  <div class=\"svg-caption\">Le point de fonctionnement est l'intersection courbe pompe / courbe réseau. Baisser N de 20 % divise la puissance par 2 (0,8³ = 0,51) !</div>\n</div>\n\n                      <p><strong>Condition de non-cavitation (NPSH) :</strong> pour éviter que l'eau ne se vaporise à l'aspiration (détruisant la roue de la pompe), il faut toujours $\\mathbf{\\text{NPSH}_{\\text{disponible}} > \\text{NPSH}_{\\text{requis}} + 0{,}5\\text{ m}}$.</p>\n                      <p><em>Teste immédiatement le <strong>Labo 1 interactif (Point de fonctionnement Pompe / Réseau)</strong> pour comparer le réglage par vannage vs par variateur de vitesse !</em></p>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Oublier le facteur $1/2$ ou $g$</strong> dans la pression dynamique $\\frac{1}{2}\\rho V^2$ [$\\text{Pa}$] vs hauteur dynamique $\\frac{V^2}{2g}$ [$\\text{mCE}$].</li>\n                <li><strong>Utiliser les lois de similitude ($H \\propto N^2$) sur un réseau ayant une hauteur géométrique $H_g \\neq 0$ :</strong> la parabole de similitude passe par $(0, 0)$, pas par $(0, H_g)$ ! Si $H_g > 0$, la baisse de débit est plus rapide que $N_2/N_1$ (vérifie-le dans le Labo 1 !).</li>\n                <li><strong>Oublier de convertir $Q_v$ en $\\text{m}^3/\\text{s}$</strong> dans $P_{\\text{hyd}} = \\rho g Q_v H_{mt}$ (en $\\text{m}^3/\\text{h}$, on divise par $3600$ !).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (type E1 2025 — Pompe de transfert) :</strong> Une pompe relève de l'eau ($\\rho = 1000\\text{ kg/m}^3$) à $Q_v = 36\\text{ m}^3/\\text{h}$ sur un dénivelé $H_g = 12\\text{ m}$ à travers $L = 100\\text{ m}$ de tuyau $D = 100\\text{ mm}$ ($\\lambda = 0{,}022$, singulières $\\sum\\zeta = 4{,}0$). Calculer $V$, $\\Delta H_{\\text{tot}}$, $H_{mt}$ et la puissance électrique absorbée ($\\eta_{\\text{tot}} = 65\\,\\%$).</p>\n              <p><strong>1. Débit SI & Vitesse :</strong> $Q_v = 36 / 3600 = 0{,}010\\text{ m}^3/\\text{s}$ et $S = \\dfrac{\\pi \\times 0{,}10^2}{4} = 7{,}854\\times 10^{-3}\\text{ m}^2 \\implies V = \\dfrac{0{,}010}{7{,}854\\times 10^{-3}} = \\mathbf{1{,}273\\text{ m/s}}$.</p>\n              <p><strong>2. Pertes de charge totales :</strong>\n              $$\\Delta H_{\\text{tot}} = \\left(\\lambda\\frac{L}{D} + \\sum\\zeta\\right)\\frac{V^2}{2g} = \\left(0{,}022\\times\\frac{100}{0{,}10} + 4{,}0\\right)\\frac{1{,}273^2}{2\\times 9{,}81} = 26 \\times 0{,}0826 = \\mathbf{2{,}15\\text{ mCE}}$$</p>\n              <p><strong>3. HMT & Puissance :</strong> $H_{mt} = H_g + \\Delta H_{\\text{tot}} = 12 + 2{,}15 = \\mathbf{14{,}15\\text{ mCE}}$, d'où $P_{\\text{hyd}} = 1000 \\times 9{,}81 \\times 0{,}010 \\times 14{,}15 = 1\\,388\\text{ W}$ et $P_{\\text{élec}} = \\dfrac{1\\,388}{0{,}65} = \\mathbf{2\\,135\\text{ W} \\approx 2{,}14\\text{ kW}}$.</p>\n            "
    },
    {
      "id": "ener_f5",
      "shortTitle": "F5. Surface libre (Manning)",
      "title": "Fiche 5 — Hydraulique à surface libre : Manning-Strickler & Rayon hydraulique",
      "criticite": "Fréquent",
      "readTime": "11 min",
      "annales": "E2 2026 (collecteur eaux usées, Manning-Strickler, taux de remplissage)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Écoulement à surface libre (gravitaire) :</strong> le fluide (eaux usées, eaux pluviales, canal) est à la pression atmosphérique et s'écoule uniquement grâce à la <strong>pente $I$</strong> (en $\\text{m/m}$, ex. $0{,}5\\,\\% \\implies I = 0{,}005$).</li>\n                <li><strong>Rayon hydraulique $R_h$ (en mètres) :</strong>\n                  $$\\mathbf{R_h = \\frac{S_m}{P_m}} = \\frac{\\text{Section mouillée [m}^2]}{\\text{Périmètre mouillé [m]}}$$\n                  (Pour une conduite circulaire <strong>pleine OU à demi-remplie</strong> : $\\mathbf{R_h = D / 4}$ ! Pour un canal rectangulaire $b \\times h$ : $R_h = \\dfrac{bh}{b + 2h}$.)\n                </li>\n                <li><strong>Formule de Manning-Strickler (vitesse et débit) :</strong>\n                  $$\\mathbf{V = K_s \\cdot R_h^{2/3} \\cdot I^{1/2}} \\quad [\\text{m/s}] \\qquad\\text{et}\\qquad \\mathbf{Q = S_m \\cdot V = K_s \\cdot S_m \\cdot R_h^{2/3} \\cdot I^{1/2}} \\quad [\\text{m}^3/\\text{s}]$$\n                  (Coefficient de Strickler $K_s$ : PVC/PEHD lisse $\\approx 90\\text{–}100$, béton lisse $\\approx 70\\text{–}80$, terre $\\approx 30$.)\n                </li>\n                <li><strong>Condition d'autocurage (assainissement) :</strong> $V \\ge 0{,}6\\text{ à }0{,}7\\text{ m/s}$ (pour éviter le dépôt de sédiments) et $V \\le 4\\text{ m/s}$ (pour éviter l'abrasion).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Visualiser S_m, P_m et le calcul à surface libre (E2 2026)",
          "html": "\n                      <p>C'est un grand classique des réseaux d'assainissement et d'eaux pluviales (tombé dans l'E2 2026) : contrairement à un tuyau sous pression, l'eau ne remplit qu'une fraction de la conduite (taux de remplissage $h/D$, souvent limité à $70\\text{–}80\\,\\%$ pour laisser de l'air au-dessus) :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 155\" width=\"440\" height=\"148\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Canalisation circulaire partiellement remplie -->\n    <rect x=\"6\" y=\"8\" width=\"208\" height=\"138\" rx=\"8\" fill=\"rgba(2,132,199,0.05)\" stroke=\"#cbd5e1\"/>\n    <text x=\"110\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#0284c7\">Canalisation à surface libre</text>\n    <!-- Cercle tuyau -->\n    <circle cx=\"96\" cy=\"84\" r=\"44\" fill=\"#ffffff\" stroke=\"#475569\" stroke-width=\"2.2\"/>\n    <!-- Eau (remplissage ~65%) -->\n    <path d=\"M 55 70 L 137 70 A 44 44 0 1 1 55 70 Z\" fill=\"rgba(2,132,199,0.26)\" stroke=\"#0284c7\" stroke-width=\"2\"/>\n    <!-- Périmètre mouillé surligné en rouge -->\n    <path d=\"M 55 70 A 44 44 0 1 0 137 70\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"3.2\"/>\n    <text x=\"96\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#0369a1\">S_m (eau)</text>\n    <text x=\"174\" y=\"76\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#0284c7\">Surface</text>\n    <text x=\"174\" y=\"89\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#0284c7\">libre (P_atm)</text>\n    <text x=\"110\" y=\"140\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#dc2626\">Arc rouge = Périmètre mouillé P_m</text>\n\n    <!-- Droite : Formules Manning-Strickler -->\n    <rect x=\"222\" y=\"8\" width=\"232\" height=\"138\" rx=\"8\" fill=\"rgba(22,163,74,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"338\" y=\"26\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#166534\">Formule de Manning-Strickler (E2 2026)</text>\n    <rect x=\"234\" y=\"36\" width=\"208\" height=\"32\" rx=\"5\" fill=\"#ffffff\" stroke=\"#16a34a\" stroke-width=\"1.8\"/>\n    <text x=\"338\" y=\"56\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#166534\">V = K_s · R_h^(2/3) · I^(1/2)</text>\n    <text x=\"236\" y=\"86\" font-size=\"10.2\" fill=\"#334155\">• Rayon hydraulique : <tspan font-weight=\"bold\" fill=\"#2563eb\">R_h = S_m / P_m</tspan></text>\n    <text x=\"236\" y=\"104\" font-size=\"10.2\" fill=\"#334155\">• À pleine section (ou demi-plein) : <tspan font-weight=\"bold\" fill=\"#0f172a\">R_h = D / 4</tspan></text>\n    <text x=\"236\" y=\"122\" font-size=\"10.2\" fill=\"#334155\">• Débit : <tspan font-weight=\"bold\" fill=\"#166534\">Q = S_m · V</tspan>  (pente I en m/m !)</text>\n    <text x=\"236\" y=\"138\" font-size=\"9.2\" fill=\"#dc2626\">Ex. pente 0,5 % ⇒ I = 0,005 m/m</text>\n  </svg>\n  <div class=\"svg-caption\">À surface libre (eaux usées / pluviales), le périmètre mouillé P_m ne compte QUE la paroi en contact avec l'eau (jamais la surface libre air/eau !).</div>\n</div>\n\n                      <p><strong>Curiosité physique classique :</strong> dans un tuyau circulaire, le débit maximal n'est pas atteint à $100\\,\\%$ de remplissage, mais autour de <strong>$h/D \\approx 94\\,\\%$</strong> (car fermer la toute dernière partie du sommet ajoute beaucoup de frottement $P_m$ pour très peu de surface $S_m$ supplémentaire !).</p>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Inclure la largeur de la surface libre (air/eau) dans le périmètre mouillé $P_m$ :</strong> FAUX ! L'air ne frotte quasiment pas ; $P_m$ ne compte que les <strong>parois solides</strong> touchées par l'eau.</li>\n                <li><strong>Mettre la pente $I$ en pourcentage (ex. $0{,}5$) au lieu de $\\text{m/m}$ ($0{,}005$) :</strong> erreur d'un facteur $10$ sur $I^{1/2}$ !</li>\n                <li><strong>Confondre le rayon hydraulique $R_h = D/4$ et le rayon géométrique $R = D/2$ :</strong> en pleine section, $R_h = \\dfrac{\\pi D^2/4}{\\pi D} = \\mathbf{D/4}$ (la moitié du rayon géométrique !).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (type E2 2026 — Collecteur eaux pluviales) :</strong> Une canalisation circulaire en béton ($K_s = 75\\text{ m}^{1/3}\\cdot\\text{s}^{-1}$) de diamètre $D = 600\\text{ mm}$ est posée avec une pente $I = 0{,}4\\,\\%$ ($0{,}004\\text{ m/m}$). Calculer la vitesse $V_{PS}$ et le débit $Q_{PS}$ à pleine section, puis vérifier l'autocurage.</p>\n              <p><strong>1. Géométrie à pleine section ($D = 0{,}60\\text{ m}$) :</strong><br>\n              • $S_{PS} = \\dfrac{\\pi D^2}{4} = \\dfrac{\\pi \\times 0{,}60^2}{4} = \\mathbf{0{,}2827\\text{ m}^2}$<br>\n              • $R_h = \\dfrac{D}{4} = \\dfrac{0{,}60}{4} = \\mathbf{0{,}15\\text{ m}}$.</p>\n              <p><strong>2. Vitesse de Manning-Strickler :</strong>\n              $$V_{PS} = 75 \\times 0{,}15^{2/3} \\times 0{,}004^{1/2} = 75 \\times 0{,}2823 \\times 0{,}06325 \\approx \\mathbf{1{,}34\\text{ m/s}}$$ (supérieur à $0{,}7\\text{ m/s}$ $\\implies$ autocurage validé !).</p>\n              <p><strong>3. Débit à pleine section :</strong> $Q_{PS} = S_{PS}\\cdot V_{PS} = 0{,}2827 \\times 1{,}34 \\approx \\mathbf{0{,}379\\text{ m}^3/\\text{s}} = \\mathbf{379\\text{ L/s}}$.</p>\n            "
    },
    {
      "id": "ener_f6",
      "shortTitle": "F6. Acoustique & Piège à son",
      "title": "Fiche 6 — Acoustique du bâtiment & aéraulique : Lw/Lp, Sabine, Courbes NR & Silencieux",
      "criticite": "Fréquent",
      "readTime": "12 min",
      "annales": "E2 2025 (Q38–Q44 acoustique salle, Sabine, courbes NR, piège à son)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Puissance acoustique $L_w$ vs Pression acoustique $L_p$ (dB) :</strong>\n                  <ul>\n                    <li><strong>$L_w$ :</strong> bruit intrinsèque émis par la machine (indépendant de la pièce).</li>\n                    <li><strong>$L_p$ :</strong> niveau sonore perçu à l'oreille à la distance $r$ dans un local donné.</li>\n                  </ul>\n                </li>\n                <li><strong>Formule de Sabine (temps de réverbération $TR_{60}$ et constante de salle $R$) :</strong>\n                  $$A = \\sum \\alpha_i S_i \\quad [\\text{m}^2] \\quad ; \\quad \\mathbf{TR_{60} = 0{,}16\\cdot\\frac{V}{A}} \\quad [\\text{s}] \\quad ; \\quad \\mathbf{R = \\frac{A}{1 - \\bar{\\alpha}}} \\quad \\left(\\text{avec } \\bar{\\alpha} = \\frac{A}{S_{\\text{tot}}}\\right)$$\n                </li>\n                <li><strong>Passage de $L_w$ à $L_p$ dans un local (champ direct + champ réverbéré) :</strong>\n                  $$\\mathbf{L_p = L_w + 10\\,\\log_{10}\\!\\left(\\frac{Q}{4\\pi\\,r^2} + \\frac{4}{R}\\right)}$$\n                  ($Q$ = facteur de directivité : $1$ pleine sphère, $2$ sur mur/plafond, $4$ en arête, $8$ en coin).\n                </li>\n                <li><strong>Dimensionnement d'un piège à son (E2 2025) :</strong> on calcule $L_p$ <strong>par bande d'octave</strong> ($63$ à $4000\\text{ Hz}$), on compare à la courbe limite <strong>NR</strong> (ex. NR 30) $\\implies$ l'atténuation minimale requise du piège à son vaut $\\Delta L_{\\text{req}}(f) = L_p(f) - \\text{NR}(f)$.</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Suivre le bruit de la CTA jusqu'à l'occupant (E2 2025)",
          "html": "\n                      <p>Dans un bâtiment tertiaire (auditorium, salle de classe, bureaux — sujet E2 2025 Q38–44), on vérifie toujours que le bruit de la ventilation reste sous la courbe <strong>NR</strong> (Noise Rating) imposée par le cahier des charges :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 155\" width=\"440\" height=\"148\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"acArrB\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">Chaîne Acoustique Aéraulique : de la Source (Lw) à l'Oreille (Lp) — E2 2025</text>\n\n    <!-- 1. Source Lw -->\n    <rect x=\"10\" y=\"34\" width=\"96\" height=\"58\" rx=\"7\" fill=\"rgba(220,38,38,0.12)\" stroke=\"#dc2626\" stroke-width=\"1.8\"/>\n    <text x=\"58\" y=\"54\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">1. Source</text>\n    <text x=\"58\" y=\"70\" text-anchor=\"middle\" font-size=\"10\" fill=\"#991b1b\">Puissance Lw</text>\n    <text x=\"58\" y=\"83\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#64748b\">(CTA / ventil.)</text>\n\n    <line x1=\"106\" y1=\"63\" x2=\"128\" y2=\"63\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#acArrB)\"/>\n\n    <!-- 2. Réseau + Piège à son -->\n    <rect x=\"132\" y=\"34\" width=\"128\" height=\"58\" rx=\"7\" fill=\"rgba(245,158,11,0.12)\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n    <text x=\"196\" y=\"53\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#b45309\">2. Atténuations (−)</text>\n    <text x=\"196\" y=\"69\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#92400e\">Gaines, coudes, piquages</text>\n    <text x=\"196\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#16a34a\">+ Piège à son (PAS)</text>\n\n    <line x1=\"260\" y1=\"63\" x2=\"282\" y2=\"63\" stroke=\"#2563eb\" stroke-width=\"2.2\" marker-end=\"url(#acArrB)\"/>\n\n    <!-- 3. Local (Sabine) -->\n    <rect x=\"286\" y=\"34\" width=\"164\" height=\"58\" rx=\"7\" fill=\"rgba(37,99,235,0.10)\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <text x=\"368\" y=\"53\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#1e3a8a\">3. Local (Pression Lp)</text>\n    <text x=\"368\" y=\"69\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#334155\">Champ direct + réverbéré</text>\n    <text x=\"368\" y=\"83\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#2563eb\">Vérifier Lp ≤ Courbe NR !</text>\n\n    <!-- Formules bas -->\n    <text x=\"230\" y=\"114\" text-anchor=\"middle\" font-size=\"10.8\" font-weight=\"bold\" fill=\"#0f172a\">Sabine :  TR₆₀ = 0,16 · V / A   •   A = Σ(α_i · S_i)   •   R = A / (1 − ᾱ)</text>\n    <text x=\"230\" y=\"136\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#2563eb\">L_p = L_w,bouche + 10·log₁₀( Q / (4π·r²) + 4 / R )   (par bande d'octave !)</text>\n  </svg>\n  <div class=\"svg-caption\">Toujours distinguer Lw (puissance intrinsèque de la machine) et Lp (pression perçue à distance r dans une salle de constante R).</div>\n</div>\n\n                      <p><strong>Deux réflexes rapides en acoustique :</strong></p>\n                      <ul>\n                        <li><strong>En champ libre (extérieur, pas de murs $\\implies R \\to \\infty$) :</strong> doubler la distance $r$ fait baisser $L_p$ de $\\mathbf{-6\\text{ dB}}$ ($10\\log_{10}(1/4) = -6$).</li>\n                        <li><strong>Bruit de régénération d'un piège à son :</strong> si l'air passe trop vite entre les baffles du silencieux, le silencieux génère lui-même un bruit $L_{w,\\text{rég}}$ qui s'additionne logarithmiquement au bruit résiduel !</li>\n                      </ul>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Confondre $A$ (aire d'absorption équivalente) et $R = A/(1-\\bar{\\alpha})$ (constante de salle) :</strong> si la salle est très absorbante ($\\bar{\\alpha}$ élevé), $R$ est nettement plus grand que $A$ !</li>\n                <li><strong>Soustraire les décibels globalement au lieu de travailler bande d'octave par bande d'octave :</strong> un piège à son atténue très bien les médiums/aigus ($500\\text{–}2000\\text{ Hz}$), beaucoup moins les graves ($63\\text{–}125\\text{ Hz}$), qui sont souvent la bande critique !</li>\n                <li><strong>Additionner linéairement $L_p$ de 2 bouches de soufflage :</strong> 2 bouches identiques ajoutent $\\mathbf{+3\\text{ dB}}$ ($+10\\log_{10}(n)$ pour $n$ bouches).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (type Q40–Q42 E2 2025) :</strong> Une salle de volume $V = 400\\text{ m}^3$ et surface totale $S_{\\text{tot}} = 350\\text{ m}^2$ a une aire d'absorption équivalente $A = 70\\text{ m}^2$ à $500\\text{ Hz}$. Une bouche au plafond ($Q = 2$) émet $L_w = 55\\text{ dB}$ à $r = 3\\text{ m}$ d'un auditeur. Calculer $TR_{60}$, $R$ et $L_p$.</p>\n              <p><strong>1. Temps de réverbération (Sabine) :</strong> $TR_{60} = 0{,}16 \\times \\dfrac{400}{70} \\approx \\mathbf{0{,}91\\text{ s}}$.</p>\n              <p><strong>2. Constante de salle $R$ :</strong> $\\bar{\\alpha} = \\dfrac{70}{350} = 0{,}20 \\implies R = \\dfrac{70}{1 - 0{,}20} = \\mathbf{87{,}5\\text{ m}^2}$.</p>\n              <p><strong>3. Niveau de pression $L_p$ à $r = 3\\text{ m}$ :</strong>\n              $$L_p = 55 + 10\\log_{10}\\!\\left(\\frac{2}{4\\pi \\times 3^2} + \\frac{4}{87{,}5}\\right) = 55 + 10\\log_{10}(0{,}0177 + 0{,}0457) = 55 - 12{,}0 = \\mathbf{43{,}0\\text{ dB}}$$</p>\n            "
    },
    {
      "id": "ener_f7",
      "shortTitle": "F7. Psychrométrie & Cycles PAC",
      "title": "Fiche 7 — Air humide (Psychrométrie) & Cycles frigorifiques / PAC (Diagramme log P–h)",
      "criticite": "Indispensable",
      "readTime": "14 min",
      "annales": "E2 2022–2026 (Traitement d'air CTA, déshumidification, PAC & groupes froids)",
      "essentials": `
        <ul style="margin:0;padding-left:18px;">
          <li><strong>Diagramme psychrométrique (Air humide) :</strong>
            <ul>
              <li><strong>Chauffage / Refroidissement sensible</strong> (sans condensation) : déplacement <strong>horizontal</strong> ($r = \\text{cte}$).</li>
              <li><strong>Refroidissement avec déshumidification :</strong> on refroidit jusqu'à la courbe de saturation ($\\varphi = 100\\,\\%$, <strong>point de rosée $T_r$</strong>), puis on descend le long de la courbe ($r$ diminue $\\implies$ condensation d'eau $q_{m,\\text{cond}} = q_{m,\\text{as}}\\cdot\\Delta r$).</li>
              <li><strong>Mélange adiabatique de 2 airs (1 et 2) :</strong> le point mélange $M$ est sur le segment $[1, 2]$ au barycentre des débits massiques ($h_M = \\frac{q_{m1} h_1 + q_{m2} h_2}{q_{m1} + q_{m2}}$ et idem pour $r_M$).</li>
            </ul>
          </li>
          <li><strong>Cycle frigorifique / PAC sur diagramme $\\log P$–$h$ (4 transformations) :</strong>
            <ol style="margin:4px 0;">
              <li><strong>1 $\\to$ 2 (Compresseur) :</strong> compression (travail $w = h_2 - h_1$, rendement isentropique $\\eta_{is} = \\dfrac{h_{2,is} - h_1}{h_2 - h_1}$).</li>
              <li><strong>2 $\\to$ 3 (Condenseur, HP cte) :</strong> désurchauffe + condensation + <strong>sous-refroidissement</strong> ($q_c = h_2 - h_3$).</li>
              <li><strong>3 $\\to$ 4 (Détendeur) :</strong> détente <strong>isenthalpique</strong> ($h_4 = h_3$, droite verticale !).</li>
              <li><strong>4 $\\to$ 1 (Évaporateur, BP cte) :</strong> évaporation + <strong>surchauffe</strong> ($q_f = h_1 - h_4$).</li>
            </ol>
          </li>
          <li><strong>Performances sur enthalpies :</strong> $\\mathbf{\\text{COP}_{\\text{chaud}} = \\dfrac{h_2 - h_3}{h_2 - h_1}}$ &nbsp;|&nbsp; $\\mathbf{\\text{EER}_{\\text{froid}} = \\dfrac{h_1 - h_4}{h_2 - h_1}}$.</li>
        </ul>
      `,
      "sections": [
        {
          "heading": "1. Lire un cycle frigorifique sur le diagramme enthalpique log P–h",
          "html": `
            <div class="svg-figure">
              <svg viewBox="0 0 460 165" width="440" height="158" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <marker id="frArr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
                </defs>
                <!-- Gauche : Diagramme log P - h -->
                <rect x="6" y="8" width="234" height="148" rx="8" fill="rgba(37,99,235,0.04)" stroke="#cbd5e1"/>
                <text x="123" y="24" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#2563eb">Cycle PAC / Froid (log P – h)</text>
                <!-- Cloche de saturation -->
                <path d="M 46 138 Q 108 32 186 138" fill="none" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="4,3"/>
                <!-- Cycle 1-2-3-4 -->
                <!-- 4 -> 1 Evap (bas) -->
                <line x1="78" y1="122" x2="188" y2="122" stroke="#0284c7" stroke-width="2.6" marker-end="url(#frArr)"/>
                <!-- 1 -> 2 Compresseur -->
                <line x1="188" y1="122" x2="218" y2="56" stroke="#d97706" stroke-width="2.6" marker-end="url(#frArr)"/>
                <!-- 2 -> 3 Condenseur (haut) -->
                <line x1="218" y1="56" x2="78" y2="56" stroke="#dc2626" stroke-width="2.6" marker-end="url(#frArr)"/>
                <!-- 3 -> 4 Detendeur (vertical isenthalpique) -->
                <line x1="78" y1="56" x2="78" y2="122" stroke="#16a34a" stroke-width="2.6" marker-end="url(#frArr)"/>
                <!-- Points 1,2,3,4 -->
                <text x="194" y="132" font-size="10" font-weight="bold" fill="#0f172a">1</text>
                <text x="222" y="54" font-size="10" font-weight="bold" fill="#0f172a">2</text>
                <text x="68" y="54" font-size="10" font-weight="bold" fill="#0f172a">3</text>
                <text x="68" y="132" font-size="10" font-weight="bold" fill="#0f172a">4</text>
                <text x="148" y="49" text-anchor="middle" font-size="9" font-weight="bold" fill="#dc2626">Condenseur (HP)</text>
                <text x="134" y="135" text-anchor="middle" font-size="9" font-weight="bold" fill="#0284c7">Évaporateur (BP)</text>
                <text x="54" y="92" text-anchor="middle" font-size="8.5" font-weight="bold" fill="#166534">h₃=h₄</text>

                <!-- Droite : Surchauffe & Sous-refroidissement -->
                <rect x="248" y="8" width="206" height="148" rx="8" fill="rgba(22,163,74,0.04)" stroke="#cbd5e1"/>
                <text x="351" y="25" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#166534">Pourquoi ces 2 sécurités ?</text>
                <text x="258" y="48" font-size="10" font-weight="bold" fill="#d97706">• Surchauffe (point 1 à droite) :</text>
                <text x="264" y="63" font-size="9.2" fill="#334155">Garantit 100 % vapeur à l'aspiration</text>
                <text x="264" y="76" font-size="9.2" fill="#dc2626">(évite le coup de liquide au comp. !)</text>
                <text x="258" y="100" font-size="10" font-weight="bold" fill="#2563eb">• Sous-refroidissement (point 3) :</text>
                <text x="264" y="115" font-size="9.2" fill="#334155">Garantit 100 % liquide au détendeur</text>
                <text x="264" y="128" font-size="9.2" fill="#166534">(augmente l'EER et la puissance froid)</text>
                <text x="351" y="148" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0f172a">COP = (h₂−h₃)/(h₂−h₁) • Carnot = T_c/(T_c−T_f)</text>
              </svg>
              <div class="svg-caption">Le diagramme log P–h donne instantanément les puissances frigorifique, calorifique et mécanique par simple soustraction d'enthalpies !</div>
            </div>
          `
        }
      ],
      "traps": `
        <ul style="margin:0;padding-left:18px;">
          <li><strong>Oublier les Kelvins dans le COP de Carnot :</strong> $\\text{COP}_{\\text{Carnot}} = \\dfrac{T_{\\text{chaud}}}{T_{\\text{chaud}} - T_{\\text{froid}}}$ avec $T$ impérativement en <strong>Kelvins</strong> ($T(\\text{K}) = T(^\\circ\\text{C}) + 273{,}15$) !</li>
          <li><strong>Inverser le rendement isentropique du compresseur :</strong> le travail réel $h_2 - h_1$ est toujours <strong>plus grand</strong> que le travail idéal $h_{2,is} - h_1$, donc $\\eta_{is} = \\dfrac{h_{2,is} - h_1}{h_2 - h_1} < 1$.</li>
          <li><strong>Confondre humidité relative $\\varphi$ (en %) et humidité absolue $r$ (en $\\text{g}_{\\text{eau}}/\\text{kg}_{\\text{as}}$) :</strong> chauffer un air sans ajouter d'eau garde $r$ constant mais fait <strong>baisser $\\varphi$</strong> !</li>
        </ul>
      `,
      "workedExample": `
        <p><strong>Énoncé (Bilan enthalpique PAC) :</strong> Sur un cycle frigorifique, on relève : $h_1 = 405\\text{ kJ/kg}$, $h_{2,is} = 445\\text{ kJ/kg}$, $h_3 = h_4 = 245\\text{ kJ/kg}$, débit massique $q_m = 0{,}20\\text{ kg/s}$ et rendement isentropique $\\eta_{is} = 0{,}80$. Calculer $h_2$, $P_{\\text{chaud}}$, $P_{\\text{comp}}$ et le $\\text{COP}_{\\text{chaud}}$.</p>
        <p><strong>1. Enthalpie réelle sortie compresseur ($h_2$) :</strong> $h_2 - h_1 = \\dfrac{h_{2,is} - h_1}{\\eta_{is}} = \\dfrac{445 - 405}{0{,}80} = 50\\text{ kJ/kg} \\implies h_2 = 405 + 50 = \\mathbf{455\\text{ kJ/kg}}$.</p>
        <p><strong>2. Puissances :</strong> $P_{\\text{comp}} = q_m(h_2 - h_1) = 0{,}20 \\times 50 = \\mathbf{10{,}0\\text{ kW}}$ ; $P_{\\text{chaud}} = q_m(h_2 - h_3) = 0{,}20 \\times (455 - 245) = \\mathbf{42{,}0\\text{ kW}}$.</p>
        <p><strong>3. Performance :</strong> $\\text{COP}_{\\text{chaud}} = \\dfrac{42{,}0}{10{,}0} = \\mathbf{4{,}20}$ (et $\\text{EER}_{\\text{froid}} = 3{,}20$).</p>
      `
    }
  ],
  "flashcards": [
    {
      "id": "ener_fc1",
      "lessonId": "ener_f1",
      "tag": "F1 • Enveloppe",
      "front": "Donner la formule de la résistance thermique surfacique $R_{\\text{tot}}$ d'une paroi plane multicouche et du coefficient $U$.",
      "back": "$$R_{\\text{tot}} = R_{si} + \\sum \\frac{e_i}{\\lambda_i} + R_{se} \\qquad ; \\qquad U = \\frac{1}{R_{\\text{tot}}} \\; [\\text{W/(m}^2\\cdot\\text{K)}]$$"
    },
    {
      "id": "ener_fc2",
      "lessonId": "ener_f1",
      "tag": "F1 • Enveloppe",
      "front": "Quelles sont les valeurs usuelles de $R_{si}$ et $R_{se}$ pour une paroi verticale extérieure (flux horizontal) ?",
      "back": "$R_{si} = \\mathbf{0{,}13\\text{ m}^2\\cdot\\text{K/W}}$ et $R_{se} = \\mathbf{0{,}04\\text{ m}^2\\cdot\\text{K/W}}$ (soit $R_{si}+R_{se} = 0{,}17$)."
    },
    {
      "id": "ener_fc3",
      "lessonId": "ener_f1",
      "tag": "F1 • Déperditions",
      "front": "Écrire l'expression complète des déperditions thermiques $\\Phi$ d'un local (parois, ponts thermiques $\\psi$, ventilation $q_v$ en $\\text{m}^3/\\text{h}$).",
      "back": "$$\\Phi = \\left(\\sum U_i S_i + \\sum \\psi_j L_j + 0{,}34\\,q_v\\right)\\cdot(T_{\\text{int}} - T_{\\text{ext}})$$"
    },
    {
      "id": "ener_fc4",
      "lessonId": "ener_f1",
      "tag": "F1 • Cylindrique",
      "front": "Quelle est la résistance thermique globale $R_{th}$ (en $\\text{K/W}$) d'une gaine/isolant cylindrique de longueur $L$, rayons $r_1, r_2$ et conductivité $\\lambda$ ?",
      "back": "$$R_{th} = \\frac{\\ln(r_2 / r_1)}{2\\pi\\,\\lambda\\,L}$$ (Logarithme népérien $\\ln$ !)"
    },
    {
      "id": "ener_fc5",
      "lessonId": "ener_f1",
      "tag": "F1 • Unités",
      "front": "Quelle différence d'unité sépare la résistance thermique <strong>surfacique $R$</strong> et <strong>globale $R_{th}$</strong> ?",
      "back": "• Surfacique $R = e/\\lambda$ : $\\mathbf{\\text{m}^2\\cdot\\text{K/W}}$.<br>• Globale $R_{th} = R/S$ : $\\mathbf{\\text{K/W}}$ ($\\Phi = \\Delta T / R_{th}$)."
    },
    {
      "id": "ener_fc6",
      "lessonId": "ener_f2",
      "tag": "F2 • CVC",
      "front": "Écrire la formule de la puissance sensible $P_s$ d'un débit d'eau ou d'air, et rappeler les deux constantes réflexes ($c_{p,\\text{eau}}$ et $0{,}34$ pour l'air).",
      "back": "$P_s = q_m c_p \\Delta T = \\rho q_v c_p \\Delta T$.<br>• Eau : $c_p = 4185\\text{ J/(kg}\\cdot\\text{K)}$.<br>• Air : $P\\text{ [W]} \\approx \\mathbf{0{,}34 \\cdot q_v\\text{ [m}^3/\\text{h]} \\cdot \\Delta T}$."
    },
    {
      "id": "ener_fc7",
      "lessonId": "ener_f2",
      "tag": "F2 • CTA",
      "front": "Pour une CTA double-flux à débits égaux d'efficacité $\\varepsilon$, comment calculer la température de l'air neuf en sortie d'échangeur ?",
      "back": "$$T_{\\text{éch}} = T_{\\text{ext}} + \\varepsilon\\cdot(T_{\\text{int}} - T_{\\text{ext}})$$"
    },
    {
      "id": "ener_fc8",
      "lessonId": "ener_f2",
      "tag": "F2 • Free-Cooling",
      "front": "Quand ouvre-t-on le <strong>by-pass</strong> d'une CTA double-flux pour faire du <strong>Free-Cooling</strong> ?",
      "back": "En demande de <strong>rafraîchissement</strong> (été/mi-saison) lorsque l'air extérieur est <strong>plus frais</strong> que l'air intérieur ($T_{\\text{ext}} < T_{\\text{int}}$)."
    },
    {
      "id": "ener_fc9",
      "lessonId": "ener_f2",
      "tag": "F2 • PAC",
      "front": "Quelles sont les définitions du $\\text{COP}$ (chaud) et de l'$\\text{EER}$ (froid) d'une machine thermodynamique ? Quelle relation les lie ?",
      "back": "$\\text{COP} = P_{\\text{chaud}} / P_{\\text{élec}}$ et $\\text{EER} = P_{\\text{froid}} / P_{\\text{élec}}$.<br>Par conservation de l'énergie : $\\mathbf{\\text{COP} = \\text{EER} + 1}$."
    },
    {
      "id": "ener_fc10",
      "lessonId": "ener_f2",
      "tag": "F2 • Air humide",
      "front": "Comment calcule-t-on la puissance <strong>totale</strong> (sensible + latente) d'une batterie froide qui condense de l'eau sur l'air humide ?",
      "back": "$$P_{\\text{tot}} = q_{m,\\text{as}}\\cdot(h_{\\text{entrée}} - h_{\\text{sortie}})$$ (différence d'enthalpie spécifique $\\Delta h$ sur le diagramme psychrométrique)."
    },
    {
      "id": "ener_fc11",
      "lessonId": "ener_f3",
      "tag": "F3 • Échangeur",
      "front": "Donner la formule de dimensionnement d'un échangeur par la méthode DTLM et la définition de la DTLM.",
      "back": "$$\\Phi = U\\cdot S\\cdot \\text{DTLM} \\qquad ; \\qquad \\text{DTLM} = \\frac{\\Delta T_1 - \\Delta T_2}{\\ln(\\Delta T_1 / \\Delta T_2)}$$"
    },
    {
      "id": "ener_fc12",
      "lessonId": "ener_f3",
      "tag": "F3 • Échangeur",
      "front": "Pourquoi un échangeur à <strong>contre-courant</strong> est-il toujours plus performant qu'à co-courant ?",
      "back": "Parce que l'écart de température reste mieux réparti le long de l'échangeur (DTLM plus grande) et la sortie froide $T_{fs}$ peut <strong>dépasser</strong> la sortie chaude $T_{cs}$ !"
    },
    {
      "id": "ener_fc13",
      "lessonId": "ener_f3",
      "tag": "F3 • Échangeur",
      "front": "Que vaut la DTLM si $\\Delta T_1 = \\Delta T_2$ (cas $\\dot{C}_c = \\dot{C}_f$ en contre-courant) ?",
      "back": "On ne divise pas par $\\ln(1) = 0$ : par passage à la limite, $\\mathbf{\\text{DTLM} = \\Delta T_1 = \\Delta T_2}$ !"
    },
    {
      "id": "ener_fc14",
      "lessonId": "ener_f3",
      "tag": "F3 • Encrassement",
      "front": "Écrire l'expression du coefficient global d'échange $U$ en tenant compte des convections $h_1, h_2$, de la paroi $(e, \\lambda)$ et de l'encrassement $R_f$.",
      "back": "$$\\frac{1}{U} = \\frac{1}{h_1} + \\frac{e}{\\lambda} + \\frac{1}{h_2} + R_{f,1} + R_{f,2}$$"
    },
    {
      "id": "ener_fc15",
      "lessonId": "ener_f3",
      "tag": "F3 • Convection",
      "front": "Comment obtient-on le coefficient de convection $h$ à partir du nombre de Nusselt $\\text{Nu}$ ?",
      "back": "$$\\text{Nu} = \\frac{h\\cdot D_h}{\\lambda_{\\text{fluide}}} \\implies h = \\frac{\\text{Nu}\\cdot\\lambda_{\\text{fluide}}}{D_h}$$"
    },
    {
      "id": "ener_fc16",
      "lessonId": "ener_f4",
      "tag": "F4 • Bernoulli",
      "front": "Écrire l'équation de Bernoulli généralisée (en $\\text{mCE}$) entre un point 1 et un point 2 avec une pompe $H_{mt}$ et des pertes $\\Delta H$.",
      "back": "$$\\frac{P_1}{\\rho g} + z_1 + \\frac{V_1^2}{2g} + H_{mt} = \\frac{P_2}{\\rho g} + z_2 + \\frac{V_2^2}{2g} + \\Delta H_{1\\to 2}$$"
    },
    {
      "id": "ener_fc17",
      "lessonId": "ener_f4",
      "tag": "F4 • Pertes",
      "front": "Donner les formules des pertes de charge linéaires (Darcy-Weisbach) et singulières (en $\\text{mCE}$).",
      "back": "$$\\Delta H_{\\text{lin}} = \\lambda\\cdot\\frac{L}{D}\\cdot\\frac{V^2}{2g} \\qquad ; \\qquad \\Delta H_{\\text{sing}} = \\zeta\\cdot\\frac{V^2}{2g}$$"
    },
    {
      "id": "ener_fc18",
      "lessonId": "ener_f4",
      "tag": "F4 • Pompes",
      "front": "Écrire la puissance hydraulique $P_{\\text{hyd}}$ et la puissance électrique absorbée $P_{\\text{élec}}$ d'une pompe.",
      "back": "$$P_{\\text{hyd}} = \\rho\\,g\\,Q_v\\,H_{mt} = Q_v\\,\\Delta P \\qquad ; \\qquad P_{\\text{élec}} = \\frac{P_{\\text{hyd}}}{\\eta_{\\text{tot}}}$$ ($Q_v$ en $\\text{m}^3/\\text{s}$ !)"
    },
    {
      "id": "ener_fc19",
      "lessonId": "ener_f4",
      "tag": "F4 • Similitude",
      "front": "Énoncer les 3 lois de similitude d'une pompe ou d'un ventilateur lorsqu'on fait varier sa vitesse de rotation de $N_1$ à $N_2$.",
      "back": "$$\\frac{Q_2}{Q_1} = \\frac{N_2}{N_1} \\quad ; \\quad \\frac{H_2}{H_1} = \\left(\\frac{N_2}{N_1}\\right)^2 \\quad ; \\quad \\frac{P_2}{P_1} = \\left(\\frac{N_2}{N_1}\\right)^3$$"
    },
    {
      "id": "ener_fc20",
      "lessonId": "ener_f4",
      "tag": "F4 • Cavitation",
      "front": "Quelle condition sur le <strong>NPSH</strong> évite la cavitation à l'aspiration d'une pompe ?",
      "back": "$$\\text{NPSH}_{\\text{disponible}} > \\text{NPSH}_{\\text{requis}} + 0{,}5\\text{ m}$$"
    },
    {
      "id": "ener_fc21",
      "lessonId": "ener_f5",
      "tag": "F5 • Manning",
      "front": "Écrire la formule de Manning-Strickler donnant la vitesse $V$ et le débit $Q$ dans un écoulement à surface libre.",
      "back": "$$V = K_s\\cdot R_h^{2/3}\\cdot I^{1/2} \\qquad ; \\qquad Q = S_m\\cdot V$$ ($I$ en $\\text{m/m}$, $R_h$ en $\\text{m}$)."
    },
    {
      "id": "ener_fc22",
      "lessonId": "ener_f5",
      "tag": "F5 • Surface libre",
      "front": "Comment définit-on le <strong>rayon hydraulique $R_h$</strong> ? Inclut-on la surface libre air/eau dans le périmètre mouillé $P_m$ ?",
      "back": "$$R_h = \\frac{S_m}{P_m}$$ <strong>NON !</strong> $P_m$ ne compte que la paroi solide en contact avec l'eau."
    },
    {
      "id": "ener_fc23",
      "lessonId": "ener_f5",
      "tag": "F5 • Surface libre",
      "front": "Que vaut le rayon hydraulique $R_h$ d'une canalisation circulaire de diamètre $D$ : (1) à pleine section ? (2) à demi-remplie ?",
      "back": "Dans les deux cas : $\\mathbf{R_h = \\dfrac{D}{4}}$ !"
    },
    {
      "id": "ener_fc24",
      "lessonId": "ener_f5",
      "tag": "F5 • Surface libre",
      "front": "Dans un canal rectangulaire de largeur $b$ et hauteur d'eau $h$, que vaut le rayon hydraulique $R_h$ ?",
      "back": "$S_m = b\\cdot h$ et $P_m = b + 2h$ (fond + 2 parois), donc $$R_h = \\frac{b\\cdot h}{b + 2h}$$"
    },
    {
      "id": "ener_fc25",
      "lessonId": "ener_f5",
      "tag": "F5 • Assainissement",
      "front": "Quelle vitesse minimale vise-t-on en assainissement pour assurer l'<strong>autocurage</strong> d'un collecteur ?",
      "back": "$V \\ge \\mathbf{0{,}6\\text{ à }0{,}7\\text{ m/s}}$ (pour éviter que les matières solides ne se déposent au fond)."
    },
    {
      "id": "ener_fc26",
      "lessonId": "ener_f6",
      "tag": "F6 • Acoustique",
      "front": "Quelle est la différence entre le niveau de puissance acoustique $L_w$ et le niveau de pression acoustique $L_p$ ?",
      "back": "• <strong>$L_w$</strong> : caractéristique intrinsèque de la source (indépendante de la salle).<br>• <strong>$L_p$</strong> : bruit perçu à l'oreille à distance $r$ dans une salle donnée."
    },
    {
      "id": "ener_fc27",
      "lessonId": "ener_f6",
      "tag": "F6 • Sabine",
      "front": "Écrire la formule de Sabine donnant le temps de réverbération $TR_{60}$ d'une salle de volume $V$ et d'aire d'absorption équivalente $A$.",
      "back": "$$TR_{60} = 0{,}16\\cdot\\frac{V}{A} \\quad [\\text{s}] \\qquad (\\text{avec } A = \\sum \\alpha_i S_i)$$"
    },
    {
      "id": "ener_fc28",
      "lessonId": "ener_f6",
      "tag": "F6 • Sabine",
      "front": "Écrire la relation entre la constante de salle $R$ et l'aire d'absorption équivalente $A$, puis la formule reliant $L_p$ à $L_w$.",
      "back": "$$R = \\frac{A}{1 - \\bar{\\alpha}} \\qquad ; \\qquad L_p = L_w + 10\\log_{10}\\!\\left(\\frac{Q}{4\\pi r^2} + \\frac{4}{R}\\right)$$"
    },
    {
      "id": "ener_fc29",
      "lessonId": "ener_f6",
      "tag": "F6 • Champ libre",
      "front": "En champ libre (extérieur), de combien de dB baisse le niveau sonore $L_p$ lorsqu'on double la distance $r$ à une source ponctuelle ?",
      "back": "De $\\mathbf{-6\\text{ dB}}$ ($10\\log_{10}(1/2^2) = -6{,}02\\text{ dB}$)."
    },
    {
      "id": "ener_fc30",
      "lessonId": "ener_f6",
      "tag": "F6 • Piège à son",
      "front": "Comment vérifie-t-on qu'une salle respecte une courbe limite <strong>NR 30</strong> et comment dimensionne-t-on le piège à son ?",
      "back": "On vérifie <strong>pour chaque bande d'octave</strong> ($63\\text{ à }4000\\text{ Hz}$) que $L_p(f) \\le \\text{NR 30}(f)$. L'atténuation minimale du piège à son vaut $\\Delta L(f) = L_p(f) - \\text{NR 30}(f)$."
    },
    {
      "id": "ener_fc31",
      "lessonId": "ener_f7",
      "tag": "F7 • Cycle PAC",
      "front": "Sur un diagramme enthalpique $\\log P$–$h$, exprimer le $\\text{COP}_{\\text{chaud}}$ et l'$\\text{EER}_{\\text{froid}}$ à partir des enthalpies $h_1, h_2, h_3, h_4$.",
      "back": "$$\\text{COP}_{\\text{chaud}} = \\frac{h_2 - h_3}{h_2 - h_1} \\qquad ; \\qquad \\text{EER}_{\\text{froid}} = \\frac{h_1 - h_4}{h_2 - h_1}$$ (avec $h_4 = h_3$ détente isenthalpique)."
    },
    {
      "id": "ener_fc32",
      "lessonId": "ener_f7",
      "tag": "F7 • Cycle PAC",
      "front": "Quel est le rôle pratique de la <strong>surchauffe</strong> en sortie d'évaporateur et du <strong>sous-refroidissement</strong> en sortie de condenseur ?",
      "back": "• <strong>Surchauffe :</strong> garantit 100 % vapeur à l'aspiration du compresseur (évite le coup de liquide).<br>• <strong>Sous-refroidissement :</strong> garantit 100 % liquide au détendeur et augmente l'EER."
    },
    {
      "id": "ener_fc33",
      "lessonId": "ener_f7",
      "tag": "F7 • Compresseur",
      "front": "Écrire la définition du <strong>rendement isentropique $\\eta_{is}$</strong> d'un compresseur frigorifique.",
      "back": "$$\\eta_{is} = \\frac{h_{2,is} - h_1}{h_2 - h_1} < 1$$"
    },
    {
      "id": "ener_fc34",
      "lessonId": "ener_f7",
      "tag": "F7 • Air humide",
      "front": "Lorsqu'on chauffe de l'air humide dans une batterie chaude (sans humidificateur), comment évoluent $r$ (humidité absolue) et $\\varphi$ (humidité relative) ?",
      "back": "• $r$ reste <strong>constant</strong> (déplacement horizontal).<br>• $\\varphi$ <strong>diminue</strong> (l'air chaud peut contenir plus de vapeur)."
    },
    {
      "id": "ener_fc35",
      "lessonId": "ener_f1",
      "tag": "F1 • Inertie",
      "front": "Quelle est la constante de temps thermique $\\tau$ d'un local de résistance $R_{th}$ et de capacité thermique $C_{th}$ ?",
      "back": "$$\\tau = R_{th} \\cdot C_{th} \\quad [\\text{s}]$$ (Plus l'inertie est forte, mieux le bâtiment amortit les pics de chaleur d'été !)"
    },
    {
      "id": "ener_fc36",
      "lessonId": "ener_f1",
      "tag": "F1 • RE2020",
      "front": "Que mesure l'indicateur <strong>DH (Degrés-Heures)</strong> de la RE2020 et quels sont ses deux seuils clés ?",
      "back": "L'inconfort d'été (cumul des heures au-dessus de $26\\text{–}28\\,^\\circ\\text{C}$). Seuil bas $= \\mathbf{350\\text{ DH}}$, plafond réglementaire $= \\mathbf{1250\\text{ DH}}$."
    }
  ],
  "qcm": [
    {
      "lessonId": "ener_f1",
      "question": "Un mur a une résistance thermique surfacique totale $R_{\\text{tot}} = 4{,}0\\text{ m}^2\\cdot\\text{K/W}$ et une surface $S = 20\\text{ m}^2$. Pour un écart $\\Delta T = 20\\text{ K}$, quel flux thermique $\\Phi$ le traverse ?",
      "choices": [
        "$100\\text{ W}$",
        "$1600\\text{ W}$",
        "$400\\text{ W}$",
        "$5\\text{ W}$"
      ],
      "answer": 0,
      "explanation": "$U = 1 / 4{,}0 = 0{,}25\\text{ W/(m}^2\\cdot\\text{K)}$, donc $\\Phi = U\\cdot S\\cdot\\Delta T = 0{,}25 \\times 20 \\times 20 = 100\\text{ W}$."
    },
    {
      "lessonId": "ener_f1",
      "question": "Quelle est la résistance thermique surfacique $R = e/\\lambda$ d'un isolant de $16\\text{ cm}$ d'épaisseur et de conductivité $\\lambda = 0{,}040\\text{ W/(m}\\cdot\\text{K)}$ ?",
      "choices": [
        "$4{,}0\\text{ m}^2\\cdot\\text{K/W}$",
        "$400\\text{ m}^2\\cdot\\text{K/W}$",
        "$0{,}64\\text{ m}^2\\cdot\\text{K/W}$",
        "$2{,}5\\text{ m}^2\\cdot\\text{K/W}$"
      ],
      "answer": 0,
      "explanation": "$e = 0{,}16\\text{ m}$, donc $R = 0{,}16 / 0{,}040 = 4{,}0\\text{ m}^2\\cdot\\text{K/W}$."
    },
    {
      "lessonId": "ener_f1",
      "question": "Un tuyau d'eau chaude est isolé par un calorifuge cylindrique (rayon intérieur $r_1$, extérieur $r_2$). Sa résistance thermique globale $R_{th}$ (en $\\text{K/W}$) vaut :",
      "choices": [
        "$\\dfrac{\\ln(r_2/r_1)}{2\\pi\\lambda L}$",
        "$\\dfrac{r_2 - r_1}{\\lambda}$",
        "$\\dfrac{\\log_{10}(r_2/r_1)}{2\\pi\\lambda L}$",
        "$\\dfrac{2\\pi\\lambda L}{\\ln(r_2/r_1)}$"
      ],
      "answer": 0,
      "explanation": "En coordonnées cylindriques, l'intégration de $dr/r$ fait apparaître le logarithme népérien $\\ln(r_2/r_1)$."
    },
    {
      "lessonId": "ener_f2",
      "question": "Un débit d'air neuf de $q_v = 1000\\text{ m}^3/\\text{h}$ est chauffé de $0\\,^\\circ\\text{C}$ à $20\\,^\\circ\\text{C}$. Quelle puissance sensible faut-il fournir ($0{,}34\\text{ W}\\cdot\\text{h/(m}^3\\cdot\\text{K)}$) ?",
      "choices": [
        "$6{,}8\\text{ kW}$",
        "$20{,}0\\text{ kW}$",
        "$680\\text{ W}$",
        "$2{,}0\\text{ kW}$"
      ],
      "answer": 0,
      "explanation": "$P = 0{,}34 \\times 1000 \\times 20 = 6\\,800\\text{ W} = 6{,}8\\text{ kW}$."
    },
    {
      "lessonId": "ener_f2",
      "question": "Une CTA double-flux possède un récupérateur d'efficacité $\\varepsilon = 75\\,\\%$ (débits égaux). Avec $T_{\\text{ext}} = 0\\,^\\circ\\text{C}$ et $T_{\\text{int}} = 20\\,^\\circ\\text{C}$, l'air neuf sort de l'échangeur à :",
      "choices": [
        "$15\\,^\\circ\\text{C}$",
        "$5\\,^\\circ\\text{C}$",
        "$10\\,^\\circ\\text{C}$",
        "$20\\,^\\circ\\text{C}$"
      ],
      "answer": 0,
      "explanation": "$T_{\\text{éch}} = 0 + 0{,}75 \\times (20 - 0) = 15\\,^\\circ\\text{C}$."
    },
    {
      "lessonId": "ener_f2",
      "question": "Une pompe à chaleur réversible a un $\\text{COP}_{\\text{chaud}} = 4{,}2$. En négligeant les auxiliaires, quel est son $\\text{EER}_{\\text{froid}}$ théorique (1er principe) ?",
      "choices": [
        "$3{,}2$",
        "$5{,}2$",
        "$4{,}2$",
        "$2{,}1$"
      ],
      "answer": 0,
      "explanation": "$P_{\\text{chaud}} = P_{\\text{froid}} + P_{\\text{élec}} \\implies \\text{EER} = \\text{COP} - 1 = 4{,}2 - 1 = 3{,}2$."
    },
    {
      "lessonId": "ener_f3",
      "question": "Dans un échangeur à <strong>contre-courant</strong>, le fluide chaud passe de $70\\,^\\circ\\text{C}$ à $40\\,^\\circ\\text{C}$ et le fluide froid de $20\\,^\\circ\\text{C}$ à $50\\,^\\circ\\text{C}$. Que vaut la DTLM ?",
      "choices": [
        "$20\\text{ K}$ (car $\\Delta T_1 = \\Delta T_2 = 20\\text{ K}$)",
        "$0\\text{ K}$ (indéterminé)",
        "$30\\text{ K}$",
        "$50\\text{ K}$"
      ],
      "answer": 0,
      "explanation": "$\\Delta T_1 = 70 - 50 = 20\\text{ K}$ et $\\Delta T_2 = 40 - 20 = 20\\text{ K}$ : quand les 2 pincements sont égaux, $\\text{DTLM} = 20\\text{ K}$ !"
    },
    {
      "lessonId": "ener_f3",
      "question": "Quel est l'effet de l'<strong>encrassement</strong> ($R_f > 0$) sur le coefficient global d'échange $U$ et sur la surface $S$ à prévoir à la conception ?",
      "choices": [
        "$U$ diminue, il faut donc prévoir une surface $S$ plus grande",
        "$U$ augmente, on réduit donc la surface $S$",
        "Aucun effet sur $U$",
        "La DTLM double"
      ],
      "answer": 0,
      "explanation": "$1/U$ augmente de $+R_f$, donc $U$ baisse et $S = \\Phi / (U\\cdot\\text{DTLM})$ augmente."
    },
    {
      "lessonId": "ener_f3",
      "question": "Pour un fluide en écoulement dans un tube de diamètre $D_h = 0{,}02\\text{ m}$ ($\\lambda = 0{,}60\\text{ W/(m}\\cdot\\text{K)}$), on calcule $\\text{Nu} = 100$. Que vaut le coefficient de convection $h$ ?",
      "choices": [
        "$3000\\text{ W/(m}^2\\cdot\\text{K)}$",
        "$120\\text{ W/(m}^2\\cdot\\text{K)}$",
        "$30\\text{ W/(m}^2\\cdot\\text{K)}$",
        "$3{,}33\\text{ W/(m}^2\\cdot\\text{K)}$"
      ],
      "answer": 0,
      "explanation": "$h = \\text{Nu}\\cdot\\lambda / D_h = 100 \\times 0{,}60 / 0{,}02 = 3000\\text{ W/(m}^2\\cdot\\text{K)}$."
    },
    {
      "lessonId": "ener_f4",
      "question": "Si l'on réduit de moitié ($50\\,\\%$) la vitesse de rotation $N$ d'un circulateur sur un réseau purement résistif ($H_g = 0$), sa puissance absorbée $P$ est divisée par :",
      "choices": [
        "$8$ ($2^3$)",
        "$2$",
        "$4$ ($2^2$)",
        "$16$"
      ],
      "answer": 0,
      "explanation": "Loi de similitude cubique : $P \\propto N^3$, donc diviser $N$ par $2$ divise $P$ par $2^3 = 8$ !"
    },
    {
      "lessonId": "ener_f4",
      "question": "Une pompe délivre un débit $Q_v = 0{,}02\\text{ m}^3/\\text{s}$ sous une hauteur manométrique $H_{mt} = 20\\text{ mCE}$ (eau, $\\rho = 1000$, $g = 10\\text{ m/s}^2$). Quelle est sa puissance hydraulique $P_{\\text{hyd}}$ ?",
      "choices": [
        "$4{,}0\\text{ kW}$",
        "$400\\text{ W}$",
        "$40\\text{ kW}$",
        "$2{,}0\\text{ kW}$"
      ],
      "answer": 0,
      "explanation": "$P_{\\text{hyd}} = \\rho g Q_v H_{mt} = 1000 \\times 10 \\times 0{,}02 \\times 20 = 4000\\text{ W} = 4{,}0\\text{ kW}$."
    },
    {
      "lessonId": "ener_f4",
      "question": "Dans une conduite en charge, si la vitesse d'écoulement $V$ double, que deviennent les pertes de charge singulières $\\Delta H = \\zeta V^2 / (2g)$ ?",
      "choices": [
        "Elles sont multipliées par $4$",
        "Elles doublent",
        "Elles sont multipliées par $8$",
        "Elles restent constantes"
      ],
      "answer": 0,
      "explanation": "Les pertes de charge sont proportionnelles au <strong>carré</strong> de la vitesse ($V^2$) : doubler $V$ multiplie $\\Delta H$ par $4$."
    },
    {
      "lessonId": "ener_f5",
      "question": "Quel est le rayon hydraulique $R_h$ d'une canalisation circulaire de diamètre $D = 800\\text{ mm}$ s'écoulant à <strong>demi-pleine section</strong> ?",
      "choices": [
        "$0{,}20\\text{ m}$ ($D/4$)",
        "$0{,}40\\text{ m}$ ($D/2$)",
        "$0{,}80\\text{ m}$",
        "$0{,}10\\text{ m}$"
      ],
      "answer": 0,
      "explanation": "À pleine section comme à demi-remplie, $R_h = D/4 = 0{,}80 / 4 = 0{,}20\\text{ m}$ !"
    },
    {
      "lessonId": "ener_f5",
      "question": "Un canal rectangulaire en béton de largeur $b = 2{,}0\\text{ m}$ transporte une hauteur d'eau $h = 1{,}0\\text{ m}$. Quel est son rayon hydraulique $R_h = S_m / P_m$ ?",
      "choices": [
        "$0{,}50\\text{ m}$",
        "$0{,}33\\text{ m}$",
        "$1{,}00\\text{ m}$",
        "$0{,}67\\text{ m}$"
      ],
      "answer": 0,
      "explanation": "$S_m = 2\\times 1 = 2\\text{ m}^2$ et $P_m = b + 2h = 2 + 2(1) = 4\\text{ m}$ (sans la surface libre !), d'où $R_h = 2/4 = 0{,}50\\text{ m}$."
    },
    {
      "lessonId": "ener_f5",
      "question": "Dans la formule de Manning-Strickler $V = K_s R_h^{2/3} I^{1/2}$, comment entre-t-on une pente de canalisation de $1\\,\\%$ ?",
      "choices": [
        "$I = 0{,}01\\text{ m/m}$",
        "$I = 1$",
        "$I = 0{,}1$",
        "$I = 100$"
      ],
      "answer": 0,
      "explanation": "Une pente de $1\\,\\%$ correspond à $1\\text{ m}$ de dénivelé pour $100\\text{ m}$, soit $I = 0{,}01\\text{ m/m}$."
    },
    {
      "lessonId": "ener_f6",
      "question": "Une salle de volume $V = 500\\text{ m}^3$ possède une aire d'absorption équivalente $A = 80\\text{ m}^2$. Quel est son temps de réverbération $TR_{60}$ selon la formule de Sabine ?",
      "choices": [
        "$1{,}0\\text{ s}$",
        "$0{,}64\\text{ s}$",
        "$6{,}25\\text{ s}$",
        "$0{,}16\\text{ s}$"
      ],
      "answer": 0,
      "explanation": "$TR_{60} = 0{,}16 \\times V / A = 0{,}16 \\times 500 / 80 = 80 / 80 = 1{,}0\\text{ s}$."
    },
    {
      "lessonId": "ener_f6",
      "question": "À la fréquence de $250\\text{ Hz}$, une bouche de soufflage génère $L_p = 47\\text{ dB}$ dans une salle où la limite NR 30 impose $40\\text{ dB}$ max. Quelle atténuation minimale doit apporter le piège à son à $250\\text{ Hz}$ ?",
      "choices": [
        "$7\\text{ dB}$",
        "$17\\text{ dB}$",
        "$10\\text{ dB}$",
        "$3\\text{ dB}$"
      ],
      "answer": 0,
      "explanation": "$\\Delta L_{\\text{req}} = L_p - \\text{NR 30} = 47 - 40 = 7\\text{ dB}$."
    },
    {
      "lessonId": "ener_f6",
      "question": "À l'extérieur (champ libre), une PAC génère $L_p = 56\\text{ dB}$ à $r = 2\\text{ m}$. Quel niveau $L_p$ mesure-t-on à $r = 4\\text{ m}$ (distance doublée) ?",
      "choices": [
        "$50\\text{ dB}$ ($-6\\text{ dB}$)",
        "$53\\text{ dB}$ ($-3\\text{ dB}$)",
        "$28\\text{ dB}$",
        "$46\\text{ dB}$"
      ],
      "answer": 0,
      "explanation": "En champ libre sphérique, doubler la distance $r$ divise l'intensité par $4$, soit $-6\\text{ dB}$ ($56 - 6 = 50\\text{ dB}$)."
    },
    {
      "lessonId": "ener_f1",
      "question": "Pour un mur vertical extérieur (flux horizontal), que vaut la somme usuelle des résistances superficielles $R_{si} + R_{se}$ ?",
      "choices": [
        "$0{,}17\\text{ m}^2\\cdot\\text{K/W}$ ($0{,}13 + 0{,}04$)",
        "$0{,}50\\text{ m}^2\\cdot\\text{K/W}$",
        "$1{,}00\\text{ m}^2\\cdot\\text{K/W}$",
        "$0\\text{ m}^2\\cdot\\text{K/W}$"
      ],
      "answer": 0,
      "explanation": "Pour une paroi verticale extérieure : $R_{si} = 0{,}13$ et $R_{se} = 0{,}04$, soit $0{,}17\\text{ m}^2\\cdot\\text{K/W}$."
    },
    {
      "lessonId": "ener_f1",
      "question": "Un mur a deux couches en série de résistances $R_1 = 1{,}5$ et $R_2 = 3{,}5\\text{ m}^2\\cdot\\text{K/W}$ (superficielles incluses). Que vaut son coefficient $U$ ?",
      "choices": [
        "$0{,}20\\text{ W/(m}^2\\cdot\\text{K)}$",
        "$5{,}0\\text{ W/(m}^2\\cdot\\text{K)}$",
        "$0{,}50\\text{ W/(m}^2\\cdot\\text{K)}$",
        "$2{,}0\\text{ W/(m}^2\\cdot\\text{K)}$"
      ],
      "answer": 0,
      "explanation": "$R_{\\text{tot}} = 1{,}5 + 3{,}5 = 5{,}0$, donc $U = 1 / 5{,}0 = 0{,}20\\text{ W/(m}^2\\cdot\\text{K)}$."
    },
    {
      "lessonId": "ener_f1",
      "question": "Un pont thermique de longueur $L = 10\\text{ m}$ et coefficient $\\psi = 0{,}20\\text{ W/(m}\\cdot\\text{K)}$ subit un écart $\\Delta T = 20\\text{ K}$. Quelle déperdition $\\Phi = \\psi\\,L\\,\\Delta T$ engendre-t-il ?",
      "choices": [
        "$40\\text{ W}$",
        "$400\\text{ W}$",
        "$4\\text{ W}$",
        "$20\\text{ W}$"
      ],
      "answer": 0,
      "explanation": "$\\Phi = 0{,}20 \\times 10 \\times 20 = 2 \\times 20 = 40\\text{ W}$."
    },
    {
      "lessonId": "ener_f2",
      "question": "En été, en demande de rafraîchissement, quand doit-on ouvrir le <strong>by-pass (Free-Cooling)</strong> d'une CTA double-flux ?",
      "choices": [
        "Lorsque l'air extérieur est plus frais que l'air intérieur ($T_{\\text{ext}} < T_{\\text{int}}$)",
        "Lorsque $T_{\\text{ext}} > T_{\\text{int}}$",
        "Uniquement en plein hiver",
        "Jamais"
      ],
      "answer": 0,
      "explanation": "Si $T_{\\text{ext}} < T_{\\text{int}}$, contourner l'échangeur permet d'introduire directement l'air frais extérieur sans le réchauffer !"
    },
    {
      "lessonId": "ener_f2",
      "question": "Une PAC fournit $P_{\\text{chaud}} = 12\\text{ kW}$ en consommant $P_{\\text{élec}} = 3\\text{ kW}$. Quel est son $\\text{COP}$ ?",
      "choices": [
        "$4{,}0$",
        "$3{,}0$",
        "$0{,}25$",
        "$9{,}0$"
      ],
      "answer": 0,
      "explanation": "$\\text{COP} = P_{\\text{chaud}} / P_{\\text{élec}} = 12 / 3 = 4{,}0$."
    },
    {
      "lessonId": "ener_f2",
      "question": "Sur un diagramme psychrométrique, quelle grandeur utilise-t-on pour calculer la puissance <strong>totale</strong> (sensible + latente) d'une batterie froide avec condensation ?",
      "choices": [
        "La variation d'enthalpie spécifique $\\Delta h$ ($P = q_{m,\\text{as}}\\cdot\\Delta h$)",
        "Uniquement la température sèche $\\Delta T$",
        "Uniquement l'humidité relative $\\varphi$",
        "La pression atmosphérique"
      ],
      "answer": 0,
      "explanation": "L'enthalpie spécifique $h$ regroupe à la fois la chaleur sensible et la chaleur latente de vapeur d'eau."
    },
    {
      "lessonId": "ener_f3",
      "question": "Un échangeur a un coefficient $U = 2000\\text{ W/(m}^2\\cdot\\text{K)}$, une surface $S = 5\\text{ m}^2$ et une $\\text{DTLM} = 10\\text{ K}$. Quelle puissance $\\Phi$ échange-t-il ?",
      "choices": [
        "$100\\text{ kW}$",
        "$10\\text{ kW}$",
        "$1000\\text{ kW}$",
        "$40\\text{ kW}$"
      ],
      "answer": 0,
      "explanation": "$\\Phi = U\\cdot S\\cdot\\text{DTLM} = 2000 \\times 5 \\times 10 = 100\\,000\\text{ W} = 100\\text{ kW}$."
    },
    {
      "lessonId": "ener_f3",
      "question": "Dans quelle configuration d'échangeur la température de sortie du fluide froid $T_{fs}$ peut-elle <strong>dépasser</strong> celle du fluide chaud $T_{cs}$ ?",
      "choices": [
        "En <strong>contre-courant</strong> uniquement",
        "En co-courant uniquement",
        "Dans les deux configurations",
        "C'est toujours impossible"
      ],
      "answer": 0,
      "explanation": "En contre-courant, le fluide froid sort en face de l'entrée chaude $T_{ce}$, donc $T_{fs}$ peut dépasser $T_{cs}$ (tout en restant $< T_{ce}$)."
    },
    {
      "lessonId": "ener_f3",
      "question": "Quand utilise-t-on la méthode <strong>$\\varepsilon$-NUT</strong> plutôt que la méthode DTLM ?",
      "choices": [
        "Quand la surface $S$ est connue et qu'on cherche les températures de sortie (simulation)",
        "Uniquement quand $T_{ce} = T_{fe}$",
        "Uniquement pour les échangeurs encrassés",
        "Jamais, elles servent à la même chose"
      ],
      "answer": 0,
      "explanation": "DTLM = dimensionnement (4 températures connues $\\to S$) ; $\\varepsilon$-NUT = simulation ($S$ connue $\\to T_{cs}, T_{fs}$)."
    },
    {
      "lessonId": "ener_f4",
      "question": "Une pompe absorbe $P_{\\text{élec}} = 5\\text{ kW}$ pour une puissance hydraulique $P_{\\text{hyd}} = 3\\text{ kW}$. Quel est son rendement global $\\eta$ ?",
      "choices": [
        "$60\\,\\%$",
        "$40\\,\\%$",
        "$167\\,\\%$",
        "$80\\,\\%$"
      ],
      "answer": 0,
      "explanation": "$\\eta = P_{\\text{hyd}} / P_{\\text{élec}} = 3 / 5 = 0{,}60 = 60\\,\\%$."
    },
    {
      "lessonId": "ener_f4",
      "question": "Quelle condition sur le <strong>NPSH</strong> évite le phénomène destructeur de cavitation à l'aspiration d'une pompe ?",
      "choices": [
        "$\\text{NPSH}_{\\text{disponible}} > \\text{NPSH}_{\\text{requis}} + 0{,}5\\text{ m}$",
        "$\\text{NPSH}_{\\text{disponible}} < \\text{NPSH}_{\\text{requis}}$",
        "$\\text{NPSH}_{\\text{disponible}} = 0$",
        "Il suffit d'augmenter la vitesse $N$"
      ],
      "answer": 0,
      "explanation": "La pression disponible à l'aspiration doit rester supérieure au NPSH requis par la pompe (+ marge de sécurité $0{,}5\\text{ m}$)."
    },
    {
      "lessonId": "ener_f4",
      "question": "En régime <strong>laminaire</strong> ($\\text{Re} < 2300$) dans une conduite circulaire, que vaut le coefficient de perte de charge $\\lambda$ (Poiseuille) ?",
      "choices": [
        "$\\lambda = 64 / \\text{Re}$",
        "$\\lambda = 0{,}02$ constant",
        "$\\lambda = \\text{Re} / 64$",
        "$\\lambda = 0$"
      ],
      "answer": 0,
      "explanation": "En laminaire, $\\lambda = 64 / \\text{Re}$ (indépendant de la rugosité de la conduite !)."
    },
    {
      "lessonId": "ener_f5",
      "question": "Dans un écoulement à surface libre (assainissement), inclut-on la largeur de la <strong>surface libre air/eau</strong> dans le périmètre mouillé $P_m$ ?",
      "choices": [
        "<strong>NON</strong>, uniquement les parois solides en contact avec l'eau",
        "OUI, toujours",
        "Uniquement si le tuyau est en PVC",
        "Uniquement à pleine section"
      ],
      "answer": 0,
      "explanation": "L'air n'oppose quasiment aucun frottement : $P_m$ ne compte que le contact eau/paroi solide."
    },
    {
      "lessonId": "ener_f5",
      "question": "Quelle vitesse minimale vise-t-on dans un collecteur d'eaux usées pour assurer l'<strong>autocurage</strong> ?",
      "choices": [
        "$V \\ge 0{,}6\\text{ à }0{,}7\\text{ m/s}$",
        "$V \\ge 5\\text{ m/s}$",
        "$V \\ge 0{,}05\\text{ m/s}$",
        "$V = 0\\text{ m/s}$"
      ],
      "answer": 0,
      "explanation": "Au-dessus de $0{,}6\\text{–}0{,}7\\text{ m/s}$, l'écoulement entraîne les particules solides sans dépôt."
    },
    {
      "lessonId": "ener_f5",
      "question": "Un canal rectangulaire de largeur $b = 4\\text{ m}$ et hauteur d'eau $h = 2\\text{ m}$ a quelle section mouillée $S_m$ et quel périmètre mouillé $P_m$ ?",
      "choices": [
        "$S_m = 8\\text{ m}^2$ et $P_m = 8\\text{ m}$ ($R_h = 1\\text{ m}$)",
        "$S_m = 8\\text{ m}^2$ et $P_m = 12\\text{ m}$",
        "$S_m = 6\\text{ m}^2$ et $P_m = 8\\text{ m}$",
        "$S_m = 8\\text{ m}^2$ et $P_m = 6\\text{ m}$"
      ],
      "answer": 0,
      "explanation": "$S_m = 4\\times 2 = 8\\text{ m}^2$ et $P_m = b + 2h = 4 + 2\\times 2 = 8\\text{ m}$, d'où $R_h = 8/8 = 1\\text{ m}$ !"
    },
    {
      "lessonId": "ener_f6",
      "question": "Quelle est la différence entre le niveau de puissance acoustique $L_w$ et le niveau de pression acoustique $L_p$ ?",
      "choices": [
        "$L_w$ est intrinsèque à la source ; $L_p$ dépend de la distance $r$ et de la salle",
        "$L_p$ est intrinsèque à la source ; $L_w$ dépend de la salle",
        "Ils sont toujours égaux",
        "$L_w$ est en Hz et $L_p$ en dB"
      ],
      "answer": 0,
      "explanation": "$L_w$ caractérise la machine seule ; $L_p$ est le bruit réellement perçu à l'oreille dans un local donné."
    },
    {
      "lessonId": "ener_f6",
      "question": "Deux bouches de soufflage identiques produisent chacune $40\\text{ dB}$ dans une salle. Quel niveau total produisent-elles ensemble ?",
      "choices": [
        "$43\\text{ dB}$ ($+3\\text{ dB}$)",
        "$80\\text{ dB}$",
        "$46\\text{ dB}$",
        "$40\\text{ dB}$"
      ],
      "answer": 0,
      "explanation": "Deux sources incohérentes identiques ajoutent toujours $+3\\text{ dB}$ ($10\\log_{10}(2) \\approx 3$)."
    },
    {
      "lessonId": "ener_f6",
      "question": "Dans la formule de Sabine $TR_{60} = 0{,}16\\,V/A$, que devient le temps de réverbération si l'on <strong>double</strong> l'aire d'absorption $A$ (ajout de dalles acoustiques) ?",
      "choices": [
        "Il est divisé par $2$ (salle moins réverbérante)",
        "Il double",
        "Il ne change pas",
        "Il est divisé par $4$"
      ],
      "answer": 0,
      "explanation": "$TR_{60}$ est inversement proportionnel à $A$ : doubler l'absorption divise par $2$ la réverbération."
    },
    {
      "lessonId": "ener_f7",
      "question": "Sur un diagramme $\\log P$–$h$, une transformation de détente à travers un <strong>détendeur</strong> est représentée par :",
      "choices": [
        "Une droite <strong>verticale</strong> ($h_4 = h_3$, isenthalpique)",
        "Une droite horizontale ($P = \\text{cte}$)",
        "Une courbe isentropique",
        "Un point unique"
      ],
      "answer": 0,
      "explanation": "La détente dans un détendeur adiabatique sans travail se fait à enthalpie constante ($h_4 = h_3$)."
    },
    {
      "lessonId": "ener_f7",
      "question": "Sur un cycle frigorifique, on lit $h_1 = 400$, $h_2 = 450$ et $h_3 = h_4 = 250\\text{ kJ/kg}$. Quel est le $\\text{COP}_{\\text{chaud}} = (h_2 - h_3) / (h_2 - h_1)$ ?",
      "choices": [
        "$4{,}0$",
        "$3{,}0$",
        "$5{,}0$",
        "$2{,}0$"
      ],
      "answer": 0,
      "explanation": "$\\text{COP} = (450 - 250) / (450 - 400) = 200 / 50 = 4{,}0$ (et $\\text{EER} = 150 / 50 = 3{,}0$)."
    },
    {
      "lessonId": "ener_f7",
      "question": "Pourquoi assure-t-on une <strong>surchauffe</strong> de quelques degrés en sortie d'évaporateur avant l'aspiration du compresseur ?",
      "choices": [
        "Pour éviter que du fluide liquide n'entre dans le compresseur (coup de liquide)",
        "Pour faire geler l'évaporateur",
        "Pour réduire la température de condensation",
        "Pour augmenter la pression d'évaporation"
      ],
      "answer": 0,
      "explanation": "Un liquide étant incompressible, son entrée dans le compresseur le détruirait mécaniquement."
    },
    {
      "lessonId": "ener_f7",
      "question": "Lorsqu'on chauffe de l'air humide dans une batterie chaude (sans apport d'eau), comment évoluent son humidité absolue $r$ et son humidité relative $\\varphi$ ?",
      "choices": [
        "$r$ reste constante et $\\varphi$ <strong>diminue</strong>",
        "$r$ augmente et $\\varphi$ augmente",
        "$r$ diminue et $\\varphi$ reste constante",
        "Les deux restent constantes"
      ],
      "answer": 0,
      "explanation": "La masse d'eau par kg d'air sec ($r$) ne change pas, mais l'air chaud s'éloigne de la saturation donc $\\varphi$ baisse."
    },
    {
      "lessonId": "ener_f1",
      "question": "Dans la loi de Stefan-Boltzmann ($\\Phi = \\varepsilon \\sigma S T^4$), en quelle unité doit impérativement être exprimée la température $T$ ?",
      "choices": [
        "En <strong>Kelvins ($\\text{K}$)</strong>",
        "En degrés Celsius ($^\\circ\\text{C}$)",
        "En Watts ($\\text{W}$)",
        "Peu importe"
      ],
      "answer": 0,
      "explanation": "Comme $T$ est élevé à la puissance 4 (et non un écart $\\Delta T$), il faut impérativement des Kelvins !"
    }
  ]
};
