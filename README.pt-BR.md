[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

# ARA 2021 — Planejador de Casas Impressas em 3D

![logo](assets/logo.svg)

**Paredes camada a camada, casas pelo plano.**

## O que faz

Planeja impressão 3D de construção por comprimento e altura de parede, altura de camada e velocidade de impressão, estimando horas de impressão e preparo por casca.

> Estimativa de planejamento apenas: não substitui engenharia estrutural, códigos de construção ou testes de cura e materiais.

Formato de entrada: JSON `{"items":[{"name": "...", `wall_length_m` (Comprimento de parede (m)), `wall_height_m` (Altura de parede (m)), `layer_height_mm` (Altura de camada (mm)), `print_speed_m_min` (Velocidade de impressão (m/min))}]}`. Each item gets a 0–100 score, a level (`strong`/`steady`/`review`), flags, and horas estimadas de impressão; the summary reports count, average, best item, items needing attention and total derived.

## Captura de tela

![print](assets/print.png)

## Demonstração (determinística, offline, dados fictícios)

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
   "name": "Casca de casa studio",
   "score": 57.6,
   "level": "steady",
   "derived": 13.9,
   "flags": []
  },
  {
   "name": "Casca de duplex",
   "score": 72.7,
   "level": "steady",
   "derived": 23.4,
   "flags": []
  },
  {
   "name": "Muro de jardim e studio",
   "score": 47.5,
   "level": "review",
   "derived": 10.3,
   "flags": []
  },
  {
   "name": "Casca de clínica rural",
   "score": 66.2,
   "level": "steady",
   "derived": 19.2,
   "flags": []
  },
  {
   "name": "Casca de bloco escolar",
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
  "best": "Casca de bloco escolar",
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

## Testes

```bash
make check
```

## Privacidade

Local e privado: o servidor escuta só em 127.0.0.1:20210, sem rede externa, sem CDN, sem telemetria, só biblioteca padrão, zero dependências.

## Limites honestos

As notas são estimativas ponderadas transparentes das quatro entradas, não medições. Valores derivados são estimativas de planejamento; valide com dados reais e profissionais qualificados antes de agir.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
