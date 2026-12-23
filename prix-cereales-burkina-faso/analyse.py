"""Prix des céréales au Burkina Faso, 2015-2026.

Source : Programme alimentaire mondial (PAM), via Humanitarian Data Exchange
https://data.humdata.org/dataset/wfp-food-prices-for-burkina-faso (CC BY-IGO)

Utilisation :
    pip install pandas numpy
    python analyse.py wfp_food_prices_bfa.csv dossier_de_sortie
"""
import json
import sys
from pathlib import Path

import numpy as np
import pandas as pd

CEREALES = {"Maize (white)": "mais", "Sorghum (white)": "sorgho", "Millet": "mil"}
BOBO, OUAGA = "Nieneta", "Ouagadougo (Sankaryare)"  # orthographe du fichier source
DEBUT = "2015-01"  # avant 2015, 14 marchés suivis au plus, contre plus de 50 ensuite


def charger(chemin):
    """Prix de détail au kilo des trois céréales, un prix par marché et par mois."""
    d = pd.read_csv(chemin, parse_dates=["date"])
    d = d[(d.pricetype == "Retail") & (d.unit == "KG") & d.commodity.isin(CEREALES)]
    d = d.assign(mois=d.date.dt.to_period("M"), cereale=d.commodity.map(CEREALES))
    d = d[d.mois >= DEBUT]
    assert not d.duplicated(["market", "cereale", "mois"]).any(), "doublons"
    assert d.price.gt(0).all(), "prix nul ou négatif"
    return d[["mois", "admin1", "market", "cereale", "price"]]


def variation(d, avant, apres, mois=range(1, 11), tirages=2000):
    """Évolution médiane entre deux années, sur les mêmes marchés et les mêmes mois."""
    x = d[d.mois.dt.month.isin(mois)]
    t = x.pivot_table(index=["market", x.mois.dt.month], columns=x.mois.dt.year, values="price")
    t = t[[avant, apres]].dropna()
    r = (t.groupby("market")[apres].mean() / t.groupby("market")[avant].mean() - 1) * 100
    alea = np.random.default_rng(2026)
    b = np.median(alea.choice(r.to_numpy(), (tirages, len(r))), axis=1)
    return {"mediane": r.median(), "bas": np.percentile(b, 2.5), "haut": np.percentile(b, 97.5),
            "marches": len(r), "part_en_baisse": (r < 0).mean() * 100}


def saison(d):
    """Écart de chaque mois au niveau moyen des 12 mois qui l'entourent, en %."""
    t = d.pivot_table(index="mois", columns="market", values="price")
    t = t.reindex(pd.period_range(t.index.min(), t.index.max(), freq="M"))
    centre = (t.rolling(12, min_periods=12).mean() + t.rolling(12, min_periods=12).mean().shift(-1)) / 2
    ecart = (t / centre.shift(-5) - 1) * 100
    par_mois = ecart.median(axis=1).dropna()  # une valeur par mois du calendrier
    g = par_mois.groupby(par_mois.index.month)
    return pd.DataFrame({"ecart": g.median(), "bas": g.quantile(.25), "haut": g.quantile(.75), "annees": g.size()})


def main(source, sortie):
    sortie = Path(sortie)
    d = charger(source)
    fin = d.mois.max()
    mois = pd.period_range(DEBUT, fin, freq="M")
    res = {"fin": str(fin), "releves": len(d), "marches": d.market.nunique(), "mois": [str(m) for m in mois],
           "series": {}, "variation": {}, "saison": {}, "regions": {}, "villes": {}, "automne": {}}

    pays = d.groupby(["mois", "cereale"]).price.median().unstack()
    lieux = {"bobo": d[d.market == BOBO].pivot(index="mois", columns="cereale", values="price"),
             "ouaga": d[d.market == OUAGA].pivot(index="mois", columns="cereale", values="price"), "pays": pays}
    for lieu, t in lieux.items():
        t = t.reindex(mois)
        res["series"][lieu] = {c: [None if pd.isna(v) else round(float(v)) for v in t[c]] for c in CEREALES.values()}

    for c in CEREALES.values():
        x = d[d.cereale == c]
        res["variation"][c] = {"2026_2025": variation(x, 2025, 2026), "2026_2019": variation(x, 2019, 2026),
                               "2022_2019": variation(x, 2019, 2022)}
        s = saison(x)
        res["saison"][c] = [{"mois": int(m), **{k: float(v) for k, v in l.items()}} for m, l in s.iterrows()]

        an = x[x.mois > fin - 12]  # 12 derniers mois : un cycle complet
        g = an.groupby(["admin1", "market"]).price.agg(["mean", "size"]).query("size >= 9")["mean"].groupby("admin1")
        r = pd.DataFrame({"prix": g.median(), "marches": g.size()}).sort_values("prix", ascending=False)
        res["regions"][c] = [{"region": i, "prix": float(l.prix), "marches": int(l.marches)} for i, l in r.iterrows()]

        v = (lieux["ouaga"][c] / lieux["bobo"][c] - 1).dropna() * 100
        res["villes"][c] = {"ecart_ouaga_bobo": float(v.mean()), "mois_ouaga_plus_cher": float((v > 0).mean() * 100), "n": len(v)}

        # août -> octobre, année par année, sur les marchés présents aux deux dates
        t = x.pivot_table(index="market", columns="mois", values="price")
        res["automne"][c] = {}
        for a in range(2015, fin.year + 1):
            p, q = pd.Period(f"{a}-08"), pd.Period(f"{a}-10")
            if p in t and q in t:
                w = (t[q] / t[p] - 1).dropna() * 100
                res["automne"][c][a] = {"variation": float(w.median()), "marches": len(w), "en_hausse": int((w > 0).sum())}

    arrondi = json.loads(json.dumps(res, default=float), parse_float=lambda s: round(float(s), 1))
    (sortie / "resultats.json").write_text(json.dumps(arrondi, ensure_ascii=False), encoding="utf-8")
    table = pd.concat({k: t.reindex(mois) for k, t in lieux.items()}, axis=1).round(0).astype("Int64")
    table.columns = [f"{lieu}_{c}_fcfa_kg" for lieu, c in table.columns]
    table.to_csv(sortie / "prix-mensuels.csv", index_label="mois")
    return arrondi


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    r = main(*sys.argv[1:])
    print(r["releves"], "relevés,", r["marches"], "marchés, jusqu'à", r["fin"])
