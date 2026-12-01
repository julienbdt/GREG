/* ==========================================================================
   Générateurs d'exercices à valeurs aléatoires (Drills) — v1.1 avec Formules
   ========================================================================== */
window.AGREG_DRILLS = window.AGREG_DRILLS || {};

(function () {
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const round = (val, dec = 2) => Number(val.toFixed(dec));

  window.AGREG_DRILLS.maths = [
    {
      id: "conv_si",
      title: "1. Conversions SI réflexes",
      desc: "tr/min ↔ rad/s, m³/h ↔ m³/s, bar/MPa ↔ Pa/mCE, cm⁴ ↔ m⁴, kWh ↔ MJ",
      generate() {
        const type = pick(["rpm_to_rad", "rad_to_rpm", "flow_m3h", "bar_to_mce", "cm4_to_m4", "mpa_to_nmm2", "kwh_to_mj"]);
        if (type === "rpm_to_rad") {
          const N = pick([15, 20, 180, 750, 960, 1000, 1450, 1480, 1500, 2870, 3000]);
          const ans = (2 * Math.PI * N) / 60;
          return {
            type: "number",
            unit: "rad/s",
            tolerance: 0.02,
            answer: round(ans, 2),
            prompt: `Une machine tourne à une fréquence de rotation $N = ${N}\\text{ tr}\\cdot\\text{min}^{-1}$. Convertir cette vitesse en vitesse angulaire $\\omega$ en $\\text{rad}\\cdot\\text{s}^{-1}$ (arrondir à $0{,}01$).`,
            formulas: `$$\\omega = \\frac{2\\pi \\cdot N}{60}$$ avec $\\omega$ en $\\text{rad}\\cdot\\text{s}^{-1}$ et $N$ en $\\text{tr}\\cdot\\text{min}^{-1}$.`,
            hint: `Un tour complet vaut $2\\pi$ radians et une minute vaut $60$ secondes. Ordre de grandeur : diviser $N$ par $9{,}55$.`,
            solution: `
              <strong>1. Relation littérale :</strong> $\\omega = \\frac{2\\pi \\cdot N}{60}$<br>
              <strong>2. Homogénéité :</strong> $\\frac{\\text{rad/tr} \\times \\text{tr/min}}{\\text{s/min}} = \\text{rad}\\cdot\\text{s}^{-1}$.<br>
              <strong>3. Application numérique :</strong> $\\omega = \\frac{2\\pi \\times ${N}}{60} \\approx \\mathbf{${round(ans, 2)}\\text{ rad}\\cdot\\text{s}^{-1}}$.`
          };
        }
        if (type === "rad_to_rpm") {
          const w = pick([1.5, 2.08, 2.12, 5.2, 10.5, 31.4, 52.4, 104.7, 157.1]);
          const ans = (w * 60) / (2 * Math.PI);
          return {
            type: "number",
            unit: "tr/min",
            tolerance: 0.02,
            answer: round(ans, 1),
            prompt: `La vitesse angulaire d'un arbre est $\\omega = ${w}\\text{ rad}\\cdot\\text{s}^{-1}$. Calculer sa fréquence de rotation $N$ en $\\text{tr}\\cdot\\text{min}^{-1}$ (arrondir à $0{,}1$).`,
            formulas: `$$N = \\frac{60 \\cdot \\omega}{2\\pi} \\approx 9{,}55 \\cdot \\omega$$ avec $\\omega$ en $\\text{rad}\\cdot\\text{s}^{-1}$ et $N$ en $\\text{tr}\\cdot\\text{min}^{-1}$.`,
            hint: `On part de $\\omega = \\frac{2\\pi N}{60}$ et on isole $N$ en multipliant par $60$ et en divisant par $2\\pi$.`,
            solution: `
              <strong>1. Relation littérale :</strong> $N = \\frac{60\\cdot\\omega}{2\\pi}$<br>
              <strong>2. Application numérique :</strong> $N = \\frac{60 \\times ${w}}{2\\pi} \\approx \\mathbf{${round(ans, 1)}\\text{ tr}\\cdot\\text{min}^{-1}}$.`
          };
        }
        if (type === "flow_m3h") {
          const qh = pick([18, 36, 39, 72, 150, 360, 1250, 1850, 2000]);
          const ans = qh / 3600;
          return {
            type: "number",
            unit: "m³/s",
            tolerance: 0.02,
            answer: round(ans, 4),
            prompt: `Un réseau hydraulique ou aéraulique véhicule un débit $Q_v = ${qh}\\text{ m}^3\\cdot\\text{h}^{-1}$. Convertir ce débit en unités SI ($\\text{m}^3\\cdot\\text{s}^{-1}$, arrondir à $10^{-4}$).`,
            formulas: `$$Q_v\\text{ [m}^3\\cdot\\text{s}^{-1}] = \\frac{Q_v\\text{ [m}^3\\cdot\\text{h}^{-1}]}{3600}$$`,
            hint: `En 1 seconde, il passe 3600 fois moins de volume qu'en 1 heure : on divise donc par $3600$.`,
            solution: `
              <strong>1. Conversion :</strong> $Q_v = \\frac{${qh}}{3600} \\approx \\mathbf{${round(ans, 4)}\\text{ m}^3\\cdot\\text{s}^{-1}}$.`
          };
        }
        if (type === "bar_to_mce") {
          const bar = pick([1, 1.5, 2.4, 2.8, 3.6, 5.2, 7.4]);
          const ans = (bar * 1e5) / (1000 * 9.81);
          return {
            type: "number",
            unit: "mCE",
            tolerance: 0.03,
            answer: round(ans, 1),
            prompt: `Une pompe délivre une surpression $\\Delta P = ${bar}\\text{ bar}$ d'eau ($\\rho = 1000\\text{ kg}\\cdot\\text{m}^{-3}$, $g = 9{,}81\\text{ m}\\cdot\\text{s}^{-2}$). Calculer la hauteur manométrique équivalente $H_m$ en $\\text{mCE}$ (arrondir à $0{,}1$).`,
            formulas: `$$\\Delta P = \\rho \\cdot g \\cdot H_m \\iff H_m = \\frac{\\Delta P}{\\rho \\cdot g}$$ avec $1\\text{ bar} = 10^5\\text{ Pa}$ (soit $1\\text{ bar} \\approx 10{,}2\\text{ mCE}$).`,
            hint: `Convertis d'abord la pression en Pascals ($\\times 10^5$), puis divise par $\\rho g = 9810$.`,
            solution: `
              <strong>1. Relation littérale :</strong> $H_m = \\frac{\\Delta P}{\\rho \\cdot g}$ avec $1\\text{ bar} = 10^5\\text{ Pa}$.<br>
              <strong>2. Application numérique :</strong> $H_m = \\frac{${bar} \\times 10^5}{1000 \\times 9{,}81} \\approx \\mathbf{${round(ans, 1)}\\text{ mCE}}$.`
          };
        }
        if (type === "cm4_to_m4") {
          const icm4 = pick([2772, 8356, 18263, 27693, 45069, 86975]);
          const ans = icm4 * 1e-4;
          return {
            type: "number",
            unit: "× 10⁻⁴ m⁴",
            tolerance: 0.02,
            answer: round(ans, 3),
            prompt: `Un profilé métallique (catalogue type E2 2025) a un moment quadratique $I_y = ${icm4}\\text{ cm}^4$. Exprimer $I_y$ en <strong>multiples de $10^{-4}\\text{ m}^4$</strong> (ex. si $I_y = 4{,}507\\times 10^{-4}\\text{ m}^4$, saisir <code>4.507</code>).`,
            formulas: `$$1\\text{ cm} = 10^{-2}\\text{ m} \\implies 1\\text{ cm}^4 = (10^{-2}\\text{ m})^4 = 10^{-8}\\text{ m}^4$$`,
            hint: `Multiplie par $10^{-8}$ pour passer en $\\text{m}^4$, puis décale la virgule de 4 rangs pour lire le coefficient devant $10^{-4}$.`,
            solution: `
              <strong>1. Facteur de conversion :</strong> $1\\text{ cm}^4 = 10^{-8}\\text{ m}^4$.<br>
              <strong>2. Application numérique :</strong> $I_y = ${icm4} \\times 10^{-8}\\text{ m}^4 = \\mathbf{${round(ans, 3)} \\times 10^{-4}\\text{ m}^4}$.`
          };
        }
        if (type === "mpa_to_nmm2") {
          const fy = pick([235, 275, 335, 355, 500]);
          const A_cm2 = pick([20, 45, 80, 120, 158, 250]);
          const ans = fy * A_cm2 * 0.1;
          return {
            type: "number",
            unit: "kN",
            tolerance: 0.01,
            answer: round(ans, 1),
            prompt: `Une section d'acier d'aire $A = ${A_cm2}\\text{ cm}^2$ et de limite élastique $f_y = ${fy}\\text{ MPa}$ travaille en traction pure. Calculer l'effort résistant $N_R = A \\cdot f_y$ en <strong>$\\text{kN}$</strong>.`,
            formulas: `$$N_R = A \\cdot f_y$$ Unités : $1\\text{ MPa} = 10^6\\text{ Pa} = 1\\text{ N}\\cdot\\text{mm}^{-2}$, $1\\text{ cm}^2 = 10^{-4}\\text{ m}^2 = 100\\text{ mm}^2$, $1\\text{ kN} = 10^3\\text{ N}$.`,
            hint: `Tout en SI : $A$ en $\\text{m}^2$ ($\\times 10^{-4}$) et $f_y$ en $\\text{Pa}$ ($\\times 10^6$), puis divise les Newtons par $1000$ pour avoir des $\\text{kN}$.`,
            solution: `
              <strong>1. Méthode SI :</strong> $A = ${A_cm2}\\times 10^{-4}\\text{ m}^2$ et $f_y = ${fy}\\times 10^6\\text{ Pa}$.<br>
              <strong>2. Calcul :</strong> $N_R = (${A_cm2}\\times 10^{-4}) \\times (${fy}\\times 10^6) = ${round(ans * 1000, 0)}\\text{ N} = \\mathbf{${round(ans, 1)}\\text{ kN}}$.`
          };
        }
        const kwh = pick([5, 10, 25, 50, 120, 250]);
        const ans = kwh * 3.6;
        return {
          type: "number",
          unit: "MJ",
          tolerance: 0.01,
          answer: round(ans, 1),
          prompt: `Une installation thermique consomme $E = ${kwh}\\text{ kWh}$. Convertir cette énergie en mégajoules ($\\text{MJ}$).`,
          formulas: `$$E = P \\cdot t \\qquad ; \\qquad 1\\text{ kWh} = 1000\\text{ W} \\times 3600\\text{ s} = 3{,}6\\text{ MJ}$$`,
          hint: `Il suffit de multiplier les $\\text{kWh}$ par $3{,}6$.`,
          solution: `
            <strong>1. Relation :</strong> $1\\text{ kWh} = 3{,}6\\text{ MJ}$.<br>
            <strong>2. Application numérique :</strong> $E = ${kwh} \\times 3{,}6 = \\mathbf{${round(ans, 1)}\\text{ MJ}}$.`
        };
      }
    },

    {
      id: "homogeneite",
      title: "2. Homogénéité & Unités",
      desc: "Contrôle dimensionnel type jury (mécanique, thermique, fluides, RDM)",
      generate() {
        const items = [
          {
            prompt: `En dynamique de rotation (E1 2026), quelle est l'unité SI correcte de la puissance mécanique $P = J_{eq} \\cdot \\dot{\\omega} \\cdot \\omega$ ? Vérifier laquelle de ces expressions est homogène à un Watt ($\\text{W}$).`,
            choices: [
              `$\\text{kg}\\cdot\\text{m}^2 \\cdot \\text{s}^{-3}$`,
              `$\\text{kg}\\cdot\\text{m}^2 \\cdot \\text{s}^{-2}$`,
              `$\\text{kg}\\cdot\\text{m} \\cdot \\text{s}^{-3}$`,
              `$\\text{kg}\\cdot\\text{m}^2 \\cdot \\text{s}^{-1}$`
            ],
            correctIndex: 0,
            formulas: `$[J] = \\text{kg}\\cdot\\text{m}^2$ &nbsp;|&nbsp; $[\\omega] = \\text{rad}\\cdot\\text{s}^{-1}$ (le radian est sans dimension) &nbsp;|&nbsp; $[\\dot{\\omega}] = \\text{s}^{-2}$ &nbsp;|&nbsp; $1\\text{ W} = 1\\text{ J}\\cdot\\text{s}^{-1}$.`,
            solution: `$[J_{eq}] = \\text{kg}\\cdot\\text{m}^2$, $[\\dot{\\omega}] = \\text{s}^{-2}$ et $[\\omega] = \\text{s}^{-1}$. Le produit donne $\\mathbf{\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}} = 1\\text{ W}$.`
          },
          {
            prompt: `En thermique (E1 2025 / E2 2026), on écrit le flux conductif à travers une paroi plane $\\Phi = \\frac{\\Delta T}{R_{th}}$ avec $R_{th} = \\frac{e}{\\lambda \\cdot S}$. Quelle est l'unité SI de $R_{th}$ (résistance globale, à ne pas confondre avec la résistance surfacique $R = e/\\lambda$) ?`,
            choices: [
              `$\\text{K}\\cdot\\text{W}^{-1}$`,
              `$\\text{m}^2\\cdot\\text{K}\\cdot\\text{W}^{-1}$`,
              `$\\text{W}\\cdot\\text{m}^{-1}\\cdot\\text{K}^{-1}$`,
              `$\\text{W}\\cdot\\text{K}^{-1}$`
            ],
            correctIndex: 0,
            formulas: `$$\\Phi = \\frac{\\Delta T}{R_{th}} \\implies R_{th} = \\frac{\\Delta T}{\\Phi}$$ avec $[\\Delta T] = \\text{K}$ et $[\\Phi] = \\text{W}$.`,
            solution: `La résistance thermique globale $R_{th} = \\Delta T / \\Phi$ s'exprime en $\\mathbf{\\text{K}\\cdot\\text{W}^{-1}}$. (La résistance surfacique $R = e/\\lambda$ est en $\\text{m}^2\\cdot\\text{K}\\cdot\\text{W}^{-1}$.)`
          },
          {
            prompt: `En mécanique des fluides (E2 2026), le nombre de Reynolds s'écrit $\\text{Re} = \\frac{\\rho \\cdot V \\cdot D}{\\mu} = \\frac{V \\cdot D}{\\nu}$ (sans dimension). Quelle est l'unité SI de la viscosité cinématique $\\nu$ ?`,
            choices: [
              `$\\text{m}^2\\cdot\\text{s}^{-1}$`,
              `$\\text{Pa}\\cdot\\text{s}$`,
              `$\\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-1}$`,
              `$\\text{m}\\cdot\\text{s}^{-2}$`
            ],
            correctIndex: 0,
            formulas: `$$\\text{Re} = \\frac{V \\cdot D}{\\nu} \\text{ (sans unité)} \\implies [\\nu] = [V]\\cdot[D]$$ avec $[V] = \\text{m}\\cdot\\text{s}^{-1}$ et $[D] = \\text{m}$.`,
            solution: `$[\\nu] = (\\text{m}\\cdot\\text{s}^{-1})\\cdot\\text{m} = \\mathbf{\\text{m}^2\\cdot\\text{s}^{-1}}$. (C'est la viscosité <em>dynamique</em> $\\mu = \\rho\\nu$ qui est en $\\text{Pa}\\cdot\\text{s}$.)`
          },
          {
            prompt: `En vibration de passerelle (E2 2025), la fréquence propre vaut $f_1 = \\frac{\\pi}{2L^2}\\sqrt{\\frac{E\\cdot I}{\\rho\\cdot S}}$ avec $E$ en $\\text{Pa}$, $I$ en $\\text{m}^4$, $L$ en $\\text{m}$ et $\\rho S$ (masse linéique) en $\\text{kg}\\cdot\\text{m}^{-1}$. Quelle est la dimension du rapport $\\frac{E\\cdot I}{\\rho\\cdot S}$ sous la racine ?`,
            choices: [
              `$\\text{m}^4\\cdot\\text{s}^{-2}$`,
              `$\\text{m}^2\\cdot\\text{s}^{-2}$`,
              `$\\text{s}^{-2}$`,
              `$\\text{kg}\\cdot\\text{m}^4\\cdot\\text{s}^{-2}$`
            ],
            correctIndex: 0,
            formulas: `$[E] = \\text{Pa} = \\text{N}\\cdot\\text{m}^{-2} = \\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$ &nbsp;|&nbsp; $[I] = \\text{m}^4$ &nbsp;|&nbsp; $[\\rho S] = \\text{kg}\\cdot\\text{m}^{-1}$.`,
            solution: `$[E\\cdot I] = \\text{kg}\\cdot\\text{m}^3\\cdot\\text{s}^{-2}$. Divisé par $\\text{kg}\\cdot\\text{m}^{-1}$, on obtient $\\mathbf{\\text{m}^4\\cdot\\text{s}^{-2}}$. Sa racine ($\\text{m}^2\\cdot\\text{s}^{-1}$) divisée par $L^2$ ($\\text{m}^2$) redonne bien $\\text{s}^{-1} = \\text{Hz}$.`
          },
          {
            prompt: `En RDM (flexion simple), la contrainte normale vaut $\\sigma = \\frac{M_f \\cdot y}{I_G}$. Si $M_f$ est en $\\text{N}\\cdot\\text{m}$, $y$ en $\\text{m}$ et $I_G$ en $\\text{m}^4$, quelle est l'unité obtenue pour $\\sigma$ ?`,
            choices: [
              `$\\text{N}\\cdot\\text{m}^{-2} = \\text{Pa}$`,
              `$\\text{MPa}$ directement`,
              `$\\text{N}\\cdot\\text{m}^{-1}$`,
              `$\\text{N}\\cdot\\text{m}^2$`
            ],
            correctIndex: 0,
            formulas: `$$[\\sigma] = \\frac{[M_f]\\cdot[y]}{[I_G]} = \\frac{(\\text{N}\\cdot\\text{m})\\cdot\\text{m}}{\\text{m}^4}$$`,
            solution: `$[\\sigma] = \\frac{\\text{N}\\cdot\\text{m}^2}{\\text{m}^4} = \\text{N}\\cdot\\text{m}^{-2} = \\mathbf{\\text{Pa}}$.`
          },
          {
            prompt: `Dans l'équation de Bernoulli exprimée en hauteur (mCE) : $\\frac{P}{\\rho g} + z + \\frac{V^2}{2g} = \\text{cte}$. Quelle est la dimension de $\\frac{V^2}{2g}$ ?`,
            choices: [
              `Une longueur ($\\text{m}$)`,
              `Une pression ($\\text{Pa}$)`,
              `Une énergie ($\\text{J}$)`,
              `Sans dimension`
            ],
            correctIndex: 0,
            formulas: `Dans une somme physique $A + B + C$, tous les termes ont la même dimension ! Ici $[z] = \\text{m}$, $[V] = \\text{m}\\cdot\\text{s}^{-1}$, $[g] = \\text{m}\\cdot\\text{s}^{-2}$.`,
            solution: `$[V^2 / g] = \\frac{\\text{m}^2\\cdot\\text{s}^{-2}}{\\text{m}\\cdot\\text{s}^{-2}} = \\mathbf{\\text{m}}$.`
          }
        ];
        const q = pick(items);
        return {
          type: "mcq",
          prompt: q.prompt,
          choices: q.choices,
          correctIndex: q.correctIndex,
          formulas: q.formulas,
          hint: `Remplace chaque grandeur par son unité SI de base ($\\text{kg}, \\text{m}, \\text{s}$) et simplifie les puissances.`,
          solution: q.solution
        };
      }
    },

    {
      id: "geo_proj",
      title: "3. Géométrie & Projections",
      desc: "Calotte/radier (Pythagore E1 2026) et projections sur repère incliné (cos α / sin α)",
      generate() {
        const mode = pick(["radier", "proj_cos", "proj_sin"]);
        if (mode === "radier") {
          const r = pick([10, 12, 14, 15, 18, 20]);
          const h = randInt(r + 2, 2 * r - 3);
          const ans = Math.sqrt(2 * r * h - h * h);
          return {
            type: "number",
            unit: "m",
            tolerance: 0.02,
            answer: round(ans, 2),
            prompt: `Une coque sphérique (type Terradome E1 2026) a un rayon extérieur $r = ${r}\\text{ m}$ et une hauteur extérieure $h = ${h}\\text{ m}$ au-dessus de son radier circulaire. Calculer le rayon du radier $R_{\\text{radier}}$ en mètres (arrondir à $0{,}01$).`,
            formulas: `$$R_{\\text{radier}}^2 + (h - r)^2 = r^2 \\implies R_{\\text{radier}} = \\sqrt{2\\,r\\,h - h^2}$$`,
            hint: `Trace le triangle rectangle formé par le centre de la sphère, le centre du radier et un bord du radier : l'hypoténuse vaut $r$, le côté vertical vaut $h-r$.`,
            solution: `
              <strong>1. Démonstration :</strong> $R_{\\text{radier}}^2 + (h-r)^2 = r^2 \\implies R_{\\text{radier}} = \\sqrt{2rh - h^2}$.<br>
              <strong>2. Application numérique :</strong> $R_{\\text{radier}} = \\sqrt{2 \\times ${r} \\times ${h} - ${h}^2} = \\sqrt{${2 * r * h - h * h}} \\approx \\mathbf{${round(ans, 2)}\\text{ m}}$.`
          };
        }
        const alpha = pick([15, 16.5, 20, 25, 30, 35, 40]);
        const F = pick([120, 250, 500, 800, 1200, 1500]);
        const rad = (alpha * Math.PI) / 180;
        if (mode === "proj_cos") {
          const ans = F * Math.cos(rad);
          return {
            type: "number",
            unit: "N",
            tolerance: 0.02,
            answer: round(ans, 1),
            prompt: `Un repère incliné $R_p(\\vec{x}_p, \\vec{z}_p)$ est tourné d'un angle $\\alpha = ${alpha}^\\circ$ par rapport à $(\\vec{x}_1, \\vec{z}_0)$ (avec $(\\vec{x}_1, \\vec{x}_p) = (\\vec{z}_0, \\vec{z}_p) = \\alpha$). Une force purement portée par $\\vec{x}_1$ vaut $\\vec{F} = ${F}\\,\\vec{x}_1$ (en $\\text{N}$). Calculer la composante $F_{x_p} = \\vec{F}\\cdot\\vec{x}_p$ (arrondir à $0{,}1$).`,
            formulas: `$$\\vec{F}\\cdot\\vec{x}_p = \\|\\vec{F}\\|\\cdot\\cos(\\vec{x}_1, \\vec{x}_p) = F\\cos(\\alpha)$$ (Vérifier que la calculatrice est en mode <strong>DEG</strong> !)`,
            hint: `Fais le test de l'angle nul ($\\alpha = 0$) : $\\vec{x}_p$ se confond avec $\\vec{x}_1$, donc la projection vaut $F$ $\\implies$ c'est le $\\cos(\\alpha)$ !`,
            solution: `
              <strong>1. Projection :</strong> $F_{x_p} = F\\cos\\alpha$.<br>
              <strong>2. Application numérique :</strong> $F_{x_p} = ${F} \\times \\cos(${alpha}^\\circ) \\approx \\mathbf{${round(ans, 1)}\\text{ N}}$.`
          };
        }
        const ans = F * Math.sin(rad);
        return {
          type: "number",
          unit: "N",
          tolerance: 0.02,
          answer: round(ans, 1),
          prompt: `Même configuration de repère incliné d'un angle $\\alpha = ${alpha}^\\circ$ autour de $\\vec{y}_1$ (comme le siège passager E1 2026). Un vecteur $\\vec{A} = ${F}\\,\\vec{x}_1$ (en $\\text{N}$) est projeté sur $\\vec{z}_p$ (avec $(\\vec{x}_1, \\vec{x}_p) = \\alpha$ et $\\vec{z}_p \\perp \\vec{x}_p$). Calculer la <strong>norme</strong> de sa composante selon $\\vec{z}_p$ : $|\\vec{A}\\cdot\\vec{z}_p|$ (arrondir à $0{,}1$).`,
          formulas: `$$|A_{z_p}| = \\|\\vec{A}\\| \\cdot \\sin(\\alpha)$$ (Calculatrice en mode <strong>DEG</strong> !)`,
          hint: `Si $\\alpha = 0$, $\\vec{x}_1 \\perp \\vec{z}_p$ donc la composante est nulle $\\implies$ c'est le $\\sin(\\alpha)$ !`,
          solution: `
            <strong>1. Expression littérale :</strong> $|A_{z_p}| = A \\cdot \\sin(\\alpha)$.<br>
            <strong>2. Application numérique :</strong> $|A_{z_p}| = ${F} \\times \\sin(${alpha}^\\circ) \\approx \\mathbf{${round(ans, 1)}\\text{ N}}$.`
        };
      }
    },

    {
      id: "vecteurs",
      title: "4. Produit vectoriel & Moments",
      desc: "Règle de la main droite, calcul de moment M = OM ∧ F (E1 2025 / E2 2025)",
      generate() {
        const mode = pick(["moment_z", "basis_cross"]);
        if (mode === "moment_z") {
          const x = pick([1.5, 2, 2.5, 3, 4, 5]);
          const y = pick([1, 2, 3, 4]);
          const Fx = pick([-200, -100, 0, 100, 150, 300]);
          const Fy = pick([-500, -300, -150, 200, 400]);
          const Mz = x * Fy - y * Fx;
          return {
            type: "number",
            unit: "N·m",
            tolerance: 0.01,
            answer: round(Mz, 1),
            prompt: `Dans un repère orthonormé direct $(O, \\vec{x}, \\vec{y}, \\vec{z})$, une force $\\vec{F} = ${Fx}\\,\\vec{x} ${Fy >= 0 ? "+" : ""}${Fy}\\,\\vec{y}$ (en $\\text{N}$) s'applique au point $M$ tel que $\\vec{OM} = ${x}\\,\\vec{x} + ${y}\\,\\vec{y}$ (en $\\text{m}$). Calculer la composante $M_z$ du moment $\\vec{M}_O = \\vec{OM} \\wedge \\vec{F}$ (avec le signe !).`,
            formulas: `$$\\vec{M}_O = \\vec{OM} \\wedge \\vec{F} = (x\\,F_y - y\\,F_x)\\,\\vec{z}$$ car $\\vec{x}\\wedge\\vec{y} = +\\vec{z}$ et $\\vec{y}\\wedge\\vec{x} = -\\vec{z}$.`,
            hint: `Développe $(x\\vec{x} + y\\vec{y}) \\wedge (F_x\\vec{x} + F_y\\vec{y})$ en faisant attention au signe de $\\vec{y}\\wedge\\vec{x}$.`,
            solution: `
              <strong>1. Relation littérale :</strong> $M_z = x F_y - y F_x$.<br>
              <strong>2. Application numérique :</strong> $M_z = (${x})\\times(${Fy}) - (${y})\\times(${Fx}) = ${round(x * Fy, 1)} - (${round(y * Fx, 1)}) = \\mathbf{${round(Mz, 1)}\\text{ N}\\cdot\\text{m}}$.`
          };
        }
        const pairs = [
          { q: `$\\vec{x} \\wedge \\vec{y}$`, a: `$+\\vec{z}$`, wrong: [`$-\\vec{z}$`, `$\\vec{0}$`, `$+\\vec{x}$`] },
          { q: `$\\vec{y} \\wedge \\vec{x}$`, a: `$-\\vec{z}$`, wrong: [`$+\\vec{z}$`, `$\\vec{0}$`, `$+\\vec{y}$`] },
          { q: `$\\vec{z} \\wedge \\vec{x}$`, a: `$+\\vec{y}$`, wrong: [`$-\\vec{y}$`, `$+\\vec{z}$`, `$\\vec{0}$`] },
          { q: `$\\vec{z} \\wedge \\vec{y}$`, a: `$-\\vec{x}$`, wrong: [`$+\\vec{x}$`, `$+\\vec{z}$`, `$\\vec{0}$`] },
          { q: `$\\vec{y} \\wedge \\vec{z}$`, a: `$+\\vec{x}$`, wrong: [`$-\\vec{x}$`, `$-\\vec{y}$`, `$\\vec{0}$`] },
          { q: `$\\vec{x} \\wedge \\vec{z}$`, a: `$-\\vec{y}$`, wrong: [`$+\\vec{y}$`, `$+\\vec{x}$`, `$\\vec{0}$`] }
        ];
        const item = pick(pairs);
        const all = [item.a, ...item.wrong].sort(() => Math.random() - 0.5);
        return {
          type: "mcq",
          prompt: `Dans une base orthonormée directe $(\\vec{x}, \\vec{y}, \\vec{z})$, que vaut le produit vectoriel ${item.q} ?`,
          choices: all,
          correctIndex: all.indexOf(item.a),
          formulas: `Cycle direct ($+$) : $\\vec{x}\\wedge\\vec{y} = +\\vec{z}$, $\\vec{y}\\wedge\\vec{z} = +\\vec{x}$, $\\vec{z}\\wedge\\vec{x} = +\\vec{y}$.<br>Anticommutativité : $\\vec{v}\\wedge\\vec{u} = -(\\vec{u}\\wedge\\vec{v})$.`,
          hint: `Suis le cercle $\\vec{x} \\to \\vec{y} \\to \\vec{z} \\to \\vec{x}$ : dans ce sens c'est $+$, dans l'autre sens c'est $-$.`,
          solution: `Dans le sens direct $\\vec{x} \\to \\vec{y} \\to \\vec{z} \\to \\vec{x}$, on obtient ${item.q} $= \\mathbf{${item.a}}$.`
        };
      }
    },

    {
      id: "integ_poly",
      title: "5. Intégration & 2nd degré",
      desc: "Intégrales d'efforts/inertie (E1 2025/2026) et racines quadratiques (MAS E1 2026)",
      generate() {
        const mode = pick(["quad_mas", "integ_sym", "inertia_cyl"]);
        if (mode === "quad_mas") {
          const r1 = pick([0.4, 0.5, 0.6, 0.8, 1.0]);
          const r2 = pick([5.0, 6.0, 8.0, 9.5, 10.0]);
          const b = round(r1 + r2, 2);
          const c = round(r1 * r2, 2);
          return {
            type: "number",
            unit: "Ω",
            tolerance: 0.02,
            answer: r1,
            prompt: `L'identification de la résistance rotorique d'une MAS (type Q26 E1 2026) conduit à l'équation : $$R^2 - ${b}\\,R + ${c} = 0$$ Calculer la <strong>plus petite</strong> des deux racines positives $R$ (celle retenue pour maximiser le rendement, arrondir à $0{,}01$).`,
            formulas: `Pour $a x^2 + b x + c = 0$ : $$\\Delta = b^2 - 4ac \\qquad ; \\qquad x_{1,2} = \\frac{-b \\pm \\sqrt{\\Delta}}{2a}$$`,
            hint: `Identifie $a = 1$, $b = -${b}$ (attention au signe !), $c = ${c}$, puis calcule la racine avec le signe moins devant $\\sqrt{\\Delta}$.`,
            solution: `
              <strong>1. Discriminant :</strong> $\\Delta = (-${b})^2 - 4(1)(${c}) = ${round(b * b - 4 * c, 2)}$.<br>
              <strong>2. Racines :</strong> $R_{1,2} = \\frac{${b} \\pm \\sqrt{${round(b * b - 4 * c, 2)}}}{2} \\implies R_1 = \\mathbf{${r1}\\,\\Omega}$ et $R_2 = ${r2}\\,\\Omega$.`
          };
        }
        if (mode === "integ_sym") {
          const a = pick([1, 2, 3]);
          const h = pick([0.6, 1.0, 1.2, 2.0]);
          const ans = a * a * h + (h * h * h) / 12;
          return {
            type: "number",
            unit: "",
            tolerance: 0.02,
            answer: round(ans, 3),
            prompt: `Comme dans le calcul de traînée sur pale d'agitateur (Q17 E1 2025), calculer l'intégrale symétrique : $$I = \\int_{-${h / 2}}^{${h / 2}} (${a} + y)^2\\,dy$$ (arrondir à $0{,}001$).`,
            formulas: `$$\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} \\quad ; \\quad \\int_{-h/2}^{h/2} y\\,dy = 0 \\quad ; \\quad \\int_{-h/2}^{h/2} y^2\\,dy = \\frac{h^3}{12}$$`,
            hint: `Développe $(a+y)^2 = a^2 + 2ay + y^2$, supprime le terme impair $2ay$ (nul par symétrie), puis intègre $a^2$ et $y^2$.`,
            solution: `
              <strong>1. Développement & parité :</strong> $\\int_{-h/2}^{h/2} 2ay\\,dy = 0$.<br>
              <strong>2. Intégration :</strong> $I = a^2 h + \\frac{h^3}{12} = ${a}^2 \\times ${h} + \\frac{${h}^3}{12} \\approx \\mathbf{${round(ans, 3)}}$.`
          };
        }
        const m = pick([2000, 4000, 6000, 8000, 10000]);
        const R = pick([4, 5, 6, 7, 7.35]);
        const r = pick([2, 3, 3.5, 5.25]);
        if (r >= R) return this.generate();
        const ans = (m * (R * R + r * r)) / 2;
        return {
          type: "number",
          unit: "kg·m²",
          tolerance: 0.02,
          answer: round(ans, 0),
          prompt: `Un anneau cylindrique creux (type cabines LuneXplorer E1 2026) a une masse $m = ${m}\\text{ kg}$, un rayon extérieur $R = ${R}\\text{ m}$ et un rayon intérieur $r = ${r}\\text{ m}$. Calculer son moment d'inertie $J_\\Delta$ en $\\text{kg}\\cdot\\text{m}^2$ (arrondir à l'entier).`,
          formulas: `Cylindre creux : $$J_\\Delta = m\\frac{R^2 + r^2}{2}$$ (Cylindre plein : $r=0 \\implies J = \\frac{1}{2}mR^2$).`,
          hint: `Attention au signe <strong>$+$</strong> entre $R^2$ et $r^2$ !`,
          solution: `
            <strong>1. Expression :</strong> $J_\\Delta = m\\frac{R^2 + r^2}{2}$.<br>
            <strong>2. Application numérique :</strong> $J_\\Delta = ${m} \\times \\frac{${R}^2 + ${r}^2}{2} = \\mathbf{${round(ans, 0)}\\text{ kg}\\cdot\\text{m}^2}$.`
        };
      }
    },

    {
      id: "log_db_bin",
      title: "6. Logarithmes, dB & Binaire",
      desc: "Codeur binaire (E1 2026), somme acoustique en dB (E2 2025) et DTLM (E2 2025)",
      generate() {
        const mode = pick(["bits", "db_sum", "dtlm"]);
        if (mode === "bits") {
          const D_mm = pick([4000, 8000, 10000, 14700, 16000]);
          const prec_mm = pick([1, 2, 3, 5]);
          const R = (Math.PI * D_mm) / prec_mm;
          const nExact = Math.log(R) / Math.log(2);
          const n = Math.ceil(nExact);
          return {
            type: "number",
            unit: "bits",
            tolerance: 0.001,
            answer: n,
            prompt: `Un codeur absolu mesure la position d'un plateau de diamètre $D = ${D_mm}\\text{ mm}$ avec une précision périphérique $p = ${prec_mm}\\text{ mm}$ (type Q28–29 E1 2026). Quel est le <strong>nombre entier minimal de bits</strong> $n$ nécessaire pour coder la position sur un tour ?`,
            formulas: `$$R = \\frac{\\pi \\cdot D}{p} \\qquad \\text{puis} \\qquad 2^n \\ge R \\iff n = \\left\\lceil \\frac{\\ln(R)}{\\ln(2)} \\right\\rceil$$`,
            hint: `Calcule d'abord le nombre de points sur un tour complet ($\\pi D / p$), puis prends l'entier <strong>supérieur</strong> de $\\ln(R)/\\ln(2)$.`,
            solution: `
              <strong>1. Résolution :</strong> $R = \\frac{\\pi \\times ${D_mm}}{${prec_mm}} \\approx ${round(R, 1)}\\text{ pts/tr}$.<br>
              <strong>2. Nombre de bits :</strong> $\\frac{\\ln(${round(R, 1)})}{\\ln(2)} \\approx ${round(nExact, 2)} \\implies \\mathbf{n = ${n}\\text{ bits}}$ ($2^{${n}} = ${Math.pow(2, n)}$).`
          };
        }
        if (mode === "db_sum") {
          const L1 = pick([50, 55, 60, 65, 70, 80]);
          const diff = pick([0, 3, 5, 10]);
          const L2 = L1 - diff;
          const Ltot = 10 * Math.log10(Math.pow(10, L1 / 10) + Math.pow(10, L2 / 10));
          return {
            type: "number",
            unit: "dB",
            tolerance: 0.01,
            answer: round(Ltot, 1),
            prompt: `Deux sources sonores indépendantes produisent au point d'écoute $L_1 = ${L1}\\text{ dB}$ et $L_2 = ${L2}\\text{ dB}$ (acoustique E2 2025). Calculer le niveau résultant $L_{\\text{tot}}$ en $\\text{dB}$ (arrondir à $0{,}1$).`,
            formulas: `$$L_{\\text{tot}} = 10\\,\\log_{10}\\!\\left(10^{L_1/10} + 10^{L_2/10}\\right)$$ (Logarithme décimal $\\log_{10}$ !)`,
            hint: `Repères de vérification : écart $0\\text{ dB} \\to +3{,}0\\text{ dB}$ ; écart $3\\text{ dB} \\to +1{,}8\\text{ dB}$ ; écart $10\\text{ dB} \\to +0{,}4\\text{ dB}$.`,
            solution: `
              <strong>1. Relation :</strong> $L_{\\text{tot}} = 10\\log_{10}\\left(10^{${L1}/10} + 10^{${L2}/10}\\right)$.<br>
              <strong>2. AN :</strong> $L_{\\text{tot}} \\approx \\mathbf{${round(Ltot, 1)}\\text{ dB}}$.`
          };
        }
        const dT1 = pick([40, 50, 60, 74.4, 80]);
        const dT2 = pick([10, 15, 20, 25, 30, 40]);
        if (dT1 === dT2) return this.generate();
        const ans = (dT1 - dT2) / Math.log(dT1 / dT2);
        return {
          type: "number",
          unit: "°C (ou K)",
          tolerance: 0.02,
          answer: round(ans, 1),
          prompt: `Dans un échangeur thermique (E2 2025), les écarts de température aux deux extrémités valent $\\Delta T_1 = ${dT1}\\text{ K}$ et $\\Delta T_2 = ${dT2}\\text{ K}$. Calculer la différence de température logarithmique moyenne $\\text{DTLM}$ (arrondir à $0{,}1$).`,
          formulas: `$$\\text{DTLM} = \\frac{\\Delta T_1 - \\Delta T_2}{\\ln\\!\\left(\\dfrac{\\Delta T_1}{\\Delta T_2}\\right)}$$ (Logarithme <strong>népérien $\\ln$</strong> !)`,
          hint: `Utilise bien la touche <code>LN</code>. Le résultat doit être strictement compris entre ${Math.min(dT1, dT2)} et ${Math.max(dT1, dT2)}.`,
          solution: `
            <strong>1. Expression :</strong> $\\text{DTLM} = \\frac{${dT1} - ${dT2}}{\\ln(${dT1} / ${dT2})}$.<br>
            <strong>2. AN :</strong> $\\text{DTLM} \\approx \\mathbf{${round(ans, 1)}\\text{ K}}$.`
        };
      }
    }
  ];
})();


