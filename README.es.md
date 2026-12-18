<p align="center"><img src="assets/demo.gif" alt="ARA 1517 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1517 logo" width="120"></p>

# ARA 1517 — Privacy Rights Notebook

**Tus solicitudes de derechos sobre datos, plazos y cartas tras un escudo.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1517/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1517 lleva un cuaderno de solicitudes de privacidad de datos (acceso, eliminación, corrección, portabilidad, información, consentimiento), calcula plazos de respuesta estilo BR (15 días) o UE (30 días), marca vencidas y próximas a vencer y redacta una carta de seguimiento por solicitud.

- Interfaz trilingüe EN (por defecto) / PT / ES con preferencia guardada
- CLI + API JSON local, demo determinista sin conexión
- Gráfico SVG generado por el propio código (diff byte a byte en `make check`)
- Cero dependencias, solo biblioteca estándar
- UI: privacy shield panel (accent #22d3ee), dark glass dashboard

## Interfaz

![ARA 1517](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Cómo ejecutarlo

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1517 demo
./bin/ara1517 notebook exemplo/requests.json
./bin/ara1517 grafico assets/grafico.svg
./bin/ara1517 serve   # http://127.0.0.1:15170
make check
```

## Demo determinista (salida real)

```text
{
  "agent": "ara1517",
  "reference_date": "2026-12-18",
  "jurisdiction": "BR",
  "deadline_days": 15,
  "headline": "1",
  "stats": [
    {
      "key": "stat1",
      "value": "3"
    },
    {
      "key": "stat2",
      "value": "1"
    },
    {
      "key": "stat3",
      "value": "1"
    },
    {
      "key": "stat4",
      "value": "1"
    }
  ],
  "rows": [
    {
      "title": "Shop Example · access",
      "detail": "sent 2026-12-01 · due 2026-12-16 · overdue",
      "value": "-2d"
    },
    {
      "title": "App Example · deletion",
      "detail": "sent 2026-12-08 · due 2026-12-23 · due_soon",
      "value": "5d"
    },
    {
      "title": "Bank Example · correction",
      "detail": "sent 2026-11-20 · due 2026-12-05 · answered",
      "value": "✓"
    }
  ],
  "requests": [
    {
      "company": "Shop Example",
      "right": "access",
      "sent_date": "2026-12-01",
…
```

## Ejemplo de entrada

[`exemplo/requests.json`](exemplo/requests.json) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

```json
{
  "reference_date": "2026-12-18",
  "jurisdiction": "BR",
  "requests": [
    {
      "company": "Shop Example",
      "right": "access",
      "sent_date": "2026-12-01",
      "status": "sent"
    },
    {
      "company": "App Example",
      "right": "deletion",
      "sent_date": "2026-12-08",
      "status": "sent"
    },
    {
      "company": "Bank Example",
      "right": "correction",
      "sent_date": "2026-11-20",
      "status": "answered"
    }
  ]
}
```

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1517","porta":15170}` |
| GET | `/api/demo` | deterministic demo summary |
| POST | `/api/notebook` | main analysis (JSON body like the example) |

## Pruebas

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidad

Funciona solo en `127.0.0.1:15170`, sin conexión, sin telemetría, sin CDN y sin nube. Tus datos nunca salen de tu máquina. La interfaz es trilingüe (EN por defecto, PT, ES) con la preferencia guardada en `localStorage`.

## Límites honestos — lee esto

Solo un cuaderno educativo: no es asesoramiento legal ni sustituye a un abogado, un delegado de protección de datos o el regulador oficial (p. ej. la ANPD en Brasil). Los plazos son simplificaciones de planificación; los plazos reales, prórrogas y excepciones varían según la ley y el caso: verifica en fuentes oficiales.

## Licencia

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
