[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# ARA 2021 — 3D Printed House Planner

![logo](assets/logo.svg)

**Walls by the layer, homes by the plan.**

## What it does

Plans construction 3D printing by wall length and height, layer height and print speed, estimating print hours and readiness per shell.

> Planning estimate only: it does not replace structural engineering, building codes or curing and materials testing.

Input format: JSON `{"items":[{"name": "...", `wall_length_m` (Wall length (m)), `wall_height_m` (Wall height (m)), `layer_height_mm` (Layer height (mm)), `print_speed_m_min` (Print speed (m/min))}]}`. Each item gets a 0–100 score, a level (`strong`/`steady`/`review`), flags, and estimated print hours; the summary reports count, average, best item, items needing attention and total derived.

## Screenshot

![print](assets/print.png)

## Demo (deterministic, offline, fictional data)

```bash
./bin/ara2021 demo
./bin/ara2021 plan exemplo/items.json
./bin/ara2021 grafico assets/grafico.svg
./bin/ara2021 serve   # http://127.0.0.1:20210
./bin/ara2021 --version
```

```json
{
 "agent": "ara2021",
 "date": "2026-12-18",
 "items": [
  {
   "name": "Studio house shell",
   "score": 57.6,
   "level": "steady",
   "derived": 13.9,
   "flags": []
  },
  {
   "name": "Duplex shell",
   "score": 72.7,
   "level": "steady",
   "derived": 23.4,
   "flags": []
  },
  {
   "name": "Garden wall and studio",
   "score": 47.5,
   "level": "review",
   "derived": 10.3,
   "flags": []
  },
  {
   "name": "Rural clinic shell",
   "score": 66.2,
   "level": "steady",
   "derived": 19.2,
   "flags": []
  },
  {
   "name": "School block shell",
   "score": 80.4,
   "level": "strong",
   "derived": 26.1,
   "flags": [
    "strong"
   ]
  }
 ],
 "summary": {
  "count": 5,
  "average": 64.9,
  "best": "School block shell",
  "caution": 2,
  "total_derived": 92.9
 }
}
```

## Score chart

![grafico](assets/grafico.svg)

## API

- `GET /api/health` → `{"ok":true,"agente":"ara2021","porta":20210}`
- `GET /api/demo` → demo analysis JSON
- `POST /api/plan` with the input JSON above → analysis JSON

The web UI is fully trilingual (EN/PT/ES selector, preference saved in localStorage, English by default).

## Tests

```bash
make check
```

## Privacy

Local and private: the server binds only to 127.0.0.1:20210, no external network, no CDN, no telemetry, standard library only, zero dependencies.

## Honest limits

Scores are transparent weighted estimates from the four inputs, not measurements. Derived values are planning estimates; validate with real data and qualified professionals before acting.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