/* ==========================================================================
   Générateurs Mécanique (window.AGREG_DRILLS.meca)
   ========================================================================== */
(function () {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const round = (val, dec = 2) => Number(val.toFixed(dec));

  window.AGREG_DRILLS.meca = [
    {
      id: "meca_cinem",
      title: "1. Cinématique de rotation",
      desc: "Centrifugeuse : vitesse V, accélération centripète (en g) et latérale max (E1 2026)",
      generate() {
        const mode = pick(["rpm_for_g", "lin_speed", "lat_acc"]);
        if (mode === "rpm_for_g") {
          const R = pick([4.5, 5.5, 6.0, 6.8, 7.5, 8.0]);
          const ng = pick([2, 3, 4]);
          const w = Math.sqrt((ng * 9.81) / R);
          const N = (w * 60) / (2 * Math.PI);
          return {
            type: "number",
            unit: "tr/min",
            tolerance: 0.02,
            answer: round(N, 1),
            prompt: `Un passager est placé sur une centrifugeuse à un rayon $R = ${R}\\text{ m}$ de l'axe de rotation (type Q8 E1 2026). Quelle fréquence de rotation $N$ (en $\\text{tr}\\cdot\\text{min}^{-1}$, arrondir à $0{,}1$) permet d'obtenir une accélération centripète de $${ng}g$ ($g = 9{,}81\\text{ m}\\cdot\\text{s}^{-2}$) ?`,
            formulas: `$$a_n = R\\cdot\\omega^2 = ${ng}\\,g \\implies \\omega = \\sqrt{\\frac{${ng}\\,g}{R}} \\qquad ; \\qquad N = \\frac{60\\,\\omega}{2\\pi}$$`,
            hint: `Calcule d'abord $\\omega$ en $\\text{rad/s}$ avec la racine carrée, puis convertis en $\\text{tr/min}$ en multipliant par $60/(2\\pi) \\approx 9{,}55$.`,
            solution: `
              <strong>1. Expression littérale :</strong> $R\\omega^2 = ${ng}g \\implies \\omega = \\sqrt{\\frac{${ng}g}{R}}$.<br>
              <strong>2. Vitesse angulaire :</strong> $\\omega = \\sqrt{\\frac{${ng}\\times 9{,}81}{${R}}} \\approx ${round(w, 2)}\\text{ rad/s}$.<br>
              <strong>3. Conversion en tr/min :</strong> $N = \\frac{60\\times ${round(w, 2)}}{2\\pi} \\approx \\mathbf{${round(N, 1)}\\text{ tr}\\cdot\\text{min}^{-1}}$.`
          };
        }
        if (mode === "lin_speed") {
          const D = pick([10, 12, 13.6, 14.7, 16]);
          const N = pick([12, 15, 18, 20, 22]);
          const R = D / 2;
          const w = (2 * Math.PI * N) / 60;
          const V = R * w;
          return {
            type: "number",
            unit: "m/s",
            tolerance: 0.02,
            answer: round(V, 2),
            prompt: `Une plateforme tournante de <strong>diamètre</strong> $D = ${D}\\text{ m}$ tourne à $N = ${N}\\text{ tr}\\cdot\\text{min}^{-1}$. Calculer la vitesse linéaire $V$ d'un point situé sur sa périphérie (en $\\text{m}\\cdot\\text{s}^{-1}$, arrondir à $0{,}01$).`,
            formulas: `$$R = \\frac{D}{2} \\quad ; \\quad \\omega = \\frac{2\\pi N}{60} \\quad ; \\quad V = R\\cdot\\omega$$`,
            hint: `Attention au piège classique : l'énoncé donne le <strong>diamètre $D$</strong>, pense à diviser par 2 pour avoir le rayon $R$ !`,
            solution: `
              <strong>1. Rayon et vitesse angulaire :</strong> $R = ${R}\\text{ m}$ et $\\omega = \\frac{2\\pi \\times ${N}}{60} \\approx ${round(w, 3)}\\text{ rad/s}$.<br>
              <strong>2. Vitesse linéaire :</strong> $V = R\\cdot\\omega = ${R} \\times ${round(w, 3)} \\approx \\mathbf{${round(V, 2)}\\text{ m}\\cdot\\text{s}^{-1}}$.`
          };
        }
        const R = pick([5.0, 6.0, 6.8, 7.5, 8.5]);
        const glim = pick([0.1, 0.15, 0.2]);
        const alphaMax = (glim * 9.81) / R;
        return {
          type: "number",
          unit: "rad/s²",
          tolerance: 0.02,
          answer: round(alphaMax, 3),
          prompt: `Pour limiter l'accélération latérale (tangentielle) d'un passager placé à $R = ${R}\\text{ m}$ à $${glim}g$ maximum (type Q9 E1 2026), quelle est l'accélération angulaire maximale $\\ddot{\\theta}_{\\max}$ admissible en $\\text{rad}\\cdot\\text{s}^{-2}$ (arrondir à $0{,}001$) ?`,
          formulas: `$$a_t = R\\cdot\\ddot{\\theta} \\le ${glim}\\,g \\implies \\ddot{\\theta}_{\\max} = \\frac{${glim}\\,g}{R}$$`,
          hint: `Divise $${glim} \\times 9{,}81$ par le rayon $R = ${R}\\text{ m}$.`,
          solution: `
            <strong>1. Expression littérale :</strong> $\\ddot{\\theta}_{\\max} = \\frac{${glim}\\,g}{R}$.<br>
            <strong>2. Application numérique :</strong> $\\ddot{\\theta}_{\\max} = \\frac{${glim}\\times 9{,}81}{${R}} \\approx \\mathbf{${round(alphaMax, 3)}\\text{ rad}\\cdot\\text{s}^{-2}}$.`
        };
      }
    },

    {
      id: "meca_statique",
      title: "2. Statique & Transport (Babar)",
      desc: "PFS sur 2 appuis et transport de moment M_A = M_O + AO ∧ R (E1 2025 / E2 2025)",
      generate() {
        const mode = pick(["pfs_beam", "babar_z"]);
        if (mode === "pfs_beam") {
          const L = pick([4, 6, 8, 10, 12]);
          const a = pick([1, 2, 3, L / 2]);
          if (a >= L) return this.generate();
          const F = pick([10, 20, 30, 40, 60, 80]);
          const Yb = (F * a) / L;
          return {
            type: "number",
            unit: "kN",
            tolerance: 0.02,
            answer: round(Yb, 2),
            prompt: `Une poutre horizontale de portée $L = ${L}\\text{ m}$ repose sur une articulation en $A$ ($x = 0$) et un appui simple en $B$ ($x = ${L}\\text{ m}$). Elle supporte une charge verticale descendante $F = ${F}\\text{ kN}$ placée à $a = ${a}\\text{ m}$ de $A$. Calculer la réaction verticale $Y_B$ en $\\text{kN}$ (arrondir à $0{,}01$).`,
            formulas: `PFS en moment au point $A$ : $$\\sum M_{A,z} = 0 \\implies L\\cdot Y_B - a\\cdot F = 0 \\implies Y_B = F\\cdot\\frac{a}{L}$$`,
            hint: `Écris l'équilibre des moments en $A$ pour éliminer $X_A$ et $Y_A$. Plus la charge est proche de $B$, plus $Y_B$ est grand !`,
            solution: `
              <strong>1. Isolement & PFS :</strong> On isole la poutre AB. Équilibre des moments au point $A$ : $L\\cdot Y_B - a\\cdot F = 0$.<br>
              <strong>2. Application numérique :</strong> $Y_B = ${F} \\times \\frac{${a}}{${L}} = \\mathbf{${round(Yb, 2)}\\text{ kN}}$ (et $Y_A = ${F} - ${round(Yb, 2)} = ${round(F - Yb, 2)}\\text{ kN}$).`
          };
        }
        const a = pick([1.2, 1.5, 1.8, 2.0, 2.5]);
        const Fx = pick([200, 350, 500, 800, 1000]);
        const Mo = pick([-40, -80, -120, -200]);
        // AO = a y1, F = Fx x1 => AO ^ F = -a*Fx z0
        const Ma = Mo - a * Fx;
        return {
          type: "number",
          unit: "N·m",
          tolerance: 0.01,
          answer: round(Ma, 1),
          prompt: `Comme pour la pale d'agitateur (Q18 E1 2025), le fluide exerce en $O$ une force $\\vec{F} = ${Fx}\\,\\vec{x}_1\\text{ [N]}$ et un moment $\\vec{M}_O = ${Mo}\\,\\vec{z}_0\\text{ [N}\\cdot\\text{m]}$. Sachant que $\\vec{AO} = ${a}\\,\\vec{y}_1\\text{ [m]}$, calculer la composante $M_{A,z}$ du moment transporté en $A$ (avec son signe !).`,
          formulas: `Relation de Babar : $$\\vec{M}_A = \\vec{M}_O + \\vec{AO} \\wedge \\vec{F}$$ avec $\\vec{y}_1 \\wedge \\vec{x}_1 = -\\vec{z}_0$.`,
          hint: `Calcule $(${a}\\vec{y}_1)\\wedge(${Fx}\\vec{x}_1) = -${round(a * Fx, 1)}\\vec{z}_0$, puis additionne avec $M_O = ${Mo}\\vec{z}_0$.`,
          solution: `
            <strong>1. Relation de transport :</strong> $\\vec{M}_A = \\vec{M}_O + \\vec{AO}\\wedge\\vec{F}$.<br>
            <strong>2. Produit vectoriel :</strong> $(${a}\\vec{y}_1)\\wedge(${Fx}\\vec{x}_1) = -${round(a * Fx, 1)}\\,\\vec{z}_0$.<br>
            <strong>3. Somme :</strong> $M_{A,z} = ${Mo} - ${round(a * Fx, 1)} = \\mathbf{${round(Ma, 1)}\\text{ N}\\cdot\\text{m}}$.`
        };
      }
    },

    {
      id: "meca_inertie_pfd",
      title: "3. Inertie & PFD en rotation",
      desc: "Inertie cylindre / Huygens et couple d'accélération C = J·ω̇ + Cr (E1 2026)",
      generate() {
        const mode = pick(["pfd_rot", "huygens", "cyl_plein"]);
        if (mode === "pfd_rot") {
          const J = pick([15000, 45000, 120000, 250000, 363300]);
          const wdot = pick([0.1, 0.144, 0.2, 0.25, 0.3]);
          const Cr = pick([0, 500, 1500, 3000]);
          const C = J * wdot + Cr;
          return {
            type: "number",
            unit: "N·m",
            tolerance: 0.02,
            answer: round(C, 0),
            prompt: `Un ensemble tournant d'inertie équivalente $J_{eq} = ${J}\\text{ kg}\\cdot\\text{m}^2$ subit un couple résistant $C_r = ${Cr}\\text{ N}\\cdot\\text{m}$. Quel couple moteur $C$ (en $\\text{N}\\cdot\\text{m}$, arrondir à l'entier) faut-il appliquer sur son axe pour lui imposer une accélération angulaire $\\dot{\\omega} = ${wdot}\\text{ rad}\\cdot\\text{s}^{-2}$ ?`,
            formulas: `PFD en rotation autour d'un axe fixe $\\Delta$ : $$C - C_r = J_{eq}\\cdot\\dot{\\omega} \\implies C = J_{eq}\\cdot\\dot{\\omega} + C_r$$`,
            hint: `Le couple moteur doit vaincre le couple résistant $C_r$ ET accélérer l'inertie ($J_{eq}\\cdot\\dot{\\omega}$).`,
            solution: `
              <strong>1. PFD en rotation :</strong> $C = J_{eq}\\cdot\\dot{\\omega} + C_r$.<br>
              <strong>2. Homogénéité :</strong> $(\\text{kg}\\cdot\\text{m}^2)\\cdot\\text{s}^{-2} = \\text{N}\\cdot\\text{m}$.<br>
              <strong>3. AN :</strong> $C = ${J} \\times ${wdot} + ${Cr} = \\mathbf{${round(C, 0)}\\text{ N}\\cdot\\text{m}}$.`
          };
        }
        if (mode === "huygens") {
          const m = pick([20, 50, 80, 120]);
          const Jg = pick([4, 10, 15, 25]);
          const d = pick([0.5, 1.0, 1.5, 2.0]);
          const Jd = Jg + m * d * d;
          return {
            type: "number",
            unit: "kg·m²",
            tolerance: 0.01,
            answer: round(Jd, 1),
            prompt: `Un solide de masse $m = ${m}\\text{ kg}$ a un moment d'inertie $J_G = ${Jg}\\text{ kg}\\cdot\\text{m}^2$ autour de son axe passant par $G$. Calculer son moment d'inertie $J_\\Delta$ autour d'un axe parallèle décalé de $d = ${d}\\text{ m}$ (théorème de Huygens).`,
            formulas: `Théorème de Huygens : $$J_\\Delta = J_G + m\\cdot d^2$$`,
            hint: `N'oublie pas d'élever la distance $d$ au carré !`,
            solution: `
              <strong>1. Huygens :</strong> $J_\\Delta = J_G + m d^2$.<br>
              <strong>2. AN :</strong> $J_\\Delta = ${Jg} + ${m} \\times ${d}^2 = \\mathbf{${round(Jd, 1)}\\text{ kg}\\cdot\\text{m}^2}$.`
          };
        }
        const m = pick([200, 500, 1000, 2500, 7000]);
        const R = pick([0.5, 1.0, 2.0, 3.0, 4.0]);
        const J = 0.5 * m * R * R;
        return {
          type: "number",
          unit: "kg·m²",
          tolerance: 0.01,
          answer: round(J, 1),
          prompt: `Un plateau circulaire plein homogène a une masse $m = ${m}\\text{ kg}$ et un rayon $R = ${R}\\text{ m}$. Calculer son moment d'inertie $J_\\Delta$ autour de son axe de révolution.`,
          formulas: `Cylindre plein homogène : $$J_\\Delta = \\frac{1}{2}\\,m\\,R^2$$`,
          hint: `Multiplie $0{,}5 \\times m \\times R^2$.`,
          solution: `
            <strong>1. Formule :</strong> $J_\\Delta = \\frac{1}{2}mR^2$.<br>
            <strong>2. AN :</strong> $J_\\Delta = 0{,}5 \\times ${m} \\times ${R}^2 = \\mathbf{${round(J, 1)}\\text{ kg}\\cdot\\text{m}^2}$.`
        };
      }
    },

    {
      id: "meca_tec",
      title: "4. TEC & Inertie équivalente",
      desc: "Puissance dynamique P = dEc/dt = J·ω̇·ω et inertie ramenée à l'arbre moteur (E1 2025/2026)",
      generate() {
        const mode = pick(["tec_power", "eq_inertia"]);
        if (mode === "tec_power") {
          const J = pick([80000, 150000, 250000, 363300]);
          const wdot = pick([0.1, 0.144, 0.2]);
          const w = pick([1.5, 1.73, 2.0, 2.5]);
          const P_kW = (J * wdot * w) / 1000;
          return {
            type: "number",
            unit: "kW",
            tolerance: 0.02,
            answer: round(P_kW, 2),
            prompt: `En appliquant le TEC (type Q13 E1 2026, frottements négligés), calculer la puissance dynamique $P$ en <strong>$\\text{kW}$</strong> nécessaire pour accélérer une colonne d'inertie $J_{eq} = ${J}\\text{ kg}\\cdot\\text{m}^2$ à $\\dot{\\omega} = ${wdot}\\text{ rad}\\cdot\\text{s}^{-2}$ au moment où sa vitesse atteint $\\omega = ${w}\\text{ rad}\\cdot\\text{s}^{-1}$ (arrondir à $0{,}01$).`,
            formulas: `$$E_c = \\frac{1}{2}J_{eq}\\omega^2 \\implies P = \\frac{dE_c}{dt} = J_{eq}\\cdot\\dot{\\omega}\\cdot\\omega \\quad [\\text{W}]$$ (Diviser par $1000$ pour obtenir des $\\text{kW}$.)`,
            hint: `Calcule $J_{eq}\\times\\dot{\\omega}\\times\\omega$ en Watts, puis divise par $1000$ pour passer en $\\text{kW}$.`,
            solution: `
              <strong>1. TEC :</strong> $P = \\frac{dE_c}{dt} = J_{eq}\\cdot\\dot{\\omega}\\cdot\\omega$.<br>
              <strong>2. AN :</strong> $P = ${J} \\times ${wdot} \\times ${w} = ${round(P_kW * 1000, 0)}\\text{ W} = \\mathbf{${round(P_kW, 2)}\\text{ kW}}$.`
          };
        }
        const Js = pick([500, 2000, 10000, 50000]);
        const i = pick([10, 20, 50, 100]);
        const Jm = pick([0.05, 0.1, 0.25, 0.5]);
        const Jeq = Jm + Js / (i * i);
        return {
          type: "number",
          unit: "kg·m²",
          tolerance: 0.02,
          answer: round(Jeq, 3),
          prompt: `Un moteur d'inertie $J_m = ${Jm}\\text{ kg}\\cdot\\text{m}^2$ entraîne une charge d'inertie $J_s = ${Js}\\text{ kg}\\cdot\\text{m}^2$ via un réducteur de rapport $i = \\omega_m / \\omega_s = ${i}$. Calculer l'inertie équivalente totale $J_{eq}$ ramenée sur l'arbre moteur (arrondir à $0{,}001$).`,
          formulas: `$$J_{eq,\\text{moteur}} = J_m + J_s\\left(\\frac{\\omega_s}{\\omega_m}\\right)^2 = J_m + \\frac{J_s}{i^2}$$`,
          hint: `L'inertie de sortie est divisée par le <strong>carré</strong> du rapport de réduction ($i^2 = ${i * i}$), puis ajoutée à $J_m$.`,
          solution: `
            <strong>1. Conservation de $E_c$ :</strong> $J_{eq} = J_m + \\frac{J_s}{i^2}$.<br>
            <strong>2. AN :</strong> $J_{eq} = ${Jm} + \\frac{${Js}}{${i}^2} = ${Jm} + ${round(Js / (i * i), 3)} = \\mathbf{${round(Jeq, 3)}\\text{ kg}\\cdot\\text{m}^2}$.`
        };
      }
    },

    {
      id: "meca_chaine",
      title: "5. Chaînes de puissance",
      desc: "Remonter vers le moteur (rendements, moteurs en parallèle, couple moteur — E1 2025/2026)",
      generate() {
        const mode = pick(["parallel_mot", "torque_mot", "global_eta"]);
        if (mode === "parallel_mot") {
          const Pcol = pick([60000, 81700, 95000, 111250]);
          const nmot = pick([4, 5, 6]);
          const eta1 = pick([0.95, 0.98]);
          const eta2 = pick([0.92, 0.95, 0.975]);
          const Pmot_kW = Pcol / (nmot * eta1 * eta2) / 1000;
          return {
            type: "number",
            unit: "kW",
            tolerance: 0.02,
            answer: round(Pmot_kW, 2),
            prompt: `Une plateforme requiert $P_{\\text{col}} = ${Pcol}\\text{ W}$ entraînée par $${nmot}$ moteurs identiques en parallèle (type Q14 E1 2026). Chaque chaîne comporte une roue de friction ($\\eta_1 = ${eta1}$) et un réducteur ($\\eta_2 = ${eta2}$). Calculer la puissance utile $P_{\\text{moteur}}$ (en $\\text{kW}$, arrondir à $0{,}01$) que doit fournir <strong>chaque moteur</strong>.`,
            formulas: `$$P_{\\text{moteur}} = \\frac{P_{\\text{col}}}{n_{\\text{mot}} \\cdot \\eta_1 \\cdot \\eta_2}$$`,
            hint: `Partage la puissance totale par $${nmot}$ moteurs ET divise par les deux rendements $\\eta_1$ et $\\eta_2$ (puis divise par 1000 pour passer en kW).`,
            solution: `
              <strong>1. Expression :</strong> $P_{\\text{moteur}} = \\frac{P_{\\text{col}}}{${nmot}\\times \\eta_1 \\times \\eta_2}$.<br>
              <strong>2. AN :</strong> $P_{\\text{moteur}} = \\frac{${Pcol}}{${nmot} \\times ${eta1} \\times ${eta2}} \\approx ${round(Pmot_kW * 1000, 0)}\\text{ W} = \\mathbf{${round(Pmot_kW, 2)}\\text{ kW}}$.`
          };
        }
        if (mode === "torque_mot") {
          const Cs = pick([2000, 3500, 4800, 7154]);
          const i = pick([50, 80, 100, 100.8]);
          const eta = pick([0.85, 0.90, 0.933, 0.95]);
          const Cm = Cs / (i * eta);
          return {
            type: "number",
            unit: "N·m",
            tolerance: 0.02,
            answer: round(Cm, 1),
            prompt: `En régime permanent, un agitateur oppose un couple résistant $C_r = ${Cs}\\text{ N}\\cdot\\text{m}$ derrière un réducteur de rapport $i = \\omega_m / \\omega_s = ${i}$ et de rendement $\\eta_r = ${eta}$ (type Q20 E1 2025). Calculer le couple moteur $C_m$ nécessaire en $\\text{N}\\cdot\\text{m}$ (arrondir à $0{,}1$).`,
            formulas: `$$C_m = \\frac{C_r}{i \\cdot \\eta_r}$$ (avec $i = \\omega_m / \\omega_s > 1$).`,
            hint: `Le réducteur réduit le couple vu du moteur (on divise par $i$), mais ses pertes l'augmentent un peu (on divise par $\\eta_r$).`,
            solution: `
              <strong>1. Expression :</strong> $C_m = \\frac{C_r}{i\\cdot\\eta_r}$.<br>
              <strong>2. AN :</strong> $C_m = \\frac{${Cs}}{${i} \\times ${eta}} \\approx \\mathbf{${round(Cm, 1)}\\text{ N}\\cdot\\text{m}}$.`
          };
        }
        const e1 = pick([0.88, 0.90, 0.923]);
        const e2 = pick([0.95, 0.97, 0.98]);
        const e3 = pick([0.55, 0.65, 0.75, 0.80]);
        const eg = e1 * e2 * e3 * 100;
        return {
          type: "number",
          unit: "%",
          tolerance: 0.02,
          answer: round(eg, 1),
          prompt: `Un groupe motopompe associe en série un moteur ($\\eta_m = ${e1}$), un réducteur ($\\eta_r = ${e2}$) et une pompe ($\\eta_p = ${e3}$) (type Q13 E1 2025). Calculer le rendement global en <strong>$\\%$</strong> (arrondir à $0{,}1$).`,
          formulas: `$$\\eta_{\\text{global}} = \\eta_m \\times \\eta_r \\times \\eta_p$$`,
          hint: `Multiplie les trois rendements entre eux, puis multiplie par $100$ pour exprimer le résultat en pourcentage.`,
          solution: `
            <strong>1. Formule :</strong> $\\eta_{\\text{global}} = ${e1} \\times ${e2} \\times ${e3} = ${round(eg / 100, 4)}$.<br>
            <strong>2. En pourcentage :</strong> $\\mathbf{${round(eg, 1)}\\,\\%}$.`
        };
      }
    }
  ];
})();


