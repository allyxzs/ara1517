<p align="center"><img src="assets/demo.gif" alt="ARA 1517 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1517 logo" width="120"></p>

# ARA 1517 — Privacy Rights Notebook

**Seus pedidos de direitos sobre dados, prazos e cartas atrás de um escudo.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1517/actions/workflows/ci.yml/badge.svg)

## O que faz

ARA 1517 mantém um caderno de pedidos de privacidade de dados (acesso, exclusão, correção, portabilidade, informação, consentimento), calcula prazos de resposta no estilo BR (15 dias) ou UE (30 dias), sinaliza vencidos e próximos do vencimento e rascunha uma carta de cobrança por pedido.

- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo determinística offline
- Gráfico SVG gerado pelo próprio código (diff byte a byte no `make check`)
- Zero dependências, só biblioteca padrão
- UI: privacy shield panel (accent #22d3ee), dark glass dashboard

## Interface

![ARA 1517](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Como rodar

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1517 demo
./bin/ara1517 notebook exemplo/requests.json
./bin/ara1517 grafico assets/grafico.svg
./bin/ara1517 serve   # http://127.0.0.1:15170
make check
```

## Demo determinística (saída real)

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

## Exemplo de entrada

[`exemplo/requests.json`](exemplo/requests.json) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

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

## Testes

```bash
make test
make check   # tests + chart byte-for-byte diff + demo + example
```

## Privacidade

Roda só em `127.0.0.1:15170`, offline, sem telemetria, sem CDN e sem nuvem. Seus dados nunca saem da sua máquina. A interface é trilíngue (EN padrão, PT, ES) com a preferência salva em `localStorage`.

## Limites honestos — leia isto

Apenas caderno educacional — não é aconselhamento jurídico e não substitui advogado, encarregado de dados ou o órgão oficial (ex.: ANPD no Brasil). Os prazos são simplificações de planejamento; prazos reais, prorrogações e exceções variam conforme a lei e o caso — confirme em fontes oficiais.

## Licença

MIT © 2026 allyxzs. See [LICENSE](LICENSE).
