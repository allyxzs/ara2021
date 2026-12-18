[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# ARA 2021 — Planificador de Casas Impresas en 3D

![logo](assets/logo.svg)

**Paredes capa a capa, casas según el plan.**

## Qué hace

Planifica impresión 3D de construcción por longitud y altura de pared, altura de capa y velocidad de impresión, estimando horas de impresión y preparación por carcasa.

> Estimación de planificación solamente: no sustituye ingeniería estructural, códigos de construcción ni pruebas de curado y materiales.

Formato de entrada: JSON `{"items":[{"name": "...", `wall_length_m` (Longitud de pared (m)), `wall_height_m` (Altura de pared (m)), `layer_height_mm` (Altura de capa (mm)), `print_speed_m_min` (Velocidad de impresión (m/min))}]}`. Each item gets a 0–100 score, a level (`strong`/`steady`/`review`), flags, and horas estimadas de impresión; the summary reports count, average, best item, items needing attention and total derived.

## Captura de pantalla

![print](assets/print.png)

## Demostración (determinística, sin conexión, datos ficticios)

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
   "name": "Carcasa de casa estudio",
   "score": 57.6,
   "level": "steady",
   "derived": 13.9,
   "flags": []
  },
  {
   "name": "Carcasa de dúplex",
   "score": 72.7,
   "level": "steady",
   "derived": 23.4,
   "flags": []
  },
  {
   "name": "Muro de jardín y estudio",
   "score": 47.5,
   "level": "review",
   "derived": 10.3,
   "flags": []
  },
  {
   "name": "Carcasa de clínica rural",
   "score": 66.2,
   "level": "steady",
   "derived": 19.2,
   "flags": []
  },
  {
   "name": "Carcasa de bloque escolar",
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
  "best": "Carcasa de bloque escolar",
  "caution": 2,
  "total_derived": 92.9
 }
}
```

## Gráfico de notas

![grafico](assets/grafico.svg)

## API

- `GET /api/health` → `{"ok":true,"agente":"ara2021","porta":20210}`
- `GET /api/demo` → demo analysis JSON
- `POST /api/plan` with the input JSON above → analysis JSON

The web UI is fully trilingual (EN/PT/ES selector, preference saved in localStorage, English by default).

## Pruebas

```bash
make check
```

## Privacidad

Local y privado: el servidor escucha solo en 127.0.0.1:20210, sin red externa, sin CDN, sin telemetría, solo biblioteca estándar, cero dependencias.

## Límites honestos

Las notas son estimaciones ponderadas transparentes de las cuatro entradas, no mediciones. Los valores derivados son estimaciones de planificación; valida con datos reales y profesionales cualificados antes de actuar.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