/* ==========================================================================
   Générateurs Électricité (window.AGREG_DRILLS.elec)
   ========================================================================== */
(function () {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const round = (val, dec = 2) => Number(val.toFixed(dec));

  window.AGREG_DRILLS.elec = [
    {
      id: "elec_ac_pow",
      title: "1. Alternatif & Puissances (P, Q, S)",
      desc: "Triangle des puissances, cos φ, rendement moteur et puissance absorbée",
      generate() {
        const mode = pick(["p_to_pa", "pq_to_s", "reactance"]);
        if (mode === "p_to_pa") {
          const Pu = pick([5.5, 7.5, 11, 13.5, 15, 22, 30]);
          const eta = pick([0.85, 0.87, 0.895, 0.91, 0.923]);
          const Pa = Pu / eta;
          return {
            type: "number",
            unit: "kW",
            tolerance: 0.02,
            answer: round(Pa, 2),
            prompt: `Un moteur électrique fournit une puissance mécanique utile $P_u = ${Pu}\\text{ kW}$ sur son arbre avec un rendement $\\eta = ${round(eta * 100, 1)}\\,\\%$. Calculer la puissance électrique absorbée $P_a$ en $\\text{kW}$ (arrondir à $0{,}01$).`,
            formulas: `$$\\eta = \\frac{P_u}{P_a} \\implies P_a = \\frac{P_u}{\\eta}$$`,
            hint: `La puissance électrique absorbée est toujours <strong>supérieure</strong> à la puissance mécanique utile : on divise par $\\eta$.`,
            solution: `
              <strong>1. Expression :</strong> $P_a = \\frac{P_u}{\\eta}$.<br>
              <strong>2. AN :</strong> $P_a = \\frac{${Pu}}{${eta}} \\approx \\mathbf{${round(Pa, 2)}\\text{ kW}}$ (soit $${round(Pa - Pu, 2)}\\text{ kW}$ de pertes).`
          };
        }
        if (mode === "pq_to_s") {
          const P = pick([6, 8, 12, 15, 24, 30]);
          const Q = pick([4.5, 6, 9, 10, 18, 20]);
          const S = Math.sqrt(P * P + Q * Q);
          return {
            type: "number",
            unit: "kVA",
            tolerance: 0.02,
            answer: round(S, 2),
            prompt: `Un atelier absorbe une puissance active $P = ${P}\\text{ kW}$ et une puissance réactive $Q = ${Q}\\text{ kvar}$. Calculer la puissance apparente $S$ en $\\text{kVA}$ (arrondir à $0{,}01$).`,
            formulas: `Triangle des puissances : $$S = \\sqrt{P^2 + Q^2} \\qquad ; \\qquad \\cos\\varphi = \\frac{P}{S}$$`,
            hint: `Applique simplement Pythagore entre $P$ et $Q$ !`,
            solution: `
              <strong>1. Expression :</strong> $S = \\sqrt{P^2 + Q^2}$.<br>
              <strong>2. AN :</strong> $S = \\sqrt{${P}^2 + ${Q}^2} = \\sqrt{${round(P * P + Q * Q, 2)}} \\approx \\mathbf{${round(S, 2)}\\text{ kVA}}$ (et $\\cos\\varphi = ${round(P / S, 2)}$).`
          };
        }
        const L_mH = pick([5, 7.3, 10, 12, 15, 20]);
        const f = pick([50, 60]);
        const X = (L_mH * 1e-3) * 2 * Math.PI * f;
        return {
          type: "number",
          unit: "Ω",
          tolerance: 0.02,
          answer: round(X, 2),
          prompt: `Une bobine d'inductance $L = ${L_mH}\\text{ mH}$ est alimentée à la fréquence $f = ${f}\\text{ Hz}$. Calculer sa réactance $X = L\\omega$ en $\\Omega$ (arrondir à $0{,}01$).`,
          formulas: `$$\\omega = 2\\pi f \\qquad ; \\qquad X = L\\cdot\\omega = 2\\pi f\\,L$$ ($1\\text{ mH} = 10^{-3}\\text{ H}$)`,
          hint: `Convertis d'abord $L$ en Henrys ($\\times 10^{-3}$), puis multiplie par $2\\pi f$.`,
          solution: `
            <strong>1. Conversion :</strong> $L = ${L_mH}\\times 10^{-3}\\text{ H}$ et $\\omega = 2\\pi\\times ${f} \\approx ${round(2 * Math.PI * f, 1)}\\text{ rad/s}$.<br>
            <strong>2. AN :</strong> $X = ${L_mH}\\times 10^{-3} \\times 2\\pi \\times ${f} \\approx \\mathbf{${round(X, 2)}\\,\\Omega}$.`
        };
      }
    },

    {
      id: "elec_triphase",
      title: "2. Triphasé (Étoile / Triangle)",
      desc: "Puissance triphasée √3·U·I·cosφ, calcul du courant de ligne I et choix du couplage",
      generate() {
        const mode = pick(["tri_power", "tri_current", "tri_coupling"]);
        if (mode === "tri_power") {
          const U = 400;
          const I = pick([10, 15, 22, 27.2, 30, 42]);
          const cosphi = pick([0.78, 0.80, 0.82, 0.85, 0.88]);
          const P_kW = (Math.sqrt(3) * U * I * cosphi) / 1000;
          return {
            type: "number",
            unit: "kW",
            tolerance: 0.02,
            answer: round(P_kW, 2),
            prompt: `Un moteur triphasé alimenté sous $U = 400\\text{ V}$ entre phases absorbe un courant de ligne $I = ${I}\\text{ A}$ avec un facteur de puissance $\\cos\\varphi = ${cosphi}$. Calculer sa puissance active absorbée $P_a$ en $\\text{kW}$ (arrondir à $0{,}01$).`,
            formulas: `$$P_a = \\sqrt{3}\\cdot U\\cdot I\\cdot\\cos\\varphi \\quad [\\text{W}]$$ (valable en couplage Étoile ET Triangle !)`,
            hint: `N'oublie pas le facteur $\\sqrt{3} \\approx 1{,}732$, puis divise par $1000$ pour passer en $\\text{kW}$.`,
            solution: `
              <strong>1. Formule triphasée :</strong> $P_a = \\sqrt{3}\\,U\\,I\\,\\cos\\varphi$.<br>
              <strong>2. AN :</strong> $P_a = \\sqrt{3}\\times 400 \\times ${I} \\times ${cosphi} \\approx ${round(P_kW * 1000, 0)}\\text{ W} = \\mathbf{${round(P_kW, 2)}\\text{ kW}}$.`
          };
        }
        if (mode === "tri_current") {
          const U = 400;
          const Pa_kW = pick([7.5, 11, 15, 18.5, 22, 30]);
          const cosphi = pick([0.80, 0.82, 0.85]);
          const I = (Pa_kW * 1000) / (Math.sqrt(3) * U * cosphi);
          return {
            type: "number",
            unit: "A",
            tolerance: 0.02,
            answer: round(I, 1),
            prompt: `Un moteur triphasé sous $U = 400\\text{ V}$ entre phases absorbe une puissance électrique $P_a = ${Pa_kW}\\text{ kW}$ avec $\\cos\\varphi = ${cosphi}$. Calculer l'intensité efficace du courant de ligne $I$ en $\\text{A}$ (arrondir à $0{,}1$).`,
            formulas: `$$P_a = \\sqrt{3}\\cdot U\\cdot I\\cdot\\cos\\varphi \\implies I = \\frac{P_a}{\\sqrt{3}\\cdot U\\cdot\\cos\\varphi}$$`,
            hint: `Convertis $P_a$ en Watts ($\\times 1000$) avant de diviser par $\\sqrt{3}\\times 400 \\times ${cosphi}$.`,
            solution: `
              <strong>1. Expression :</strong> $I = \\frac{P_a}{\\sqrt{3}\\,U\\,\\cos\\varphi}$.<br>
              <strong>2. AN :</strong> $I = \\frac{${Pa_kW * 1000}}{\\sqrt{3}\\times 400\\times ${cosphi}} \\approx \\mathbf{${round(I, 1)}\\text{ A}}$.`
          };
        }
        const cases = [
          {
            prompt: `On dispose d'un réseau triphasé $230/400\\text{ V}$ ($400\\text{ V}$ entre phases) et d'un moteur portant la plaque <strong>$230/400\\text{ V}$</strong>. Quel couplage doit-on réaliser et quelle tension reçoit chaque enroulement ?`,
            choices: [
              `Couplage <strong>Étoile ($Y$)</strong> — $230\\text{ V}$ par enroulement`,
              `Couplage <strong>Triangle ($\\Delta$)</strong> — $400\\text{ V}$ par enroulement`,
              `Couplage <strong>Étoile ($Y$)</strong> — $400\\text{ V}$ par enroulement`,
              `Couplage <strong>Triangle ($\\Delta$)</strong> — $230\\text{ V}$ par enroulement`
            ],
            correctIndex: 0,
            solution: `La plus petite tension de la plaque ($230\\text{ V}$) est la tension maximale d'un enroulement. Sur un réseau $400\\text{ V}$ entre phases, il faut coupler en <strong>Étoile ($Y$)</strong> pour que chaque bobine reçoive $V = 400/\\sqrt{3} = 230\\text{ V}$.`
          },
          {
            prompt: `On dispose d'un réseau triphasé $230/400\\text{ V}$ ($400\\text{ V}$ entre phases) et d'un moteur portant la plaque <strong>$400/690\\text{ V}$</strong> (type E1 2025). Quel couplage doit-on réaliser et quelle tension reçoit chaque enroulement ?`,
            choices: [
              `Couplage <strong>Triangle ($\\Delta$)</strong> — $400\\text{ V}$ par enroulement`,
              `Couplage <strong>Étoile ($Y$)</strong> — $230\\text{ V}$ par enroulement`,
              `Couplage <strong>Étoile ($Y$)</strong> — $690\\text{ V}$ par enroulement`,
              `Couplage <strong>Triangle ($\\Delta$)</strong> — $690\\text{ V}$ par enroulement`
            ],
            correctIndex: 0,
            solution: `Un enroulement supporte $400\\text{ V}$ (plus petite tension plaque), ce qui correspond exactement à la tension composée du réseau : on couple en <strong>Triangle ($\\Delta$)</strong> !`
          }
        ];
        const q = pick(cases);
        return {
          type: "mcq",
          prompt: q.prompt,
          choices: q.choices,
          correctIndex: q.correctIndex,
          formulas: `Règle plaque : la <strong>plus petite tension</strong> indiquée = tension nominale d'<strong>1 enroulement</strong>.<br>Étoile : $V_{\\text{bob}} = U/\\sqrt{3}$ &nbsp;|&nbsp; Triangle : $V_{\\text{bob}} = U$.`,
          hint: `Compare la plus petite tension de la plaque moteur avec $U = 400\\text{ V}$ du réseau.`,
          solution: q.solution
        };
      }
    },

    {
      id: "elec_mas_sync",
      title: "3. MAS : Synchronisme & Glissement",
      desc: "Calcul de ns = 60f/p, glissement g et zone linéaire C = K(ns - n) (E1 2022/2025/2026)",
      generate() {
        const mode = pick(["glissement", "speed_from_g", "linear_zone"]);
        if (mode === "glissement") {
          const p = pick([1, 2, 3, 4]);
          const ns = 3000 / p;
          const drop = pick([15, 20, 30, 45, 60]);
          const n = ns - drop;
          const g_pct = ((ns - n) / ns) * 100;
          return {
            type: "number",
            unit: "%",
            tolerance: 0.02,
            answer: round(g_pct, 2),
            prompt: `Un moteur asynchrone à $${2 * p}$ pôles ($p = ${p}$ paires de pôles) alimenté en $50\\text{ Hz}$ tourne en charge à $n = ${n}\\text{ tr}\\cdot\\text{min}^{-1}$. Calculer son glissement $g$ en <strong>$\\%$</strong> (arrondir à $0{,}01$).`,
            formulas: `$$n_s = \\frac{60\\cdot f}{p} \\qquad ; \\qquad g(\\%) = \\frac{n_s - n}{n_s}\\times 100$$`,
            hint: `Calcule d'abord $n_s = 3000 / ${p} = ${ns}\\text{ tr/min}$, puis l'écart relatif $(n_s - n)/n_s$.`,
            solution: `
              <strong>1. Vitesse de synchronisme :</strong> $n_s = \\frac{60\\times 50}{${p}} = ${ns}\\text{ tr/min}$.<br>
              <strong>2. Glissement :</strong> $g = \\frac{${ns} - ${n}}{${ns}}\\times 100 = \\mathbf{${round(g_pct, 2)}\\,\\%}$.`
          };
        }
        if (mode === "speed_from_g") {
          const p = pick([1, 2, 3]);
          const f = pick([30, 40, 50, 60]);
          const ns = (60 * f) / p;
          const g_pct = pick([2, 2.5, 3, 4]);
          const n = ns * (1 - g_pct / 100);
          return {
            type: "number",
            unit: "tr/min",
            tolerance: 0.01,
            answer: round(n, 0),
            prompt: `Un variateur alimente une MAS ($p = ${p}$ paires de pôles) à la fréquence $f = ${f}\\text{ Hz}$. Sachant que le glissement vaut $g = ${g_pct}\\,\\%$, calculer la vitesse réelle de rotation $n$ du rotor en $\\text{tr}\\cdot\\text{min}^{-1}$ (arrondir à l'entier).`,
            formulas: `$$n_s = \\frac{60\\cdot f}{p} \\qquad ; \\qquad n = n_s\\cdot(1 - g)$$`,
            hint: `Calcule $n_s = 60\\times ${f} / ${p} = ${ns}\\text{ tr/min}$, puis retire $${g_pct}\\,\\%$ !`,
            solution: `
              <strong>1. Synchronisme :</strong> $n_s = \\frac{60\\times ${f}}{${p}} = ${ns}\\text{ tr/min}$.<br>
              <strong>2. Vitesse rotor :</strong> $n = ${ns}\\times(1 - ${g_pct / 100}) = \\mathbf{${round(n, 0)}\\text{ tr}\\cdot\\text{min}^{-1}}$.`
          };
        }
        const ns = pick([1500, 3000]);
        const nn = ns === 1500 ? pick([1440, 1450, 1460]) : pick([2870, 2880, 2900]);
        const Cn = pick([12, 24, 48, 60, 86]);
        const Cr = round(Cn * pick([0.5, 0.75]), 1);
        const K = Cn / (ns - nn);
        const n = ns - Cr / K;
        return {
          type: "number",
          unit: "tr/min",
          tolerance: 0.01,
          answer: round(n, 1),
          prompt: `Dans sa zone linéaire ($C = K(n_s - n)$, type E1 2022), une MAS de synchronisme $n_s = ${ns}\\text{ tr/min}$ délivre son couple nominal $C_n = ${Cn}\\text{ N}\\cdot\\text{m}$ à $n_n = ${nn}\\text{ tr/min}$. Quelle sera sa vitesse $n$ (en $\\text{tr/min}$, arrondir à $0{,}1$) pour un couple résistant $C_r = ${Cr}\\text{ N}\\cdot\\text{m}$ ?`,
          formulas: `$$K = \\frac{C_n}{n_s - n_n} \\qquad \\text{puis} \\qquad n = n_s - \\frac{C_r}{K}$$`,
          hint: `La baisse de vitesse $(n_s - n)$ est directement proportionnelle au couple !`,
          solution: `
            <strong>1. Pente $K$ :</strong> $K = \\frac{${Cn}}{${ns} - ${nn}} = ${round(K, 4)}\\text{ N}\\cdot\\text{m}/(\\text{tr/min})$.<br>
            <strong>2. Nouvelle vitesse :</strong> $n = ${ns} - \\frac{${Cr}}{${round(K, 4)}} = \\mathbf{${round(n, 1)}\\text{ tr/min}}$.`
        };
      }
    },

    {
      id: "elec_mas_modele",
      title: "4. Modèle équivalent MAS (R/g, X)",
      desc: "Glissement au couple max g = R/X, couple max Cmax, inductance L et couple démarrage (E1 2026)",
      generate() {
        const mode = pick(["g_cmax", "cmax_val", "inductance_L"]);
        if (mode === "g_cmax") {
          const R = pick([0.4, 0.56, 0.8, 1.2]);
          const X = pick([2.0, 2.3, 3.2, 4.0]);
          const gmax = R / X;
          return {
            type: "number",
            unit: "(sans unité)",
            tolerance: 0.02,
            answer: round(gmax, 3),
            prompt: `Le schéma équivalent d'une phase de MAS (type Q22 E1 2026) donne $R = ${R}\\,\\Omega$ et $X = L\\omega = ${X}\\,\\Omega$. Calculer le glissement $g_{C\\max}$ pour lequel le couple moteur est maximal (arrondir à $0{,}001$).`,
            formulas: `$$g_{C\\max} = \\frac{R}{X}$$`,
            hint: `Le couple est maximal lorsque la résistance fictive $R/g$ devient égale à la réactance $X$ !`,
            solution: `
              <strong>1. Relation :</strong> $g_{C\\max} = \\frac{R}{X}$.<br>
              <strong>2. AN :</strong> $g_{C\\max} = \\frac{${R}}{${X}} \\approx \\mathbf{${round(gmax, 3)}}$ (soit $${round(gmax * 100, 1)}\\,\\%$).`
          };
        }
        if (mode === "cmax_val") {
          const p = pick([1, 2, 3]);
          const V = 230;
          const w = 100 * Math.PI;
          const X = pick([1.5, 2.0, 2.3, 3.0, 4.0]);
          const Cmax = (3 * p * V * V) / (2 * w * X);
          return {
            type: "number",
            unit: "N·m",
            tolerance: 0.02,
            answer: round(Cmax, 1),
            prompt: `Une MAS couplée en étoile ($V = 230\\text{ V}$, $f = 50\\text{ Hz}$, $p = ${p}$ paires de pôles) a une réactance de fuite $X = ${X}\\,\\Omega$ (type Q23 E1 2026). Calculer son couple maximal $C_{\\max}$ en $\\text{N}\\cdot\\text{m}$ (arrondir à $0{,}1$).`,
            formulas: `$$C_{\\max} = \\frac{3\\,p\\,V^2}{2\\,\\omega\\,X}$$ avec $\\omega = 2\\pi f = 100\\pi \\approx 314{,}2\\text{ rad/s}$.`,
            hint: `Remplace $V = 230\\text{ V}$ (et non $400\\text{ V}$ !) et $\\omega = 100\\pi$.`,
            solution: `
              <strong>1. Expression :</strong> $C_{\\max} = \\frac{3\\,p\\,V^2}{2\\,\\omega\\,X}$.<br>
              <strong>2. AN :</strong> $C_{\\max} = \\frac{3\\times ${p}\\times 230^2}{2\\times 100\\pi \\times ${X}} \\approx \\mathbf{${round(Cmax, 1)}\\text{ N}\\cdot\\text{m}}$.`
          };
        }
        const p = pick([2, 3]);
        const V = 230;
        const w = 100 * Math.PI;
        const Cmax = pick([150, 220, 280, 350]);
        const L_mH = ((3 * p * V * V) / (2 * w * w * Cmax)) * 1000;
        return {
          type: "number",
          unit: "mH",
          tolerance: 0.02,
          answer: round(L_mH, 2),
          prompt: `Une MAS couplée en étoile ($V = 230\\text{ V}$, $f = 50\\text{ Hz}$, $p = ${p}$) développe un couple maximal $C_{\\max} = ${Cmax}\\text{ N}\\cdot\\text{m}$ (type Q24 E1 2026). En déduire l'inductance de fuite rotorique ramenée au stator $L$ en <strong>$\\text{mH}$</strong> (arrondir à $0{,}01$).`,
          formulas: `$$C_{\\max} = \\frac{3\\,p\\,V^2}{2\\,\\omega^2\\,L} \\implies L = \\frac{3\\,p\\,V^2}{2\\,\\omega^2\\,C_{\\max}} \\quad [\\text{H}]$$ (Multiplier par $1000$ pour passer en $\\text{mH}$.)`,
          hint: `Attention au carré sur $\\omega = 100\\pi$ (car $X = L\\omega$ donne $\\omega\\cdot X = \\omega^2 L$) !`,
          solution: `
            <strong>1. Expression :</strong> $L = \\frac{3\\,p\\,V^2}{2\\,\\omega^2\\,C_{\\max}}$.<br>
            <strong>2. AN :</strong> $L = \\frac{3\\times ${p}\\times 230^2}{2\\times (100\\pi)^2 \\times ${Cmax}} \\approx ${round(L_mH / 1000, 5)}\\text{ H} = \\mathbf{${round(L_mH, 2)}\\text{ mH}}$.`
        };
      }
    },

    {
      id: "elec_services",
      title: "5. Services S6 & Variateur",
      desc: "Facteur de marche S6-x%, déclassement thermique (E1 2026 Q15) et loi cubique variateur (E1 2025)",
      generate() {
        const mode = pick(["s6_pct", "s6_power", "var_cubic"]);
        if (mode === "s6_pct") {
          const tCharge = pick([180, 240, 300, 360, 420, 480]);
          const tCycleMin = pick([10, 12, 15, 20]);
          const tCycleSec = tCycleMin * 60;
          if (tCharge >= tCycleSec) return this.generate();
          const x = (tCharge / tCycleSec) * 100;
          return {
            type: "number",
            unit: "%",
            tolerance: 0.02,
            answer: round(x, 1),
            prompt: `Un moteur fonctionne en charge pendant $t_{\\text{charge}} = ${tCharge}\\text{ s}$ sur un cycle complet de $t_{\\text{cycle}} = ${tCycleMin}\\text{ min}$ (type Q15 E1 2026). Calculer le facteur de marche $x\\%$ du service S6-$x\\%$ (arrondir à $0{,}1$).`,
            formulas: `$$x\\% = \\frac{t_{\\text{charge}}}{t_{\\text{cycle}}}\\times 100$$ (Attention : mettre les deux durées dans la même unité !)`,
            hint: `Convertis d'abord $${tCycleMin}\\text{ min} = ${tCycleSec}\\text{ s}$, puis calcule le rapport.`,
            solution: `
              <strong>1. Conversion :</strong> $t_{\\text{cycle}} = ${tCycleMin}\\times 60 = ${tCycleSec}\\text{ s}$.<br>
              <strong>2. Calcul :</strong> $x\\% = \\frac{${tCharge}}{${tCycleSec}}\\times 100 \\approx \\mathbf{${round(x, 1)}\\,\\%}$ (service S6-${Math.round(x)} %).`
          };
        }
        if (mode === "s6_power") {
          const Pn = pick([7.5, 11, 13.5, 15, 18.5, 22]);
          const coef = pick([1.20, 1.30, 1.35, 1.40]);
          const Padm = Pn * coef;
          return {
            type: "number",
            unit: "kW",
            tolerance: 0.01,
            answer: round(Padm, 2),
            prompt: `Un moteur de puissance nominale $P_N = ${Pn}\\text{ kW}$ (en service continu S1) est exploité en service intermittent S6 où la courbe constructeur autorise $${Math.round(coef * 100)}\\,\\%$ de $P_N$. Quelle puissance admissible $P_{\\text{adm}}$ (en $\\text{kW}$) peut-il fournir ?`,
            formulas: `$$P_{\\text{adm}} = k_{S6} \\cdot P_N$$`,
            hint: `Multiplie $P_N = ${Pn}\\text{ kW}$ par $${coef}$.`,
            solution: `
              <strong>1. AN :</strong> $P_{\\text{adm}} = ${coef} \\times ${Pn} = \\mathbf{${round(Padm, 2)}\\text{ kW}}$.`
          };
        }
        const P1 = pick([10, 15, 20, 25]);
        const n1 = 1000;
        const n2 = pick([700, 750, 800, 850, 900]);
        const P2 = P1 * Math.pow(n2 / n1, 3);
        return {
          type: "number",
          unit: "kW",
          tolerance: 0.02,
          answer: round(P2, 2),
          prompt: `Un agitateur (profil quadratique $P \\propto n^3$, type Q23 E1 2025) absorbe $P_1 = ${P1}\\text{ kW}$ à $n_1 = ${n1}\\text{ tr/min}$. Un variateur abaisse sa vitesse à $n_2 = ${n2}\\text{ tr/min}$. Calculer la nouvelle puissance $P_2$ en $\\text{kW}$ (arrondir à $0{,}01$).`,
          formulas: `Loi cubique (pompe / ventilateur / agitateur) : $$P_2 = P_1\\cdot\\left(\\frac{n_2}{n_1}\\right)^3$$`,
          hint: `Élève le rapport de vitesse $(${n2}/${n1})$ au <strong>cube</strong> (puissance 3) !`,
          solution: `
            <strong>1. Loi cubique :</strong> $P_2 = ${P1}\\times\\left(\\frac{${n2}}{${n1}}\\right)^3$.<br>
            <strong>2. AN :</strong> $P_2 = ${P1}\\times ${round(Math.pow(n2 / n1, 3), 4)} \\approx \\mathbf{${round(P2, 2)}\\text{ kW}}$ (économie de $${round((1 - P2 / P1) * 100, 1)}\\,\\%$ !).`
        };
      }
    }
  ];
})();


