window.AGREG_DATA.pedago = {
  "id": "pedago",
  "shortTitle": "8. Pédagogie & SysML",
  "title": "Pédagogie STI2D/SI, SysML, Multiphysique & BIM",
  "icon": "🎓",
  "criticite": "Indispensable",
  "epreuve": "Épreuve 1 (100 % — jusqu'à 40 % note) & BIM E2",
  "ready": true,
  "description": "Le levier de rentabilité n°1 en Épreuve 1 (souvent 30 à 40 % de la note !) : maîtriser SysML, les chaînes d'énergie/information, la modélisation multiphysique Simscape, le BIM (E2), la conduite de projet et les 4 gabarits clés en main attendus par le jury (séquence, protocole expérimental, fiche connaissances, grille par indicateurs observables).",
  "lessons": [
    {
      "id": "ped_f1",
      "shortTitle": "F1. SysML & Chaînes E/I",
      "title": "Fiche 1 — Lire et exploiter SysML (req, bdd, ibd, stm) & Chaînes d'énergie / d'information",
      "criticite": "Indispensable",
      "readTime": "14 min",
      "annales": "100 % des Épreuves 1 (2022–2026) — Cahier des charges LuneXplorer, Méthaniseur, Roland-Garros",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>SysML (Systems Modeling Language) :</strong> langage graphique normalisé qui décrit un système complexe selon 3 vues : <strong>Exigences</strong> (<code>req</code>), <strong>Structure</strong> (<code>bdd</code>, <code>ibd</code>) et <strong>Comportement</strong> (<code>stm</code>, <code>seq</code>, <code>act</code>).</li>\n                <li><strong>Diagramme des exigences (<code>req</code>) :</strong> chaque exigence a un <strong>id</strong> (ex. <code>1.30.2.1.2</code>) et un <strong>texte chiffré</strong> (critère + niveau + flexibilité).</li>\n                <li><strong>Les 4 liens stéréotypés à connaître par cœur :</strong>\n                  <ul>\n                    <li><code>«satisfy»</code> (satisfaire) : un composant matériel (bloc) répond à une exigence.</li>\n                    <li><code>«verify»</code> (vérifier) : un essai ou une simulation vérifie une exigence.</li>\n                    <li><code>«refine»</code> (affiner) : un diagramme précise une exigence.</li>\n                    <li><code>«deriveReqt»</code> (dériver) : une exigence technique découle d'une exigence client.</li>\n                  </ul>\n                </li>\n                <li><strong><code>bdd</code> vs <code>ibd</code> :</strong> le <code>bdd</code> montre la <em>composition</em> (losange noir $\\blacklozenge$ = « est composé de ») ; l'<code>ibd</code> montre les <em>flux internes</em> (Matière, Énergie, Information) entre les ports des composants.</li>\n                <li><strong>Chaînes fonctionnelles (lien direct avec l'<code>ibd</code>) :</strong> Chaîne d'information (<strong>Acquérir $\\to$ Traiter $\\to$ Communiquer</strong>) qui pilote la Chaîne d'énergie (<strong>Alimenter $\\to$ Distribuer $\\to$ Convertir $\\to$ Transmettre</strong>).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Les 4 diagrammes SysML qui tombent en Épreuve 1",
          "html": "\n                      <p>En Épreuve 1, les premières pages du dossier technique sont presque toujours des diagrammes SysML. Ne les survolle pas : c'est là que se cachent les <strong>valeurs seuils</strong> à comparer avec tes résultats de calcul !</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 175\" width=\"440\" height=\"168\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"syArr\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <text x=\"230\" y=\"19\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">Les 4 diagrammes SysML incontournables en Épreuve 1</text>\n\n    <!-- req -->\n    <rect x=\"8\" y=\"30\" width=\"214\" height=\"62\" rx=\"7\" fill=\"rgba(220,38,38,0.06)\" stroke=\"#dc2626\" stroke-width=\"1.6\"/>\n    <text x=\"20\" y=\"47\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">1. req — Exigences (CdC)</text>\n    <text x=\"20\" y=\"63\" font-size=\"9.5\" fill=\"#334155\">Critères chiffrés + niveaux (ex. 3g, ≤ 22 tr/min)</text>\n    <text x=\"20\" y=\"79\" font-size=\"9.2\" font-weight=\"bold\" fill=\"#991b1b\">Liens : «satisfy», «verify», «refine»</text>\n\n    <!-- bdd -->\n    <rect x=\"236\" y=\"30\" width=\"216\" height=\"62\" rx=\"7\" fill=\"rgba(37,99,235,0.06)\" stroke=\"#2563eb\" stroke-width=\"1.6\"/>\n    <text x=\"248\" y=\"47\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#2563eb\">2. bdd — Définition de Blocs</text>\n    <text x=\"248\" y=\"63\" font-size=\"9.5\" fill=\"#334155\">Architecture matérielle (QUI compose QUOI ?)</text>\n    <text x=\"248\" y=\"79\" font-size=\"9.2\" font-weight=\"bold\" fill=\"#1e3a8a\">Losange noir ◆ = composition</text>\n\n    <!-- ibd -->\n    <rect x=\"8\" y=\"102\" width=\"214\" height=\"62\" rx=\"7\" fill=\"rgba(22,163,74,0.06)\" stroke=\"#16a34a\" stroke-width=\"1.6\"/>\n    <text x=\"20\" y=\"119\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#166534\">3. ibd — Blocs Internes (Flux)</text>\n    <text x=\"20\" y=\"135\" font-size=\"9.5\" fill=\"#334155\">Connecteurs entre composants (M, E, I)</text>\n    <text x=\"20\" y=\"151\" font-size=\"9.2\" font-weight=\"bold\" fill=\"#166534\">Flux Matière, Énergie (P, C, ω), Info</text>\n\n    <!-- stm / seq -->\n    <rect x=\"236\" y=\"102\" width=\"216\" height=\"62\" rx=\"7\" fill=\"rgba(245,158,11,0.08)\" stroke=\"#d97706\" stroke-width=\"1.6\"/>\n    <text x=\"248\" y=\"119\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#b45309\">4. stm / seq — Comportement</text>\n    <text x=\"248\" y=\"135\" font-size=\"9.5\" fill=\"#334155\">stm = États / Transitions (marche, arrêt, défaut)</text>\n    <text x=\"248\" y=\"151\" font-size=\"9.2\" font-weight=\"bold\" fill=\"#92400e\">seq = Échanges chronologiques (messages)</text>\n  </svg>\n  <div class=\"svg-caption\">En E1, lis TOUJOURS le diagramme « req » en premier : chaque calcul technique vise à vérifier une exigence numérotée (ex. id 1.30.2.1.2) !</div>\n</div>\n\n                      <p><strong>Réflexe de rédaction en fin de question E1 :</strong> cite TOUJOURS le numéro exact de l'exigence SysML ! Exemple : <em>« On trouve $N = 19{,}86\\text{ tr/min} < 22\\text{ tr/min}$ : l'exigence 1.30.2.1.2 est donc <strong>validée</strong>. »</em></p>\n                    "
        },
        {
          "heading": "2. Chaîne d'information & Chaîne d'énergie (Traduction directe de l'ibd)",
          "html": `
            <p>Au lycée (Première et Terminale STI2D / SI), tout système pluri-technologique se décrit par ses deux chaînes fonctionnelles en parallèle, qui correspondent exactement aux flux de l'<code>ibd</code> :</p>
            <div class="svg-figure">
              <svg viewBox="0 0 460 155" width="440" height="148" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <marker id="chArrB" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#2563eb"/></marker>
                  <marker id="chArrO" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#d97706"/></marker>
                </defs>
                <!-- Chaîne d'information (Haut) -->
                <text x="12" y="18" font-size="10" font-weight="bold" fill="#2563eb">Chaîne d'INFORMATION (Flux Info)</text>
                <rect x="12" y="26" width="120" height="36" rx="6" fill="rgba(37,99,235,0.10)" stroke="#2563eb"/>
                <text x="72" y="42" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e3a8a">Acquérir</text>
                <text x="72" y="55" text-anchor="middle" font-size="8.2" fill="#475569">Capteurs, codeurs</text>
                <line x1="132" y1="44" x2="162" y2="44" stroke="#2563eb" stroke-width="2" marker-end="url(#chArrB)"/>

                <rect x="166" y="26" width="124" height="36" rx="6" fill="rgba(37,99,235,0.10)" stroke="#2563eb"/>
                <text x="228" y="42" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e3a8a">Traiter</text>
                <text x="228" y="55" text-anchor="middle" font-size="8.2" fill="#475569">Automate, µC, PID</text>
                <line x1="290" y1="44" x2="320" y2="44" stroke="#2563eb" stroke-width="2" marker-end="url(#chArrB)"/>

                <rect x="324" y="26" width="124" height="36" rx="6" fill="rgba(37,99,235,0.10)" stroke="#2563eb"/>
                <text x="386" y="42" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e3a8a">Communiquer</text>
                <text x="386" y="55" text-anchor="middle" font-size="8.2" fill="#475569">IHM, bus CAN/Modbus</text>

                <!-- Ordre vers Distribuer -->
                <line x1="228" y1="62" x2="178" y2="92" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2" marker-end="url(#chArrO)"/>
                <text x="172" y="80" font-size="8.5" font-weight="bold" fill="#dc2626">Ordres</text>

                <!-- Chaîne d'énergie (Bas) -->
                <text x="12" y="88" font-size="10" font-weight="bold" fill="#b45309">Chaîne d'ÉNERGIE (Flux Puissance)</text>
                <rect x="12" y="96" width="94" height="40" rx="6" fill="rgba(245,158,11,0.12)" stroke="#d97706"/>
                <text x="59" y="113" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#92400e">Alimenter</text>
                <text x="59" y="127" text-anchor="middle" font-size="8" fill="#475569">Réseau, batterie</text>
                <line x1="106" y1="116" x2="122" y2="116" stroke="#d97706" stroke-width="2" marker-end="url(#chArrO)"/>

                <rect x="126" y="96" width="96" height="40" rx="6" fill="rgba(245,158,11,0.12)" stroke="#d97706"/>
                <text x="174" y="113" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#92400e">Distribuer</text>
                <text x="174" y="127" text-anchor="middle" font-size="8" fill="#475569">Variateur, relais</text>
                <line x1="222" y1="116" x2="238" y2="116" stroke="#d97706" stroke-width="2" marker-end="url(#chArrO)"/>

                <rect x="242" y="96" width="96" height="40" rx="6" fill="rgba(245,158,11,0.12)" stroke="#d97706"/>
                <text x="290" y="113" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#92400e">Convertir</text>
                <text x="290" y="127" text-anchor="middle" font-size="8" fill="#475569">Moteur, vérin, PAC</text>
                <line x1="338" y1="116" x2="354" y2="116" stroke="#d97706" stroke-width="2" marker-end="url(#chArrO)"/>

                <rect x="358" y="96" width="90" height="40" rx="6" fill="rgba(22,163,74,0.12)" stroke="#16a34a"/>
                <text x="403" y="113" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#166534">Transmettre</text>
                <text x="403" y="127" text-anchor="middle" font-size="8" fill="#475569">Réducteur, roue</text>
              </svg>
              <div class="svg-caption">Les 7 fonctions génériques : le bloc Traiter envoie des ordres au bloc Distribuer (pré-actionneur) pour piloter la puissance !</div>
            </div>
          `
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Confondre <code>bdd</code> et <code>ibd</code> :</strong> le <code>bdd</code> (Block Definition Diagram) liste les briques et leur hiérarchie ; l'<code>ibd</code> (Internal Block Diagram) montre comment les briques sont <strong>reliées entre elles</strong> par des flux !</li>\n                <li><strong>Confondre <code>«satisfy»</code> et <code>«verify»</code> :</strong> un moteur <em>satisfait</em> (<code>«satisfy»</code>) l'exigence de couple ; un essai au banc ou une simulation Simscape <em>vérifie</em> (<code>«verify»</code>) cette exigence.</li>\n                <li><strong>Oublier de conclure par rapport à l'exigence SysML</strong> après un calcul technique (reproche récurrent du jury).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (lecture rapide SysML — type E1 2026) :</strong> Sur le diagramme <code>req</code> du LuneXplorer, l'exigence <code>1.30.2</code> (« Reproduire 3g ») est reliée par <code>«satisfy»</code> au bloc <em>Motoréducteur</em> et par <code>«verify»</code> au cas de test <em>Essai accéléromètre</em>. 1) Interpréter ces deux liens. 2) Quel diagramme SysML consulter pour identifier la puissance transmise entre le motoréducteur et la roue de friction ?</p>\n              <p><strong>1. Interprétation :</strong> Le <em>Motoréducteur</em> est la solution technique choisie pour répondre à l'exigence <code>1.30.2</code> (<code>«satisfy»</code>). L'<em>Essai accéléromètre</em> est le protocole de mesure qui prouve que le critère 3g est atteint (<code>«verify»</code>).</p>\n              <p><strong>2. Diagramme des flux :</strong> Pour visualiser les flux d'énergie (couple, vitesse) échangés entre les composants internes, on consulte l'<strong><code>ibd</code> (Internal Block Diagram)</strong>.</p>\n            "
    },
    {
      "id": "ped_f2",
      "shortTitle": "F2. Multiphysique & BIM",
      "title": "Fiche 2 — Modélisation Multiphysique (Simscape : Effort/Flux, 3 Écarts) & Démarche BIM",
      "criticite": "Indispensable",
      "readTime": "14 min",
      "annales": "E1 2025 & E1 2026 (Simscape & 3 écarts), E2 2023 (BIM, maquette numérique, IFC)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Modélisation acausale (Simscape / Modelica) :</strong> chaque lien physique transporte simultanément deux grandeurs conjuguées — une variable d'<strong>Effort</strong> (potentiel / « across ») et une variable de <strong>Flux</strong> (débit / « through ») — dont le produit est la <strong>Puissance</strong> (sauf en thermique où le flux est déjà en Watts !).</li>\n                <li><strong>La démarche SII des 3 Écarts :</strong>\n                  <ol style=\"margin:4px 0;\">\n                    <li><strong>Écart 1 (Attendu / Simulé) :</strong> le modèle respecte-t-il le cahier des charges ?</li>\n                    <li><strong>Écart 2 (Attendu / Mesuré) :</strong> le système réel respecte-t-il le cahier des charges ?</li>\n                    <li><strong>Écart 3 (Simulé / Mesuré) :</strong> le modèle numérique est-il fidèle au réel ? (Sinon : recaler les paramètres ou affiner les hypothèses : frottements, pertes, inertie !).</li>\n                  </ol>\n                </li>\n                <li><strong>Démarche OpenBIM (norme ISO 19650 — E2) :</strong>\n                  <ul>\n                    <li><strong>IFC</strong> (Industry Foundation Classes) : format ouvert d'échange interopérable (géométrie 3D + propriétés thermiques/mécaniques).</li>\n                    <li><strong>BCF</strong> (BIM Collaboration Format) : fichier léger de suivi des conflits (clashs) et remarques entre lots (CVC, Structure, Archi).</li>\n                    <li><strong>CDE</strong> (Environnement Commun de Données, ex. ACC) : plateforme partagée unique avec statuts (En cours, Partagé, Publié, Archivé).</li>\n                    <li><strong>LOD / ND</strong> (100 esquisse $\\to$ 200 APS $\\to$ 300 APD/PRO $\\to$ 400 EXE $\\to$ 500 DOE/Exploitation).</li>\n                  </ul>\n                </li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Le tableau des analogies Multiphysiques (Effort × Flux = Puissance)",
          "html": "\n                      <table class=\"data-table\">\n                        <thead><tr><th>Domaine physique</th><th>Variable d'Effort (potentiel)</th><th>Variable de Flux (débit)</th><th>Puissance transmise</th></tr></thead>\n                        <tbody>\n                          <tr><td><strong>Mécanique Translation</strong></td><td>Force $F$ [$\\text{N}$]</td><td>Vitesse $V$ [$\\text{m/s}$]</td><td>$P = F \\cdot V$ [$\\text{W}$]</td></tr>\n                          <tr><td><strong>Mécanique Rotation</strong></td><td>Couple $C$ [$\\text{N}\\cdot\\text{m}$]</td><td>Vitesse angulaire $\\omega$ [$\\text{rad/s}$]</td><td>$P = C \\cdot \\omega$ [$\\text{W}$]</td></tr>\n                          <tr><td><strong>Électricité</strong></td><td>Tension $U$ [$\\text{V}$]</td><td>Courant $I$ [$\\text{A}$]</td><td>$P = U \\cdot I$ [$\\text{W}$]</td></tr>\n                          <tr><td><strong>Hydraulique / Fluides</strong></td><td>Pression $P$ [$\\text{Pa}$]</td><td>Débit volumique $Q_v$ [$\\text{m}^3/\\text{s}$]</td><td>$P = P \\cdot Q_v$ [$\\text{W}$]</td></tr>\n                          <tr><td><strong>Thermique</strong></td><td>Température $T$ [$\\text{K}$]</td><td>Flux thermique $\\Phi$ [$\\text{W}$]</td><td>$\\Phi$ est déjà en $\\text{W}$ !</td></tr>\n                        </tbody>\n                      </table>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 175\" width=\"440\" height=\"168\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Triangle des 3 écarts -->\n    <rect x=\"6\" y=\"8\" width=\"222\" height=\"158\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"117\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">Démarche SII : les 3 Écarts</text>\n    <!-- Triangle -->\n    <polygon points=\"117,44 38,136 196,136\" fill=\"rgba(37,99,235,0.07)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <rect x=\"74\" y=\"34\" width=\"86\" height=\"22\" rx=\"4\" fill=\"#dc2626\"/>\n    <text x=\"117\" y=\"49\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#ffffff\">Attendu (CdC)</text>\n    <rect x=\"14\" y=\"128\" width=\"84\" height=\"22\" rx=\"4\" fill=\"#2563eb\"/>\n    <text x=\"56\" y=\"143\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#ffffff\">Simulé (Modèle)</text>\n    <rect x=\"136\" y=\"128\" width=\"84\" height=\"22\" rx=\"4\" fill=\"#16a34a\"/>\n    <text x=\"178\" y=\"143\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#ffffff\">Mesuré (Réel)</text>\n    <text x=\"58\" y=\"88\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"bold\" fill=\"#b45309\">Écart 1</text>\n    <text x=\"174\" y=\"88\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"bold\" fill=\"#166534\">Écart 2</text>\n    <text x=\"117\" y=\"124\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"bold\" fill=\"#2563eb\">Écart 3 (Valider modèle)</text>\n\n    <!-- Droite : OpenBIM / IFC / BCF -->\n    <rect x=\"236\" y=\"8\" width=\"218\" height=\"158\" rx=\"8\" fill=\"rgba(22,163,74,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"345\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#166534\">Démarche OpenBIM (ISO 19650)</text>\n    <rect x=\"250\" y=\"38\" width=\"190\" height=\"28\" rx=\"5\" fill=\"#ffffff\" stroke=\"#2563eb\"/>\n    <text x=\"345\" y=\"56\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#1e3a8a\">IFC = Format ouvert d'échange 3D + data</text>\n    <rect x=\"250\" y=\"74\" width=\"190\" height=\"28\" rx=\"5\" fill=\"#ffffff\" stroke=\"#d97706\"/>\n    <text x=\"345\" y=\"92\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#92400e\">BCF = Fiches clashs / commentaires</text>\n    <rect x=\"250\" y=\"110\" width=\"190\" height=\"28\" rx=\"5\" fill=\"#ffffff\" stroke=\"#16a34a\"/>\n    <text x=\"345\" y=\"128\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#166534\">CDE = Environnement Commun (ACC)</text>\n    <text x=\"345\" y=\"155\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#475569\">LOD 100 → 200 → 300 → 400 → 500 (DOE)</text>\n  </svg>\n  <div class=\"svg-caption\">Deux piliers modernes des épreuves : le triangle des 3 écarts (Simscape / E1) et la collaboration OpenBIM (IFC, BCF, CDE / E2).</div>\n</div>\n\n                      <p><em>Explore le <strong>Labo 1 interactif</strong> pour manipuler les 5 domaines Simscape et simuler l'analyse pédagogique des 3 écarts !</em></p>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Confondre modélisation causale (Simulink : blocs orientés entrée $\\to$ sortie) et acausale (Simscape : liens physiques bidirectionnels) :</strong> dans Simscape, un moteur « sent » la réaction de la charge via le lien physique sans boucle de retour manuelle !</li>\n                <li><strong>Confondre IFC et BCF en BIM :</strong> l'IFC contient la <em>maquette 3D complète + données</em> ; le BCF ne contient que les <em>tickets de clashs / vues caméras</em> (très léger).</li>\n                <li><strong>Expliquer un Écart 3 (Simulé $\\neq$ Mesuré) par « erreur de calcul » :</strong> le jury attend des <strong>causes physiques précises</strong> (frottements secs/visqueux négligés, rendement supposé constant, jeux mécaniques, incertitude capteur).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (analyse Écart 3 — type E1 2026) :</strong> Sur le LuneXplorer, la simulation Simscape prédit un courant moteur de $24{,}5\\text{ A}$ alors que la mesure réelle donne $27{,}2\\text{ A}$ ($+11\\,\\%$). Proposer 2 hypothèses physiques expliquant cet écart et 1 action de recalage du modèle.</p>\n              <p><strong>1. Causes physiques plausibles :</strong><br>\n              • Frottements visqueux/secs dans les roulements et résistance aérodynamique des cabines négligés ou sous-estimés dans le modèle.<br>\n              • Rendement réel du réducteur ou de la roue de friction inférieur à la valeur catalogue nominale.</p>\n              <p><strong>2. Action de recalage :</strong> Ajouter un bloc <em>Rotational Friction</em> (couple résistant $C_0 + f\\omega$) dans le modèle Simscape et ajuster ses paramètres par essai de ralentissement à vide jusqu'à ramener l'Écart 3 sous $5\\,\\%$.</p>\n            "
    },
    {
      "id": "ped_f3",
      "shortTitle": "F3. Référentiels, Séquence & Projet",
      "title": "Fiche 3 — Référentiels STI2D/SI : Concevoir une Séquence & Conduire un Projet",
      "criticite": "Indispensable",
      "readTime": "16 min",
      "annales": "E1 2022, E1 2023, E1 2024, E1 2025, E1 2026 (Partie pédagogique — jusqu'à 40 % de la note !)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Les deux grandes filières du lycée en SII (BO 2019) :</strong>\n                  <ul>\n                    <li><strong>Voie Technologique — Bac STI2D :</strong> Première = <strong>I2D</strong> (Ingénierie et Développement Durable, 9 h) + IT (3 h) ; Terminale = <strong>2I2D</strong> (12 h, tronc commun + enseignement spécifique <strong>AC</strong> Architecture & Construction, <strong>EE</strong> Énergies & Environnement, ITEC ou SIN). Démarche concrète, inductive, fort poids des activités pratiques et du projet de 72 h.</li>\n                    <li><strong>Voie Générale — Spécialité SI :</strong> Première (4 h) & Terminale (6 h + 2 h Physique) ; forte coloration <strong>modélisation mathématique, multiphysique, Python et démarche des 3 écarts</strong> (projet de 48 h en Tle).</li>\n                  </ul>\n                </li>\n                <li><strong>Les 5 compétences majeures du BO (à citer explicitement !) :</strong>\n                  <strong>O1/C1</strong> Analyser (SysML, besoins) • <strong>O2/C2</strong> Modéliser (méca, énergie, info) • <strong>O3/C3</strong> Résoudre / Simuler • <strong>O4/C4</strong> Expérimenter (protocole, mesures, 3 écarts) • <strong>O5/C5</strong> Communiquer (synthèse, argumentaire).\n                </li>\n                <li><strong>Structure type d'une séquence (6 à 12 h) :</strong> Problématique contextualisée $\\to$ Séances d'investigation (TD/TP/Simu) $\\to$ Synthèse / Institutionnalisation $\\to$ Évaluation sommative + Remédiation.</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Structurer une séquence qui marque des points (et éviter le « générique »)",
          "html": "\n                      <p>Le reproche n°1 du jury sur la partie pédagogique est le <strong>« copier-coller générique »</strong> (recracher une trame toute faite sans lien avec le système du sujet). Chaque séance de ton tableau doit nommer <strong>le système réel du dossier</strong>, <strong>l'activité précise des élèves</strong> et <strong>la trace écrite produite</strong> :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 155\" width=\"440\" height=\"148\" xmlns=\"http://www.w3.org/2000/svg\">\n    <defs>\n      <marker id=\"sqArr\" markerWidth=\"6\" markerHeight=\"6\" refX=\"5\" refY=\"3\" orient=\"auto\"><path d=\"M0,0 L6,3 L0,6 Z\" fill=\"#2563eb\"/></marker>\n    </defs>\n    <text x=\"230\" y=\"19\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">Architecture d'une Séquence Pédagogique STI2D / SI (6 à 12 h)</text>\n\n    <!-- 1. Problématique -->\n    <rect x=\"8\" y=\"34\" width=\"94\" height=\"72\" rx=\"7\" fill=\"rgba(220,38,38,0.10)\" stroke=\"#dc2626\" stroke-width=\"1.8\"/>\n    <text x=\"55\" y=\"53\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">1. Accroche</text>\n    <text x=\"55\" y=\"69\" text-anchor=\"middle\" font-size=\"8.8\" fill=\"#334155\">Système réel +</text>\n    <text x=\"55\" y=\"82\" text-anchor=\"middle\" font-size=\"8.8\" fill=\"#334155\">Problématique</text>\n    <text x=\"55\" y=\"96\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"bold\" fill=\"#991b1b\">(1 h)</text>\n\n    <line x1=\"102\" y1=\"70\" x2=\"118\" y2=\"70\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#sqArr)\"/>\n\n    <!-- 2. Activités / TP -->\n    <rect x=\"122\" y=\"34\" width=\"106\" height=\"72\" rx=\"7\" fill=\"rgba(37,99,235,0.10)\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n    <text x=\"175\" y=\"53\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#2563eb\">2. Investigation</text>\n    <text x=\"175\" y=\"69\" text-anchor=\"middle\" font-size=\"8.8\" fill=\"#334155\">TD + TP mesures</text>\n    <text x=\"175\" y=\"82\" text-anchor=\"middle\" font-size=\"8.8\" fill=\"#334155\">+ Simu (3 écarts)</text>\n    <text x=\"175\" y=\"96\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"bold\" fill=\"#1e3a8a\">(4 à 6 h)</text>\n\n    <line x1=\"228\" y1=\"70\" x2=\"244\" y2=\"70\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#sqArr)\"/>\n\n    <!-- 3. Structuration -->\n    <rect x=\"248\" y=\"34\" width=\"96\" height=\"72\" rx=\"7\" fill=\"rgba(245,158,11,0.12)\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n    <text x=\"296\" y=\"53\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#b45309\">3. Synthèse</text>\n    <text x=\"296\" y=\"69\" text-anchor=\"middle\" font-size=\"8.8\" fill=\"#334155\">Institutionnalisation</text>\n    <text x=\"296\" y=\"82\" text-anchor=\"middle\" font-size=\"8.8\" fill=\"#334155\">Fiche connaissances</text>\n    <text x=\"296\" y=\"96\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"bold\" fill=\"#92400e\">(1 à 2 h)</text>\n\n    <line x1=\"344\" y1=\"70\" x2=\"360\" y2=\"70\" stroke=\"#2563eb\" stroke-width=\"2\" marker-end=\"url(#sqArr)\"/>\n\n    <!-- 4. Évaluation -->\n    <rect x=\"364\" y=\"34\" width=\"88\" height=\"72\" rx=\"7\" fill=\"rgba(22,163,74,0.12)\" stroke=\"#16a34a\" stroke-width=\"1.8\"/>\n    <text x=\"408\" y=\"53\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#166534\">4. Évaluation</text>\n    <text x=\"408\" y=\"69\" text-anchor=\"middle\" font-size=\"8.8\" fill=\"#334155\">Sommative +</text>\n    <text x=\"408\" y=\"82\" text-anchor=\"middle\" font-size=\"8.8\" fill=\"#334155\">Remédiation</text>\n    <text x=\"408\" y=\"96\" text-anchor=\"middle\" font-size=\"8.5\" font-weight=\"bold\" fill=\"#166534\">(1 à 2 h)</text>\n\n    <text x=\"230\" y=\"132\" text-anchor=\"middle\" font-size=\"10.2\" font-weight=\"bold\" fill=\"#dc2626\">Règle d'or jury : TOUJOURS citer la classe exacte, la compétence du BO et le système du sujet !</text>\n  </svg>\n  <div class=\"svg-caption\">Une séquence n'est jamais une suite de cours magistraux : elle suit une démarche inductive (problème réel → investigation → synthèse → évaluation).</div>\n</div>\n\n                      <table class=\"data-table\">\n                        <thead><tr><th>Séance</th><th>Durée / Orga</th><th>Activité élève contextualisée</th><th>Compétence BO</th><th>Livrable / Trace</th></tr></thead>\n                        <tbody>\n                          <tr><td><strong>S1 — Accroche</strong></td><td>1 h (Classe entière)</td><td>Étude du diagramme <code>req</code> du système + formulation de la problématique</td><td>Analyser (C1)</td><td>Carte mentale / Problématique</td></tr>\n                          <tr><td><strong>S2 — Modélisation</strong></td><td>2 h (TD / Demi-gr.)</td><td>Isolement, BAME, PFD/TEC ou bilan thermique sur le sous-système</td><td>Modéliser (C2)</td><td>Fiche calcul guidée</td></tr>\n                          <tr><td><strong>S3 — TP &amp; Simu</strong></td><td>3 h (Îlots / TP)</td><td>Mesure sur banc + simulation Simscape / Python + calcul des 3 écarts</td><td>Expérimenter (C4)</td><td>Compte-rendu + graphe</td></tr>\n                          <tr><td><strong>S4 — Synthèse</strong></td><td>1 h (Classe entière)</td><td>Institutionnalisation collective des savoirs + exercices flash</td><td>Communiquer (C5)</td><td><strong>Fiche Connaissances A4</strong></td></tr>\n                          <tr><td><strong>S5 — Évaluation</strong></td><td>1 h (Individuel)</td><td>Devoir sommatif contextualisé sur un cas proche + remédiation</td><td>C1, C2, C4</td><td>Copie + Grille 3 niveaux</td></tr>\n                        </tbody>\n                      </table>\n                    "
        },
        {
          "heading": "2. Conduite de projet (48 h SI / 72 h STI2D) & Évaluation de l'oral",
          "html": `
            <ul>
              <li><strong>Pilotage par jalons (Diagramme de Gantt) :</strong> on découpe le projet en tâches avec antériorités, durées et <strong>chemin critique</strong>, ponctué de <strong>3 revues de projet</strong> :
                <ul>
                  <li><strong>Revue 1 (Cadrage) :</strong> analyse du besoin, diagramme <code>req</code>, répartition des tâches en îlot.</li>
                  <li><strong>Revue 2 (Conception &amp; Simulation) :</strong> choix techniques argumentés, modèle Simscape / maquette IFC, premiers écarts.</li>
                  <li><strong>Revue 3 (Prototype &amp; Validation) :</strong> mesures réelles sur maquette, bilan des 3 écarts, préparation du Grand Oral.</li>
                </ul>
              </li>
              <li><strong>Évaluation de l'oral (Grand Oral / Soutenance) :</strong> séparer clairement les critères de <strong>fond scientifique</strong> (rigueur, vocabulaire technique, réponse aux questions) et de <strong>forme</strong> (posture, gestion du temps, clarté du support).</li>
            </ul>
          `
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Confondre Séquence et Séance :</strong> une <strong>séquence</strong> est un chapitre complet (6 à 12 h) répondant à une problématique ; une <strong>séance</strong> est un créneau de cours/TP (1 h à 3 h) à l'intérieur de la séquence.</li>\n                <li><strong>Oublier les prérequis et le placement dans la progression annuelle :</strong> précise toujours ce que les élèves savent déjà avant la séquence (ex. « après la séquence sur le PFS et les conversions SI »).</li>\n                <li><strong>Mettre un cours magistral de 3 h au début :</strong> en STI2D/SI, on privilégie l'<strong>approche inductive</strong> (on part du problème technique réel et de l'activité, puis on institutionnalise !).</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (cadrage de séquence — type E1 2026) :</strong> Proposer le cadrage d'une séquence de Terminale SI (8 h) centrée sur la validation de la motorisation du LuneXplorer (exigence <code>1.30.2</code> : $3g$ et $\\le 0{,}1g$ latéral).</p>\n              <p><strong>• Niveau &amp; Placement :</strong> Terminale Spécialité SI — Trimestre 2 (après cinématique plane et PFD en translation).</p>\n              <p><strong>• Problématique :</strong> <em>« Comment dimensionner et valider la motorisation d'une centrifugeuse pour garantir $3g$ au passager sans dépasser $0{,}1g$ latéral ? »</em></p>\n              <p><strong>• Compétences visées :</strong> Analyser le <code>req</code> (C1), Modéliser par PFD/TEC en rotation (C2), Simuler sous Simscape/Python et comparer aux mesures (C3/C4).</p>\n              <p><strong>• Déroulé :</strong> S1 Découverte &amp; Cinématique (2 h) $\\to$ S2 Modélisation PFD/TEC &amp; Chaîne de puissance (2 h) $\\to$ S3 TP Mesure sur maquette + Filtrage Python + 3 Écarts (2 h) $\\to$ S4 Synthèse (1 h) $\\to$ S5 Évaluation (1 h).</p>\n            "
    },
    {
      "id": "ped_f4",
      "shortTitle": "F4. Gabarit Protocole Expérimental",
      "title": "Fiche 4 — Gabarit express : Rédiger un Protocole Expérimental complet (DR E1)",
      "criticite": "Indispensable",
      "readTime": "12 min",
      "annales": "E1 2025 (protocole mesure agitateur), E1 2026 (protocole validation accélération/vitesse)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Les 6 rubriques obligatoires d'un protocole expérimental (à dérouler dans cet ordre) :</strong>\n                  <ol style=\"margin:4px 0;\">\n                    <li><strong>Objectif &amp; Exigence SysML visée</strong> (valeur seuil attendue).</li>\n                    <li><strong>Grandeur mesurée &amp; Chaîne de mesure</strong> (capteur, étendue de mesure, précision, emplacement exact).</li>\n                    <li><strong>Paramètres d'acquisition</strong> (fréquence $f_{\\text{ech}}$ respectant Shannon, durée de l'essai, format CSV/Excel).</li>\n                    <li><strong>Mode opératoire pas à pas + Sécurité</strong> (EPI, carters, arrêt d'urgence, zéro/tarage capteur, répétabilité sur 3 essais).</li>\n                    <li><strong>Exploitation des mesures</strong> (filtrage numérique si bruit, calcul grandeur dérivée, incertitude).</li>\n                    <li><strong>Conclusion via les 3 Écarts</strong> (comparaison au CdC et au modèle numérique).</li>\n                  </ol>\n                </li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. La check-list visuelle des 6 blocs du Protocole",
          "html": "\n                      <p>Quand le sujet te demande de rédiger un protocole expérimental pour des élèves de STI2D ou SI (ou sur un Document Réponse dédié), utilise systématiquement cette trame en 6 blocs — aucun correcteur ne pourra te reprocher un oubli :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 155\" width=\"440\" height=\"148\" xmlns=\"http://www.w3.org/2000/svg\">\n    <text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">Les 6 blocs d'un Protocole Expérimental réussi (DR type E1 2025/2026)</text>\n    <rect x=\"10\" y=\"32\" width=\"140\" height=\"50\" rx=\"6\" fill=\"rgba(37,99,235,0.08)\" stroke=\"#2563eb\"/>\n    <text x=\"80\" y=\"50\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#2563eb\">1. Objectif &amp; Exigence</text>\n    <text x=\"80\" y=\"68\" text-anchor=\"middle\" font-size=\"8.8\" fill=\"#334155\">Quelle exigence SysML vérifie-t-on ?</text>\n\n    <rect x=\"160\" y=\"32\" width=\"140\" height=\"50\" rx=\"6\" fill=\"rgba(22,163,74,0.08)\" stroke=\"#16a34a\"/>\n    <text x=\"230\" y=\"50\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#166534\">2. Grandeur &amp; Capteur</text>\n    <text x=\"230\" y=\"68\" text-anchor=\"middle\" font-size=\"8.8\" fill=\"#334155\">Calibre, précision, emplacement</text>\n\n    <rect x=\"310\" y=\"32\" width=\"140\" height=\"50\" rx=\"6\" fill=\"rgba(245,158,11,0.10)\" stroke=\"#d97706\"/>\n    <text x=\"380\" y=\"50\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#b45309\">3. Acquisition (f_ech)</text>\n    <text x=\"380\" y=\"68\" text-anchor=\"middle\" font-size=\"8.8\" fill=\"#334155\">Durée essai, Shannon, export CSV</text>\n\n    <rect x=\"10\" y=\"92\" width=\"140\" height=\"50\" rx=\"6\" fill=\"rgba(220,38,38,0.08)\" stroke=\"#dc2626\"/>\n    <text x=\"80\" y=\"110\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">4. Mode opératoire</text>\n    <text x=\"80\" y=\"128\" text-anchor=\"middle\" font-size=\"8.8\" fill=\"#334155\">Étapes numérotées + Sécurité / EPI</text>\n\n    <rect x=\"160\" y=\"92\" width=\"140\" height=\"50\" rx=\"6\" fill=\"rgba(124,58,237,0.08)\" stroke=\"#7c3aed\"/>\n    <text x=\"230\" y=\"110\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#6d28d9\">5. Traitement données</text>\n    <text x=\"230\" y=\"128\" text-anchor=\"middle\" font-size=\"8.8\" fill=\"#334155\">Filtrage FIR, courbes, incertitudes</text>\n\n    <rect x=\"310\" y=\"92\" width=\"140\" height=\"50\" rx=\"6\" fill=\"rgba(2,132,199,0.08)\" stroke=\"#0284c7\"/>\n    <text x=\"380\" y=\"110\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#0369a1\">6. Analyse 3 Écarts</text>\n    <text x=\"380\" y=\"128\" text-anchor=\"middle\" font-size=\"8.8\" fill=\"#334155\">Validation CdC + recalage modèle</text>\n  </svg>\n  <div class=\"svg-caption\">Un protocole complet tient en 6 blocs structurés : ne jamais oublier la sécurité (EPI / arrêt d'urgence) et le réglage d'acquisition !</div>\n</div>\n\n                      <p><strong>Astuce différenciation pédagogique (très appréciée du jury !) :</strong> précise si le protocole est <strong>guidé</strong> (en Première ou pour élèves en difficulté, avec tableau de mesures prêt) ou <strong>en autonomie / démarche d'investigation</strong> (en Terminale, où les élèves choisissent eux-mêmes la fréquence d'échantillonnage et le capteur parmi un lot).</p>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Oublier la sécurité et le tarage (mise à zéro) du capteur :</strong> mentionne toujours le contrôle visuel, le port d'EPI si pertinent, le bouton d'arrêt d'urgence (AU) et la mise à zéro avant essai !</li>\n                <li><strong>Ne pas préciser les réglages d'acquisition :</strong> dire « on enregistre avec un capteur » ne suffit pas ; indique $f_{\\text{ech}}$ (ex. $100\\text{ Hz}$), la durée ($30\\text{ s}$) et le nombre de répétitions (3 essais pour la fidélité).</li>\n                <li><strong>S'arrêter à la mesure brute sans exploiter l'écart :</strong> un protocole SII se termine TOUJOURS par le calcul de l'écart relatif $\\dfrac{|\\text{mesuré} - \\text{simulé}|}{\\text{simulé}}\\times 100$ et la validation de l'exigence SysML.</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (protocole express — Mesure du rendement d'une pompe / agitateur) :</strong> Rédiger la trame du protocole permettant à un binôme de Terminale STI2D EE de vérifier le rendement global $\\eta_{\\text{tot}} \\ge 55\\,\\%$ d'un groupe motopompe.</p>\n              <p><strong>1. Objectif :</strong> Vérifier $\\eta_{\\text{tot}} = \\dfrac{P_{\\text{hyd}}}{P_{\\text{élec}}} \\ge 55\\,\\%$ au point nominal.</p>\n              <p><strong>2. Chaîne de mesure :</strong> Débitmètre électromagnétique ($Q_v$ en $\\text{m}^3/\\text{h}$), manomètres aspiration/refoulement ($\\Delta P$ en $\\text{bar}$), wattmètre triphasé ($P_{\\text{élec}}$ en $\\text{W}$).</p>\n              <p><strong>3. Sécurité &amp; Protocole :</strong> Vérifier niveau bâche et vanne ouverte $\\to$ Démarrer la pompe $\\to$ Régler le débit nominal $\\to$ Attendre la stabilisation ($30\\text{ s}$) $\\to$ Relever $Q_v, P_1, P_2, P_{\\text{élec}}$ (répéter 3 fois).</p>\n              <p><strong>4. Exploitation &amp; Validation :</strong> Calculer $P_{\\text{hyd}} = Q_v\\cdot\\Delta P$ (en unités SI !), puis $\\eta_{\\text{tot}} = P_{\\text{hyd}}/P_{\\text{élec}}$. Comparer à $55\\,\\%$ (Écart 2) et à la fiche constructeur (Écart 3).</p>\n            "
    },
    {
      "id": "ped_f5",
      "shortTitle": "F5. Fiche Connaissances & Sujet",
      "title": "Fiche 5 — Gabarit express : Fiche Connaissances (1 page A4) & Sujet d'évaluation",
      "criticite": "Indispensable",
      "readTime": "12 min",
      "annales": "E1 2024, E1 2025, E1 2026 (DR1 — Évaluation Terminale SI sur le PFD en rotation)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>L'Alignement Pédagogique (Biggs) :</strong> cohérence stricte entre <strong>Objectifs du BO</strong> $\\leftrightarrow$ <strong>Activités / Fiche connaissances</strong> $\\leftrightarrow$ <strong>Sujet d'évaluation</strong> (même niveau taxonomique !).</li>\n                <li><strong>Gabarit d'une Fiche Connaissances (1 page A4 lisible par un élève de lycée) :</strong>\n                  <ol style=\"margin:4px 0;\">\n                    <li><strong>En-tête :</strong> Niveau (ex. Tle SI), Séquence, Problématique, Compétences BO.</li>\n                    <li><strong>L'essentiel visuel :</strong> 1 schéma légendé + 2 à 3 formules encadrées avec <strong>toutes les unités SI</strong>.</li>\n                    <li><strong>Méthode en 3–4 étapes</strong> (la procédure exacte que l'élève doit reproduire).</li>\n                    <li><strong>1 Exemple résolu court</strong> (contextualisé sur le système de la séquence).</li>\n                    <li><strong>Encart « Piège à éviter »</strong> (ex. conversion $\\text{tr/min} \\to \\text{rad/s}$).</li>\n                  </ol>\n                </li>\n                <li><strong>Gabarit d'un Sujet d'évaluation calibré (ex. 1 h, DR1 E1 2026) :</strong>\n                  Mise en situation (5 lignes + 1 schéma) $\\to$ Données utiles + formules si non exigibles $\\to$ <strong>Questions progressives</strong> (Taxonomie : 1. Lecture/Identification $\\to$ 2. Application directe $\\to$ 3. Calcul/Modélisation $\\to$ 4. Analyse critique / Conclusion CdC) $\\to$ <strong>Barème transparent</strong> et corrigé détaillé.\n                </li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Respecter l'alignement pédagogique et la progressivité taxonomique",
          "html": "\n                      <p>Dans l'E1 2026 (DR1), le jury demandait de concevoir un sujet d'évaluation pour des élèves de Terminale SI. L'erreur la plus fréquente est de recopier une question de niveau Agrégation telle quelle : il faut la <strong>transposer didactiquement</strong> (découper en sous-questions guidées, fournir les données propres, adapter le vocabulaire) :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 145\" width=\"440\" height=\"138\" xmlns=\"http://www.w3.org/2000/svg\">\n    <text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">L'Alignement Pédagogique (Biggs) — Clé d'un Sujet d'Évaluation réussi</text>\n    <!-- 3 cercles / boîtes reliées -->\n    <rect x=\"14\" y=\"42\" width=\"128\" height=\"62\" rx=\"8\" fill=\"rgba(37,99,235,0.10)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n    <text x=\"78\" y=\"64\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#2563eb\">Objectifs (BO)</text>\n    <text x=\"78\" y=\"82\" text-anchor=\"middle\" font-size=\"9\" fill=\"#334155\">Compétences &amp;</text>\n    <text x=\"78\" y=\"95\" text-anchor=\"middle\" font-size=\"9\" fill=\"#334155\">Connaissances visées</text>\n\n    <line x1=\"142\" y1=\"73\" x2=\"166\" y2=\"73\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n    <text x=\"154\" y=\"66\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">↔</text>\n\n    <rect x=\"166\" y=\"42\" width=\"128\" height=\"62\" rx=\"8\" fill=\"rgba(245,158,11,0.12)\" stroke=\"#d97706\" stroke-width=\"2\"/>\n    <text x=\"230\" y=\"64\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#b45309\">Activités &amp; Fiche</text>\n    <text x=\"230\" y=\"82\" text-anchor=\"middle\" font-size=\"9\" fill=\"#334155\">TP, TD, Synthèse</text>\n    <text x=\"230\" y=\"95\" text-anchor=\"middle\" font-size=\"9\" fill=\"#334155\">(1 page A4 claire)</text>\n\n    <line x1=\"294\" y1=\"73\" x2=\"318\" y2=\"73\" stroke=\"#0f172a\" stroke-width=\"2.2\"/>\n    <text x=\"306\" y=\"66\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">↔</text>\n\n    <rect x=\"318\" y=\"42\" width=\"128\" height=\"62\" rx=\"8\" fill=\"rgba(22,163,74,0.12)\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n    <text x=\"382\" y=\"64\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#166534\">Évaluation</text>\n    <text x=\"382\" y=\"82\" text-anchor=\"middle\" font-size=\"9\" fill=\"#334155\">Questions progressives</text>\n    <text x=\"382\" y=\"95\" text-anchor=\"middle\" font-size=\"9\" fill=\"#334155\">+ Barème &amp; Grille</text>\n\n    <text x=\"230\" y=\"130\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">On n'évalue QUE ce qui a été travaillé, au niveau taxonomique exact du BO !</text>\n  </svg>\n  <div class=\"svg-caption\">Piège classique E1 : proposer un sujet d'évaluation de niveau Bac+2 alors que le programme de Terminale STI2D/SI vise un niveau 2 ou 3 !</div>\n</div>\n\n                      <p><strong>Les 4 niveaux taxonomiques de Bloom adaptés au lycée STI2D / SI :</strong></p>\n                      <ul>\n                        <li><strong>Niveau 1 (Connaître / Identifier) :</strong> relever une valeur sur un diagramme SysML ou une courbe.</li>\n                        <li><strong>Niveau 2 (Comprendre / Appliquer) :</strong> convertir une unité, appliquer une formule fournie ($C = J\\dot{\\omega}$).</li>\n                        <li><strong>Niveau 3 (Analyser / Modéliser) :</strong> isoler un solide, faire le BAME, choisir le bon théorème (PFD ou TEC).</li>\n                        <li><strong>Niveau 4 (Évaluer / Synthétiser) :</strong> conclure sur la validation d'une exigence et proposer une amélioration (ex. variateur, isolant).</li>\n                      </ul>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Rédiger une Fiche Connaissances qui ressemble à un pavé de cours de prépa :</strong> pour un lycéen, une fiche doit tenir sur <strong>1 page A4</strong>, être aérée, illustrée par un schéma et comporter les unités de chaque grandeur !</li>\n                <li><strong>Poser des questions « en cascade » sans valeur intermédiaire donnée :</strong> dans un bon sujet d'évaluation, si Q2 dépend de Q1, on ajoute <em>« (on prendra $J_{eq} = 363\\,300\\text{ kg}\\cdot\\text{m}^2$ pour la suite) »</em> pour ne pas bloquer l'élève sur toute la copie !</li>\n                <li><strong>Oublier d'indiquer la durée, le matériel autorisé (calculatrice) et le barème</strong> en tête du sujet.</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (transposition didactique — type DR1 E1 2026) :</strong> Transformer le calcul de couple d'accélération du LuneXplorer ($C = J_{eq}\\cdot\\dot{\\omega}$) en 4 questions progressives pour une évaluation de Terminale SI (30 min, 10 pts).</p>\n              <p><strong>• Q1 (2 pts — Niveau 1) :</strong> Relever sur le diagramme <code>req</code> l'accélération latérale maximale admissible (en $g$) et le rayon d'assise $R = 6{,}8\\text{ m}$.</p>\n              <p><strong>• Q2 (2 pts — Niveau 2) :</strong> En déduire l'accélération angulaire maximale $\\dot{\\omega} = a_{t,\\max}/R$ en $\\text{rad/s}^2$.</p>\n              <p><strong>• Q3 (4 pts — Niveau 3) :</strong> Isoler l'ensemble tournant $S$, faire le BAME autour de l'axe vertical $\\Delta$ et appliquer le PFD en rotation pour calculer le couple $C_{\\text{col}}$ (on prendra $\\dot{\\omega} = 0{,}144\\text{ rad/s}^2$ et $J_{eq} = 363\\,300\\text{ kg}\\cdot\\text{m}^2$).</p>\n              <p><strong>• Q4 (2 pts — Niveau 4) :</strong> Sachant que les 6 réducteurs peuvent délivrer $60\\text{ kN}\\cdot\\text{m}$ au total, conclure sur la validation de la motorisation.</p>\n            "
    },
    {
      "id": "ped_f6",
      "shortTitle": "F6. Grille d'évaluation & Jury",
      "title": "Fiche 6 — Gabarit express : Grille d'évaluation par indicateurs observables & Remédiation",
      "criticite": "Indispensable",
      "readTime": "12 min",
      "annales": "Reproche n°15 du jury (2022–2026) — Exigé dans presque toutes les Épreuves 1",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Distinction fondamentale (vocabulaire officiel Éducation Nationale) :</strong>\n                  <ul>\n                    <li><strong>Compétence :</strong> capacité globale mobilisant savoirs et savoir-faire (ex. <em>Modéliser le comportement mécanique</em>).</li>\n                    <li><strong>Critère :</strong> qualité attendue de la production (ex. <em>Justesse de la démarche PFD</em>, <em>Rigueur des unités</em>).</li>\n                    <li><strong>Indicateur :</strong> signe <strong>concret, observable et mesurable</strong> sur la copie ou la paillasse (ex. <em>« Le solide isolé est nommé et les 3 forces du BAME sont représentées »</em>).</li>\n                  </ul>\n                </li>\n                <li><strong>Les 3 (ou 4) niveaux de maîtrise descriptifs :</strong>\n                  <ul>\n                    <li><strong>Niveau 1 (Non acquis / Insuffisant) :</strong> démarche absente ou erronée malgré l'aide.</li>\n                    <li><strong>Niveau 2 (En cours d'acquisition / Fragile) :</strong> démarche partielle ou réussie avec guidage / erreur d'unité.</li>\n                    <li><strong>Niveau 3 (Acquis / Maîtrisé) :</strong> démarche complète, juste, unités SI et conclusion argumentée en autonomie.</li>\n                  </ul>\n                </li>\n                <li><strong>Les 3 types d'évaluation :</strong> <strong>Diagnostique</strong> (au début, vérifie les prérequis), <strong>Formative</strong> (pendant, guide et régule sans sanctionner), <strong>Sommative</strong> (à la fin, certifie le niveau atteint).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Bannir les critères flous : l'indicateur observable (Reproche n°15 du jury)",
          "html": "\n                      <p>Les rapports de jury rappellent chaque année que les grilles remplies avec « Bien / Moyen / Pas bien » ou « Compréhension du cours » obtiennent très peu de points. Voici la différence qui fait passer ta copie dans le haut du panier :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 155\" width=\"440\" height=\"148\" xmlns=\"http://www.w3.org/2000/svg\">\n    <text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#0f172a\">De la Compétence à l'Indicateur Observable (Reproche n°15 du Jury !)</text>\n    <!-- Mauvais exemple -->\n    <rect x=\"10\" y=\"32\" width=\"212\" height=\"112\" rx=\"8\" fill=\"rgba(220,38,38,0.06)\" stroke=\"#dc2626\" stroke-width=\"1.6\"/>\n    <text x=\"116\" y=\"50\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">❌ À BANNIR (Flou / Subjectif)</text>\n    <text x=\"22\" y=\"72\" font-size=\"9.5\" fill=\"#7f1d1d\">• « L'élève a bien compris le PFD »</text>\n    <text x=\"22\" y=\"92\" font-size=\"9.5\" fill=\"#7f1d1d\">• « Travail satisfaisant / moyen »</text>\n    <text x=\"22\" y=\"112\" font-size=\"9.5\" fill=\"#7f1d1d\">• « Bon esprit d'analyse »</text>\n    <text x=\"116\" y=\"134\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"bold\" fill=\"#dc2626\">Impossible à objectiver par 2 profs !</text>\n\n    <!-- Bon exemple -->\n    <rect x=\"236\" y=\"32\" width=\"214\" height=\"112\" rx=\"8\" fill=\"rgba(22,163,74,0.06)\" stroke=\"#16a34a\" stroke-width=\"1.8\"/>\n    <text x=\"343\" y=\"50\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#166534\">✅ ATTENDU (Observable &amp; Mesurable)</text>\n    <text x=\"248\" y=\"72\" font-size=\"9.5\" fill=\"#14532d\">• « Isole S et cite les 3 actions du BAME »</text>\n    <text x=\"248\" y=\"92\" font-size=\"9.5\" fill=\"#14532d\">• « Écrit C = J·ω̇ sans erreur d'unité »</text>\n    <text x=\"248\" y=\"112\" font-size=\"9.5\" fill=\"#14532d\">• « Calcule l'écart relatif (&lt; 5 %) et conclut »</text>\n    <text x=\"343\" y=\"134\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"bold\" fill=\"#166534\">Verbes d'action précis + 3/4 niveaux !</text>\n  </svg>\n  <div class=\"svg-caption\">Un bon indicateur répond toujours à : « Qu'est-ce que je VOIS concrètement sur la copie ou la paillasse de l'élève ? »</div>\n</div>\n\n                      <table class=\"data-table\">\n                        <thead><tr><th>Compétence / Critère</th><th>Indicateurs observables</th><th>Niv. 1 (Non acquis)</th><th>Niv. 2 (Partiel)</th><th>Niv. 3 (Acquis)</th></tr></thead>\n                        <tbody>\n                          <tr><td><strong>Modéliser (C2)</strong><br>Démarche PFD</td><td>Isolement, BAME, projection sur $\\Delta$, formule $C = J\\dot{\\omega}$</td><td>Système non isolé, formule absente ou fausse</td><td>Isolement OK mais oubli dans le BAME ou formule sans justification</td><td>Isolement, BAME complet et équation $C = J\\dot{\\omega}$ justifiée</td></tr>\n                          <tr><td><strong>Résoudre (C3)</strong><br>Calcul &amp; Unités</td><td>Conversions SI, AN exacte, unité $\\text{N}\\cdot\\text{m}$</td><td>AN absente ou incohérente (&gt; erreur $\\times 10$)</td><td>AN exacte mais unité manquante ou erreur de conversion mineure</td><td>AN juste, chiffres significatifs et unité SI corrects</td></tr>\n                          <tr><td><strong>Communiquer (C5)</strong><br>Esprit critique</td><td>Comparaison au CdC (<code>req</code>) et conclusion</td><td>Aucune conclusion</td><td>Conclusion présente sans chiffre comparatif</td><td>Conclusion argumentée citant le seuil de l'exigence SysML</td></tr>\n                        </tbody>\n                      </table>\n                    "
        },
        {
          "heading": "2. Toujours proposer une remédiation ciblée (Différenciation)",
          "html": "\n                      <p>Une grille d'évaluation ne sert pas qu'à mettre une note : elle sert à <strong>agir</strong> ! Si un élève est en Niveau 1 ou 2, indique brièvement la remédiation adaptée :</p>\n                      <ul>\n                        <li><strong>Erreur d'unités / conversions :</strong> fiche-outil « tableau de conversions SI » + 3 exercices flash autocorrigés.</li>\n                        <li><strong>Difficulté à isoler / BAME :</strong> coup de pouce gradué (donner la liste des actions extérieures à placer sur le schéma).</li>\n                        <li><strong>Élève déjà en Niveau 3 (approfondissement) :</strong> question bonus ouverte (ex. prise en compte d'un rendement $\\eta_r < 1$ ou d'un frottement visqueux).</li>\n                      </ul>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Écrire des descripteurs purement quantitatifs (« 0 %, 50 %, 100 % ») ou vagues (« Moyen », « Bien ») :</strong> chaque case de niveau doit décrire ce que l'élève <strong>fait concrètement</strong>.</li>\n                <li><strong>Mélanger plusieurs compétences dans une seule ligne de grille :</strong> sépare toujours la <em>modélisation</em> (C2), le <em>calcul/unités</em> (C3) et l'<em>analyse critique</em> (C5) pour pouvoir diagnostiquer précisément où l'élève bloque !</li>\n                <li><strong>Oublier la remédiation :</strong> consacrer 3 lignes à la remédiation différenciée après la grille rapporte systématiquement des points de valorisation au jury.</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (question jury classique) :</strong> Un élève de Terminale STI2D trouve un débit de $3600\\text{ m}^3/\\text{s}$ au lieu de $1\\text{ m}^3/\\text{s}$ dans son bilan de pompe (il a multiplié par $3600$ au lieu de diviser). 1) Quel niveau lui attribuer sur le critère « Rigueur du calcul &amp; ordre de grandeur » ? 2) Quelle remédiation proposer ?</p>\n              <p><strong>1. Positionnement :</strong> <strong>Niveau 2 (Partiellement acquis)</strong> si la formule littérale est juste mais qu'il y a inversion de conversion et absence de recul sur l'ordre de grandeur ($3600\\text{ m}^3/\\text{s}$ = débit du Rhône !).</p>\n              <p><strong>2. Remédiation ciblée :</strong> Faire reformuler à l'élève « En 1 seconde, il passe 3600 fois <em>moins</em> d'eau qu'en 1 heure », lui fournir la fiche réflexe des conversions SI et instaurer le réflexe systématique du contrôle d'ordre de grandeur.</p>\n            "
    }
  ],
  "flashcards": [
    {
      "id": "ped_fc1",
      "lessonId": "ped_f1",
      "tag": "F1 • SysML",
      "front": "À quoi servent les 3 diagrammes SysML <strong><code>req</code></strong>, <strong><code>bdd</code></strong> et <strong><code>ibd</code></strong> ?",
      "back": "• <strong><code>req</code></strong> : Exigences chiffrées du cahier des charges.<br>• <strong><code>bdd</code></strong> : Architecture / composition matérielle (losange noir ◆).<br>• <strong><code>ibd</code></strong> : Flux internes (Matière, Énergie, Information) entre composants."
    },
    {
      "id": "ped_fc2",
      "lessonId": "ped_f1",
      "tag": "F1 • SysML",
      "front": "Quelle est la différence entre les liens SysML <strong><code>«satisfy»</code></strong> et <strong><code>«verify»</code></strong> ?",
      "back": "• <strong><code>«satisfy»</code></strong> : un bloc matériel (solution technique) répond à l'exigence.<br>• <strong><code>«verify»</code></strong> : un essai ou une simulation prouve que l'exigence est respectée."
    },
    {
      "id": "ped_fc3",
      "lessonId": "ped_f1",
      "tag": "F1 • SysML",
      "front": "À quoi servent les diagrammes comportementaux <strong><code>stm</code></strong> et <strong><code>seq</code></strong> en SysML ?",
      "back": "• <strong><code>stm</code></strong> (State Machine) : états et transitions d'un système (ex. Veille $\\to$ Marche $\\to$ Défaut).<br>• <strong><code>seq</code></strong> (Sequence) : échanges chronologiques de messages entre acteurs/blocs."
    },
    {
      "id": "ped_fc4",
      "lessonId": "ped_f1",
      "tag": "F1 • SysML",
      "front": "Que représente un <strong>losange noir plein (◆)</strong> entre deux blocs sur un diagramme <code>bdd</code> ?",
      "back": "Une relation de <strong>composition</strong> (« le système A est composé de la pièce B »)."
    },
    {
      "id": "ped_fc5",
      "lessonId": "ped_f1",
      "tag": "F1 • SysML",
      "front": "Quel réflexe de rédaction adopter en fin de calcul technique en Épreuve 1 vis-à-vis du diagramme <code>req</code> ?",
      "back": "Comparer explicitement le résultat numérique au seuil chiffré et <strong>citer le numéro exact de l'exigence SysML</strong> (« Exigence 1.30.2 validée »)."
    },
    {
      "id": "ped_fc6",
      "lessonId": "ped_f2",
      "tag": "F2 • Simscape",
      "front": "Donner le couple (<strong>Effort</strong>, <strong>Flux</strong>) dans Simscape pour : (1) Rotation mécanique ; (2) Électricité ; (3) Hydraulique.",
      "back": "(1) Rotation : $(C, \\omega)$<br>(2) Électricité : $(U, I)$<br>(3) Hydraulique : $(P, Q_v)$.<br>(Leur produit est la puissance en Watts !)"
    },
    {
      "id": "ped_fc7",
      "lessonId": "ped_f2",
      "tag": "F2 • 3 Écarts",
      "front": "Citer les <strong>3 écarts</strong> de la démarche SII (Attendu / Simulé / Mesuré) et le rôle de l'Écart 3.",
      "back": "• Écart 1 : Attendu / Simulé.<br>• Écart 2 : Attendu / Mesuré.<br>• <strong>Écart 3 : Simulé / Mesuré</strong> $\\to$ sert à <strong>valider et recaler</strong> le modèle numérique !"
    },
    {
      "id": "ped_fc8",
      "lessonId": "ped_f2",
      "tag": "F2 • Simscape",
      "front": "Quelle différence distingue une modélisation <strong>causale (Simulink)</strong> d'une modélisation <strong>acausale (Simscape)</strong> ?",
      "back": "• <strong>Simulink</strong> : signaux orientés entrée $\\to$ sortie (schéma-bloc).<br>• <strong>Simscape</strong> : liens physiques bidirectionnels transportant Effort et Flux simultanément."
    },
    {
      "id": "ped_fc9",
      "lessonId": "ped_f2",
      "tag": "F2 • BIM",
      "front": "En démarche OpenBIM (ISO 19650), quelle est la différence entre un fichier <strong>IFC</strong> et un fichier <strong>BCF</strong> ?",
      "back": "• <strong>IFC</strong> : format ouvert contenant la maquette 3D et toutes les données métiers.<br>• <strong>BCF</strong> : fichier léger d'échange de remarques, vues caméras et suivi de <em>clashs</em>."
    },
    {
      "id": "ped_fc10",
      "lessonId": "ped_f2",
      "tag": "F2 • BIM",
      "front": "Que désignent le <strong>CDE</strong> et les niveaux <strong>LOD 300 / 400 / 500</strong> en BIM ?",
      "back": "• <strong>CDE</strong> : Environnement Commun de Données (plateforme collaborative unique).<br>• <strong>LOD 300</strong> : PRO/APD (géométrie précise) ; <strong>400</strong> : EXE (fabrication/chantier) ; <strong>500</strong> : DOE (tel que construit)."
    },
    {
      "id": "ped_fc11",
      "lessonId": "ped_f3",
      "tag": "F3 • Référentiels",
      "front": "Quelle différence pédagogique majeure existe entre le <strong>Bac STI2D (2I2D)</strong> et la <strong>Spécialité SI (voie générale)</strong> ?",
      "back": "• <strong>STI2D</strong> : approche très concrète/inductive, fort volume pratique, spécialités AC/EE/ITEC/SIN, projet 72 h.<br>• <strong>SI</strong> : modélisation mathématique, multiphysique, Python et 3 écarts plus poussés, projet 48 h."
    },
    {
      "id": "ped_fc12",
      "lessonId": "ped_f3",
      "tag": "F3 • Séquence",
      "front": "Quelle est la différence entre une <strong>séquence</strong> pédagogique et une <strong>séance</strong> ?",
      "back": "• <strong>Séquence</strong> : ensemble cohérent de plusieurs séances (6 à 12 h) autour d'une problématique technique.<br>• <strong>Séance</strong> : unité de temps en classe (1 h à 3 h)."
    },
    {
      "id": "ped_fc13",
      "lessonId": "ped_f3",
      "tag": "F3 • Séquence",
      "front": "Quelles sont les 4 phases chronologiques classiques d'une séquence pédagogique inductive en STI2D / SI ?",
      "back": "1) Accroche / Problématique réelle.<br>2) Investigation (TD / TP / Simulation).<br>3) Structuration / Institutionnalisation (Fiche connaissances).<br>4) Évaluation sommative + Remédiation."
    },
    {
      "id": "ped_fc14",
      "lessonId": "ped_f3",
      "tag": "F3 • Jury",
      "front": "Quel est le principal reproche du jury sur les propositions de séquences en Épreuve 1 ?",
      "back": "Les <strong>réponses génériques (« copier-coller »)</strong> déconnectées du système technique du sujet, sans niveau de classe précis ni compétence BO contextualisée."
    },
    {
      "id": "ped_fc15",
      "lessonId": "ped_f3",
      "tag": "F3 • Compétences",
      "front": "Citer les 5 grands verbes de compétences des programmes de SII (STI2D / SI).",
      "back": "<strong>Analyser</strong> • <strong>Modéliser</strong> • <strong>Résoudre / Simuler</strong> • <strong>Expérimenter</strong> • <strong>Communiquer</strong>."
    },
    {
      "id": "ped_fc16",
      "lessonId": "ped_f4",
      "tag": "F4 • Protocole",
      "front": "Citer les 6 blocs incontournables d'un <strong>Protocole Expérimental</strong> en Épreuve 1.",
      "back": "1) Objectif &amp; exigence SysML.<br>2) Grandeur &amp; capteur.<br>3) Réglages d'acquisition ($f_{\\text{ech}}$, durée).<br>4) Mode opératoire + <strong>Sécurité</strong>.<br>5) Traitement données.<br>6) Analyse des 3 écarts."
    },
    {
      "id": "ped_fc17",
      "lessonId": "ped_f4",
      "tag": "F4 • Protocole",
      "front": "Quels 2 éléments de rigueur expérimentale sont très souvent oubliés dans le mode opératoire d'un protocole ?",
      "back": "1) La <strong>sécurité</strong> (EPI, carters, arrêt d'urgence).<br>2) Le <strong>tarage / mise à zéro</strong> du capteur et la <strong>répétabilité</strong> (faire 3 mesures)."
    },
    {
      "id": "ped_fc18",
      "lessonId": "ped_f4",
      "tag": "F4 • Protocole",
      "front": "Comment calcule-t-on l'écart relatif (Écart 3) entre une valeur mesurée et une valeur simulée ?",
      "back": "$$\\text{Écart relatif (\\%)} = \\frac{|X_{\\text{mesuré}} - X_{\\text{simulé}}|}{|X_{\\text{simulé}}|} \\times 100$$"
    },
    {
      "id": "ped_fc19",
      "lessonId": "ped_f4",
      "tag": "F4 • Protocole",
      "front": "Comment différencier un protocole expérimental entre des élèves en difficulté et des élèves autonomes ?",
      "back": "• <strong>Guidé</strong> : protocole fourni pas à pas + tableau de relevé prêt.<br>• <strong>Autonome (investigation)</strong> : l'élève choisit le capteur, $f_{\\text{ech}}$ et conçoit lui-même le protocole."
    },
    {
      "id": "ped_fc20",
      "lessonId": "ped_f4",
      "tag": "F4 • Protocole",
      "front": "Dans un protocole numérique, quelle règle fixe la fréquence d'échantillonnage $f_{\\text{ech}}$ de la carte d'acquisition ?",
      "back": "Le <strong>théorème de Shannon</strong> ($f_{\\text{ech}} > 2\\,f_{\\max}$, et en pratique $5\\text{ à }10\\,f_{\\max}$ pour une courbe propre)."
    },
    {
      "id": "ped_fc21",
      "lessonId": "ped_f5",
      "tag": "F5 • Alignement",
      "front": "Qu'est-ce que l'<strong>alignement pédagogique</strong> (de Biggs) ?",
      "back": "La cohérence stricte entre les <strong>Objectifs du BO</strong>, les <strong>Activités d'apprentissage</strong> et le <strong>Sujet d'évaluation</strong> (on n'évalue que ce qui a été travaillé, au bon niveau taxonomique)."
    },
    {
      "id": "ped_fc22",
      "lessonId": "ped_f5",
      "tag": "F5 • Fiche Conn.",
      "front": "Quels sont les 5 ingrédients d'une bonne <strong>Fiche Connaissances (1 page A4)</strong> pour lycéens ?",
      "back": "1) En-tête (niveau, problématique, compétences).<br>2) Schéma légendé + formules avec <strong>unités SI</strong>.<br>3) Méthode en 3–4 étapes.<br>4) 1 exemple court résolu.<br>5) Encart « Piège à éviter »."
    },
    {
      "id": "ped_fc23",
      "lessonId": "ped_f5",
      "tag": "F5 • Sujet Éval.",
      "front": "Comment éviter qu'une erreur à la Question 1 d'un devoir ne bloque l'élève sur tout le reste du sujet ?",
      "back": "En donnant une <strong>valeur intermédiaire de secours</strong> (ex. <em>« Pour la suite, on prendra $J_{eq} = 363\\,300\\text{ kg}\\cdot\\text{m}^2$ »</em>) : questions indépendantes !"
    },
    {
      "id": "ped_fc24",
      "lessonId": "ped_f5",
      "tag": "F5 • Bloom",
      "front": "Quels sont les 4 niveaux taxonomiques progressifs à respecter dans un sujet d'évaluation STI2D / SI ?",
      "back": "1) Identifier / Lire.<br>2) Appliquer une relation.<br>3) Modéliser / Calculer.<br>4) Analyser / Conclure face au CdC."
    },
    {
      "id": "ped_fc25",
      "lessonId": "ped_f5",
      "tag": "F5 • Transposition",
      "front": "Qu'appelle-t-on la <strong>transposition didactique</strong> en SII ?",
      "back": "L'adaptation d'un savoir savant ou industriel complexe (dossier technique d'ingénieur) en un <strong>savoir enseignable</strong> accessible au niveau de la classe visée."
    },
    {
      "id": "ped_fc26",
      "lessonId": "ped_f6",
      "tag": "F6 • Grille",
      "front": "Quelle différence sépare une <strong>compétence</strong>, un <strong>critère</strong> et un <strong>indicateur observable</strong> ?",
      "back": "• <strong>Compétence</strong> : capacité globale du BO.<br>• <strong>Critère</strong> : qualité attendue.<br>• <strong>Indicateur</strong> : fait <strong>concret, observable et mesurable</strong> sur la copie/paillasse !"
    },
    {
      "id": "ped_fc27",
      "lessonId": "ped_f6",
      "tag": "F6 • Grille",
      "front": "Pourquoi le jury sanctionne-t-il les grilles utilisant « L'élève a bien compris » ou « Travail moyen » ?",
      "back": "Parce que ces formulations sont <strong>subjectives et non observables</strong> : deux enseignants différents ne pourraient pas évaluer la même copie de manière identique."
    },
    {
      "id": "ped_fc28",
      "lessonId": "ped_f6",
      "tag": "F6 • Évaluations",
      "front": "Définir les 3 fonctions de l'évaluation : <strong>Diagnostique</strong>, <strong>Formative</strong> et <strong>Sommative</strong>.",
      "back": "• <strong>Diagnostique</strong> (avant) : repère les prérequis.<br>• <strong>Formative</strong> (pendant) : régule les apprentissages sans sanction.<br>• <strong>Sommative</strong> (après) : mesure et certifie la maîtrise."
    },
    {
      "id": "ped_fc29",
      "lessonId": "ped_f6",
      "tag": "F6 • Remédiation",
      "front": "Quelle est la différence entre <strong>remédiation</strong> et <strong>différenciation pédagogique</strong> ?",
      "back": "• <strong>Différenciation</strong> : adapter les supports/guidages <em>pendant</em> l'activité (coups de pouce, approfondissement).<br>• <strong>Remédiation</strong> : action ciblée <em>après</em> un diagnostic/évaluation pour combler une lacune précise."
    },
    {
      "id": "ped_fc30",
      "lessonId": "ped_f6",
      "tag": "F6 • Grille",
      "front": "Comment formuler les 3 niveaux d'appréciation d'une grille d'évaluation pour un indicateur donné ?",
      "back": "Décrire concrètement le comportement attendu : <strong>Niv. 1</strong> (absent/erroné malgré aide), <strong>Niv. 2</strong> (partiel ou avec guidage / erreur mineure d'unité), <strong>Niv. 3</strong> (complet, juste, unités SI et argumenté en autonomie)."
    },
    {
      "id": "ped_fc31",
      "lessonId": "ped_f1",
      "tag": "F1 • Chaînes E/I",
      "front": "Citer dans l'ordre les 3 blocs de la <strong>Chaîne d'information</strong> et les 4 blocs de la <strong>Chaîne d'énergie</strong>.",
      "back": "• Information : <strong>Acquérir $\\to$ Traiter $\\to$ Communiquer</strong>.<br>• Énergie : <strong>Alimenter $\\to$ Distribuer $\\to$ Convertir $\\to$ Transmettre</strong>."
    },
    {
      "id": "ped_fc32",
      "lessonId": "ped_f1",
      "tag": "F1 • Chaînes E/I",
      "front": "Quel bloc de la chaîne d'énergie reçoit les ordres de commande issus de la chaîne d'information (ex. variateur, relais) ?",
      "back": "Le bloc <strong>Distribuer</strong> (pré-actionneur)."
    },
    {
      "id": "ped_fc33",
      "lessonId": "ped_f3",
      "tag": "F3 • Projet",
      "front": "Quels sont les objectifs des <strong>3 revues de projet</strong> (R1, R2, R3) en Terminale SI / STI2D ?",
      "back": "• <strong>R1</strong> : Cadrage (besoin, <code>req</code>, Gantt).<br>• <strong>R2</strong> : Conception &amp; Simulation (modèles, écarts).<br>• <strong>R3</strong> : Prototype, mesures réelles &amp; bilan des 3 écarts."
    },
    {
      "id": "ped_fc34",
      "lessonId": "ped_f3",
      "tag": "F3 • Gantt",
      "front": "Qu'appelle-t-on le <strong>chemin critique</strong> sur un diagramme de Gantt de conduite de projet ?",
      "back": "La suite de tâches sans marge dont tout retard entraîne automatiquement un <strong>retard équivalent sur la date de fin du projet</strong>."
    }
  ],
  "qcm": [
    {
      "lessonId": "ped_f1",
      "question": "Sur un diagramme SysML, quel lien relie un <strong>essai expérimental ou une simulation</strong> à l'exigence du cahier des charges qu'il contrôle ?",
      "choices": [
        "<code>«verify»</code>",
        "<code>«satisfy»</code>",
        "<code>«compose»</code>",
        "<code>«include»</code>"
      ],
      "answer": 0,
      "explanation": "Un bloc matériel <em>satisfait</em> (<code>«satisfy»</code>) une exigence ; un test ou une simulation la <em>vérifie</em> (<code>«verify»</code>)."
    },
    {
      "lessonId": "ped_f1",
      "question": "Quel diagramme SysML permet d'identifier les <strong>flux d'énergie, de matière et d'information</strong> échangés entre les composants internes d'un système ?",
      "choices": [
        "L'<code>ibd</code> (Internal Block Diagram)",
        "Le <code>req</code> (Requirements Diagram)",
        "Le <code>stm</code> (State Machine Diagram)",
        "Le <code>uc</code> (Use Case Diagram)"
      ],
      "answer": 0,
      "explanation": "L'<code>ibd</code> détaille les ports et connecteurs de flux internes entre les parties d'un bloc."
    },
    {
      "lessonId": "ped_f1",
      "question": "Pour décrire les différents modes de fonctionnement d'une CTA (Hiver, Été Free-Cooling, Défaut) et les conditions de passage de l'un à l'autre, quel diagramme SysML utilise-t-on ?",
      "choices": [
        "Le diagramme d'états <code>stm</code>",
        "Le diagramme <code>bdd</code>",
        "Le diagramme <code>req</code>",
        "Le diagramme <code>par</code>"
      ],
      "answer": 0,
      "explanation": "Le diagramme d'états-transitions (<code>stm</code>) modélise les états d'un système et les événements déclenchant les transitions."
    },
    {
      "lessonId": "ped_f2",
      "question": "Dans un modèle multiphysique Simscape, quel est le couple de variables (Effort, Flux) d'un lien <strong>hydraulique</strong> ?",
      "choices": [
        "Pression $P$ [$\\text{Pa}$] et Débit volumique $Q_v$ [$\\text{m}^3/\\text{s}$]",
        "Force $F$ et Vitesse $V$",
        "Couple $C$ et Vitesse angulaire $\\omega$",
        "Température $T$ et Flux $\\Phi$"
      ],
      "answer": 0,
      "explanation": "En hydraulique, le produit Effort $\\times$ Flux $= P \\cdot Q_v$ est bien homogène à des Watts ($\\text{Pa}\\cdot\\text{m}^3/\\text{s} = \\text{W}$)."
    },
    {
      "lessonId": "ped_f2",
      "question": "Dans la démarche SII des 3 écarts, à quoi sert spécifiquement l'<strong>Écart 3 (Simulé / Mesuré)</strong> ?",
      "choices": [
        "Valider la fidélité du modèle numérique et le recaler si besoin",
        "Vérifier directement le cahier des charges sans mesure",
        "Remplacer les essais expérimentaux",
        "Calculer le prix de revient du système"
      ],
      "answer": 0,
      "explanation": "L'Écart 3 compare la simulation au réel pour juger de la pertinence des hypothèses du modèle (frottements, inerties, pertes)."
    },
    {
      "lessonId": "ped_f2",
      "question": "En démarche OpenBIM, quel format léger utilise-t-on pour échanger des <strong>commentaires et signaler des clashs</strong> entre le BET Structure et le BET CVC sans renvoyer toute la maquette 3D ?",
      "choices": [
        "Le format <strong>BCF</strong> (BIM Collaboration Format)",
        "Le format IFC",
        "Le format DWG",
        "Le format PDF"
      ],
      "answer": 0,
      "explanation": "Le BCF contient la vue caméra, l'identifiant (GUID) des objets en conflit et le commentaire, sans dupliquer la géométrie lourde de l'IFC."
    },
    {
      "lessonId": "ped_f3",
      "question": "Dans une séquence pédagogique STI2D ou SI, quelle est la démarche d'enseignement recommandée par les programmes ?",
      "choices": [
        "Démarche inductive : problème technique réel $\\to$ investigation/TP $\\to$ synthèse $\\to$ évaluation",
        "Cours magistral complet de 6 h suivi d'un contrôle sans TP",
        "TP sans aucun lien avec un système réel",
        "Évaluation sommative avant toute activité"
      ],
      "answer": 0,
      "explanation": "L'approche inductive part d'un système réel et d'une problématique pour donner du sens aux concepts avant de les institutionnaliser."
    },
    {
      "lessonId": "ped_f3",
      "question": "En Terminale STI2D, quel enseignement spécifique correspond aux domaines du bâtiment, de la structure et de l'enveloppe, et lequel correspond à l'énergie/CVC ?",
      "choices": [
        "<strong>AC</strong> (Architecture & Construction) et <strong>EE</strong> (Énergies & Environnement)",
        "ITEC et SIN",
        "SI et NSI",
        "BTS FED et BTS MS"
      ],
      "answer": 0,
      "explanation": "Les 4 enseignements spécifiques de Terminale STI2D (2I2D) sont AC, EE, ITEC et SIN."
    },
    {
      "lessonId": "ped_f3",
      "question": "Quelle est la durée réglementaire du projet de fin d'année en Terminale STI2D (vs Terminale Spécialité SI) ?",
      "choices": [
        "$72\\text{ h}$ en STI2D et $48\\text{ h}$ en Spécialité SI",
        "$12\\text{ h}$ en STI2D et $12\\text{ h}$ en SI",
        "$200\\text{ h}$ en STI2D et $100\\text{ h}$ en SI",
        "Il n'y a plus de projet en Terminale"
      ],
      "answer": 0,
      "explanation": "Le projet dure 72 h en Terminale STI2D et 48 h en Terminale Spécialité SI."
    },
    {
      "lessonId": "ped_f4",
      "question": "Parmi ces éléments, lequel est <strong>indispensable</strong> dans la rédaction d'un protocole expérimental au concours (E1 2025/2026) ?",
      "choices": [
        "Règles de sécurité, tarage capteur, fréquence d'acquisition et exploitation des 3 écarts",
        "Uniquement la photo du système",
        "Uniquement la formule théorique du cours",
        "Recopier tout le dossier technique"
      ],
      "answer": 0,
      "explanation": "Un protocole rigoureux couvre objectif, capteur, acquisition, mode opératoire sécurisé, traitement et analyse d'écarts."
    },
    {
      "lessonId": "ped_f4",
      "question": "Un modèle Simscape prédit un couple de $50{,}0\\text{ N}\\cdot\\text{m}$ alors que le capteur mesure $54{,}0\\text{ N}\\cdot\\text{m}$. Quel est l'écart relatif par rapport au modèle ?",
      "choices": [
        "$8{,}0\\,\\%$",
        "$4{,}0\\,\\%$",
        "$7{,}4\\,\\%$",
        "$108\\,\\%$"
      ],
      "answer": 0,
      "explanation": "$\\text{Écart} = |54{,}0 - 50{,}0| / 50{,}0 \\times 100 = 4 / 50 \\times 100 = 8{,}0\\,\\%$."
    },
    {
      "lessonId": "ped_f4",
      "question": "Pourquoi demande-t-on aux élèves de répéter 3 fois la même mesure expérimentale lors d'un TP ?",
      "choices": [
        "Évaluer la fidélité (répétabilité) et réduire l'incertitude aléatoire en moyennant",
        "Occuper la durée de la séance",
        "Éviter d'utiliser un capteur calibré",
        "Supprimer définitivement tout biais systématique"
      ],
      "answer": 0,
      "explanation": "Répéter la mesure permet de détecter une mesure aberrante et d'évaluer la dispersion (fidélité)."
    },
    {
      "lessonId": "ped_f5",
      "question": "Dans un sujet d'évaluation destiné à des élèves de Terminale SI, quelle bonne pratique évite qu'une erreur à la Q1 ne pénalise toute la copie ?",
      "choices": [
        "Fournir une valeur intermédiaire « pour la suite » afin de rendre les questions indépendantes",
        "Ne poser qu'une seule question sur 20 points",
        "Interdire la calculatrice",
        "Supprimer toutes les applications numériques"
      ],
      "answer": 0,
      "explanation": "Donner une valeur de secours (« on prendra $X = \\dots$ pour la suite ») garantit l'équité et permet d'évaluer chaque compétence séparément."
    },
    {
      "lessonId": "ped_f5",
      "question": "Que signifie respecter l'<strong>alignement pédagogique</strong> lors de la création d'un sujet d'évaluation ?",
      "choices": [
        "Évaluer exactement les compétences travaillées en séquence, au niveau taxonomique du BO",
        "Aligner les marges du document Word à gauche",
        "Poser des questions hors programme pour sélectionner les meilleurs",
        "Utiliser exactement les mêmes chiffres que dans l'exercice de cours"
      ],
      "answer": 0,
      "explanation": "L'alignement pédagogique relie de manière cohérente objectifs visés, activités menées et évaluation finale."
    },
    {
      "lessonId": "ped_f5",
      "question": "Quel est le format idéal d'une <strong>Fiche Connaissances</strong> distribuée aux élèves en phase d'institutionnalisation ?",
      "choices": [
        "1 page A4 synthétique : schéma, formules + unités SI, méthode, 1 exemple et 1 piège à éviter",
        "Un polycopié de 12 pages de démonstrations théoriques",
        "Une liste brute de formules sans unités ni schémas",
        "Uniquement les corrigés de tous les TP"
      ],
      "answer": 0,
      "explanation": "Une fiche connaissances doit être un outil de révision visuel, concis et immédiatement opérationnel (1 page A4)."
    },
    {
      "lessonId": "ped_f6",
      "question": "Parmi ces formulations dans une grille d'évaluation, laquelle est un <strong>indicateur observable et mesurable</strong> attendu par le jury ?",
      "choices": [
        "« L'élève isole le solide, liste les 3 actions du BAME et calcule $C$ avec l'unité $\\text{N}\\cdot\\text{m}$ »",
        "« L'élève a bien compris la dynamique »",
        "« Travail globalement satisfaisant »",
        "« L'élève fait preuve de sérieux »"
      ],
      "answer": 0,
      "explanation": "Seule la 1re proposition décrit des faits objectifs vérifiables à l'identique par n'importe quel correcteur."
    },
    {
      "lessonId": "ped_f6",
      "question": "À quel moment intervient une évaluation <strong>formative</strong> et quel est son but ?",
      "choices": [
        "En cours de séquence, pour situer l'élève et réguler les apprentissages (sans note certificative)",
        "Avant la séquence, uniquement pour faire des groupes de niveau",
        "À la toute fin du trimestre, pour la moyenne du bulletin",
        "Uniquement le jour du Baccalauréat"
      ],
      "answer": 0,
      "explanation": "L'évaluation formative sert de retour d'information (feedback) pendant l'apprentissage pour guider la remédiation."
    },
    {
      "lessonId": "ped_f6",
      "question": "Dans une grille d'évaluation à 3 niveaux, comment caractérise-t-on typiquement le <strong>Niveau 2 (En cours d'acquisition)</strong> ?",
      "choices": [
        "Démarche globalement juste mais incomplète, avec aide/coup de pouce ou erreur mineure d'unité",
        "Aucune réponse sur la copie",
        "Production parfaite en totale autonomie",
        "Copie rendue à l'heure"
      ],
      "answer": 0,
      "explanation": "Le Niveau 2 distingue l'élève qui a engagé la bonne démarche mais nécessite encore un guidage ou commet une erreur de rigueur."
    },
    {
      "lessonId": "ped_f1",
      "question": "Sur un diagramme <code>bdd</code> (Block Definition Diagram), que signifie un <strong>losange noir plein (◆)</strong> entre un système et un sous-système ?",
      "choices": [
        "Une relation de <strong>composition</strong> (« est composé de »)",
        "Une vérification expérimentale",
        "Un flux électrique",
        "Un héritage logiciel"
      ],
      "answer": 0,
      "explanation": "Dans un <code>bdd</code>, le losange noir plein côté parent représente la composition matérielle."
    },
    {
      "lessonId": "ped_f1",
      "question": "Quel lien stéréotypé SysML relie un <strong>composant matériel</strong> (ex. moteur) à l'exigence technique à laquelle il répond ?",
      "choices": [
        "<code>«satisfy»</code>",
        "<code>«verify»</code>",
        "<code>«deriveReqt»</code>",
        "<code>«trace»</code>"
      ],
      "answer": 0,
      "explanation": "Une solution matérielle <em>satisfait</em> (<code>«satisfy»</code>) une exigence ; un test la <em>vérifie</em> (<code>«verify»</code>)."
    },
    {
      "lessonId": "ped_f1",
      "question": "Quel diagramme SysML montre les <strong>échanges chronologiques de messages</strong> entre un utilisateur, un contrôleur et un actionneur ?",
      "choices": [
        "Le diagramme de séquence (<code>seq</code>)",
        "Le diagramme d'exigences (<code>req</code>)",
        "Le diagramme de blocs (<code>bdd</code>)",
        "Le diagramme paramétrique (<code>par</code>)"
      ],
      "answer": 0,
      "explanation": "Le diagramme de séquence (<code>seq</code>) représente la chronologie verticale des messages échangés."
    },
    {
      "lessonId": "ped_f2",
      "question": "Dans un modèle multiphysique Simscape, quel est le couple de variables (Effort, Flux) en <strong>mécanique de translation</strong> ?",
      "choices": [
        "Force $F$ [$\\text{N}$] et Vitesse $V$ [$\\text{m/s}$]",
        "Couple $C$ et Vitesse angulaire $\\omega$",
        "Tension $U$ et Courant $I$",
        "Pression $P$ et Débit $Q_v$"
      ],
      "answer": 0,
      "explanation": "Effort = Force $F$, Flux = Vitesse $V$, et $F\\cdot V = P$ [Watts] !"
    },
    {
      "lessonId": "ped_f2",
      "question": "En démarche BIM (ISO 19650), à quoi correspond le niveau de développement <strong>LOD 500</strong> ?",
      "choices": [
        "Ouvrage « tel que construit » (DOE numérique pour l'exploitation-maintenance)",
        "Esquisse volumétrique initiale",
        "Avant-projet sommaire (APS)",
        "Plan de permis de construire uniquement"
      ],
      "answer": 0,
      "explanation": "LOD 100 Esquisse $\\to$ 200 APS $\\to$ 300 PRO $\\to$ 400 EXE $\\to$ 500 DOE / Exploitation."
    },
    {
      "lessonId": "ped_f2",
      "question": "Qu'est-ce que le <strong>CDE</strong> (Common Data Environment, ex. Autodesk Construction Cloud) dans un projet BIM ?",
      "choices": [
        "La plateforme collaborative unique qui centralise et valide les maquettes/documents",
        "Un logiciel de calcul de structures",
        "Un capteur de température",
        "Un format de plan 2D"
      ],
      "answer": 0,
      "explanation": "Le CDE est l'Environnement Commun de Données défini par l'ISO 19650."
    },
    {
      "lessonId": "ped_f3",
      "question": "Quelle est la différence fondamentale entre une <strong>séquence</strong> pédagogique et une <strong>séance</strong> ?",
      "choices": [
        "Une séquence (6–12 h) regroupe plusieurs séances (1–3 h) autour d'une problématique",
        "Une séance est plus longue qu'une séquence",
        "Ce sont deux synonymes exacts",
        "Une séquence ne contient jamais de TP"
      ],
      "answer": 0,
      "explanation": "Une séquence est une unité thématique complète découpée en plusieurs séances."
    },
    {
      "lessonId": "ped_f3",
      "question": "Quel est le principal défaut sanctionné par le jury d'Agrégation sur la partie pédagogique de l'Épreuve 1 ?",
      "choices": [
        "Les réponses génériques (« copier-coller ») non contextualisées sur le système du sujet",
        "Le fait de citer les compétences du BO",
        "Le fait de proposer un TP de mesures",
        "Le fait de mentionner la sécurité"
      ],
      "answer": 0,
      "explanation": "Chaque activité, problématique et indicateur doit être ancré dans le système technique réel du dossier."
    },
    {
      "lessonId": "ped_f3",
      "question": "En Première STI2D, quel est le nom de l'enseignement technologique de 9 h dédié à l'ingénierie ?",
      "choices": [
        "<strong>I2D</strong> (Ingénierie et Développement Durable)",
        "2I2D (c'est en Terminale)",
        "SI (c'est en voie générale)",
        "NSI"
      ],
      "answer": 0,
      "explanation": "Première STI2D = IT (3 h) + I2D (9 h). Terminale STI2D = 2I2D (12 h) incluant AC/EE/ITEC/SIN."
    },
    {
      "lessonId": "ped_f4",
      "question": "Un modèle prédit $100\\text{ W}$ et la mesure réelle donne $105\\text{ W}$. Quel est l'écart relatif (Écart 3) ?",
      "choices": [
        "$5\\,\\%$ (modèle validé)",
        "$10\\,\\%$",
        "$105\\,\\%$",
        "$0{,}5\\,\\%$"
      ],
      "answer": 0,
      "explanation": "$|105 - 100| / 100 \\times 100 = 5\\,\\%$."
    },
    {
      "lessonId": "ped_f4",
      "question": "Dans un protocole expérimental, quelle opération doit-on faire sur un capteur (couplemètre, balance, pression) <strong>avant</strong> de lancer la mesure ?",
      "choices": [
        "Le tarage / mise à zéro (et vérification du calibre)",
        "Le débrancher",
        "Multiplier sa mesure par 2",
        "Supprimer l'arrêt d'urgence"
      ],
      "answer": 0,
      "explanation": "Le tarage (zéro à vide) élimine l'erreur de décalage systématique (offset)."
    },
    {
      "lessonId": "ped_f4",
      "question": "Quel écart de la démarche SII compare directement la <strong>performance mesurée sur le système réel</strong> au <strong>cahier des charges (SysML)</strong> ?",
      "choices": [
        "L'<strong>Écart 2</strong> (Attendu / Mesuré)",
        "L'Écart 1 (Attendu / Simulé)",
        "L'Écart 3 (Simulé / Mesuré)",
        "Aucun"
      ],
      "answer": 0,
      "explanation": "Écart 1 = CdC vs Simulé ; Écart 2 = CdC vs Mesuré ; Écart 3 = Simulé vs Mesuré."
    },
    {
      "lessonId": "ped_f5",
      "question": "Dans la taxonomie de Bloom adaptée au lycée, quel est l'ordre progressif des questions dans un bon sujet d'évaluation ?",
      "choices": [
        "Identifier/Lire $\\to$ Appliquer $\\to$ Modéliser/Calculer $\\to$ Analyser/Conclure",
        "Conclure $\\to$ Lire",
        "Uniquement des questions de recherche ouverte dès la Q1",
        "Uniquement du par cœur sans calcul"
      ],
      "answer": 0,
      "explanation": "La progressivité permet de mettre tous les élèves en réussite au début puis d'évaluer les compétences complexes."
    },
    {
      "lessonId": "ped_f5",
      "question": "Qu'est-ce que la <strong>transposition didactique</strong> en Sciences Industrielles ?",
      "choices": [
        "Adapter un dossier d'ingénierie industriel complexe pour le rendre enseignable au niveau de la classe",
        "Traduire un sujet en anglais",
        "Recopier un sujet de BTS directement en Seconde",
        "Supprimer tous les schémas techniques"
      ],
      "answer": 0,
      "explanation": "Transposer, c'est sélectionner les modèles, données et guidages adaptés au niveau exact des élèves visés."
    },
    {
      "lessonId": "ped_f5",
      "question": "Dans une Fiche Connaissances (1 page A4) pour lycéens, que ne doit-on <strong>jamais</strong> oublier à côté de chaque formule ?",
      "choices": [
        "Le nom et l'<strong>unité SI</strong> de chaque grandeur",
        "La démonstration intégrale en 3 pages",
        "Le barème du Bac",
        "La liste des absents"
      ],
      "answer": 0,
      "explanation": "Sans les unités SI explicites à côté de chaque symbole, la formule est inutilisable sans erreur par les élèves."
    },
    {
      "lessonId": "ped_f6",
      "question": "Quelle est la fonction d'une évaluation <strong>diagnostique</strong> en début de séquence ?",
      "choices": [
        "Repérer les prérequis et lacunes initiales des élèves (sans note) pour ajuster le cours",
        "Mettre une note coefficient 4 au bulletin",
        "Sanctionner les élèves en retard",
        "Remplacer le contrôle final"
      ],
      "answer": 0,
      "explanation": "Diagnostique = avant (prérequis) ; Formative = pendant (régulation) ; Sommative = fin (bilan)."
    },
    {
      "lessonId": "ped_f6",
      "question": "Dans une grille d'évaluation, quelle différence y a-t-il entre <strong>différenciation</strong> et <strong>remédiation</strong> ?",
      "choices": [
        "Différenciation = adapter pendant l'activité ; Remédiation = corriger une lacune ciblée après évaluation",
        "Elles sont interdites en lycée",
        "Ce sont des outils purement administratifs",
        "La remédiation consiste à refaire exactement le même cours magistral"
      ],
      "answer": 0,
      "explanation": "On différencie le guidage pendant la séance (coups de pouce) et on remédie de façon ciblée après repérage d'une erreur."
    },
    {
      "lessonId": "ped_f6",
      "question": "Quel niveau d'une grille à 3 niveaux correspond à un élève qui réalise la démarche complète, avec unités SI exactes et conclusion argumentée en autonomie ?",
      "choices": [
        "<strong>Niveau 3 (Acquis / Maîtrisé)</strong>",
        "Niveau 1 (Non acquis)",
        "Niveau 2 (En cours d'acquisition)",
        "Hors barème"
      ],
      "answer": 0,
      "explanation": "Le Niveau 3 valide la maîtrise autonome complète de l'indicateur observable."
    },
    {
      "lessonId": "ped_f1",
      "question": "Dans la <strong>chaîne d'énergie</strong> d'un système motorisé, à quelle fonction générique correspond un <strong>variateur de vitesse</strong> ?",
      "choices": [
        "<strong>Distribuer</strong> (pré-actionneur)",
        "Convertir",
        "Transmettre",
        "Acquérir"
      ],
      "answer": 0,
      "explanation": "Le variateur module et distribue l'énergie électrique vers le moteur (qui lui assure la fonction Convertir)."
    },
    {
      "lessonId": "ped_f1",
      "question": "Quelles sont les 3 fonctions génériques de la <strong>chaîne d'information</strong> ?",
      "choices": [
        "Acquérir, Traiter, Communiquer",
        "Alimenter, Distribuer, Convertir",
        "Isoler, Modéliser, Simuler",
        "Mesurer, Filtrer, Convertir"
      ],
      "answer": 0,
      "explanation": "La chaîne d'information acquiert (capteurs), traite (automate/µC) et communique (IHM, bus)."
    },
    {
      "lessonId": "ped_f3",
      "question": "Sur un diagramme de <strong>Gantt</strong> de conduite de projet, qu'est-ce que le <strong>chemin critique</strong> ?",
      "choices": [
        "L'enchaînement de tâches sans marge qui fixe la durée minimale du projet",
        "La tâche la moins importante du projet",
        "Uniquement la soutenance orale finale",
        "La liste des tâches annulées"
      ],
      "answer": 0,
      "explanation": "Tout retard sur une tâche du chemin critique décale d'autant la date de livraison finale."
    },
    {
      "lessonId": "ped_f3",
      "question": "Lors d'une conduite de projet en Terminale SI/STI2D, que valide-t-on principalement lors de la <strong>Revue de projet n°1</strong> ?",
      "choices": [
        "L'analyse du besoin, le cahier des charges (<code>req</code>) et la planification (Gantt)",
        "Les mesures finales sur le prototype terminé",
        "Uniquement la note du Baccalauréat",
        "La mise au rebut du prototype"
      ],
      "answer": 0,
      "explanation": "La Revue 1 valide le cadrage (besoin, exigences, répartition des tâches) avant d'entrer en conception détaillée."
    }
  ]
};
