# AGENTS.md — Stanley Crawler Event

Template ODG para crawlers TypeScript baseados em eventos (`@odg/chemical-x` + `@odg/events` + Playwright).

Arquitetura, Pages, Handlers, Selectors, Listeners, Configs e `Container` seguem a skill `odg`
(`references/architecture.md`, `conventions.md`, `runtimes/crawler.md`). Este arquivo guarda só o que é deste repositório.

## Armadilhas

1. Rodar um projeto do Vitest isolado (`test:unit` ou `test:browser`) não bate os thresholds globais; por isso ambos desligam cobertura, que vale no `bun run test`.
2. `bun test` roda apenas `tests/unit` (configurado em `bunfig.toml`); testes de browser dependem do `test.extend` do Vitest.