/* ==========================================================================
   Générateurs Asservissement (window.AGREG_DRILLS.asserv)
   ========================================================================== */
(function () {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const round = (val, dec = 2) => Number(val.toFixed(dec));

  window.AGREG_DRILLS.asserv = [
    {
      id: "asserv_black",
      title: "1. Schémas-blocs & Formule de Black",
      desc: "Gain statique en boucle fermée K_BF, constante de temps τ_BF et erreur statique",
      generate() {
        const mode = pick(["ftbf_gain", "tau_bf", "err_stat"]);
        if (mode === "ftbf_gain") {
          const G = pick([2, 4, 5, 8, 10, 12]);
          const B = pick([0.2, 0.5, 1.0, 2.0]);
          const ftbf = G / (1 + G * B);
          return {
            type: "number",
            unit: "",
            tolerance: 0.02,
            answer: round(ftbf, 3),
            prompt: `Un asservissement (comparateur $+ / -$) possède une chaîne directe de gain statique $G = ${G}$ et une chaîne de retour (capteur) de gain $B = ${B}$. Calculer le gain statique en boucle fermée $\\text{FTBF} = S/E$ (arrondir à $0{,}001$).`,
            formulas: `Formule de Black : $$\\text{FTBF} = \\frac{G}{1 + G\\cdot B}$$`,
            hint: `Ne te trompe pas de signe au dénominateur : avec un comparateur soustractif ($+ / -$), c'est $1 \\mathbf{+} G\\cdot B$ !`,
            solution: `
              <strong>1. Formule de Black :</strong> $\\text{FTBF} = \\frac{G}{1 + G\\cdot B}$.<br>
              <strong>2. AN :</strong> $\\text{FTBF} = \\frac{${G}}{1 + ${G}\\times ${B}} = \\frac{${G}}{${round(1 + G * B, 2)}} \\approx \\mathbf{${round(ftbf, 3)}}$.`
          };
        }
        if (mode === "tau_bf") {
          const K = pick([1.5, 2, 2.5, 3]);
          const tau = pick([0.4, 0.6, 0.8, 1.0, 1.2, 2.0]);
          const Kp = pick([2, 3, 4, 5]);
          const tauBF = tau / (1 + Kp * K);
          return {
            type: "number",
            unit: "s",
            tolerance: 0.02,
            answer: round(tauBF, 3),
            prompt: `Un système du 1er ordre $H(p) = \\dfrac{${K}}{1 + ${tau}\\,p}$ est bouclé à retour unitaire ($B = 1$) avec un correcteur proportionnel $K_p = ${Kp}$. Calculer la nouvelle constante de temps $\\tau_{BF}$ en boucle fermée (en secondes, arrondir à $0{,}001$).`,
            formulas: `$$\\tau_{BF} = \\frac{\\tau}{1 + K_p\\cdot K}$$`,
            hint: `La boucle fermée accélère le 1er ordre en divisant sa constante de temps $\\tau$ par $(1 + K_{BO})$ !`,
            solution: `
              <strong>1. Gain BO :</strong> $K_{BO} = K_p\\cdot K = ${Kp}\\times ${K} = ${round(Kp * K, 2)}$.<br>
              <strong>2. Constante de temps BF :</strong> $\\tau_{BF} = \\frac{${tau}}{1 + ${round(Kp * K, 2)}} \\approx \\mathbf{${round(tauBF, 3)}\\text{ s}}$.`
          };
        }
        const Kbo = pick([4, 7, 9, 15, 19, 24]);
        const E0 = pick([10, 20, 50, 100]);
        const eps = E0 / (1 + Kbo);
        return {
          type: "number",
          unit: "",
          tolerance: 0.02,
          answer: round(eps, 2),
          prompt: `Une boucle fermée à retour unitaire possède une FTBO de classe 0 (sans intégrateur) de gain statique $K_{BO} = ${Kbo}$. Pour un échelon de consigne $E_0 = ${E0}$, calculer l'erreur statique $\\varepsilon_s = E_0 - s(\\infty)$ (arrondir à $0{,}01$).`,
          formulas: `En classe 0 (retour unitaire) : $$\\varepsilon_s = \\frac{E_0}{1 + K_{BO}}$$`,
          hint: `Divise la hauteur de l'échelon $E_0 = ${E0}$ par $(1 + K_{BO})$.`,
          solution: `
            <strong>1. Formule (classe 0) :</strong> $\\varepsilon_s = \\frac{E_0}{1 + K_{BO}}$.<br>
            <strong>2. AN :</strong> $\\varepsilon_s = \\frac{${E0}}{1 + ${Kbo}} = \\mathbf{${round(eps, 2)}}$ (soit $${round(100 / (1 + Kbo), 1)}\\,\\%$ d'erreur).`
        };
      }
    },

    {
      id: "asserv_temporel",
      title: "2. Performances temporelles (1er / 2nd ordre)",
      desc: "Dépassement D%, temps de réponse t5% = 3τ et pulsation propre ω₀ depuis Tp",
      generate() {
        const mode = pick(["overshoot", "t5_first", "w0_from_tp"]);
        if (mode === "overshoot") {
          const sinf = pick([20, 50, 80, 100, 200]);
          const dpct = pick([5, 8, 10, 12, 15, 20, 25]);
          const smax = round(sinf * (1 + dpct / 100), 1);
          return {
            type: "number",
            unit: "%",
            tolerance: 0.01,
            answer: dpct,
            prompt: `La réponse à un échelon d'un asservissement passe par un premier maximum $s_{\\max} = ${smax}$ avant de se stabiliser à $s_\\infty = ${sinf}$. Calculer le dépassement relatif $D\\%$ (en $\\%$).`,
            formulas: `$$D\\% = \\frac{s_{\\max} - s_\\infty}{s_\\infty} \\times 100$$`,
            hint: `Calcule l'écart au-dessus de la valeur finale ($s_{\\max} - s_\\infty$) puis divise par $s_\\infty$.`,
            solution: `
              <strong>1. Définition :</strong> $D\\% = \\frac{s_{\\max} - s_\\infty}{s_\\infty}\\times 100$.<br>
              <strong>2. AN :</strong> $D\\% = \\frac{${smax} - ${sinf}}{${sinf}}\\times 100 = \\mathbf{${dpct}\\,\\%}$.`
          };
        }
        if (mode === "t5_first") {
          const tau = pick([0.25, 0.4, 0.6, 0.8, 1.2, 1.5, 2.5]);
          const t5 = 3 * tau;
          return {
            type: "number",
            unit: "s",
            tolerance: 0.01,
            answer: round(t5, 2),
            prompt: `Un système thermique du 1er ordre soumis à un échelon atteint $63\\,\\%$ de sa valeur finale au bout de $t = ${tau}\\text{ s}$. Quel est son temps de réponse à $5\\,\\%$ ($t_{5\\%}$) en secondes ?`,
            formulas: `Pour un 1er ordre : $s(\\tau) = 0{,}63\\,s_\\infty$ et $$t_{5\\%} = 3\\,\\tau$$`,
            hint: `L'instant où l'on atteint $63\\,\\%$ est précisément la constante de temps $\\tau$ : multiplie par $3$ !`,
            solution: `
              <strong>1. Identification :</strong> $\\tau = ${tau}\\text{ s}$.<br>
              <strong>2. Temps de réponse :</strong> $t_{5\\%} = 3\\tau = 3 \\times ${tau} = \\mathbf{${round(t5, 2)}\\text{ s}}$.`
          };
        }
        const xi = pick([0.4, 0.5, 0.6]);
        const tpic = pick([0.8, 1.0, 1.2, 1.5, 2.0]);
        const Tp = 2 * tpic;
        const w0 = (2 * Math.PI) / (Tp * Math.sqrt(1 - xi * xi));
        return {
          type: "number",
          unit: "rad/s",
          tolerance: 0.02,
          answer: round(w0, 2),
          prompt: `Un système du 2nd ordre d'amortissement $\\xi = ${xi}$ atteint son <strong>premier pic</strong> à $t_{\\text{pic}} = ${tpic}\\text{ s}$. Calculer sa pulsation propre non amortie $\\omega_0$ en $\\text{rad}\\cdot\\text{s}^{-1}$ (arrondir à $0{,}01$).`,
          formulas: `$$T_p = 2\\,t_{\\text{pic}} \\qquad \\text{et} \\qquad T_p = \\frac{2\\pi}{\\omega_0\\sqrt{1-\\xi^2}} \\implies \\omega_0 = \\frac{2\\pi}{T_p\\sqrt{1-\\xi^2}}$$`,
          hint: `Attention : le 1er pic est à la <strong>demi</strong>-pseudo-période ($T_p = 2\\,t_{\\text{pic}} = ${Tp}\\text{ s}$) !`,
          solution: `
            <strong>1. Pseudo-période :</strong> $T_p = 2\\times ${tpic} = ${Tp}\\text{ s}$.<br>
            <strong>2. Pulsation propre :</strong> $\\omega_0 = \\frac{2\\pi}{${Tp}\\sqrt{1 - ${xi}^2}} \\approx \\mathbf{${round(w0, 2)}\\text{ rad}\\cdot\\text{s}^{-1}}$.`
        };
      }
    },

    {
      id: "asserv_can_codeur",
      title: "3. Codeurs, CAN & Shannon",
      desc: "Quantum q = U_PE / 2ⁿ, résolution capteur, codage binaire et fréquence d'échantillonnage",
      generate() {
        const mode = pick(["can_q", "shannon", "can_temp_res"]);
        if (mode === "can_q") {
          const n = pick([8, 10, 12]);
          const Upe = pick([3.3, 5, 10]);
          const q_mV = (Upe / Math.pow(2, n)) * 1000;
          return {
            type: "number",
            unit: "mV",
            tolerance: 0.02,
            answer: round(q_mV, 2),
            prompt: `Un convertisseur analogique-numérique (CAN) de résolution $n = ${n}\\text{ bits}$ fonctionne sur une plage pleine échelle $U_{\\text{PE}} = ${Upe}\\text{ V}$. Calculer son pas de quantification (quantum) $q$ en <strong>$\\text{mV}$</strong> (arrondir à $0{,}01$).`,
            formulas: `$$q = \\frac{U_{\\text{PE}}}{2^n} \\quad [\\text{V}]$$ (Multiplier par $1000$ pour obtenir des $\\text{mV}$.)`,
            hint: `Calcule $2^{${n}} = ${Math.pow(2, n)}$, divise $${Upe}$ par ce nombre, puis multiplie par $1000$ pour passer en $\\text{mV}$.`,
            solution: `
              <strong>1. Formule :</strong> $q = \\frac{U_{\\text{PE}}}{2^n}$.<br>
              <strong>2. AN :</strong> $q = \\frac{${Upe}}{${Math.pow(2, n)}} \\approx ${round(q_mV / 1000, 5)}\\text{ V} = \\mathbf{${round(q_mV, 2)}\\text{ mV}}$.`
          };
        }
        if (mode === "shannon") {
          const fmax = pick([15, 25, 40, 50, 100, 250]);
          const fmin = 2 * fmax;
          return {
            type: "number",
            unit: "Hz",
            tolerance: 0.01,
            answer: fmin,
            prompt: `Un capteur mesure un signal mécanique dont la bande passante utile s'étend jusqu'à $f_{\\max} = ${fmax}\\text{ Hz}$. Quelle est la fréquence d'échantillonnage <strong>minimale théorique</strong> $f_{\\text{ech,min}}$ imposée par le théorème de Shannon (en $\\text{Hz}$) ?`,
            formulas: `Théorème de Shannon : $$f_{\\text{ech}} > 2\\cdot f_{\\max}$$`,
            hint: `Il faut au minimum 2 échantillons par période de la plus haute fréquence !`,
            solution: `
              <strong>1. Critère de Shannon :</strong> $f_{\\text{ech,min}} = 2\\,f_{\\max} = 2\\times ${fmax} = \\mathbf{${fmin}\\text{ Hz}}$.`
          };
        }
        const n = pick([8, 10, 12]);
        const range = pick([50, 100, 200, 500]);
        const res = range / Math.pow(2, n);
        return {
          type: "number",
          unit: "°C",
          tolerance: 0.02,
          answer: round(res, 3),
          prompt: `Un capteur de température couvre l'étendue de mesure $0\\text{ à }${range}\\,^\\circ\\text{C}$ (signal adapté à la pleine échelle d'un CAN $${n}\\text{ bits}$). Quelle est la résolution en température $\\Delta T_{\\min}$ en $^\\circ\\text{C}$ (arrondir à $0{,}001$) ?`,
          formulas: `$$\\Delta T_{\\min} = \\frac{\\text{Étendue de mesure}}{2^n}$$`,
          hint: `Divise la plage totale ($${range}\\,^\\circ\\text{C}$) par le nombre de niveaux $2^{${n}} = ${Math.pow(2, n)}$.`,
          solution: `
            <strong>1. Expression :</strong> $\\Delta T_{\\min} = \\frac{${range}}{2^{${n}}}$.<br>
            <strong>2. AN :</strong> $\\Delta T_{\\min} = \\frac{${range}}{${Math.pow(2, n)}} \\approx \\mathbf{${round(res, 3)}\\,^\\circ\\text{C}}$.`
        };
      }
    },

    {
      id: "asserv_bode",
      title: "4. Diagramme de Bode & Marges",
      desc: "Conversion gain ↔ dB (20 log₁₀), pulsation de cassure ωc = 1/τ et marge de phase Mφ",
      generate() {
        const mode = pick(["gain_to_db", "wc_tau", "phase_margin"]);
        if (mode === "gain_to_db") {
          const K = pick([0.1, 0.5, 2, 4, 5, 10, 20, 50, 100]);
          const db = 20 * Math.log10(K);
          return {
            type: "number",
            unit: "dB",
            tolerance: 0.02,
            answer: round(db, 1),
            prompt: `Dans un diagramme de Bode, un bloc possède un gain statique $|H| = ${K}$. Calculer le gain correspondant $G_{\\text{dB}}$ en décibels (arrondir à $0{,}1$).`,
            formulas: `$$G_{\\text{dB}} = 20\\cdot\\log_{10}|H|$$ (Attention : $20\\log_{10}$ en Bode, jamais $10\\log_{10}$ !)`,
            hint: `Utilise la touche <code>LOG</code> ($\\log_{10}$) et multiplie par $20$. Repères : $\\times 2 \\to +6\\text{ dB}$, $\\times 10 \\to +20\\text{ dB}$.`,
            solution: `
              <strong>1. Formule :</strong> $G_{\\text{dB}} = 20\\log_{10}(${K})$.<br>
              <strong>2. AN :</strong> $G_{\\text{dB}} \\approx \\mathbf{${round(db, 1)}\\text{ dB}}$.`
          };
        }
        if (mode === "wc_tau") {
          const tau = pick([0.02, 0.05, 0.1, 0.2, 0.25, 0.5]);
          const wc = 1 / tau;
          return {
            type: "number",
            unit: "rad/s",
            tolerance: 0.01,
            answer: round(wc, 1),
            prompt: `Un filtre du 1er ordre a pour fonction de transfert $H(p) = \\dfrac{4}{1 + ${tau}\\,p}$. Quelle est sa pulsation de cassure (coupure à $-3\\text{ dB}$) $\\omega_c$ en $\\text{rad}\\cdot\\text{s}^{-1}$ ?`,
            formulas: `Pour $H(p) = \\dfrac{K}{1 + \\tau p}$ : $$\\omega_c = \\frac{1}{\\tau}$$`,
            hint: `La pulsation de cassure est simplement l'inverse de la constante de temps $\\tau$ !`,
            solution: `
              <strong>1. Formule :</strong> $\\omega_c = \\frac{1}{\\tau}$.<br>
              <strong>2. AN :</strong> $\\omega_c = \\frac{1}{${tau}} = \\mathbf{${round(wc, 1)}\\text{ rad}\\cdot\\text{s}^{-1}}$.`
          };
        }
        const phi = pick([-115, -125, -135, -142, -155, -168]);
        const Mphi = 180 + phi;
        return {
          type: "number",
          unit: "°",
          tolerance: 0.01,
          answer: Mphi,
          prompt: `Sur le diagramme de Bode d'une FTBO, à la pulsation de coupure à $0\\text{ dB}$ ($\\omega_{0\\text{dB}}$), on relève la phase $\\varphi(\\omega_{0\\text{dB}}) = ${phi}^\\circ$. Calculer la marge de phase $M_\\varphi$ en degrés.`,
          formulas: `$$M_\\varphi = 180^\\circ + \\varphi(\\omega_{0\\text{dB}})$$ (Système confortable si $M_\\varphi \\ge 45^\\circ$.)`,
          hint: `C'est la distance en degrés entre la phase mesurée (${phi}°) et la ligne critique $-180^\\circ$.`,
          solution: `
            <strong>1. Définition :</strong> $M_\\varphi = 180^\\circ + (${phi}^\\circ) = \\mathbf{${Mphi}^\\circ}$.<br>
            <strong>2. Conclusion :</strong> ${Mphi >= 45 ? "Marge $\\ge 45^\\circ$ : système stable et bien amorti." : "Marge $< 45^\\circ$ : système stable mais oscillant (peu amorti)."}`
        };
      }
    },

    {
      id: "asserv_pid",
      title: "5. Choix & Réglage PID",
      desc: "Calcul de Kp pour une précision imposée et diagnostic correcteur P / PI / PID",
      generate() {
        const mode = pick(["kp_for_err", "pid_diag"]);
        if (mode === "kp_for_err") {
          const K = pick([0.5, 1, 2, 4]);
          const errPct = pick([2, 4, 5, 10]);
          const Kp = (100 / errPct - 1) / K;
          return {
            type: "number",
            unit: "",
            tolerance: 0.02,
            answer: round(Kp, 2),
            prompt: `Un procédé de classe 0 a un gain statique $K = ${K}$. On le boucle à retour unitaire avec un correcteur proportionnel $K_p$. Quelle valeur minimale de $K_p$ assure une erreur statique $\\varepsilon_s \\le ${errPct}\\,\\%$ sur un échelon (arrondir à $0{,}01$) ?`,
            formulas: `$$\\varepsilon_s(\\%) = \\frac{100}{1 + K_p\\cdot K} \\le ${errPct} \\implies K_p \\ge \\frac{\\dfrac{100}{${errPct}} - 1}{K}$$`,
            hint: `Pose $\\frac{1}{1 + K_p\\cdot ${K}} = ${errPct / 100}$ et isole $K_p$.`,
            solution: `
              <strong>1. Condition :</strong> $1 + ${K}\\,K_p \\ge \\frac{100}{${errPct}} = ${round(100 / errPct, 2)}$.<br>
              <strong>2. AN :</strong> $K_p \\ge \\frac{${round(100 / errPct - 1, 2)}}{${K}} = \\mathbf{${round(Kp, 2)}}$.`
          };
        }
        const cases = [
          {
            prompt: `Un asservissement de vitesse avec correcteur P est stable et rapide, mais conserve une erreur statique de $8\\,\\%$ face à une consigne constante. Quel correcteur doit-on choisir pour annuler cette erreur ?`,
            choices: [
              `Un correcteur <strong>PI</strong> (l'action Intégrale annule $\\varepsilon_s$)`,
              `Un correcteur <strong>PD</strong> (l'action Dérivée annule $\\varepsilon_s$)`,
              `Diminuer le gain $K_p$`,
              `Supprimer le capteur de retour`
            ],
            correctIndex: 0,
            solution: `Seule l'action <strong>Intégrale (I)</strong> ajoute un intégrateur $1/p$ dans la FTBO (classe $\\ge 1$) et annule rigoureusement l'erreur statique sur un échelon.`
          },
          {
            prompt: `Un asservissement avec correcteur PI a une erreur statique nulle, mais présente un dépassement trop important ($D\\% = 32\\,\\%$) et met trop de temps à s'amortir. Quelle action ajouter pour améliorer la stabilité et réduire $D\\%$ ?`,
            choices: [
              `Ajouter une action <strong>Dérivée (D)</strong> (passer en PID) ou réduire $K_p / K_i$`,
              `Augmenter fortement l'action Intégrale $K_i$`,
              `Augmenter fortement le gain proportionnel $K_p$`,
              `Ajouter un second intégrateur $1/p^2$`
            ],
            correctIndex: 0,
            solution: `L'action <strong>Dérivée (D)</strong> apporte de l'avance de phase, freine les variations rapides et réduit efficacement le dépassement $D\\%$.`
          }
        ];
        const q = pick(cases);
        return {
          type: "mcq",
          prompt: q.prompt,
          choices: q.choices,
          correctIndex: q.correctIndex,
          formulas: `• <strong>P</strong> : rapidité ↑, $\\varepsilon_s$ ↓, stabilité ↓<br>• <strong>I</strong> : $\\varepsilon_s = 0$, stabilité ↓<br>• <strong>D</strong> : stabilité ↑ ($D\\%$ ↓), sensible au bruit.`,
          hint: `Rappelle-toi : I = précision (passé), D = amortissement/stabilité (futur), P = rapidité (présent).`,
          solution: q.solution
        };
      }
    }
  ];
})();


