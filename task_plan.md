# Task Plan - Atualizar Filtros Fullstack e Mobile

## Objetivo
Revisar e atualizar as categorias (`categories`) dos projetos em `PortfolioSection.tsx`:
1. **Mobile (`--mobile`)**:
   - Adicionar `'mobile'` a `NutriPlan Pro` (SaaS de Nutrição com PWA / Mobile).
   - Adicionar `'mobile'` a `Nutri — Dra. Laís Leal` (Mobile experience / companion).
   - Adicionar `'mobile'` a `Elle et Lui` (E-commerce mobile experience).
   - Adicionar `'mobile'` a `CineRapha` (Streaming / player app).
   - Manter `Poupe Bem` (que já possui `'mobile'`).
2. **Fullstack (`--fullstack` / `backend`)**:
   - Remover `'backend'` de `PAYROT` (é apenas frontend, sem backend).
   - Manter os projetos verdadeiramente fullstack: `CineRapha`, `NutriPlan Pro`, `Poupe Bem`, `Elle et Lui` e `Inovative Automação`.
3. **Revisar todos os 28 projetos** para garantir que cada um esteja classificado corretamente nos filtros (`--all`, `--web`, `--fullstack`, `--mobile`).
4. **Verificar Build e Deploy**:
   - Compilar com `npm.cmd run build` via realpath `C:\Users\NaoDr\Downloads\Projetos\Portif-lio\vertical-glow-portfolio-main`.
   - Realizar git commit com autor `RaphaCalixto <NaoDrezzy@outlook.com>` e push para `origin master`.

## Fases do Projeto

### Phase 1: Diagnóstico e Ajuste das Categorias em PortfolioSection.tsx
- [x] Atualizar `PAYROT`: remover `'backend'`, mantendo apenas `['web']`.
- [x] Atualizar `CineRapha`: incluir `'mobile'`, ficando `['web', 'backend', 'mobile']`.
- [x] Atualizar `NutriPlan Pro`: incluir `'mobile'`, ficando `['web', 'backend', 'mobile']`.
- [x] Atualizar `Nutri — Dra. Laís Leal`: incluir `'mobile'`, ficando `['web', 'mobile']`.
- [x] Atualizar `Elle et Lui`: incluir `'mobile'`, ficando `['web', 'backend', 'mobile']`.
- [x] Validar todos os demais 23 projetos e contagens dos filtros (`--all: 28`, `--web: 28`, `--fullstack: 5`, `--mobile: 5`).
**Status:** complete

### Phase 2: Verificação de Build e Deploy Git
- [x] Executar `npm.cmd run build` em `vertical-glow-portfolio-main` (compilado com sucesso em 6.13s).
- [ ] Realizar git commit com autor `RaphaCalixto <NaoDrezzy@outlook.com>` e push para `origin master`.
**Status:** in_progress
