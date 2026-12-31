window.AGREG_DATA.info = {
  "id": "info",
  "shortTitle": "5. Info & Python",
  "title": "Informatique, Algorithmique, Python & Réseaux",
  "icon": "💻",
  "criticite": "Indispensable",
  "epreuve": "Épreuve 1 (Fort levier jury)",
  "ready": true,
  "description": "Un levier énorme en Épreuve 1 (les jurys signalent des abandons massifs sur les questions Python, même très simples !) : syntaxe de base, Pandas/Matplotlib (E1 2026), Dichotomie (E1 2025), Euler, Filtrage FIR (E1 2026), codage binaire/C2, intégration/dérivation numériques et réseaux/bus industriels.",
  "lessons": [
    {
      "id": "info_f1",
      "shortTitle": "F1. Bases Python & Listes",
      "title": "Fiche 1 — Syntaxe Python essentielle : variables, listes, boucles & fonctions",
      "criticite": "Indispensable",
      "readTime": "12 min",
      "annales": "Présent dans 100 % des Épreuves 1 (2022–2026)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Opérateurs clés :</strong> puissance <code>a ** b</code> (jamais <code>^</code> !), division entière <code>//</code>, reste (modulo) <code>%</code>, test d'égalité <code>==</code> (affectation <code>=</code>).</li>\n                <li><strong>Listes :</strong> indices de <code>0</code> à <code>len(L) - 1</code> ; dernier élément <code>L[-1]</code> ; ajout à la fin <code>L.append(x)</code> ; tranche <code>L[a:b]</code> (borne <code>b</code> <strong>exclue</strong> !).</li>\n                <li><strong>Boucle <code>for</code> (nombre de tours connu) :</strong> <code>for i in range(n):</code> parcourt $0, 1, \\dots, n-1$ ($n$ tours).</li>\n                <li><strong>Boucle <code>while</code> (condition d'arrêt) :</strong> <code>while condition:</code> répète <em>tant que</em> la condition est vraie (attention aux boucles infinies !).</li>\n                <li><strong>Fonction :</strong> <code>def f(x):</code> suivi d'un bloc <strong>indenté</strong> (4 espaces) et de <code>return resultat</code> (ne jamais confondre <code>return</code> et <code>print</code> !).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Indexation des listes et slicing sans jamais se tromper",
          "html": "\n                      <p>En Python, le 1er élément d'une liste porte toujours le numéro <strong>0</strong> (jamais 1). Et quand on découpe une liste <code>L[a:b]</code> ou qu'on écrit <code>range(a, b)</code>, la borne de fin <code>b</code> n'est <strong>jamais incluse</strong> :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 165\" width=\"440\" height=\"158\" xmlns=\"http://www.w3.org/2000/svg\">\n    <text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">Liste Python : L = [12, 25, 38, 44, 51]  (len(L) = 5)</text>\n    <!-- Cases de la liste -->\n    <g transform=\"translate(55, 38)\">\n      <!-- Indices positifs -->\n      <text x=\"35\" y=\"10\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#16a34a\">0</text>\n      <text x=\"105\" y=\"10\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#16a34a\">1</text>\n      <text x=\"175\" y=\"10\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#16a34a\">2</text>\n      <text x=\"245\" y=\"10\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#16a34a\">3</text>\n      <text x=\"315\" y=\"10\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#16a34a\">4</text>\n      <text x=\"-8\" y=\"10\" text-anchor=\"end\" font-size=\"9.5\" fill=\"#16a34a\">Index +</text>\n\n      <!-- Boîtes valeurs -->\n      <rect x=\"0\" y=\"16\" width=\"70\" height=\"36\" fill=\"rgba(37,99,235,0.10)\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n      <rect x=\"70\" y=\"16\" width=\"70\" height=\"36\" fill=\"rgba(245,158,11,0.18)\" stroke=\"#d97706\" stroke-width=\"2\"/>\n      <rect x=\"140\" y=\"16\" width=\"70\" height=\"36\" fill=\"rgba(245,158,11,0.18)\" stroke=\"#d97706\" stroke-width=\"2\"/>\n      <rect x=\"210\" y=\"16\" width=\"70\" height=\"36\" fill=\"rgba(245,158,11,0.18)\" stroke=\"#d97706\" stroke-width=\"2\"/>\n      <rect x=\"280\" y=\"16\" width=\"70\" height=\"36\" fill=\"rgba(37,99,235,0.10)\" stroke=\"#2563eb\" stroke-width=\"1.8\"/>\n\n      <text x=\"35\" y=\"39\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">12</text>\n      <text x=\"105\" y=\"39\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">25</text>\n      <text x=\"175\" y=\"39\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">38</text>\n      <text x=\"245\" y=\"39\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">44</text>\n      <text x=\"315\" y=\"39\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">51</text>\n\n      <!-- Indices négatifs -->\n      <text x=\"35\" y=\"66\" text-anchor=\"middle\" font-size=\"10\" fill=\"#dc2626\">−5</text>\n      <text x=\"105\" y=\"66\" text-anchor=\"middle\" font-size=\"10\" fill=\"#dc2626\">−4</text>\n      <text x=\"175\" y=\"66\" text-anchor=\"middle\" font-size=\"10\" fill=\"#dc2626\">−3</text>\n      <text x=\"245\" y=\"66\" text-anchor=\"middle\" font-size=\"10\" fill=\"#dc2626\">−2</text>\n      <text x=\"315\" y=\"66\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">−1</text>\n      <text x=\"-8\" y=\"66\" text-anchor=\"end\" font-size=\"9.5\" fill=\"#dc2626\">Index −</text>\n\n      <!-- Accolade slicing L[1:4] -->\n      <line x1=\"72\" y1=\"80\" x2=\"278\" y2=\"80\" stroke=\"#d97706\" stroke-width=\"2.2\"/>\n      <line x1=\"72\" y1=\"74\" x2=\"72\" y2=\"80\" stroke=\"#d97706\" stroke-width=\"2\"/>\n      <line x1=\"278\" y1=\"74\" x2=\"278\" y2=\"80\" stroke=\"#d97706\" stroke-width=\"2\"/>\n      <text x=\"175\" y=\"96\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#b45309\">Tranche L[1:4] = [25, 38, 44]  (borne 4 EXCLUE !)</text>\n    </g>\n    <text x=\"230\" y=\"154\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\">range(5) donne [0, 1, 2, 3, 4]  •  Dernier élément = L[-1] = L[len(L)-1]</text>\n  </svg>\n  <div class=\"svg-caption\">Règle d'or Python : les indices démarrent à 0 et la borne de fin dans range(a, b) ou L[a:b] est TOUJOURS exclue !</div>\n</div>\n\n                      <p><strong>Astuce pratique pour vérifier la longueur d'une tranche :</strong> <code>L[a:b]</code> contient exactement <code>b - a</code> éléments ! Par exemple <code>L[1:4]</code> contient $4 - 1 = 3$ éléments (indices 1, 2, 3).</p>\n                    "
        },
        {
          "heading": "2. Les 3 patrons de code Python qui reviennent partout au concours",
          "html": "\n                      <table class=\"data-table\">\n                        <thead><tr><th>Besoin classique</th><th>Code Python propre (à copier-coller mentalement)</th></tr></thead>\n                        <tbody>\n                          <tr><td><strong>Calculer une somme / moyenne</strong></td><td><code>s = 0</code><br><code>for x in L: s = s + x</code><br><code>moy = s / len(L)</code> (ou <code>sum(L) / len(L)</code>)</td></tr>\n                          <tr><td><strong>Chercher un maximum et son indice</strong></td><td><code>imax = 0</code><br><code>for i in range(1, len(L)):</code><br>&nbsp;&nbsp;<code>if L[i] > L[imax]: imax = i</code></td></tr>\n                          <tr><td><strong>Construire une liste de résultats</strong></td><td><code>Y = []</code><br><code>for x in X: Y.append(2*x + 1)</code></td></tr>\n                        </tbody>\n                      </table>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Écrire <code>print(res)</code> au lieu de <code>return res</code></strong> dans une fonction : <code>print</code> affiche seulement à l'écran et renvoie <code>None</code> (inutilisable dans la suite du programme !).</li>\n                <li><strong>Oublier les deux-points <code>:</code></strong> à la fin de <code>def</code>, <code>if</code>, <code>elif</code>, <code>else</code>, <code>for</code>, <code>while</code>, ou oublier d'indenter le bloc dessous.</li>\n                <li><strong>Utiliser <code>=</code> au lieu de <code>==</code> dans un <code>if</code></strong>, ou utiliser <code>^</code> au lieu de <code>**</code> pour une puissance.</li>\n                <li><strong>Dépasser la taille d'une liste (<code>IndexError</code>) :</strong> pour une liste de taille $n$, le dernier indice valide est <code>n - 1</code>, jamais <code>n</code>.</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (classique E1) :</strong> Écrire une fonction Python <code>depassements(vitesses, seuil)</code> qui prend une liste de vitesses mesurées et renvoie le <strong>nombre de mesures</strong> strictement supérieures à <code>seuil</code>.</p>\n              <p><strong>1. Initialisation :</strong> On crée un compteur <code>nb = 0</code> avant la boucle.</p>\n              <p><strong>2. Parcours & Test :</strong> On parcourt chaque élément <code>v</code> de <code>vitesses</code> et on incrémente <code>nb</code> si <code>v &gt; seuil</code>.</p>\n              <p><strong>3. Code Python complet :</strong></p>\n              <pre style=\"background:var(--surface-alt);padding:12px;border-radius:8px;overflow-x:auto;font-size:0.86rem;border:1px solid var(--border);\"><code>def depassements(vitesses, seuil):\n    nb = 0\n    for v in vitesses:\n        if v &gt; seuil:\n            nb = nb + 1\n    return nb</code></pre>\n              <p><strong>4. Test mental :</strong> Pour <code>depassements([18, 21, 25, 19], 20)</code>, la fonction teste chaque valeur et renvoie <code>2</code>.</p>\n            "
    },
    {
      "id": "info_f2",
      "shortTitle": "F2. Pandas, NumPy & Matplotlib",
      "title": "Fiche 2 — Exploitation de mesures (Pandas, NumPy) & Tracés Matplotlib (E1 2026)",
      "criticite": "Indispensable",
      "readTime": "12 min",
      "annales": "E1 2026 (Q30–Q31 lecture Excel & tracé matplotlib), E1 2023–2025",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Imports standards :</strong>\n                  <code>import numpy as np</code> &nbsp;|&nbsp; <code>import pandas as pd</code> &nbsp;|&nbsp; <code>import matplotlib.pyplot as plt</code>\n                </li>\n                <li><strong>Lire un tableau de mesures (Excel / CSV) :</strong>\n                  <code>df = pd.read_excel(\"fichier.xlsx\")</code> (ou <code>pd.read_csv(\"fichier.csv\", sep=\";\")</code>) puis extraire une colonne : <code>t = df[\"Temps\"]</code>.\n                </li>\n                <li><strong>Tableaux NumPy (calcul vectoriel) :</strong> <code>np.linspace(0, 10, 100)</code> (100 points de 0 à 10 inclus), <code>np.zeros(n)</code>, et opérations directes sur tout le tableau : <code>y = 2 * t + 1</code> (contrairement aux listes Python !).</li>\n                <li><strong>Tracé Matplotlib complet :</strong> <code>plt.subplot(nlignes, ncols, numero)</code>, <code>plt.plot(x, y, label=\"...\")</code>, <code>plt.xlabel(...)</code>, <code>plt.ylabel(...)</code>, <code>plt.grid()</code>, <code>plt.legend()</code>, <code>plt.show()</code>.</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Comprendre le pipeline Pandas → NumPy → Matplotlib (E1 2026)",
          "html": "\n                      <p>Dans les sujets récents (en particulier Q30–Q31 E1 2026), on te donne un script à trous qui importe un relevé expérimental Excel/CSV et trace deux courbes superposées (par exemple vitesse et accélération). Retiens cette architecture simple :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 190\" width=\"440\" height=\"182\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Figure subplot(2, 1, ...) -->\n    <rect x=\"8\" y=\"8\" width=\"222\" height=\"174\" rx=\"8\" fill=\"#ffffff\" stroke=\"#94a3b8\" stroke-width=\"1.5\"/>\n    <text x=\"119\" y=\"23\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">plt.subplot(2, 1, 1) — Haut</text>\n    <rect x=\"34\" y=\"29\" width=\"182\" height=\"54\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#64748b\"/>\n    <path d=\"M 36 78 Q 85 34 125 46 T 214 40\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/>\n    <text x=\"22\" y=\"58\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#2563eb\" transform=\"rotate(-90 22 58)\">ylabel()</text>\n    <rect x=\"160\" y=\"34\" width=\"50\" height=\"14\" rx=\"2\" fill=\"#ffffff\" stroke=\"#cbd5e1\"/>\n    <text x=\"185\" y=\"44\" text-anchor=\"middle\" font-size=\"7.5\" fill=\"#2563eb\">legend()</text>\n\n    <text x=\"119\" y=\"102\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#0f172a\">plt.subplot(2, 1, 2) — Bas</text>\n    <rect x=\"34\" y=\"108\" width=\"182\" height=\"54\" fill=\"rgba(22,163,74,0.04)\" stroke=\"#64748b\"/>\n    <path d=\"M 36 156 L 90 120 L 160 120 L 214 156\" fill=\"none\" stroke=\"#16a34a\" stroke-width=\"2.2\"/>\n    <text x=\"22\" y=\"136\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#16a34a\" transform=\"rotate(-90 22 136)\">ylabel()</text>\n    <text x=\"125\" y=\"175\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"bold\" fill=\"#475569\">plt.xlabel(\"Temps (s)\")</text>\n\n    <!-- Droite : Pipeline Pandas -> Matplotlib -->\n    <rect x=\"242\" y=\"8\" width=\"212\" height=\"174\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"348\" y=\"27\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">Pipeline E1 2026 (Q30–Q31)</text>\n    <rect x=\"256\" y=\"38\" width=\"184\" height=\"30\" rx=\"5\" fill=\"#ffffff\" stroke=\"#2563eb\"/>\n    <text x=\"348\" y=\"57\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#1e3a8a\">df = pd.read_excel(\"mes.xlsx\")</text>\n    <text x=\"348\" y=\"79\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#64748b\">↓</text>\n    <rect x=\"256\" y=\"85\" width=\"184\" height=\"30\" rx=\"5\" fill=\"#ffffff\" stroke=\"#16a34a\"/>\n    <text x=\"348\" y=\"104\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#166534\">t = df[\"Temps\"].to_numpy()</text>\n    <text x=\"348\" y=\"126\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#64748b\">↓</text>\n    <rect x=\"256\" y=\"132\" width=\"184\" height=\"38\" rx=\"5\" fill=\"#ffffff\" stroke=\"#d97706\"/>\n    <text x=\"348\" y=\"148\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#b45309\">plt.plot(t, y, label=\"Mesure\")</text>\n    <text x=\"348\" y=\"162\" text-anchor=\"middle\" font-size=\"9.5\" fill=\"#475569\">plt.grid() • plt.legend() • plt.show()</text>\n  </svg>\n  <div class=\"svg-caption\">Structure d'une figure Matplotlib à 2 graphiques superposés (subplot(2, 1, 1) et (2, 1, 2)) et chaîne Pandas → NumPy → Plot.</div>\n</div>\n\n                      <p><strong>Comment lire <code>plt.subplot(2, 1, 2)</code> sans hésiter ?</strong> Les 3 chiffres signifient toujours : <strong>(nombre de lignes, nombre de colonnes, numéro du graphique actif)</strong>. Donc <code>(2, 1, 1)</code> = 2 graphiques empilés verticalement, on dessine dans le n°1 (haut) ; <code>(2, 1, 2)</code> = on passe au n°2 (bas).</p>\n                    "
        },
        {
          "heading": "2. Liste Python vs Tableau NumPy (le piège classique !)",
          "html": "\n                      <table class=\"data-table\">\n                        <thead><tr><th>Opération</th><th>Sur une liste <code>L = [1, 2, 3]</code></th><th>Sur un array <code>A = np.array([1, 2, 3])</code></th></tr></thead>\n                        <tbody>\n                          <tr><td><code>2 * ...</code></td><td><code>[1, 2, 3, 1, 2, 3]</code> (répète la liste !)</td><td><code>array([2, 4, 6])</code> (multiplie chaque valeur ✓)</td></tr>\n                          <tr><td><code>... + ...</code></td><td>Concatène les deux listes bout à bout</td><td>Additionne terme à terme ✓</td></tr>\n                          <tr><td><code>np.sin(...)</code></td><td>Fonctionne (convertit en array)</td><td>Applique $\\sin$ à chaque élément ✓</td></tr>\n                        </tbody>\n                      </table>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Confondre les arguments de <code>plt.plot(x, y)</code> :</strong> l'abscisse (souvent le temps <code>t</code>) est TOUJOURS en <strong>1er</strong>, l'ordonnée en <strong>2e</strong> !</li>\n                <li><strong>Oublier <code>plt.legend()</code></strong> alors qu'on a mis <code>label=\"...\"</code> dans <code>plt.plot()</code> : sans <code>plt.legend()</code>, la légende n'apparaît pas.</li>\n                <li><strong>Confondre <code>np.arange(0, 10, 0.1)</code> (3e argument = PAS) et <code>np.linspace(0, 10, 100)</code> (3e argument = NOMBRE DE POINTS)</strong>.</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (inspiré Q30 E1 2026) :</strong> Compléter un script qui lit <code>mesures.xlsx</code> (colonnes <code>\"t\"</code>, <code>\"vitesse\"</code>, <code>\"accel\"</code>) et affiche sur deux graphiques superposés la vitesse en haut (avec légende et grille) et l'accélération en bas.</p>\n              <pre style=\"background:var(--surface-alt);padding:12px;border-radius:8px;overflow-x:auto;font-size:0.86rem;border:1px solid var(--border);\"><code>import pandas as pd\nimport matplotlib.pyplot as plt\n\ndf = pd.read_excel(\"mesures.xlsx\")\nt = df[\"t\"]\n\nplt.subplot(2, 1, 1)\nplt.plot(t, df[\"vitesse\"], label=\"Vitesse mesurée\")\nplt.ylabel(\"Vitesse (tr/min)\")\nplt.grid()\nplt.legend()\n\nplt.subplot(2, 1, 2)\nplt.plot(t, df[\"accel\"], label=\"Accélération\")\nplt.xlabel(\"Temps (s)\")\nplt.ylabel(\"Accélération (g)\")\nplt.grid()\nplt.legend()\nplt.show()</code></pre>\n            "
    },
    {
      "id": "info_f3",
      "shortTitle": "F3. Dichotomie & Euler",
      "title": "Fiche 3 — Algorithmes numériques du concours : Dichotomie (E1 2025) & Méthode d'Euler",
      "criticite": "Indispensable",
      "readTime": "14 min",
      "annales": "E1 2025 (Q25 dichotomie), Programme commun SII (Euler explicite)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Dichotomie (résoudre $f(x) = 0$ sur $[a, b]$ avec $f$ continue et $f(a)\\cdot f(b) < 0$) :</strong>\n                  <ol style=\"margin:4px 0;\">\n                    <li>Tant que $b - a > \\varepsilon$ : on calcule le milieu $m = (a + b) / 2$.</li>\n                    <li>Si $f(a)\\cdot f(m) \\le 0$, la racine est à gauche $\\implies b = m$ ; sinon elle est à droite $\\implies a = m$.</li>\n                    <li>À la fin, on renvoie $(a + b)/2$.</li>\n                  </ol>\n                </li>\n                <li><strong>Nombre d'itérations de la dichotomie :</strong> après $k$ étapes, la largeur vaut $\\dfrac{b_0 - a_0}{2^k} \\le \\varepsilon \\implies \\mathbf{k = \\left\\lceil\\dfrac{\\ln((b_0-a_0)/\\varepsilon)}{\\ln 2}\\right\\rceil}$.</li>\n                <li><strong>Méthode d'Euler explicite (résoudre $y'(t) = f(t, y)$ avec pas $h = \\Delta t$) :</strong>\n                  $$\\mathbf{y_{k+1} = y_k + h \\cdot f(t_k, y_k)} \\qquad\\text{et}\\qquad t_{k+1} = t_k + h$$\n                  Plus le pas $h$ est petit, plus la solution est précise (et pour un 1er ordre de constante de temps $\\tau$, il faut $h \\ll \\tau$, au minimum $h < 2\\tau$ pour rester stable).\n                </li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Visualiser la Dichotomie et la Méthode d'Euler",
          "html": "\n                      <p>Ce sont les <strong>deux algorithmes de calcul scientifique les plus classiques</strong> en SII. L'un cherche où une courbe coupe zéro (comme en Q25 E1 2025 pour trouver le point de fonctionnement), l'autre trace pas à pas la solution d'une équation différentielle :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 165\" width=\"440\" height=\"158\" xmlns=\"http://www.w3.org/2000/svg\">\n    <!-- Gauche : Dichotomie -->\n    <rect x=\"6\" y=\"8\" width=\"218\" height=\"148\" rx=\"8\" fill=\"rgba(37,99,235,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"115\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">Dichotomie (E1 2025)</text>\n    <line x1=\"24\" y1=\"88\" x2=\"208\" y2=\"88\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <path d=\"M 34 125 Q 115 98 196 42\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\"/>\n    <!-- Bornes a, m, b -->\n    <circle cx=\"34\" cy=\"125\" r=\"3.5\" fill=\"#dc2626\"/>\n    <line x1=\"34\" y1=\"88\" x2=\"34\" y2=\"125\" stroke=\"#dc2626\" stroke-dasharray=\"3,2\"/>\n    <text x=\"34\" y=\"82\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#dc2626\">a (f&lt;0)</text>\n    <circle cx=\"196\" cy=\"42\" r=\"3.5\" fill=\"#16a34a\"/>\n    <line x1=\"196\" y1=\"42\" x2=\"196\" y2=\"88\" stroke=\"#16a34a\" stroke-dasharray=\"3,2\"/>\n    <text x=\"196\" y=\"102\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#16a34a\">b (f&gt;0)</text>\n    <circle cx=\"115\" cy=\"94\" r=\"4\" fill=\"#d97706\"/>\n    <line x1=\"115\" y1=\"78\" x2=\"115\" y2=\"100\" stroke=\"#d97706\" stroke-width=\"2\"/>\n    <text x=\"115\" y=\"72\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\" fill=\"#d97706\">m=(a+b)/2</text>\n    <text x=\"115\" y=\"144\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#0f172a\">Largeur divisée par 2 à chaque tour !</text>\n\n    <!-- Droite : Méthode d'Euler -->\n    <rect x=\"234\" y=\"8\" width=\"220\" height=\"148\" rx=\"8\" fill=\"rgba(22,163,74,0.04)\" stroke=\"#cbd5e1\"/>\n    <text x=\"344\" y=\"25\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#16a34a\">Méthode d'Euler (EDO y' = f)</text>\n    <line x1=\"252\" y1=\"126\" x2=\"438\" y2=\"126\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <line x1=\"252\" y1=\"126\" x2=\"252\" y2=\"38\" stroke=\"#64748b\" stroke-width=\"1.5\"/>\n    <!-- Courbe exacte -->\n    <path d=\"M 252 126 Q 305 60 432 50\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"4,3\"/>\n    <!-- Segments Euler -->\n    <polyline points=\"252,126 300,72 348,54 396,50\" fill=\"none\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n    <circle cx=\"252\" cy=\"126\" r=\"3.5\" fill=\"#dc2626\"/>\n    <circle cx=\"300\" cy=\"72\" r=\"3.5\" fill=\"#dc2626\"/>\n    <circle cx=\"348\" cy=\"54\" r=\"3.5\" fill=\"#dc2626\"/>\n    <text x=\"276\" y=\"139\" text-anchor=\"middle\" font-size=\"9.5\" font-weight=\"bold\" fill=\"#475569\">← pas h →</text>\n    <text x=\"344\" y=\"148\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#dc2626\">y[k+1] = y[k] + h · y'[k]</text>\n  </svg>\n  <div class=\"svg-caption\">Deux grands classiques numériques : la dichotomie (divise [a,b] par 2) et Euler explicite (avance le long de la tangente par pas h).</div>\n</div>\n\n                      <p><em>Teste le <strong>Labo 2 interactif</strong> (onglet « Labos interactifs ») pour voir chaque itération de la dichotomie réduire l'intervalle, et observer l'erreur (voire l'instabilité !) d'Euler quand on augmente le pas $h$ !</em></p>\n                    "
        },
        {
          "heading": "2. Les deux codes Python canoniques (à connaître par cœur)",
          "html": "\n                      <p><strong>A. Dichotomie (E1 2025) :</strong></p>\n                      <pre style=\"background:var(--surface-alt);padding:12px;border-radius:8px;overflow-x:auto;font-size:0.85rem;border:1px solid var(--border);\"><code>def dichotomie(f, a, b, eps):\n    while (b - a) &gt; eps:\n        m = (a + b) / 2\n        if f(a) * f(m) &lt;= 0:\n            b = m\n        else:\n            a = m\n    return (a + b) / 2</code></pre>\n                      <p><strong>B. Euler explicite pour $\\tau\\,y' + y = K E_0 \\iff y' = \\dfrac{K E_0 - y}{\\tau}$ :</strong></p>\n                      <pre style=\"background:var(--surface-alt);padding:12px;border-radius:8px;overflow-x:auto;font-size:0.85rem;border:1px solid var(--border);\"><code>def euler_1er_ordre(tau, K, E0, y0, h, n):\n    y = [y0]\n    for k in range(n):\n        dy = (K * E0 - y[k]) / tau\n        y.append(y[k] + h * dy)\n    return y</code></pre>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Oublier la condition initiale de la dichotomie ($f(a)\\cdot f(b) < 0$) :</strong> si $f(a)$ et $f(b)$ sont de même signe, l'algorithme ne garantit aucune racine.</li>\n                <li><strong>Inverser <code>b = m</code> et <code>a = m</code></strong> dans le <code>if f(a)*f(m) &lt;= 0</code> : si le changement de signe est entre <code>a</code> et <code>m</code>, c'est la borne droite <code>b</code> qui se rapproche en devenant <code>m</code> !</li>\n                <li><strong>Choisir un pas $h$ trop grand dans Euler :</strong> pour un 1er ordre, si $h > 2\\tau$, la suite numérique oscille et <strong>diverge</strong> complètement !</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (type Q25 E1 2025) :</strong> On cherche la racine de $f(x) = x^2 - 2 = 0$ sur $[1, 2]$ par dichotomie avec une précision $\\varepsilon = 0{,}01$. 1) Donner les 2 premières itérations. 2) Combien d'itérations $k$ suffisent au maximum ?</p>\n              <p><strong>1. Vérification initiale :</strong> $f(1) = -1 < 0$ et $f(2) = +2 > 0 \\implies f(1)\\cdot f(2) < 0$ (changement de signe OK).</p>\n              <p><strong>2. Itérations :</strong><br>\n              • Tour 1 : $m_1 = 1{,}5$, $f(1{,}5) = 0{,}25 > 0 \\implies$ même signe que $b$, donc nouveau $[a, b] = [1\\,,\\, 1{,}5]$.<br>\n              • Tour 2 : $m_2 = 1{,}25$, $f(1{,}25) = -0{,}4375 < 0 \\implies$ même signe que $a$, donc nouveau $[a, b] = [1{,}25\\,,\\, 1{,}5]$.</p>\n              <p><strong>3. Nombre d'itérations pour $b - a \\le 0{,}01$ :</strong>\n              $$\\frac{2 - 1}{2^k} \\le 0{,}01 \\iff 2^k \\ge 100 \\implies \\mathbf{k = 7\\text{ itérations}} \\quad (2^7 = 128 \\ge 100)$$</p>\n            "
    },
    {
      "id": "info_f4",
      "shortTitle": "F4. Filtrage numérique FIR",
      "title": "Fiche 4 — Traitement numérique du signal : Filtrage FIR / Moyenne glissante (E1 2026)",
      "criticite": "Fréquent",
      "readTime": "12 min",
      "annales": "E1 2026 (Q32–Q33 filtrage numérique de mesure bruitée)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>But d'un filtre numérique passe-bas :</strong> supprimer le <strong>bruit haute fréquence</strong> d'un capteur tout en conservant l'allure utile du signal.</li>\n                <li><strong>Équation d'un filtre FIR (Réponse Impulsionnelle Finie) d'ordre $N$ :</strong>\n                  $$y[n] = \\sum_{k=0}^{N-1} b_k \\cdot x[n - k]$$\n                  Il n'utilise que des échantillons d'<strong>entrée</strong> (pas de boucle de retour sur $y$ $\\implies$ <strong>toujours stable</strong> !).\n                </li>\n                <li><strong>Cas particulier — Moyenne glissante sur $N$ points ($b_k = 1/N$) :</strong>\n                  $$y[n] = \\frac{1}{N}\\sum_{k=0}^{N-1} x[n - k] = \\frac{x[n] + x[n-1] + \\dots + x[n-N+1]}{N}$$\n                </li>\n                <li><strong>Compromis fondamental :</strong> augmenter $N$ lisse davantage le bruit, mais <strong>ralentit la réponse</strong> et introduit un <strong>retard de $\\dfrac{N-1}{2}$ échantillons</strong> (soit $\\frac{N-1}{2}\\cdot T_e$ secondes).</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Comment fonctionne une fenêtre glissante sur un signal bruité ?",
          "html": "\n                      <p>Un signal réel de capteur (accéléromètre, codeur dérivé) est toujours parasité par de petites vibrations rapides. La moyenne glissante remplace chaque point $x[n]$ par la moyenne des $N$ derniers points mesurés :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 155\" width=\"440\" height=\"148\" xmlns=\"http://www.w3.org/2000/svg\">\n    <text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">Filtre FIR — Moyenne glissante sur N = 3 échantillons (E1 2026)</text>\n    <!-- Tableau x[n] -->\n    <g transform=\"translate(30, 32)\">\n      <text x=\"-4\" y=\"24\" text-anchor=\"end\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#475569\">x :</text>\n      <rect x=\"0\" y=\"6\" width=\"60\" height=\"28\" fill=\"#ffffff\" stroke=\"#cbd5e1\"/>\n      <text x=\"30\" y=\"24\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">x[0]</text>\n      <rect x=\"60\" y=\"6\" width=\"60\" height=\"28\" fill=\"#ffffff\" stroke=\"#cbd5e1\"/>\n      <text x=\"90\" y=\"24\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">x[1]</text>\n      <!-- Fenêtre glissante active (n-2, n-1, n) -->\n      <rect x=\"120\" y=\"4\" width=\"180\" height=\"32\" rx=\"4\" fill=\"rgba(245,158,11,0.18)\" stroke=\"#d97706\" stroke-width=\"2.2\"/>\n      <line x1=\"180\" y1=\"4\" x2=\"180\" y2=\"36\" stroke=\"#d97706\" stroke-width=\"1.2\"/>\n      <line x1=\"240\" y1=\"4\" x2=\"240\" y2=\"36\" stroke=\"#d97706\" stroke-width=\"1.2\"/>\n      <text x=\"150\" y=\"24\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#92400e\">x[n−2]</text>\n      <text x=\"210\" y=\"24\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#92400e\">x[n−1]</text>\n      <text x=\"270\" y=\"24\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#92400e\">x[n]</text>\n\n      <rect x=\"300\" y=\"6\" width=\"60\" height=\"28\" fill=\"#ffffff\" stroke=\"#cbd5e1\"/>\n      <text x=\"330\" y=\"24\" text-anchor=\"middle\" font-size=\"11\" fill=\"#64748b\">x[n+1]</text>\n\n      <!-- Flèches vers y[n] -->\n      <line x1=\"150\" y1=\"36\" x2=\"262\" y2=\"66\" stroke=\"#d97706\" stroke-width=\"1.6\"/>\n      <line x1=\"210\" y1=\"36\" x2=\"268\" y2=\"66\" stroke=\"#d97706\" stroke-width=\"1.6\"/>\n      <line x1=\"270\" y1=\"36\" x2=\"270\" y2=\"66\" stroke=\"#d97706\" stroke-width=\"1.8\"/>\n\n      <!-- Sortie y[n] -->\n      <rect x=\"148\" y=\"68\" width=\"244\" height=\"30\" rx=\"6\" fill=\"rgba(22,163,74,0.14)\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n      <text x=\"270\" y=\"87\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#166534\">y[n] = (x[n] + x[n−1] + x[n−2]) / 3</text>\n    </g>\n    <text x=\"230\" y=\"146\" text-anchor=\"middle\" font-size=\"10.5\" font-weight=\"bold\" fill=\"#0f172a\">N grand ⇒ signal très lisse, MAIS retard de (N−1)/2 échantillons !</text>\n  </svg>\n  <div class=\"svg-caption\">Un filtre FIR calcule chaque sortie y[n] comme une combinaison linéaire des N derniers échantillons d'entrée x[n], x[n−1], ..., x[n−N+1].</div>\n</div>\n\n                      <p><strong>Attention aux premiers points ($n < N - 1$) !</strong> Pour $n = 0$ ou $n = 1$, l'indice $n - 2$ serait négatif (ce qui, en Python, irait chercher à la <em>fin</em> de la liste !). On commence donc la boucle à <code>range(N - 1, len(x))</code> (ou on complète les premiers points par 0 / par la moyenne partielle).</p>\n                      <p><em>Teste immédiatement le <strong>Labo 1 interactif (Filtre FIR)</strong> pour observer le lissage du bruit et le décalage temporel quand tu augmentes $N$ !</em></p>\n                    "
        },
        {
          "heading": "2. Implémentation Python propre d'une moyenne glissante (type E1 2026)",
          "html": "\n                      <pre style=\"background:var(--surface-alt);padding:12px;border-radius:8px;overflow-x:auto;font-size:0.86rem;border:1px solid var(--border);\"><code>def moyenne_glissante(x, N):\n    y = []\n    for n in range(N - 1, len(x)):\n        somme = 0\n        for k in range(N):\n            somme = somme + x[n - k]\n        y.append(somme / N)\n    return y</code></pre>\n                      <p><strong>Version courte avec slicing :</strong> à l'intérieur de la boucle, <code>sum(x[n - N + 1 : n + 1]) / N</code> fait exactement le même calcul en 1 ligne !</p>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Oublier les effets de bord (<code>x[n - k]</code> avec <code>n - k &lt; 0</code>) :</strong> en Python, <code>x[-1]</code> ne plante pas mais lit le <em>dernier</em> élément de la liste, ce qui corrompt tout le début du signal filtré !</li>\n                <li><strong>Oublier que la somme des coefficients d'un filtre passe-bas de gain unitaire doit valoir 1</strong> ($\\sum b_k = 1$) : sinon le filtre amplifie ou atténue le signal utile !</li>\n                <li><strong>Confondre FIR et IIR :</strong> un filtre <strong>FIR</strong> ne dépend que de $x$ (toujours stable) ; un filtre <strong>IIR</strong> (récursif, ex. $y[n] = \\alpha x[n] + (1-\\alpha)y[n-1]$) réutilise les sorties précédentes $y[n-1]$.</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé (type Q32 E1 2026) :</strong> Un accéléromètre échantillonné à $f_e = 100\\text{ Hz}$ ($T_e = 0{,}01\\text{ s}$) délivre la séquence brute <code>x = [10, 12, 8, 13, 9, 11]</code>. 1) Calculer la sortie de la moyenne glissante sur $N = 3$ points pour $n = 2, 3, 4, 5$. 2) Quel est le retard temporel introduit par ce filtre ?</p>\n              <p><strong>1. Calcul pas à pas ($y[n] = (x[n] + x[n-1] + x[n-2])/3$) :</strong><br>\n              • $n = 2$ : $(8 + 12 + 10)/3 = \\mathbf{10{,}0}$<br>\n              • $n = 3$ : $(13 + 8 + 12)/3 = \\mathbf{11{,}0}$<br>\n              • $n = 4$ : $(9 + 13 + 8)/3 = \\mathbf{10{,}0}$<br>\n              • $n = 5$ : $(11 + 9 + 13)/3 = \\mathbf{11{,}0}$</p>\n              <p><strong>2. Effet :</strong> Les pics de bruit (8 et 13) sont ramenés entre 10 et 11 !</p>\n              <p><strong>3. Retard introduit :</strong> $\\Delta t = \\dfrac{N - 1}{2}\\cdot T_e = \\dfrac{3 - 1}{2}\\times 0{,}01 = \\mathbf{0{,}01\\text{ s}}$ (1 échantillon).</p>\n            "
    },
    {
      "id": "info_f5",
      "shortTitle": "F5. Binaire, Hexa & Complément à 2",
      "title": "Fiche 5 — Codage numérique : Binaire, Hexadécimal, Complément à 2 & Flottants",
      "criticite": "Fréquent",
      "readTime": "12 min",
      "annales": "E1 2026 (Q29 codeur 29 bits), Réseaux/Bus industriels (trames hexadécimales)",
      "essentials": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Binaire (base 2) $\\to$ Décimal :</strong> chaque bit a un poids $2^k$ ($128, 64, 32, 16, 8, 4, 2, 1$ sur 1 octet).</li>\n                <li><strong>Hexadécimal (base 16, préfixe <code>0x</code>) :</strong> chiffres $0\\text{–}9$ puis $\\mathbf{A=10, B=11, C=12, D=13, E=14, F=15}$. <strong>1 chiffre hexa = exactement 4 bits !</strong></li>\n                <li><strong>Plage de valeurs sur $n$ bits :</strong>\n                  <ul>\n                    <li><strong>Entier non signé :</strong> de $0$ à $\\mathbf{2^n - 1}$ (sur 8 bits : $0$ à $255$).</li>\n                    <li><strong>Entier signé (Complément à 2) :</strong> de $\\mathbf{-2^{n-1}}$ à $\\mathbf{+2^{n-1} - 1}$ (sur 8 bits : $-128$ à $+127$).</li>\n                  </ul>\n                </li>\n                <li><strong>Coder un nombre négatif $-x$ en Complément à 2 :</strong> écrire $+x$ en binaire sur $n$ bits $\\to$ <strong>inverser</strong> tous les bits ($0\\leftrightarrow 1$) $\\to$ <strong>ajouter 1</strong> !</li>\n                <li><strong>Flottants (<code>float</code>) :</strong> en binaire, $0{,}1 + 0{,}2 \\neq 0{,}3$ (petite erreur d'arrondi $\\approx 10^{-16}$). On ne teste JAMAIS <code>x == y</code> sur des réels, mais <code>abs(x - y) &lt; 1e-9</code> !</li>\n              </ul>\n            ",
      "sections": [
        {
          "heading": "1. Passer instantanément du binaire à l'hexadécimal",
          "html": "\n                      <p>Dans les automates et les bus industriels (CAN, Modbus), on écrit les octets en <strong>hexadécimal</strong> parce que c'est 4 fois plus court que le binaire et que la conversion se fait <em>sans division</em>, en groupant simplement les bits par 4 :</p>\n                      \n<div class=\"svg-figure\">\n  <svg viewBox=\"0 0 460 155\" width=\"440\" height=\"148\" xmlns=\"http://www.w3.org/2000/svg\">\n    <text x=\"230\" y=\"20\" text-anchor=\"middle\" font-size=\"11.5\" font-weight=\"bold\" fill=\"#2563eb\">Un octet (8 bits) = 2 paquets de 4 bits = 2 chiffres Hexadécimaux</text>\n    <!-- 8 bits : 1010 1101 = 0xAD = 173 -->\n    <g transform=\"translate(30, 34)\">\n      <!-- Paquet gauche 1010 = A -->\n      <rect x=\"0\" y=\"0\" width=\"188\" height=\"44\" rx=\"6\" fill=\"rgba(37,99,235,0.10)\" stroke=\"#2563eb\" stroke-width=\"2\"/>\n      <text x=\"24\" y=\"27\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\">1</text>\n      <text x=\"70\" y=\"27\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\">0</text>\n      <text x=\"116\" y=\"27\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\">1</text>\n      <text x=\"162\" y=\"27\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\">0</text>\n      <text x=\"24\" y=\"12\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#64748b\">128</text>\n      <text x=\"70\" y=\"12\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#64748b\">64</text>\n      <text x=\"116\" y=\"12\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#64748b\">32</text>\n      <text x=\"162\" y=\"12\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#64748b\">16</text>\n      <text x=\"94\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#2563eb\">1010₂ = 10₁₀ = A₁₆</text>\n\n      <!-- Paquet droite 1101 = D -->\n      <rect x=\"212\" y=\"0\" width=\"188\" height=\"44\" rx=\"6\" fill=\"rgba(22,163,74,0.10)\" stroke=\"#16a34a\" stroke-width=\"2\"/>\n      <text x=\"236\" y=\"27\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\">1</text>\n      <text x=\"282\" y=\"27\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\">1</text>\n      <text x=\"328\" y=\"27\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\">0</text>\n      <text x=\"374\" y=\"27\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"bold\" fill=\"#0f172a\">1</text>\n      <text x=\"236\" y=\"12\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#64748b\">8</text>\n      <text x=\"282\" y=\"12\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#64748b\">4</text>\n      <text x=\"328\" y=\"12\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#64748b\">2</text>\n      <text x=\"374\" y=\"12\" text-anchor=\"middle\" font-size=\"8.5\" fill=\"#64748b\">1</text>\n      <text x=\"306\" y=\"62\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#16a34a\">1101₂ = 13₁₀ = D₁₆</text>\n    </g>\n    <text x=\"230\" y=\"122\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">(1010 1101)₂  =  0xAD  =  10×16 + 13 = 173₁₀</text>\n    <text x=\"230\" y=\"142\" text-anchor=\"middle\" font-size=\"10\" fill=\"#dc2626\" font-weight=\"bold\">En signé (Complément à 2 sur 8 bits) : bit MSB = 1 ⇒ nombre négatif (173 − 256 = −83)</text>\n  </svg>\n  <div class=\"svg-caption\">Pour convertir entre binaire et hexadécimal, il suffit de découper par paquets de 4 bits (poids 8-4-2-1).</div>\n</div>\n"
        },
        {
          "heading": "2. Complément à 2 : lire et écrire un entier négatif sans piège",
          "html": "\n                      <p>En complément à 2 sur $n$ bits, le <strong>bit de gauche (MSB) indique le signe</strong> ($0 \\implies$ positif ou nul ; $1 \\implies$ strictement négatif).</p>\n                      <ul>\n                        <li><strong>Coder $-5$ sur 8 bits :</strong> $+5 = \\texttt{0000 0101}$ $\\xrightarrow{\\text{inverser}}$ $\\texttt{1111 1010}$ $\\xrightarrow{+1}$ $\\mathbf{\\texttt{1111 1011}}$ (soit <code>0xFB</code>).</li>\n                        <li><strong>Vérification rapide :</strong> $256 - 5 = 251$, et $251_{10} = 15\\times 16 + 11 = \\texttt{0xFB}$ ! (Astuce imparable : pour un nombre négatif sur $n$ bits, sa représentation est simplement $2^n - |x|$.)</li>\n                      </ul>\n                    "
        }
      ],
      "traps": "\n              <ul style=\"margin:0;padding-left:18px;\">\n                <li><strong>Croire que le maximum sur 8 bits non signés est $256$ :</strong> non ! Il y a $256$ valeurs, de $0$ à $\\mathbf{255}$ ($2^8 - 1$).</li>\n                <li><strong>Oublier d'ajouter $+1$</strong> après avoir inversé les bits dans le complément à 2.</li>\n                <li><strong>Écrire <code>if a == 0.3:</code> en Python</strong> sur des flottants issus d'un calcul : risque de renvoyer <code>False</code> à cause de la précision IEEE 754 !</li>\n              </ul>\n            ",
      "workedExample": "\n              <p><strong>Énoncé :</strong> Un capteur transmet sur un bus CAN l'octet hexadécimal <code>0xE6</code>. 1) Convertir <code>0xE6</code> en binaire puis en décimal non signé. 2) Si cet octet code une température signée en complément à 2 sur 8 bits, quelle température représente-t-il ?</p>\n              <p><strong>1. Conversion Hexa $\\to$ Binaire (par paquets de 4 bits) :</strong>\n              <code>E</code> $= 14 = \\texttt{1110}_2$ et <code>6</code> $= \\texttt{0110}_2 \\implies \\texttt{0xE6} = \\mathbf{\\texttt{1110 0110}_2}$.</p>\n              <p><strong>2. En décimal non signé :</strong> $14 \\times 16 + 6 = 224 + 6 = \\mathbf{230}$.</p>\n              <p><strong>3. En signé (Complément à 2 sur 8 bits) :</strong> Le bit de poids fort vaut $1$ $\\implies$ nombre négatif ! Sa valeur vaut $230 - 256 = \\mathbf{-26\\,^\\circ\\text{C}}$.</p>\n              <p><strong>4. Vérification :</strong> $+26 = \\texttt{0001 1010} \\xrightarrow{\\text{inv}} \\texttt{1110 0101} \\xrightarrow{+1} \\texttt{1110 0110} = \\texttt{0xE6}$ ✓.</p>\n            "
    },
    {
      "id": "info_f6",
      "shortTitle": "F6. Intégration & Dérivation num.",
      "title": "Fiche 6 — Intégration (Trapèzes) & Dérivation numériques (Différences finies)",
      "criticite": "Fréquent",
      "readTime": "12 min",
      "annales": "E1 2022–2026 (Calcul d'énergie consommée ∫P·dt ou d'accélération dv/dt depuis un relevé Excel)",
      "essentials": `
        <ul style="margin:0;padding-left:18px;">
          <li><strong>Intégration numérique — Méthode des trapèzes :</strong> pour intégrer une liste de mesures $y[i]$ relevées aux instants $t[i]$ (ex. énergie $E = \\int P(t)\\,dt$) :
            $$I = \\sum_{i=0}^{n-2} \\frac{y[i] + y[i+1]}{2} \\cdot (t[i+1] - t[i])$$
            (Nettement plus précise que la méthode des rectangles !)
          </li>
          <li><strong>Dérivation numérique (différences finies) :</strong> pour obtenir une vitesse $v = dx/dt$ ou une accélération $a = dv/dt$ depuis une liste de mesures :
            <ul>
              <li><strong>Dérivée avant (ordre 1) :</strong> $y'[i] \\approx \\dfrac{y[i+1] - y[i]}{t[i+1] - t[i]}$</li>
              <li><strong>Dérivée centrée (ordre 2, plus précise !) :</strong> $y'[i] \\approx \\dfrac{y[i+1] - y[i-1]}{t[i+1] - t[i-1]}$</li>
            </ul>
          </li>
          <li><strong>Piège bruit capteur :</strong> dériver numériquement un signal bruité <strong>amplifie fortement le bruit</strong> $\\implies$ il faut toujours <strong>filtrer</strong> (moyenne glissante FIR, Fiche 4) avant ou après !</li>
        </ul>
      `,
      "sections": [
        {
          "heading": "1. Visualiser les Trapèzes et les Différences finies + Codes Python",
          "html": `
            <div class="svg-figure">
              <svg viewBox="0 0 460 155" width="440" height="148" xmlns="http://www.w3.org/2000/svg">
                <!-- Gauche : Trapèzes -->
                <rect x="6" y="8" width="218" height="138" rx="8" fill="rgba(37,99,235,0.04)" stroke="#cbd5e1"/>
                <text x="115" y="25" text-anchor="middle" font-size="11" font-weight="bold" fill="#2563eb">Méthode des Trapèzes (∫ y·dt)</text>
                <line x1="24" y1="118" x2="206" y2="118" stroke="#64748b" stroke-width="1.5"/>
                <polygon points="44,118 44,72 96,52 96,118" fill="rgba(37,99,235,0.22)" stroke="#2563eb" stroke-width="1.8"/>
                <polygon points="96,118 96,52 148,66 148,118" fill="rgba(22,163,74,0.22)" stroke="#16a34a" stroke-width="1.8"/>
                <polygon points="148,118 148,66 196,42 196,118" fill="rgba(245,158,11,0.22)" stroke="#d97706" stroke-width="1.8"/>
                <text x="115" y="136" text-anchor="middle" font-size="10" font-weight="bold" fill="#0f172a">Aire_i = (y[i]+y[i+1])/2 · Δt</text>

                <!-- Droite : Différences finies -->
                <rect x="234" y="8" width="220" height="138" rx="8" fill="rgba(22,163,74,0.04)" stroke="#cbd5e1"/>
                <text x="344" y="25" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">Dérivée numérique (Pente)</text>
                <line x1="252" y1="118" x2="438" y2="118" stroke="#64748b" stroke-width="1.5"/>
                <path d="M 262 108 Q 344 76 424 38" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,3"/>
                <circle cx="296" cy="92" r="4" fill="#2563eb"/>
                <circle cx="344" cy="72" r="4" fill="#dc2626"/>
                <circle cx="392" cy="52" r="4" fill="#2563eb"/>
                <line x1="296" y1="92" x2="392" y2="52" stroke="#16a34a" stroke-width="2.5"/>
                <text x="344" y="136" text-anchor="middle" font-size="10" font-weight="bold" fill="#166534">Centrée : (y[i+1]−y[i−1]) / (2·Δt)</text>
              </svg>
              <div class="svg-caption">Trapèzes = somme d'aires (énergie, distance). Différences finies = pente locale (vitesse, accélération).</div>
            </div>
            <pre style="background:var(--surface-alt);padding:12px;border-radius:8px;overflow-x:auto;font-size:0.85rem;border:1px solid var(--border);"><code>def integrale_trapezes(t, y):
    aire = 0.0
    for i in range(len(t) - 1):
        aire = aire + 0.5 * (y[i] + y[i+1]) * (t[i+1] - t[i])
    return aire</code></pre>
            <p><em>Astuce NumPy :</em> <code>np.trapz(y, t)</code> (ou <code>np.trapezoid(y, t)</code>) et <code>np.gradient(y, t)</code> font respectivement les trapèzes et la dérivée en une ligne !</p>
          `
        }
      ],
      "traps": `
        <ul style="margin:0;padding-left:18px;">
          <li><strong>Écrire <code>for i in range(len(t)):</code> au lieu de <code>len(t) - 1</code> :</strong> l'accès à <code>y[i+1]</code> au dernier tour déclenche immédiatement une <code>IndexError</code> !</li>
          <li><strong>Oublier les unités de temps :</strong> si $P$ est en $\\text{W}$ et $t$ en $\\text{s}$, l'intégrale donne des <strong>Joules</strong> (diviser par $3{,}6\\times 10^6$ pour obtenir des $\\text{kWh}$ !).</li>
          <li><strong>Dériver un signal brut bruité sans filtrage préalable :</strong> diviser un petit bruit par un pas $\\Delta t = 0{,}01\\text{ s}$ le multiplie par $100$ !</li>
        </ul>
      `,
      "workedExample": `
        <p><strong>Énoncé :</strong> On mesure la puissance d'un moteur toutes les $2\\text{ s}$ : <code>t = [0, 2, 4, 6]</code> (s) et <code>P = [0, 1000, 2000, 2000]</code> (W). Calculer l'énergie consommée $E$ sur $[0, 6\\text{ s}]$ par la méthode des trapèzes.</p>
        <p><strong>1. Somme des 3 trapèzes ($\\Delta t = 2\\text{ s}$) :</strong><br>
        • $[0, 2]$ : $\\frac{0 + 1000}{2} \\times 2 = 1\\,000\\text{ J}$<br>
        • $[2, 4]$ : $\\frac{1000 + 2000}{2} \\times 2 = 3\\,000\\text{ J}$<br>
        • $[4, 6]$ : $\\frac{2000 + 2000}{2} \\times 2 = 4\\,000\\text{ J}$.</p>
        <p><strong>2. Total :</strong> $E = 1\\,000 + 3\\,000 + 4\\,000 = \\mathbf{8\\,000\\text{ J} = 8\\text{ kJ}}$.</p>
      `
    },
    {
      "id": "info_f7",
      "shortTitle": "F7. Réseaux & Bus industriels",
      "title": "Fiche 7 — Réseaux, Bus industriels (CAN, Modbus), Débits & Adressage IP",
      "criticite": "Fréquent",
      "readTime": "12 min",
      "annales": "E1 2022–2026 (Communication variateur/automate, GTB/GTC bâtiment, bus CAN)",
      "essentials": `
        <ul style="margin:0;padding-left:18px;">
          <li><strong>Débit binaire $D$ (en $\\text{bit/s}$) vs Rapidité de modulation $R$ (en $\\text{bauds}$) :</strong>
            $$D = R \\cdot \\log_2(M) \\qquad (\\text{en binaire pur } M = 2 \\implies D = R \\text{ et } T_{\\text{bit}} = 1/D)$$
          </li>
          <li><strong>Bus industriels incontournables en SII / Bâtiment (GTB) :</strong>
            <ul>
              <li><strong>Bus CAN</strong> (automobile, machines) : paire différentielle (immunité aux parasites), accès par priorité d'identifiant (arbitrage non destructif), jusqu'à $1\\text{ Mbit/s}$.</li>
              <li><strong>Modbus RTU (RS485) / BACnet / KNX</strong> (CVC &amp; GTB bâtiment) : architecture Maître/Esclave (ou Client/Serveur en Modbus TCP), jusqu'à $1200\\text{ m}$ en RS485.</li>
            </ul>
          </li>
          <li><strong>Adressage IPv4 (4 octets, ex. <code>192.168.1.25 / 24</code>) :</strong> le masque (<code>255.255.255.0</code> ou <code>/24</code>) sépare la partie <strong>Réseau</strong> (24 bits) et la partie <strong>Hôte</strong> ($n = 8$ bits $\\implies \\mathbf{2^n - 2 = 254}$ machines adressables, car <code>.0</code> = réseau et <code>.255</code> = broadcast).</li>
        </ul>
      `,
      "sections": [
        {
          "heading": "1. Trame industrielle & Adressage IPv4 en un coup d'œil",
          "html": `
            <div class="svg-figure">
              <svg viewBox="0 0 460 150" width="440" height="144" xmlns="http://www.w3.org/2000/svg">
                <!-- Haut : Structure d'une trame -->
                <text x="230" y="19" text-anchor="middle" font-size="11" font-weight="bold" fill="#2563eb">Structure type d'une trame industrielle (CAN / Modbus)</text>
                <g transform="translate(16, 28)">
                  <rect x="0" y="0" width="54" height="32" fill="rgba(100,116,139,0.18)" stroke="#475569"/>
                  <text x="27" y="20" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#334155">SOF</text>
                  <rect x="54" y="0" width="90" height="32" fill="rgba(37,99,235,0.16)" stroke="#2563eb"/>
                  <text x="99" y="20" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#1e3a8a">ID (Priorité)</text>
                  <rect x="144" y="0" width="150" height="32" fill="rgba(22,163,74,0.18)" stroke="#16a34a"/>
                  <text x="219" y="20" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#166534">Données utiles (0–8 octets)</text>
                  <rect x="294" y="0" width="76" height="32" fill="rgba(245,158,11,0.20)" stroke="#d97706"/>
                  <text x="332" y="20" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#92400e">CRC (Erreur)</text>
                  <rect x="370" y="0" width="58" height="32" fill="rgba(100,116,139,0.18)" stroke="#475569"/>
                  <text x="399" y="20" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#334155">ACK/EOF</text>
                </g>

                <!-- Bas : IPv4 + Masque -->
                <text x="230" y="84" text-anchor="middle" font-size="11" font-weight="bold" fill="#0f172a">Adresse IPv4 : 192.168.10.42  /  Masque 255.255.255.0 (/24)</text>
                <rect x="44" y="94" width="248" height="32" rx="5" fill="rgba(37,99,235,0.12)" stroke="#2563eb" stroke-width="1.8"/>
                <text x="168" y="114" text-anchor="middle" font-size="11" font-weight="bold" fill="#1e3a8a">192 . 168 . 10  (ID Réseau — 24 bits)</text>
                <rect x="298" y="94" width="118" height="32" rx="5" fill="rgba(22,163,74,0.14)" stroke="#16a34a" stroke-width="1.8"/>
                <text x="357" y="114" text-anchor="middle" font-size="11" font-weight="bold" fill="#166534">. 42 (Hôte — 8 bits)</text>
                <text x="230" y="142" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#dc2626">2 équipements communiquent directement s'ils ont le MÊME ID Réseau (ET logique IP &amp; Masque) !</text>
              </svg>
              <div class="svg-caption">Le CRC détecte les erreurs de transmission ; en IPv4, le masque sépare l'identifiant réseau de l'identifiant machine.</div>
            </div>
          `
        }
      ],
      "traps": `
        <ul style="margin:0;padding-left:18px;">
          <li><strong>Oublier le <code>- 2</code> dans le nombre d'hôtes IPv4 ($2^n - 2$) :</strong> la première adresse (tous les bits hôte à 0) est l'adresse du réseau et la dernière (tous à 1) est l'adresse de diffusion (broadcast).</li>
          <li><strong>Confondre octets (Bytes, B) et bits (b) :</strong> $1\\text{ octet} = 8\\text{ bits}$ ! Une trame de $10\\text{ octets}$ transmise à $100\\text{ kbit/s}$ dure $80 / 100\\,000 = 0{,}8\\text{ ms}$.</li>
          <li><strong>Oublier que sur un bus CAN, l'identifiant le plus PETIT est le plus PRIORITAIRE</strong> (bit dominant 0 écrase bit récessif 1).</li>
        </ul>
      `,
      "workedExample": `
        <p><strong>Énoncé :</strong> Un automate de GTB a l'adresse <code>192.168.1.10 / 24</code>. 1) Peut-il dialoguer directement avec une CTA d'adresse <code>192.168.1.200 / 24</code> ? 2) Combien de temps faut-il pour transmettre une trame de $128\\text{ bits}$ sur un bus CAN à $250\\text{ kbit/s}$ ?</p>
        <p><strong>1. Même réseau IP ?</strong> Avec le masque <code>/24</code> (<code>255.255.255.0</code>), les 3 premiers octets sont identiques (<code>192.168.1</code>) $\\implies$ <strong>OUI</strong>, ils sont sur le même sous-réseau.</p>
        <p><strong>2. Durée de transmission :</strong> $t = \\dfrac{N_{\\text{bits}}}{D} = \\dfrac{128}{250\\,000} = 5{,}12\\times 10^{-4}\\text{ s} = \\mathbf{0{,}512\\text{ ms}}$.</p>
      `
    }
  ],
  "flashcards": [
    {
      "id": "info_fc1",
      "lessonId": "info_f1",
      "tag": "F1 • Syntaxe",
      "front": "En Python, quels opérateurs servent à calculer : (1) $a^b$ ? (2) la division entière ? (3) le reste (modulo) ?",
      "back": "(1) Puissance : <code>a ** b</code> (jamais <code>^</code> !)<br>(2) Division entière : <code>a // b</code><br>(3) Reste : <code>a % b</code>."
    },
    {
      "id": "info_fc2",
      "lessonId": "info_f1",
      "tag": "F1 • Listes",
      "front": "Pour <code>L = [10, 20, 30, 40, 50]</code>, que valent <code>L[0]</code>, <code>L[-1]</code> et la tranche <code>L[1:4]</code> ?",
      "back": "• <code>L[0] = 10</code><br>• <code>L[-1] = 50</code> (dernier élément)<br>• <code>L[1:4] = [20, 30, 40]</code> (borne 4 <strong>exclue</strong> !)."
    },
    {
      "id": "info_fc3",
      "lessonId": "info_f1",
      "tag": "F1 • Boucles",
      "front": "Quelles valeurs prend la variable <code>i</code> dans <code>for i in range(2, 6):</code> ?",
      "back": "<code>2, 3, 4, 5</code> (4 tours au total : la borne de fin 6 est <strong>exclue</strong>)."
    },
    {
      "id": "info_fc4",
      "lessonId": "info_f1",
      "tag": "F1 • Fonctions",
      "front": "Quelle est la différence fondamentale entre <code>print(x)</code> et <code>return x</code> à la fin d'une fonction Python ?",
      "back": "• <code>print(x)</code> affiche seulement à l'écran et renvoie <code>None</code>.<br>• <code>return x</code> renvoie la valeur au programme appelant pour la réutiliser dans des calculs."
    },
    {
      "id": "info_fc5",
      "lessonId": "info_f1",
      "tag": "F1 • Listes",
      "front": "Comment ajouter un élément <code>val</code> à la fin d'une liste <code>L</code> en Python, et comment connaître sa taille ?",
      "back": "Ajout : <code>L.append(val)</code><br>Taille : <code>len(L)</code>."
    },
    {
      "id": "info_fc6",
      "lessonId": "info_f1",
      "tag": "F1 • Boucles",
      "front": "Quand choisit-on une boucle <code>for</code> plutôt qu'une boucle <code>while</code> ?",
      "back": "• <code>for</code> : quand le <strong>nombre d'itérations est connu</strong> (parcours de liste, <code>range(n)</code>).<br>• <code>while</code> : quand on s'arrête sur une <strong>condition</strong> (ex. précision atteinte en dichotomie)."
    },
    {
      "id": "info_fc7",
      "lessonId": "info_f2",
      "tag": "F2 • Pandas",
      "front": "Quelle instruction Pandas lit un fichier Excel <code>mes.xlsx</code> puis extrait la colonne <code>\"Temps\"</code> ?",
      "back": "<code>df = pd.read_excel(\"mes.xlsx\")</code><br><code>t = df[\"Temps\"]</code> (ou <code>df[\"Temps\"].to_numpy()</code>)."
    },
    {
      "id": "info_fc8",
      "lessonId": "info_f2",
      "tag": "F2 • Matplotlib",
      "front": "Que signifie l'instruction <code>plt.subplot(2, 1, 2)</code> dans un script Matplotlib (E1 2026) ?",
      "back": "Découpe la figure en <strong>2 lignes, 1 colonne</strong> et sélectionne le <strong>2e graphique</strong> (celui du bas)."
    },
    {
      "id": "info_fc9",
      "lessonId": "info_f2",
      "tag": "F2 • Matplotlib",
      "front": "Quelles sont les 4 instructions indispensables pour rendre un graphe Matplotlib propre et lisible ?",
      "back": "<code>plt.xlabel(...)</code>, <code>plt.ylabel(...)</code>, <code>plt.grid()</code>, <code>plt.legend()</code> (puis <code>plt.show()</code>)."
    },
    {
      "id": "info_fc10",
      "lessonId": "info_f2",
      "tag": "F2 • NumPy",
      "front": "Quelle est la différence entre <code>2 * [1, 2, 3]</code> (liste) et <code>2 * np.array([1, 2, 3])</code> (NumPy) ?",
      "back": "• Liste : <code>[1, 2, 3, 1, 2, 3]</code> (duplication !)<br>• NumPy : <code>array([2, 4, 6])</code> (calcul vectoriel élément par élément ✓)."
    },
    {
      "id": "info_fc11",
      "lessonId": "info_f2",
      "tag": "F2 • NumPy",
      "front": "Quelle est la différence entre <code>np.linspace(0, 10, 5)</code> et <code>np.arange(0, 10, 2)</code> ?",
      "back": "• <code>linspace</code> : 3e arg = <strong>nombre de points</strong> (bornes incluses $\\to [0, 2.5, 5, 7.5, 10]$).<br>• <code>arange</code> : 3e arg = <strong>pas</strong> (fin exclue $\\to [0, 2, 4, 6, 8]$)."
    },
    {
      "id": "info_fc12",
      "lessonId": "info_f2",
      "tag": "F2 • Matplotlib",
      "front": "Dans <code>plt.plot(t, v, label=\"Vitesse\")</code>, quelle variable va sur l'axe horizontal et comment afficher le label ?",
      "back": "L'axe horizontal est le <strong>1er argument</strong> (<code>t</code>). Pour afficher le label, il faut impérativement appeler <code>plt.legend()</code>."
    },
    {
      "id": "info_fc13",
      "lessonId": "info_f3",
      "tag": "F3 • Dichotomie",
      "front": "Quelle condition mathématique doit vérifier $f$ sur $[a, b]$ pour lancer une recherche de racine par dichotomie ?",
      "back": "$f$ continue sur $[a, b]$ et <strong>changement de signe aux bornes</strong> : $f(a)\\cdot f(b) < 0$."
    },
    {
      "id": "info_fc14",
      "lessonId": "info_f3",
      "tag": "F3 • Dichotomie",
      "front": "Dans la dichotomie, si <code>f(a) * f(m) &lt;= 0</code> (avec <code>m = (a + b) / 2</code>), quelle borne met-on à jour ?",
      "back": "La racine est dans la moitié gauche $[a, m]$, donc on met à jour la borne droite : <strong><code>b = m</code></strong> (sinon <code>a = m</code>)."
    },
    {
      "id": "info_fc15",
      "lessonId": "info_f3",
      "tag": "F3 • Dichotomie",
      "front": "Après $k$ itérations de dichotomie partant d'un intervalle $[a_0, b_0]$, quelle est la largeur restante de l'intervalle ?",
      "back": "$$L_k = \\frac{b_0 - a_0}{2^k}$$ (divisée par 2 à chaque tour $\\implies$ convergence très rapide !)."
    },
    {
      "id": "info_fc16",
      "lessonId": "info_f3",
      "tag": "F3 • Euler",
      "front": "Écrire la formule de récurrence de la méthode d'Euler explicite pour résoudre $y'(t) = f(t, y)$ avec un pas $h$.",
      "back": "$$y_{k+1} = y_k + h \\cdot f(t_k, y_k) \\qquad (t_{k+1} = t_k + h)$$"
    },
    {
      "id": "info_fc17",
      "lessonId": "info_f3",
      "tag": "F3 • Euler",
      "front": "Pour un 1er ordre $\\tau y' + y = K E_0$, comment s'écrit l'étape d'Euler explicite ? Quelle condition sur $h$ assure la stabilité ?",
      "back": "$$y_{k+1} = y_k + h\\cdot\\frac{K E_0 - y_k}{\\tau}$$ Condition de stabilité : $h < 2\\tau$ (et en pratique $h \\le \\tau/10$ pour être précis)."
    },
    {
      "id": "info_fc18",
      "lessonId": "info_f3",
      "tag": "F3 • Euler",
      "front": "Comment réduire l'erreur numérique de la méthode d'Euler ?",
      "back": "En <strong>diminuant le pas de temps $h$</strong> (l'erreur globale d'Euler est proportionnelle à $h$ : ordre 1)."
    },
    {
      "id": "info_fc19",
      "lessonId": "info_f4",
      "tag": "F4 • FIR",
      "front": "Écrire la formule générale d'un filtre numérique FIR de taille $N$, puis celle de la moyenne glissante.",
      "back": "FIR : $y[n] = \\displaystyle\\sum_{k=0}^{N-1} b_k\\,x[n-k]$<br>Moyenne glissante ($b_k = 1/N$) : $y[n] = \\dfrac{1}{N}\\displaystyle\\sum_{k=0}^{N-1} x[n-k]$."
    },
    {
      "id": "info_fc20",
      "lessonId": "info_f4",
      "tag": "F4 • FIR",
      "front": "Pourquoi un filtre FIR est-il <strong>toujours stable</strong> (contrairement à un filtre IIR) ?",
      "back": "Parce qu'il ne comporte <strong>aucune boucle de rétroaction</strong> sur la sortie $y$ (sa réponse impulsionnelle est finie)."
    },
    {
      "id": "info_fc21",
      "lessonId": "info_f4",
      "tag": "F4 • FIR",
      "front": "Quel est le compromis lorsqu'on augmente la taille $N$ d'une moyenne glissante sur un signal bruité ?",
      "back": "• <strong>Avantage :</strong> meilleur lissage du bruit haute fréquence.<br>• <strong>Inconvénient :</strong> <strong>retard</strong> de $\\dfrac{N-1}{2}$ échantillons et amortissement des variations rapides."
    },
    {
      "id": "info_fc22",
      "lessonId": "info_f4",
      "tag": "F4 • FIR",
      "front": "Pour une moyenne glissante sur $N$ points, pourquoi commence-t-on la boucle Python à l'indice <code>n = N - 1</code> ?",
      "back": "Pour éviter que l'indice <code>n - k</code> ne devienne négatif (en Python, un indice négatif lit à la <em>fin</em> de la liste !)."
    },
    {
      "id": "info_fc23",
      "lessonId": "info_f4",
      "tag": "F4 • FIR",
      "front": "Pour qu'un filtre FIR passe-bas conserve le même niveau moyen (gain statique $= 1$), que doit valoir la somme de ses coefficients $\\sum b_k$ ?",
      "back": "$$\\sum_{k=0}^{N-1} b_k = 1$$ (ex. $N$ fois $1/N$ vaut bien $1$)."
    },
    {
      "id": "info_fc24",
      "lessonId": "info_f4",
      "tag": "F4 • FIR",
      "front": "Un signal est échantillonné à $f_e = 50\\text{ Hz}$ ($T_e = 0{,}02\\text{ s}$) et filtré par moyenne glissante de taille $N = 11$. Quel retard temporel cela introduit-il ?",
      "back": "$$\\Delta t = \\frac{N - 1}{2}\\cdot T_e = \\frac{11 - 1}{2}\\times 0{,}02 = \\mathbf{0{,}10\\text{ s}}$$"
    },
    {
      "id": "info_fc25",
      "lessonId": "info_f5",
      "tag": "F5 • Hexa",
      "front": "Que valent en décimal et en binaire (4 bits) les chiffres hexadécimaux <code>A</code>, <code>C</code> et <code>F</code> ?",
      "back": "• <code>A</code> $= 10 = \\texttt{1010}_2$<br>• <code>C</code> $= 12 = \\texttt{1100}_2$<br>• <code>F</code> $= 15 = \\texttt{1111}_2$."
    },
    {
      "id": "info_fc26",
      "lessonId": "info_f5",
      "tag": "F5 • Binaire",
      "front": "Quelle est la plage des entiers codables sur $n = 8$ bits : (1) en non signé ? (2) en signé (Complément à 2) ?",
      "back": "(1) Non signé : $0$ à $2^8 - 1 = \\mathbf{255}$.<br>(2) Signé (C2) : $-2^7 = \\mathbf{-128}$ à $+2^7 - 1 = \\mathbf{+127}$."
    },
    {
      "id": "info_fc27",
      "lessonId": "info_f5",
      "tag": "F5 • Complément à 2",
      "front": "Donner la méthode en 3 étapes pour coder un entier négatif $-x$ en Complément à 2 sur $n$ bits.",
      "back": "1) Écrire $+x$ en binaire sur $n$ bits.<br>2) <strong>Inverser</strong> tous les bits ($0 \\leftrightarrow 1$).<br>3) <strong>Ajouter 1</strong> (ou calculer $2^n - x$)."
    },
    {
      "id": "info_fc28",
      "lessonId": "info_f5",
      "tag": "F5 • Complément à 2",
      "front": "Comment reconnaître instantanément le signe d'un entier codé en Complément à 2 ?",
      "back": "On regarde le <strong>bit de poids fort (le plus à gauche, MSB)</strong> : $0 \\implies \\ge 0$ ; $1 \\implies < 0$."
    },
    {
      "id": "info_fc29",
      "lessonId": "info_f5",
      "tag": "F5 • Flottants",
      "front": "En Python, pourquoi ne faut-il jamais tester l'égalité de deux flottants avec <code>a == b</code> ? Que faut-il écrire à la place ?",
      "back": "À cause des erreurs d'arrondi en binaire (ex. <code>0.1 + 0.2 == 0.3</code> vaut <code>False</code> !). On écrit : <strong><code>abs(a - b) &lt; 1e-9</code></strong>."
    },
    {
      "id": "info_fc30",
      "lessonId": "info_f5",
      "tag": "F5 • Hexa",
      "front": "Comment convertir l'octet <code>0x3A</code> en décimal non signé ?",
      "back": "$$3\\times 16 + 10 = 48 + 10 = \\mathbf{58}$$"
    },
    {
      "id": "info_fc31",
      "lessonId": "info_f6",
      "tag": "F6 • Trapèzes",
      "front": "Écrire la formule de l'intégrale numérique par la <strong>méthode des trapèzes</strong> sur un intervalle $[t_i, t_{i+1}]$.",
      "back": "$$\\text{Aire}_i = \\frac{y[i] + y[i+1]}{2} \\cdot (t[i+1] - t[i])$$"
    },
    {
      "id": "info_fc32",
      "lessonId": "info_f6",
      "tag": "F6 • Dérivation",
      "front": "Écrire la formule de la <strong>dérivée numérique centrée</strong> (ordre 2) en un point $i$.",
      "back": "$$y'[i] \\approx \\frac{y[i+1] - y[i-1]}{t[i+1] - t[i-1]}$$"
    },
    {
      "id": "info_fc33",
      "lessonId": "info_f6",
      "tag": "F6 • Bruit",
      "front": "Pourquoi faut-il filtrer un signal capteur (FIR) <strong>avant</strong> de le dériver numériquement ?",
      "back": "Parce que la dérivation numérique divise les variations par $\\Delta t$ très petit, ce qui <strong>amplifie énormément le bruit haute fréquence</strong> !"
    },
    {
      "id": "info_fc34",
      "lessonId": "info_f7",
      "tag": "F7 • IPv4",
      "front": "Avec un masque de sous-réseau <code>/24</code> (<code>255.255.255.0</code>), combien de machines (hôtes) peuvent être adressées sur le réseau ?",
      "back": "Il reste $n = 8$ bits pour l'hôte : $2^8 - 2 = \\mathbf{254\\text{ hôtes}}$ (on retire <code>.0</code> réseau et <code>.255</code> broadcast)."
    },
    {
      "id": "info_fc35",
      "lessonId": "info_f7",
      "tag": "F7 • Bus CAN",
      "front": "Sur un bus industriel <strong>CAN</strong>, comment est gérée la priorité si deux capteurs parlent en même temps ?",
      "back": "Par <strong>arbitrage non destructif</strong> sur l'identifiant : la trame ayant l'<strong>identifiant le plus petit</strong> est prioritaire !"
    },
    {
      "id": "info_fc36",
      "lessonId": "info_f7",
      "tag": "F7 • Trame",
      "front": "À quoi sert le champ <strong>CRC</strong> à la fin d'une trame CAN ou Modbus ?",
      "back": "À <strong>détecter les erreurs de transmission</strong> (parasites électromagnétiques) sur la ligne."
    }
  ],
  "qcm": [
    {
      "lessonId": "info_f1",
      "question": "Que renvoie l'expression Python <code>[5, 10, 15, 20, 25][1:3]</code> ?",
      "choices": [
        "<code>[10, 15]</code>",
        "<code>[5, 10, 15]</code>",
        "<code>[10, 15, 20]</code>",
        "<code>[15, 20]</code>"
      ],
      "answer": 0,
      "explanation": "L'indice 1 correspond à 10, l'indice 2 à 15, et la borne de fin 3 est exclue : résultat <code>[10, 15]</code>."
    },
    {
      "lessonId": "info_f1",
      "question": "Que vaut la variable <code>s</code> après l'exécution de :<br><code>s = 0</code><br><code>for i in range(4): s = s + i</code> ?",
      "choices": [
        "<code>6</code> ($0+1+2+3$)",
        "<code>10</code> ($1+2+3+4$)",
        "<code>4</code>",
        "<code>3</code>"
      ],
      "answer": 0,
      "explanation": "<code>range(4)</code> génère <code>0, 1, 2, 3</code> (4 exclu), dont la somme vaut $0 + 1 + 2 + 3 = 6$."
    },
    {
      "lessonId": "info_f1",
      "question": "En Python, que valent <code>17 // 5</code> et <code>17 % 5</code> ?",
      "choices": [
        "<code>3</code> et <code>2</code>",
        "<code>3.4</code> et <code>2</code>",
        "<code>2</code> et <code>3</code>",
        "<code>3</code> et <code>5</code>"
      ],
      "answer": 0,
      "explanation": "$17 = 3 \\times 5 + 2$ : quotient entier <code>17 // 5 == 3</code> et reste <code>17 % 5 == 2</code>."
    },
    {
      "lessonId": "info_f1",
      "question": "Une fonction Python se termine par <code>print(res)</code> au lieu de <code>return res</code>. Si on écrit <code>a = ma_fonction(5)</code>, que vaut <code>a</code> ?",
      "choices": [
        "<code>None</code>",
        "La valeur de <code>res</code>",
        "<code>0</code>",
        "Une erreur de syntaxe"
      ],
      "answer": 0,
      "explanation": "Sans instruction <code>return</code>, toute fonction Python renvoie implicitement <code>None</code> !"
    },
    {
      "lessonId": "info_f2",
      "question": "En Matplotlib, quelle instruction sélectionne le <strong>graphique du bas</strong> d'une figure contenant 2 graphiques empilés verticalement ?",
      "choices": [
        "<code>plt.subplot(2, 1, 2)</code>",
        "<code>plt.subplot(1, 2, 2)</code>",
        "<code>plt.subplot(2, 1, 1)</code>",
        "<code>plt.subplot(2, 2, 1)</code>"
      ],
      "answer": 0,
      "explanation": "<code>subplot(nlignes, ncols, num)</code> : 2 lignes, 1 colonne, graphique n°2 (bas)."
    },
    {
      "lessonId": "info_f2",
      "question": "Que renvoie <code>np.linspace(0, 10, 5)</code> ?",
      "choices": [
        "5 valeurs régulièrement espacées de 0 à 10 inclus : <code>[0, 2.5, 5, 7.5, 10]</code>",
        "2 valeurs de pas 5 : <code>[0, 5]</code>",
        "10 valeurs de pas 5",
        "5 valeurs de 0 à 4"
      ],
      "answer": 0,
      "explanation": "Le 3e argument de <code>np.linspace(début, fin, N)</code> est le nombre total de points (bornes incluses)."
    },
    {
      "lessonId": "info_f2",
      "question": "En Python, si <code>L = [1, 2, 3]</code> est une liste standard (pas un tableau NumPy), que donne <code>2 * L</code> ?",
      "choices": [
        "<code>[1, 2, 3, 1, 2, 3]</code>",
        "<code>[2, 4, 6]</code>",
        "<code>[3, 4, 5]</code>",
        "Une erreur"
      ],
      "answer": 0,
      "explanation": "Sur une liste Python native, <code>*</code> répète la liste ! Il faut un tableau <code>np.array</code> pour multiplier chaque valeur par 2."
    },
    {
      "lessonId": "info_f2",
      "question": "Quelle fonction Pandas permet d'importer un fichier de mesures Excel <code>data.xlsx</code> (Q30 E1 2026) ?",
      "choices": [
        "<code>pd.read_excel(\"data.xlsx\")</code>",
        "<code>pd.open_excel(\"data.xlsx\")</code>",
        "<code>plt.read_excel(\"data.xlsx\")</code>",
        "<code>np.excel(\"data.xlsx\")</code>"
      ],
      "answer": 0,
      "explanation": "La fonction standard de Pandas est <code>pd.read_excel(...)</code> (et <code>pd.read_csv(...)</code> pour un CSV)."
    },
    {
      "lessonId": "info_f3",
      "question": "On résout $f(x) = 0$ par dichotomie sur $[0, 8]$ avec une tolérance $\\varepsilon = 0{,}1$. Combien d'itérations suffisent pour que $b - a \\le 0{,}1$ ?",
      "choices": [
        "$7$ itérations ($8 / 2^7 = 0{,}0625 \\le 0{,}1$)",
        "$80$ itérations",
        "$4$ itérations",
        "$10$ itérations"
      ],
      "answer": 0,
      "explanation": "$8 / 2^6 = 0{,}125 > 0{,}1$ (insuffisant) et $8 / 2^7 = 0{,}0625 \\le 0{,}1$ : 7 itérations suffisent !"
    },
    {
      "lessonId": "info_f3",
      "question": "Dans l'algorithme de dichotomie sur $[a, b]$ avec $m = (a+b)/2$, si $f(a)\\cdot f(m) > 0$, quelle mise à jour faut-il faire ?",
      "choices": [
        "<code>a = m</code> (la racine est dans $[m, b]$)",
        "<code>b = m</code> (la racine est dans $[a, m]$)",
        "Arrêter l'algorithme",
        "<code>m = 0</code>"
      ],
      "answer": 0,
      "explanation": "Si $f(a)$ et $f(m)$ ont le <strong>même signe</strong> ($> 0$), il n'y a pas de changement de signe dans $[a, m]$ : la racine est donc à droite ($[m, b]$) $\\implies$ <code>a = m</code>."
    },
    {
      "lessonId": "info_f3",
      "question": "Pour résoudre $y'(t) = -2y(t)$ avec $y(0) = 10$ par Euler explicite au pas $h = 0{,}1\\text{ s}$, que vaut $y_1$ (à $t = 0{,}1\\text{ s}$) ?",
      "choices": [
        "$8{,}0$",
        "$12{,}0$",
        "$9{,}8$",
        "$2{,}0$"
      ],
      "answer": 0,
      "explanation": "$y'(0) = -2\\times 10 = -20$, donc $y_1 = y_0 + h\\cdot y'(0) = 10 + 0{,}1\\times(-20) = 8{,}0$."
    },
    {
      "lessonId": "info_f3",
      "question": "Que se passe-t-il si l'on applique la méthode d'Euler explicite à un 1er ordre de constante de temps $\\tau = 1\\text{ s}$ avec un pas trop grand $h = 2{,}5\\text{ s}$ ($h > 2\\tau$) ?",
      "choices": [
        "La suite numérique oscille et diverge (instabilité numérique)",
        "La précision est excellente",
        "La courbe converge plus vite vers la consigne",
        "Python refuse de faire le calcul"
      ],
      "answer": 0,
      "explanation": "Pour $y_{k+1} = (1 - h/\\tau)y_k$, si $h/\\tau > 2$ alors $|1 - h/\\tau| > 1$ : la suite explose en oscillant !"
    },
    {
      "lessonId": "info_f4",
      "question": "Pour la séquence <code>x = [4, 6, 8, 10, 12]</code>, que vaut la moyenne glissante sur $N = 3$ points à l'indice $n = 3$ ($y[3]$) ?",
      "choices": [
        "$8{,}0$",
        "$6{,}0$",
        "$10{,}0$",
        "$9{,}0$"
      ],
      "answer": 0,
      "explanation": "$y[3] = (x[3] + x[2] + x[1]) / 3 = (10 + 8 + 6) / 3 = 24 / 3 = 8{,}0$."
    },
    {
      "lessonId": "info_f4",
      "question": "Si on double la taille de fenêtre $N$ d'un filtre FIR à moyenne glissante (ex. $N = 5 \\to N = 11$), quel est le double effet sur le signal ?",
      "choices": [
        "Le bruit est mieux lissé, mais le retard temporel augmente",
        "Le bruit augmente et le retard diminue",
        "Le signal est mieux lissé sans aucun retard",
        "Le filtre devient instable"
      ],
      "answer": 0,
      "explanation": "Plus $N$ est grand, plus la fréquence de coupure baisse (lissage fort), mais plus le retard $(N-1)/2$ échantillons augmente."
    },
    {
      "lessonId": "info_f4",
      "question": "Un filtre numérique est défini par $y[n] = 0{,}25\\,x[n] + 0{,}50\\,x[n-1] + 0{,}25\\,x[n-2]$. De quel type de filtre s'agit-il et quel est son gain statique ?",
      "choices": [
        "Filtre FIR de gain statique $1$ ($0{,}25 + 0{,}50 + 0{,}25 = 1$)",
        "Filtre IIR instable",
        "Filtre FIR de gain statique $0{,}5$",
        "Filtre dérivateur"
      ],
      "answer": 0,
      "explanation": "Il n'utilise que l'entrée $x$ (FIR) et la somme de ses coefficients vaut $1$ (gain statique unitaire)."
    },
    {
      "lessonId": "info_f4",
      "question": "Dans une boucle de moyenne glissante sur $N = 5$ points, pourquoi écrire <code>for n in range(len(x)):</code> avec <code>x[n - k]</code> provoque-t-il un bug silencieux en Python ?",
      "choices": [
        "Pour $n < 4$, <code>n - k</code> est négatif et Python lit les valeurs de la FIN de la liste",
        "Python affiche toujours une erreur IndexError",
        "La moyenne est divisée par zéro",
        "La liste est effacée"
      ],
      "answer": 0,
      "explanation": "En Python, l'indexation négative (<code>x[-1]</code>) est valide et va lire la fin du signal, ce qui fausse les premiers points !"
    },
    {
      "lessonId": "info_f5",
      "question": "Quelle est la valeur décimale non signée de l'octet hexadécimal <code>0x2F</code> ?",
      "choices": [
        "$47$",
        "$215$",
        "$31$",
        "$45$"
      ],
      "answer": 0,
      "explanation": "$2 \\times 16 + 15 = 32 + 15 = 47$."
    },
    {
      "lessonId": "info_f5",
      "question": "Quelle est l'écriture hexadécimale du mot binaire <code>1100 0101</code> ?",
      "choices": [
        "<code>0xC5</code>",
        "<code>0xB5</code>",
        "<code>0xD5</code>",
        "<code>0xC6</code>"
      ],
      "answer": 0,
      "explanation": "<code>1100</code> $= 8+4 = 12 = \\texttt{C}$ et <code>0101</code> $= 4+1 = 5$, donc <code>0xC5</code>."
    },
    {
      "lessonId": "info_f5",
      "question": "Quel entier signé représente l'octet <code>1111 1110</code> en Complément à 2 sur 8 bits ?",
      "choices": [
        "$-2$",
        "$+254$",
        "$-126$",
        "$-1$"
      ],
      "answer": 0,
      "explanation": "En non signé : $254$. En complément à 2 sur 8 bits : $254 - 256 = -2$ (vérif : $+2 = \\texttt{0000 0010} \\to \\text{inv } \\texttt{1111 1101} \\to +1 = \\texttt{1111 1110}$)."
    },
    {
      "lessonId": "info_f5",
      "question": "Quelle est la bonne façon de tester en Python si deux réels flottants <code>a</code> et <code>b</code> sont égaux à $10^{-6}$ près ?",
      "choices": [
        "<code>abs(a - b) &lt; 1e-6</code>",
        "<code>a == b</code>",
        "<code>a - b == 0.0</code>",
        "<code>int(a) == int(b)</code>"
      ],
      "answer": 0,
      "explanation": "On teste toujours la valeur absolue de la différence inférieure à une tolérance (<code>abs(a - b) &lt; eps</code>)."
    },
    {
      "lessonId": "info_f1",
      "question": "En Python, quel opérateur calcule $2^5$ (puissance) ?",
      "choices": [
        "<code>2 ** 5</code>",
        "<code>2 ^ 5</code>",
        "<code>2 * 5</code>",
        "<code>pow[2, 5]</code>"
      ],
      "answer": 0,
      "explanation": "En Python, la puissance s'écrit toujours <code>**</code> (l'opérateur <code>^</code> est le OU exclusif binaire !)."
    },
    {
      "lessonId": "info_f1",
      "question": "Pour la liste <code>L = [10, 20, 30, 40]</code>, que renvoie <code>L[-1]</code> ?",
      "choices": [
        "<code>40</code> (le dernier élément)",
        "<code>10</code>",
        "Une erreur <code>IndexError</code>",
        "<code>30</code>"
      ],
      "answer": 0,
      "explanation": "L'indice <code>-1</code> désigne toujours le dernier élément d'une liste Python."
    },
    {
      "lessonId": "info_f2",
      "question": "On a écrit <code>plt.plot(t, y, label=\"Mesure\")</code>. Quelle instruction faut-il ajouter pour que la légende s'affiche réellement ?",
      "choices": [
        "<code>plt.legend()</code>",
        "<code>plt.grid()</code>",
        "<code>plt.xlabel()</code>",
        "<code>plt.title()</code>"
      ],
      "answer": 0,
      "explanation": "Sans <code>plt.legend()</code>, le paramètre <code>label</code> reste invisible."
    },
    {
      "lessonId": "info_f2",
      "question": "Avec un tableau NumPy <code>A = np.array([1, 2, 3])</code>, que vaut <code>2 * A + 1</code> ?",
      "choices": [
        "<code>array([3, 5, 7])</code>",
        "<code>[1, 2, 3, 1, 2, 3, 1]</code>",
        "Une erreur",
        "<code>array([2, 4, 6])</code>"
      ],
      "answer": 0,
      "explanation": "NumPy applique les opérations élément par élément (calcul vectoriel) : $2\\times 1+1=3$, $2\\times 2+1=5$, $2\\times 3+1=7$."
    },
    {
      "lessonId": "info_f3",
      "question": "Quelle condition sur $f$ aux bornes de $[a, b]$ est obligatoire pour garantir l'existence d'une racine par dichotomie ?",
      "choices": [
        "$f$ continue et $f(a)\\cdot f(b) < 0$ (changement de signe)",
        "$f(a) = f(b)$",
        "$f(a)\\cdot f(b) > 0$",
        "$f'(a) = 0$"
      ],
      "answer": 0,
      "explanation": "Par le théorème des valeurs intermédiaires, $f(a)$ et $f(b)$ doivent être de signes opposés."
    },
    {
      "lessonId": "info_f3",
      "question": "En dichotomie, si l'intervalle initial a une largeur de $16$, quelle est sa largeur après $4$ itérations ?",
      "choices": [
        "$1$ ($16 / 2^4$)",
        "$4$ ($16 / 4$)",
        "$2$",
        "$0{,}5$"
      ],
      "answer": 0,
      "explanation": "La largeur est divisée par $2$ à chaque itération : $16 \\to 8 \\to 4 \\to 2 \\to 1$."
    },
    {
      "lessonId": "info_f4",
      "question": "Un filtre FIR moyenne glissante sur $N = 5$ points fonctionne à $f_e = 100\\text{ Hz}$ ($T_e = 10\\text{ ms}$). Quel est le retard temporel introduit ?",
      "choices": [
        "$20\\text{ ms}$ ($2$ échantillons)",
        "$50\\text{ ms}$ ($5$ échantillons)",
        "$5\\text{ ms}$",
        "$0\\text{ ms}$"
      ],
      "answer": 0,
      "explanation": "Retard $= \\frac{N-1}{2}\\cdot T_e = \\frac{5-1}{2}\\times 10 = 20\\text{ ms}$."
    },
    {
      "lessonId": "info_f4",
      "question": "Pourquoi un filtre numérique <strong>FIR</strong> est-il toujours inconditionnellement stable ?",
      "choices": [
        "Il n'utilise aucune boucle de retour sur les sorties précédentes $y[n-k]$",
        "Son pas $h$ est toujours nul",
        "Il divise toujours par $0$",
        "Il n'a qu'un seul coefficient"
      ],
      "answer": 0,
      "explanation": "Un FIR ne fait qu'une somme finie des entrées $x[n-k]$ : il ne peut jamais diverger !"
    },
    {
      "lessonId": "info_f5",
      "question": "Quelle est la valeur décimale du chiffre hexadécimal <code>0x0C</code> (lettre <code>C</code>) ?",
      "choices": [
        "$12$",
        "$10$",
        "$11$",
        "$13$"
      ],
      "answer": 0,
      "explanation": "$A=10$, $B=11$, $C=12$, $D=13$, $E=14$, $F=15$."
    },
    {
      "lessonId": "info_f5",
      "question": "Quelle est la plus grande valeur entière positive codable sur <strong>8 bits signés</strong> (Complément à 2) ?",
      "choices": [
        "$+127$ ($2^7 - 1$)",
        "$+255$",
        "$+128$",
        "$+256$"
      ],
      "answer": 0,
      "explanation": "Sur 8 bits en Complément à 2, la plage s'étend de $-128$ à $+127$."
    },
    {
      "lessonId": "info_f6",
      "question": "Pour intégrer une courbe sur $n$ points par la méthode des trapèzes, jusqu'à quel indice doit aller la boucle Python <code>for i in range(...)</code> ?",
      "choices": [
        "<code>len(t) - 1</code> (car on accède à <code>t[i+1]</code>)",
        "<code>len(t)</code>",
        "<code>len(t) + 1</code>",
        "<code>len(t) // 2</code>"
      ],
      "answer": 0,
      "explanation": "Entre $n$ points, il y a exactement $n - 1$ intervalles (trapèzes) : on s'arrête donc à <code>len(t) - 1</code>."
    },
    {
      "lessonId": "info_f6",
      "question": "On relève une puissance $P = [10, 30]\\text{ W}$ aux instants $t = [0, 4]\\text{ s}$. Quelle énergie (en Joules) donne la méthode des trapèzes ?",
      "choices": [
        "$80\\text{ J}$",
        "$40\\text{ J}$",
        "$120\\text{ J}$",
        "$160\\text{ J}$"
      ],
      "answer": 0,
      "explanation": "$E = \\frac{10 + 30}{2} \\times (4 - 0) = 20 \\times 4 = 80\\text{ J}$."
    },
    {
      "lessonId": "info_f6",
      "question": "On dispose d'une position $x = [0, 2, 6]$ relevée à $t = [0, 1, 2]$ (en $\\text{s}$). Que vaut la vitesse en $t = 1\\text{ s}$ par <strong>dérivée centrée</strong> ?",
      "choices": [
        "$3\\text{ m/s}$",
        "$2\\text{ m/s}$",
        "$4\\text{ m/s}$",
        "$6\\text{ m/s}$"
      ],
      "answer": 0,
      "explanation": "$v[1] = (x[2] - x[0]) / (t[2] - t[0]) = (6 - 0) / (2 - 0) = 3\\text{ m/s}$."
    },
    {
      "lessonId": "info_f7",
      "question": "Combien d'appareils (hôtes) peut-on adresser sur un réseau IPv4 de masque <code>255.255.255.0</code> (<code>/24</code>) ?",
      "choices": [
        "$254$ ($2^8 - 2$)",
        "$256$",
        "$255$",
        "$128$"
      ],
      "answer": 0,
      "explanation": "On retire l'adresse du réseau (<code>.0</code>) et celle de broadcast (<code>.255</code>) : $256 - 2 = 254$."
    },
    {
      "lessonId": "info_f7",
      "question": "Quelle est la durée de transmission d'une trame de $100\\text{ bits}$ sur un bus CAN cadencé à $500\\text{ kbit/s}$ ?",
      "choices": [
        "$0{,}2\\text{ ms}$ ($200\\,\\mu\\text{s}$)",
        "$2\\text{ ms}$",
        "$5\\text{ ms}$",
        "$0{,}02\\text{ ms}$"
      ],
      "answer": 0,
      "explanation": "$t = 100 / 500\\,000 = 2\\times 10^{-4}\\text{ s} = 0{,}2\\text{ ms}$."
    },
    {
      "lessonId": "info_f7",
      "question": "Sur un bus industriel <strong>CAN</strong>, si deux nœuds émettent simultanément les identifiants <code>0x102</code> et <code>0x050</code>, lequel obtient la priorité ?",
      "choices": [
        "<code>0x050</code> (l'identifiant le plus petit est prioritaire)",
        "<code>0x102</code> (l'identifiant le plus grand)",
        "Les deux trames sont détruites",
        "Celui qui est le plus proche du maître"
      ],
      "answer": 0,
      "explanation": "En bus CAN, l'arbitrage non destructif donne toujours la priorité à l'identifiant numérique le plus faible."
    }
  ]
};