/* ==========================================================================
   Générateurs Info & Python (window.AGREG_DRILLS.info)
   ========================================================================== */
(function () {
  const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const round = (val, dec = 2) => Number(val.toFixed(dec));

  window.AGREG_DRILLS.info = [
    {
      id: "info_python_trace",
      title: "1. Exécution Python & Listes",
      desc: "Slicing L[a:b], boucles for/range, division entière // et modulo %",
      generate() {
        const mode = pick(["sum_range", "slice_val", "div_mod"]);
        if (mode === "sum_range") {
          const a = pick([1, 2, 3]);
          const b = a + pick([3, 4, 5]);
          let s = 0;
          const vals = [];
          for (let i = a; i < b; i++) { s += i; vals.push(i); }
          return {
            type: "number",
            unit: "",
            tolerance: 0.001,
            answer: s,
            prompt: `Que vaut la variable <code>s</code> après l'exécution de ce script Python ?<br><pre style="margin:8px 0 0;padding:8px 10px;background:var(--surface);border-radius:6px;border:1px solid var(--border);font-size:0.88rem;"><code>s = 0\nfor i in range(${a}, ${b}):\n    s = s + i</code></pre>`,
            formulas: `<code>range(a, b)</code> parcourt les entiers de <code>a</code> inclus jusqu'à <code>b - 1</code> (borne <code>b</code> <strong>exclue</strong> !).`,
            hint: `Liste d'abord les valeurs prises par <code>i</code> : de ${a} à ${b - 1}, puis additionne-les.`,
            solution: `
              <strong>1. Valeurs de <code>i</code> :</strong> <code>${vals.join(", ")}</code> (${b} exclu).<br>
              <strong>2. Somme :</strong> $${vals.join(" + ")} = \\mathbf{${s}}$.`
          };
        }
        if (mode === "slice_val") {
          const L = [randInt(2, 9), randInt(10, 19), randInt(20, 29), randInt(30, 39), randInt(40, 49), randInt(50, 59)];
          const idx = pick([0, 1, 2, 3, -1, -2]);
          const ans = idx >= 0 ? L[idx] : L[L.length + idx];
          return {
            type: "number",
            unit: "",
            tolerance: 0.001,
            answer: ans,
            prompt: `On définit la liste <code>L = [${L.join(", ")}]</code>. Quelle valeur renvoie l'expression Python <code>L[${idx}]</code> ?`,
            formulas: `Indexation Python : le 1er élément est <code>L[0]</code> ; les indices négatifs partent de la fin (<code>L[-1]</code> = dernier élément, <code>L[-2]</code> = avant-dernier).`,
            hint: idx >= 0 ? `Compte en partant de <strong>0</strong> depuis la gauche !` : `Compte depuis la <strong>droite</strong> en partant de -1 !`,
            solution: `Dans <code>L = [${L.join(", ")}]</code>, l'indice <code>${idx}</code> correspond à <strong><code>${ans}</code></strong>.`
          };
        }
        const a = randInt(19, 55);
        const b = pick([4, 5, 6, 7, 8]);
        const askMod = pick([true, false]);
        const ans = askMod ? (a % b) : Math.floor(a / b);
        const op = askMod ? "%" : "//";
        return {
          type: "number",
          unit: "",
          tolerance: 0.001,
          answer: ans,
          prompt: `Que renvoie l'opération Python <code>${a} ${op} ${b}</code> ?`,
          formulas: `Division euclidienne $a = q \\cdot b + r$ : <code>a // b</code> renvoie le <strong>quotient entier $q$</strong> ; <code>a % b</code> renvoie le <strong>reste $r$</strong>.`,
          hint: `Pose la division euclidienne de ${a} par ${b} : ${a} = ${Math.floor(a / b)} × ${b} + ${a % b}.`,
          solution: `$${a} = ${Math.floor(a / b)} \\times ${b} + ${a % b}$, donc <code>${a} ${op} ${b}</code> $= \\mathbf{${ans}}$.`
        };
      }
    },

    {
      id: "info_matplotlib",
      title: "2. Pandas, NumPy & Matplotlib",
      desc: "Compléter un script d'exploitation de mesures (Q30–Q31 E1 2026)",
      generate() {
        const items = [
          {
            prompt: `On veut tracer 2 courbes empilées verticalement (vitesse en haut, accélération en bas) avec Matplotlib. Quelle instruction active le <strong>graphique du haut</strong> ?`,
            choices: [
              `<code>plt.subplot(2, 1, 1)</code>`,
              `<code>plt.subplot(1, 2, 1)</code>`,
              `<code>plt.subplot(2, 1, 2)</code>`,
              `<code>plt.plot(2, 1, 1)</code>`
            ],
            correctIndex: 0,
            formulas: `<code>plt.subplot(nb_lignes, nb_colonnes, numero)</code> (numérotation à partir de 1).`,
            solution: `2 graphiques empilés verticalement = <strong>2 lignes, 1 colonne</strong> ; celui du haut est le n°1 $\\implies$ <code>plt.subplot(2, 1, 1)</code>.`
          },
          {
            prompt: `On a écrit <code>plt.plot(t, v, label="Vitesse")</code> mais la légende ne s'affiche pas sur la figure. Quelle instruction manque-t-il avant <code>plt.show()</code> ?`,
            choices: [
              `<code>plt.legend()</code>`,
              `<code>plt.label()</code>`,
              `<code>plt.title("Vitesse")</code>`,
              `<code>plt.grid()</code>`
            ],
            correctIndex: 0,
            formulas: `Le paramètre <code>label="..."</code> définit le texte, mais seul <code>plt.legend()</code> l'affiche dans un encadré !`,
            solution: `Il faut appeler <strong><code>plt.legend()</code></strong> pour afficher les labels définis dans <code>plt.plot</code>.`
          },
          {
            prompt: `On a importé un fichier Excel dans <code>df = pd.read_excel("essais.xlsx")</code>. Comment extraire la colonne intitulée <code>"Couple"</code> en tableau NumPy ?`,
            choices: [
              `<code>df["Couple"].to_numpy()</code>`,
              `<code>df.read("Couple")</code>`,
              `<code>pd.column(df, "Couple")</code>`,
              `<code>df(Couple)</code>`
            ],
            correctIndex: 0,
            formulas: `Extraction d'une colonne d'un DataFrame Pandas : <code>df["NomColonne"]</code> (conversion NumPy : <code>.to_numpy()</code> ou <code>np.array(...)</code>).`,
            solution: `On accède à une colonne d'un DataFrame avec des crochets et des guillemets : <strong><code>df["Couple"].to_numpy()</code></strong>.`
          },
          {
            prompt: `Quelle commande NumPy crée un tableau de <strong>100 points</strong> régulièrement espacés entre $t = 0\\text{ s}$ et $t = 5\\text{ s}$ inclus ?`,
            choices: [
              `<code>np.linspace(0, 5, 100)</code>`,
              `<code>np.arange(0, 5, 100)</code>`,
              `<code>range(0, 5, 100)</code>`,
              `<code>np.zeros(0, 5, 100)</code>`
            ],
            correctIndex: 0,
            formulas: `<code>np.linspace(debut, fin, nb_points)</code> &nbsp;|&nbsp; <code>np.arange(debut, fin, pas)</code>.`,
            solution: `<code>np.linspace(0, 5, 100)</code> génère exactement 100 points de 0 à 5 inclus.`
          }
        ];
        const q = pick(items);
        return {
          type: "mcq",
          prompt: q.prompt,
          choices: q.choices,
          correctIndex: q.correctIndex,
          formulas: q.formulas,
          hint: `Rappelle-toi les conventions exactes de <code>pandas</code>, <code>numpy</code> et <code>matplotlib.pyplot</code>.`,
          solution: q.solution
        };
      }
    },

    {
      id: "info_dicho_euler",
      title: "3. Dichotomie & Méthode d'Euler",
      desc: "Nombre d'itérations de dichotomie (E1 2025) et pas d'intégration d'Euler explicite",
      generate() {
        const mode = pick(["dicho_iter", "euler_step", "euler_stab"]);
        if (mode === "dicho_iter") {
          const L0 = pick([1, 2, 4, 10, 20]);
          const eps = pick([0.1, 0.05, 0.01, 0.001]);
          const k = Math.ceil(Math.log(L0 / eps) / Math.log(2));
          return {
            type: "number",
            unit: "itérations",
            tolerance: 0.001,
            answer: k,
            prompt: `On recherche une racine par dichotomie sur un intervalle initial de largeur $b_0 - a_0 = ${L0}$ avec une précision finale $\\varepsilon = ${eps}$ (type E1 2025). Quel est le <strong>nombre entier minimal d'itérations</strong> $k$ nécessaire pour garantir $b_k - a_k \\le \\varepsilon$ ?`,
            formulas: `$$\\frac{b_0 - a_0}{2^k} \\le \\varepsilon \\iff 2^k \\ge \\frac{b_0 - a_0}{\\varepsilon} \\iff k = \\left\\lceil \\frac{\\ln((b_0-a_0)/\\varepsilon)}{\\ln 2} \\right\\rceil$$`,
            hint: `Calcule le rapport $L_0 / \\varepsilon = ${round(L0 / eps, 1)}$, puis cherche la première puissance de 2 supérieure ou égale à ce nombre.`,
            solution: `
              <strong>1. Condition :</strong> $2^k \\ge \\frac{${L0}}{${eps}} = ${round(L0 / eps, 1)}$.<br>
              <strong>2. Calcul :</strong> $\\frac{\\ln(${round(L0 / eps, 1)})}{\\ln 2} \\approx ${round(Math.log(L0 / eps) / Math.log(2), 2)} \\implies \\mathbf{k = ${k}\\text{ itérations}}$ ($2^{${k}} = ${Math.pow(2, k)}$).`
          };
        }
        if (mode === "euler_step") {
          const tau = pick([0.5, 1.0, 2.0]);
          const K = pick([1, 2, 5]);
          const E0 = pick([10, 20]);
          const y0 = pick([0, 4, 5]);
          const h = pick([0.1, 0.2, 0.25]);
          const dy = (K * E0 - y0) / tau;
          const y1 = y0 + h * dy;
          return {
            type: "number",
            unit: "",
            tolerance: 0.02,
            answer: round(y1, 2),
            prompt: `On résout par la méthode d'Euler explicite l'équation du 1er ordre $${tau}\\,y'(t) + y(t) = ${K * E0}$ avec $y(0) = ${y0}$ et un pas de temps $h = ${h}\\text{ s}$. Calculer la valeur $y_1$ (à $t = ${h}\\text{ s}$, arrondir à $0{,}01$).`,
            formulas: `$$y'(t) = \\frac{${K * E0} - y(t)}{${tau}} \\qquad ; \\qquad y_{k+1} = y_k + h\\cdot y'(t_k)$$`,
            hint: `Calcule d'abord la pente $y'(0) = (${K * E0} - ${y0}) / ${tau} = ${round(dy, 2)}$, puis ajoute $h \\times y'(0)$ à $y_0$.`,
            solution: `
              <strong>1. Pente en $t=0$ :</strong> $y'(0) = \\frac{${K * E0} - ${y0}}{${tau}} = ${round(dy, 2)}$.<br>
              <strong>2. Étape Euler :</strong> $y_1 = ${y0} + ${h}\\times ${round(dy, 2)} = \\mathbf{${round(y1, 2)}}$.`
          };
        }
        const tau = pick([0.4, 0.8, 1.5, 2.5]);
        const hmax = 2 * tau;
        return {
          type: "number",
          unit: "s",
          tolerance: 0.01,
          answer: round(hmax, 2),
          prompt: `Pour intégrer un système du 1er ordre de constante de temps $\\tau = ${tau}\\text{ s}$ par la méthode d'Euler explicite, quel est le pas de temps maximal théorique $h_{\\max}$ au-delà duquel la méthode devient <strong>instable</strong> (en secondes) ?`,
          formulas: `Condition de stabilité d'Euler explicite pour un 1er ordre : $$h < 2\\,\\tau$$ (En pratique pour une bonne précision, on choisit $h \\le \\tau / 10$.)`,
          hint: `La limite théorique de stabilité vaut simplement $2\\tau$.`,
          solution: `La limite de stabilité est $h_{\\max} = 2\\tau = 2 \\times ${tau} = \\mathbf{${round(hmax, 2)}\\text{ s}}$.`
        };
      }
    },

    {
      id: "info_fir",
      title: "4. Filtrage numérique FIR",
      desc: "Calcul de sortie d'une moyenne glissante et retard de phase (N-1)/2 · Te (E1 2026)",
      generate() {
        const mode = pick(["fir_val", "fir_delay"]);
        if (mode === "fir_val") {
          const x = [randInt(5, 15), randInt(5, 15), randInt(5, 15), randInt(5, 15), randInt(5, 15), randInt(5, 15)];
          const N = pick([3, 4]);
          const n = pick([3, 4, 5]);
          let s = 0;
          const terms = [];
          for (let k = 0; k < N; k++) { s += x[n - k]; terms.push(x[n - k]); }
          const ans = s / N;
          return {
            type: "number",
            unit: "",
            tolerance: 0.02,
            answer: round(ans, 2),
            prompt: `Soit la liste de mesures <code>x = [${x.join(", ")}]</code>. On applique un filtre FIR moyenne glissante de taille $N = ${N}$. Calculer la valeur filtrée $y[${n}]$ (arrondir à $0{,}01$).`,
            formulas: `$$y[n] = \\frac{1}{N}\\sum_{k=0}^{N-1} x[n-k]$$`,
            hint: `Fais la moyenne des $${N}$ valeurs allant de l'indice <code>${n - N + 1}</code> à l'indice <code>${n}</code> inclus.`,
            solution: `
              <strong>1. Fenêtre active :</strong> <code>${terms.reverse().join(", ")}</code>.<br>
              <strong>2. Moyenne :</strong> $y[${n}] = \\frac{${s}}{${N}} \\approx \\mathbf{${round(ans, 2)}}$.`
          };
        }
        const fe = pick([50, 100, 200, 500]);
        const N = pick([5, 9, 11, 21, 51]);
        const delay_ms = (((N - 1) / 2) / fe) * 1000;
        return {
          type: "number",
          unit: "ms",
          tolerance: 0.02,
          answer: round(delay_ms, 1),
          prompt: `Un signal échantillonné à $f_e = ${fe}\\text{ Hz}$ est filtré par une moyenne glissante symétrique sur $N = ${N}$ points (type E1 2026). Calculer le retard temporel $\\Delta t$ introduit par ce filtre en <strong>millisecondes ($\text{ms}$)</strong> (arrondir à $0{,}1$).`,
          formulas: `$$T_e = \\frac{1}{f_e} \\qquad ; \\qquad \\Delta t = \\frac{N - 1}{2}\\cdot T_e$$`,
          hint: `Le retard en échantillons vaut $(${N} - 1)/2 = ${(N - 1) / 2}$. Multiplie par $T_e = 1000 / ${fe}\\text{ ms}$.`,
          solution: `
            <strong>1. Période d'échantillonnage :</strong> $T_e = \\frac{1}{${fe}} = ${round(1000 / fe, 2)}\\text{ ms}$.<br>
            <strong>2. Retard :</strong> $\\Delta t = \\frac{${N} - 1}{2} \\times ${round(1000 / fe, 2)} = \\mathbf{${round(delay_ms, 1)}\\text{ ms}}$.`
        };
      }
    },

    {
      id: "info_codage",
      title: "5. Binaire, Hexa & Complément à 2",
      desc: "Conversions binaire ↔ hexa ↔ décimal et lecture d'entiers signés sur 8 bits",
      generate() {
        const mode = pick(["hex_to_dec", "bin_to_dec", "c2_decode"]);
        if (mode === "hex_to_dec") {
          const val = randInt(18, 250);
          const hexStr = val.toString(16).toUpperCase().padStart(2, "0");
          const hi = Math.floor(val / 16);
          const lo = val % 16;
          return {
            type: "number",
            unit: "(base 10)",
            tolerance: 0.001,
            answer: val,
            prompt: `Convertir l'octet hexadécimal non signé <code>0x${hexStr}</code> en décimal (base 10).`,
            formulas: `<code>0xXY</code> $= X \\times 16 + Y$ avec <code>A=10, B=11, C=12, D=13, E=14, F=15</code>.`,
            hint: `Le chiffre de gauche vaut $${hi}$ (poids $16$) et celui de droite vaut $${lo}$ (poids $1$).`,
            solution: `<code>0x${hexStr}</code> $= ${hi} \\times 16 + ${lo} = ${hi * 16} + ${lo} = \\mathbf{${val}}$.`
          };
        }
        if (mode === "bin_to_dec") {
          const val = randInt(13, 195);
          const binStr = val.toString(2).padStart(8, "0");
          const pretty = binStr.slice(0, 4) + " " + binStr.slice(4);
          return {
            type: "number",
            unit: "(base 10)",
            tolerance: 0.001,
            answer: val,
            prompt: `Convertir le mot binaire non signé <code>${pretty}</code> en décimal (base 10).`,
            formulas: `Poids des 8 bits de gauche à droite : <strong>128 • 64 • 32 • 16 • 8 • 4 • 2 • 1</strong>.`,
            hint: `Additionne les puissances de 2 correspondant aux bits qui valent 1.`,
            solution: `<code>${pretty}</code> $= \\mathbf{${val}}_{10}$ (soit <code>0x${val.toString(16).toUpperCase().padStart(2, "0")}</code>).`
          };
        }
        const neg = -randInt(2, 115);
        const uval = 256 + neg;
        const binStr = uval.toString(2).padStart(8, "0");
        const pretty = binStr.slice(0, 4) + " " + binStr.slice(4);
        return {
          type: "number",
          unit: "(signé)",
          tolerance: 0.001,
          answer: neg,
          prompt: `Un octet code un entier <strong>signé en Complément à 2 sur 8 bits</strong> : <code>${pretty}</code> (soit <code>0x${uval.toString(16).toUpperCase()}</code>). Quelle valeur décimale signée représente-t-il (ne pas oublier le signe <code>-</code>) ?`,
          formulas: `En Complément à 2 sur 8 bits, si le bit de gauche vaut $1$, la valeur vaut : $$v_{\\text{signé}} = v_{\\text{non signé}} - 256$$`,
          hint: `Calcule la valeur non signée ($${uval}$) puis retranche $2^8 = 256$ !`,
          solution: `
            <strong>1. Valeur non signée :</strong> <code>0x${uval.toString(16).toUpperCase()}</code> $= ${uval}$.<br>
            <strong>2. Valeur signée (C2 sur 8 bits) :</strong> ${uval} - 256 = \\mathbf{${neg}}$.`
        };
      }
    }
  ];
})();


