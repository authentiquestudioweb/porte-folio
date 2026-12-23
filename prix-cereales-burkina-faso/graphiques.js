/* Graphiques de la page « Prix des céréales au Burkina Faso ». Données : resultats.json, produit par analyse.py */
(async () => {
  const NS = "http://www.w3.org/2000/svg";
  const NOM = { mais: "Maïs", sorgho: "Sorgho", mil: "Mil" };
  const MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  const LIEU = { bobo: "à Bobo-Dioulasso (Nieneta)", ouaga: "à Ouagadougou (Sankaryaré)", pays: "dans le pays (médiane des marchés)" };
  const LIEU_COURT = { bobo: "Bobo-Dioulasso", ouaga: "Ouagadougou", pays: "le pays" };
  const etat = { lieu: "bobo", cereale: "mais" };
  const $ = (id) => document.getElementById(id);
  const signe = (v) => (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toLocaleString("fr-FR", { maximumFractionDigits: 1 }) + " %";
  const moisLong = (m) => MOIS[+m.slice(5) - 1] + " " + m.slice(0, 4);
  const beau = (nom) => nom.toLowerCase().replace(/(^|[-\s])(\p{L})/gu, (x, a, b) => a + b.toUpperCase()).replace(" Du ", " du ");

  const el = (nom, attr, parent, texte) => {
    const e = document.createElementNS(NS, nom);
    for (const k in attr) e.setAttribute(k, attr[k]);
    if (texte != null) e.textContent = texte;
    parent && parent.append(e);
    return e;
  };
  const cadre = (id, h, titre) => {
    const hote = $(id), w = hote.clientWidth;
    hote.replaceChildren();
    const svg = el("svg", { width: w, height: h, viewBox: `0 0 ${w} ${h}`, role: "img", "aria-label": titre }, hote);
    const bulle = document.createElement("div");
    bulle.className = "bulle"; bulle.hidden = true; hote.append(bulle);
    return { hote, w, h, svg, bulle };
  };
  const montrer = (c, x, y, titre, lignes) => {
    c.bulle.replaceChildren();
    const t = document.createElement("p"); t.textContent = titre; c.bulle.append(t);
    for (const [cle, valeur, nom] of lignes) {
      const l = document.createElement("div"), k = document.createElement("i"), b = document.createElement("b"), s = document.createElement("span");
      k.style.background = `var(--${cle})`; b.textContent = valeur; s.textContent = nom; l.append(k, b, s); c.bulle.append(l);
    }
    c.bulle.hidden = false;
    const bw = c.bulle.offsetWidth, bh = c.bulle.offsetHeight;
    c.bulle.style.left = Math.max(0, x + 14 + bw > c.w ? x - bw - 14 : x + 14) + "px";
    c.bulle.style.top = Math.max(0, y - bh - 10) + "px";
  };
  const tableau = (id, tetes, lignes) => {
    const t = $(id); t.replaceChildren();
    const tr = t.createTHead().insertRow();
    tetes.forEach((h) => { const th = document.createElement("th"); th.scope = "col"; th.textContent = h; tr.append(th); });
    const b = t.createTBody();
    lignes.forEach((l) => { const r = b.insertRow(); l.forEach((v) => (r.insertCell().textContent = v)); });
  };

  const d = await (await fetch("resultats.json")).json();

  function courbes() {
    const s = d.series[etat.lieu], n = d.mois.length, cles = Object.keys(NOM);
    const c = cadre("g-prix", 380, `Prix mensuel du kilo de maïs, de sorgho et de mil ${LIEU[etat.lieu]}, de janvier 2015 à ${moisLong(d.fin)}`);
    const g = { h: 16, d: 66, b: 30, g: 40 }, max = 500;
    const x = (i) => g.g + (i / (n - 1)) * (c.w - g.g - g.d), y = (v) => c.h - g.b - (v / max) * (c.h - g.h - g.b);
    for (let v = 0; v <= max; v += 100) {
      el("line", { x1: g.g, x2: c.w - g.d, y1: y(v), y2: y(v), class: v ? "grille" : "axe" }, c.svg);
      el("text", { x: g.g - 8, y: y(v) + 4, "text-anchor": "end" }, c.svg, v);
    }
    const pas = c.w < 620 ? 3 : 1;
    d.mois.forEach((m, i) => { if (m.endsWith("-01") && (m.slice(0, 4) - 2015) % pas === 0) el("text", { x: x(i), y: c.h - 8, "text-anchor": i ? "middle" : "start" }, c.svg, m.slice(0, 4)); });
    const bouts = cles.map((k) => ({ k, y: y(s[k][n - 1]) })).sort((a, b) => a.y - b.y);
    bouts.forEach((b, i) => { if (i && b.y - bouts[i - 1].y < 18) b.y = bouts[i - 1].y + 18; });
    for (const k of cles) {
      let trace = "", leve = true;
      s[k].forEach((v, i) => { if (v == null) { leve = true; return; } trace += (leve ? "M" : "L") + x(i).toFixed(1) + " " + y(v).toFixed(1); leve = false; });
      el("path", { d: trace, class: "courbe", stroke: `var(--${k})` }, c.svg);
      el("circle", { cx: x(n - 1), cy: y(s[k][n - 1]), r: 4, fill: `var(--${k})`, class: "bout" }, c.svg);
    }
    bouts.forEach((b) => el("text", { x: c.w - g.d + 10, y: b.y + 4, class: "nom" }, c.svg, NOM[b.k]));
    const fil = el("line", { y1: g.h, y2: c.h - g.b, class: "fil", visibility: "hidden" }, c.svg);
    const zone = el("rect", { x: g.g, y: 0, width: c.w - g.g - g.d, height: c.h, fill: "transparent", tabindex: 0, "aria-label": "Parcourir les mois avec les flèches gauche et droite" }, c.svg);
    let ici = n - 1;
    const voir = (i) => {
      ici = Math.max(0, Math.min(n - 1, i));
      fil.setAttribute("x1", x(ici)); fil.setAttribute("x2", x(ici)); fil.setAttribute("visibility", "visible");
      montrer(c, x(ici), 130, moisLong(d.mois[ici]), cles.slice().reverse().map((k) => [k, s[k][ici] == null ? "pas de relevé" : s[k][ici] + " F", NOM[k]]));
    };
    const cacher = () => { c.bulle.hidden = true; fil.setAttribute("visibility", "hidden"); };
    zone.addEventListener("pointermove", (e) => voir(Math.round(((e.clientX - c.svg.getBoundingClientRect().left - g.g) / (c.w - g.g - g.d)) * (n - 1))));
    zone.addEventListener("pointerleave", cacher);
    zone.addEventListener("focus", () => voir(ici)); zone.addEventListener("blur", cacher);
    zone.addEventListener("keydown", (e) => { const p = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (p) { e.preventDefault(); voir(ici + p); } });
    $("t-prix").textContent = `Prix du kilo ${LIEU[etat.lieu]}, en FCFA`;
    const annees = [...new Set(d.mois.map((m) => m.slice(0, 4)))];
    const moy = (k, a) => { const v = s[k].filter((p, i) => p != null && d.mois[i].startsWith(a)); return v.length ? Math.round(v.reduce((p, q) => p + q, 0) / v.length) : "–"; };
    tableau("tab-prix", ["Année", ...cles.map((k) => NOM[k])], annees.map((a) => [a === d.fin.slice(0, 4) ? a + " (janv. à oct.)" : a, ...cles.map((k) => moy(k, a))]));
  }

  /* Barres verticales autour de zéro */
  function barres(id, donnees, titre, borne, fort) {
    const c = cadre(id, 260, titre), g = { h: 24, b: 28, g: 44, d: 4 };
    const y = (v) => g.h + ((borne - v) / (2 * borne)) * (c.h - g.h - g.b), pas = (c.w - g.g - g.d) / donnees.length, lb = Math.min(24, pas - 4);
    for (const v of [-borne, -borne / 2, 0, borne / 2, borne]) {
      el("line", { x1: g.g, x2: c.w - g.d, y1: y(v), y2: y(v), class: v ? "grille" : "axe" }, c.svg);
      el("text", { x: g.g - 8, y: y(v) + 4, "text-anchor": "end" }, c.svg, signe(v));
    }
    donnees.forEach((b, i) => {
      const cx = g.g + pas * (i + 0.5), y0 = y(0), y1 = y(b.v), h = Math.abs(y1 - y0), r = Math.min(4, h), s = b.v >= 0 ? -1 : 1;
      const grp = el("g", { class: "barre", tabindex: 0, role: "img", "aria-label": `${b.titre} : ${signe(b.v)}. ${b.note}` }, c.svg);
      el("rect", { x: g.g + pas * i, y: g.h, width: pas, height: c.h - g.h - g.b, fill: "transparent" }, grp);
      if (h > 0.5) el("path", { d: `M${cx - lb / 2} ${y0}V${y1 - s * r}q0 ${s * r} ${r} ${s * r}h${lb - 2 * r}q${r} 0 ${r} ${-s * r}V${y0}Z`, fill: `var(--${etat.cereale})`, opacity: fort == null || fort === i ? 1 : 0.45 }, grp);
      if (fort === i) el("text", { x: cx, y: y1 - 7, "text-anchor": "middle", class: "nom" }, c.svg, signe(Math.round(b.v)));
      if (c.w > 520 || (donnees.length - 1 - i) % 2 === 0) el("text", { x: cx, y: c.h - 8, "text-anchor": "middle" }, c.svg, b.court);
      const voir = () => montrer(c, cx, Math.min(y0, y1), b.titre, [[etat.cereale, signe(b.v), b.note]]);
      grp.addEventListener("pointerenter", voir); grp.addEventListener("focus", voir);
      grp.addEventListener("pointerleave", () => (c.bulle.hidden = true)); grp.addEventListener("blur", () => (c.bulle.hidden = true));
    });
  }

  function regions() {
    const r = d.regions[etat.cereale], h = 30, c = cadre("g-regions", r.length * h + 4, `Prix du ${NOM[etat.cereale].toLowerCase()} par région, moyenne des 12 derniers mois`);
    const g = c.w < 520 ? 136 : 170, max = Math.max(...r.map((q) => q.prix)), ech = (c.w - g - 58) / max;
    r.forEach((q, i) => {
      const cy = i * h + h / 2, l = q.prix * ech, nom = beau(q.region), note = q.marches + (q.marches > 1 ? " marchés" : " marché");
      const grp = el("g", { class: "barre", tabindex: 0, role: "img", "aria-label": `${nom} : ${Math.round(q.prix)} F le kilo, ${note}` }, c.svg);
      el("rect", { x: 0, y: i * h, width: c.w, height: h, fill: "transparent" }, grp);
      el("text", { x: g - 10, y: cy + 4, "text-anchor": "end", class: "nom" }, grp, nom);
      el("path", { d: `M${g} ${cy - 9}h${l - 4}q4 0 4 4v10q0 4 -4 4h${4 - l}Z`, fill: `var(--${etat.cereale})` }, grp);
      el("text", { x: g + l + 8, y: cy + 4 }, grp, Math.round(q.prix) + " F");
      const voir = () => montrer(c, g + l / 2, i * h, nom, [[etat.cereale, Math.round(q.prix) + " F le kilo", note]]);
      grp.addEventListener("pointerenter", voir); grp.addEventListener("focus", voir);
      grp.addEventListener("pointerleave", () => (c.bulle.hidden = true)); grp.addEventListener("blur", () => (c.bulle.hidden = true));
    });
    tableau("tab-regions", ["Région", "Prix du kilo (FCFA)", "Marchés"], r.map((q) => [beau(q.region), Math.round(q.prix), q.marches]));
  }

  function parCereale() {
    const k = etat.cereale, nom = NOM[k].toLowerCase(), a = d.automne[k], ans = Object.keys(a);
    document.querySelectorAll("[data-nom]").forEach((e) => (e.textContent = nom));
    barres("g-automne", ans.map((y) => ({ v: a[y].variation, titre: "Août à octobre " + y, court: "’" + y.slice(2), note: `hausse sur ${a[y].en_hausse} marchés sur ${a[y].marches}` })), `Variation du prix du ${nom} entre août et octobre, chaque année`, 20, ans.length - 1);
    barres("g-saison", d.saison[k].map((q) => ({ v: q.ecart, titre: MOIS[q.mois - 1], court: MOIS[q.mois - 1].replace(".", "").slice(0, 4), note: "par rapport au niveau moyen" })), `Écart saisonnier du prix du ${nom}, mois par mois`, 12);
    tableau("tab-automne", ["Année", "Août à octobre", "Marchés en hausse"], ans.map((y) => [y, signe(a[y].variation), `${a[y].en_hausse} sur ${a[y].marches}`]));
    tableau("tab-saison", ["Mois", "Écart au niveau moyen"], d.saison[k].map((q) => [MOIS[q.mois - 1], signe(q.ecart)]));
    regions();
  }

  const boutons = (id, cle, dessiner) => $(id).addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    etat[cle] = b.value;
    $(id).querySelectorAll("button").forEach((q) => q.setAttribute("aria-pressed", q === b));
    dessiner();
  });
  boutons("choix-lieu", "lieu", courbes); boutons("choix-cereale", "cereale", parCereale);
  courbes(); parCereale();
  let large = innerWidth, attente;
  addEventListener("resize", () => { if (innerWidth === large) return; large = innerWidth; clearTimeout(attente); attente = setTimeout(() => { courbes(); parCereale(); }, 150); });
})().catch(() => document.querySelectorAll(".graphe").forEach((g) => { if (!g.children.length) g.textContent = "Le graphique n'a pas pu se charger. Les données restent disponibles en CSV plus bas."; }));
