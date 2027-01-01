"""Holt Preise und Bildadressen der Uniques von poe.ninja und schreibt prices.json."""
import json, os, time, urllib.parse, urllib.request

API = os.environ.get("POE_API", "https://poe.ninja/poe2/api/economy/")
REPO = os.environ.get("GITHUB_REPOSITORY", "poe.planer")
HEAD = {"User-Agent": f"poe.planer (https://github.com/{REPO})", "Accept": "application/json"}
TYPES = ["UniqueWeapons", "UniqueArmours", "UniqueAccessories", "UniqueFlasks",
         "UniqueCharms", "UniqueJewels"]


def get(path):
    with urllib.request.urlopen(urllib.request.Request(API + path, headers=HEAD), timeout=60) as r:
        return json.load(r)


league = get("leagues")[0]["id"]  # der erste Eintrag ist die aktuelle Liga
out, rates = {}, {}
for t in TYPES:
    q = urllib.parse.urlencode({"league": league, "type": t})
    data = get("stash/current/item/overview?" + q)
    if data.get("core", {}).get("primary") != "divine":
        raise SystemExit(f"Unerwartete Leitwaehrung bei {t}, prices.json bleibt unveraendert")
    rates = data["core"].get("rates") or rates
    for x in data.get("lines", []):
        v, old = x.get("primaryValue") or 0, out.get(x["name"])
        # Mehrere Varianten: die guenstigste zaehlt
        if old is None or (0 < v < old["v"]) or old["v"] <= 0:
            out[x["name"]] = {"v": round(v, 4), "icon": x.get("icon") or ""}
    time.sleep(2)

# Lineage Gems laufen ueber die Boerse; klappt das nicht, bleiben die alten Preise stehen
try:
    with open("prices.json", encoding="utf-8") as f:
        gems = json.load(f).get("g", {})
except (OSError, ValueError):
    gems = {}
try:
    data = get("exchange/current/overview?" + urllib.parse.urlencode({"league": league, "type": "LineageSupportGems"}))
    names = {i["id"]: i["name"] for i in (data.get("items") or []) + (data["core"].get("items") or []) if i.get("name")}
    new = {names.get(x["id"], x["id"]): round(x["primaryValue"], 4) for x in data["lines"] if x.get("primaryValue")}
    if new and data["core"].get("primary") == "divine":
        gems = new
except Exception as e:
    print("Lineage Gems uebersprungen:", e)

if not out:
    raise SystemExit("Keine Daten erhalten, prices.json bleibt unveraendert")
with open("prices.json", "w", encoding="utf-8") as f:
    json.dump({"league": league, "rates": rates, "g": dict(sorted(gems.items())), "u": dict(sorted(out.items()))}, f, ensure_ascii=False, indent=0)
print(league, len(out), "Uniques", len(gems), "Lineage Gems")