/* ==========================================================================
   Générateurs Construction & RDM (window.AGREG_DRILLS.construction)
   ========================================================================== */
(function () {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const round = (val, dec = 2) => Number(val.toFixed(dec));

  window.AGREG_DRILLS.construction = [
    {
      id: "const_elu_ddc",
      title: "1. Combinaisons ELU/ELS & DDC",
      desc: "Combinaison ELU (1,35G + 1,5Q), poids propre dalle et descente sur poutre",
      generate() {
        const mode = pick(["elu_simple", "ddc_poutre", "elu_2var"]);
        if (mode === "elu_simple") {
          const G = pick([12, 16, 20, 24, 28, 35]);
          const Q = pick([6, 8, 10, 12, 15, 20]);
          const pu = 1.35 * G + 1.5 * Q;
          return {
            type: "number",
            unit: "kN/m",
            tolerance: 0.01,
            answer: round(pu, 2),
            prompt: `Une poutre de plancher supporte une charge permanente $G = ${G}\\text{ kN/m}$ et une charge d'exploitation $Q = ${Q}\\text{ kN/m}$. Calculer la charge linéique de calcul à l'<strong>ELU</strong> (en $\\text{kN/m}$).`,
            formulas: `Combinaison fondamentale ELU (EC0) : $$p_u = 1{,}35\\,G + 1{,}5\\,Q$$`,
            hint: `Multiplie $G$ par $1{,}35$ et $Q$ par $1{,}50$, puis additionne.`,
            solution: `
              <strong>1. Combinaison ELU :</strong> $p_u = 1{,}35\\,G + 1{,}5\\,Q$.<br>
              <strong>2. AN :</strong> $p_u = 1{,}35\\times ${G} + 1{,}5\\times ${Q} = ${round(1.35 * G, 2)} + ${round(1.5 * Q, 2)} = \\mathbf{${round(pu, 2)}\\text{ kN/m}}$.`
          };
        }
        if (mode === "ddc_poutre") {
          const e_cm = pick([16, 18, 20, 22, 24, 25]);
          const grev = pick([0.8, 1.0, 1.2, 1.5]);
          const b = pick([3.0, 3.5, 4.0, 4.5, 5.0]);
          const gp = pick([2.0, 2.5, 3.0, 4.0]);
          const gDalle = (e_cm / 100) * 25 + grev;
          const G = gDalle * b + gp;
          return {
            type: "number",
            unit: "kN/m",
            tolerance: 0.02,
            answer: round(G, 2),
            prompt: `Une dalle béton armé d'épaisseur $e = ${e_cm}\\text{ cm}$ ($\\gamma = 25\\text{ kN/m}^3$) + revêtement $g_{\\text{rev}} = ${grev}\\text{ kN/m}^2$ s'appuie sur des poutres espacées d'entraxe $b = ${b}\\text{ m}$ (poids propre poutre $g_p = ${gp}\\text{ kN/m}$). Calculer la charge permanente linéique totale $G$ sur une poutre (en $\\text{kN/m}$, arrondir à $0{,}01$).`,
            formulas: `$$g_{\\text{dalle}} = e\\cdot\\gamma + g_{\\text{rev}} \\quad [\\text{kN/m}^2] \\qquad ; \\qquad G = g_{\\text{dalle}}\\cdot b + g_p \\quad [\\text{kN/m}]$$`,
            hint: `Convertis d'abord $e$ en mètres ($${e_cm / 100}\\text{ m}$), calcule $g_{\\text{dalle}}$, multiplie par $b = ${b}\\text{ m}$, puis ajoute $g_p$.`,
            solution: `
              <strong>1. Dalle :</strong> $g_{\\text{dalle}} = ${e_cm / 100}\\times 25 + ${grev} = ${round(gDalle, 2)}\\text{ kN/m}^2$.<br>
              <strong>2. Poutre :</strong> $G = ${round(gDalle, 2)}\\times ${b} + ${gp} = \\mathbf{${round(G, 2)}\\text{ kN/m}}$.`
          };
        }
        const G = pick([10, 15, 20]);
        const Q1 = pick([8, 10, 12]);
        const Q2 = pick([4, 6, 8]);
        const psi0 = pick([0.5, 0.6, 0.7]);
        const pu = 1.35 * G + 1.5 * Q1 + 1.5 * psi0 * Q2;
        return {
          type: "number",
          unit: "kN/m",
          tolerance: 0.02,
          answer: round(pu, 2),
          prompt: `Une toiture supporte $G = ${G}\\text{ kN/m}$, une action variable de base $Q_1 = ${Q1}\\text{ kN/m}$ et une action variable d'accompagnement $Q_2 = ${Q2}\\text{ kN/m}$ ($\\psi_0 = ${psi0}$). Calculer la charge ELU (en $\\text{kN/m}$, arrondir à $0{,}01$).`,
          formulas: `$$p_u = 1{,}35\\,G + 1{,}5\\,Q_1 + 1{,}5\\,\\psi_0\\,Q_2$$`,
          hint: `N'oublie pas le facteur $\\psi_0 = ${psi0}$ sur la 2e action variable $Q_2$ !`,
          solution: `
            <strong>1. Combinaison ELU :</strong> $p_u = 1{,}35\\times ${G} + 1{,}5\\times ${Q1} + 1{,}5\\times ${psi0}\\times ${Q2}$.<br>
            <strong>2. AN :</strong> $p_u = ${round(1.35 * G, 2)} + ${round(1.5 * Q1, 2)} + ${round(1.5 * psi0 * Q2, 2)} = \\mathbf{${round(pu, 2)}\\text{ kN/m}}$.`
        };
      }
    },

    {
      id: "const_nvm",
      title: "2. Diagrammes V(x) & Mf(x)",
      desc: "Moments maximaux poutre sur 2 appuis (qL²/8, FL/4) et console (qL²/2, FL)",
      generate() {
        const mode = pick(["beam_q", "beam_superpos", "cantilever_q"]);
        if (mode === "beam_q") {
          const L = pick([4, 5, 6, 8, 10, 12]);
          const q = pick([10, 15, 20, 25, 30, 40]);
          const M = (q * L * L) / 8;
          return {
            type: "number",
            unit: "kN·m",
            tolerance: 0.01,
            answer: round(M, 2),
            prompt: `Une poutre sur 2 appuis simples de portée $L = ${L}\\text{ m}$ supporte une charge uniformément répartie $q = ${q}\\text{ kN/m}$. Calculer le moment fléchissant maximal $M_{f,\\max}$ à mi-portée (en $\\text{kN}\\cdot\\text{m}$).`,
            formulas: `Poutre sur 2 appuis, charge répartie $q$ : $$M_{f,\\max} = \\frac{q\\,L^2}{8}$$`,
            hint: `N'oublie pas le carré sur la portée $L$ et la division par $8$ !`,
            solution: `
              <strong>1. Formulaire :</strong> $M_{f,\\max} = \\frac{qL^2}{8}$.<br>
              <strong>2. AN :</strong> $M_{f,\\max} = \\frac{${q}\\times ${L}^2}{8} = \\mathbf{${round(M, 2)}\\text{ kN}\\cdot\\text{m}}$.`
          };
        }
        if (mode === "beam_superpos") {
          const L = pick([4, 6, 8]);
          const q = pick([10, 16, 20]);
          const F = pick([20, 30, 40, 50]);
          const M = (q * L * L) / 8 + (F * L) / 4;
          return {
            type: "number",
            unit: "kN·m",
            tolerance: 0.01,
            answer: round(M, 2),
            prompt: `Une poutre sur 2 appuis de portée $L = ${L}\\text{ m}$ supporte à la fois une charge répartie $q = ${q}\\text{ kN/m}$ ET une charge ponctuelle $F = ${F}\\text{ kN}$ au milieu. Calculer $M_{f,\\max}$ à mi-portée par superposition (en $\\text{kN}\\cdot\\text{m}$).`,
            formulas: `Principe de superposition : $$M_{f,\\max} = \\frac{q\\,L^2}{8} + \\frac{F\\,L}{4}$$`,
            hint: `Calcule séparément le moment de $q$ ($qL^2/8$) et le moment de $F$ ($FL/4$), puis additionne !`,
            solution: `
              <strong>1. Superposition :</strong> $M_{\\max} = \\frac{${q}\\times ${L}^2}{8} + \\frac{${F}\\times ${L}}{4} = ${round(q * L * L / 8, 2)} + ${round(F * L / 4, 2)} = \\mathbf{${round(M, 2)}\\text{ kN}\\cdot\\text{m}}$.`
          };
        }
        const L = pick([1.5, 2.0, 2.5, 3.0, 4.0]);
        const q = pick([8, 12, 16, 20]);
        const M = (q * L * L) / 2;
        return {
          type: "number",
          unit: "kN·m",
          tolerance: 0.01,
          answer: round(M, 2),
          prompt: `Un balcon en console (encastré à gauche, libre à droite) de portée $L = ${L}\\text{ m}$ supporte une charge répartie $q = ${q}\\text{ kN/m}$. Calculer la valeur absolue du moment fléchissant maximal $|M_{f,\\max}|$ à l'encastrement (en $\\text{kN}\\cdot\\text{m}$).`,
          formulas: `Console sous charge répartie $q$ : $$|M_{f,\\max}| = \\frac{q\\,L^2}{2}$$ (fibres tendues en partie supérieure !)`,
          hint: `En console, le dénominateur est $2$ (et non $8$ !).`,
          solution: `
            <strong>1. Formulaire console :</strong> $|M_{\\max}| = \\frac{qL^2}{2}$.<br>
            <strong>2. AN :</strong> $|M_{\\max}| = \\frac{${q}\\times ${L}^2}{2} = \\mathbf{${round(M, 2)}\\text{ kN}\\cdot\\text{m}}$.`
        };
      }
    },

    {
      id: "const_rdm_euler",
      title: "3. Contraintes RDM, Inertie & Euler",
      desc: "Inertie bh³/12, contrainte flexion σ = M·v/I, flèche et charge critique d'Euler",
      generate() {
        const mode = pick(["rect_sigma", "euler_ncr", "fleche_lim"]);
        if (mode === "rect_sigma") {
          const b_cm = pick([10, 12, 15, 20]);
          const h_cm = pick([20, 25, 30, 40]);
          const M_kNm = pick([15, 25, 40, 60, 80]);
          const b = b_cm / 100, h = h_cm / 100;
          const I = (b * h * h * h) / 12;
          const sigma_MPa = ((M_kNm * 1e3) * (h / 2) / I) / 1e6;
          return {
            type: "number",
            unit: "MPa",
            tolerance: 0.02,
            answer: round(sigma_MPa, 2),
            prompt: `Une poutre rectangulaire de largeur $b = ${b_cm}\\text{ cm}$ et hauteur $h = ${h_cm}\\text{ cm}$ subit un moment fléchissant $M_f = ${M_kNm}\\text{ kN}\\cdot\\text{m}$. Calculer la contrainte normale maximale $\\sigma_{\\max}$ en $\\text{MPa}$ (arrondir à $0{,}01$).`,
            formulas: `$$I_G = \\frac{b\\,h^3}{12} \\quad ; \\quad \\sigma_{\\max} = \\frac{M_f \\cdot (h/2)}{I_G} = \\frac{6\\,M_f}{b\\,h^2}$$ (Attention : $1\\text{ MPa} = 10^6\\text{ Pa}$.)`,
            hint: `Convertis $b$ et $h$ en mètres, $M_f$ en $\\text{N}\\cdot\\text{m}$ ($\\times 10^3$), puis divise les Pascals par $10^6$ pour avoir des $\\text{MPa}$.`,
            solution: `
              <strong>1. Moment quadratique :</strong> $I_G = \\frac{${b}\\times ${h}^3}{12} \\approx ${(I * 1e4).toFixed(2)}\\times 10^{-4}\\text{ m}^4$.<br>
              <strong>2. Contrainte max :</strong> $\\sigma_{\\max} = \\frac{6\\times ${M_kNm}\\times 10^3}{${b}\\times ${h}^2} \\times 10^{-6} \\approx \\mathbf{${round(sigma_MPa, 2)}\\text{ MPa}}$.`
          };
        }
        if (mode === "euler_ncr") {
          const I_cm4 = pick([500, 1000, 1500, 2500, 4000]);
          const L = pick([3.0, 4.0, 5.0, 6.0]);
          const cas = pick([
            { label: "bi-articulé ($k = 1$)", k: 1.0 },
            { label: "bi-encastré ($k = 0{,}5$)", k: 0.5 },
            { label: "encastré-articulé ($k = 0{,}7$)", k: 0.7 }
          ]);
          const E = 210e9;
          const I = I_cm4 * 1e-8;
          const Lf = cas.k * L;
          const Ncr_kN = (Math.PI * Math.PI * E * I) / (Lf * Lf) / 1000;
          return {
            type: "number",
            unit: "kN",
            tolerance: 0.02,
            answer: round(Ncr_kN, 1),
            prompt: `Un poteau acier ($E = 210\\text{ GPa}$) de longueur $L = ${L}\\text{ m}$ et d'inertie minimale $I_{\\min} = ${I_cm4}\\text{ cm}^4$ est ${cas.label}. Calculer sa charge critique de flambement d'Euler $N_{cr}$ en <strong>$\\text{kN}$</strong> (arrondir à $0{,}1$).`,
            formulas: `$$L_f = k\\cdot L \\qquad ; \\qquad N_{cr} = \\frac{\\pi^2\\,E\\,I_{\\min}}{L_f^2}$$ ($1\\text{ cm}^4 = 10^{-8}\\text{ m}^4$ et $1\\text{ GPa} = 10^9\\text{ Pa}$)`,
            hint: `Calcule $L_f = ${cas.k}\\times ${L} = ${round(Lf, 2)}\\text{ m}$, convertis $I_{\\min}$ en $\\text{m}^4$ ($\\times 10^{-8}$), puis divise les Newtons par $1000$.`,
            solution: `
              <strong>1. Longueur de flambement :</strong> $L_f = ${cas.k}\\times ${L} = ${round(Lf, 2)}\\text{ m}$.<br>
              <strong>2. Charge critique :</strong> $N_{cr} = \\frac{\\pi^2 \\times 210\\times 10^9 \\times ${I_cm4}\\times 10^{-8}}{${round(Lf, 2)}^2} \\approx \\mathbf{${round(Ncr_kN, 1)}\\text{ kN}}$.`
          };
        }
        const L = pick([4.5, 6.0, 7.5, 9.0, 12.0]);
        const denom = pick([250, 300, 500]);
        const f_mm = (L * 1000) / denom;
        return {
          type: "number",
          unit: "mm",
          tolerance: 0.01,
          answer: round(f_mm, 1),
          prompt: `Une poutre de portée $L = ${L}\\text{ m}$ doit respecter un critère de flèche ELS maximal de $L / ${denom}$. Quelle est la flèche admissible $f_{\\text{adm}}$ en <strong>millimètres</strong> ?`,
          formulas: `$$f_{\\text{adm}}\\text{ [mm]} = \\frac{L\\text{ [mm]}}{${denom}}$$`,
          hint: `Convertis $L = ${L}\\text{ m}$ en millimètres ($${L * 1000}\\text{ mm}$) puis divise par ${denom}.`,
          solution: `$f_{\\text{adm}} = \\frac{${L * 1000}}{${denom}} = \\mathbf{${round(f_mm, 1)}\\text{ mm}}$.`
        };
      }
    },

    {
      id: "const_ec2_ec3",
      title: "4. Béton Armé (EC2) & Acier (EC3)",
      desc: "Section d'acier As = M/(0,9d·fyd), résistance béton fcd et flambement EC3 χ·A·fy",
      generate() {
        const mode = pick(["ba_as", "ec3_flamb", "ba_fcd"]);
        if (mode === "ba_as") {
          const M_kNm = pick([80, 120, 150, 180, 220, 260]);
          const d_cm = pick([35, 40, 45, 50, 55]);
          const fyd = 500 / 1.15; // MPa
          const z = 0.9 * (d_cm / 100);
          const As_cm2 = ((M_kNm * 1e3) / (z * fyd * 1e6)) * 1e4;
          return {
            type: "number",
            unit: "cm²",
            tolerance: 0.02,
            answer: round(As_cm2, 2),
            prompt: `Une poutre en béton armé (acier B500B, $f_{yd} = 434{,}8\\text{ MPa}$) de hauteur utile $d = ${d_cm}\\text{ cm}$ subit un moment ELU $M_{Ed} = ${M_kNm}\\text{ kN}\\cdot\\text{m}$. Estimer la section d'acier tendu $A_s$ en <strong>$\\text{cm}^2$</strong> en prenant $z = 0{,}9\\,d$ (arrondir à $0{,}01$).`,
            formulas: `$$z = 0{,}9\\,d \\qquad ; \\qquad A_s = \\frac{M_{Ed}}{z\\cdot f_{yd}}$$ ($1\\text{ m}^2 = 10^4\\text{ cm}^2$)`,
            hint: `Calcule $z = 0{,}9 \\times ${d_cm / 100} = ${round(z, 3)}\\text{ m}$, divise $${M_kNm}\\times 10^3$ par $(z\\times 434{,}8\\times 10^6)$, puis multiplie par $10^4$ pour passer en $\\text{cm}^2$.`,
            solution: `
              <strong>1. Bras de levier :</strong> $z = 0{,}9\\times ${d_cm / 100} = ${round(z, 3)}\\text{ m}$.<br>
              <strong>2. Section $A_s$ :</strong> $A_s = \\frac{${M_kNm}\\times 10^3}{${round(z, 3)}\\times 434{,}8\\times 10^6}\\times 10^4 \\approx \\mathbf{${round(As_cm2, 2)}\\text{ cm}^2}$.`
          };
        }
        if (mode === "ec3_flamb") {
          const A_cm2 = pick([30, 42.3, 53.8, 76.8, 97.3]);
          const fy = pick([235, 275, 355]);
          const chi = pick([0.55, 0.65, 0.72, 0.80]);
          const Nb_kN = chi * (A_cm2 * 1e-4) * (fy * 1e6) / 1000;
          return {
            type: "number",
            unit: "kN",
            tolerance: 0.02,
            answer: round(Nb_kN, 1),
            prompt: `En Eurocode 3 ($\\gamma_{M1} = 1{,}0$), un poteau en acier S${fy} de section $A = ${A_cm2}\\text{ cm}^2$ possède un coefficient de réduction au flambement $\\chi = ${chi}$. Calculer son effort normal résistant au flambement $N_{b,Rd}$ en <strong>$\\text{kN}$</strong> (arrondir à $0{,}1$).`,
            formulas: `$$N_{b,Rd} = \\chi\\cdot\\frac{A\\cdot f_y}{\\gamma_{M1}}$$ (Astuce : $A\\text{ [cm}^2]\\times f_y\\text{ [MPa]} \\times 0{,}1 = N\\text{ [kN]}$.)`,
            hint: `Calcule $N_{pl,Rd} = A\\cdot f_y$ en $\\text{kN}$, puis multiplie par $\\chi = ${chi}$.`,
            solution: `
              <strong>1. Résistance plastique :</strong> $N_{pl,Rd} = ${A_cm2}\\times 10^{-4}\\times ${fy}\\times 10^6 = ${round(A_cm2 * fy * 0.1, 1)}\\text{ kN}$.<br>
              <strong>2. Avec flambement :</strong> $N_{b,Rd} = ${chi}\\times ${round(A_cm2 * fy * 0.1, 1)} \\approx \\mathbf{${round(Nb_kN, 1)}\\text{ kN}}$.`
          };
        }
        const fck = pick([25, 30, 35, 40, 45, 50]);
        const fcd = fck / 1.5;
        return {
          type: "number",
          unit: "MPa",
          tolerance: 0.02,
          answer: round(fcd, 2),
          prompt: `Un ouvrage en béton armé (type E2 2026) est réalisé en béton <strong>C${fck}/${fck + 10}</strong>. Calculer sa résistance de calcul en compression ELU $f_{cd}$ (avec $\\gamma_c = 1{,}5$, arrondir à $0{,}01$).`,
          formulas: `$$f_{cd} = \\frac{f_{ck}}{\\gamma_c} = \\frac{f_{ck}}{1{,}5}$$ (Utiliser le 1er nombre = résistance cylindre $f_{ck}$ !)`,
          hint: `Divise $${fck}$ par $1{,}5$ (n'utilise surtout pas le 2e nombre $${fck + 10}$ !).`,
          solution: `$f_{cd} = \\frac{${fck}}{1{,}5} \\approx \\mathbf{${round(fcd, 2)}\\text{ MPa}}$.`
        };
      }
    },

    {
      id: "const_geotech",
      title: "5. Géotechnique & Poussées",
      desc: "Largeur de semelle, poussée d'Archimède (E2 2026) et poussée des terres Rankine",
      generate() {
        const mode = pick(["semelle", "archimede", "rankine"]);
        if (mode === "semelle") {
          const Nl = pick([150, 200, 240, 300, 360]);
          const q_MPa = pick([0.15, 0.20, 0.25, 0.30]);
          const B = Nl / (q_MPa * 1000);
          return {
            type: "number",
            unit: "m",
            tolerance: 0.02,
            answer: round(B, 2),
            prompt: `Un voile transmet une charge linéique ELS $N_l = ${Nl}\\text{ kN/m}$ sur un sol de contrainte admissible $q_{\\text{els}} = ${q_MPa}\\text{ MPa}$. Calculer la largeur minimale $B$ de la semelle filante en mètres (arrondir à $0{,}01$).`,
            formulas: `$$q_{\\text{els}}\\text{ [kPa]} = q_{\\text{els}}\\text{ [MPa]}\\times 1000 \\qquad ; \\qquad B \\ge \\frac{N_l}{q_{\\text{els}}}$$`,
            hint: `Convertis $${q_MPa}\\text{ MPa} = ${q_MPa * 1000}\\text{ kN/m}^2$, puis divise $N_l$ par cette valeur.`,
            solution: `
              <strong>1. Conversion :</strong> $q_{\\text{els}} = ${q_MPa * 1000}\\text{ kN/m}^2$.<br>
              <strong>2. Largeur :</strong> $B \\ge \\frac{${Nl}}{${q_MPa * 1000}} = \\mathbf{${round(B, 2)}\\text{ m}}$.`
          };
        }
        if (mode === "archimede") {
          const D = pick([8, 10, 12, 14]);
          const H = pick([2.5, 3.0, 4.0, 5.0]);
          const V = (Math.PI * D * D / 4) * H;
          const Fa = 10 * V; // kN avec gamma_eau = 10 kN/m3
          return {
            type: "number",
            unit: "kN",
            tolerance: 0.02,
            answer: round(Fa, 0),
            prompt: `Un bassin cylindrique vide de diamètre extérieur $D = ${D}\\text{ m}$ est immergé sur une hauteur $H = ${H}\\text{ m}$ dans une nappe phréatique ($\\gamma_{\\text{eau}} = 10\\text{ kN/m}^3$, type E2 2026). Calculer la poussée d'Archimède $F_A$ exercée sous le radier en <strong>$\\text{kN}$</strong> (arrondir à l'entier).`,
            formulas: `$$V_{\\text{imm}} = \\frac{\\pi\\,D^2}{4}\\cdot H \\qquad ; \\qquad F_A = \\gamma_{\\text{eau}}\\cdot V_{\\text{imm}}$$`,
            hint: `Calcule d'abord le volume cylindrique immergé ($\\pi R^2 H$ avec $R = ${D / 2}\\text{ m}$), puis multiplie par $10\\text{ kN/m}^3$.`,
            solution: `
              <strong>1. Volume immergé :</strong> $V_{\\text{imm}} = \\frac{\\pi\\times ${D}^2}{4}\\times ${H} \\approx ${round(V, 1)}\\text{ m}^3$.<br>
              <strong>2. Poussée d'Archimède :</strong> $F_A = 10\\times ${round(V, 1)} \\approx \\mathbf{${round(Fa, 0)}\\text{ kN}}$.`
          };
        }
        const H = pick([3.0, 4.0, 5.0, 6.0]);
        const gamma = pick([18, 19, 20]);
        const Ka = pick([0.33, 0.35, 0.40]);
        const F = 0.5 * Ka * gamma * H * H;
        return {
          type: "number",
          unit: "kN/m",
          tolerance: 0.02,
          answer: round(F, 1),
          prompt: `Un mur de soutènement de hauteur $H = ${H}\\text{ m}$ retient un remblai sec de poids volumique $\\gamma = ${gamma}\\text{ kN/m}^3$ et de coefficient de poussée active $K_a = ${Ka}$. Calculer la force résultante de poussée par mètre linéaire de mur $F$ (en $\\text{kN/m}$, arrondir à $0{,}1$).`,
          formulas: `Diagramme triangulaire : $$p_{\\max} = K_a\\,\\gamma\\,H \\qquad ; \\qquad F = \\frac{1}{2}\\,K_a\\,\\gamma\\,H^2$$ (appliquée à $H/3$ de la base).`,
          hint: `N'oublie ni le facteur $1/2$ (aire du triangle), ni le carré sur la hauteur $H$ !`,
          solution: `
            <strong>1. Expression :</strong> $F = \\frac{1}{2}\\,K_a\\,\\gamma\\,H^2$.<br>
            <strong>2. AN :</strong> $F = 0{,}5\\times ${Ka}\\times ${gamma}\\times ${H}^2 = \\mathbf{${round(F, 1)}\\text{ kN/m}}$ (appliquée à $${round(H / 3, 2)}\\text{ m}$ du pied).`
        };
      }
    }
  ];
})();


/* ==========================================================================
   Générateurs Énergétique & Fluides (window.AGREG_DRILLS.energetique)
   ========================================================================== */
(function () {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const round = (val, dec = 2) => Number(val.toFixed(dec));

  window.AGREG_DRILLS.energetique = [
    {
      id: "ener_enveloppe",
      title: "1. Thermique Enveloppe & Parois",
      desc: "Coefficient U d'un mur multicouche, déperditions et résistance cylindrique",
      generate() {
        const mode = pick(["u_mur", "flux_local", "cyl_rth"]);
        if (mode === "u_mur") {
          const eBeton_cm = pick([16, 18, 20, 22]);
          const eIso_cm = pick([10, 12, 14, 16, 20]);
          const lamIso = pick([0.032, 0.035, 0.038, 0.040]);
          const Rtot = 0.17 + (eBeton_cm / 100) / 1.75 + (eIso_cm / 100) / lamIso;
          const U = 1 / Rtot;
          return {
            type: "number",
            unit: "W/(m²·K)",
            tolerance: 0.02,
            answer: round(U, 3),
            prompt: `Un mur extérieur ($R_{si} + R_{se} = 0{,}17\\text{ m}^2\\cdot\\text{K/W}$) est composé de $${eBeton_cm}\\text{ cm}$ de béton ($\\lambda = 1{,}75\\text{ W/(m}\\cdot\\text{K)}$) et de $${eIso_cm}\\text{ cm}$ d'isolant ($\\lambda = ${lamIso}\\text{ W/(m}\\cdot\\text{K)}$). Calculer son coefficient $U$ en $\\text{W/(m}^2\\cdot\\text{K)}$ (arrondir à $0{,}001$).`,
            formulas: `$$R_{\\text{tot}} = R_{si} + R_{se} + \\frac{e_1}{\\lambda_1} + \\frac{e_2}{\\lambda_2} \\qquad ; \\qquad U = \\frac{1}{R_{\\text{tot}}}$$`,
            hint: `Convertis d'abord les épaisseurs en <strong>mètres</strong>, additionne les résistances en série, puis prends l'inverse $1/R_{\\text{tot}}$.`,
            solution: `
              <strong>1. Résistance totale :</strong> $R_{\\text{tot}} = 0{,}17 + \\frac{${eBeton_cm / 100}}{1{,}75} + \\frac{${eIso_cm / 100}}{${lamIso}} \\approx ${round(Rtot, 3)}\\text{ m}^2\\cdot\\text{K/W}$.<br>
              <strong>2. Coefficient $U$ :</strong> $U = \\frac{1}{${round(Rtot, 3)}} \\approx \\mathbf{${round(U, 3)}\\text{ W/(m}^2\\cdot\\text{K)}}$.`
          };
        }
        if (mode === "flux_local") {
          const U = pick([0.20, 0.25, 0.30, 0.35]);
          const S = pick([30, 45, 60, 80]);
          const psi = pick([0.20, 0.25, 0.40]);
          const L = pick([8, 10, 12, 15]);
          const dT = pick([20, 22, 25, 27]);
          const phi = (U * S + psi * L) * dT;
          return {
            type: "number",
            unit: "W",
            tolerance: 0.01,
            answer: round(phi, 0),
            prompt: `Un mur de surface $S = ${S}\\text{ m}^2$ ($U = ${U}\\text{ W/(m}^2\\cdot\\text{K)}$) comporte un pont thermique linéaire de longueur $L = ${L}\\text{ m}$ ($\\psi = ${psi}\\text{ W/(m}\\cdot\\text{K)}$). Calculer les déperditions totales $\\Phi$ en Watts pour un écart $\\Delta T = ${dT}\\text{ K}$.`,
            formulas: `$$\\Phi = (U\\cdot S + \\psi\\cdot L)\\cdot\\Delta T \\quad [\\text{W}]$$`,
            hint: `Additionne la déperdition surfacique ($U\\cdot S$) et linéique ($\\psi\\cdot L$), puis multiplie par $\\Delta T = ${dT}\\text{ K}$.`,
            solution: `
              <strong>1. Coefficient global :</strong> $H = ${U}\\times ${S} + ${psi}\\times ${L} = ${round(U * S, 1)} + ${round(psi * L, 1)} = ${round(U * S + psi * L, 1)}\\text{ W/K}$.<br>
              <strong>2. Flux :</strong> $\\Phi = ${round(U * S + psi * L, 1)}\\times ${dT} = \\mathbf{${round(phi, 0)}\\text{ W}}$.`
          };
        }
        const r1_mm = pick([25, 30, 40, 50]);
        const e_mm = pick([20, 30, 40, 50]);
        const r2_mm = r1_mm + e_mm;
        const lam = pick([0.035, 0.040]);
        const L = pick([10, 20, 50]);
        const Rth = Math.log(r2_mm / r1_mm) / (2 * Math.PI * lam * L);
        return {
          type: "number",
          unit: "K/W",
          tolerance: 0.02,
          answer: round(Rth, 3),
          prompt: `Une canalisation de rayon extérieur $r_1 = ${r1_mm}\\text{ mm}$ et longueur $L = ${L}\\text{ m}$ est calorifugée par $${e_mm}\\text{ mm}$ de laine de roche ($\\lambda = ${lam}\\text{ W/(m}\\cdot\\text{K)}$, soit $r_2 = ${r2_mm}\\text{ mm}$). Calculer la résistance thermique globale $R_{th}$ de l'isolant en $\\text{K/W}$ (arrondir à $0{,}001$).`,
          formulas: `$$R_{th} = \\frac{\\ln(r_2 / r_1)}{2\\pi\\cdot\\lambda\\cdot L}$$ (Logarithme népérien $\\ln$ !)`,
          hint: `Le rapport $r_2 / r_1 = ${r2_mm} / ${r1_mm}$ est sans unité : calcule $\\ln(${r2_mm}/${r1_mm})$ puis divise par $2\\pi \\times ${lam} \\times ${L}$.`,
          solution: `
            <strong>1. Formule cylindrique :</strong> $R_{th} = \\frac{\\ln(${r2_mm}/${r1_mm})}{2\\pi\\times ${lam}\\times ${L}} \\approx \\mathbf{${round(Rth, 3)}\\text{ K/W}}$.`
        };
      }
    },

    {
      id: "ener_cvc_cta",
      title: "2. CVC, CTA & Puissance sensible",
      desc: "Puissance air (0,34·Qv·ΔT), eau (qm·cp·ΔT), récupérateur CTA et COP/EER",
      generate() {
        const mode = pick(["air_power", "cta_recup", "eau_debit"]);
        if (mode === "air_power") {
          const qv = pick([1500, 2500, 4000, 6000, 10000]);
          const T1 = pick([-5, 0, 5, 10]);
          const T2 = pick([18, 20, 22, 24]);
          const P_kW = (0.34 * qv * (T2 - T1)) / 1000;
          return {
            type: "number",
            unit: "kW",
            tolerance: 0.02,
            answer: round(P_kW, 2),
            prompt: `Une CTA traite un débit d'air de $q_v = ${qv}\\text{ m}^3/\\text{h}$ pour le réchauffer de $${T1}\\,^\\circ\\text{C}$ à $${T2}\\,^\\circ\\text{C}$. Calculer la puissance sensible nécessaire en <strong>$\\text{kW}$</strong> (prendre $\\rho c_p = 0{,}34\\text{ W}\\cdot\\text{h/(m}^3\\cdot\\text{K)}$, arrondir à $0{,}01$).`,
            formulas: `$$P\\text{ [W]} = 0{,}34 \\cdot q_v\\text{ [m}^3/\\text{h]} \\cdot (T_2 - T_1)$$`,
            hint: `Calcule $\\Delta T = ${T2} - (${T1}) = ${T2 - T1}\\text{ K}$, multiplie par $0{,}34\\times ${qv}$, puis divise par $1000$ pour passer en $\\text{kW}$.`,
            solution: `
              <strong>1. AN :</strong> $P = 0{,}34\\times ${qv}\\times ${T2 - T1} = ${round(P_kW * 1000, 0)}\\text{ W} = \\mathbf{${round(P_kW, 2)}\\text{ kW}}$.`
          };
        }
        if (mode === "cta_recup") {
          const Text = pick([-4, 0, 2, 4]);
          const Tint = pick([20, 21, 22]);
          const eps = pick([70, 75, 80, 85]);
          const Tech = Text + (eps / 100) * (Tint - Text);
          return {
            type: "number",
            unit: "°C",
            tolerance: 0.01,
            answer: round(Tech, 1),
            prompt: `Une CTA double-flux (débits égaux) possède un échangeur d'efficacité $\\varepsilon = ${eps}\\,\\%$. En hiver ($T_{\\text{ext}} = ${Text}\\,^\\circ\\text{C}$, $T_{\\text{int}} = ${Tint}\\,^\\circ\\text{C}$), quelle est la température de l'air neuf $T_{\\text{éch}}$ en sortie du récupérateur (en $^\\circ\\text{C}$, arrondir à $0{,}1$) ?`,
            formulas: `$$T_{\\text{éch}} = T_{\\text{ext}} + \\varepsilon\\cdot(T_{\\text{int}} - T_{\\text{ext}})$$`,
            hint: `Calcule l'écart total $T_{\\text{int}} - T_{\\text{ext}} = ${Tint - Text}\\text{ K}$, prends-en $${eps}\\,\\%$, et ajoute à $T_{\\text{ext}}$.`,
            solution: `$T_{\\text{éch}} = ${Text} + ${eps / 100}\\times(${Tint} - (${Text})) = \\mathbf{${round(Tech, 1)}\\,^\\circ\\text{C}}$.`
          };
        }
        const P_kW = pick([25, 50, 80, 120, 200]);
        const dT = pick([5, 7, 10, 15, 20]);
        const qv_m3h = ((P_kW * 1000) / (1000 * 4185 * dT)) * 3600;
        return {
          type: "number",
          unit: "m³/h",
          tolerance: 0.02,
          answer: round(qv_m3h, 2),
          prompt: `Une chaudière fournit $P = ${P_kW}\\text{ kW}$ à un circuit d'eau chaude ($\\rho = 1000\\text{ kg/m}^3$, $c_p = 4185\\text{ J/(kg}\\cdot\\text{K)}$) avec un régime $\\Delta T = ${dT}\\text{ K}$. Calculer le débit volumique d'eau $q_v$ en <strong>$\\text{m}^3/\\text{h}$</strong> (arrondir à $0{,}01$).`,
          formulas: `$$q_m = \\frac{P}{c_p\\cdot\\Delta T}\\text{ [kg/s]} \\qquad ; \\qquad q_v\\text{ [m}^3/\\text{h]} = \\frac{q_m}{\\rho}\\times 3600$$ (Astuce : $P\\text{ [kW]} / (1{,}163\\cdot\\Delta T)$ !)`,
          hint: `Calcule d'abord $q_m = ${P_kW * 1000} / (4185\\times ${dT})$ en $\\text{kg/s}$ ($= \\text{L/s}$), puis multiplie par $3{,}6$ pour passer en $\\text{m}^3/\\text{h}$ !`,
          solution: `
            <strong>1. Débit massique :</strong> $q_m = \\frac{${P_kW * 1000}}{4185\\times ${dT}} \\approx ${round((P_kW * 1000) / (4185 * dT), 3)}\\text{ kg/s}$ (L/s).<br>
            <strong>2. En $\\text{m}^3/\\text{h}$ :</strong> $q_v = ${round((P_kW * 1000) / (4185 * dT), 3)}\\times 3{,}6 \\approx \\mathbf{${round(qv_m3h, 2)}\\text{ m}^3/\\text{h}}$.`
        };
      }
    },

    {
      id: "ener_echangeur",
      title: "3. Échangeurs (DTLM, S & Encrassement)",
      desc: "Surface d'échange S = Φ/(U·DTLM), DTLM contre-courant et encrassement Rf (E2 2025)",
      generate() {
        const mode = pick(["surface_cc", "u_encrasse", "h_nusselt"]);
        if (mode === "surface_cc") {
          const Phi_kW = pick([60, 100, 150, 240, 300]);
          const Tce = pick([75, 80, 90]);
          const Tcs = pick([45, 50, 55]);
          const Tfe = pick([15, 20, 25]);
          const Tfs = pick([55, 60, 65]);
          const dT1 = Tce - Tfs;
          const dT2 = Tcs - Tfe;
          if (dT1 <= 2 || dT2 <= 2) return this.generate();
          const dtlm = Math.abs(dT1 - dT2) < 1e-3 ? dT1 : (dT1 - dT2) / Math.log(dT1 / dT2);
          const U = pick([1500, 2000, 2500, 3000]);
          const S = (Phi_kW * 1000) / (U * dtlm);
          return {
            type: "number",
            unit: "m²",
            tolerance: 0.02,
            answer: round(S, 2),
            prompt: `Un échangeur à <strong>contre-courant</strong> ($U = ${U}\\text{ W/(m}^2\\cdot\\text{K)}$) transfère $\\Phi = ${Phi_kW}\\text{ kW}$. Fluide chaud : $${Tce}\\,^\\circ\\text{C} \\to ${Tcs}\\,^\\circ\\text{C}$ ; fluide froid : $${Tfe}\\,^\\circ\\text{C} \\to ${Tfs}\\,^\\circ\\text{C}$. Calculer la surface d'échange $S$ en $\\text{m}^2$ (arrondir à $0{,}01$).`,
            formulas: `Contre-courant : $\\Delta T_1 = T_{ce} - T_{fs}$, $\\Delta T_2 = T_{cs} - T_{fe}$ ; $$\\text{DTLM} = \\frac{\\Delta T_1 - \\Delta T_2}{\\ln(\\Delta T_1/\\Delta T_2)} \\qquad ; \\qquad S = \\frac{\\Phi}{U\\cdot\\text{DTLM}}$$`,
            hint: `Calcule les 2 pincements $\\Delta T_1 = ${dT1}\\text{ K}$ et $\\Delta T_2 = ${dT2}\\text{ K}$, puis la DTLM ($\\approx ${round(dtlm, 2)}\\text{ K}$), puis $S$.`,
            solution: `
              <strong>1. Pincements :</strong> $\\Delta T_1 = ${Tce} - ${Tfs} = ${dT1}\\text{ K}$ et $\\Delta T_2 = ${Tcs} - ${Tfe} = ${dT2}\\text{ K}$.<br>
              <strong>2. DTLM :</strong> $\\text{DTLM} \\approx ${round(dtlm, 2)}\\text{ K}$.<br>
              <strong>3. Surface :</strong> $S = \\frac{${Phi_kW * 1000}}{${U}\\times ${round(dtlm, 2)}} \\approx \\mathbf{${round(S, 2)}\\text{ m}^2}$.`
          };
        }
        if (mode === "u_encrasse") {
          const Upropre = pick([2000, 2500, 3000, 4000]);
          const Rf = pick([0.0001, 0.0002, 0.0003, 0.0004]);
          const Usale = 1 / (1 / Upropre + Rf);
          return {
            type: "number",
            unit: "W/(m²·K)",
            tolerance: 0.02,
            answer: round(Usale, 0),
            prompt: `Un échangeur propre possède un coefficient global $U_{\\text{propre}} = ${Upropre}\\text{ W/(m}^2\\cdot\\text{K)}$. On ajoute une résistance d'encrassement totale $R_f = ${Rf}\\text{ m}^2\\cdot\\text{K/W}$ (type E2 2025). Calculer le nouveau coefficient global $U_{\\text{sale}}$ (arrondir à l'entier).`,
            formulas: `$$\\frac{1}{U_{\\text{sale}}} = \\frac{1}{U_{\\text{propre}}} + R_f$$`,
            hint: `Calcule $1/${Upropre} + ${Rf}$, puis prends l'inverse ! Le résultat doit être inférieur à $${Upropre}$.`,
            solution: `
              <strong>1. Résistance totale :</strong> $\\frac{1}{U_{\\text{sale}}} = \\frac{1}{${Upropre}} + ${Rf} = ${round(1 / Upropre + Rf, 6)}\\text{ m}^2\\cdot\\text{K/W}$.<br>
              <strong>2. AN :</strong> $U_{\\text{sale}} \\approx \\mathbf{${round(Usale, 0)}\\text{ W/(m}^2\\cdot\\text{K)}}$.`
          };
        }
        const Nu = pick([60, 80, 120, 150, 200]);
        const lam = pick([0.60, 0.62, 0.65]);
        const Dh_mm = pick([10, 15, 20, 25]);
        const h = (Nu * lam) / (Dh_mm / 1000);
        return {
          type: "number",
          unit: "W/(m²·K)",
          tolerance: 0.02,
          answer: round(h, 0),
          prompt: `Dans un canal d'échangeur de diamètre hydraulique $D_h = ${Dh_mm}\\text{ mm}$ parcouru par de l'eau ($\\lambda = ${lam}\\text{ W/(m}\\cdot\\text{K)}$), une corrélation donne $\\text{Nu} = ${Nu}$. Calculer le coefficient d'échange convectif $h$ en $\\text{W/(m}^2\\cdot\\text{K)}$ (arrondir à l'entier).`,
          formulas: `$$\\text{Nu} = \\frac{h\\cdot D_h}{\\lambda} \\implies h = \\frac{\\text{Nu}\\cdot\\lambda}{D_h}$$`,
          hint: `Convertis $D_h$ en mètres ($${Dh_mm / 1000}\\text{ m}$) avant de diviser !`,
          solution: `$h = \\frac{${Nu}\\times ${lam}}{${Dh_mm / 1000}} = \\mathbf{${round(h, 0)}\\text{ W/(m}^2\\cdot\\text{K)}}$.`
        };
      }
    },

    {
      id: "ener_hydraulique",
      title: "4. Hydraulique en charge & Pompes",
      desc: "Pertes de charge Darcy-Weisbach, puissance électrique pompe et lois de similitude",
      generate() {
        const mode = pick(["darcy", "pompe_pelec", "similitude_p"]);
        if (mode === "darcy") {
          const lam = pick([0.018, 0.020, 0.022, 0.025]);
          const L = pick([50, 80, 100, 150, 200]);
          const D_mm = pick([50, 80, 100, 150]);
          const V = pick([1.0, 1.2, 1.5, 2.0]);
          const dH = lam * (L / (D_mm / 1000)) * (V * V) / (2 * 9.81);
          return {
            type: "number",
            unit: "mCE",
            tolerance: 0.02,
            answer: round(dH, 2),
            prompt: `De l'eau s'écoule à la vitesse $V = ${V}\\text{ m/s}$ dans une conduite de longueur $L = ${L}\\text{ m}$, diamètre $D = ${D_mm}\\text{ mm}$ et coefficient de frottement $\\lambda = ${lam}$. Calculer la perte de charge linéaire $\\Delta H_{\\text{lin}}$ en $\\text{mCE}$ ($g = 9{,}81$, arrondir à $0{,}01$).`,
            formulas: `Formule de Darcy-Weisbach : $$\\Delta H_{\\text{lin}} = \\lambda\\cdot\\frac{L}{D}\\cdot\\frac{V^2}{2g} \\quad [\\text{mCE}]$$`,
            hint: `Convertis $D$ en mètres ($${D_mm / 1000}\\text{ m}$) et n'oublie pas le carré sur $V$ !`,
            solution: `
              <strong>1. AN :</strong> $\\Delta H_{\\text{lin}} = ${lam}\\times\\frac{${L}}{${D_mm / 1000}}\\times\\frac{${V}^2}{2\\times 9{,}81} \\approx \\mathbf{${round(dH, 2)}\\text{ mCE}}$.`
          };
        }
        if (mode === "pompe_pelec") {
          const Q_m3h = pick([18, 36, 54, 72, 108]);
          const Hmt = pick([10, 15, 20, 25, 30]);
          const eta = pick([0.60, 0.65, 0.70, 0.75]);
          const Qs = Q_m3h / 3600;
          const Pelec_kW = (1000 * 9.81 * Qs * Hmt) / eta / 1000;
          return {
            type: "number",
            unit: "kW",
            tolerance: 0.02,
            answer: round(Pelec_kW, 2),
            prompt: `Une pompe d'eau ($\\rho = 1000\\text{ kg/m}^3$, $g = 9{,}81$) assure un débit $Q_v = ${Q_m3h}\\text{ m}^3/\\text{h}$ pour une hauteur manométrique $H_{mt} = ${Hmt}\\text{ mCE}$ avec un rendement global $\\eta = ${Math.round(eta * 100)}\\,\\%$. Calculer sa puissance électrique absorbée $P_{\\text{élec}}$ en <strong>$\\text{kW}$</strong> (arrondir à $0{,}01$).`,
            formulas: `$$P_{\\text{hyd}} = \\rho\\,g\\,Q_v\\,H_{mt} \\qquad ; \\qquad P_{\\text{élec}} = \\frac{P_{\\text{hyd}}}{\\eta}$$ ($Q_v$ en $\\text{m}^3/\\text{s} = Q_{\\text{m}^3/\\text{h}}/3600$)`,
            hint: `Convertis $Q_v = ${Q_m3h}/3600 = ${round(Qs, 4)}\\text{ m}^3/\\text{s}$, calcule $P_{\\text{hyd}}$ en $\\text{W}$, divise par $\\eta = ${eta}$ et par $1000$.`,
            solution: `
              <strong>1. Puissance hydraulique :</strong> $P_{\\text{hyd}} = 1000\\times 9{,}81\\times ${round(Qs, 4)}\\times ${Hmt} \\approx ${round(1000 * 9.81 * Qs * Hmt, 0)}\\text{ W}$.<br>
              <strong>2. Puissance électrique :</strong> $P_{\\text{élec}} = \\frac{${round(1000 * 9.81 * Qs * Hmt, 0)}}{${eta}\\times 1000} \\approx \\mathbf{${round(Pelec_kW, 2)}\\text{ kW}}$.`
          };
        }
        const P1 = pick([4, 7.5, 11, 15, 22]);
        const ratio = pick([0.6, 0.7, 0.75, 0.8, 0.85]);
        const P2 = P1 * Math.pow(ratio, 3);
        return {
          type: "number",
          unit: "kW",
          tolerance: 0.02,
          answer: round(P2, 2),
          prompt: `Un circulateur sur circuit fermé ($H_g = 0$) absorbe $P_1 = ${P1}\\text{ kW}$ à pleine vitesse $N_1$. Un variateur abaisse sa vitesse à $N_2 = ${Math.round(ratio * 100)}\\,\\%\\,N_1$. Calculer sa nouvelle puissance absorbée $P_2$ en $\\text{kW}$ (arrondir à $0{,}01$).`,
          formulas: `Loi de similitude cubique : $$P_2 = P_1\\cdot\\left(\\frac{N_2}{N_1}\\right)^3$$`,
          hint: `Multiplie $P_1 = ${P1}\\text{ kW}$ par $(${ratio})^3 = ${round(Math.pow(ratio, 3), 4)}$.`,
          solution: `$P_2 = ${P1}\\times ${ratio}^3 \\approx \\mathbf{${round(P2, 2)}\\text{ kW}}$ (économie de $${round((1 - Math.pow(ratio, 3)) * 100, 1)}\\,\\%$ !).`
        };
      }
    },

    {
      id: "ener_manning_acoust",
      title: "5. Manning-Strickler & Acoustique",
      desc: "Débit à surface libre (E2 2026), temps de réverbération Sabine et Lp (E2 2025)",
      generate() {
        const mode = pick(["manning_ps", "sabine_tr", "acoust_lp"]);
        if (mode === "manning_ps") {
          const D_mm = pick([300, 400, 500, 600, 800]);
          const D = D_mm / 1000;
          const Ks = pick([70, 75, 80, 90]);
          const I_pct = pick([0.3, 0.4, 0.5, 0.8, 1.0]);
          const I = I_pct / 100;
          const Rh = D / 4;
          const V = Ks * Math.pow(Rh, 2 / 3) * Math.sqrt(I);
          const Q_Ls = (Math.PI * D * D / 4) * V * 1000;
          return {
            type: "number",
            unit: "L/s",
            tolerance: 0.02,
            answer: round(Q_Ls, 1),
            prompt: `Un collecteur circulaire ($D = ${D_mm}\\text{ mm}$, Strickler $K_s = ${Ks}$) est posé avec une pente $I = ${I_pct}\\,\\%$ (type E2 2026). Calculer son débit à <strong>pleine section</strong> $Q_{PS}$ en <strong>$\\text{L/s}$</strong> (arrondir à $0{,}1$).`,
            formulas: `Pleine section : $R_h = \\dfrac{D}{4}$ ; $S = \\dfrac{\\pi D^2}{4}$ ; $$V = K_s\\cdot R_h^{2/3}\\cdot I^{1/2} \\qquad ; \\qquad Q = S\\cdot V \\quad (1\\text{ m}^3/\\text{s} = 1000\\text{ L/s})$$`,
            hint: `Convertis $D = ${D}\\text{ m}$ ($R_h = ${round(Rh, 3)}\\text{ m}$) et $I = ${I}\\text{ m/m}$, calcule $V$ puis $Q = S\\cdot V \\times 1000$.`,
            solution: `
              <strong>1. Vitesse :</strong> $V = ${Ks}\\times (${round(Rh, 3)})^{2/3}\\times (${I})^{1/2} \\approx ${round(V, 2)}\\text{ m/s}$.<br>
              <strong>2. Débit :</strong> $Q = \\frac{\\pi\\times ${D}^2}{4}\\times ${round(V, 2)}\\times 1000 \\approx \\mathbf{${round(Q_Ls, 1)}\\text{ L/s}}$.`
          };
        }
        if (mode === "sabine_tr") {
          const V = pick([200, 350, 500, 800, 1200]);
          const A = pick([40, 60, 80, 120, 160]);
          const tr = (0.16 * V) / A;
          return {
            type: "number",
            unit: "s",
            tolerance: 0.02,
            answer: round(tr, 2),
            prompt: `Une salle de volume $V = ${V}\\text{ m}^3$ présente une aire d'absorption équivalente $A = ${A}\\text{ m}^2$ à $500\\text{ Hz}$ (type E2 2025). Calculer son temps de réverbération $TR_{60}$ par la formule de Sabine (en secondes, arrondir à $0{,}01$).`,
            formulas: `Formule de Sabine : $$TR_{60} = 0{,}16\\cdot\\frac{V}{A} \\quad [\\text{s}]$$`,
            hint: `Multiplie $0{,}16 \\times ${V}$ puis divise par $A = ${A}$.`,
            solution: `$TR_{60} = 0{,}16\\times\\frac{${V}}{${A}} = \\mathbf{${round(tr, 2)}\\text{ s}}$.`
          };
        }
        const Lw = pick([52, 56, 60, 64, 68]);
        const Q = pick([2, 4]);
        const r = pick([2.0, 3.0, 4.0, 5.0]);
        const R = pick([50, 80, 100, 150]);
        const Lp = Lw + 10 * Math.log10(Q / (4 * Math.PI * r * r) + 4 / R);
        return {
          type: "number",
          unit: "dB",
          tolerance: 0.02,
          answer: round(Lp, 1),
          prompt: `Une bouche de soufflage (directivité $Q = ${Q}$) de puissance acoustique $L_w = ${Lw}\\text{ dB}$ rayonne à distance $r = ${r}\\text{ m}$ dans une salle de constante $R = ${R}\\text{ m}^2$ (type E2 2025). Calculer le niveau de pression $L_p$ en $\\text{dB}$ (arrondir à $0{,}1$).`,
          formulas: `$$L_p = L_w + 10\\,\\log_{10}\\!\\left(\\frac{Q}{4\\pi\\,r^2} + \\frac{4}{R}\\right)$$`,
          hint: `Calcule d'abord la parenthèse (champ direct + champ réverbéré), prends son $\\log_{10}$, multiplie par 10 et ajoute à $L_w$.`,
          solution: `
            <strong>1. Parenthèse :</strong> $\\frac{${Q}}{4\\pi\\times ${r}^2} + \\frac{4}{${R}} \\approx ${round(Q / (4 * Math.PI * r * r) + 4 / R, 4)}$.<br>
            <strong>2. Niveau $L_p$ :</strong> $L_p = ${Lw} + 10\\log_{10}(${round(Q / (4 * Math.PI * r * r) + 4 / R, 4)}) \\approx \\mathbf{${round(Lp, 1)}\\text{ dB}}$.`
        };
      }
    }
  ];
})();


/* ==========================================================================
   Générateurs Pédagogie, SysML & BIM (window.AGREG_DRILLS.pedago)
   ========================================================================== */
(function () {
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const round = (val, dec = 2) => Number(val.toFixed(dec));

  window.AGREG_DRILLS.pedago = [
    {
      id: "ped_sysml_q",
      title: "1. SysML : Diagrammes & Stéréotypes",
      desc: "Choisir le bon diagramme (req, bdd, ibd, stm, seq) et le bon lien («satisfy», «verify», «refine»)",
      generate() {
        const items = [
          {
            prompt: `On souhaite représenter les <strong>flux d'énergie et d'information</strong> (tension $U$, courant $I$, consigne de vitesse) échangés entre le variateur, le moteur et le réducteur d'un système. Quel diagramme SysML utilise-t-on ?`,
            choices: [
              `<code>ibd</code> (Internal Block Diagram)`,
              `<code>bdd</code> (Block Definition Diagram)`,
              `<code>req</code> (Requirements Diagram)`,
              `<code>stm</code> (State Machine Diagram)`
            ],
            correctIndex: 0,
            formulas: `<code>req</code> = exigences &nbsp;|&nbsp; <code>bdd</code> = architecture/composition (◆) &nbsp;|&nbsp; <code>ibd</code> = flux internes (M, E, I) &nbsp;|&nbsp; <code>stm</code> = états/transitions.`,
            solution: `Seul l'<strong><code>ibd</code></strong> montre les connecteurs et les flux internes (Matière, Énergie, Information) entre les sous-blocs.`
          },
          {
            prompt: `Sur un diagramme d'exigences SysML (<code>req</code>), quel stéréotype relie un <strong>essai expérimental sur banc</strong> à l'exigence « Accélération latérale $\\le 0{,}1g$ » ?`,
            choices: [
              `<code>«verify»</code>`,
              `<code>«satisfy»</code>`,
              `<code>«deriveReqt»</code>`,
              `<code>«refine»</code>`
            ],
            correctIndex: 0,
            formulas: `• Solution matérielle $\\xrightarrow{\\text{«satisfy»}}$ Exigence<br>• Essai / Simulation $\\xrightarrow{\\text{«verify»}}$ Exigence`,
            solution: `Un essai ou une simulation vérifie une exigence $\\implies$ <strong><code>«verify»</code></strong> (le matériel la satisfait : <code>«satisfy»</code>).`
          },
          {
            prompt: `Sur un diagramme <code>bdd</code>, un bloc <em>CTA Double-Flux</em> est relié par un <strong>losange noir plein (◆)</strong> au bloc <em>Échangeur à plaques</em>. Que signifie ce lien ?`,
            choices: [
              `Composition : la CTA est composée de l'échangeur`,
              `Héritage : l'échangeur est une sorte de CTA`,
              `Vérification : l'échangeur teste la CTA`,
              `Flux thermique entrant dans l'échangeur`
            ],
            correctIndex: 0,
            formulas: `Dans un <code>bdd</code> : losange noir ◆ = <strong>composition</strong> (« est composé de »).`,
            solution: `Le losange noir plein ◆ côté bloc parent indique une relation de <strong>composition</strong> matérielle.`
          },
          {
            prompt: `On veut modéliser la logique de basculement automatique d'une CTA entre les modes <em>Hiver (Récupération)</em>, <em>Été (Free-Cooling)</em> et <em>Arrêt Défaut</em> selon des seuils de température. Quel diagramme SysML est le plus adapté ?`,
            choices: [
              `<code>stm</code> (Diagramme d'états-transitions)`,
              `<code>bdd</code> (Diagramme de définition de blocs)`,
              `<code>par</code> (Diagramme paramétrique)`,
              `<code>uc</code> (Diagramme de cas d'utilisation)`
            ],
            correctIndex: 0,
            formulas: `<code>stm</code> = états du système + événements/gardes déclenchant les transitions.`,
            solution: `Les modes de fonctionnement et leurs transitions conditionnelles se modélisent par un diagramme d'états <strong><code>stm</code></strong>.`
          }
        ];
        const q = pick(items);
        return {
          type: "mcq",
          prompt: q.prompt,
          choices: q.choices,
          correctIndex: q.correctIndex,
          formulas: q.formulas,
          hint: `Demande-toi s'il s'agit d'exigences (<code>req</code>), de composition (<code>bdd</code>), de flux (<code>ibd</code>) ou d'états (<code>stm</code>).`,
          solution: q.solution
        };
      }
    },

    {
      id: "ped_simscape_bim",
      title: "2. Simscape (Effort/Flux) & BIM",
      desc: "Analogies multiphysiques, démarche des 3 écarts et vocabulaire OpenBIM (IFC, BCF, CDE, LOD)",
      generate() {
        const items = [
          {
            prompt: `Dans un modèle multiphysique Simscape, quel couple de variables (<strong>Effort</strong>, <strong>Flux</strong>) circule sur un lien mécanique de <strong>rotation</strong> ?`,
            choices: [
              `Couple $C$ ($\\text{N}\\cdot\\text{m}$) et vitesse angulaire $\\omega$ ($\\text{rad/s}$)`,
              `Force $F$ ($\\text{N}$) et vitesse $V$ ($\\text{m/s}$)`,
              `Tension $U$ ($\\text{V}$) et courant $I$ ($\\text{A}$)`,
              `Pression $P$ ($\\text{Pa}$) et débit $Q_v$ ($\\text{m}^3/\\text{s}$)`
            ],
            correctIndex: 0,
            formulas: `Dans Simscape, $\\text{Effort} \\times \\text{Flux} = \\text{Puissance [W]}$ : Rotation $(C, \\omega)$, Translation $(F, V)$, Élec $(U, I)$, Hydro $(P, Q_v)$.`,
            solution: `En rotation, l'effort est le <strong>couple $C$</strong> et le flux est la <strong>vitesse angulaire $\\omega$</strong> ($P = C\\cdot\\omega$).`
          },
          {
            prompt: `En démarche OpenBIM (norme ISO 19650), quel format ouvert permet de transférer la <strong>maquette numérique 3D complète et ses propriétés métiers</strong> entre Revit (CVC) et un logiciel de calcul thermique/structure ?`,
            choices: [
              `<strong>IFC</strong> (Industry Foundation Classes)`,
              `<strong>BCF</strong> (BIM Collaboration Format)`,
              `<strong>DXF / DWG</strong> (plan 2D)`,
              `<strong>CSV</strong> (tableur brut)`
            ],
            correctIndex: 0,
            formulas: `• <strong>IFC</strong> = Maquette 3D + données métiers (interopérabilité).<br>• <strong>BCF</strong> = Fiches de clashs / commentaires.<br>• <strong>CDE</strong> = Plateforme collaborative unique.`,
            solution: `Le format ouvert normalisé d'échange de maquette numérique et de données métiers est l'<strong>IFC</strong>.`
          },
          {
            prompt: `Dans une étude BIM (E2 2023), à quelle phase d'un projet de bâtiment correspond un niveau de développement <strong>LOD 500</strong> ?`,
            choices: [
              `Tel que construit / DOE (exploitation et maintenance du bâtiment)`,
              `Esquisse initiale (volumes simples)`,
              `Avant-Projet Sommaire (APS)`,
              `Uniquement les calculs de pré-dimensionnement`
            ],
            correctIndex: 0,
            formulas: `LOD 100 (Esquisse) $\\to$ 200 (APS) $\\to$ 300 (APD/PRO) $\\to$ 400 (EXE/Chantier) $\\to$ <strong>500 (DOE / Exploitation)</strong>.`,
            solution: `Le <strong>LOD 500</strong> représente l'ouvrage réel « tel que construit » (DOE numérique) destiné à la gestion-maintenance.`
          },
          {
            prompt: `Lors d'un TP en Terminale SI, l'écart entre la vitesse simulée (Simscape) et la vitesse mesurée sur le système réel vaut $12\\,\\%$. De quel écart s'agit-il et quelle action pédagogique mener ?`,
            choices: [
              `<strong>Écart 3 (Simulé / Mesuré)</strong> $\\to$ identifier les hypothèses simplificatrices (frottements, inerties) et recaler le modèle`,
              `<strong>Écart 1 (Attendu / Simulé)</strong> $\\to$ changer le cahier des charges`,
              `<strong>Écart 2 (Attendu / Mesuré)</strong> $\\to$ supprimer le capteur`,
              `Aucun des 3 écarts`
            ],
            correctIndex: 0,
            formulas: `Écart 1 = Attendu/Simulé &nbsp;|&nbsp; Écart 2 = Attendu/Mesuré &nbsp;|&nbsp; <strong>Écart 3 = Simulé/Mesuré</strong> (validation/recalage du modèle).`,
            solution: `Comparer simulation et mesure constitue l'<strong>Écart 3</strong> : il permet d'enrichir et de recaler le modèle numérique.`
          }
        ];
        const q = pick(items);
        return {
          type: "mcq",
          prompt: q.prompt,
          choices: q.choices,
          correctIndex: q.correctIndex,
          formulas: q.formulas,
          hint: `Rappelle-toi le tableau Effort/Flux, le triangle des 3 écarts et le trio IFC/BCF/CDE.`,
          solution: q.solution
        };
      }
    },

    {
      id: "ped_ecarts_calc",
      title: "3. Calcul d'Écarts (Protocole & 3 Écarts)",
      desc: "Calculer un écart relatif (%) entre simulé et mesuré et juger la validation d'un modèle",
      generate() {
        const sim = pick([20, 40, 50, 80, 100, 120, 250]);
        const errPctTarget = pick([2, 4, 5, 8, 10, 12, 15]);
        const sign = pick([-1, 1]);
        const mes = round(sim * (1 + sign * errPctTarget / 100), 2);
        const ecart = (Math.abs(mes - sim) / sim) * 100;
        return {
          type: "number",
          unit: "%",
          tolerance: 0.02,
          answer: round(ecart, 1),
          prompt: `Lors d'un TP de validation (Écart 3), le modèle Simscape prédit une grandeur $X_{\\text{simulé}} = ${sim}$ alors que le banc d'essai mesure $X_{\\text{mesuré}} = ${mes}$. Calculer l'<strong>écart relatif</strong> en $\\%$ par rapport au modèle (arrondir à $0{,}1$).`,
          formulas: `$$\\text{Écart relatif (\\%)} = \\frac{|X_{\\text{mesuré}} - X_{\\text{simulé}}|}{|X_{\\text{simulé}}|} \\times 100$$`,
          hint: `Calcule la différence absolue $|${mes} - ${sim}| = ${round(Math.abs(mes - sim), 2)}$, divise par $${sim}$ et multiplie par $100$.`,
          solution: `
            <strong>1. Calcul :</strong> $\\text{Écart} = \\frac{|${mes} - ${sim}|}{${sim}}\\times 100 = \\mathbf{${round(ecart, 1)}\\,\\%}$.<br>
            <strong>2. Interprétation SII :</strong> ${ecart <= 5 ? "Écart $\\le 5\\,\\%$ : le modèle numérique est <strong>validé</strong> !" : "Écart $> 5\\,\\%$ : il faut <strong>recaler le modèle</strong> (frottements, pertes, inerties)."}`
        };
      }
    },

    {
      id: "ped_sequence_eval",
      title: "4. Séquences, Transposition & Alignement",
      desc: "Choisir la bonne pratique didactique STI2D / SI et éviter les pièges du jury",
      generate() {
        const items = [
          {
            prompt: `Vous devez concevoir une séquence de 8 h en Terminale STI2D (2I2D — EE) sur l'échangeur d'une CTA. Quelle organisation respecte le mieux les attentes du jury ?`,
            choices: [
              `Problématique sur la CTA réelle $\\to$ TP mesures + simulation $\\to$ Fiche connaissances A4 $\\to$ Évaluation sommative + remédiation`,
              `6 h de cours magistral sur les équations de transfert de chaleur $\\to$ 2 h de contrôle écrit`,
              `Une trame générique sans jamais mentionner la CTA ni les compétences du BO`,
              `Évaluation sommative à la 1re heure avant d'avoir abordé la notion`
            ],
            correctIndex: 0,
            formulas: `Démarche inductive STI2D/SI : Problématique contextualisée $\\to$ Investigation (TD/TP/Simu) $\\to$ Synthèse (Fiche A4) $\\to$ Évaluation + Remédiation.`,
            solution: `Le jury attend une <strong>séquence inductive, contextualisée</strong> sur le système du sujet, aboutissant à une institutionnalisation et une évaluation alignée.`
          },
          {
            prompt: `Dans un sujet d'évaluation de Terminale SI (type DR1 E1 2026), la Q2 utilise le résultat de la Q1 ($\\dot{\\omega} = 0{,}144\\text{ rad/s}^2$). Que doit absolument faire l'enseignant lors de la rédaction du sujet ?`,
            choices: [
              `Donner une valeur intermédiaire (« Pour la suite, on prendra $\\dot{\\omega} = 0{,}144\\text{ rad/s}^2$ ») pour ne pas bloquer l'élève`,
              `Ne rien donner afin de sanctionner deux fois la même erreur`,
              `Supprimer la Q2`,
              `Donner la réponse finale de toute l'évaluation`
            ],
            correctIndex: 0,
            formulas: `Indépendance des questions : toujours fournir une valeur « de secours » avant une étape clé !`,
            solution: `Fournir une valeur intermédiaire rend les questions <strong>indépendantes</strong> et permet d'évaluer chaque compétence sans effet domino.`
          },
          {
            prompt: `Quelle est la fonction exacte d'une <strong>évaluation diagnostique</strong> placée en tout début de séquence ?`,
            choices: [
              `Identifier les prérequis et conceptions initiales des élèves (sans note) pour adapter le démarrage`,
              `Attribuer une note définitive dans la moyenne du trimestre`,
              `Certifier l'obtention du diplôme en fin d'année`,
              `Remplacer la fiche de synthèse`
            ],
            correctIndex: 0,
            formulas: `• <strong>Diagnostique</strong> = avant (prérequis).<br>• <strong>Formative</strong> = pendant (régulation).<br>• <strong>Sommative</strong> = fin (bilan/note).`,
            solution: `L'évaluation diagnostique fait un état des lieux des prérequis avant d'entrer dans les nouveaux apprentissages.`
          }
        ];
        const q = pick(items);
        return {
          type: "mcq",
          prompt: q.prompt,
          choices: q.choices,
          correctIndex: q.correctIndex,
          formulas: q.formulas,
          hint: `Pense à l'approche inductive, à l'alignement pédagogique et à l'équité d'évaluation.`,
          solution: q.solution
        };
      }
    },

    {
      id: "ped_grille_jury",
      title: "5. Grille d'évaluation & Indicateurs (Jury)",
      desc: "Repérer les vrais indicateurs observables et corriger le reproche n°15 du jury",
      generate() {
        const items = [
          {
            prompt: `Le jury reproche fréquemment les grilles d'évaluation trop vagues (reproche n°15). Laquelle de ces formulations est un <strong>véritable indicateur observable</strong> ?`,
            choices: [
              `« L'élève trace le diagramme $M_f(x)$, repère $M_{\\max} = qL^2/8$ et indique son unité ($\\text{kN}\\cdot\\text{m}$) »`,
              `« L'élève a bien compris la RDM »`,
              `« Résultat correct dans l'ensemble »`,
              `« L'élève s'implique bien en cours »`
            ],
            correctIndex: 0,
            formulas: `Un indicateur observable utilise des <strong>verbes d'action précis</strong> (tracer, isoler, convertir, comparer au seuil) vérifiables objectivement.`,
            solution: `La 1re proposition énonce 3 faits concrets directement observables sur la copie : aucune ambiguïté entre correcteurs !`
          },
          {
            prompt: `Dans une grille à 3 niveaux, un élève a correctement isolé la poutre et écrit la bonne formule, mais a oublié de convertir $I$ de $\\text{cm}^4$ en $\\text{m}^4$. Quel niveau et quelle action associer ?`,
            choices: [
              `<strong>Niveau 2 (En cours d'acquisition)</strong> + remédiation ciblée sur la fiche de conversions SI`,
              `<strong>Niveau 1 (Non acquis)</strong> sans aucun commentaire`,
              `<strong>Niveau 3 (Acquis)</strong> car la formule est bonne`,
              `Exclure l'élève du TP suivant`
            ],
            correctIndex: 0,
            formulas: `Niv. 1 = absent/erroné &nbsp;|&nbsp; <strong>Niv. 2 = démarche engagée mais incomplète ou erreur d'unité</strong> &nbsp;|&nbsp; Niv. 3 = complet et autonome.`,
            solution: `La démarche de modélisation est acquise mais la rigueur calculatoire reste fragile $\\implies$ <strong>Niveau 2</strong> + remédiation ciblée sur les conversions.`
          },
          {
            prompt: `Pourquoi est-il recommandé de séparer la compétence <em>Modéliser (C2)</em> et la compétence <em>Communiquer / Conclure (C5)</em> sur deux lignes distinctes d'une grille ?`,
            choices: [
              `Pour diagnostiquer précisément le point de blocage de chaque élève et cibler la remédiation`,
              `Pour allonger artificiellement le tableau`,
              `Parce qu'il est interdit d'évaluer le calcul`,
              `Pour mettre la même note à toute la classe`
            ],
            correctIndex: 0,
            formulas: `1 ligne = 1 compétence / 1 critère clair $\\implies$ diagnostic précis + remédiation efficace !`,
            solution: `Séparer les compétences évite qu'une faiblesse rédactionnelle ne masque une excellente maîtrise de la modélisation (et inversement).`
          }
        ];
        const q = pick(items);
        return {
          type: "mcq",
          prompt: q.prompt,
          choices: q.choices,
          correctIndex: q.correctIndex,
          formulas: q.formulas,
          hint: `Pose-toi la question : « Est-ce que deux professeurs différents mettraient exactement le même niveau en regardant la copie ? »`,
          solution: q.solution
        };
      }
    }
  ];
})();
